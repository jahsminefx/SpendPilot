import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db, prisma } from '../../core/database/prisma.js';
import { env } from '../../config/env.js';
import { RegisterInput, LoginInput } from './identity.validator.js';

export class IdentityService {
  public async register(input: RegisterInput) {
    const existingUser = await db.user.findUnique({ where: { email: input.email } });
    if (existingUser) {
      throw { statusCode: 400, message: 'User with this email already exists.' };
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const slug = input.organizationName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    return await prisma.$transaction(async (tx: any) => {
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

      // Initialize default Chart of Accounts for the organization
      await tx.account.createMany({
        data: [
          { organizationId: organization.id, code: '1000', name: 'Petty Cash', type: 'ASSET', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, code: '1010', name: 'GTBank Account', type: 'ASSET', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, code: '1020', name: 'POS Wallet / Opay', type: 'ASSET', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, code: '4000', name: 'Sales Revenue', type: 'REVENUE', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, code: '5000', name: 'General Expense Account', type: 'EXPENSE', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, code: '5010', name: 'Fuel Expense', type: 'EXPENSE', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, code: '5020', name: 'Rent Expense', type: 'EXPENSE', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, code: '5030', name: 'Salaries Expense', type: 'EXPENSE', createdBy: user.id, updatedBy: user.id },
        ],
      });

      // Initialize default Categories
      await tx.category.createMany({
        data: [
          { organizationId: organization.id, name: 'Fuel', color: '#EF4444', icon: 'flame', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, name: 'Rent', color: '#3B82F6', icon: 'home', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, name: 'Salaries', color: '#10B981', icon: 'users', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, name: 'Utilities', color: '#F59E0B', icon: 'zap', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, name: 'Internet', color: '#8B5CF6', icon: 'wifi', createdBy: user.id, updatedBy: user.id },
          { organizationId: organization.id, name: 'Miscellaneous', color: '#6B7280', icon: 'grid', createdBy: user.id, updatedBy: user.id },
        ],
      });

      const token = jwt.sign({ id: user.id, email: user.email }, env.JWT_SECRET, { expiresIn: '7d' });

      return {
        user: { id: user.id, email: user.email, fullName: user.fullName },
        organization: { id: organization.id, name: organization.name, currency: organization.currency },
        token,
      };
    });
  }

  public async login(input: LoginInput) {
    const user = await db.user.findUnique({ where: { email: input.email } });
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
      organizations: userOrgs.map((uo: any) => ({
        id: uo.organization.id,
        name: uo.organization.name,
        role: uo.role,
        currency: uo.organization.currency,
      })),
      token,
    };
  }
}
