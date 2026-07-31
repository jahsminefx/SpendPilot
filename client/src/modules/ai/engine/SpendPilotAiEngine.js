// SpendPilotAiEngine.js - Strict Verified Execution AI Orchestrator
import { IntentDetector } from './IntentDetector';
import { EntityExtractor } from './EntityExtractor';
import { CategoryClassifier } from './CategoryClassifier';
import { AccountResolver } from './AccountResolver';
import { DescriptionGenerator } from './DescriptionGenerator';
import { ConversationStateManager } from './ConversationStateManager';
import { CorrectionEngine } from './CorrectionEngine';
import { UndoEngine } from './UndoEngine';
import { DuplicateDetector } from './DuplicateDetector';
import { BankAlertParser } from './BankAlertParser';
import { CfoInsightsEngine } from './CfoInsightsEngine';
import { ResponseFormatter } from './ResponseFormatter';
import { FinancialPlanner } from './FinancialPlanner';
import { BusinessGoalsEngine } from './BusinessGoalsEngine';
import { BusinessHealthEngine } from './BusinessHealthEngine';
import { MonthlyReviewEngine } from './MonthlyReviewEngine';
import { AccountingExplainer } from './AccountingExplainer';
import { CommandPaletteParser } from './CommandPaletteParser';
import { AiSearchEngine } from './AiSearchEngine';
import { WorkflowEngine } from './WorkflowEngine';

