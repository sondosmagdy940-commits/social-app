
import argon2 from 'argon2';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { toMS } from '../../../pkg/utils/time';
import { env } from '../../../lib/config/env';
import { Iuser } from '../../users/interface/user.interface';
import { Response } from 'express';


export async function hashPassword(password: string) {
  return argon2.hash(password);
}

export async function comparePassword(password: string, hashedPassword: string) {
  return argon2.verify(hashedPassword, password);
}

export function generateAccessToken(payload: JwtPayload&Partial<Iuser>) {
  return jwt.sign(
    payload,
    env.jwt.accessSecret,
    { expiresIn: toMS(1, 'hours') }
  );
}

export function generateRefreshToken(payload: JwtPayload&Partial<Iuser>) {
  return jwt.sign(
    payload,
    env.jwt.refreshSecret,
    { expiresIn: toMS(7, 'days') }
  );
}

export function setCookies(res: Response, accessToken: string, refreshToken: string) {
  res.cookie('access_token', accessToken, {
    httpOnly: true,
    maxAge: toMS(1, 'hours')
  });
  res.cookie('refresh_token', refreshToken, {
    httpOnly: true,
    maxAge: toMS(7, 'days'),
    path: '/api/auth/refresh-token'
  });
}