// CorrectionEngine.js - Smart correction engine for updating active pendingState
import { EntityExtractor } from './EntityExtractor';
import { AccountResolver } from './AccountResolver';
import { CategoryClassifier } from './CategoryClassifier';

export class CorrectionEngine {
  static isCorrection(prompt) {
    if (!prompt) return false;
    const lower = prompt.toLowerCase();
    return (
      lower.includes('i mean') ||
      lower.includes('actually') ||
      lower.includes('not gtbank') ||
      lower.includes('use cash') ||
      lower.includes('change category') ||
      lower.includes('change amount') ||
      lower.includes('change date') ||
      lower.includes('make it')
    );
  }

  static applyCorrection(prompt, pendingState, accounts = []) {
    if (!pendingState) return null;

    const lower = prompt.toLowerCase();
    const updated = { ...pendingState };

    // 1. Amount correction: e.g. "I mean 90k", "Actually 95k", "make it 100k"
    const newAmount = EntityExtractor.parseAmount(prompt);
    if (newAmount) {
      updated.amount = newAmount;
    }

    // 2. Account correction: e.g. "Not GTBank", "Use cash", "Moniepoint instead"
    if (lower.includes('cash') || lower.includes('moniepoint') || lower.includes('opay') || lower.includes('zenith') || lower.includes('gtbank')) {
      updated.account = AccountResolver.resolve(prompt, accounts);
    }

    // 3. Category correction
    if (lower.includes('category') || lower.includes('fuel') || lower.includes('equipment') || lower.includes('rent')) {
      updated.category = CategoryClassifier.classify(prompt);
    }

    return updated;
  }
}
