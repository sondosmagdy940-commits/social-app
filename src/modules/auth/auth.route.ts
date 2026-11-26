
import { Router } from "express";
import { AuthController } from "./auth.controller";


const authRouter = Router();

authRouter.post("/register", AuthController.register);

authRouter.post("/verify-account", AuthController.verifyAccount);

authRouter.post("/login", AuthController.login);

authRouter.post("/send-otp", AuthController.sendOtp);

authRouter.post("/refresh-token", AuthController.refreshToken);

export default authRouter;
