import { Request, Response } from 'express';
import { OK, CREATED, FORBIDDEN, BAD_REQUEST } from '@/constants/http'; 

export const responseSuccess = (res: Response, data: any, status: number = OK) => {
  return res.status(status).json({
    success: true,
    data,
  });
};  

export const sendError = (res: Response, message: string, status: number = BAD_REQUEST) => {
  return res.status(status).json({
    success: false,
    message,
  });
}; 

