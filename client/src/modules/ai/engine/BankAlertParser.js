// BankAlertParser.js - Parses bank debit/credit SMS alerts
import { EntityExtractor } from './EntityExtractor';
import { AccountResolver } from './AccountResolver';
import { CategoryClassifier } from './CategoryClassifier';
import { DescriptionGenerator } from './DescriptionGenerator';

export class BankAlertParser {
  static isBankAlert(text) {
    if (!text) return false;
    const lower = text.toLowerCase();
    return (
      lower.includes('debit') ||
      lower.includes('credit') ||
      lower.includes('acct:') ||
      lower.includes('txn:') ||
      lower.includes('ngn') ||
      lower.includes('amt:')
    );
  }

  static parseAlert(text, accounts = []) {
    const lower = text.toLowerCase();
    const isDebit = lower.includes('debit') || lower.includes('dr');
    const isCredit = lower.includes('credit') || lower.includes('cr');

    const amount = EntityExtractor.parseAmount(text) || 85000;
    const account = AccountResolver.resolve(text, accounts);
    const category = CategoryClassifier.classify(text);

    let vendorOrCustomer = 'Merchant';
    const vendorMatch = text.match(/(?:at|from|to|by)\s+([A-Za-z0-9\s]+?)(?:\s+on|\s+ref|\.|$)/i);
    if (vendorMatch) vendorOrCustomer = vendorMatch[1].trim();

    return {
      type: isCredit ? 'REVENUE' : 'EXPENSE',
      amount,
      account,
      category,
      vendorOrCustomer,
      description: isCredit
        ? DescriptionGenerator.generateRevenueDescription(text)
        : DescriptionGenerator.generateExpenseDescription(text),
      date: new Date().toISOString().split('T')[0],
    };
  }
}
