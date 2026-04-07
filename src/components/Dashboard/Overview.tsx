import React from 'react';
import { SummaryCards } from './SummaryCards';
import { BalanceChart } from '../Charts/BalanceChart';
import { ExpensePieChart } from '../Charts/ExpensePieChart';

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-card-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Here is your financial summary and overview.</p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceChart />
        <ExpensePieChart />
      </div>
    </div>
  );
}
