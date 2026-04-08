/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useAppContext } from './store';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { CompanyList } from './components/CompanyList';
import { PresetManager } from './components/PresetManager';
import { PropertyMining } from './components/PropertyMining';

const AppContent: React.FC = () => {
  const { activeTab } = useAppContext();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'list' && <CompanyList />}
        {activeTab === 'mining' && <PropertyMining />}
        {activeTab === 'presets' && <PresetManager />}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

