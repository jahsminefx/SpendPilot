import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db, prisma } from '../../core/database/prisma.js';
import { env } from '../../config/env.js';

export class IdentityService {
  async register(input) {
    const existingUser = await db.user.findUnique({ where: { email: input.email } });
    if (existingUser) {
      throw { statusCode: 400, message: 'User with this email already exists.' };
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const slug = input.organizationName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: input.email,
          fullName: input.fullName,
          passwordHash,
        },
      });

      const organization = await tx.organization.create({
        data: {
          name: input.organizationName,
          slug: `${slug}-${Date.now().toString().slice(-4)}`,
          createdBy: user.id,
          updatedBy: user.id,
        },
      });

      await tx.userOrganization.create({
        data: {
          userId: user.id,
          organizationId: organization.id,
          role: 'ADMIN',
        },
      });

      // 1. Seed Accounts (Liquidity & Chart of Accounts)
      const accounts = [
        { organizationId: organization.id, code: '1000', name: 'Petty Cash Vault', type: 'ASSET', balance: 50000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '1010', name: 'GTBank Main Account', type: 'ASSET', balance: 1850000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '1020', name: 'POS Wallet / OPay', type: 'ASSET', balance: 320000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '1030', name: 'Moniepoint POS Account', type: 'ASSET', balance: 180000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '4000', name: 'Sales Revenue', type: 'REVENUE', balance: 4500000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '5000', name: 'General Expense Account', type: 'EXPENSE', balance: 0, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '5010', name: 'Fuel Expense', type: 'EXPENSE', balance: 45000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '5020', name: 'Rent Expense', type: 'EXPENSE', balance: 350000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '5030', name: 'Salaries Expense', type: 'EXPENSE', balance: 250000, createdBy: user.id, updatedBy: user.id },
      ];

      for (const acc of accounts) {
        await tx.account.create({ data: acc });
      }

      // 2. Seed Default SME Categories
      const categories = [
        { organizationId: organization.id, name: 'Fuel', color: '#EF4444', icon: 'flame', createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, name: 'Rent', color: '#3B82F6', icon: 'home', createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, name: 'Salaries', color: '#10B981', icon: 'users', createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, name: 'Utilities', color: '#F59E0B', icon: 'zap', createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, name: 'Internet', color: '#8B5CF6', icon: 'wifi', createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, name: 'Miscellaneous', color: '#6B7280', icon: 'grid', createdBy: user.id, updatedBy: user.id },
      ];

      for (const cat of categories) {
        await tx.category.createMany({ data: [cat] });
      }

      const allCategories = await tx.category.findMany({ where: { organizationId: organization.id } });
      const fuelCat = allCategories.find((c) => c.name === 'Fuel');
      const rentCat = allCategories.find((c) => c.name === 'Rent');
      const salaryCat = allCategories.find((c) => c.name === 'Salaries');
      const gtBankAcc = await tx.account.findFirst({ where: { organizationId: organization.id, code: '1010' } });

      // 3. Seed Sample Vendors
      await tx.vendor.create({
        data: {
          organizationId: organization.id,
          name: 'TotalEnergies Station',
          email: 'sales@totalenergies.ng',
          phone: '+234 802 111 2222',
          category: 'Fuel Supplier',
          taxId: 'TIN-890123',
          createdBy: user.id,
        },
      });

      await tx.vendor.create({
        data: {
          organizationId: organization.id,
          name: 'Lagos Island Properties Ltd',
          email: 'leasing@lagosproperties.com',
          phone: '+234 803 444 5555',
          category: 'Property & Rent',
          taxId: 'TIN-443210',
          createdBy: user.id,
        },
      });

      // 4. Seed Sample Expenses
      let expFuel, expRent;
      if (fuelCat && rentCat && salaryCat) {
        expFuel = await tx.expense.create({
          data: {
            organizationId: organization.id,
            title: 'Diesel Generator Fuel Purchase',
            vendor: 'TotalEnergies Station',
            amount: 45000,
            categoryId: fuelCat.id,
            paymentMethod: 'GTBank Transfer',
            expenseDate: new Date(),
            createdBy: user.id,
            updatedBy: user.id,
          },
        });

        expRent = await tx.expense.create({
          data: {
            organizationId: organization.id,
            title: 'Office Space Monthly Rent',
            vendor: 'Lagos Island Properties Ltd',
            amount: 350000,
            categoryId: rentCat.id,
            paymentMethod: 'GTBank Transfer',
            expenseDate: new Date(),
            createdBy: user.id,
            updatedBy: user.id,
          },
        });

        await tx.expense.create({
          data: {
            organizationId: organization.id,
            title: 'Staff Monthly Payroll Disbursement',
            vendor: 'Internal Staff',
            amount: 250000,
            categoryId: salaryCat.id,
            paymentMethod: 'Bank Transfer',
            expenseDate: new Date(),
            createdBy: user.id,
            updatedBy: user.id,
          },
        });

        // 5. Seed Departmental Budgets
        await tx.budget.create({
          data: {
            organizationId: organization.id,
            categoryId: fuelCat.id,
            amount: 100000,
            period: 'MONTHLY',
            startDate: new Date(),
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            notifyThreshold: 80,
            createdBy: user.id,
            updatedBy: user.id,
          },
        });

        await tx.budget.create({
          data: {
            organizationId: organization.id,
            categoryId: rentCat.id,
            amount: 400000,
            period: 'MONTHLY',
            startDate: new Date(),
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            notifyThreshold: 85,
            createdBy: user.id,
            updatedBy: user.id,
          },
        });
      }

      // 6. Seed Income & Revenue Inflows
      await tx.income.create({
        data: {
          organizationId: organization.id,
          source: 'Consulting Retainer - Dangote Logistics',
          customer: 'Dangote Logistics Ltd',
          amount: 650000,
          accountId: gtBankAcc?.id,
          paymentMethod: 'GTBank Transfer',
          referenceNumber: 'INC-908122',
          incomeDate: new Date(),
          status: 'RECEIVED',
          createdBy: user.id,
          updatedBy: user.id,
        },
      });

      await tx.income.create({
        data: {
          organizationId: organization.id,
          source: 'Retail Store POS Sales Batch #10',
          customer: 'General POS Customers',
          amount: 320000,
          accountId: gtBankAcc?.id,
          paymentMethod: 'POS Wallet / OPay',
          referenceNumber: 'INC-908123',
          incomeDate: new Date(),
          status: 'RECEIVED',
          createdBy: user.id,
          updatedBy: user.id,
        },
      });

      // 7. Seed Recurring Schedules
      await tx.recurringTransaction.create({
        data: {
          organizationId: organization.id,
          title: 'Monthly Office Rent Payment',
          type: 'EXPENSE',
          amount: 350000,
          frequency: 'MONTHLY',
          startDate: new Date(),
          nextRunDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          autoPost: true,
          status: 'ACTIVE',
          createdBy: user.id,
        },
      });

      await tx.recurringTransaction.create({
        data: {
          organizationId: organization.id,
          title: 'Monthly Client Retainer - Dangote',
          type: 'INCOME',
          amount: 650000,
          frequency: 'MONTHLY',
          startDate: new Date(),
          nextRunDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          autoPost: true,
          status: 'ACTIVE',
          createdBy: user.id,
        },
      });

      // 8. Seed Digital Receipts Library
      if (expFuel) {
        await tx.receipt.create({
          data: {
            organizationId: organization.id,
            filename: 'TotalEnergies_Fuel_Receipt.png',
            fileData: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
            mimeType: 'image/png',
            expenseId: expFuel.id,
            uploadedBy: user.id,
          },
        });
      }

      // 9. Seed Bank Reconciliation Statement
      await tx.bankStatement.create({
        data: {
          organizationId: organization.id,
          accountId: gtBankAcc?.id,
          statementDate: new Date(),
          items: [
            { id: 'st_1', date: new Date(), description: 'GTBank Transfer - Dangote Logistics', amount: 650000, type: 'CREDIT', reference: 'REF-9021', status: 'MATCHED', matchedId: 'inc_1', matchedType: 'INCOME' },
            { id: 'st_2', date: new Date(), description: 'TotalEnergies Fuel Generator', amount: -45000, type: 'DEBIT', reference: 'REF-9022', status: 'MATCHED', matchedId: expFuel?.id, matchedType: 'EXPENSE' },
            { id: 'st_3', date: new Date(), description: 'Office Monthly Rent Payment', amount: -350000, type: 'DEBIT', reference: 'REF-9023', status: 'MATCHED', matchedId: expRent?.id, matchedType: 'EXPENSE' },
          ],
          createdBy: user.id,
        },
      });

      // 10. Seed Double-Entry Journal Entries
      const revAcc = await tx.account.findFirst({ where: { organizationId: organization.id, code: '4000' } });
      if (gtBankAcc && revAcc) {
        await tx.journalEntry.create({
          data: {
            organizationId: organization.id,
            entryNumber: 'JE-2026-00001',
            description: 'Opening Revenue Liquidity Capital',
            sourceType: 'INITIAL_CAPITAL',
            createdBy: user.id,
            updatedBy: user.id,
            lines: {
              create: [
                { accountId: gtBankAcc.id, type: 'DEBIT', amount: 1850000 },
                { accountId: revAcc.id, type: 'CREDIT', amount: 1850000 },
              ],
            },
          },
        });

        await tx.journalEntry.create({
          data: {
            organizationId: organization.id,
            entryNumber: 'JE-2026-00002',
            description: 'Revenue Inflow: Dangote Retainer',
            sourceType: 'INCOME',
            createdBy: user.id,
            updatedBy: user.id,
            lines: {
              create: [
                { accountId: gtBankAcc.id, type: 'DEBIT', amount: 650000 },
                { accountId: revAcc.id, type: 'CREDIT', amount: 650000 },
              ],
            },
          },
        });
      }

      // 11. Seed Notifications & Audit Logs
      await tx.notification.create({
        data: {
          organizationId: organization.id,
          title: 'Budget Threshold Notice',
          message: 'Fuel Expense has reached 85% of monthly allocated cap.',
          type: 'WARNING',
        },
      });

      await tx.auditLog.create({
        data: {
          organizationId: organization.id,
          actorId: user.id,
          action: 'ORGANIZATION_INITIALIZED',
          entity: 'Organization',
          entityId: organization.id,
          newValue: { name: organization.name },
        },
      });

      const token = jwt.sign({ id: user.id, email: user.email }, env.JWT_SECRET, { expiresIn: '7d' });

      return {
        user: { id: user.id, email: user.email, fullName: user.fullName },
        organization: { id: organization.id, name: organization.name, currency: organization.currency },
        token,
      };
    });
  }

  async login(input) {
    let user = await db.user.findUnique({ where: { email: input.email } });

    // Auto-seed Demo SME Account if demo credentials are requested and user doesn't exist yet
    if (!user && input.email === 'demo@spendpilot.ng') {
      const registered = await this.register({
        fullName: 'SpendPilot Demo SME',
        email: 'demo@spendpilot.ng',
        password: 'password123',
        organizationName: 'SpendPilot Demo SME',
      });
      user = await db.user.findUnique({ where: { email: input.email } });
    }

    if (!user) {
      throw { statusCode: 400, message: 'Invalid credentials.' };
    }

    const isMatch = await bcrypt.compare(input.password, user.passwordHash);
    if (!isMatch) {
      throw { statusCode: 400, message: 'Invalid credentials.' };
    }

    const userOrgs = await db.userOrganization.findMany({
      where: { userId: user.id },
      include: { organization: true },
    });

    const token = jwt.sign({ id: user.id, email: user.email }, env.JWT_SECRET, { expiresIn: '7d' });

    return {
      user: { id: user.id, email: user.email, fullName: user.fullName },
      organizations: userOrgs.map((uo) => ({
        id: uo.organization.id,
        name: uo.organization.name,
        role: uo.role,
        currency: uo.organization.currency,
      })),
      token,
    };
  }
}
