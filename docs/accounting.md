# SpendPilot Double-Entry Accounting Architecture

SpendPilot requires every monetary movement to be backed by balanced **Journal Entries** in a double-entry general ledger.

## Accounting Fundamental Equation

$$\text{Assets} = \text{Liabilities} + \text{Equity} + (\text{Revenue} - \text{Expenses})$$

### Debit & Credit Rules

| Account Type | Increase | Decrease | Normal Balance |
| :--- | :--- | :--- | :--- |
| **Asset** (Cash, GTBank, POS Wallet) | Debit (+) | Credit (-) | Debit |
| **Liability** (Accounts Payable, Loans) | Credit (+) | Debit (-) | Credit |
| **Equity** (Owner's Capital, Retained Earnings) | Credit (+) | Debit (-) | Credit |
| **Revenue** (Sales, Income) | Credit (+) | Debit (-) | Credit |
| **Expense** (Fuel, Rent, Salaries, Internet) | Debit (+) | Credit (-) | Debit |

## Transaction Examples

### 1. Recording an Expense (e.g., ₦50,000 Fuel Purchase via GTBank)
```
Journal Entry: JE-2026-00042
Description: Fuel for delivery trucks - Vendors Warri
---------------------------------------------------
Debit:  5020 - Fuel Expense Account       ₦50,000.00
Credit: 1010 - GTBank Main Account                 ₦50,000.00
```

### 2. Recording Revenue / Income (e.g., ₦120,000 Cash Sale)
```
Journal Entry: JE-2026-00043
Description: Cash Sale - Order #1002
---------------------------------------------------
Debit:  1000 - Petty Cash Account        ₦120,000.00
Credit: 4000 - Sales Revenue                       ₦120,000.00
```

## Ledger Invariant Rule

$$\sum \text{Debits} = \sum \text{Credits}$$

Every `JournalEntry` contains 2 or more `JournalLine` records where total Debits equal total Credits. If `sum(Debits) != sum(Credits)`, transaction validation fails and is rejected.
