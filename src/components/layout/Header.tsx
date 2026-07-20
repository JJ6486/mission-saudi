import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot, LanguagesIcon } from 'lucide-react';
import { Button } from '../ui/button';
import { useMissionContext } from '../../context/MissionContext';
import missionSaudiLogo from '../../assets/logo_2.png';
import { useTranslation } from 'react-i18next';
// import { Language } from '@google/genai';

export const Header: React.FC = () => {
  const { openAssistant } = useMissionContext();
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group transition-opacity hover:opacity-80">
          <img src={missionSaudiLogo} alt="Logo" className='w-12 h-12 rounded-2xl'/>
          <span className="font-semibold text-lg tracking-tight text-foreground">
            {i18n.language === 'ar' ? 'مهمة السعودية' : 'Mission Saudi'}
          </span>
        </Link>
        
        <nav className="flex items-center gap-2 sm:gap-4">
          {location.pathname !== '/' && (
            <>
              <Link to="/generate">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground hidden sm:flex">
                  {t('nav.aiGenerator')}
                </Button>
              </Link>
              <Link to="/missions">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground hidden sm:flex">
                  {t('nav.library')}
                </Button>
              </Link>
            </>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLanguage}
            className="text-muted-foreground hover:text-foreground rounded-full"
            aria-label="Toggle language"
          >
            <LanguagesIcon className="w-5 h-5" />
          </Button>

          <Button 
            onClick={openAssistant}
            className="rounded-full shadow-sm hover:shadow-md transition-all gap-2 bg-surface text-primary border border-border hover:bg-muted"
          >
            <Bot className="w-4 h-4" />
            <span className="hidden sm:inline">{t('nav.missionGuide')}</span>
          </Button>
        </nav>
      </div>
    </header>
  );
};
