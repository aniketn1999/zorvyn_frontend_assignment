import React from 'react';
import { Moon, Sun, Menu, User, Shield } from 'lucide-react';
import { useFinance } from '../../hooks/useFinance';
import { Button } from '../UI/Button';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { role, setRole, theme, setTheme } = useFinance();

  const cycleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const getThemeIcon = () => {
    return theme === 'light' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuToggle}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            ZorvynFinance
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
            <Button 
              variant={role === 'viewer' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setRole('viewer')}
              className="px-3"
            >
              <User className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Viewer</span>
            </Button>
            <Button 
              variant={role === 'admin' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setRole('admin')}
              className="px-3"
            >
              <Shield className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Admin</span>
            </Button>
          </div>

          <Button variant="ghost" size="icon" onClick={cycleTheme} aria-label="Toggle theme">
            {getThemeIcon()}
          </Button>

          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User avatar" 
            className="w-8 h-8 rounded-full border border-border bg-card"
          />
        </div>
      </div>
    </header>
  );
}
