import { IdentityService } from './identity.service.js';
import { registerSchema, loginSchema } from './identity.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const identityService = new IdentityService();

export class IdentityController {
  async register(req, res, next) {
    try {
      const validated = registerSchema.parse(req.body);
      const result = await identityService.register(validated);
      return sendSuccess(res, result, 'Organization registration successful', 201);
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const validated = loginSchema.parse(req.body);
      const result = await identityService.login(validated);
      return sendSuccess(res, result, 'Login successful');
    } catch (error) {
      next(error);
    }
  }
}
