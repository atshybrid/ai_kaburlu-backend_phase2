
import { Router } from 'express';
import {
  createNewsTemplate,
  getAllNewsTemplates,
  getNewsTemplateById,
  updateNewsTemplate,
  deleteNewsTemplate,
  setDefaultTemplate,
} from './news-templates.controller';

const router = Router();

router.post('/', createNewsTemplate);
router.get('/', getAllNewsTemplates);
router.get('/:id', getNewsTemplateById);
router.put('/:id', updateNewsTemplate);
router.delete('/:id', deleteNewsTemplate);
router.post('/:id/set-default', setDefaultTemplate);

export default router;
