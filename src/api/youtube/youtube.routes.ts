
import { Router } from 'express';
import { getChannelInfo, getPlaylists, getPlaylistVideos, uploadVideo } from './youtube.controller';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/channel/:channelId', getChannelInfo);
router.get('/channel/:channelId/playlists', getPlaylists);
router.get('/playlist/:playlistId/videos', getPlaylistVideos);
router.post('/upload', upload.single('videoFile'), uploadVideo);

export default router;
