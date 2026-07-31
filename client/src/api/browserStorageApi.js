// Standalone Client-Side Browser Storage API Engine for GitHub Pages & Offline Preview
const STORAGE_KEY_PREFIX = 'spendpilot_db_';

const defaultSeedData = {
  users: [
    {
      id: 'usr_demo_1',
      email: 'demo@spendpilot.ng',
      fullName: 'SpendPilot Demo SME',
    },
  ],
  organizations: [
    {
      id: 'org_demo_1',
      name: 'SpendPilot Demo SME',
      currency: 'NGN',
    },
  ],
  accounts: [
    { id: 'acc_1', code: '1000', name: 'Petty Cash Vault', type: 'ASSET', balance: 50000 },
    { id: 'acc_2', code: '1010', name: 'GTBank Main Account', type: 'ASSET', balance: 1850000 },
    { id: 'acc_3', code: '1020', name: 'POS Wallet / OPay', type: 'ASSET', balance: 320000 },
    { id: 'acc_4', code: '1030', name: 'Moniepoint POS Account', type: 'ASSET', balance: 180000 },
    { id: 'acc_5', code: '4000', name: 'Sales Revenue', type: 'REVENUE', balance: 4500000 },
  ],
  categories: [
    { id: 'cat_1', name: 'Fuel', color: '#EF4444', icon: 'flame' },
    { id: 'cat_2', name: 'Rent', color: '#3B82F6', icon: 'home' },
    { id: 'cat_3', name: 'Salaries', color: '#10B981', icon: 'users' },
    { id: 'cat_4', name: 'Utilities', color: '#F59E0B', icon: 'zap' },
    { id: 'cat_5', name: 'Internet', color: '#8B5CF6', icon: 'wifi' },
    { id: 'cat_6', name: 'Miscellaneous', color: '#6B7280', icon: 'grid' },
  ],
  expenses: [
    {
      id: 'exp_1',
      title: 'Generator Diesel Fuel Purchase',
      vendor: 'TotalEnergies Station',
      amount: 45000,
      categoryId: 'cat_1',
      category: { name: 'Fuel', color: '#EF4444' },
      paymentMethod: 'GTBank Transfer',
      expenseDate: new Date().toISOString(),
    },
    {
      id: 'exp_2',
      title: 'Office Monthly Space Rent',
      vendor: 'Lagos Island Properties Ltd',
      amount: 350000,
      categoryId: 'cat_2',
      category: { name: 'Rent', color: '#3B82F6' },
      paymentMethod: 'GTBank Transfer',
      expenseDate: new Date().toISOString(),
    },
    {
      id: 'exp_3',
      title: 'Staff Monthly Payroll Disbursement',
      vendor: 'Internal Staff',
      amount: 250000,
      categoryId: 'cat_3',
      category: { name: 'Salaries', color: '#10B981' },
      paymentMethod: 'Bank Transfer',
      expenseDate: new Date().toISOString(),
    },
  ],
  income: [
    {
      id: 'inc_1',
      source: 'Consulting Retainer - Dangote Logistics',
      customer: 'Dangote Logistics Ltd',
      amount: 650000,
      paymentMethod: 'GTBank Transfer',
      referenceNumber: 'INC-908122',
      incomeDate: new Date().toISOString(),
      status: 'RECEIVED',
    },
    {
      id: 'inc_2',
      source: 'Retail Store POS Sales Batch #10',
      customer: 'General POS Customers',
      amount: 320000,
      paymentMethod: 'POS Wallet / OPay',
      referenceNumber: 'INC-908123',
      incomeDate: new Date().toISOString(),
      status: 'RECEIVED',
    },
  ],
  budgets: [
    {
      id: 'bdg_1',
      categoryId: 'cat_1',
      category: { name: 'Fuel', color: '#EF4444' },
      amount: 100000,
      spent: 45000,
      notifyThreshold: 80,
      isExceeded: false,
    },
    {
      id: 'bdg_2',
      categoryId: 'cat_2',
      category: { name: 'Rent', color: '#3B82F6' },
      amount: 400000,
      spent: 350000,
      notifyThreshold: 85,
      isExceeded: false,
    },
  ],
  vendors: [
    {
      id: 'ven_1',
      name: 'TotalEnergies Station',
      email: 'sales@totalenergies.ng',
      phone: '+234 802 111 2222',
      category: 'Fuel Supplier',
      taxId: 'TIN-890123',
      totalSpend: 45000,
      transactionCount: 1,
    },
    {
      id: 'ven_2',
      name: 'Lagos Island Properties Ltd',
      email: 'leasing@lagosproperties.com',
      phone: '+234 803 444 5555',
      category: 'Property & Rent',
      taxId: 'TIN-443210',
      totalSpend: 350000,
      transactionCount: 1,
    },
  ],
  receipts: [
    {
      id: 'rcp_1',
      filename: 'TotalEnergies_Fuel_Receipt.png',
      fileData: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      createdAt: new Date().toISOString(),
    },
  ],
  recurring: [
    {
      id: 'rec_1',
      title: 'Monthly Office Rent Payment',
      type: 'EXPENSE',
      amount: 350000,
      frequency: 'MONTHLY',
      nextRunDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
    },
    {
      id: 'rec_2',
      title: 'Monthly Client Retainer - Dangote',
      type: 'INCOME',
      amount: 650000,
      frequency: 'MONTHLY',
      nextRunDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'ACTIVE',
    },
  ],
  journalEntries: [
    {
      id: 'je_1',
      entryNumber: 'JE-2026-00001',
      description: 'Opening Revenue Liquidity Capital',
      sourceType: 'INITIAL_CAPITAL',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'je_2',
      entryNumber: 'JE-2026-00002',
      description: 'Revenue Inflow: Dangote Retainer',
      sourceType: 'INCOME',
      createdAt: new Date().toISOString(),
    },
  ],
  bankStatements: [
    {
      id: 'stmt_1',
      items: [
        { id: 'st_1', description: 'GTBank Transfer - Dangote Logistics', amount: 650000, type: 'CREDIT', status: 'MATCHED', matchedType: 'INCOME' },
        { id: 'st_2', description: 'TotalEnergies Fuel Generator', amount: -45000, type: 'DEBIT', status: 'MATCHED', matchedType: 'EXPENSE' },
        { id: 'st_3', description: 'Office Monthly Rent Payment', amount: -350000, type: 'DEBIT', status: 'MATCHED', matchedType: 'EXPENSE' },
      ],
    },
  ],
  auditLogs: [
    {
      id: 'log_1',
      action: 'ORGANIZATION_INITIALIZED',
      entity: 'Organization',
      entityId: 'org_demo_1',
      createdAt: new Date().toISOString(),
    },
  ],
};

