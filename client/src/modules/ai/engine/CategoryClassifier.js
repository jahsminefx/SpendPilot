// CategoryClassifier.js - Professional Bookkeeping Category Classification Engine
export class CategoryClassifier {
  static rules = [
    { category: 'Fuel', keywords: ['diesel', 'fuel', 'petrol', 'generator fuel', 'gasoline', 'oil', 'gas cylinder'] },
    { category: 'Rent', keywords: ['rent', 'office rent', 'space rent', 'lease', 'warehouse rent', 'shop rent'] },
    { category: 'Salaries', keywords: ['salary', 'salaries', 'wages', 'stipend', 'payroll', 'staff pay', 'bonus', 'allowance'] },
    { category: 'Marketing', keywords: ['facebook ads', 'google ads', 'instagram ads', 'marketing', 'flyers', 'billboard', 'promo', 'advertising'] },
    { category: 'Office Supplies', keywords: ['printer', 'stationery', 'paper', 'toner', 'ink', 'pens', 'notebooks', 'stapler'] },
    { category: 'Utilities', keywords: ['internet', 'nepa', 'electricity', 'water', 'spectranet', 'swift', 'starlink', 'dstv', 'waste'] },
    { category: 'Equipment', keywords: ['generator', 'laptop', 'macbook', 'tv', 'computer', 'inverter', 'battery', 'ac', 'air conditioner', 'monitor'] },
    { category: 'Vehicles', keywords: ['vehicle', 'car', 'van', 'truck', 'auto repair', 'mechanic', 'tires', 'car wash'] },
    { category: 'Taxes', keywords: ['tax', 'paye', 'wht', 'vat', 'firs', 'lirs', 'tax filing'] },
    { category: 'Maintenance', keywords: ['repairs', 'plumbing', 'carpenter', 'servicing', 'maintenance', 'painting', 'fixing'] },
  ];

  static classify(text) {
    if (!text) return 'Miscellaneous';
    const lower = text.toLowerCase();

    for (const rule of this.rules) {
      for (const kw of rule.keywords) {
        if (lower.includes(kw)) {
          return rule.category;
        }
      }
    }

    return 'Equipment';
  }

  static getCategoryId(categoryName) {
    if (!categoryName) return 'cat_6';
    const lower = categoryName.toLowerCase();
    if (lower.includes('fuel') || lower.includes('diesel')) return 'cat_1';
    if (lower.includes('rent')) return 'cat_2';
    if (lower.includes('salaries') || lower.includes('payroll') || lower.includes('wages')) return 'cat_3';
    if (lower.includes('utilities') || lower.includes('electricity') || lower.includes('nepa')) return 'cat_4';
    if (lower.includes('internet') || lower.includes('wifi')) return 'cat_5';
    return 'cat_6';
  }
}
