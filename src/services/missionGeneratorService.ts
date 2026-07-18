import type { Mission } from '../types';
import { mockMissions } from '../data/missions';

export const missionGeneratorService = {
  /**
   * Rule-based mapping from user input to missions.
   * Can be replaced by Gemini structured output later.
   */
  async generateMissionsFromText(inputText: string): Promise<Mission[]> {
    // Simulate network delay for realistic UX
    await new Promise(resolve => setTimeout(resolve, 1500));

    const text = inputText.toLowerCase();
    const recommendedMissions: Mission[] = [];

    if (text.includes("job") || text.includes("work") || text.includes("hired")) {
      const mission = mockMissions.find(m => m.id === 'start-new-job');
      if (mission) recommendedMissions.push(mission);
    }
    
    if (text.includes("family") || text.includes("wife") || text.includes("kids") || text.includes("married")) {
      const mission = mockMissions.find(m => m.id === 'bring-family');
      if (mission) recommendedMissions.push(mission);
    }
    
    if (text.includes("car") || text.includes("vehicle") || text.includes("drive")) {
      const mission = mockMissions.find(m => m.id === 'buy-vehicle');
      if (mission) recommendedMissions.push(mission);
    }
    
    if (text.includes("estate") || text.includes("property") || text.includes("buy") || text.includes("invest") || text.includes("investment")) {
      const mission = mockMissions.find(m => m.id === 'buy-investment-property');
      if (mission) recommendedMissions.push(mission);
    }
    
    if (text.includes("expire") || text.includes("iqama") || text.includes("renew")) {
      const mission = mockMissions.find(m => m.id === 'renew-iqama');
      if (mission) recommendedMissions.push(mission);
    }

    if (text.includes("business") || text.includes("company") || text.includes("startup") || text.includes("register")) {
      const mission = mockMissions.find(m => m.id === 'start-business');
      if (mission) recommendedMissions.push(mission);
    }

    if (text.includes("school") || text.includes("education") || text.includes("enroll") || text.includes("child")) {
      const mission = mockMissions.find(m => m.id === 'enroll-school');
      if (mission) recommendedMissions.push(mission);
    }

    if (text.includes("travel") || text.includes("visa") || text.includes("trip") || text.includes("fly") || text.includes("exit")) {
      const mission = mockMissions.find(m => m.id === 'exit-reentry-visa');
      if (mission) recommendedMissions.push(mission);
    }

    if (text.includes("passport") || text.includes("lost") || text.includes("stolen") || text.includes("emergency")) {
      const mission = mockMissions.find(m => m.id === 'report-lost-passport');
      if (mission) recommendedMissions.push(mission);
    }

    // Fallback: If no keywords matched, return a couple of common ones
    if (recommendedMissions.length === 0) {
      return [mockMissions[0], mockMissions[1]];
    }

    // Deduplicate if needed
    const uniqueMissions = Array.from(new Set(recommendedMissions.map(m => m.id)))
      .map(id => recommendedMissions.find(m => m.id === id)!);

    return uniqueMissions;
  }
};
