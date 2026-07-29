# SpendPilot Database Architecture & Standards

SpendPilot uses **PostgreSQL** managed through **Prisma ORM**.

## Mandatory Table Columns

Every table must include the following 7 standard audit fields:

```prisma
model BaseStandardColumns {
  id             String    @id @default(uuid())
  organizationId String    // Soft multi-tenant isolation key
  createdBy      String    // User UUID
  updatedBy      String    // User UUID
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
  deletedAt      DateTime? // Nullable soft-delete timestamp
}
```

## Soft Delete Contract

Data deletion in SpendPilot is soft-deleted by populating `deletedAt = NOW()`.
Prisma middleware client extensions automatically filter out soft-deleted records (`where: { deletedAt: null }`) on all query operations unless explicitly overridden for administrative recovery.

## Standard Indexing Rules

1. `(organizationId)` index on every multi-tenant table.
2. `(organizationId, deletedAt)` composite index for query performance.
3. `(id, organizationId)` composite primary key lookups for high security.
