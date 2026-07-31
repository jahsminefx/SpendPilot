// ConfidenceScorer.js - Evaluates confidence scores for AI entity extraction & intent detection
export class ConfidenceScorer {
  static evaluateConfidence(intent, entity) {
    let score = 100;

    if (!entity.amount) score -= 40;
    if (!entity.account || entity.account.name === 'GTBank Main Account') score -= 10;
    if (entity.category === 'Miscellaneous') score -= 15;
    if (intent === 'UNKNOWN') score -= 50;

    const confidencePct = Math.max(20, score);
    const requiresClarification = confidencePct < 80;

    return {
      confidencePct,
      requiresClarification,
    };
  }
}
