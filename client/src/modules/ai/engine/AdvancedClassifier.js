// AdvancedClassifier.js - Differentiates Operating Expenses vs Capital Asset Purchases vs Revenue Sub-types
export class AdvancedClassifier {
  static classifyTransaction(text, isExpense = true) {
    if (!text) return isExpense ? 'Operating Expense' : 'Sales Revenue';
    const lower = text.toLowerCase();

    if (isExpense) {
      if (lower.includes('generator') || lower.includes('laptop') || lower.includes('vehicle') || lower.includes('car') || lower.includes('ac')) {
        return 'Equipment Asset (Fixed Asset)';
      }
      if (lower.includes('tax') || lower.includes('paye') || lower.includes('vat') || lower.includes('wht')) {
        return 'Tax Compliance Payment';
      }
      if (lower.includes('salary') || lower.includes('payroll') || lower.includes('wages')) {
        return 'Staff Salary Disbursement';
      }
      return 'Operating Expense';
    }

    // Revenue sub-types
    if (lower.includes('capital') || lower.includes('injection')) {
      return 'Owner Capital Injection';
    }
    if (lower.includes('loan')) {
      return 'Loan Principal Received';
    }
    if (lower.includes('grant')) {
      return 'Business Grant';
    }
    if (lower.includes('refund')) {
      return 'Supplier Refund';
    }
    if (lower.includes('retainer')) {
      return 'Client Retainer Revenue';
    }

    return 'Sales Revenue';
  }
}
