import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Search, Clock, FileText, ListChecks, ArrowRight } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { mockMissions, missionCategories } from '../data/missions';
import { useTranslation } from 'react-i18next';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cardVariants: any = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' }
  }
};

export const MissionLibrary: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredMissions = useMemo(() => {
    return mockMissions.filter(m => {
      const title = t(`missions.${m.id}.title`, { defaultValue: m.title }).toLowerCase();
      const desc = t(`missions.${m.id}.shortDescription`, { defaultValue: m.shortDescription }).toLowerCase();
      const cat = t(`categories.${m.category}`, { defaultValue: m.category }).toLowerCase();
      
      const matchesSearch = !searchTerm ||
        title.includes(searchTerm.toLowerCase()) ||
        desc.includes(searchTerm.toLowerCase()) ||
        cat.includes(searchTerm.toLowerCase());
      const matchesCategory = !activeCategory || m.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory, t]);

  const hasFilters = searchTerm || activeCategory;

  const handleClearFilters = () => {
    setSearchTerm('');
    setActiveCategory(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-[calc(100vh-4rem)]"
    >
      <div className="container mx-auto px-4 py-12 max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">{t('library.title')}</h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            {t('library.subtitle')}
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-8 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder={t('assistant.placeholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="ps-10 h-11 bg-surface border-border rounded-xl shadow-sm"
              />
            </div>
            {hasFilters && (
              <Button variant="ghost" onClick={handleClearFilters} className="text-muted-foreground text-sm">
                Clear filters
              </Button>
            )}
          </div>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2">
            {missionCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-surface text-muted-foreground border-border hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {t(`categories.${cat}`, { defaultValue: cat })}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        <div className="mb-6">
          <span className="text-sm text-muted-foreground">
            {filteredMissions.length} {i18n.language === 'ar' ? 'مهام' : (filteredMissions.length !== 1 ? 'missions' : 'mission')}
            {activeCategory ? ` ${i18n.language === 'ar' ? 'في' : 'in'} ${t(`categories.${activeCategory}`, { defaultValue: activeCategory })}` : ''}
          </span>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={`${searchTerm}-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredMissions.map((mission) => {
            const iconKey = mission.iconName.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('') as keyof typeof LucideIcons;
            const Icon = (LucideIcons[iconKey] || LucideIcons.FileText) as React.ElementType;

            return (
              <motion.div key={mission.id} variants={cardVariants}>
                <Link to={`/missions/${mission.id}`}>
                  <Card className="h-full border-border bg-surface card-hover-glow group overflow-hidden">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="rounded-full text-xs font-normal">{t(`categories.${mission.category}`, { defaultValue: mission.category })}</Badge>
                          <Badge
                            variant={mission.difficulty === 'Easy' ? 'default' : mission.difficulty === 'Medium' ? 'secondary' : 'destructive'}
                            className="rounded-full shadow-none font-normal"
                          >
                            {t(`library.difficulty.${mission.difficulty.toLowerCase()}`, { defaultValue: mission.difficulty })}
                          </Badge>
                        </div>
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
        </motion.div>

        {/* Empty state */}
        {filteredMissions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search className="w-7 h-7 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No missions found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or clearing the filters.
            </p>
            <Button variant="outline" onClick={handleClearFilters} className="rounded-full">
              Clear all filters
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
