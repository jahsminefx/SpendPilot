import { AiService } from './ai.service.js';
import { sendSuccess } from '../../core/utils/response.js';

const aiService = new AiService();

export class AiController {
  async parseNaturalTransaction(req, res, next) {
    try {
      const { text } = req.body;
      if (!text) {
        throw { statusCode: 400, message: 'Please provide text description or voice transcript.' };
      }
      const result = await aiService.parseNaturalTransaction(text);
      return sendSuccess(res, result, 'Transaction intent analyzed by OpenRouter AI');
    } catch (error) {
      next(error);
    }
  }

  async parseReceipt(req, res, next) {
    try {
      const { content } = req.body;
      if (!content) {
        throw { statusCode: 400, message: 'Please provide receipt content.' };
      }
      const result = await aiService.parseReceiptText(content);
      return sendSuccess(res, result, 'Receipt data extracted by OpenRouter AI');
    } catch (error) {
      next(error);
    }
  }

  async getInsights(req, res, next) {
    try {
      const { totalIncome, totalExpenses, cashBalance, budgetOverruns = [] } = req.body;
      const result = await aiService.generateFinancialInsights({
        totalIncome: totalIncome || 0,
        totalExpenses: totalExpenses || 0,
        cashBalance: cashBalance || 0,
        budgetOverruns,
      });
      return sendSuccess(res, result, 'AI Financial insights generated');
    } catch (error) {
      next(error);
    }
  }
}
