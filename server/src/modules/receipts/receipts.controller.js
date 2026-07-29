import { ReceiptService } from './receipts.service.js';
import { uploadReceiptSchema } from './receipts.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const service = new ReceiptService();

export class ReceiptController {
  async upload(req, res, next) {
    try {
      const validated = uploadReceiptSchema.parse(req.body);
      const result = await service.upload(req.organizationId, req.user.id, validated);
      return sendSuccess(res, result, 'Receipt uploaded successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const items = await service.list(req.organizationId);
      return sendSuccess(res, items, 'Receipts retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
