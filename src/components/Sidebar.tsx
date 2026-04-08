import React from 'react';
import { LayoutDashboard, List, Settings, Scale, Database } from 'lucide-react';
import { useAppContext } from '../store';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab } = useAppContext();

  const navItems = [
    { id: 'dashboard', label: '工作台', icon: LayoutDashboard },
    { id: 'list', label: '企业列表', icon: List },
    { id: 'mining', label: '财产信息挖掘', icon: Database },
    { id: 'presets', label: '筛选方案管理', icon: Settings },
  ] as const;

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen">
      <div className="p-4 flex items-center space-x-3 text-white">
        <Scale className="w-8 h-8 text-indigo-500" />
        <span className="text-xl font-bold tracking-tight">优质案件初筛</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 mt-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-2 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="p-6 text-xs text-slate-500">
        <p>案件初筛系统 v1.0</p>
      </div>
    </div>
  );
};
