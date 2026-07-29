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

      // 1. Seed Chart of Accounts with realistic SME Opening Liquidity Balances
      const accounts = [
        { organizationId: organization.id, code: '1000', name: 'Petty Cash', type: 'ASSET', balance: 50000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '1010', name: 'GTBank Main Account', type: 'ASSET', balance: 1850000, createdBy: user.id, updatedBy: user.id },
        { organizationId: organization.id, code: '1020', name: 'POS Wallet / OPay', type: 'ASSET', balance: 320000, createdBy: user.id, updatedBy: user.id },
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

      const createdCatList = [];
      for (const cat of categories) {
        const createdCat = await tx.category.createMany({ data: [cat] });
        createdCatList.push(cat);
      }

      const allCategories = await tx.category.findMany({ where: { organizationId: organization.id } });
      const fuelCat = allCategories.find((c) => c.name === 'Fuel');
      const rentCat = allCategories.find((c) => c.name === 'Rent');
      const salaryCat = allCategories.find((c) => c.name === 'Salaries');

      // 3. Seed Sample Expenses
      if (fuelCat && rentCat && salaryCat) {
        await tx.expense.create({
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

        await tx.expense.create({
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
            title: 'Staff Payroll Disbursement',
            vendor: 'Internal Staff',
            amount: 250000,
            categoryId: salaryCat.id,
            paymentMethod: 'Bank Transfer',
            expenseDate: new Date(),
            createdBy: user.id,
            updatedBy: user.id,
          },
        });

        // 4. Seed Departmental Budgets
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

      // 5. Seed Initial Double-Entry Journal Entry
      const gtBankAcc = await tx.account.findFirst({ where: { organizationId: organization.id, code: '1010' } });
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
      }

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
