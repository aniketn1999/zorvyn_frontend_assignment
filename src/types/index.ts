export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string; // ISO format YYYY-MM-DD
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export interface FilterOptions {
  search: string;
  type: TransactionType | 'all';
  category: string | 'all';
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

export type Role = 'viewer' | 'admin';
export type Theme = 'light' | 'dark' | 'system';

export interface AppState {
  transactions: Transaction[];
  filters: FilterOptions;
  role: Role;
  theme: Theme;
}
