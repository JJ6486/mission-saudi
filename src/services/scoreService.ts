import type { Mission } from '../types';

export interface ScoreDetails {
  total: number; // 0 - 100
  checklistScore: number;
  documentsScore: number;
  dependenciesScore: number;
}

export const scoreService = {
  /**
   * Calculates the mission readiness score based on weighted categories.
   */
  calculateMissionScore(
    mission: Mission, 
    completedChecklists: string[], 
    completedDocuments: string[], 
    completedDependencies: string[]
  ): ScoreDetails {
    
    // Weights configuration
    const weights = {
      checklist: 50,
      documents: 30,
      dependencies: 20
    };

    // 1. Checklist score
    const checklistScore = mission.checklist.length > 0
      ? (mission.checklist.filter(c => completedChecklists.includes(c.id)).length / mission.checklist.length) * weights.checklist
      : weights.checklist; // If no checklist, give full points for this category

    // 2. Documents score
    const documentsScore = mission.documents.length > 0
      ? (mission.documents.filter(d => completedDocuments.includes(d.id)).length / mission.documents.length) * weights.documents
      : weights.documents;

    // 3. Dependencies score
    const dependenciesScore = mission.dependencies.length > 0
      ? (mission.dependencies.filter(d => completedDependencies.includes(d.missionId)).length / mission.dependencies.length) * weights.dependencies
      : weights.dependencies;

    const total = Math.round(checklistScore + documentsScore + dependenciesScore);

    return {
      total,
      checklistScore: Math.round(checklistScore),
      documentsScore: Math.round(documentsScore),
      dependenciesScore: Math.round(dependenciesScore)
    };
  }
};
