import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot, Map } from 'lucide-react';
import { Button } from '../ui/button';
import { useMissionContext } from '../../context/MissionContext';

export const Header: React.FC = () => {
  const { openAssistant } = useMissionContext();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group transition-opacity hover:opacity-80">
          <div className="w-8 h-8 gradient-emerald rounded-xl flex items-center justify-center text-primary-foreground shadow-sm group-hover:shadow-md transition-shadow">
            <Map className="w-5 h-5" />
          </div>
          <span className="font-semibold text-lg tracking-tight text-foreground">Mission Saudi</span>
        </Link>
        
        <nav className="flex items-center gap-4">
          {location.pathname !== '/' && (
            <>
              <Link to="/generate">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground hidden sm:flex">
                  AI Generator
                </Button>
              </Link>
              <Link to="/missions">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                  Library
                </Button>
              </Link>
            </>
          )}
          <Button 
            onClick={openAssistant}
            className="rounded-full shadow-sm hover:shadow-md transition-all gap-2 bg-surface text-primary border border-border hover:bg-muted"
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">Mission Guide</span>
          </Button>
        </nav>
      </div>
    </header>
  );
};
