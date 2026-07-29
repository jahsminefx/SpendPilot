# Role-Based Access Control (RBAC) Specification

## Default Roles

1. **Owner / Admin:** Full system privileges across all modules.
2. **Accountant:** Read/Write access to Ledger, Expenses, Income, Invoices, Budgets, Reports. No user management or settings deletion.
3. **Manager:** Read/Write access to Expenses, Invoicing, Inventory. Can approve expenses up to authorized threshold.
4. **Member / Employee:** Can create draft expenses, upload receipts, and view own submitted expenses.

## Permission String Taxonomy

Permissions follow the format: `<domain>:<action>`

- `expense:create`
- `expense:read`
- `expense:update`
- `expense:delete`
- `expense:approve`
- `ledger:read`
- `ledger:write`
- `reports:view`
