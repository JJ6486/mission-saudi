import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { missionGeneratorService } from '../services/missionGeneratorService';
import { mockMissions } from '../data/missions';
import type { Mission } from '../types';

export const Marketplace: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [missions, setMissions] = useState<Mission[]>(mockMissions);
  const [searchTerm, setSearchTerm] = useState('');

  const handleGenerate = async () => {
    if (!inputText.trim()) return;
    setIsGenerating(true);
    try {
      const generated = await missionGeneratorService.generateMissionsFromText(inputText);
      setMissions(generated);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setMissions(mockMissions);
    setInputText('');
    setSearchTerm('');
  };

  const filteredMissions = missions.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Mission Generator Section */}
      <motion.section 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center max-w-2xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-4 text-foreground">What's your goal?</h2>
        <p className="text-muted-foreground mb-8 text-lg">Describe your life event and we'll generate the right missions for you.</p>
        
        <div className="flex gap-2">
          <Input 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g., I just got hired by a new company..."
            className="h-14 text-lg rounded-2xl shadow-sm border-border focus-visible:ring-primary bg-surface"
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating || !inputText.trim()}
            className="h-14 px-8 rounded-2xl shadow-md text-lg transition-shadow hover:shadow-lg"
          >
            {isGenerating ? 'Analyzing...' : 'Generate Mission'}
          </Button>
        </div>
      </motion.section>

      {/* Separator */}
      <div className="flex items-center gap-4 my-12">
        <div className="h-px bg-border flex-1"></div>
        <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Available Missions</span>
        <div className="h-px bg-border flex-1"></div>
      </div>

      {/* Filters */}
      <div className="flex justify-between items-center mb-8">
        <Input 
          placeholder="Search missions..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-xs bg-surface border-border rounded-xl shadow-sm"
        />
        {missions.length !== mockMissions.length && (
          <Button variant="ghost" onClick={handleReset} className="text-muted-foreground">
            Clear Filters
          </Button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMissions.map((mission, index) => {
          const iconKey = mission.iconName.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('') as keyof typeof LucideIcons;
          const Icon = (LucideIcons[iconKey] || LucideIcons.FileText) as React.ElementType;

          return (
            <motion.div 
              key={mission.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link to={`/missions/${mission.id}`}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-border bg-surface group overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <Badge variant={mission.difficulty === 'Easy' ? 'default' : mission.difficulty === 'Medium' ? 'secondary' : 'destructive'}
                             className="rounded-full shadow-none font-normal"
                      >
                        {mission.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{mission.title}</CardTitle>
                    <CardDescription className="text-sm mt-2">{mission.shortDescription}</CardDescription>
                  </CardHeader>
                  <CardFooter className="pt-4 border-t border-border/50 text-sm text-muted-foreground flex justify-between items-center">
                    <span className="flex items-center gap-1"><LucideIcons.Clock className="w-4 h-4"/> {mission.estimatedDurationDays} Days</span>
                    <Badge variant="outline" className="rounded-full">{mission.category}</Badge>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
      
      {filteredMissions.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          No missions found. Try a different search.
        </div>
      )}
    </div>
  );
};
