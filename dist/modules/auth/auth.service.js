"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthSevice = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const init_1 = require("../../lib/cache/init");
const mailjet_init_1 = require("../../lib/email/mailjet.init");
const error_1 = require("../../lib/error/error");
const otp_1 = require("../../lib/utils/otp");
const time_1 = require("../../pkg/utils/time");
const error_2 = require("../users/error");
const user_repo_1 = require("../users/user.repo");
const error_3 = require("./error");
const utils_1 = require("./utils/utils");
const env_1 = require("../../lib/config/env");
class AuthSevice {
    twoStepVerificationKey = '2-step-verification';
    sendOtpKey = 'otp';
    userRepository = user_repo_1.userRepository;
    constructor() {
    }
    register = async (registerDto) => {
        const userExist = await this.userRepository.findByEmail(registerDto.email);
        if (userExist)
            throw error_2.userAlreadyExist;
        registerDto.password = await (0, utils_1.hashPassword)(registerDto.password);
        const createdUser = await this.userRepository.create(registerDto);
        const code = (0, otp_1.generateOtpCode)();
        await init_1.cacheProvider.set(`${this.sendOtpKey}${createdUser._id.toString()}`, code.toString(), (0, time_1.toSecond)(3, 'minutes'));
        mailjet_init_1.mailjetProvider.sendMail(registerDto.email, 'verification code', `<h1>your verification code is  </h1>`);
    };
    verifyAccount = async (verifyAccountDto) => {
        const user = await this.userRepository.findByEmail(verifyAccountDto.email);
        if (!user)
            throw error_2.userNotFound;
        if (user.isverified === true)
            throw error_2.userIsVerified;
        const cacheCode = await init_1.cacheProvider.get(`${this.sendOtpKey}${user._id.toString()}`);
        if (!cacheCode)
            throw error_3.otpExpired;
        if (cacheCode !== verifyAccountDto.code)
            throw error_3.invaildOTP;
        const updatedUser = await this.userRepository.update({ email: verifyAccountDto.email }, { isverified: true });
        await init_1.cacheProvider.del(`${this.sendOtpKey}${user._id.toString()}`);
        return updatedUser;
    };
    login = async (loginDto) => {
        const cachedAttempt = await init_1.cacheProvider.get(`${loginDto.email}:login`);
        if (cachedAttempt === '0')
            throw new error_1.AppError('you reach max tries', 429);
        const user = await this.userRepository.findByEmail(loginDto.email);
        if (!user)
            throw error_2.userNotFound;
        if (user.isverified === false)
            throw error_2.userNotVerified;
        const match = await (0, utils_1.comparePassword)(loginDto.password, user.password);
        if (!match)
            throw error_3.invaildPassword;
        const accessToken = (0, utils_1.generateAccessToken)({ id: user._id, name: user.userName });
        const refreshToken = (0, utils_1.generateRefreshToken)({ id: user._id, name: user.userName });
        const ttlRemaining = await init_1.cacheProvider.ttl(`${loginDto.email}:login`);
        const attempts = cachedAttempt ?? 5;
        const ttl = ttlRemaining === -2 ? (0, time_1.toSecond)(3, 'minutes') : ttlRemaining;
        await init_1.cacheProvider.set(`${loginDto.email}:login`, String(+attempts - 1), ttl);
        return {
            accessToken,
            refreshToken,
        };
    };
    sendOtp = async (sendOtpDto) => {
        const user = await this.userRepository.findByEmail(sendOtpDto.email);
        if (!user)
            throw error_2.userNotFound;
        const code = (0, otp_1.generateOtpCode)();
        await init_1.cacheProvider.set(`${this.sendOtpKey}${user._id.toString()}`, String(code), (0, time_1.toSecond)(3, 'minutes'));
        await mailjet_init_1.mailjetProvider.sendMail(sendOtpDto.email, 'new otp', `<p>your new otp is ${code}</p>`);
    };
    /*async loginWithCGoogle(idToken: string) {
    const payload = await verifyGoogleToken(idToken);
    if (!payload) throw new AppError('no payload provided', 400);
  
    const user = await this.userRepository.findByEmail(payload.email as string);
    if (user) {
      return generateAccessToken({
        id: user._id,
        email: user.email,
      });
    }
  
    const createdUser = await this.userRepository.create({
      userName: payload.name,
      email: payload.email,
      provider: Provider.GOOGLE,
      isverified: true,
    });
  
    return generateAccessToken({
      id: createdUser._id,
      email: createdUser.email,
    });
  }*/
    refreshTokenFn = async (token) => {
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.jwt.refreshSecret);
        const accessToken = (0, utils_1.generateAccessToken)({ sub: payload.sub, userName: payload.userName });
        const refreshToken = (0, utils_1.generateRefreshToken)({ sub: payload.sub, name: payload.userName });
        return {
            accessToken,
            refreshToken,
        };
    };
}
exports.AuthSevice = AuthSevice;
exports.default = new AuthSevice();
