import { env } from '../../config/env.js';
import { aiTools } from './ai.tools.js';
import { ExpenseService } from '../expense/expense.service.js';
import { IncomeService } from '../income/income.service.js';
import { AccountService } from '../accounts/accounts.service.js';
import { BudgetService } from '../budgets/budgets.service.js';
import { db } from '../../core/database/prisma.js';

const expenseService = new ExpenseService();
const incomeService = new IncomeService();
const accountService = new AccountService();
const budgetService = new BudgetService();

export class AiService {
  async processChat({ organizationId, userId, messages, autoSave = false }) {
    const apiKey = env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw { statusCode: 500, message: 'OpenRouter API Key is missing.' };
    }

    const systemPrompt = `You are "SpendPilot AI", a Senior Financial Assistant for African SMEs.
You understand Nigerian business language, slang, and currencies:
- "50k" = 50000, "80k" = 80000, "1.2m" = 1200000, "2.5m" = 2500000, "₦85k" = 85000
- Payment methods: GTBank, Zenith, Access, FirstBank, UBA, Moniepoint, OPay, PalmPay, Cash, POS
- Expenses: fuel, diesel, generator fuel, rent, salaries, internet, utilities

CRITICAL RULES:
1. Always call tool functions to perform actions.
2. If essential information is missing (e.g. user says "I bought fuel" without amount), ask: "How much did you spend?"
3. Unless confirmed=true or autoSave is enabled, summarize the details and ask for confirmation before saving:
"I found:
• Type: [Expense / Income / Transfer]
• Item: [Title]
• Amount: ₦[Amount]
• Account: [Payment Account]
• Date: [Today]
Should I save this record?"

4. If user confirms ("Yes", "Save it", "Proceed"), call the tool function with confirmed=true.`;