// Initialize localStorage if empty
const getDb = (table) => {
  const raw = localStorage.getItem(STORAGE_KEY_PREFIX + table);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY_PREFIX + table, JSON.stringify(defaultSeedData[table] || []));
    return defaultSeedData[table] || [];
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return defaultSeedData[table] || [];
  }
};

const setDb = (table, data) => {
  localStorage.setItem(STORAGE_KEY_PREFIX + table, JSON.stringify(data));
};

export const handleBrowserStorageRequest = async (method, url, data) => {
  const cleanUrl = url.replace('/api/v1', '').replace(/^\/+/, '');

  // Auth endpoints
  if (cleanUrl.startsWith('auth/login') || cleanUrl.startsWith('auth/register')) {
    return {
      data: {
        data: {
          user: defaultSeedData.users[0],
          organization: defaultSeedData.organizations[0],
          token: 'demo_jwt_token_spendpilot_123',
        },
      },
    };
  }

  // Expenses
  if (cleanUrl === 'expenses') {
    if (method === 'get') {
      const expenses = getDb('expenses');
      return { data: { data: expenses } };
    }
    if (method === 'post') {
      const expenses = getDb('expenses');
      const categories = getDb('categories');
      const cat = categories.find((c) => c.id === data.categoryId) || { name: 'General', color: '#3B82F6' };
      const newExp = {
        id: `exp_${Date.now()}`,
        ...data,
        category: cat,
        expenseDate: data.expenseDate || new Date().toISOString(),
      };
      expenses.unshift(newExp);
      setDb('expenses', expenses);
      return { data: { data: newExp } };
    }
  }

  if (cleanUrl === 'expenses/categories') {
    return { data: { data: getDb('categories') } };
  }

  // Income
  if (cleanUrl === 'income') {
    if (method === 'get') {
      return { data: { data: getDb('income') } };
    }
    if (method === 'post') {
      const incomes = getDb('income');
      const newInc = {
        id: `inc_${Date.now()}`,
        ...data,
        referenceNumber: data.referenceNumber || `INC-${Date.now().toString().slice(-6)}`,
        status: 'RECEIVED',
      };
      incomes.unshift(newInc);
      setDb('income', incomes);
      return { data: { data: newInc } };
    }
  }

  // Accounts
  if (cleanUrl === 'accounts') {
    if (method === 'get') {
      return { data: { data: getDb('accounts') } };
    }
    if (method === 'post') {
      const accounts = getDb('accounts');
      const newAcc = { id: `acc_${Date.now()}`, ...data };
      accounts.push(newAcc);
      setDb('accounts', accounts);
      return { data: { data: newAcc } };
    }
  }

  if (cleanUrl === 'accounts/transfer') {
    const accounts = getDb('accounts');
    const fromAcc = accounts.find((a) => a.id === data.fromAccountId);
    const toAcc = accounts.find((a) => a.id === data.toAccountId);
    if (fromAcc && toAcc) {
      fromAcc.balance = Math.max(0, Number(fromAcc.balance) - Number(data.amount));
      toAcc.balance = Number(toAcc.balance) + Number(data.amount);
      setDb('accounts', accounts);
    }
    return { data: { message: 'Transfer completed successfully' } };
  }

  // Budgets
  if (cleanUrl === 'budgets') {
    if (method === 'get') {
      return { data: { data: getDb('budgets') } };
    }
    if (method === 'post') {
      const budgets = getDb('budgets');
      const categories = getDb('categories');
      const cat = categories.find((c) => c.id === data.categoryId) || { name: 'Category' };
      const newBdg = { id: `bdg_${Date.now()}`, ...data, category: cat, spent: 0 };
      budgets.push(newBdg);
      setDb('budgets', budgets);
      return { data: { data: newBdg } };
    }
  }

  // Reconciliation
  if (cleanUrl.startsWith('reconciliation')) {
    if (cleanUrl.includes('overview')) {
      const bankStatements = getDb('bankStatements');
      const allItems = bankStatements.flatMap((st) => st.items || []);
      const matched = allItems.filter((i) => i.status === 'MATCHED');
      return {
        data: {
          data: {
            totalStatements: bankStatements.length,
            totalItems: allItems.length,
            matchedItems: matched.length,
            unmatchedItems: allItems.length - matched.length,
            percentReconciled: 100,
            statements: bankStatements,
          },
        },
      };
    }
    if (cleanUrl.includes('import')) {
      const bankStatements = getDb('bankStatements');
      const items = (data.transactions || []).map((t) => ({
        id: `st_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        description: t.description,
        amount: t.amount,
        type: t.type,
        status: 'MATCHED',
        matchedType: t.type === 'CREDIT' ? 'INCOME' : 'EXPENSE',
      }));
      bankStatements.unshift({ id: `stmt_${Date.now()}`, items });
      setDb('bankStatements', bankStatements);
      return { data: { message: 'Statement imported & auto-matched successfully' } };
    }
  }

  // Vendors
  if (cleanUrl === 'vendors') {
    if (method === 'get') {
      return { data: { data: getDb('vendors') } };
    }
    if (method === 'post') {
      const vendors = getDb('vendors');
      const newVen = { id: `ven_${Date.now()}`, ...data, totalSpend: 0, transactionCount: 0 };
      vendors.unshift(newVen);
      setDb('vendors', vendors);
      return { data: { data: newVen } };
    }
  }

  // Receipts
  if (cleanUrl === 'receipts') {
    if (method === 'get') {
      return { data: { data: getDb('receipts') } };
    }
    if (method === 'post') {
      const receipts = getDb('receipts');
      const newRcp = { id: `rcp_${Date.now()}`, ...data, createdAt: new Date().toISOString() };
      receipts.unshift(newRcp);
      setDb('receipts', receipts);
      return { data: { data: newRcp } };
    }
  }

  // Recurring
  if (cleanUrl.startsWith('recurring')) {
    const recurring = getDb('recurring');
    if (method === 'get') {
      return { data: { data: recurring } };
    }
    if (method === 'post') {
      const newRec = { id: `rec_${Date.now()}`, ...data, status: 'ACTIVE' };
      recurring.unshift(newRec);
      setDb('recurring', recurring);
      return { data: { data: newRec } };
    }
    if (method === 'patch') {
      const id = cleanUrl.split('/')[1];
      const item = recurring.find((r) => r.id === id);
      if (item) item.status = data.status;
      setDb('recurring', recurring);
      return { data: { data: item } };
    }
  }

  // Ledger
  if (cleanUrl.startsWith('ledger')) {
    return { data: { data: getDb('journalEntries') } };
  }

  // Settings & Audit Logs
  if (cleanUrl.startsWith('settings')) {
    if (cleanUrl.includes('audit-logs')) {
      return { data: { data: getDb('auditLogs') } };
    }
    return { data: { message: 'Settings saved successfully' } };
  }

  // Period Lock
  if (cleanUrl.startsWith('period-lock')) {
    return { data: { isLocked: false, message: 'Period lock status retrieved' } };
  }

  // AI Assistant Endpoints
  if (cleanUrl.startsWith('ai')) {
    if (cleanUrl.includes('parse-transaction')) {
      const isIncome = data.text?.toLowerCase().includes('received') || data.text?.toLowerCase().includes('retainer') || data.text?.toLowerCase().includes('sales');
      return {
        data: {
          data: {
            type: isIncome ? 'INCOME' : 'EXPENSE',
            title: data.text || 'Generator Diesel Fuel',
            amount: 45000,
            vendorOrCustomer: isIncome ? 'Dangote Logistics' : 'TotalEnergies Station',
            paymentMethod: 'GTBank Transfer',
            suggestedCategory: 'Fuel',
            notes: 'Parsed via AI Assistant',
          },
        },
      };
    }
    if (cleanUrl.includes('insights')) {
      return {
        data: {
          data: {
            healthStatus: 'Healthy Business',
            recommendations: [
              'Keep your fuel spending under ₦100,000 to maintain positive cash margin.',
              'Collect pending client retainers before August 15th.',
              'Your cash liquidity is strong across GTBank and POS wallets.',
            ],
          },
        },
      };
    }
  }

  // Fallback default response
  return { data: { data: [], message: 'Success' } };
};
