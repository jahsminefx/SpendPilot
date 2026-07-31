// Standalone Client-Side Browser Storage API Engine for GitHub Pages & Offline Preview
const STORAGE_KEY_PREFIX = 'spendpilot_db_';
const OFFLINE_QUEUE_KEY = 'spendpilot_offline_queue';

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
    { id: 'cat_6', name: 'Equipment', color: '#6B7280', icon: 'grid' },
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
  ],
  receipts: [
    {
      id: 'rcp_1',
      filename: 'TotalEnergies_Fuel_Receipt.png',
      fileData: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      createdAt: new Date().toISOString(),
    },
  ],
  recurring: [],
  journalEntries: [],
  bankStatements: [],
  auditLogs: [],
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

const addToOfflineQueue = (method, url, data) => {
  try {
    const raw = localStorage.getItem(OFFLINE_QUEUE_KEY);
    const queue = raw ? JSON.parse(raw) : [];
    queue.push({ method, url, data, timestamp: Date.now() });
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  } catch (e) {}
};

export const handleBrowserStorageRequest = async (method, url, data) => {
  const cleanUrl = url.replace('/api/v1', '').replace(/^\/+/, '');

  if (method === 'post' && (cleanUrl === 'expenses' || cleanUrl === 'income' || cleanUrl === 'accounts/transfer')) {
    addToOfflineQueue(method, url, data);
  }

  // Expenses
  if (cleanUrl === 'expenses') {
    if (method === 'get') {
      return { data: { data: getDb('expenses') } };
    }
    if (method === 'post') {
      const expenses = getDb('expenses');
      const categories = getDb('categories');
      const accounts = getDb('accounts');

      const cat = categories.find((c) => c.id === data.categoryId) || categories[0] || { name: 'Equipment', color: '#6B7280' };
      const newExp = {
        id: `exp_${Date.now()}`,
        ...data,
        category: cat,
        expenseDate: data.expenseDate || new Date().toISOString(),
      };
      expenses.unshift(newExp);
      setDb('expenses', expenses);

      // Debit Expense, Credit Asset Account
      const targetAcc = accounts.find((a) => a.id === data.accountId || a.name?.toLowerCase().includes(data.paymentMethod?.toLowerCase())) || accounts[1];
      if (targetAcc) {
        targetAcc.balance = Math.max(0, Number(targetAcc.balance) - Number(data.amount));
        setDb('accounts', accounts);
      }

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
      const accounts = getDb('accounts');

      const newInc = {
        id: `inc_${Date.now()}`,
        ...data,
        referenceNumber: data.referenceNumber || `INC-${Date.now().toString().slice(-6)}`,
        status: 'RECEIVED',
      };
      incomes.unshift(newInc);
      setDb('income', incomes);

      const targetAcc = accounts.find((a) => a.id === data.accountId || a.name?.toLowerCase().includes(data.paymentMethod?.toLowerCase())) || accounts[1];
      if (targetAcc) {
        targetAcc.balance = Number(targetAcc.balance) + Number(data.amount);
        setDb('accounts', accounts);
      }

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

  // Default fallback for GET
  return { data: { data: getDb(cleanUrl) || [] } };
};
