
import { Router } from 'express';
import { loginController, mpinLoginController, refreshController } from './auth.controller';
import { validationMiddleware as validate } from '../middlewares/validation.middleware';
import { MpinLoginDto } from './mpin-login.dto';
import { RefreshDto } from './refresh.dto';
import { LoginDto } from './login.dto';

const router = Router();

router.post('/auth/login', validate(LoginDto), loginController);
router.post('/auth/login/mpin', validate(MpinLoginDto), mpinLoginController);
router.post('/auth/refresh', validate(RefreshDto), refreshController);

export default router;
