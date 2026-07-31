import axios from 'axios';
import { env } from '../../config/env.js';

export class AiService {
  async callOpenRouter(messages, jsonMode = true) {
    const apiKey = env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw { statusCode: 500, message: 'OpenRouter API Key is missing in environment variables.' };
    }

    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'meta-llama/llama-3.3-70b-instruct',
          messages,
          temperature: 0.2,
          response_format: jsonMode ? { type: 'json_object' } : undefined,
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'HTTP-Referer': 'https://spendpilot.app',
            'X-Title': 'SpendPilot FinOps Assistant',
            'Content-Type': 'application/json',
          },
        }
      );

      const content = response.data.choices?.[0]?.message?.content;
      if (jsonMode && content) {
        try {
          return JSON.parse(content);
        } catch (err) {
          // Extract JSON string using regex fallback
          const match = content.match(/\{[\s\S]*\}/);
          if (match) return JSON.parse(match[0]);
        }
      }
      return content;
    } catch (err) {
      console.error('[OpenRouter AI Error]', err.response?.data || err.message);
      throw {
        statusCode: 502,
        message: err.response?.data?.error?.message || 'Failed to generate response from OpenRouter AI service.',
      };
    }
  }

  // 1. Parse natural text / voice note into structured transaction intent
  async parseNaturalTransaction(textPrompt) {
    const prompt = `You are the SpendPilot AI Financial Assistant for African SMEs.
Analyze the following user input and determine whether it describes an EXPENSE (Money Out) or an INCOME (Money Received).

User Input: "${textPrompt}"

Return a valid JSON object with the following exact keys:
{
  "type": "EXPENSE" or "INCOME",
  "title": "Short descriptive title of the transaction",
  "amount": number (numeric value only),
  "vendorOrCustomer": "Name of supplier paid or customer who paid",
  "paymentMethod": "GTBank Transfer", "POS Wallet / OPay", "Cash Vault", or "Cheque",
  "suggestedCategory": "Fuel", "Rent", "Salaries", "Utilities", "Internet", or "Miscellaneous",
  "notes": "Brief explanation"
}`;

    return await this.callOpenRouter([
      { role: 'system', content: 'You extract structured financial data for African SME transactions in JSON format.' },
      { role: 'user', content: prompt },
    ]);
  }

  // 2. Extract structured data from receipt / invoice text or OCR dump
  async parseReceiptText(receiptContent) {
    const prompt = `Extract receipt information from the following text or OCR raw dump:

"${receiptContent}"

Return a valid JSON object with the following exact keys:
{
  "title": "Item name or purpose of purchase",
  "vendor": "Business/Supplier name",
  "amount": number (total amount paid),
  "date": "YYYY-MM-DD",
  "taxAmount": number (VAT or tax if listed, else 0),
  "suggestedCategory": "Fuel", "Rent", "Salaries", "Utilities", "Internet", or "Miscellaneous"
}`;

    return await this.callOpenRouter([
      { role: 'system', content: 'You extract structured receipt and invoice data for African SME accounting in JSON.' },
      { role: 'user', content: prompt },
    ]);
  }

  // 3. Generate Smart Plain-Language Business Health & Cash Recommendations
  async generateFinancialInsights({ totalIncome, totalExpenses, cashBalance, budgetOverruns }) {
    const prompt = `As a Senior Virtual CFO for an African SME, analyze this business summary:
- Total Money Received: ₦${Number(totalIncome).toLocaleString()}
- Total Money Spent: ₦${Number(totalExpenses).toLocaleString()}
- Available Cash Balance: ₦${Number(cashBalance).toLocaleString()}
- Departmental Budget Overruns: ${budgetOverruns.length > 0 ? budgetOverruns.join(', ') : 'None'}

Provide 3 short, friendly, plain-language business recommendations to help the business owner manage cash better.

Return a JSON object:
{
  "healthStatus": "Healthy Business", "Needs Attention", or "Action Required",
  "recommendations": [
    "First action-oriented recommendation",
    "Second action-oriented recommendation",
    "Third action-oriented recommendation"
  ]
}`;

    return await this.callOpenRouter([
      { role: 'system', content: 'You provide supportive, plain-language financial advice for African small business owners in JSON format.' },
      { role: 'user', content: prompt },
    ]);
  }
}
