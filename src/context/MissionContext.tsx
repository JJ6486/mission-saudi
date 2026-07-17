import React, { createContext, useContext, useState, type ReactNode, useCallback } from 'react';

interface MissionState {
  completedChecklists: Record<string, string[]>; // missionId -> checklist item IDs
  completedDocuments: Record<string, string[]>; // missionId -> document IDs
  completedDependencies: Record<string, string[]>; // missionId -> dependency mission IDs
}

interface MissionContextType {
  state: MissionState;
  toggleChecklist: (missionId: string, itemId: string) => void;
  toggleDocument: (missionId: string, docId: string) => void;
  toggleDependency: (missionId: string, depId: string) => void;
  
  // AI Assistant state
  isAssistantOpen: boolean;
  openAssistant: () => void;
  closeAssistant: () => void;
}

const MissionContext = createContext<MissionContextType | undefined>(undefined);

export const MissionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<MissionState>({
    completedChecklists: {},
    completedDocuments: {},
    completedDependencies: {},
  });

  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const toggleChecklist = useCallback((missionId: string, itemId: string) => {
    setState((prev) => {
      const current = prev.completedChecklists[missionId] || [];
      const updated = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];
      return {
        ...prev,
        completedChecklists: { ...prev.completedChecklists, [missionId]: updated },
      };
    });
  }, []);

  const toggleDocument = useCallback((missionId: string, docId: string) => {
    setState((prev) => {
      const current = prev.completedDocuments[missionId] || [];
      const updated = current.includes(docId)
        ? current.filter((id) => id !== docId)
        : [...current, docId];
      return {
        ...prev,
        completedDocuments: { ...prev.completedDocuments, [missionId]: updated },
      };
    });
  }, []);

  const toggleDependency = useCallback((missionId: string, depId: string) => {
    setState((prev) => {
      const current = prev.completedDependencies[missionId] || [];
      const updated = current.includes(depId)
        ? current.filter((id) => id !== depId)
        : [...current, depId];
      return {
        ...prev,
        completedDependencies: { ...prev.completedDependencies, [missionId]: updated },
      };
    });
  }, []);

  const openAssistant = useCallback(() => setIsAssistantOpen(true), []);
  const closeAssistant = useCallback(() => setIsAssistantOpen(false), []);

  return (
    <MissionContext.Provider
      value={{
        state,
        toggleChecklist,
        toggleDocument,
        toggleDependency,
        isAssistantOpen,
        openAssistant,
        closeAssistant,
      }}
    >
      {children}
    </MissionContext.Provider>
  );
};

export const useMissionContext = () => {
  const context = useContext(MissionContext);
  if (!context) {
    throw new Error('useMissionContext must be used within a MissionProvider');
  }
  return context;
};
