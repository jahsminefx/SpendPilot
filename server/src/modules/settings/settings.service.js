import { db } from '../../core/database/prisma.js';

export class SettingsService {
  async getOrganizationSettings(organizationId) {
    const org = await db.organization.findUnique({
      where: { id: organizationId },
    });

    const userOrgs = await db.userOrganization.findMany({
      where: { organizationId },
    });

    return {
      organization: org,
      memberCount: userOrgs.length,
      members: userOrgs,
    };
  }

  async getAuditLogs(organizationId) {
    return await db.auditLog.findMany({
      where: { organizationId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }
}
