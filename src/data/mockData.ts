import type { Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2023-10-15',
    amount: 65000,
    category: 'Salary',
    type: 'income',
    description: 'Monthly Salary',
  },
  {
    id: '2',
    date: '2023-10-16',
    amount: 6500,
    category: 'Groceries',
    type: 'expense',
    description: 'Fresh Foods Market',
  },
  {
    id: '3',
    date: '2023-10-17',
    amount: 649,
    category: 'Entertainment',
    type: 'expense',
    description: 'Netflix Subscription',
  },
  {
    id: '4',
    date: '2023-10-18',
    amount: 2800,
    category: 'Utilities',
    type: 'expense',
    description: 'Electricity Bill',
  },
  {
    id: '5',
    date: '2023-10-20',
    amount: 15000,
    category: 'Freelance',
    type: 'income',
    description: 'Web Design Project',
  },
  {
    id: '6',
    date: '2023-10-21',
    amount: 1200,
    category: 'Dining',
    type: 'expense',
    description: 'Dinner with friends',
  },
  {
    id: '7',
    date: '2023-10-23',
    amount: 2500,
    category: 'Transport',
    type: 'expense',
    description: 'Fuel Station',
  },
  {
    id: '8',
    date: '2023-10-25',
    amount: 18000,
    category: 'Rent',
    type: 'expense',
    description: 'Monthly Apartment Rent',
  },
];

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Other'],
  expense: ['Groceries', 'Dining', 'Utilities', 'Rent', 'Transport', 'Entertainment', 'Shopping', 'Health', 'Other']
};
