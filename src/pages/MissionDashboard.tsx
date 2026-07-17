import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockMissions } from '../data/missions';
import { useMissionContext } from '../context/MissionContext';
import { scoreService } from '../services/scoreService';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, Clock, Banknote, ShieldAlert, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';

const EMPTY_ARRAY: string[] = [];

const CircularProgressIndicator: React.FC<{ value: number }> = ({ value }) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg className="transform -rotate-90 w-24 h-24">
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-muted"
        />
        <motion.circle
          cx="48"
          cy="48"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-primary"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-foreground">{value}</span>
      </div>
    </div>
  );
};

export const MissionDashboard: React.FC = () => {
  const { id } = useParams<{ id: string }>();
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
    return <div className="p-8 text-center">Mission not found.</div>;
  }

  const totalFees = mission.fees.reduce((sum, fee) => sum + fee.amount, 0);

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link to="/missions" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Missions
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column: Details & Score */}
        <div className="md:col-span-1 space-y-6">
          <Card className="bg-surface border-border shadow-md">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Readiness Score</h2>
              <CircularProgressIndicator value={scoreDetails.total} />
              <p className="text-xs text-muted-foreground mt-4 px-4">
                Complete checklist items, gather documents, and resolve dependencies to reach 100%.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-surface border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2"><Clock className="w-4 h-4"/> Duration</span>
                <span className="font-medium">{mission.estimatedDurationDays} Days</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2"><Banknote className="w-4 h-4"/> Est. Fees</span>
                <span className="font-medium">{totalFees} SAR</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2"><ShieldAlert className="w-4 h-4"/> Difficulty</span>
                <Badge variant={mission.difficulty === 'Easy' ? 'default' : 'secondary'}>{mission.difficulty}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Main Content Area */}
        <div className="md:col-span-2">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">{mission.title}</h1>
            <p className="text-lg text-muted-foreground">{mission.detailedDescription}</p>
          </div>

          <Tabs defaultValue="checklist" className="w-full">
            <TabsList className="w-full justify-start border-b border-border rounded-none h-auto p-0 bg-transparent mb-6">
              <TabsTrigger value="checklist" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none bg-transparent">Checklist</TabsTrigger>
              <TabsTrigger value="documents" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none bg-transparent flex items-center gap-2">
                Documents <Badge variant="secondary" className="ml-1 rounded-full">{mission.documents.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="dependencies" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none bg-transparent">Dependencies</TabsTrigger>
              <TabsTrigger value="fees" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-6 py-3 data-[state=active]:shadow-none bg-transparent">Fees</TabsTrigger>
            </TabsList>

            <TabsContent value="checklist" className="mt-0 outline-none">
              <Card className="border-border shadow-sm bg-surface">
                <CardContent className="p-0">
                  {mission.checklist.map((item) => {
                    const isChecked = completedChecklists.includes(item.id);
                    return (
                      <div key={item.id} className="flex items-start p-6 border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                        <Checkbox 
                          id={item.id} 
                          checked={isChecked}
                          onCheckedChange={() => toggleChecklist(mission.id, item.id)}
                          className="mt-1 w-5 h-5 rounded-md"
                        />
                        <div className="ml-4 flex-1">
                          <label htmlFor={item.id} className={`text-base font-medium cursor-pointer transition-colors ${isChecked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                            {item.title}
                          </label>
                          <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                        </div>
                        {item.estimatedTimeMinutes && (
                          <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md ml-4 whitespace-nowrap">
                            ~{item.estimatedTimeMinutes} min
                          </div>
                        )}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="mt-0 outline-none">
              <div className="grid gap-4">
                {mission.documents.map(doc => {
                  const isChecked = completedDocuments.includes(doc.id);
                  return (
                    <Card key={doc.id} className={`border-border shadow-sm transition-colors cursor-pointer ${isChecked ? 'bg-primary/5 border-primary/20' : 'bg-surface hover:border-primary/50'}`} onClick={() => toggleDocument(mission.id, doc.id)}>
                      <CardContent className="p-6 flex items-start">
                         <div className="mr-4 mt-1 text-primary">
                           {isChecked ? <CheckCircle2 className="w-6 h-6" /> : <FileText className="w-6 h-6 text-muted-foreground" />}
                         </div>
                         <div className="flex-1">
                           <h3 className={`font-medium ${isChecked ? 'text-primary' : 'text-foreground'}`}>{doc.name}</h3>
                           <p className="text-sm text-muted-foreground mt-1">{doc.description}</p>
                           <Badge variant="outline" className="mt-3 text-xs">{doc.type}</Badge>
                         </div>
                      </CardContent>
                    </Card>
                  )
                })}
                {mission.documents.length === 0 && <p className="text-muted-foreground p-4">No documents required for this mission.</p>}
              </div>
            </TabsContent>

            <TabsContent value="dependencies" className="mt-0 outline-none">
               <div className="grid gap-4">
                {mission.dependencies.map(dep => {
                  const isChecked = completedDependencies.includes(dep.missionId);
                  return (
                    <Card key={dep.missionId} className="border-border shadow-sm bg-surface">
                      <CardContent className="p-6 flex items-center justify-between">
                         <div>
                           <h3 className="font-medium text-foreground">{dep.name}</h3>
                           <Badge variant={dep.status === 'Required' ? 'destructive' : 'secondary'} className="mt-2 text-xs">{dep.status}</Badge>
                         </div>
                         <Button 
                           variant={isChecked ? "outline" : "default"}
                           onClick={() => toggleDependency(mission.id, dep.missionId)}
                         >
                           {isChecked ? 'Mark Incomplete' : 'Mark Resolved'}
                         </Button>
                      </CardContent>
                    </Card>
                  )
                })}
                {mission.dependencies.length === 0 && <p className="text-muted-foreground p-4">No prerequisite missions.</p>}
              </div>
            </TabsContent>

            <TabsContent value="fees" className="mt-0 outline-none">
               <Card className="border-border shadow-sm bg-surface">
                  <CardContent className="p-0">
                    {mission.fees.map((fee, index) => (
                      <div key={index} className="flex justify-between items-center p-6 border-b border-border/50 last:border-0">
                        <span className="font-medium text-foreground">{fee.name}</span>
                        <span className="font-semibold">{fee.amount} <span className="text-muted-foreground text-sm font-normal">{fee.currency}</span></span>
                      </div>
                    ))}
                    {mission.fees.length === 0 && <p className="text-muted-foreground p-6">No fees applicable.</p>}
                  </CardContent>
               </Card>
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </div>
  );
};
