import React from 'react';
import { Lightbulb, AlertCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useFinance } from '../../hooks/useFinance';
import { formatCurrency } from '../../utils/utils';
import { Card, CardContent } from '../UI/Card';

export function InsightsSection() {
  const { transactions } = useFinance();

  const expenses = transactions.filter(t => t.type === 'expense');
  
  if (expenses.length === 0) {
    return null;
  }

  // Calculate highest spending category
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {} as Record<string, number>);

  const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  
  // Calculate this month vs last month (simplified logic for demo)
  const currentMonth = new Date().getMonth();
  const currentMonthExpenses = expenses
    .filter(t => new Date(t.date).getMonth() === currentMonth)
    .reduce((acc, t) => acc + t.amount, 0);

  const lastMonthExpenses = expenses
    .filter(t => new Date(t.date).getMonth() === (currentMonth === 0 ? 11 : currentMonth - 1))
    .reduce((acc, t) => acc + t.amount, 0);

  const percentChange = lastMonthExpenses === 0 ? 100 : Math.round(((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100);

  return (
    <div className="mt-12 space-y-4">
      <h2 className="text-2xl font-bold tracking-tight text-card-foreground">Smart Insights</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {highestCategory && (
          <Card className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
            <CardContent className="p-5 flex gap-4 items-start">
              <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-500 dark:text-indigo-400">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-1">Top Spend Category</h4>
                <p className="text-foreground text-sm font-medium">
                  {highestCategory[0]} is your largest expense at <span className="font-bold">{formatCurrency(highestCategory[1])}</span>.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className={percentChange > 0 ? "bg-gradient-to-br from-danger/10 to-danger-light/10 border-danger/20" : "bg-gradient-to-br from-success/10 to-success-light/10 border-success/20"}>
          <CardContent className="p-5 flex gap-4 items-start">
            <div className={`p-2 rounded-lg ${percentChange > 0 ? 'bg-danger/20 text-danger' : 'bg-success/20 text-success'}`}>
               {percentChange > 0 ? <ArrowUpRight className="h-6 w-6" /> : <ArrowDownRight className="h-6 w-6" />}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-1">Monthly Trend</h4>
              <p className="text-foreground text-sm font-medium">
                Your spending is <span className="font-bold">{Math.abs(percentChange)}% {percentChange > 0 ? 'higher' : 'lower'}</span> this month compared to last month.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-blue-400/10 border-primary/20">
          <CardContent className="p-5 flex gap-4 items-start">
            <div className="p-2 bg-primary/20 rounded-lg text-primary">
              <Lightbulb className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-1">Optimization Note</h4>
              <p className="text-foreground text-sm font-medium">
                Try setting a budget constraint on {highestCategory?.[0] || 'your categories'} to increase your monthly savings rate.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
