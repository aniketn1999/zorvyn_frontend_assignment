import { useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { useFinance } from '../../hooks/useFinance';
import { Card, CardContent } from '../UI/Card';
import { Badge } from '../UI/Badge';
import { formatCurrency, formatDate } from '../../utils/utils';
import { Button } from '../UI/Button';
import { Modal } from '../UI/Modal';
import { TransactionForm } from './TransactionForm';
import type { Transaction } from '../../types';

export function TransactionList() {
  const { filteredTransactions, role, deleteTransaction } = useFinance();
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  if (filteredTransactions.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center text-muted-foreground flex flex-col items-center justify-center">
          <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl opacity-50">🔍</span>
          </div>
          <p className="text-lg font-medium">No transactions found</p>
          <p className="max-w-xs mt-2 mx-auto text-sm">Try adjusting your filters or search query to find what you're looking for.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase text-muted-foreground bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold text-right">Amount</th>
                {role === 'admin' && <th className="px-6 py-4 font-semibold text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-muted/30 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                    {formatDate(tx.date)}
                  </td>
                  <td className="px-6 py-4 font-medium text-foreground">
                    {tx.description}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="font-normal text-muted-foreground">
                      {tx.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap font-medium">
                    <span className={tx.type === 'income' ? 'text-success dark:text-success-light' : 'text-foreground'}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </span>
                  </td>
                  {role === 'admin' && (
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-primary"
                          onClick={() => setEditingTransaction(tx)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-danger"
                          onClick={() => deleteTransaction(tx.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={!!editingTransaction}
        onClose={() => setEditingTransaction(null)}
        title="Edit Transaction"
      >
        {editingTransaction && (
          <TransactionForm
            initialData={editingTransaction}
            onClose={() => setEditingTransaction(null)}
          />
        )}
      </Modal>
    </>
  );
}
