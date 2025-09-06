import { Response } from 'express';

export const success = (res: Response, data: any, statusCode: number = 200) => {
  res.status(statusCode).json({
    success: true,
    data,
  });
};

export const error = (res: Response, err: any, statusCode: number = 500) => {
  console.error(err);
  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
};
