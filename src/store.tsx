import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Company, FilterPreset, FilterCriteria } from './types';
import { mockCompanies, defaultPresets } from './mockData';

interface AppState {
  companies: Company[];
  presets: FilterPreset[];
  currentFilter: FilterCriteria;
  activeTab: 'dashboard' | 'list' | 'presets';
  setCompanies: (companies: Company[]) => void;
  setPresets: (presets: FilterPreset[]) => void;
  setCurrentFilter: (filter: FilterCriteria) => void;
  setActiveTab: (tab: 'dashboard' | 'list' | 'presets') => void;
  importCompanies: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [presets, setPresets] = useState<FilterPreset[]>(defaultPresets);
  const [currentFilter, setCurrentFilter] = useState<FilterCriteria>({});
  const [activeTab, setActiveTab] = useState<'dashboard' | 'list' | 'presets'>('dashboard');

  const importCompanies = () => {
    // Mocking API call to Qichacha
    setTimeout(() => {
      setCompanies(mockCompanies);
    }, 1500);
  };

  return (
    <AppContext.Provider
      value={{
        companies,
        presets,
        currentFilter,
        activeTab,
        setCompanies,
        setPresets,
        setCurrentFilter,
        setActiveTab,
        importCompanies,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
