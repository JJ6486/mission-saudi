import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import missionSaudiLogo from '../assets/logo_2.png';
import { useTranslation } from 'react-i18next';

const SubtitleCycler: React.FC = () => {
  const { t } = useTranslation();
  const subtitles = [
    t('landing.subtitle'),
    t('landing.subtitle2'),
    t('landing.subtitle3'),
  ];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex(prev => (prev + 1) % subtitles.length);
        setVisible(true);
      }, 500);
    }, 3000);
    return () => clearInterval(interval);
  }, [subtitles.length]);

  return (
    <div className="h-8 md:h-10 flex items-center justify-center mb-4">
      <p
        style={{
          transition: 'opacity 0.5s ease',
          opacity: visible ? 1 : 0,
        }}
        className="text-sm md:text-lg text-muted-foreground font-light text-center"
      >
        {subtitles[index]}
      </p>
    </div>
  );
};

export const LandingPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 text-center overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute inset-0 gradient-emerald-glow pointer-events-none" />
      <div className="absolute inset-0 pattern-islamic pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative max-w-3xl flex flex-col items-center z-10"
      >
        {/* Logo mark */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, type: 'spring', stiffness: 200 }}
          className="w-35 h-35 rounded-3xl flex items-center justify-center mb-10 shadow-lg"
        >
          <img src={missionSaudiLogo} alt="Logo" className='w-35 h-35 rounded-2xl'/>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 flex flex-row items-center gap-4"
        >
          {isRtl ? (
            <>
              <span style={{ color: '#C9A84C' }}>السعودية</span>
              <span style={{ color: '#0A5C4F' }}>مهمة</span>
            </>
          ) : (
            <>
              <span style={{ color: '#0A5C4F' }}>MISSION</span>
              <span style={{ color: '#C9A84C' }}>SAUDI</span>
            </>
          )}
        </motion.h1>
        
        <SubtitleCycler />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-sm text-muted-foreground/60 italic mb-12 max-w-lg"
        >
          {t('landing.quote')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to="/generate" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full shadow-lg hover:shadow-xl transition-all gap-2">
              <Sparkles className="h-5 w-5" />
              {t('landing.btnGenerate')}
            </Button>
          </Link>
          
          <Link to="/missions" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-2 border-border hover:bg-muted/50 transition-all gap-2">
              {t('landing.btnBrowse')}
              <ArrowRight className="h-5 w-5 rtl:rotate-180" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </div>
  );
};
