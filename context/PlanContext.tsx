import React, { createContext, useContext, useEffect, useState } from 'react';
import { PlanData } from '../types';

interface PlanContextType {
  planData: PlanData;
  updatePlan: (categoryId: string, timeKey: string, text: string) => void;
}

const PlanContext = createContext<PlanContextType | undefined>(undefined);

export const PlanProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [planData, setPlanData] = useState<PlanData>({});

  // Load from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('eleven_pt_plan_2026');
    if (stored) {
      try {
        setPlanData(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse stored plan data", e);
      }
    }
  }, []);

  // Save to LocalStorage whenever data changes
  const updatePlan = (categoryId: string, timeKey: string, text: string) => {
    setPlanData((prev) => {
      const newData = {
        ...prev,
        [categoryId]: {
          ...(prev[categoryId] || {}),
          [timeKey]: text,
        },
      };
      localStorage.setItem('eleven_pt_plan_2026', JSON.stringify(newData));
      return newData;
    });
  };

  return (
    <PlanContext.Provider value={{ planData, updatePlan }}>
      {children}
    </PlanContext.Provider>
  );
};

export const usePlan = () => {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error('usePlan must be used within a PlanProvider');
  }
  return context;
};