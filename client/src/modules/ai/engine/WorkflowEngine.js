// WorkflowEngine.js - Verified Backend Transaction Execution Pipeline
import { api } from '../../../api/axios';
import { CfoPersonalityFormatter } from './CfoPersonalityFormatter';
import { CategoryClassifier } from './CategoryClassifier';
import { AccountResolver } from './AccountResolver';

export class WorkflowEngine {
  static async executeExpenseWorkflow({ title, amount, accountName, category, date }, accounts = []) {
    const endpoint = '/expenses';
    const categoryId = CategoryClassifier.getCategoryId(category);
    const targetAccount = AccountResolver.resolve(accountName, accounts);

    const payload = {
      title: title || 'Business Purchase',
      amount: Number(amount),
      vendor: 'General Supplier',
      categoryId,
      accountId: targetAccount?.id || 'acc_2',
      paymentMethod: targetAccount?.name || accountName || 'GTBank Transfer',
      expenseDate: date || new Date().toISOString().split('T')[0],
      notes: 'Recorded via Verified AI Action Agent',
    };

    console.log('[AI Execution Pipeline] Pending Action Before Execution: Expense', payload);
    console.log('[AI Execution Pipeline] API Endpoint:', endpoint);
    console.log('[AI Execution Pipeline] Request Payload:', JSON.stringify(payload));

    try {
      const res = await api.post(endpoint, payload);
      console.log('[AI Execution Pipeline] HTTP Status Code:', res.status);
      console.log('[AI Execution Pipeline] Response Body:', res.data);

      if (res.status >= 200 && res.status < 300) {
        const accountsRes = await api.get('/accounts').catch(() => ({ data: accounts }));
        const rawData = accountsRes.data?.data || accountsRes.data;
        const updatedAccounts = Array.isArray(rawData) ? rawData : accounts;

        const totalCash = updatedAccounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
        const runwayMonths = Math.round((totalCash / 300000) * 10) / 10;

        console.log('[AI Execution Pipeline] Success: Persisted to DB. Total Cash Updated to ₦' + totalCash.toLocaleString());
        return {
          success: true,
          reply: CfoPersonalityFormatter.formatExpenseImpact(title, amount, targetAccount?.name || accountName, totalCash, runwayMonths),
        };
      } else {
        console.error('[AI Execution Pipeline] Failed with non-2xx status:', res.status, res.data);
        return {
          success: false,
          reply: `I couldn't save that expense. The server returned an error (${res.status}). Your transaction was not recorded.`,
        };
      }
    } catch (err) {
      console.error('[AI Execution Pipeline] Exception Thrown during Expense Execution:', err);
      const serverErrMsg = err.response?.data?.error || err.response?.data?.message || err.message || 'Server Connection Error';
      return {
        success: false,
        reply: `I couldn't save that expense. Server error details: "${serverErrMsg}". Your transaction was not recorded.`,
      };
    }
  }

  static async executeRevenueWorkflow({ source, amount, accountName, customer, date }, accounts = []) {
    const endpoint = '/income';
    const targetAccount = AccountResolver.resolve(accountName, accounts);

    const payload = {
      source: source || 'Customer Payment',
      customer: customer || 'Customer',
      amount: Number(amount),
      accountId: targetAccount?.id || 'acc_2',
      paymentMethod: targetAccount?.name || accountName || 'GTBank Transfer',
      incomeDate: date || new Date().toISOString().split('T')[0],
      notes: 'Recorded via Verified AI Action Agent',
    };

    console.log('[AI Execution Pipeline] Pending Action Before Execution: Revenue', payload);
    console.log('[AI Execution Pipeline] API Endpoint:', endpoint);
    console.log('[AI Execution Pipeline] Request Payload:', JSON.stringify(payload));

    try {
      const res = await api.post(endpoint, payload);
      console.log('[AI Execution Pipeline] HTTP Status Code:', res.status);
      console.log('[AI Execution Pipeline] Response Body:', res.data);

      if (res.status >= 200 && res.status < 300) {
        const accountsRes = await api.get('/accounts').catch(() => ({ data: accounts }));
        const rawData = accountsRes.data?.data || accountsRes.data;
        const updatedAccounts = Array.isArray(rawData) ? rawData : accounts;

        const totalCash = updatedAccounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
        const runwayMonths = Math.round((totalCash / 300000) * 10) / 10;

        console.log('[AI Execution Pipeline] Success: Persisted to DB. Total Cash Updated to ₦' + totalCash.toLocaleString());
        return {
          success: true,
          reply: CfoPersonalityFormatter.formatRevenueImpact(source, amount, targetAccount?.name || accountName, totalCash, runwayMonths),
        };
      } else {
        console.error('[AI Execution Pipeline] Failed with non-2xx status:', res.status, res.data);
        return {
          success: false,
          reply: `I couldn't save that revenue entry. The server returned an error (${res.status}). Your transaction was not recorded.`,
        };
      }
    } catch (err) {
      console.error('[AI Execution Pipeline] Exception Thrown during Revenue Execution:', err);
      const serverErrMsg = err.response?.data?.error || err.response?.data?.message || err.message || 'Server Connection Error';
      return {
        success: false,
        reply: `I couldn't save that revenue entry. Server error details: "${serverErrMsg}". Your transaction was not recorded.`,
      };
    }
  }

  static async executeTransferWorkflow({ amount, fromAccount, toAccount }, accounts = []) {
    const endpoint = '/accounts/transfer';
    const payload = {
      fromAccountId: fromAccount.id || 'acc_1',
      toAccountId: toAccount.id || 'acc_2',
      amount: Number(amount),
    };

    console.log('[AI Execution Pipeline] Pending Action Before Execution: Transfer', payload);
    console.log('[AI Execution Pipeline] API Endpoint:', endpoint);
    console.log('[AI Execution Pipeline] Request Payload:', JSON.stringify(payload));

    try {
      const res = await api.post(endpoint, payload);
      console.log('[AI Execution Pipeline] HTTP Status Code:', res.status);
      console.log('[AI Execution Pipeline] Response Body:', res.data);

      if (res.status >= 200 && res.status < 300) {
        const accountsRes = await api.get('/accounts').catch(() => ({ data: accounts }));
        const rawData = accountsRes.data?.data || accountsRes.data;
        const updatedAccounts = Array.isArray(rawData) ? rawData : accounts;

        const totalCash = updatedAccounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);

        console.log('[AI Execution Pipeline] Success: Persisted to DB. Total Cash Updated to ₦' + totalCash.toLocaleString());
        return {
          success: true,
          reply: CfoPersonalityFormatter.formatTransferImpact(amount, fromAccount.name, toAccount.name, totalCash),
        };
      } else {
        console.error('[AI Execution Pipeline] Transfer Failed with status:', res.status, res.data);
        return {
          success: false,
          reply: `I couldn't complete that internal transfer. The server returned an error (${res.status}).`,
        };
      }
    } catch (err) {
      console.error('[AI Execution Pipeline] Exception Thrown during Transfer Execution:', err);
      const serverErrMsg = err.response?.data?.error || err.response?.data?.message || err.message || 'Server Connection Error';
      return {
        success: false,
        reply: `I couldn't complete that internal transfer. Server error details: "${serverErrMsg}".`,
      };
    }
  }
}
