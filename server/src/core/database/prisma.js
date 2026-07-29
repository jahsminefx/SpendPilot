class InMemoryDb {
  constructor() {
    this.users = [];
    this.organizations = [];
    this.userOrganizations = [];
    this.accounts = [];
    this.categories = [];
    this.expenses = [];
    this.incomes = [];
    this.vendors = [];
    this.bankStatements = [];
    this.recurringTransactions = [];
    this.periodLocks = [];
    this.receipts = [];
    this.journalEntries = [];
    this.journalLines = [];
    this.auditLogs = [];
    this.budgets = [];
    this.expenseComments = [];
    this.notifications = [];

    this.user = {
      findUnique: async ({ where }) => this.users.find(u => u.email === where.email || u.id === where.id) || null,
      create: async ({ data }) => {
        const newUser = { id: `usr_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`, createdAt: new Date(), updatedAt: new Date(), ...data };
        this.users.push(newUser);
        return newUser;
      }
    };

    this.organization = {
      create: async ({ data }) => {
        const newOrg = { id: `org_${Date.now()}`, currency: 'NGN', createdAt: new Date(), updatedAt: new Date(), ...data };
        this.organizations.push(newOrg);
        return newOrg;
      },
      findUnique: async ({ where }) => this.organizations.find(o => o.id === where.id) || null,
      update: async ({ where, data }) => {
        const org = this.organizations.find(o => o.id === where.id);
        if (org) Object.assign(org, data);
        return org;
      }
    };

    this.userOrganization = {
      create: async ({ data }) => {
        const newUO = { id: `uo_${Date.now()}`, ...data };
        this.userOrganizations.push(newUO);
        return newUO;
      },
      findMany: async ({ where }) => {
        return this.userOrganizations
          .filter(uo => uo.userId === where.userId)
          .map(uo => ({
            ...uo,
            organization: this.organizations.find(o => o.id === uo.organizationId) || { id: uo.organizationId, name: 'Organization', currency: 'NGN' }
          }));
      }
    };

    this.account = {
      create: async ({ data }) => {
        const newAcc = { id: `acc_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`, balance: data.balance || 0, createdAt: new Date(), updatedAt: new Date(), ...data };
        this.accounts.push(newAcc);
        return newAcc;
      },
      createMany: async ({ data }) => {
        const created = data.map((d) => ({ id: `acc_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`, balance: 0, createdAt: new Date(), updatedAt: new Date(), ...d }));
        this.accounts.push(...created);
        return { count: created.length };
      },
      findMany: async ({ where }) => {
        return this.accounts.filter(a => a.organizationId === where.organizationId);
      },
      findFirst: async ({ where }) => {
        return this.accounts.find(a => a.organizationId === where.organizationId && (where.type ? a.type === where.type : true)) || null;
      },
      findUnique: async ({ where }) => this.accounts.find(a => a.id === where.id) || null,
      update: async ({ where, data }) => {
        const acc = this.accounts.find(a => a.id === where.id);
        if (acc && data.balance?.increment !== undefined) {
          acc.balance += data.balance.increment;
        }
        return acc;
      }
    };

    this.category = {
      createMany: async ({ data }) => {
        const created = data.map((d) => ({ id: `cat_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`, createdAt: new Date(), updatedAt: new Date(), ...d }));
        this.categories.push(...created);
        return { count: created.length };
      },
      findMany: async ({ where }) => {
        return this.categories.filter(c => c.organizationId === where.organizationId);
      }
    };

    this.expense = {
      create: async ({ data }) => {
        const newExp = {
          id: `exp_${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
          category: this.categories.find(c => c.id === data.categoryId) || { name: 'General', color: '#3B82F6' },
          account: this.accounts.find(a => a.id === data.accountId) || null,
        };
        this.expenses.push(newExp);
        return newExp;
      },
      findMany: async ({ where }) => {
        return this.expenses.filter(e => {
          if (e.organizationId !== where.organizationId) return false;
          if (where.categoryId && e.categoryId !== where.categoryId) return false;
          return true;
        });
      }
    };

    this.income = {
      create: async ({ data }) => {
        const newInc = {
          id: `inc_${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
          category: this.categories.find(c => c.id === data.categoryId) || { name: 'Sales Revenue', color: '#10B981' },
          account: this.accounts.find(a => a.id === data.accountId) || null,
        };
        this.incomes.push(newInc);
        return newInc;
      },
      findMany: async ({ where }) => {
        return this.incomes.filter(i => {
          if (i.organizationId !== where.organizationId) return false;
          if (where.categoryId && i.categoryId !== where.categoryId) return false;
          return true;
        });
      },
      findUnique: async ({ where }) => this.incomes.find(i => i.id === where.id) || null,
    };

    this.vendor = {
      create: async ({ data }) => {
        const newVen = { id: `ven_${Date.now()}`, createdAt: new Date(), updatedAt: new Date(), ...data };
        this.vendors.push(newVen);
        return newVen;
      },
      findMany: async ({ where }) => this.vendors.filter(v => v.organizationId === where.organizationId),
      findUnique: async ({ where }) => this.vendors.find(v => v.id === where.id) || null,
    };

    this.bankStatement = {
      create: async ({ data }) => {
        const stmt = { id: `stmt_${Date.now()}`, createdAt: new Date(), ...data };
        this.bankStatements.push(stmt);
        return stmt;
      },
      findMany: async ({ where }) => this.bankStatements.filter(s => s.organizationId === where.organizationId),
    };

    this.recurringTransaction = {
      create: async ({ data }) => {
        const rec = { id: `rec_${Date.now()}`, status: 'ACTIVE', createdAt: new Date(), ...data };
        this.recurringTransactions.push(rec);
        return rec;
      },
      findMany: async ({ where }) => this.recurringTransactions.filter(r => r.organizationId === where.organizationId),
      update: async ({ where, data }) => {
        const item = this.recurringTransactions.find(r => r.id === where.id);
        if (item) Object.assign(item, data);
        return item;
      }
    };

    this.periodLock = {
      create: async ({ data }) => {
        const pl = { id: `pl_${Date.now()}`, createdAt: new Date(), ...data };
        this.periodLocks.push(pl);
        return pl;
      },
      findMany: async ({ where }) => this.periodLocks.filter(p => p.organizationId === where.organizationId),
      findFirst: async ({ where }) => this.periodLocks.find(p => p.organizationId === where.organizationId && p.isLocked) || null,
    };

    this.receipt = {
      create: async ({ data }) => {
        const r = { id: `recp_${Date.now()}`, createdAt: new Date(), ...data };
        this.receipts.push(r);
        return r;
      },
      findMany: async ({ where }) => this.receipts.filter(rc => rc.organizationId === where.organizationId),
    };

    this.journalEntry = {
      count: async ({ where }) => this.journalEntries.filter(je => je.organizationId === where.organizationId).length,
      create: async ({ data }) => {
        const lines = data.lines?.create?.map((l) => ({
          id: `line_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
          ...l,
          account: this.accounts.find(a => a.id === l.accountId) || { name: 'Account' }
        })) || [];

        const newJE = {
          id: `je_${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          organizationId: data.organizationId,
          entryNumber: data.entryNumber,
          description: data.description,
          sourceType: data.sourceType,
          sourceId: data.sourceId,
          createdBy: data.createdBy,
          updatedBy: data.updatedBy,
          lines,
        };
        this.journalEntries.push(newJE);
        return newJE;
      },
      findMany: async ({ where }) => {
        return this.journalEntries.filter(je => je.organizationId === where.organizationId);
      }
    };

    this.budget = {
      create: async ({ data }) => {
        const newBudget = {
          id: `bdg_${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          ...data,
          category: this.categories.find(c => c.id === data.categoryId) || { name: 'General', color: '#3B82F6' },
        };
        this.budgets.push(newBudget);
        return newBudget;
      },
      findMany: async ({ where }) => {
        return this.budgets.filter(b => b.organizationId === where.organizationId);
      },
      findFirst: async ({ where }) => {
        return this.budgets.find(b => b.organizationId === where.organizationId && b.categoryId === where.categoryId) || null;
      }
    };

    this.notification = {
      create: async ({ data }) => {
        const notif = { id: `notif_${Date.now()}`, isRead: false, createdAt: new Date(), ...data };
        this.notifications.push(notif);
        return notif;
      },
      findMany: async ({ where }) => {
        return this.notifications.filter(n => n.organizationId === where.organizationId);
      }
    };

    this.auditLog = {
      create: async ({ data }) => {
        const log = { id: `log_${Date.now()}`, createdAt: new Date(), ...data };
        this.auditLogs.push(log);
        return log;
      },
      findMany: async ({ where }) => {
        return this.auditLogs.filter(a => a.organizationId === where.organizationId);
      }
    };
  }

  async $transaction(fn) {
    return fn(this);
  }
}

let prismaInstance;

try {
  const { PrismaClient } = await import('@prisma/client');
  prismaInstance = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  });
} catch (e) {
  console.warn('[Prisma Warning] Prisma client binary not found locally. Using lightweight in-memory database fallback.');
  prismaInstance = new InMemoryDb();
}

export const prisma = prismaInstance;
export const db = prismaInstance;
