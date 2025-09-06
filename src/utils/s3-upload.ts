
import { Request } from 'express';
import multer from 'multer';
import multerS3 from 'multer-s3';
import s3 from '../config/s3.config';

const upload = multer({
  storage: multerS3({
    s3,
    bucket: process.env.AWS_S3_BUCKET || '',
    key: (req: Request, file: Express.Multer.File, cb: any) => {
      cb(null, Date.now().toString() + '-' + file.originalname);
    },
  }),
});

export default upload;
