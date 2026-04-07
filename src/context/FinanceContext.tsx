import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import type { Transaction, FilterOptions, Role, Theme } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { mockTransactions } from '../data/mockData';

interface FinanceContextType {
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  filters: FilterOptions;
  role: Role;
  theme: Theme;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: Partial<FilterOptions>) => void;
  setRole: (role: Role) => void;
  setTheme: (theme: Theme) => void;
}

const defaultFilters: FilterOptions = {
  search: '',
  type: 'all',
  category: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('finance_transactions', mockTransactions);
  const [role, setRole] = useLocalStorage<Role>('finance_role', 'viewer');
  const [theme, setThemeState] = useLocalStorage<Theme>('finance_theme', 'system');
  const [filters, setFiltersState] = useState<FilterOptions>(defaultFilters);

  // Apply theme to document tree
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  // Actions
  const addTransaction = (transactionData: Omit<Transaction, 'id'>) => {
    if (role !== 'admin') return;
    const newTransaction: Transaction = {
      ...transactionData,
      id: crypto.randomUUID(),
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const editTransaction = (updatedTransaction: Transaction) => {
    if (role !== 'admin') return;
    setTransactions(transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  const deleteTransaction = (id: string) => {
    if (role !== 'admin') return;
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const setFilters = (newFilters: Partial<FilterOptions>) => {
    setFiltersState({ ...filters, ...newFilters });
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  // Derived state: filtered and sorted transactions
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        // Search filter
        const searchMatch = t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          t.category.toLowerCase().includes(filters.search.toLowerCase());

        // Type filter
        const typeMatch = filters.type === 'all' || t.type === filters.type;

        // Category filter
        const categoryMatch = filters.category === 'all' || t.category === filters.category;

        return searchMatch && typeMatch && categoryMatch;
      })
      .sort((a, b) => {
        // Sorting logic
        const orderMultiplier = filters.sortOrder === 'asc' ? 1 : -1;
        if (filters.sortBy === 'date') {
          return (new Date(a.date).getTime() - new Date(b.date).getTime()) * orderMultiplier;
        } else {
          return (a.amount - b.amount) * orderMultiplier;
        }
      });
  }, [transactions, filters]);

  const value = {
    transactions,
    filteredTransactions,
    filters,
    role,
    theme,
    addTransaction,
    editTransaction,
    deleteTransaction,
    setFilters,
    setRole,
    setTheme,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export { FinanceContext };
