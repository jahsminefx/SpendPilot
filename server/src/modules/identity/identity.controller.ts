import { Request, Response, NextFunction } from 'express';
import { IdentityService } from './identity.service.js';
import { registerSchema, loginSchema } from './identity.validator.js';

const identityService = new IdentityService();

export class IdentityController {
  public async register(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = registerSchema.parse(req.body);
      const result = await identityService.register(validated);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  public async login(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = loginSchema.parse(req.body);
      const result = await identityService.login(validated);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
