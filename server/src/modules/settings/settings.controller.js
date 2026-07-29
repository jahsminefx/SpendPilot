import { SettingsService } from './settings.service.js';
import { sendSuccess } from '../../core/utils/response.js';

const settingsService = new SettingsService();

export class SettingsController {
  async getSettings(req, res, next) {
    try {
      const settings = await settingsService.getOrganizationSettings(req.organizationId);
      return sendSuccess(res, settings, 'Organization settings fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  async getAuditLogs(req, res, next) {
    try {
      const logs = await settingsService.getAuditLogs(req.organizationId);
      return sendSuccess(res, logs, 'Audit logs fetched successfully');
    } catch (error) {
      next(error);
    }
  }
}
