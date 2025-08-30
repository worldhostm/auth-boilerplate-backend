import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User';

// Mock bcrypt
jest.mock('bcryptjs', () => ({
  compare: jest.fn(),
  genSalt: jest.fn(),
  hash: jest.fn()
}));
const mockBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('User Model', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('User Schema', () => {
    it('should create a user with required fields', () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe'
      };

      const user = new User(userData);
      expect(user.email).toBe(userData.email);
      expect(user.firstName).toBe(userData.firstName);
      expect(user.lastName).toBe(userData.lastName);
      expect(user.isActive).toBe(true); // default value
    });

    it('should validate email format', () => {
      const user = new User({
        email: 'invalid-email',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe'
      });

      const validationError = user.validateSync();
      expect(validationError?.errors.email).toBeDefined();
    });

    it('should require all mandatory fields', () => {
      const user = new User({});
      const validationError = user.validateSync();

      expect(validationError?.errors.email).toBeDefined();
      expect(validationError?.errors.password).toBeDefined();
      expect(validationError?.errors.firstName).toBeDefined();
      expect(validationError?.errors.lastName).toBeDefined();
    });

    it('should validate password minimum length', () => {
      const user = new User({
        email: 'test@example.com',
        password: '123',
        firstName: 'John',
        lastName: 'Doe'
      });

      const validationError = user.validateSync();
      expect(validationError?.errors.password).toBeDefined();
    });
  });

  describe('comparePassword method', () => {
    it('should compare passwords correctly', async () => {
      (mockBcrypt.compare as jest.Mock).mockResolvedValue(true);

      const user = new User({
        email: 'test@example.com',
        password: 'hashedpassword',
        firstName: 'John',
        lastName: 'Doe'
      });

      const result = await user.comparePassword('password123');
      expect(result).toBe(true);
      expect(mockBcrypt.compare).toHaveBeenCalledWith('password123', 'hashedpassword');
    });

    it('should return false for incorrect password', async () => {
      (mockBcrypt.compare as jest.Mock).mockResolvedValue(false);

      const user = new User({
        email: 'test@example.com',
        password: 'hashedpassword',
        firstName: 'John',
        lastName: 'Doe'
      });

      const result = await user.comparePassword('wrongpassword');
      expect(result).toBe(false);
    });
  });
});