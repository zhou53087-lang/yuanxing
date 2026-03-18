import React, { useState } from 'react';
import { UploadCloud, CheckCircle, Search, Filter, Loader2, FileSpreadsheet } from 'lucide-react';
import { useAppContext } from '../store';
import { motion } from 'motion/react';

export const Dashboard: React.FC = () => {
  const { companies, importCompanies, presets, setCurrentFilter, setActiveTab } = useAppContext();
  const [isImporting, setIsImporting] = useState(false);

  const handleImport = () => {
    setIsImporting(true);
    setTimeout(() => {
      importCompanies();
      setIsImporting(false);
    }, 1500);
  };

  const applyPreset = (preset: any) => {
    setCurrentFilter(preset.criteria);
    setActiveTab('list');
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">工作台</h1>
        <p className="text-slate-500 mt-2">导入企业名单，快速筛选优质案件线索。</p>
      </header>

      {/* Import Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center space-y-6"
      >
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center">
          <FileSpreadsheet className="w-10 h-10 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-800">导入企业名单</h2>
          <p className="text-slate-500 mt-1 max-w-md mx-auto">
            支持导入 Excel 或 CSV 格式的企业名单，系统将自动接入企查查接口获取企业详细信息。
          </p>
        </div>
        
        {companies.length === 0 ? (
          <button
            onClick={handleImport}
            disabled={isImporting}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-sm disabled:opacity-70"
          >
            {isImporting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>正在获取企业信息...</span>
              </>
            ) : (
              <>
                <UploadCloud className="w-5 h-5" />
                <span>导入并自动查询 (模拟100家)</span>
              </>
            )}
          </button>
        ) : (
          <div className="flex items-center space-x-3 text-emerald-600 bg-emerald-50 px-6 py-3 rounded-xl">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">已成功导入并查询 {companies.length} 家企业信息</span>
            <button 
              onClick={() => setActiveTab('list')}
              className="ml-4 text-indigo-600 hover:underline font-medium"
            >
              去查看
            </button>
          </div>
        )}
      </motion.section>

      {/* Quick Presets Section */}
      {companies.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-800 flex items-center">
              <Filter className="w-5 h-5 mr-2 text-indigo-500" />
              快速筛选模式
            </h2>
            <button 
              onClick={() => setActiveTab('presets')}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              管理模式
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {presets.slice(0, 3).map((preset, index) => (
              <motion.div
                key={preset.id}
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all cursor-pointer group"
                onClick={() => applyPreset(preset)}
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {preset.name}
                  </h3>
                  <div className="bg-indigo-50 text-indigo-600 p-2 rounded-lg">
                    <Search className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                  {preset.description}
                </p>
                <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-xs font-medium text-slate-400">一键应用筛选</span>
                  <span className="text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
                    &rarr;
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
};
