export const aiTools = [
  {
    type: 'function',
    function: {
      name: 'createExpense',
      description: 'Record a business expense (Money Spent) in SpendPilot',
      parameters: {
        type: 'object',
        properties: {
          amount: { type: 'number', description: 'Amount spent in NGN' },
          title: { type: 'string', description: 'Title or description of purchase e.g. Diesel fuel' },
          vendor: { type: 'string', description: 'Supplier/Vendor name e.g. TotalEnergies' },
          categoryName: { type: 'string', description: 'Category e.g. Fuel, Rent, Salaries, Utilities, Internet' },
          paymentAccount: { type: 'string', description: 'Account used e.g. GTBank Main Account, OPay, Petty Cash' },
          paymentMethod: { type: 'string', description: 'Payment method e.g. GTBank Transfer, POS, Cash' },
          expenseDate: { type: 'string', description: 'Date YYYY-MM-DD or today' },
          notes: { type: 'string', description: 'Additional notes' },
          confirmed: { type: 'boolean', description: 'True if user explicitly confirmed saving' },
        },
        required: ['amount', 'title'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'createRevenue',
      description: 'Record business income or customer payment (Money Received)',
      parameters: {
        type: 'object',
        properties: {
          amount: { type: 'number', description: 'Amount received in NGN' },
          source: { type: 'string', description: 'Description of payment e.g. Dangote Retainer' },
          customer: { type: 'string', description: 'Customer or Client name e.g. ABC Ltd' },
          depositAccount: { type: 'string', description: 'Account deposited into e.g. GTBank, Moniepoint' },
          paymentMethod: { type: 'string', description: 'Payment method e.g. Bank Transfer, POS, Cash' },
          incomeDate: { type: 'string', description: 'Date YYYY-MM-DD or today' },
          notes: { type: 'string', description: 'Additional notes' },
          confirmed: { type: 'boolean', description: 'True if user explicitly confirmed saving' },
        },
        required: ['amount', 'source'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'createTransfer',
      description: 'Transfer money internally between business accounts (e.g., OPay to GTBank)',
      parameters: {
        type: 'object',
        properties: {
          amount: { type: 'number', description: 'Amount to transfer in NGN' },
          fromAccount: { type: 'string', description: 'Source account name e.g. OPay' },
          toAccount: { type: 'string', description: 'Destination account name e.g. GTBank' },
          notes: { type: 'string', description: 'Reason for transfer' },
          confirmed: { type: 'boolean', description: 'True if user explicitly confirmed transfer' },
        },
        required: ['amount', 'fromAccount', 'toAccount'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'createBudget',
      description: 'Set a monthly spending budget limit for a category',
      parameters: {
        type: 'object',
        properties: {
          categoryName: { type: 'string', description: 'Category name e.g. Fuel, Rent' },
          amount: { type: 'number', description: 'Monthly budget cap in NGN' },
          confirmed: { type: 'boolean', description: 'True if user explicitly confirmed creation' },
        },
        required: ['categoryName', 'amount'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'createAccount',
      description: 'Create a new business bank account or POS wallet',
      parameters: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Account name e.g. Zenith Bank, Cash Vault' },
          type: { type: 'string', description: 'ASSET, EXPENSE, REVENUE' },
          balance: { type: 'number', description: 'Initial balance in NGN' },
          confirmed: { type: 'boolean', description: 'True if user explicitly confirmed creation' },
        },
        required: ['name'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'createCategory',
      description: 'Create a new expense spending category',
      parameters: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Category name e.g. Maintenance, Events' },
          color: { type: 'string', description: 'Hex color string' },
          confirmed: { type: 'boolean', description: 'True if user explicitly confirmed creation' },
        },
        required: ['name'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'getDashboard',
      description: 'Fetch live business dashboard metrics: available cash, income, expenses, recent activity',
      parameters: { type: 'object', properties: {} },
    },
  },
  {
    type: 'function',
    function: {
      name: 'getReports',
      description: 'Fetch financial spending breakdown and category reports',
      parameters: {
        type: 'object',
        properties: {
          categoryName: { type: 'string', description: 'Filter by category e.g. Fuel' },
          period: { type: 'string', description: 'this_month, last_month, this_week' },
        },
      },
    },
  },
];
