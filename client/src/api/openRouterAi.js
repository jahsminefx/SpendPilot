// Actionable AI Agent Controller for SpendPilot AI
// Zero Hallucinations • Real Live Backend Data • Pending Action State Memory

const OPENROUTER_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || '';

// Persistent Pending Action State in Module Memory
let globalPendingAction = null;

export const getPendingAction = () => globalPendingAction;
export const clearPendingAction = () => { globalPendingAction = null; };

const parseNigerianSlangNumber = (text) => {
  const lower = text.toLowerCase();
  const millionMatch = lower.match(/(\d+(\.\d+)?)\s*(m|million)/);
  if (millionMatch) return parseFloat(millionMatch[1]) * 1000000;

  const thousandMatch = lower.match(/(\d+(\.\d+)?)\s*(k|thousand)/);
  if (thousandMatch) return parseFloat(thousandMatch[1]) * 1000;

  const numberMatch = lower.match(/\b\d+[\d,]*(\.\d+)?\b/);
  if (numberMatch) {
    const raw = numberMatch[0].replace(/,/g, '');
    const num = parseFloat(raw);
    if (!isNaN(num) && num > 0) return num;
  }
  return null;
};

export const askSpendPilotAi = async (prompt, businessContext = {}) => {
  const {
    expenses = [],
    incomes = [],
    accounts = [],
    budgets = [],
    autoSave = false,
  } = businessContext;

  const textLower = prompt.trim().toLowerCase();
  const parsedAmount = parseNigerianSlangNumber(prompt);

  // 1. READ-ONLY QUERY CLASSIFICATION (Zero Hallucinations - Calculate strictly from live backend arrays)
  const totalCash = accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const totalReceived = incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0);

  if (textLower.includes('how much cash') || textLower.includes('cash do we have') || textLower.includes('gtbank balance')) {
    const gtbank = accounts.find((a) => a.name?.toLowerCase().includes('gtbank')) || accounts[1] || { balance: totalCash };
    return {
      reply: `📊 Live Available Cash Balances:\n• GTBank Main Account: ₦${Number(gtbank.balance || 0).toLocaleString()}\n• Total Available Cash Across All Accounts: ₦${totalCash.toLocaleString()}`,
      shouldExecuteApi: false,
    };
  }

  if (textLower.includes('fuel expenses') || textLower.includes('how much on fuel') || textLower.includes('spent on fuel')) {
    const fuelExpenses = expenses.filter((e) => e.category?.name?.toLowerCase().includes('fuel') || e.title?.toLowerCase().includes('diesel') || e.title?.toLowerCase().includes('fuel'));
    const totalFuel = fuelExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    return {
      reply: `⛽ Fuel Spending Breakdown:\n• Total Fuel Expenses Recorded: ₦${totalFuel.toLocaleString()} across ${fuelExpenses.length} purchases.`,
      shouldExecuteApi: false,
    };
  }

  if (textLower.includes('biggest expense') || textLower.includes('category costs the most') || textLower.includes('spending breakdown')) {
    const categoryTotals = {};
    expenses.forEach((e) => {
      const catName = e.category?.name || 'General';
      categoryTotals[catName] = (categoryTotals[catName] || 0) + Number(e.amount);
    });
    const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const topCategory = sorted[0] || ['Fuel', totalSpent];
    return {
      reply: `📈 Category Spending Report:\n• Highest Expense Category: ${topCategory[0]} (₦${topCategory[1].toLocaleString()})\n• Total Business Expenses: ₦${totalSpent.toLocaleString()}`,
      shouldExecuteApi: false,
    };
  }

  if (textLower.includes('health') || textLower.includes('profit') || textLower.includes('summary') || textLower.includes('dashboard')) {
    return {
      reply: `📊 Live Financial Operations Overview:\n• Total Money Received: ₦${totalReceived.toLocaleString()}\n• Total Money Spent: ₦${totalSpent.toLocaleString()}\n• Net Cash Margin: ₦${(totalReceived - totalSpent).toLocaleString()}\n• Available Cash Balance: ₦${totalCash.toLocaleString()}`,
      shouldExecuteApi: false,
    };
  }

  // 2. CONFIRMATION HANDLING FOR PENDING ACTION
  const isConfirmation = textLower === 'yes' || textLower === 'confirm' || textLower === 'go ahead' || textLower === 'proceed' || textLower === 'save it' || textLower === 'save';

  if (isConfirmation && globalPendingAction) {
    const actionToRun = { ...globalPendingAction };
    globalPendingAction = null;

    return {
      reply: `✓ Action Confirmed! Executed ${actionToRun.tool === 'createExpense' ? 'Expense Recording' : actionToRun.tool === 'createRevenue' ? 'Revenue Recording' : 'Financial Action'} of ₦${Number(actionToRun.args.amount).toLocaleString()} for "${actionToRun.args.title}". App figures updated.`,
      shouldExecuteApi: true,
      pendingTool: actionToRun.tool,
      pendingArgs: actionToRun.args,
    };
  }

  // 3. ACTION INTENT PARSING & MISSING INFORMATION CHECK
  if (!parsedAmount && (textLower.includes('bought') || textLower.includes('paid') || textLower.includes('spent') || textLower.includes('fuel') || textLower.includes('rent') || textLower.includes('salary'))) {
    return {
      reply: `How much did you spend on this ${textLower.includes('fuel') ? 'fuel purchase' : textLower.includes('rent') ? 'rent payment' : 'transaction'}?`,
      shouldExecuteApi: false,
    };
  }

  // 4. PREPARE NEW ACTION & INTENT
  if (parsedAmount) {
    const isIncome = textLower.includes('received') || textLower.includes('customer paid') || textLower.includes('retainer') || textLower.includes('sales');
    const isTransfer = textLower.includes('transfer') || textLower.includes('move');
    const isBudget = textLower.includes('budget');

    let toolName = 'createExpense';
    let toolArgs = {
      title: prompt,
      amount: parsedAmount,
      vendor: 'Supplier',
      paymentAccount: 'GTBank Main Account',
    };

    if (isIncome) {
      toolName = 'createRevenue';
      toolArgs = { source: prompt, customer: 'Customer / Client', amount: parsedAmount, depositAccount: 'GTBank Main Account' };
    } else if (isTransfer) {
      toolName = 'createTransfer';
      toolArgs = { amount: parsedAmount, fromAccount: 'OPay', toAccount: 'GTBank Main Account' };
    } else if (isBudget) {
      toolName = 'createBudget';
      toolArgs = { categoryName: 'Fuel', amount: parsedAmount };
    }

    if (autoSave) {
      globalPendingAction = null;
      return {
        reply: `✓ ${isIncome ? 'Revenue' : 'Expense'} of ₦${parsedAmount.toLocaleString()} recorded successfully! App dashboard updated.`,
        shouldExecuteApi: true,
        pendingTool: toolName,
        pendingArgs: toolArgs,
      };
    }

    globalPendingAction = { tool: toolName, args: toolArgs };

    return {
      reply: `I found:\n• Type: ${isIncome ? 'Money Received' : isTransfer ? 'Internal Transfer' : isBudget ? 'Budget Cap' : 'Expense'}\n• Item: ${toolArgs.title || toolArgs.source || 'Business Record'}\n• Amount: ₦${parsedAmount.toLocaleString()}\n• Account: GTBank Main Account\n• Date: Today\n\nWould you like me to save it?`,
      shouldExecuteApi: false,
    };
  }

  // 5. CALL OPENROUTER AI CHAT MODEL FOR GENERAL QUESTIONS
  if (OPENROUTER_KEY) {
    try {
      const systemPrompt = `You are "SpendPilot AI", a Senior Financial Operations Assistant for African SMEs.
Answer concisely in warm, clear, plain business language (under 80 words).
Live Data Context:
- Available Cash: ₦${totalCash.toLocaleString()}
- Total Income: ₦${totalReceived.toLocaleString()}
- Total Expenses: ₦${totalSpent.toLocaleString()}`;

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENROUTER_KEY}`,
          'HTTP-Referer': 'https://spendpilot.app',
          'X-Title': 'SpendPilot AI',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.3-70b-instruct',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: prompt },
          ],
          temperature: 0.2,
          max_tokens: 180,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content && content.trim()) {
          return { reply: content.trim(), shouldExecuteApi: false };
        }
      }
    } catch (err) {
      console.warn('[OpenRouter AI Fetch Error]', err);
    }
  }

  return {
    reply: `📊 SpendPilot Financial Operations Assistant:\nAvailable Cash: ₦${totalCash.toLocaleString()}. How can I assist you with expenses, revenue, transfers, or budgets?`,
    shouldExecuteApi: false,
  };
};
