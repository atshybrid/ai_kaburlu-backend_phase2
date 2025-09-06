
import { Request, Response } from 'express';
import { roleModules } from './role-modules';

export const getRoleModules = (req: Request, res: Response) => {
  res.status(200).json({ success: true, data: roleModules });
};
