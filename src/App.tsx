import React from 'react';
import { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import { Layout } from './components/Layout/Layout';
import { DashboardOverview } from './components/Dashboard/Overview';
import { TransactionSection } from './components/Transactions/TransactionSection';
import { InsightsSection } from './components/Insights/InsightsSection';

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <FinanceProvider>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        <div className="max-w-6xl mx-auto xl:px-8">
          {activeTab === 'Dashboard' && <DashboardOverview />}
          {activeTab === 'Insights' && <InsightsSection />}
          {activeTab === 'Transactions' && <TransactionSection />}
          {activeTab === 'Settings' && (
            <div className="mt-12 text-center text-muted-foreground p-12 border border-dashed rounded-xl border-border">
              Settings panel coming soon!
            </div>
          )}
        </div>
      </Layout>
    </FinanceProvider>
  );
}

export default App;
