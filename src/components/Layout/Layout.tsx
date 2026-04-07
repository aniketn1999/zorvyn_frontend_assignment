import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function Layout({ children, activeTab, setActiveTab }: { children: React.ReactNode, activeTab?: string, setActiveTab?: (tab: string) => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleTabChange = (tab: string) => {
    setActiveTab?.(tab);
    setIsMobileMenuOpen(false); // Close mobile menu when tab changes
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
      
      <div className="flex container mx-auto px-4 sm:px-8 py-6 h-[calc(100vh-64px)]">
        {/* Desktop Sidebar */}
        <Sidebar 
          className="h-full w-64 border-r hidden md:block mr-6 flex-shrink-0" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
        />
        
        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-x-0 top-16 z-50 md:hidden flex flex-col pointer-events-none">
            {/* Dropdown container */}
            <div className="relative w-full bg-card border-b border-border shadow-xl h-auto flex flex-col pointer-events-auto rounded-b-2xl overflow-hidden animate-in slide-in-from-top-8 fade-in duration-500 ease-out">
               <Sidebar 
                 className="w-full flex-none pb-6" 
                 activeTab={activeTab} 
                 setActiveTab={handleTabChange} 
               />
            </div>
            {/* Backdrop below the dropdown */}
            <div 
              className="flex-1 bg-black/50 backdrop-blur-sm pointer-events-auto min-h-[100vh] animate-in fade-in duration-500" 
              onClick={() => setIsMobileMenuOpen(false)}
            />
          </div>
        )}

        <main className="flex-1 w-full overflow-y-auto pr-2 custom-scrollbar pb-10">
          {children}
        </main>
      </div>
    </div>
  );
}
