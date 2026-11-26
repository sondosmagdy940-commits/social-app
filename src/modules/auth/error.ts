import { AppError } from "../../lib/error/error";


export const otpExpired=new AppError('otp expired',404);
export const invaildOTP=new AppError('invalid otp ',400);
export const invaildPassword=new AppError('invalid password ',400);