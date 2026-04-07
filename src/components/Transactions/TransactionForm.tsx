import React, { useState } from 'react';
import { useFinance } from '../../hooks/useFinance';
import type { Transaction, TransactionType } from '../../types';
import { Button } from '../UI/Button';
import { CATEGORIES } from '../../data/mockData';

interface TransactionFormProps {
  initialData?: Transaction;
  onClose: () => void;
}

export function TransactionForm({ initialData, onClose }: TransactionFormProps) {
  const { addTransaction, editTransaction } = useFinance();

  const [formData, setFormData] = useState({
    description: initialData?.description || '',
    amount: initialData?.amount || '',
    date: initialData?.date || new Date().toISOString().split('T')[0],
    type: initialData?.type || 'expense' as TransactionType,
    category: initialData?.category || CATEGORIES.expense[0],
  });

  const categories = formData.type === 'income' ? CATEGORIES.income : CATEGORIES.expense;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.date) return;

    const transactionData = {
      description: formData.description,
      amount: Number(formData.amount),
      date: formData.date,
      type: formData.type,
      category: formData.category,
    };

    if (initialData) {
      editTransaction({ ...transactionData, id: initialData.id });
    } else {
      addTransaction(transactionData);
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-card-foreground mb-1">Type</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="radio"
              checked={formData.type === 'expense'}
              onChange={() => setFormData({ ...formData, type: 'expense', category: CATEGORIES.expense[0] })}
              className="accent-primary"
            />
            Expense
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="radio"
              checked={formData.type === 'income'}
              onChange={() => setFormData({ ...formData, type: 'income', category: CATEGORIES.income[0] })}
              className="accent-primary"
            />
            Income
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-1">Amount</label>
          <input
            type="number"
            step="0.01"
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            value={formData.amount}
            onChange={e => setFormData({ ...formData, amount: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-1">Date</label>
          <input
            type="date"
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            value={formData.date}
            onChange={e => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 sm:col-span-1">
          <label className="block text-sm font-medium text-card-foreground mb-1">Description</label>
          <input
            type="text"
            required
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label className="block text-sm font-medium text-card-foreground mb-1">Category</label>
          <select
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            value={formData.category}
            onChange={e => setFormData({ ...formData, category: e.target.value })}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-border mt-6">
        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
        <Button type="submit">{initialData ? 'Save Changes' : 'Add Transaction'}</Button>
      </div>
    </form>
  );
}
