// DescriptionGenerator.js - Generates clean, professional bookkeeping entry descriptions
export class DescriptionGenerator {
  static generateExpenseDescription(text) {
    if (!text) return 'General Business Expense';
    const lower = text.toLowerCase();

    if (lower.includes('diesel') || lower.includes('fuel') || lower.includes('petrol')) {
      return 'Generator Diesel Purchase';
    }
    if (lower.includes('generator')) {
      return 'Purchase of Generator Equipment';
    }
    if (lower.includes('rent')) {
      return 'Office Space Rent Payment';
    }
    if (lower.includes('salary') || lower.includes('salaries') || lower.includes('wages')) {
      return 'Staff Monthly Payroll Disbursement';
    }
    if (lower.includes('internet') || lower.includes('wifi') || lower.includes('starlink')) {
      return 'Monthly Internet Utility Bill';
    }
    if (lower.includes('laptop') || lower.includes('macbook') || lower.includes('computer')) {
      return 'Office IT Equipment Purchase';
    }
    if (lower.includes('ads') || lower.includes('facebook') || lower.includes('google')) {
      return 'Digital Marketing Campaign Expense';
    }

    // Capitalize first letter cleanly
    const cleaned = text.replace(/paid|bought|spent|for|using|with|via|\d+k|\d+m|\d+/gi, '').trim();
    if (cleaned.length > 2) {
      return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }

    return 'General Business Purchase';
  }

  static generateRevenueDescription(text) {
    if (!text) return 'Customer Payment Received';
    const lower = text.toLowerCase();

    if (lower.includes('retainer')) {
      return 'Monthly Consulting Retainer Payment';
    }
    if (lower.includes('invoice')) {
      return 'Client Invoice Settlement';
    }
    if (lower.includes('sales') || lower.includes('pos')) {
      return 'Daily Store POS Sales Settlement';
    }

    const cleaned = text.replace(/received|customer|paid|us|today|from|for|\d+k|\d+m|\d+/gi, '').trim();
    if (cleaned.length > 2) {
      return `Payment Received: ${cleaned.charAt(0).toUpperCase() + cleaned.slice(1)}`;
    }

    return 'Customer Payment Received';
  }

  static generateTransferDescription(fromAccount, toAccount) {
    return `Internal Transfer: ${fromAccount} to ${toAccount}`;
  }
}
