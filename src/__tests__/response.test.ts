import { Response } from 'express';
import { sendSuccess, sendError } from '../utils/response';

describe('Response Utilities', () => {
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
  });

  describe('sendSuccess', () => {
    it('should send success response with data', () => {
      const testData = { id: 1, name: 'test' };
      sendSuccess(mockResponse as Response, 'Success message', testData, 200);

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: true,
        message: 'Success message',
        data: testData
      });
    });

    it('should send success response without data', () => {
      sendSuccess(mockResponse as Response, 'Success message');

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: true,
        message: 'Success message'
      });
    });

    it('should use default message and status code', () => {
      sendSuccess(mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: true,
        message: 'Success'
      });
    });
  });

  describe('sendError', () => {
    it('should send error response with error message', () => {
      sendError(mockResponse as Response, 'Error message', 'Detailed error', 400);

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: false,
        message: 'Error message',
        error: 'Detailed error'
      });
    });

    it('should send error response without detailed error', () => {
      sendError(mockResponse as Response, 'Error message');

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: false,
        message: 'Error message'
      });
    });

    it('should use default message and status code', () => {
      sendError(mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith({
        success: false,
        message: 'Internal Server Error'
      });
    });
  });
});