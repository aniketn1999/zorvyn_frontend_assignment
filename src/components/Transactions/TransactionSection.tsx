import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { TransactionFilters } from './TransactionFilters';
import { TransactionList } from './TransactionList';
import { Button } from '../UI/Button';
import { Modal } from '../UI/Modal';
import { TransactionForm } from './TransactionForm';
import { useFinance } from '../../hooks/useFinance';

export function TransactionSection() {
  const { role } = useFinance();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="space-y-6 mt-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-card-foreground">Recent Transactions</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage and view your financial history.</p>
        </div>
        
        {role === 'admin' ? (
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add Transaction
          </Button>
        ) : (
          <div className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
            Admin access required to add records
          </div>
        )}
      </div>

      <TransactionFilters />
      <TransactionList />

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Transaction"
      >
         <TransactionForm onClose={() => setIsAddModalOpen(false)} />
      </Modal>
    </div>
  );
}
