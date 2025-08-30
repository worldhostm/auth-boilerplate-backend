import { generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken, generateTokenPair } from '../utils/jwt';

describe('JWT Utilities', () => {
  const mockPayload = {
    userId: '507f1f77bcf86cd799439011',
    email: 'test@example.com'
  };

  beforeAll(() => {
    process.env.JWT_ACCESS_SECRET = 'test-access-secret';
    process.env.JWT_REFRESH_SECRET = 'test-refresh-secret';
    process.env.JWT_ACCESS_EXPIRES_IN = '15m';
    process.env.JWT_REFRESH_EXPIRES_IN = '7d';
  });

  describe('generateAccessToken', () => {
    it('should generate a valid access token', () => {
      const token = generateAccessToken(mockPayload);
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3);
    });

    it('should throw error when JWT_ACCESS_SECRET is not defined', () => {
      delete process.env.JWT_ACCESS_SECRET;
      expect(() => generateAccessToken(mockPayload)).toThrow('JWT_ACCESS_SECRET is not defined');
      process.env.JWT_ACCESS_SECRET = 'test-access-secret';
    });
  });

  describe('generateRefreshToken', () => {
    it('should generate a valid refresh token', () => {
      const token = generateRefreshToken(mockPayload);
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3);
    });

    it('should throw error when JWT_REFRESH_SECRET is not defined', () => {
      delete process.env.JWT_REFRESH_SECRET;
      expect(() => generateRefreshToken(mockPayload)).toThrow('JWT_REFRESH_SECRET is not defined');
      process.env.JWT_REFRESH_SECRET = 'test-refresh-secret';
    });
  });

  describe('verifyAccessToken', () => {
    it('should verify a valid access token', () => {
      const token = generateAccessToken(mockPayload);
      const decoded = verifyAccessToken(token);
      expect(decoded.userId).toBe(mockPayload.userId);
      expect(decoded.email).toBe(mockPayload.email);
    });

    it('should throw error when JWT_ACCESS_SECRET is not defined', () => {
      const token = generateAccessToken(mockPayload);
      delete process.env.JWT_ACCESS_SECRET;
      expect(() => verifyAccessToken(token)).toThrow('JWT_ACCESS_SECRET is not defined');
      process.env.JWT_ACCESS_SECRET = 'test-access-secret';
    });
  });

  describe('verifyRefreshToken', () => {
    it('should verify a valid refresh token', () => {
      const token = generateRefreshToken(mockPayload);
      const decoded = verifyRefreshToken(token);
      expect(decoded.userId).toBe(mockPayload.userId);
      expect(decoded.email).toBe(mockPayload.email);
    });
  });

  describe('generateTokenPair', () => {
    it('should generate both access and refresh tokens', () => {
      const tokens = generateTokenPair(mockPayload);
      expect(tokens).toHaveProperty('accessToken');
      expect(tokens).toHaveProperty('refreshToken');
      expect(typeof tokens.accessToken).toBe('string');
      expect(typeof tokens.refreshToken).toBe('string');
    });
  });
});