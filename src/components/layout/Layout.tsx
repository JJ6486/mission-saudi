import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { AIAssistant } from '../AIAssistant';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/20">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <AIAssistant />
    </div>
  );
};
