import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { mockMissions } from '../data/missions';
import { useMissionContext } from '../context/MissionContext';
import { scoreService } from '../services/scoreService';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { Button } from '../components/ui/button';
import { ArrowLeft, Clock, Banknote, FileText, CheckCircle2, ListChecks, FolderOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const EMPTY_ARRAY: string[] = [];

// Circular progress indicator for the readiness score
const CircularProgressIndicator: React.FC<{ value: number }> = ({ value }) => {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg className="transform -rotate-90 w-28 h-28">
        <circle
          cx="56" cy="56" r={radius}
          stroke="currentColor" strokeWidth="8"
          fill="transparent" className="text-muted"
        />
        <motion.circle
          cx="56" cy="56" r={radius}
          stroke="currentColor" strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-primary"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-foreground">{value}</span>
        <span className="text-xs text-muted-foreground">%</span>
      </div>
    </div>
  );
};

// Progress bar component for score breakdown
const ScoreBar: React.FC<{ label: string; value: number; maxValue: number; delay?: number }> = ({ label, value, maxValue, delay = 0 }) => {
  const percentage = maxValue > 0 ? Math.round((value / maxValue) * 100) : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium text-foreground">{percentage}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export const MissionDashboard: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const mission = mockMissions.find(m => m.id === id);
  const { state, toggleChecklist, toggleDocument, toggleDependency } = useMissionContext();

  const completedChecklists = (mission && state.completedChecklists[mission.id]) || EMPTY_ARRAY;
  const completedDocuments = (mission && state.completedDocuments[mission.id]) || EMPTY_ARRAY;
  const completedDependencies = (mission && state.completedDependencies[mission.id]) || EMPTY_ARRAY;

  const scoreDetails = useMemo(() => {
    if (!mission) return { total: 0, checklistScore: 0, documentsScore: 0, dependenciesScore: 0 };
    return scoreService.calculateMissionScore(
      mission,
      completedChecklists,
      completedDocuments,
      completedDependencies
    );
  }, [mission, completedChecklists, completedDocuments, completedDependencies]);

  if (!mission) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-6">
          <FileText className="w-7 h-7 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">{t('dashboard.notFound')}</h2>
        <p className="text-muted-foreground mb-6">This mission doesn't exist or has been removed.</p>
        <Link to="/missions">
          <Button variant="outline" className="rounded-full gap-2">
            <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} /> {t('dashboard.back')}
          </Button>
        </Link>
      </div>
    );
  }

  const totalFees = mission.fees.reduce((sum, fee) => sum + fee.amount, 0);
  const isCompleted = scoreDetails.total === 100;

  // Resolve mission icon
  const iconKey = mission.iconName.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('') as keyof typeof LucideIcons;
  const MissionIcon = (LucideIcons[iconKey] || LucideIcons.FileText) as React.ElementType;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container mx-auto px-4 pt-8 pb-24 max-w-5xl">
        <Link to="/missions" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors gap-2">
          <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} /> {t('dashboard.back')}
        </Link>

        {/* Mission Summary Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 p-8 rounded-2xl border border-border bg-surface shadow-sm gradient-emerald-subtle"
        >
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
              <MissionIcon className="w-7 h-7" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline" className="rounded-full text-xs">{t(`categories.${mission.category}`, { defaultValue: mission.category })}</Badge>
                <Badge
                  variant={mission.difficulty === 'Easy' ? 'default' : mission.difficulty === 'Medium' ? 'secondary' : 'destructive'}
                  className="rounded-full shadow-none font-normal"
                >
                  {t(`library.difficulty.${mission.difficulty.toLowerCase()}`, { defaultValue: mission.difficulty })}
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{t(`missions.${mission.id}.title`, { defaultValue: mission.title })}</h1>
              <p className="text-lg text-muted-foreground mb-6">{t(`missions.${mission.id}.detailedDescription`, { defaultValue: mission.detailedDescription })}</p>

              {/* Quick stats row */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span><strong className="text-foreground">{mission.estimatedDurationDays}</strong> days</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Banknote className="w-4 h-4" />
                  <span><strong className="text-foreground">{totalFees}</strong> SAR est.</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <ListChecks className="w-4 h-4" />
                  <span><strong className="text-foreground">{mission.checklist.length}</strong> steps</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <FolderOpen className="w-4 h-4" />
                  <span><strong className="text-foreground">{mission.documents.length}</strong> docs</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl -mt-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: Stats & Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-1 space-y-6"
          >
            {/* Readiness Score Card */}
            <Card className="bg-surface border-border shadow-md overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
              <CardContent className="p-8 flex flex-col items-center text-center">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6">{t('dashboard.missionReadiness')}</h3>
                <CircularProgressIndicator value={scoreDetails.total} />
                <p className="text-sm text-muted-foreground mt-6">
                  {isCompleted ? t('dashboard.allSet') : t('dashboard.incomplete')}
                </p>
              </CardContent>
            </Card>

            {/* Score Breakdown */}
            <Card className="bg-surface border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{t('dashboard.scoreBreakdown')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <ScoreBar label={t('dashboard.score.actions')} value={scoreDetails.checklistScore} maxValue={50} delay={0.3} />
                <ScoreBar label={t('dashboard.score.documents')} value={scoreDetails.documentsScore} maxValue={30} delay={0.45} />
                <ScoreBar label={t('dashboard.score.dependencies')} value={scoreDetails.dependenciesScore} maxValue={20} delay={0.6} />
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Column: Tabs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="md:col-span-2 overflow-hidden"
          >
            <Tabs defaultValue="checklist" className="w-full">
              <div className="w-full overflow-x-auto no-scrollbar mb-6 border-b border-border">
                <TabsList className="w-max min-w-full justify-start h-auto p-0 bg-transparent inline-flex">
                  <TabsTrigger value="checklist" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 sm:px-6 py-3 data-[state=active]:shadow-none bg-transparent whitespace-nowrap">{t('dashboard.tabs.actions')}</TabsTrigger>
                  <TabsTrigger value="documents" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 sm:px-6 py-3 data-[state=active]:shadow-none bg-transparent flex items-center gap-2 whitespace-nowrap">
                    {t('dashboard.tabs.documents')} <Badge variant="secondary" className="ms-1 rounded-full">{mission.documents.length}</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="dependencies" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 sm:px-6 py-3 data-[state=active]:shadow-none bg-transparent whitespace-nowrap">{t('dashboard.tabs.dependencies')}</TabsTrigger>
                  <TabsTrigger value="fees" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 sm:px-6 py-3 data-[state=active]:shadow-none bg-transparent whitespace-nowrap">{t('dashboard.tabs.fees')}</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="checklist" className="mt-0 outline-none">
                <Card className="border-border shadow-sm bg-surface">
                  <CardContent className="p-0">
                    {mission.checklist.map((item, index) => {
                      const isChecked = completedChecklists.includes(item.id);
                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05, duration: 0.3 }}
                          className="flex items-start p-6 border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors"
                        >
                          <Checkbox 
                            id={item.id} 
                            checked={isChecked}
                            onCheckedChange={() => toggleChecklist(mission.id, item.id)}
                            className="mt-1 w-5 h-5 rounded-md"
                          />
                          <div className="ms-4 flex-1">
                            <label htmlFor={item.id} className={`text-base font-medium cursor-pointer transition-colors ${isChecked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                              {t(`missions.${mission.id}.checklist.${item.id}.title`, { defaultValue: item.title })}
                            </label>
                            <p className="text-sm text-muted-foreground mt-1">{t(`missions.${mission.id}.checklist.${item.id}.description`, { defaultValue: item.description })}</p>
                          </div>
                          {item.estimatedTimeMinutes ? (
                            <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md ms-4 whitespace-nowrap">
                              ~{item.estimatedTimeMinutes} {t('min', { defaultValue: 'min' })}
                            </div>
                          ) : null}
                        </motion.div>
                      );
                    })}
                    {mission.checklist.length === 0 && (
                      <div className="p-8 text-center">
                        <p className="text-muted-foreground">{t('dashboard.actions.noItems')}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="mt-0 outline-none">
                <div className="grid gap-4">
                  {mission.documents.map((doc, index) => {
                    const isChecked = completedDocuments.includes(doc.id);
                    return (
                      <motion.div
                        key={doc.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.07, duration: 0.3 }}
                      >
                        <Card
                          className={`border-border shadow-sm transition-all cursor-pointer ${isChecked ? 'bg-primary/5 border-primary/20' : 'bg-surface hover:border-primary/50'}`}
                          onClick={() => toggleDocument(mission.id, doc.id)}
                        >
                          <CardContent className="p-6 flex items-start">
                            <div className="me-4 mt-1 text-primary">
                              {isChecked ? <CheckCircle2 className="w-6 h-6" /> : <FileText className="w-6 h-6 text-muted-foreground" />}
                            </div>
                            <div className="flex-1">
                              <h3 className={`font-medium ${isChecked ? 'text-primary' : 'text-foreground'}`}>{t(`missions.${mission.id}.documents.${doc.id}.name`, { defaultValue: doc.name })}</h3>
                              <p className="text-sm text-muted-foreground mt-1">{t(`missions.${mission.id}.documents.${doc.id}.description`, { defaultValue: doc.description })}</p>
                              <Badge variant="outline" className="mt-3 text-xs">{doc.type}</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                  {mission.documents.length === 0 && (
                    <div className="p-8 text-center">
                      <p className="text-muted-foreground">{t('dashboard.documents.noItems')}</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="dependencies" className="mt-0 outline-none">
                <div className="grid gap-4">
                  {mission.dependencies.map((dep, index) => {
                    const isChecked = completedDependencies.includes(dep.missionId);
                    return (
                      <motion.div
                        key={dep.missionId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.07, duration: 0.3 }}
                      >
                        <Card className="border-border shadow-sm bg-surface">
                          <CardContent className="p-6 flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-foreground">{t(`missions.${mission.id}.dependencies.${index}.name`, { defaultValue: dep.name })}</h3>
                              <Badge variant={dep.status === 'Required' ? 'destructive' : 'secondary'} className="mt-2 text-xs">{dep.status}</Badge>
                            </div>
                            <Button 
                              variant={isChecked ? "outline" : "default"}
                              onClick={() => toggleDependency(mission.id, dep.missionId)}
                            >
                              {isChecked ? t('dashboard.dependencies.markIncomplete') : t('dashboard.dependencies.markResolved')}
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                  {mission.dependencies.length === 0 && (
                    <div className="p-8 text-center">
                      <p className="text-muted-foreground">{t('dashboard.dependencies.noItems')}</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="fees" className="mt-0 outline-none">
                <Card className="border-border shadow-sm bg-surface">
                  <CardContent className="p-0">
                    {mission.fees.map((fee, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.07, duration: 0.3 }}
                        className="flex justify-between items-center p-6 border-b border-border/50 last:border-0"
                      >
                        <span className="font-medium text-foreground">{t(`missions.${mission.id}.fees.${index}.name`, { defaultValue: fee.name })}</span>
                        <span className="font-semibold">{fee.amount} <span className="text-muted-foreground text-sm font-normal">{fee.currency}</span></span>
                      </motion.div>
                    ))}
                    {mission.fees.length > 0 && (
                      <div className="flex justify-between items-center p-6 bg-muted/30">
                        <span className="font-semibold text-foreground">{t('dashboard.fees.total')}</span>
                        <span className="font-bold text-lg text-primary">{totalFees} <span className="text-sm font-normal text-muted-foreground">SAR</span></span>
                      </div>
                    )}
                    {mission.fees.length === 0 && <p className="text-muted-foreground p-6">{t('dashboard.fees.noItems')}</p>}
                  </CardContent>
                </Card>
              </TabsContent>

            </Tabs>
          </motion.div>
        </div>
        
        {/* Actions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-8 flex justify-end"
        >
          <Button 
            variant="outline" 
            className="flex items-center gap-2 bg-surface hover:bg-muted"
            onClick={async () => {
              try {
                // Dynamically import to avoid blocking initial load
                const { generateMissionPdf } = await import('../utils/pdfGenerator');
                await generateMissionPdf(mission, t, i18n.language);
              } catch (err) {
                console.error('Failed to generate PDF', err);
                alert('Failed to generate PDF. Please try again.');
              }
            }}
          >
            <LucideIcons.Download className="w-4 h-4" />
            {t('dashboard.downloadGuide', { defaultValue: 'Download Mission Guide' })}
          </Button>
        </motion.div>
        
        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border/60 text-center">
          <p className="text-muted-foreground font-medium text-sm">Mission Saudi</p>
          <p className="text-muted-foreground/70 text-xs mt-1">Helping you navigate life in Saudi Arabia</p>
        </div>
      </div>
    </motion.div>
  );
};
