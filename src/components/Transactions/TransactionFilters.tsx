import React from 'react';
import { Search, ArrowUpDown } from 'lucide-react';
import { useFinance } from '../../hooks/useFinance';
import { Button } from '../UI/Button';
import { CATEGORIES } from '../../data/mockData';
import type { FilterOptions } from '../../types';

export function TransactionFilters() {
  const { filters, setFilters } = useFinance();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ search: e.target.value });
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ type: e.target.value as FilterOptions['type'], category: 'all' });
  };

  const currentCategories = filters.type === 'income' ? CATEGORIES.income :
    filters.type === 'expense' ? CATEGORIES.expense :
      [...CATEGORIES.income, ...CATEGORIES.expense];

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search transactions..."
          className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
          value={filters.search}
          onChange={handleSearch}
        />
      </div>

      <div className="flex gap-4">
        <select
          className="bg-background border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
          value={filters.type}
          onChange={handleTypeChange}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="bg-background border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer max-w-[150px]"
          value={filters.category}
          onChange={(e) => setFilters({ category: e.target.value })}
        >
          <option value="all">All Categories</option>
          {Array.from(new Set(currentCategories)).sort().map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <Button
          variant="outline"
          onClick={() => setFilters({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' })}
          className="px-3"
          title={`Sort by Date (${filters.sortOrder})`}
        >
          <ArrowUpDown className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