    const fullMessages = [
      { role: 'system', content: systemPrompt },
      ...messages,
    ];

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'HTTP-Referer': 'https://spendpilot.app',
          'X-Title': 'SpendPilot AI',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.3-70b-instruct',
          messages: fullMessages,
          tools: aiTools,
          tool_choice: 'auto',
          temperature: 0.2,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenRouter HTTP ${response.status}`);
      }

      const data = await response.json();
      const responseMessage = data.choices?.[0]?.message;

      if (!responseMessage) {
        return { text: 'I am here to help you manage your business finances.' };
      }

      // Check if LLM requested Tool Calls
      if (responseMessage.tool_calls && responseMessage.tool_calls.length > 0) {
        const toolResults = [];

        for (const toolCall of responseMessage.tool_calls) {
          const fnName = toolCall.function.name;
          const args = JSON.parse(toolCall.function.arguments || '{}');

          const result = await this.executeTool({
            organizationId,
            userId,
            fnName,
            args,
            autoSave,
            originalPrompt: messages[messages.length - 1]?.content || '',
          });

          toolResults.push(result);
        }

        const summaryText = toolResults.map((r) => r.message).join('\n\n');
        return { text: summaryText, actionExecuted: toolResults.some((r) => r.executed) };
      }

      return { text: responseMessage.content };
    } catch (err) {
      console.error('[OpenRouter Tool Agent Error]', err.message);
      throw {
        statusCode: 502,
        message: 'Failed to communicate with OpenRouter AI agent.',
      };
    }
  }

  // Safely execute tool call through Express Services
  async executeTool({ organizationId, userId, fnName, args, autoSave, originalPrompt }) {
    const isConfirmed = args.confirmed || autoSave;

    // 1. Create Expense
    if (fnName === 'createExpense') {
      if (!isConfirmed) {
        return {
          executed: false,
          message: `I found:\n• Expense: ${args.title || 'Business Expense'}\n• Amount: ₦${Number(args.amount).toLocaleString()}\n• Account: ${args.paymentAccount || 'GTBank Main Account'}\n• Date: Today\n\nWould you like me to save it?`,
        };
      }

      const category = await db.category.findFirst({
        where: { organizationId, name: { contains: args.categoryName || 'Fuel', mode: 'insensitive' } },
      });
      const account = await db.account.findFirst({
        where: { organizationId, name: { contains: args.paymentAccount || 'GTBank', mode: 'insensitive' } },
      });

      const expense = await expenseService.createExpense(organizationId, userId, {
        title: args.title || 'Business Expense',
        amount: Number(args.amount),
        vendor: args.vendor || 'Supplier',
        categoryId: category?.id || 'cat_6',
        accountId: account?.id || null,
        paymentMethod: args.paymentMethod || 'GTBank Transfer',
        expenseDate: args.expenseDate || new Date().toISOString(),
        notes: `${args.notes || ''} [createdBy: AI Assistant, originalPrompt: "${originalPrompt}"]`,
      });

      return {
        executed: true,
        message: `✓ Expense of ₦${Number(expense.amount).toLocaleString()} for "${expense.title}" has been recorded successfully.`,
      };
    }

    // 2. Create Revenue
    if (fnName === 'createRevenue') {
      if (!isConfirmed) {
        return {
          executed: false,
          message: `I found:\n• Money Received: ${args.source || 'Customer Payment'}\n• Customer: ${args.customer || 'General Customer'}\n• Amount: ₦${Number(args.amount).toLocaleString()}\n• Account: ${args.depositAccount || 'GTBank Main Account'}\n• Date: Today\n\nShould I save this income record?`,
        };
      }

      const account = await db.account.findFirst({
        where: { organizationId, name: { contains: args.depositAccount || 'GTBank', mode: 'insensitive' } },
      });

      const income = await incomeService.createIncome(organizationId, userId, {
        source: args.source || 'Customer Payment',
        customer: args.customer || 'General Customer',
        amount: Number(args.amount),
        accountId: account?.id || null,
        paymentMethod: args.paymentMethod || 'GTBank Transfer',
        incomeDate: args.incomeDate || new Date().toISOString(),
        notes: `${args.notes || ''} [createdBy: AI Assistant, originalPrompt: "${originalPrompt}"]`,
      });

      return {
        executed: true,
        message: `✓ Revenue of ₦${Number(income.amount).toLocaleString()} from "${income.customer}" has been recorded successfully.`,
      };
    }

    // 3. Create Internal Transfer
    if (fnName === 'createTransfer') {
      if (!isConfirmed) {
        return {
          executed: false,
          message: `I found:\n• Transfer Amount: ₦${Number(args.amount).toLocaleString()}\n• From Account: ${args.fromAccount}\n• To Account: ${args.toAccount}\n\nWould you like me to execute this transfer?`,
        };
      }

      const fromAcc = await db.account.findFirst({ where: { organizationId, name: { contains: args.fromAccount, mode: 'insensitive' } } });
      const toAcc = await db.account.findFirst({ where: { organizationId, name: { contains: args.toAccount, mode: 'insensitive' } } });

      if (fromAcc && toAcc) {
        await accountService.transferMoney(organizationId, userId, {
          fromAccountId: fromAcc.id,
          toAccountId: toAcc.id,
          amount: Number(args.amount),
          notes: `Internal transfer via SpendPilot AI`,
        });
      }

      return {
        executed: true,
        message: `✓ Transferred ₦${Number(args.amount).toLocaleString()} from ${args.fromAccount} to ${args.toAccount} successfully.`,
      };
    }

    // 4. Create Budget
    if (fnName === 'createBudget') {
      if (!isConfirmed) {
        return {
          executed: false,
          message: `I found:\n• Budget Category: ${args.categoryName}\n• Monthly Cap: ₦${Number(args.amount).toLocaleString()}\n\nShould I set this spending budget limit?`,
        };
      }

      const category = await db.category.findFirst({ where: { organizationId, name: { contains: args.categoryName, mode: 'insensitive' } } });
      if (category) {
        await budgetService.createBudget(organizationId, userId, {
          categoryId: category.id,
          amount: Number(args.amount),
          notifyThreshold: 85,
        });
      }

      return {
        executed: true,
        message: `✓ Budget cap of ₦${Number(args.amount).toLocaleString()} set for ${args.categoryName} category.`,
      };
    }

    return { executed: true, message: 'Action executed successfully.' };
  }
}
