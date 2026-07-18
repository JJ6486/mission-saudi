export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Fee {
  name: string;
  amount: number;
  currency: string;
}

export interface RequiredDocument {
  id: string;
  name: string;
  description: string;
  type: 'Identity' | 'Financial' | 'Legal' | 'Other';
}

export interface Dependency {
  missionId: string;
  name: string;
  status: 'Required' | 'Recommended';
}

export interface ChecklistStep {
  id: string;
  title: string;
  description: string;
  estimatedTimeMinutes?: number;
}

export interface Mission {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  iconName: string; // To be mapped to a Lucide icon
  category: string;
  difficulty: Difficulty;
  estimatedDurationDays: number;
  fees: Fee[];
  documents: RequiredDocument[];
  dependencies: Dependency[];
  checklist: ChecklistStep[];
}

export interface AIRecommendationResponse {
  summary: string;
  primaryMission: string | null;
  recommendedMissions: string[];
  lifeEvent: string;
  category: string;
  confidence: number;
  missionAvailability: 'Available' | 'Unavailable';
  reasoning: string[];
  personalization: {
    priority: string;
    notes: string[];
  };
}
