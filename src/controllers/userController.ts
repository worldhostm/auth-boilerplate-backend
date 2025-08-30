import { Response } from 'express';
import { validationResult } from 'express-validator';
import User from '../models/User';
import { sendSuccess, sendError } from '../utils/response';
import { AuthenticatedRequest } from '../middleware/auth';
import { IUserResponse } from '../types/user.types';

export const getProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user?.userId);
    if (!user) {
      sendError(res, 'User not found', undefined, 404);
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

    sendSuccess(res, 'Profile retrieved successfully', userResponse);
  } catch (error) {
    console.error('Get profile error:', error);
    sendError(res, 'Failed to retrieve profile', undefined, 500);
  }
};

export const updateProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      sendError(res, 'Validation failed', errors.array().map(err => err.msg).join(', '), 400);
      return;
    }

    const { firstName, lastName } = req.body;
    const updateData: Partial<{ firstName: string; lastName: string }> = {};

    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;

    const user = await User.findByIdAndUpdate(
      req.user?.userId,
      updateData,
      { new: true, runValidators: true }
    );

    if (!user) {
      sendError(res, 'User not found', undefined, 404);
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

    sendSuccess(res, 'Profile updated successfully', userResponse);
  } catch (error) {
    console.error('Update profile error:', error);
    sendError(res, 'Failed to update profile', undefined, 500);
  }
};

export const changePassword = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      sendError(res, 'Validation failed', errors.array().map(err => err.msg).join(', '), 400);
      return;
    }

    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user?.userId).select('+password');
    if (!user) {
      sendError(res, 'User not found', undefined, 404);
      return;
    }

    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      sendError(res, 'Current password is incorrect', undefined, 400);
      return;
    }

    user.password = newPassword;
    await user.save();

    sendSuccess(res, 'Password changed successfully');
  } catch (error) {
    console.error('Change password error:', error);
    sendError(res, 'Failed to change password', undefined, 500);
  }
};

export const deactivateAccount = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user?.userId,
      { isActive: false },
      { new: true }
    );

    if (!user) {
      sendError(res, 'User not found', undefined, 404);
      return;
    }

    sendSuccess(res, 'Account deactivated successfully');
  } catch (error) {
    console.error('Deactivate account error:', error);
    sendError(res, 'Failed to deactivate account', undefined, 500);
  }
};