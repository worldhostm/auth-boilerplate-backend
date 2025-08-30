import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import User from '../models/User';
import { generateTokenPair } from '../utils/jwt';
import { sendSuccess, sendError } from '../utils/response';
import { IUserInput, ILoginInput, IUserResponse } from '../types/user.types';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      sendError(res, 'Validation failed', errors.array().map(err => err.msg).join(', '), 400);
      return;
    }

    const { email, password, firstName, lastName }: IUserInput = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      sendError(res, 'User with this email already exists', undefined, 409);
      return;
    }

    const user = new User({
      email,
      password,
      firstName,
      lastName
    });

    await user.save();

    const userResponse: IUserResponse = {
      _id: (user._id as any).toString(),
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isActive: user.isActive,
      createdAt: user.createdAt as Date,
      updatedAt: user.updatedAt as Date
    };

    const tokens = generateTokenPair({
      userId: (user._id as any).toString(),
      email: user.email
    });

    sendSuccess(res, 'User registered successfully', {
      user: userResponse,
      ...tokens
    }, 201);
  } catch (error) {
    console.error('Registration error:', error);
    sendError(res, 'Registration failed', undefined, 500);
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      sendError(res, 'Validation failed', errors.array().map(err => err.msg).join(', '), 400);
      return;
    }

    const { email, password }: ILoginInput = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !user.isActive) {
      sendError(res, 'Invalid credentials', undefined, 401);
      return;
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      sendError(res, 'Invalid credentials', undefined, 401);
      return;
    }

    const userResponse: IUserResponse = {
      _id: (user._id as any).toString(),
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isActive: user.isActive,
      createdAt: user.createdAt as Date,
      updatedAt: user.updatedAt as Date
    };

    const tokens = generateTokenPair({
      userId: (user._id as any).toString(),
      email: user.email
    });

    sendSuccess(res, 'Login successful', {
      user: userResponse,
      ...tokens
    });
  } catch (error) {
    console.error('Login error:', error);
    sendError(res, 'Login failed', undefined, 500);
  }
};

export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      sendError(res, 'Refresh token required', undefined, 400);
      return;
    }

    const { verifyRefreshToken } = await import('../utils/jwt');
    const decoded = verifyRefreshToken(refreshToken);

    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive) {
      sendError(res, 'User not found or inactive', undefined, 401);
      return;
    }

    const tokens = generateTokenPair({
      userId: (user._id as any).toString(),
      email: user.email
    });

    sendSuccess(res, 'Token refreshed successfully', tokens);
  } catch (error) {
    console.error('Token refresh error:', error);
    sendError(res, 'Token refresh failed', undefined, 401);
  }
};