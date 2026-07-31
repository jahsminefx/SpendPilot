// AccountResolver.js - Maps user account terms to active business accounts
export class AccountResolver {
  static resolve(text, accounts = []) {
    if (!text) return accounts.find((a) => a.name?.toLowerCase().includes('gtbank')) || accounts[0] || { name: 'GTBank Main Account' };
    const lower = text.toLowerCase();

    // Specific bank/wallet mappings
    if (lower.includes('cash') || lower.includes('vault') || lower.includes('petty cash')) {
      return accounts.find((a) => a.name?.toLowerCase().includes('cash')) || { id: 'acc_1', name: 'Petty Cash Vault' };
    }
    if (lower.includes('opay') || lower.includes('wallet')) {
      return accounts.find((a) => a.name?.toLowerCase().includes('opay')) || { id: 'acc_3', name: 'POS Wallet / OPay' };
    }
    if (lower.includes('moniepoint') || lower.includes('pos')) {
      return accounts.find((a) => a.name?.toLowerCase().includes('moniepoint')) || { id: 'acc_4', name: 'Moniepoint POS Account' };
    }
    if (lower.includes('zenith')) {
      return accounts.find((a) => a.name?.toLowerCase().includes('zenith')) || { id: 'acc_zenith', name: 'Zenith Bank Account' };
    }
    if (lower.includes('access')) {
      return accounts.find((a) => a.name?.toLowerCase().includes('access')) || { id: 'acc_access', name: 'Access Bank Account' };
    }
    if (lower.includes('gtbank') || lower.includes('gtb') || lower.includes('bank') || lower.includes('main')) {
      return accounts.find((a) => a.name?.toLowerCase().includes('gtbank')) || { id: 'acc_2', name: 'GTBank Main Account' };
    }

    // Default match
    const matched = accounts.find((a) => lower.includes(a.name?.toLowerCase()));
    return matched || accounts.find((a) => a.name?.toLowerCase().includes('gtbank')) || accounts[0] || { name: 'GTBank Main Account' };
  }
}
