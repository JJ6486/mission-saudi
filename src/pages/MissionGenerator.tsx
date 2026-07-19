import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Sparkles, Clock, FileText, ListChecks, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { aiMissionService } from '../services/aiMissionService';
import { mockMissions } from '../data/missions';
import { useMissionContext } from '../context/MissionContext';
import type { Mission, AIRecommendationResponse } from '../types';
import { useTranslation } from 'react-i18next';

const placeholders = [
  'I got married and want to bring my family...',
  'I just got hired by a new company...',
  'I lost my passport and need help...',
  'I want to start a business in Saudi...',
  'My Iqama is about to expire...',
  'I need to enroll my child in school...',
];

type ProcessingPhase = 'idle' | 'step1' | 'step2' | 'step3' | 'revealing' | 'done';

const processingSteps = [
  { key: 'step1', label: 'Understanding your situation...' },
  { key: 'step2', label: 'Matching mission templates...' },
  { key: 'step3', label: 'Preparing your personalized journey...' },
];

export const MissionGenerator: React.FC = () => {
  const { openAssistant } = useMissionContext();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  
  const [inputText, setInputText] = useState('');
  const [phase, setPhase] = useState<ProcessingPhase>('idle');
  const [results, setResults] = useState<Mission[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<AIRecommendationResponse | null>(null);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const processingSteps = [
    { key: 'step1', label: t('generator.analyzing') },
    { key: 'step2', label: t('generator.mapping') },
    { key: 'step3', label: t('generator.finalizing') },
  ];

  // Rotate placeholder text
  useEffect(() => {
    if (phase !== 'idle') return;
    const interval = setInterval(() => {
      setPlaceholderIndex(prev => (prev + 1) % placeholders.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [phase]);

  const handleGenerate = useCallback(async () => {
    if (!inputText.trim() || phase !== 'idle') return;

    setAiAnalysis(null);
    setResults([]);
    setPhase('step1');

    // Start the actual generation in the background
    const generationPromise = aiMissionService.getMissionRecommendations(inputText);

    // Animate through processing steps
    await new Promise(r => setTimeout(r, 900));
    setPhase('step2');
    await new Promise(r => setTimeout(r, 900));
    setPhase('step3');

    // Wait for results + minimum visual delay
    const aiResponse = await generationPromise;
    await new Promise(r => setTimeout(r, 700));

    // Map IDs to Mission objects
    const mappedMissions = aiResponse.recommendedMissions
      .map(id => mockMissions.find(m => m.id === id))
      .filter((m): m is Mission => m !== undefined);

    setAiAnalysis(aiResponse);
    setResults(mappedMissions);
    setPhase('revealing');
    
    // Short delay then mark done
    await new Promise(r => setTimeout(r, 400));
    setPhase('done');
  }, [inputText, phase]);

  const handleReset = () => {
    setPhase('idle');
    setResults([]);
    setAiAnalysis(null);
    setInputText('');
  };

  const isProcessing = phase !== 'idle' && phase !== 'done';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-[calc(100vh-4rem)] gradient-emerald-glow"
    >
      <div className="container mx-auto px-4 py-12 max-w-4xl">

        {/* Hero Input Section */}
        <AnimatePresence mode="wait">
          {phase === 'idle' && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-col items-center text-center pt-16 pb-12"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8"
              >
                <Sparkles className="w-8 h-8 text-primary" />
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
                {t('generator.title')}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl">
                {t('generator.subtitle')}
              </p>

              <div className="w-full max-w-2xl space-y-4">
                <div className="relative">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={t('generator.placeholder')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleGenerate();
                      }
                    }}
                    rows={3}
                    className="w-full resize-none rounded-2xl border border-border bg-surface px-6 py-5 text-lg shadow-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={!inputText.trim()}
                  size="lg"
                  className="w-full sm:w-auto h-14 px-10 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  {t('generator.btnGenerate')}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Processing Animation */}
          {isProcessing && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center pt-24 pb-12"
            >
              {/* Animated spinner */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full mb-12"
              />

              <div className="space-y-6 text-left max-w-sm">
                {processingSteps.map((step) => {
                  const stepIndex = processingSteps.findIndex(s => s.key === step.key);
                  const currentIndex = processingSteps.findIndex(s => s.key === phase);
                  const isActive = stepIndex === currentIndex;
                  const isComplete = stepIndex < currentIndex || phase === 'revealing';

                  return (
                    <motion.div
                      key={step.key}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{
                        opacity: stepIndex <= currentIndex || phase === 'revealing' ? 1 : 0.3,
                        x: 0
                      }}
                      transition={{ duration: 0.4, delay: stepIndex * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                        isComplete ? 'bg-primary text-primary-foreground' : isActive ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                      }`}>
                        {isComplete ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <span className="w-2 h-2 bg-current rounded-full" />
                        )}
                      </div>
                      <span className={`text-base transition-colors ${
                        isComplete ? 'text-foreground font-medium' : isActive ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {step.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Results */}
          {phase === 'done' && aiAnalysis && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="pt-8 pb-12"
            >
              {aiAnalysis.missionAvailability === 'Available' && (
                <div className="text-center mb-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 className="w-7 h-7 text-primary" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">{t('generator.readyTitle')}</h2>
                  <p className="text-muted-foreground text-lg">
                    {t('generator.readySubtitle', { count: results.length, defaultValue: `We found ${results.length} missions for your situation.` })}
                  </p>
                </div>
              )}

              {/* AI Understanding / Personalization Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="max-w-4xl mx-auto mb-6 p-6 rounded-2xl bg-surface border border-border shadow-sm"
              >
                {/* Header row */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    {t('generator.aiCard.title')}
                    <Badge variant="outline" className="text-xs bg-surface shadow-none text-primary border-primary/30">
                      {t('generator.aiCard.confidence', { value: Math.round(aiAnalysis.confidence * 96) })}
                    </Badge>
                  </h3>
                </div>

                {/* Meta fields in a single row */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm mb-4 pb-4 border-b border-border/50">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="font-medium text-foreground">{t('generator.aiCard.detectedGoal')}</span> {aiAnalysis.lifeEvent}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="font-medium text-foreground">{t('generator.aiCard.category')}</span> {t(`categories.${aiAnalysis.category}`, { defaultValue: aiAnalysis.category })}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="font-medium text-foreground">{t('generator.aiCard.availability')}</span>
                    {aiAnalysis.missionAvailability === 'Available' ? (
                      <span className="text-emerald-600">{t('generator.aiCard.available')}</span>
                    ) : (
                      <span className="text-amber-600">{t('generator.aiCard.unavailable')}</span>
                    )}
                  </div>
                </div>

                {/* Two-column body: Explanation | Personalized Notes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{t('generator.aiCard.explanation')}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{aiAnalysis.summary}</p>
                  </div>

                  {aiAnalysis.missionAvailability === 'Available' && aiAnalysis.personalization.notes.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{t('generator.aiCard.notes')}</p>
                      <ul className="space-y-1.5">
                        {aiAnalysis.personalization.notes.map((note, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-0.5 shrink-0">•</span>
                            {note}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {aiAnalysis.missionAvailability === 'Unavailable' && (
                    <div className="flex items-center justify-center">
                      <p className="text-sm text-muted-foreground italic">{t('generator.aiCard.comingSoon')} <span className="font-semibold">{t('generator.aiCard.missionGuide')}</span> {t('generator.aiCard.forHelp')}</p>
                    </div>
                  )}
                </div>
              </motion.div>

              {aiAnalysis.missionAvailability === 'Available' || results.length > 0 ? (
                <>
                  {aiAnalysis.missionAvailability === 'Unavailable' && results.length > 0 && (
                    <div className="text-center mb-6">
                      <p className="text-muted-foreground font-medium">{t('generator.relatedTitle')}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
                    {results.map((mission, index) => {
                      const iconKey = mission.iconName.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('') as keyof typeof LucideIcons;
                      const Icon = (LucideIcons[iconKey] || LucideIcons.FileText) as React.ElementType;

                      return (
                        <motion.div
                          key={mission.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.12, duration: 0.5 }}
                        >
                          <Link to={`/missions/${mission.id}`}>
                            <Card className="h-full border-border bg-surface card-hover-glow group overflow-hidden">
                              <CardHeader className="pb-3">
                                <div className="flex justify-between items-start mb-4">
                                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                                    <Icon className="w-6 h-6" />
                                  </div>
                                  <Badge variant={mission.difficulty === 'Easy' ? 'default' : mission.difficulty === 'Medium' ? 'secondary' : 'destructive'}
                                    className="rounded-full shadow-none font-normal">
                                    {t(`library.difficulty.${mission.difficulty.toLowerCase()}`, { defaultValue: mission.difficulty })}
                                  </Badge>
                                </div>
                                <CardTitle className="text-xl group-hover:text-primary transition-colors">{t(`missions.${mission.id}.title`, { defaultValue: mission.title })}</CardTitle>
                                <CardDescription className="text-sm mt-2 line-clamp-2">{t(`missions.${mission.id}.shortDescription`, { defaultValue: mission.shortDescription })}</CardDescription>
                              </CardHeader>
                              <CardFooter className="pt-3 border-t border-border/50 text-sm text-muted-foreground">
                                <div className="flex items-center justify-between w-full">
                                  <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{mission.estimatedDurationDays}d</span>
                                    <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" />{mission.documents.length} docs</span>
                                    <span className="flex items-center gap-1"><ListChecks className="w-3.5 h-3.5" />{mission.checklist.length} steps</span>
                                  </div>
                                  <ArrowRight className={`w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity ${isRtl ? 'rotate-180' : ''}`} />
                                </div>
                              </CardFooter>
                            </Card>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-3xl mx-auto mb-8">
                  <Link to="/missions">
                    <Button variant="outline" className="rounded-full px-6 h-12">
                      {t('generator.btnBrowse')}
                    </Button>
                  </Link>
                  <Button variant="default" className="rounded-full px-6 h-12 gap-2" onClick={() => {
                    openAssistant();
                  }}>
                    <LucideIcons.Bot className="w-4 h-4" />
                    {t('generator.btnAsk')}
                  </Button>
                </div>
              )}

              <div className="text-center">
                <Button variant="ghost" onClick={handleReset} className="rounded-full px-6 gap-2 text-muted-foreground">
                  {t('generator.btnRestart')}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state when idle and no input */}
        {phase === 'idle' && !inputText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center mt-8 py-8 border-t border-border/50"
          >
            <p className="text-muted-foreground/60 text-sm italic">
              {t('landing.quote')}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
