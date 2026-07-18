import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import missionSaudiLogo from '../assets/logo_2.png';

export const LandingPage: React.FC = () => {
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
          className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6"
        >
          <span style={{ color: '#0A5C4F' }}>MISSION</span>{'  '}
          <span style={{ color: '#C9A84C' }}>SAUDI</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="text-sm md:text-lg text-muted-foreground mb-4 max-w-2xl font-light"
        >
          Navigate life in Saudi. Stop worrying about processes and let us guide you through every step of your journey.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-sm text-muted-foreground/60 italic mb-12 max-w-lg"
        >
          People don't think in ministry departments. They think in missions.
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
              Generate My Mission
            </Button>
          </Link>
          
          <Link to="/missions" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-2 border-border hover:bg-muted/50 transition-all gap-2">
              Browse Missions
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </div>
  );
};
