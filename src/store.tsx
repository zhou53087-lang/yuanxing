import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Company, FilterPreset, FilterCriteria, CompanyPropertyMining } from './types';
import { mockCompanies, defaultPresets, mockMiningResults } from './mockData';

interface AppState {
  companies: Company[];
  presets: FilterPreset[];
  currentFilter: FilterCriteria;
  miningResults: CompanyPropertyMining[];
  activeTab: 'dashboard' | 'list' | 'presets' | 'mining';
  latestBatchId: string | null;
  setCompanies: (companies: Company[]) => void;
  setPresets: (presets: FilterPreset[]) => void;
  setCurrentFilter: (filter: FilterCriteria) => void;
  setMiningResults: (results: CompanyPropertyMining[]) => void;
  setActiveTab: (tab: 'dashboard' | 'list' | 'presets' | 'mining') => void;
  importCompanies: () => void;
  startMining: (companyId: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [presets, setPresets] = useState<FilterPreset[]>(defaultPresets);
  const [currentFilter, setCurrentFilter] = useState<FilterCriteria>({});
  const [miningResults, setMiningResults] = useState<CompanyPropertyMining[]>(mockMiningResults);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'list' | 'presets' | 'mining'>('dashboard');
  const [latestBatchId, setLatestBatchId] = useState<string | null>(null);

  const importCompanies = () => {
    // Mocking API call to Qichacha
    setTimeout(() => {
      const newBatchId = `batch-${Date.now()}`;
      const importedCompanies = mockCompanies.map(c => ({ ...c, batchId: newBatchId }));
      setCompanies(prev => [...prev, ...importedCompanies]);
      setLatestBatchId(newBatchId);
    }, 1500);
  };

  const startMining = (companyId: string) => {
    // Mock mining process
    console.log(`Starting mining for company: ${companyId}`);
  };

  return (
    <AppContext.Provider
      value={{
        companies,
        presets,
        currentFilter,
        miningResults,
        activeTab,
        latestBatchId,
        setCompanies,
        setPresets,
        setCurrentFilter,
        setMiningResults,
        setActiveTab,
        importCompanies,
        startMining,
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