export class SpendPilotAiEngine {
  static async processPrompt(prompt, context = {}) {
    let textTrimmed = prompt.trim();

    // 0. SLASH COMMAND PALETTE PARSER (/expense, /transfer, /balance, /health)
    if (CommandPaletteParser.isCommand(textTrimmed)) {
      const parsedCmd = CommandPaletteParser.parseCommand(textTrimmed);
      textTrimmed = parsedCmd.prompt;
    }

    const { expenses = [], incomes = [], accounts = [], budgets = [], autoSave = false } = context;
    const pendingState = ConversationStateManager.getPendingState();

    // 1. NATURAL LANGUAGE SEARCH
    if (textTrimmed.toLowerCase().startsWith('find') || textTrimmed.toLowerCase().startsWith('search') || textTrimmed.toLowerCase().startsWith('who received')) {
      const searchResults = AiSearchEngine.search(textTrimmed, expenses, incomes, accounts);
      return {
        reply: AiSearchEngine.formatSearchResults(textTrimmed, searchResults),
        shouldRefresh: false,
      };
    }

    // 2. FINANCIAL PLANNER & SCENARIO SIMULATION
    if (FinancialPlanner.isPlanningQuery(textTrimmed)) {
      return {
        reply: FinancialPlanner.simulateScenario(textTrimmed, accounts, expenses),
        shouldRefresh: false,
      };
    }

    // 3. ACCOUNTING EXPLAINER
    if (textTrimmed.toLowerCase().includes('why did my cash') || textTrimmed.toLowerCase().includes('why is this a debit') || textTrimmed.toLowerCase().includes('explain accounting')) {
      return {
        reply: AccountingExplainer.explain(textTrimmed),
        shouldRefresh: false,
      };
    }

    // 4. BUSINESS HEALTH & GOALS
    if (textTrimmed.toLowerCase().includes('health score') || textTrimmed.toLowerCase().includes('health index')) {
      return {
        reply: BusinessHealthEngine.calculateHealthScore(expenses, incomes, accounts, budgets),
        shouldRefresh: false,
      };
    }

    if (textTrimmed.toLowerCase().includes('goals') || textTrimmed.toLowerCase().includes('kpi')) {
      return {
        reply: BusinessGoalsEngine.getGoalsStatus(expenses, incomes, accounts),
        shouldRefresh: false,
      };
    }

    if (textTrimmed.toLowerCase().includes('monthly review') || textTrimmed.toLowerCase().includes('cfo report')) {
      return {
        reply: MonthlyReviewEngine.generateReview('July 2026', expenses, incomes, accounts),
        shouldRefresh: false,
      };
    }

    // 5. UNDO / REVERSAL COMMANDS
    if (UndoEngine.isUndoCommand(textTrimmed)) {
      const undoResult = await UndoEngine.reverseLastTransaction(expenses, incomes, accounts);
      return { reply: undoResult.message, shouldRefresh: undoResult.success };
    }

    // 6. CANCEL SUPPORT
    const intent = IntentDetector.detect(textTrimmed);
    if (intent === 'CANCEL') {
      ConversationStateManager.clearPendingState();
      return { reply: ResponseFormatter.formatCancel(), shouldRefresh: false };
    }

    // 7. BANK ALERT SMS PARSING
    if (BankAlertParser.isBankAlert(textTrimmed)) {
      const parsedAlert = BankAlertParser.parseAlert(textTrimmed, accounts);
      const state = {
        intent: parsedAlert.type,
        category: parsedAlert.category,
        description: parsedAlert.description,
        amount: parsedAlert.amount,
        account: parsedAlert.account,
        vendor: parsedAlert.vendorOrCustomer,
        date: parsedAlert.date,
      };

      if (autoSave) {
        let result = null;
        if (parsedAlert.type === 'EXPENSE') {
          result = await WorkflowEngine.executeExpenseWorkflow({ title: parsedAlert.description, amount: parsedAlert.amount, accountName: parsedAlert.account.name, category: parsedAlert.category, date: parsedAlert.date }, accounts);
        } else {
          result = await WorkflowEngine.executeRevenueWorkflow({ source: parsedAlert.description, amount: parsedAlert.amount, accountName: parsedAlert.account.name, date: parsedAlert.date }, accounts);
        }
        return { reply: result.reply, shouldRefresh: result.success };
      }

      ConversationStateManager.setPendingState(state);
      return {
        reply: ResponseFormatter.formatSummary({ type: parsedAlert.type === 'EXPENSE' ? 'Expense' : 'Money Received', category: parsedAlert.category, description: parsedAlert.description, amount: parsedAlert.amount, account: parsedAlert.account.name }),
        shouldRefresh: false,
        pendingState: state,
      };
    }

    // 8. SMART CORRECTIONS ON PENDING STATE
    if (pendingState && CorrectionEngine.isCorrection(textTrimmed)) {
      const correctedState = CorrectionEngine.applyCorrection(textTrimmed, pendingState, accounts);
      ConversationStateManager.setPendingState(correctedState);
      return {
        reply: ResponseFormatter.formatSummary({
          type: correctedState.intent === 'EXPENSE' ? 'Expense' : 'Money Received',
          category: correctedState.category,
          description: correctedState.description,
          amount: correctedState.amount,
          account: correctedState.account?.name || 'GTBank Main Account',
        }),
        shouldRefresh: false,
        pendingState: correctedState,
      };
    }

    // 9. CONFIRMATION OF PENDING STATE (STRICT VERIFIED EXECUTION FLOW)
    if (intent === 'CONFIRMATION' && pendingState) {
      const stateToRun = { ...pendingState };
      console.log('[AI Confirmation Flow] Received confirmation. Processing pending action:', stateToRun);

      let result = { success: false, reply: "I couldn't process that transaction." };

      if (stateToRun.intent === 'EXPENSE') {
        result = await WorkflowEngine.executeExpenseWorkflow({
          title: stateToRun.description,
          amount: stateToRun.amount,
          accountName: stateToRun.account?.name || 'GTBank Main Account',
          category: stateToRun.category,
          date: stateToRun.date,
        }, accounts);
      } else if (stateToRun.intent === 'REVENUE') {
        result = await WorkflowEngine.executeRevenueWorkflow({
          source: stateToRun.description,
          amount: stateToRun.amount,
          accountName: stateToRun.account?.name || 'GTBank Main Account',
          customer: stateToRun.customer,
          date: stateToRun.date,
        }, accounts);
      } else if (stateToRun.intent === 'TRANSFER') {
        result = await WorkflowEngine.executeTransferWorkflow({
          amount: stateToRun.amount,
          fromAccount: stateToRun.fromAccount || { id: 'acc_1', name: 'Cash Vault' },
          toAccount: stateToRun.toAccount || { id: 'acc_2', name: 'Moniepoint POS' },
        }, accounts);
      }

      if (result.success) {
        ConversationStateManager.clearPendingState();
        console.log('[AI Confirmation Flow] Transaction verified by backend. Pending action cleared: true. Triggering dashboard refresh.');
        return { reply: result.reply, shouldRefresh: true };
      } else {
        console.warn('[AI Confirmation Flow] Transaction execution failed. Pending action cleared: false. Error:', result.reply);
        return { reply: result.reply, shouldRefresh: false };
      }
    }

    // 10. CONTINUATION FOR MISSING FIELD FOLLOW-UPS
    if (pendingState && !['REPORTS', 'BALANCE', 'ANALYTICS'].includes(intent)) {
      const parsedAmount = EntityExtractor.parseAmount(textTrimmed);
      if (parsedAmount && !pendingState.amount) {
        pendingState.amount = parsedAmount;
        ConversationStateManager.setPendingState(pendingState);

        return {
          reply: ResponseFormatter.formatSummary({
            type: pendingState.intent === 'EXPENSE' ? 'Expense' : 'Money Received',
            category: pendingState.category,
            description: pendingState.description,
            amount: pendingState.amount,
            account: pendingState.account?.name || 'GTBank Main Account',
          }),
          shouldRefresh: false,
          pendingState,
        };
      }
    }

    // 11. READ-ONLY QUERY ENGINES
    if (intent === 'BALANCE') {
      const totalCash = accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
      const gtbank = accounts.find((a) => a.name?.toLowerCase().includes('gtbank')) || accounts[1] || { balance: totalCash };
      return {
        reply: `📊 Live Cash Balances:\n• GTBank Main Account: ₦${Number(gtbank.balance || 0).toLocaleString()}\n• Total Available Cash Balance: ₦${totalCash.toLocaleString()}`,
        shouldRefresh: false,
      };
    }

    if (intent === 'REPORTS') {
      const fuelExpenses = expenses.filter((e) => e.category?.name?.toLowerCase().includes('fuel') || e.title?.toLowerCase().includes('diesel'));
      const totalFuel = fuelExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
      return {
        reply: `⛽ Spending Report:\n• Total Fuel Expenses Recorded: ₦${totalFuel.toLocaleString()} across ${fuelExpenses.length} entries.\n• Total Business Expenses: ₦${expenses.reduce((s, e) => s + Number(e.amount), 0).toLocaleString()}`,
        shouldRefresh: false,
      };
    }

    if (intent === 'ANALYTICS') {
      return {
        reply: CfoInsightsEngine.generateInsights(expenses, incomes, accounts),
        shouldRefresh: false,
      };
    }

    // 12. INTERNAL TRANSFER INTENT
    if (intent === 'TRANSFER') {
      const amount = EntityExtractor.parseAmount(textTrimmed);
      const fromAccount = AccountResolver.resolve(textTrimmed.split('from')[1] || 'cash', accounts);
      const toAccount = AccountResolver.resolve(textTrimmed.split('to')[1] || 'moniepoint', accounts);

      const state = {
        intent: 'TRANSFER',
        amount: amount || 250000,
        fromAccount,
        toAccount,
      };

      if (autoSave) {
        const result = await WorkflowEngine.executeTransferWorkflow({ amount: state.amount, fromAccount, toAccount }, accounts);
        return { reply: result.reply, shouldRefresh: result.success };
      }

      ConversationStateManager.setPendingState(state);
      return {
        reply: `I understood the following transfer:\n\n• Type: Internal Transfer\n• From: ${fromAccount.name}\n• To: ${toAccount.name}\n• Amount: ₦${Number(state.amount).toLocaleString()}\n• Date: Today\n\nWould you like me to execute this transfer?`,
        shouldRefresh: false,
        pendingState: state,
      };
    }

    // 13. EXPENSE & REVENUE ACTION INTENTS
    if (intent === 'EXPENSE' || intent === 'REVENUE') {
      const amount = EntityExtractor.parseAmount(textTrimmed);
      const category = CategoryClassifier.classify(textTrimmed);
      const account = AccountResolver.resolve(textTrimmed, accounts);
      const description = intent === 'EXPENSE'
        ? DescriptionGenerator.generateExpenseDescription(textTrimmed)
        : DescriptionGenerator.generateRevenueDescription(textTrimmed);

      // Duplicate Check
      if (amount) {
        const dupCheck = DuplicateDetector.checkDuplicate(amount, description, expenses, incomes);
        if (dupCheck.isDuplicate) {
          const state = { intent, category, description, amount, account, date: 'Today' };
          ConversationStateManager.setPendingState(state);
          return {
            reply: dupCheck.warning,
            shouldRefresh: false,
            pendingState: state,
          };
        }
      }

      // Check missing amount
      if (!amount) {
        const state = { intent, category, description, account, date: 'Today' };
        ConversationStateManager.setPendingState(state);
        return {
          reply: `How much did you ${intent === 'EXPENSE' ? 'spend on' : 'receive for'} this transaction?`,
          shouldRefresh: false,
        };
      }

      const state = {
        intent,
        category,
        description,
        amount,
        account,
        date: 'Today',
      };

      if (autoSave) {
        let result = null;
        if (intent === 'EXPENSE') {
          result = await WorkflowEngine.executeExpenseWorkflow({ title: description, amount, accountName: account.name, category, date: 'Today' }, accounts);
        } else {
          result = await WorkflowEngine.executeRevenueWorkflow({ source: description, amount, accountName: account.name, date: 'Today' }, accounts);
        }

        return { reply: result.reply, shouldRefresh: result.success };
      }

      ConversationStateManager.setPendingState(state);
      return {
        reply: ResponseFormatter.formatSummary({
          type: intent === 'EXPENSE' ? 'Expense' : 'Money Received',
          category,
          description,
          amount,
          account: account.name,
        }),
        shouldRefresh: false,
        pendingState: state,
      };
    }

    // DEFAULT
    const totalCash = accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
    return {
      reply: `📊 SpendPilot Autonomous Finance Platform:\nAvailable Cash: ₦${totalCash.toLocaleString()}. Command me via natural prompt or slash commands (/expense, /transfer, /search, /health).`,
      shouldRefresh: false,
    };
  }
}
