class InMemoryDb {
  private users: any[] = [];
  private organizations: any[] = [];
  private userOrganizations: any[] = [];
  private accounts: any[] = [];
  private categories: any[] = [];
  private expenses: any[] = [];
  private journalEntries: any[] = [];
  private journalLines: any[] = [];
  private auditLogs: any[] = [];
  private budgets: any[] = [];
  private expenseComments: any[] = [];
  private notifications: any[] = [];

  public user = {
    findUnique: async ({ where }: any) => this.users.find(u => u.email === where.email || u.id === where.id) || null,
    create: async ({ data }: any) => {
      const newUser = { id: `usr_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`, createdAt: new Date(), updatedAt: new Date(), ...data };
      this.users.push(newUser);
      return newUser;
    }
  };

  public organization = {
    create: async ({ data }: any) => {
      const newOrg = { id: `org_${Date.now()}`, currency: 'NGN', createdAt: new Date(), updatedAt: new Date(), ...data };
      this.organizations.push(newOrg);
      return newOrg;
    }
  };

  public userOrganization = {
    create: async ({ data }: any) => {
      const newUO = { id: `uo_${Date.now()}`, ...data };
      this.userOrganizations.push(newUO);
      return newUO;
    },
    findMany: async ({ where }: any) => {
      return this.userOrganizations
        .filter(uo => uo.userId === where.userId)
        .map(uo => ({
          ...uo,
          organization: this.organizations.find(o => o.id === uo.organizationId) || { id: uo.organizationId, name: 'Organization', currency: 'NGN' }
        }));
    }
  };

  public account = {
    createMany: async ({ data }: any) => {
      const created = data.map((d: any) => ({ id: `acc_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`, balance: 0, createdAt: new Date(), updatedAt: new Date(), ...d }));
      this.accounts.push(...created);
      return { count: created.length };
    },
    findMany: async ({ where }: any) => {
      return this.accounts.filter(a => a.organizationId === where.organizationId);
    },
    findFirst: async ({ where }: any) => {
      return this.accounts.find(a => a.organizationId === where.organizationId && (where.type ? a.type === where.type : true)) || null;
    },
    findUnique: async ({ where }: any) => this.accounts.find(a => a.id === where.id) || null,
    update: async ({ where, data }: any) => {
      const acc = this.accounts.find(a => a.id === where.id);
      if (acc && data.balance?.increment) {
        acc.balance += data.balance.increment;
      }
      return acc;
    }
  };

  public category = {
    createMany: async ({ data }: any) => {
      const created = data.map((d: any) => ({ id: `cat_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`, createdAt: new Date(), updatedAt: new Date(), ...d }));
      this.categories.push(...created);
      return { count: created.length };
    },
    findMany: async ({ where }: any) => {
      return this.categories.filter(c => c.organizationId === where.organizationId);
    }
  };

  public expense = {
    create: async ({ data }: any) => {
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
    findMany: async ({ where }: any) => {
      return this.expenses.filter(e => {
        if (e.organizationId !== where.organizationId) return false;
        if (where.categoryId && e.categoryId !== where.categoryId) return false;
        return true;
      });
    }
  };

  public journalEntry = {
    count: async ({ where }: any) => this.journalEntries.filter(je => je.organizationId === where.organizationId).length,
    create: async ({ data }: any) => {
      const lines = data.lines?.create?.map((l: any) => ({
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
    findMany: async ({ where }: any) => {
      return this.journalEntries.filter(je => je.organizationId === where.organizationId);
    }
  };

  public budget = {
    create: async ({ data }: any) => {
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
    findMany: async ({ where }: any) => {
      return this.budgets.filter(b => b.organizationId === where.organizationId);
    },
    findFirst: async ({ where }: any) => {
      return this.budgets.find(b => b.organizationId === where.organizationId && b.categoryId === where.categoryId) || null;
    }
  };

  public notification = {
    create: async ({ data }: any) => {
      const notif = { id: `notif_${Date.now()}`, isRead: false, createdAt: new Date(), ...data };
      this.notifications.push(notif);
      return notif;
    },
    findMany: async ({ where }: any) => {
      return this.notifications.filter(n => n.organizationId === where.organizationId);
    }
  };

  public auditLog = {
    create: async ({ data }: any) => {
      const log = { id: `log_${Date.now()}`, createdAt: new Date(), ...data };
      this.auditLogs.push(log);
      return log;
    }
  };

  public $transaction = async (fn: any) => fn(this);
}

let prismaInstance: any;

try {
  const { PrismaClient } = require('@prisma/client');
  prismaInstance = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  });
} catch (e) {
  console.warn('[Prisma Warning] Prisma client binary not found locally. Using lightweight in-memory database fallback.');
  prismaInstance = new InMemoryDb();
}

export const prisma = prismaInstance;
export const db = prismaInstance;
