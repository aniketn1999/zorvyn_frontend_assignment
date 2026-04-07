import React from 'react';
import { LayoutDashboard, Receipt, LineChart, Settings } from 'lucide-react';
import { cn } from '../../utils/utils';

export function Sidebar({ className, activeTab, setActiveTab }: { className?: string, activeTab?: string, setActiveTab?: (tab: string) => void }) {
  const menus = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Transactions', icon: Receipt },
    { name: 'Insights', icon: LineChart },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <aside className={cn("pb-12 bg-card flex flex-col", className)}>
      <div className="space-y-4 py-6">
        <div className="px-4 py-2">
          <h2 className="mb-2 px-2 text-lg font-semibold tracking-tight text-card-foreground">
            Menu
          </h2>
          <div className="space-y-1">
            {menus.map((menu) => {
              const isActive = activeTab === menu.name;
              return (
                <button
                  key={menu.name}
                  onClick={() => setActiveTab && setActiveTab(menu.name)}
                  className={cn(
                    "w-full flex items-center justify-start rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive 
                      ? "bg-primary/10 text-primary hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30" 
                      : "text-muted-foreground"
                  )}
                >
                  <menu.icon className={cn("h-4 w-4 mr-3", isActive ? 'text-primary' : 'text-muted-foreground')} />
                  {menu.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="mt-auto px-4 sm:px-6 w-full pt-4">
         <div className="bg-gradient-to-br from-primary/20 to-blue-400/10 p-4 rounded-xl border border-primary/20 text-center">
            <h4 className="font-semibold text-sm mb-1 text-card-foreground">Pro Plan</h4>
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">Upgrade to view advanced predictive insights.</p>
            <button className="text-xs font-semibold bg-primary text-primary-foreground py-1.5 px-4 rounded-full hover:bg-primary/90 transition-colors">
              Upgrade Now
            </button>
         </div>
      </div>
    </aside>
  );
}
