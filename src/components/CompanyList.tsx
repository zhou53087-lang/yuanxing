import React, { useState, useMemo } from 'react';
import { Filter, Search, X, ChevronRight, FileText, Save } from 'lucide-react';
import { useAppContext } from '../store';
import { Company, FilterCriteria } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { CompanyDetailModal } from './CompanyDetailModal';

export const CompanyList: React.FC = () => {
  const { companies, currentFilter, setCurrentFilter, presets, setPresets, latestBatchId } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isSavingPreset, setIsSavingPreset] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');

  const confirmSavePreset = () => {
    if (!newPresetName.trim()) return;
    const newPreset = {
      id: `preset-${Date.now()}`,
      name: newPresetName,
      description: '从企业列表保存的自定义筛选方案',
      criteria: { ...currentFilter }
    };
    setPresets([...presets, newPreset]);
    setIsSavingPreset(false);
    setNewPresetName('');
  };

  const handleExportList = () => {
    if (filteredCompanies.length === 0) return;
    const header = '企业名称,统一社会信用代码,成立日期,经营状态,注册资本(万元),参保人数\n';
    const rows = filteredCompanies.map(c => 
      `"${c.name}","${c.id}","${c.establishedDate}","${c.operatingStatus}",${c.registeredCapital},${c.employeeCount}`
    ).join('\n');
    const content = header + rows;
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `企业名单_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Apply filters
  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      // Search term
      if (searchTerm && !company.name.includes(searchTerm)) return false;

      // Latest batch filter
      if (currentFilter.onlyLatestBatch && latestBatchId && company.batchId !== latestBatchId) return false;

      // Basic
      if (currentFilter.minCapital && company.registeredCapital < currentFilter.minCapital) return false;
      if (currentFilter.maxCapital && company.registeredCapital > currentFilter.maxCapital) return false;
      if (currentFilter.minEstablishedYears) {
        const estYear = new Date(company.establishedDate).getFullYear();
        const currentYear = new Date().getFullYear();
        if (currentYear - estYear < currentFilter.minEstablishedYears) return false;
      }
      if (currentFilter.operatingStatus && currentFilter.operatingStatus.length > 0) {
        if (!currentFilter.operatingStatus.includes(company.operatingStatus)) return false;
      }

      // Checkboxes mapping
      const booleanFilters: (keyof FilterCriteria)[] = [
        'isOnePerson', 'isPaidIn', 'isMonetaryContribution', 'isAnnualReportNormal',
        'hasAssets', 'hasImmovableProperty', 'hasMovableProperty', 'hasBranch',
        'hasOutwardInvestment', 'hasOnlineSales', 'hasIP', 'hasBidding', 'hasSpecialLicense',
        'hasLargeLitigation', 'hasPlaintiffLitigation', 'hasTaxArrears', 'hasCapitalReduction',
        'hasEquityPledge', 'hasMovableMortgage', 'hasImmovableMortgage'
      ];

      for (const key of booleanFilters) {
        if (currentFilter[key] !== undefined && company[key as keyof Company] !== currentFilter[key]) {
          return false;
        }
      }

      if (currentFilter.minEmployeeCount && company.employeeCount < currentFilter.minEmployeeCount) return false;

      return true;
    });
  }, [companies, currentFilter, searchTerm, latestBatchId]);

  const clearFilters = () => {
    setCurrentFilter({});
    setSearchTerm('');
  };

  const handleFilterChange = (key: keyof FilterCriteria, value: any) => {
    setCurrentFilter({ ...currentFilter, [key]: value });
  };

  const FilterToggle = ({ label, field, options = ['不限', '有', '无'] }: { label: string, field: keyof FilterCriteria, options?: [string, string, string] }) => {
    const value = currentFilter[field];
    return (
      <div className="flex items-center justify-between py-1 group">
        <span className="text-sm text-slate-700 group-hover:text-indigo-600 transition-colors">{label}</span>
        <div className="flex bg-slate-100/80 p-0.5 rounded-lg border border-slate-200/60 shadow-inner">
          <button
            onClick={() => handleFilterChange(field, undefined)}
            className={`px-2.5 py-1 text-xs rounded-md transition-all duration-200 ${value === undefined ? 'bg-white shadow-sm text-slate-800 font-medium' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
          >
            {options[0]}
          </button>
          <button
            onClick={() => handleFilterChange(field, true)}
            className={`px-2.5 py-1 text-xs rounded-md transition-all duration-200 ${value === true ? 'bg-indigo-500 shadow-sm text-white font-medium' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
          >
            {options[1]}
          </button>
          <button
            onClick={() => handleFilterChange(field, false)}
            className={`px-2.5 py-1 text-xs rounded-md transition-all duration-200 ${value === false ? 'bg-rose-500 shadow-sm text-white font-medium' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
          >
            {options[2]}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header & Search */}
      <div className="bg-white border-b border-slate-200 p-4 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">企业列表与初筛</h1>
            <p className="text-sm text-slate-500 mt-1">
              共 {companies.length} 家企业，当前筛选出 <span className="text-indigo-600 font-bold">{filteredCompanies.length}</span> 家优质线索
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={currentFilter.onlyLatestBatch || false}
                onChange={(e) => handleFilterChange('onlyLatestBatch', e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
              />
              <span className="text-sm font-medium text-slate-700">仅在最新导入名单中筛选</span>
            </label>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="搜索企业名称..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-64 shadow-sm"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl border transition-colors ${
                showFilters || Object.keys(currentFilter).length > 0
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              <span className="font-medium">高级筛选</span>
              {Object.keys(currentFilter).length > 0 && (
                <span className="bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {Object.keys(currentFilter).length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-slate-100 pb-2">
                {/* Presets Quick Select */}
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-sm font-medium text-slate-700">快速应用方案：</span>
                  {presets.map(p => (
                    <button
                      key={p.id}
                      onClick={() => setCurrentFilter(p.criteria)}
                      className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 rounded-full text-slate-600 transition-colors border border-slate-200"
                    >
                      {p.name}
                    </button>
                  ))}
                  <button onClick={clearFilters} className="text-xs text-red-500 hover:underline ml-auto flex items-center">
                    <X className="w-3 h-3 mr-1" /> 清空筛选
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Column 1: Basic & Status */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">基础与状态</h3>
                    <div className="space-y-3">
                      <select
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500"
                        value={currentFilter.minCapital || ''}
                        onChange={(e) => handleFilterChange('minCapital', e.target.value ? Number(e.target.value) : undefined)}
                      >
                        <option value="">注册资本 (不限)</option>
                        <option value="100">100万以上</option>
                        <option value="500">500万以上</option>
                        <option value="1000">1000万以上</option>
                        <option value="5000">5000万以上</option>
                      </select>
                      <select
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500"
                        value={currentFilter.operatingStatus?.[0] || ''}
                        onChange={(e) => handleFilterChange('operatingStatus', e.target.value ? [e.target.value] : undefined)}
                      >
                        <option value="">经营状态 (不限)</option>
                        <option value="在营">在营</option>
                        <option value="吊销">吊销</option>
                        <option value="注销">注销</option>
                      </select>
                      <select
                        className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500"
                        value={currentFilter.minEstablishedYears || ''}
                        onChange={(e) => handleFilterChange('minEstablishedYears', e.target.value ? Number(e.target.value) : undefined)}
                      >
                        <option value="">成立年限 (不限)</option>
                        <option value="1">1年以上</option>
                        <option value="3">3年以上</option>
                        <option value="5">5年以上</option>
                        <option value="10">10年以上</option>
                      </select>
                      <div className="pt-2 space-y-2">
                        <FilterToggle label="年报正常" field="isAnnualReportNormal" options={['不限', '是', '否']} />
                        <FilterToggle label="一人公司" field="isOnePerson" options={['不限', '是', '否']} />
                        <FilterToggle label="注册资本实缴" field="isPaidIn" options={['不限', '是', '否']} />
                        <FilterToggle label="货币出资" field="isMonetaryContribution" options={['不限', '是', '否']} />
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Assets & Operations */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">资产与经营</h3>
                    <div className="grid grid-cols-1 gap-2">
                      <FilterToggle label="资产" field="hasAssets" />
                      <FilterToggle label="不动产" field="hasImmovableProperty" />
                      <FilterToggle label="动产" field="hasMovableProperty" />
                      <FilterToggle label="分支机构" field="hasBranch" />
                      <FilterToggle label="对外投资" field="hasOutwardInvestment" />
                      <FilterToggle label="网络销售" field="hasOnlineSales" />
                      <FilterToggle label="知识产权" field="hasIP" />
                      <FilterToggle label="近两年中标" field="hasBidding" />
                      <FilterToggle label="特殊资质/许可/环评/排污等" field="hasSpecialLicense" />
                    </div>
                  </div>

                  {/* Column 3: Risk & Litigation */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">风险与诉讼</h3>
                    <div className="space-y-2">
                      <FilterToggle label="单笔大额被告诉讼" field="hasLargeLitigation" />
                      <FilterToggle label="原告起诉(应收)" field="hasPlaintiffLitigation" />
                      <FilterToggle label="欠税" field="hasTaxArrears" options={['不限', '是', '否']} />
                      <FilterToggle label="减资(负债减资)" field="hasCapitalReduction" options={['不限', '是', '否']} />
                    </div>
                  </div>

                  {/* Column 4: Pledge & Mortgage */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">抵质押情况</h3>
                    <div className="space-y-2">
                      <FilterToggle label="股权质押" field="hasEquityPledge" />
                      <FilterToggle label="动产抵押" field="hasMovableMortgage" />
                      <FilterToggle label="不动产抵押" field="hasImmovableMortgage" />
                    </div>
                  </div>

                </div>

                {/* Save Preset Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end items-center space-x-4">
                  <button
                    onClick={handleExportList}
                    disabled={filteredCompanies.length === 0}
                    className="flex items-center space-x-1 text-sm text-emerald-600 hover:text-emerald-700 font-medium px-4 py-2 hover:bg-emerald-50 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FileText className="w-4 h-4" />
                    <span>导出企业名单</span>
                  </button>
                  
                  {isSavingPreset ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="输入方案名称"
                        value={newPresetName}
                        onChange={e => setNewPresetName(e.target.value)}
                        className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                        autoFocus
                      />
                      <button onClick={confirmSavePreset} className="px-3 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">保存</button>
                      <button onClick={() => { setIsSavingPreset(false); setNewPresetName(''); }} className="px-3 py-1.5 text-slate-500 hover:bg-slate-100 text-sm rounded-lg transition-colors">取消</button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsSavingPreset(true)}
                      className="flex items-center space-x-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium px-4 py-2 hover:bg-indigo-50 rounded-xl transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      <span>保存为新筛选方案</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Table Area */}
      <div className="flex-1 overflow-auto p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="p-3 font-semibold">企业名称</th>
                <th className="p-3 font-semibold">注册资本</th>
                <th className="p-3 font-semibold">成立日期</th>
                <th className="p-3 font-semibold">状态</th>
                <th className="p-3 font-semibold">关键标签</th>
                <th className="p-3 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCompanies.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-slate-500">
                    <FileText className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                    <p>没有找到符合条件的企业</p>
                    <button onClick={clearFilters} className="text-indigo-600 hover:underline mt-2">清空筛选条件</button>
                  </td>
                </tr>
              ) : (
                filteredCompanies.map((company) => (
                  <tr 
                    key={company.id} 
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                    onClick={() => setSelectedCompany(company)}
                  >
                    <td className="p-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                          {company.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900 group-hover:text-indigo-700 transition-colors">
                            {company.name}
                          </div>
                          <div className="text-xs text-slate-500">{company.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-sm text-slate-700 font-mono">
                      {company.registeredCapital} 万
                    </td>
                    <td className="p-3 text-sm text-slate-700">
                      {company.establishedDate}
                    </td>
                    <td className="p-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        company.operatingStatus === '在营' ? 'bg-emerald-100 text-emerald-800' :
                        company.operatingStatus === '吊销' ? 'bg-red-100 text-red-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {company.operatingStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-1">
                        {company.isOnePerson && <span className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] rounded border border-blue-100">一人公司</span>}
                        {company.hasAssets && <span className="px-2 py-1 bg-purple-50 text-purple-700 text-[10px] rounded border border-purple-100">资产</span>}
                        {company.hasLargeLitigation && <span className="px-2 py-1 bg-orange-50 text-orange-700 text-[10px] rounded border border-orange-100">单笔大额被告诉讼</span>}
                        {company.hasTaxArrears && <span className="px-2 py-1 bg-red-50 text-red-700 text-[10px] rounded border border-red-100">欠税</span>}
                      </div>
                    </td>
                    <td className="p-3 text-right">
                      <button className="text-slate-400 group-hover:text-indigo-600 transition-colors p-2 hover:bg-indigo-50 rounded-full">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCompany && (
          <CompanyDetailModal 
            company={selectedCompany} 
            onClose={() => setSelectedCompany(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};
