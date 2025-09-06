
import { Router } from 'express';
import * as youtubeTokenController from './youtube-token.controller';

const router = Router();

router.post('/', youtubeTokenController.createYoutubeToken);
router.get('/', youtubeTokenController.getYoutubeTokens);
router.get('/:id', youtubeTokenController.getYoutubeTokenById);
router.put('/:id', youtubeTokenController.updateYoutubeToken);
router.delete('/:id', youtubeTokenController.deleteYoutubeToken);

export default router;
