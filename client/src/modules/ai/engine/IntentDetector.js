// IntentDetector.js - Smart Intent Classification Engine for SpendPilot AI
export class IntentDetector {
  static detect(text) {
    if (!text) return 'UNKNOWN';
    const lower = text.trim().toLowerCase();

    // 1. Cancellation
    if (lower === 'cancel' || lower === 'forget it' || lower === 'never mind' || lower === 'abort') {
      return 'CANCEL';
    }

    // 2. Confirmation
    if (lower === 'yes' || lower === 'confirm' || lower === 'go ahead' || lower === 'proceed' || lower === 'save it' || lower === 'save' || lower === 'ok') {
      return 'CONFIRMATION';
    }

    // 3. Internal Transfer
    if (lower.includes('move') || lower.includes('transfer')) {
      return 'TRANSFER';
    }

    // 4. Budget Operations
    if (lower.includes('budget') || lower.includes('cap') || lower.includes('limit')) {
      return 'BUDGET';
    }

    // 5. Balance / Cash Position
    if (lower.includes('cash position') || lower.includes('how much cash') || lower.includes('how much in') || lower.includes('account balance') || lower.includes('gtbank balance')) {
      return 'BALANCE';
    }

    // 6. Reports & Queries
    if (lower.includes('show') || lower.includes('how much did we spend') || lower.includes('biggest expense') || lower.includes('which category') || lower.includes('compare')) {
      return 'REPORTS';
    }

    // 7. CFO Analytics / Business Performance
    if (lower.includes('how is my business doing') || lower.includes('cfo') || lower.includes('runway') || lower.includes('performance')) {
      return 'ANALYTICS';
    }

    // 8. Revenue / Income
    if (
      lower.includes('customer paid') ||
      lower.includes('received') ||
      lower.includes('income') ||
      lower.includes('revenue') ||
      lower.includes('sales') ||
      lower.includes('retainer') ||
      lower.includes('deposit')
    ) {
      return 'REVENUE';
    }

    // 9. Expense
    if (
      lower.includes('bought') ||
      lower.includes('paid') ||
      lower.includes('spent') ||
      lower.includes('fuel') ||
      lower.includes('diesel') ||
      lower.includes('rent') ||
      lower.includes('salary') ||
      lower.includes('wages')
    ) {
      return 'EXPENSE';
    }

    return 'UNKNOWN';
  }
}
