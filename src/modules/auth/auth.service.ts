import jwt, { JwtPayload } from "jsonwebtoken";
import { cacheProvider } from "../../lib/cache/init";
import { mailjetProvider } from "../../lib/email/mailjet.init";
import { AppError } from "../../lib/error/error";
import { generateOtpCode } from "../../lib/utils/otp";
import { toSecond } from "../../pkg/utils/time";
import { userAlreadyExist, userIsVerified, userNotFound, userNotVerified } from "../users/error";
import { UserRepository, userRepository } from "../users/user.repo";
import { LoginDto, RegisterDto, SendOtpDto, VerifyAccountDto } from "./DTO/DTO.contract";
import { Provider } from "./enums/enums";
import { invaildOTP, invaildPassword, otpExpired } from "./error";
import { comparePassword, generateAccessToken, generateRefreshToken, hashPassword } from "./utils/utils";
import { env } from "../../lib/config/env";
import { Iuser } from "../users/interface/user.interface";

export class AuthSevice {
  private twoStepVerificationKey = '2-step-verification'
  private sendOtpKey = 'otp'
  private readonly userRepository: UserRepository = userRepository;
  constructor() {

  }


  register = async (registerDto: RegisterDto) => {
    const userExist = await this.userRepository.findByEmail(registerDto.email);
    if (userExist) throw userAlreadyExist
      ;

    registerDto.password = await hashPassword(registerDto.password);
    const createdUser = await this.userRepository.create(registerDto);
    const code = generateOtpCode();

    await cacheProvider.set(`${this.sendOtpKey}${createdUser._id.toString()}`, code.toString(), toSecond(3, 'minutes'));
    mailjetProvider.sendMail(registerDto.email, 'verification code', `<h1>your verification code is  </h1>`)
  }


  verifyAccount = async (verifyAccountDto: VerifyAccountDto) => {
    const user = await this.userRepository.findByEmail(verifyAccountDto.email);
    if (!user) throw userNotFound;
    if (user.isverified === true) throw userIsVerified;

    const cacheCode = await cacheProvider.get(`${this.sendOtpKey}${user._id.toString()}`);
    if (!cacheCode) throw otpExpired;
    if (cacheCode !== verifyAccountDto.code) throw invaildOTP;

    const updatedUser = await this.userRepository.update({ email: verifyAccountDto.email }, { isverified: true });
    await cacheProvider.del(`${this.sendOtpKey}${user._id.toString()}`);

    return updatedUser;
  };

  login = async (loginDto: LoginDto) => {
    const cachedAttempt = await cacheProvider.get(`${loginDto.email}:login`);
    if (cachedAttempt === '0') throw new AppError('you reach max tries', 429);

    const user = await this.userRepository.findByEmail(loginDto.email);
    if (!user) throw userNotFound;
    if (user.isverified === false) throw userNotVerified;

    const match = await comparePassword(loginDto.password, user.password);
    if (!match) throw invaildPassword;

    const accessToken = generateAccessToken({ id: user._id, name: user.userName });
    const refreshToken = generateRefreshToken({ id: user._id, name: user.userName });

    const ttlRemaining = await cacheProvider.ttl(`${loginDto.email}:login`);
    const attempts = cachedAttempt ?? 5;
    const ttl = ttlRemaining === -2 ? toSecond(3, 'minutes') : ttlRemaining;
    await cacheProvider.set(`${loginDto.email}:login`, String(+attempts - 1), ttl);

    return {
      accessToken,
      refreshToken,
    };
  }

  sendOtp = async (sendOtpDto: SendOtpDto) => {
    const user = await this.userRepository.findByEmail(sendOtpDto.email);
    if (!user) throw userNotFound;

    const code = generateOtpCode();
    await cacheProvider.set(`${this.sendOtpKey}${user._id.toString()}`, String(code), toSecond(3, 'minutes'));

    await mailjetProvider.sendMail(sendOtpDto.email, 'new otp', `<p>your new otp is ${code}</p>`);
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

  refreshTokenFn = async (token: string) => {
  const payload = jwt.verify(token, env.jwt.refreshSecret) as JwtPayload & Partial<Iuser>;
  const accessToken = generateAccessToken({ sub: payload.sub, userName: payload.userName });
  const refreshToken = generateRefreshToken({ sub: payload.sub, name: payload.userName });

  return {
    accessToken,
    refreshToken,
  };
};

}
export default new AuthSevice();