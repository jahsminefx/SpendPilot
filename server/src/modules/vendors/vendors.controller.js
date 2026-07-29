import { VendorService } from './vendors.service.js';
import { createVendorSchema } from './vendors.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const service = new VendorService();

export class VendorController {
  async create(req, res, next) {
    try {
      const validated = createVendorSchema.parse(req.body);
      const vendor = await service.createVendor(req.organizationId, req.user.id, validated);
      return sendSuccess(res, vendor, 'Vendor created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const vendors = await service.getVendors(req.organizationId);
      return sendSuccess(res, vendors, 'Vendors retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
