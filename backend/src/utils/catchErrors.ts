import { Request, Response, NextFunction } from 'express';

type asyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

const catchErrors =
  (controller: asyncHandler): asyncHandler =>
  async (req, res, next) => {
    try {
      return await controller(req, res, next);
    } catch (error) {
      next(error);
    }
  };

export default catchErrors;
