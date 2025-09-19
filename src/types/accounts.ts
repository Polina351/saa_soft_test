export interface AccountLabel {
  text: string
}

export enum AccountType {
  LDAP = 'LDAP',
  LOCAL = 'LOCAL',
}

export interface Account {
  id: string;
  labels: AccountLabel[];
  type: AccountType;
  login: string;
  password: string | null;
  isValid: boolean;
  isDirty: boolean;
}
