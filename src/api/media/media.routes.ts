
import { Router } from 'express';
import { upload } from '../../middlewares/multer.middleware';
import { uploadFile, getAllMedia, getMediaById, deleteMedia } from './media.controller';

const router = Router();

router.post('/image', upload.single('file'), uploadFile);
router.post('/video', upload.single('file'), uploadFile);
router.get('/', getAllMedia);
router.get('/:id', getMediaById);
router.delete('/:id', deleteMedia);

export default router;
