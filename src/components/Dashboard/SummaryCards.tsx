import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '../UI/Card';
import { useFinance } from '../../hooks/useFinance';
import { formatCurrency } from '../../utils/utils';

export function SummaryCards() {
  const { transactions } = useFinance();

  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;

  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      icon: Wallet,
      color: 'text-primary',
      bgPrefix: 'bg-primary/10'
    },
    {
      title: 'Total Income',
      amount: income,
      icon: TrendingUp,
      color: 'text-success dark:text-success-light',
      bgPrefix: 'bg-success/10'
    },
    {
      title: 'Total Expenses',
      amount: expense,
      icon: TrendingDown,
      color: 'text-danger dark:text-danger-light',
      bgPrefix: 'bg-danger/10'
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3 mb-8">
      {cards.map((card, i) => (
        <Card key={i} className="hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-soft-dark transition-all duration-300">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
              <h2 className="text-3xl font-bold tracking-tight text-card-foreground">
                {formatCurrency(card.amount)}
              </h2>
            </div>
            <div className={`h-12 w-12 rounded-full flex items-center justify-center ${card.bgPrefix}`}>
              <card.icon className={`h-6 w-6 ${card.color}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
