import { defineStore } from 'pinia'
import { type Account, type AccountLabel, AccountType } from '@/types/accounts.ts'

export const useAccountStore = defineStore('accounts', {
  state: () => ({
    accounts: [] as Account[],
  }),

  actions: {
    addEmptyAccount ()  {
      const newAccount: Account = {
        id: Date.now().toString(),
        labels: [],
        type: AccountType.LOCAL,
        login: '',
        password: '',
        isValid: false,
        isDirty: false,
      }

      this.accounts.push(newAccount)
    },

    updateAccount(id: string, updates: Partial<Account>): void  {
      const account = this.accounts.find((account: Account) => account.id === id)

      if (account) {
        Object.assign(account, { ...updates, isDirty: true })
      }
    },

    removeAccount(id: string) {
      this.accounts = this.accounts.filter((account: Account) => account.id !== id)
    },

    validateAccount(id: string) {
      const account = this.accounts.find((account: Account) => account.id === id)

      if (!account) {
        return
      }

      const isLoginValid = account.login.trim().length > 0 && account.login.length <= 100

      const isPasswordValid = account.type === AccountType.LDAP
        || (account.password !== null && account.password.length > 0 && account.password.length <= 100);

      account.isValid = isLoginValid && isPasswordValid;
    },

    parseLabels(labelsString: string): AccountLabel[] {
      if (!labelsString.trim()) {
        return [];
      }

      return labelsString
        .split(';')
        .map(label => label.trim())
        .filter(label => label.length > 0 && label.length <= 50)
        .map(label => ({text: label}));
    },

    stringifyLabels(labels: AccountLabel[]): string {
      return labels.map(label => label.text).join('; ');
    }
  },

  persist: true,
})
