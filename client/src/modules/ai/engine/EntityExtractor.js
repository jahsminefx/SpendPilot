// EntityExtractor.js - Entity Extraction for amounts, accounts, dates, and multi-transactions
import { CategoryClassifier } from './CategoryClassifier';
import { AccountResolver } from './AccountResolver';
import { DescriptionGenerator } from './DescriptionGenerator';

export class EntityExtractor {
  static parseAmount(text) {
    if (!text) return null;
    const lower = text.toLowerCase();

    // 1. Million matches: 1.2m, 2.5 million
    const millionMatch = lower.match(/(\d+(\.\d+)?)\s*(m|million)/);
    if (millionMatch) return parseFloat(millionMatch[1]) * 1000000;

    // 2. Thousand matches: 50k, 85k, 400 thousand
    const thousandMatch = lower.match(/(\d+(\.\d+)?)\s*(k|thousand)/);
    if (thousandMatch) return parseFloat(thousandMatch[1]) * 1000;

    // 3. Raw numbers: ₦85,000, 500000
    const rawMatch = lower.match(/[\₦\$\s]?(\d{1,3}(,\d{3})+|\d+)(\.\d+)?/);
    if (rawMatch) {
      const cleaned = rawMatch[1].replace(/,/g, '');
      const num = parseFloat(cleaned);
      if (!isNaN(num) && num > 0) return num;
    }

    return null;
  }

  static extractDate(text) {
    if (!text) return new Date().toISOString().split('T')[0];
    const lower = text.toLowerCase();
    if (lower.includes('yesterday')) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      return yesterday.toISOString().split('T')[0];
    }
    return new Date().toISOString().split('T')[0];
  }

  // Parse single or multiple transactions in one input (e.g. "Paid rent 400k and bought fuel 60k")
  static extractEntities(text, accounts = []) {
    const textLower = text.toLowerCase();
    const parts = text.split(/\s+and\s+/i);

    if (parts.length > 1 && parts.every((p) => this.parseAmount(p))) {
      return parts.map((part) => this.extractSingleEntity(part, accounts));
    }

    return [this.extractSingleEntity(text, accounts)];
  }

  static extractSingleEntity(text, accounts = []) {
    const amount = this.parseAmount(text);
    const date = this.extractDate(text);
    const account = AccountResolver.resolve(text, accounts);
    const category = CategoryClassifier.classify(text);

    return {
      rawText: text,
      amount,
      date,
      account,
      category,
    };
  }
}
