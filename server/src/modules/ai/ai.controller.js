import { AiService } from './ai.service.js';
import { sendSuccess } from '../../core/utils/response.js';

const aiService = new AiService();

// In-memory store for AI settings per tenant (e.g. aiAutoSaveEnabled)
const tenantAiSettings = new Map();

export class AiController {
  async processChat(req, res, next) {
    try {
      const { messages = [] } = req.body;
      const organizationId = req.organization.id;
      const userId = req.user.id;

      const autoSave = tenantAiSettings.get(organizationId)?.aiAutoSaveEnabled || false;

      const result = await aiService.processChat({
        organizationId,
        userId,
        messages,
        autoSave,
      });

      return sendSuccess(res, result, 'SpendPilot AI response generated');
    } catch (error) {
      next(error);
    }
  }

  async uploadReceipt(req, res, next) {
    try {
      const { content, fileData } = req.body;
      const organizationId = req.organization.id;
      const userId = req.user.id;

      const autoSave = tenantAiSettings.get(organizationId)?.aiAutoSaveEnabled || false;

      const promptText = `I am uploading a receipt invoice:\n${content || 'Receipt Image Uploaded'}`;
      const result = await aiService.processChat({
        organizationId,
        userId,
        messages: [{ role: 'user', content: promptText }],
        autoSave,
      });

      return sendSuccess(res, result, 'Receipt processed by SpendPilot AI');
    } catch (error) {
      next(error);
    }
  }

  async getSettings(req, res, next) {
    try {
      const organizationId = req.organization.id;
      const settings = tenantAiSettings.get(organizationId) || { aiAutoSaveEnabled: false };
      return sendSuccess(res, settings, 'AI settings retrieved');
    } catch (error) {
      next(error);
    }
  }

  async updateSettings(req, res, next) {
    try {
      const organizationId = req.organization.id;
      const { aiAutoSaveEnabled } = req.body;
      const current = tenantAiSettings.get(organizationId) || {};
      const updated = { ...current, aiAutoSaveEnabled: Boolean(aiAutoSaveEnabled) };
      tenantAiSettings.set(organizationId, updated);
      return sendSuccess(res, updated, 'AI settings updated');
    } catch (error) {
      next(error);
    }
  }
}
