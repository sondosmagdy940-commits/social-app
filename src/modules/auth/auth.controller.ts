import { NextFunction,Request,Response } from "express";
import { AuthSevice } from "./auth.service";


export class AuthController {
  private readonly authService: AuthSevice= authService;

  constructor() {
    this.authService = new AuthSevice();
  }

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = validateBody(registerDTO, req.body);

      const createdUser = await this.authService.register(data);

      res.status(201).json({
        message: "user created successfully",
        success: true,
        data: createdUser
      });
    } catch (error) {
      next(error);
    }
  };

  verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = validateBody(verifyAccountDTO, req.body);

      const verifiedUser = await this.authService.verifyAccount(data);

      res.status(200).json({
        message: "account verified successfully",
        success: true,
        data: verifiedUser
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = validateBody(loginDTO, req.body);

      const loggedUser = await this.authService.login(data);

      res.status(200).json({
        message: "login successfully",
        success: true,
        data: loggedUser
      });
    } catch (error) {
      next(error);
    }
  };

  sendOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = validateBody(sendOtpDTO, req.body);

      await this.authService.sendOtp(data);

      res.status(200).json({
        message: "OTP sent successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  };

  refreshToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { token } = req.body;

      const tokens = await this.authService.refreshTokenFn(token);

      res.status(200).json({
        message: "token refreshed successfully",
        success: true,
        data: tokens
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new AuthController();
