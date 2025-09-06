
import { Router } from 'express';
import { getRoleModules } from './role-modules.controller';
import passport from 'passport';

const router = Router();

/**
 * @swagger
 * /roles/modules:
 *   get:
 *     summary: Get all available role modules and their actions
 *     tags: [Role Permissions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: An object containing modules and their actions
 */
router.get('/roles/modules', passport.authenticate('jwt', { session: false }), getRoleModules);

export default router;
