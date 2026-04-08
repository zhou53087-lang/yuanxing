import React, { useState } from 'react';
import { useAppContext } from '../store';
import { FilterPreset, FilterCriteria } from '../types';
import { Plus, Trash2, Edit2, Save, X, Settings2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PresetManager: React.FC = () => {
  const { presets, setPresets } = useAppContext();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<FilterPreset>>({});

  const handleEdit = (preset: FilterPreset) => {
    setEditingId(preset.id);
    setEditForm(preset);
  };

  const handleSave = () => {
    if (editingId === 'new') {
      setPresets([...presets, { ...editForm, id: `preset-${Date.now()}` } as FilterPreset]);
    } else {
      setPresets(presets.map(p => p.id === editingId ? { ...p, ...editForm } as FilterPreset : p));
    }
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id: string) => {
    setPresets(presets.filter(p => p.id !== id));
  };

  const handleCreateNew = () => {
    setEditingId('new');
    setEditForm({
      name: '新建筛选方案',
      description: '',
      criteria: {}
    });
  };

  const updateCriteria = (key: keyof FilterCriteria, value: any) => {
    setEditForm({
      ...editForm,
      criteria: {
        ...editForm.criteria,
        [key]: value
      }
    });
  };

  const FilterToggle = ({ label, field, options = ['不限', '有', '无'] }: { label: string, field: keyof FilterCriteria, options?: [string, string, string] }) => {
    const value = editForm.criteria?.[field];
    return (
      <div className="flex items-center justify-between py-1 group">
        <span className="text-sm text-slate-700 group-hover:text-indigo-600 transition-colors">{label}</span>
        <div className="flex bg-slate-100/80 p-0.5 rounded-lg border border-slate-200/60 shadow-inner">
          <button
            onClick={() => updateCriteria(field, undefined)}
            className={`px-2.5 py-1 text-xs rounded-md transition-all duration-200 ${value === undefined ? 'bg-white shadow-sm text-slate-800 font-medium' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
          >
            {options[0]}
          </button>
          <button
            onClick={() => updateCriteria(field, true)}
            className={`px-2.5 py-1 text-xs rounded-md transition-all duration-200 ${value === true ? 'bg-indigo-500 shadow-sm text-white font-medium' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
          >
            {options[1]}
          </button>
          <button
            onClick={() => updateCriteria(field, false)}
            className={`px-2.5 py-1 text-xs rounded-md transition-all duration-200 ${value === false ? 'bg-rose-500 shadow-sm text-white font-medium' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}
          >
            {options[2]}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">筛选方案管理</h1>
          <p className="text-slate-500 mt-1">自定义并保存常用的多条件组合筛选方案，以便在工作台快速调用。</p>
        </div>
        <button
          onClick={handleCreateNew}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          <span>新建方案</span>
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence>
          {presets.map(preset => (
            <motion.div
              key={preset.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              {editingId === preset.id ? (
                <div className="flex-1 space-y-4 w-full">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">方案名称</label>
                    <input
                      type="text"
                      value={editForm.name || ''}
                      onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">描述说明</label>
                    <input
                      type="text"
                      value={editForm.description || ''}
                      onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-4">
                    <h4 className="text-sm font-semibold text-slate-700 mb-4 flex items-center">
                      <Settings2 className="w-4 h-4 mr-2 text-indigo-500" />
                      筛选条件配置
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      {/* Column 1: Basic */}
                      <div className="space-y-3">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1">基础与状态</h5>
                        <select
                          value={editForm.criteria?.minCapital || ''}
                          onChange={e => updateCriteria('minCapital', e.target.value ? Number(e.target.value) : undefined)}
                          className="w-full border border-slate-300 rounded-md p-2 text-sm"
                        >
                          <option value="">注册资本 (不限)</option>
                          <option value="100">100万以上</option>
                          <option value="500">500万以上</option>
                          <option value="1000">1000万以上</option>
                        </select>
                        <select
                          value={editForm.criteria?.operatingStatus?.[0] || ''}
                          onChange={e => updateCriteria('operatingStatus', e.target.value ? [e.target.value] : undefined)}
                          className="w-full border border-slate-300 rounded-md p-2 text-sm"
                        >
                          <option value="">经营状态 (不限)</option>
                          <option value="在营">在营</option>
                          <option value="吊销">吊销</option>
                          <option value="注销">注销</option>
                        </select>
                        <select
                          value={editForm.criteria?.minEstablishedYears || ''}
                          onChange={e => updateCriteria('minEstablishedYears', e.target.value ? Number(e.target.value) : undefined)}
                          className="w-full border border-slate-300 rounded-md p-2 text-sm"
                        >
                          <option value="">成立年限 (不限)</option>
                          <option value="1">1年以上</option>
                          <option value="3">3年以上</option>
                          <option value="5">5年以上</option>
                        </select>
                        <FilterToggle label="年报正常" field="isAnnualReportNormal" options={['不限', '是', '否']} />
                        <FilterToggle label="一人公司" field="isOnePerson" options={['不限', '是', '否']} />
                        <FilterToggle label="注册资本实缴" field="isPaidIn" options={['不限', '是', '否']} />
                        <FilterToggle label="货币出资" field="isMonetaryContribution" options={['不限', '是', '否']} />
                      </div>

                      {/* Column 2: Assets */}
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">资产与经营</h5>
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

                      {/* Column 3: Risk */}
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">风险与诉讼</h5>
                        <FilterToggle label="单笔大额被告诉讼" field="hasLargeLitigation" />
                        <FilterToggle label="原告起诉(应收)" field="hasPlaintiffLitigation" />
                        <FilterToggle label="欠税" field="hasTaxArrears" options={['不限', '是', '否']} />
                        <FilterToggle label="减资(负债减资)" field="hasCapitalReduction" options={['不限', '是', '否']} />
                      </div>

                      {/* Column 4: Pledge */}
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">抵质押情况</h5>
                        <FilterToggle label="股权质押" field="hasEquityPledge" />
                        <FilterToggle label="动产抵押" field="hasMovableMortgage" />
                        <FilterToggle label="不动产抵押" field="hasImmovableMortgage" />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
                    >
                      <Save className="w-4 h-4 mr-2" /> 保存
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-800">{preset.name}</h3>
                    <p className="text-slate-500 mt-1">{preset.description}</p>
                    
                    <div className="mt-4 flex flex-wrap gap-2">
                      {preset.criteria.minCapital && (
                        <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-md border border-indigo-100">
                          注册资本 ≥ {preset.criteria.minCapital}万
                        </span>
                      )}
                      {preset.criteria.minEstablishedYears && (
                        <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-md border border-indigo-100">
                          成立 ≥ {preset.criteria.minEstablishedYears}年
                        </span>
                      )}
                      {preset.criteria.operatingStatus && (
                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-md border border-emerald-100">
                          状态: {preset.criteria.operatingStatus.join(', ')}
                        </span>
                      )}
                      {preset.criteria.isOnePerson && (
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-md border border-blue-100">
                          一人公司
                        </span>
                      )}
                      {preset.criteria.hasLargeLitigation && (
                        <span className="px-2.5 py-1 bg-orange-50 text-orange-700 text-xs rounded-md border border-orange-100">
                          大额诉讼
                        </span>
                      )}
                      {preset.criteria.hasAssets && (
                        <span className="px-2.5 py-1 bg-purple-50 text-purple-700 text-xs rounded-md border border-purple-100">
                          资产
                        </span>
                      )}
                      {preset.criteria.hasImmovableProperty && (
                        <span className="px-2.5 py-1 bg-purple-50 text-purple-700 text-xs rounded-md border border-purple-100">
                          不动产
                        </span>
                      )}
                      {preset.criteria.hasTaxArrears && (
                        <span className="px-2.5 py-1 bg-red-50 text-red-700 text-xs rounded-md border border-red-100">
                          欠税
                        </span>
                      )}
                      {preset.criteria.hasEquityPledge && (
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-md border border-slate-200">
                          股权质押
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <button
                      onClick={() => handleEdit(preset)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                      title="编辑"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(preset.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* New Preset Form (if editing 'new') */}
        {editingId === 'new' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-200 ring-1 ring-indigo-50 flex flex-col w-full"
          >
             <div className="flex-1 space-y-4 w-full">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">方案名称</label>
                    <input
                      type="text"
                      value={editForm.name || ''}
                      onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"
                      placeholder="例如：高风险追索型"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">描述说明</label>
                    <input
                      type="text"
                      value={editForm.description || ''}
                      onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500"
                      placeholder="简短描述该方案的筛选逻辑"
                    />
                  </div>
                  
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-4">
                    <h4 className="text-sm font-semibold text-slate-700 mb-4 flex items-center">
                      <Settings2 className="w-4 h-4 mr-2 text-indigo-500" />
                      筛选条件配置
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      {/* Column 1: Basic */}
                      <div className="space-y-3">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1">基础与状态</h5>
                        <select
                          value={editForm.criteria?.minCapital || ''}
                          onChange={e => updateCriteria('minCapital', e.target.value ? Number(e.target.value) : undefined)}
                          className="w-full border border-slate-300 rounded-md p-2 text-sm"
                        >
                          <option value="">注册资本 (不限)</option>
                          <option value="100">100万以上</option>
                          <option value="500">500万以上</option>
                          <option value="1000">1000万以上</option>
                        </select>
                        <select
                          value={editForm.criteria?.operatingStatus?.[0] || ''}
                          onChange={e => updateCriteria('operatingStatus', e.target.value ? [e.target.value] : undefined)}
                          className="w-full border border-slate-300 rounded-md p-2 text-sm"
                        >
                          <option value="">经营状态 (不限)</option>
                          <option value="在营">在营</option>
                          <option value="吊销">吊销</option>
                          <option value="注销">注销</option>
                        </select>
                        <select
                          value={editForm.criteria?.minEstablishedYears || ''}
                          onChange={e => updateCriteria('minEstablishedYears', e.target.value ? Number(e.target.value) : undefined)}
                          className="w-full border border-slate-300 rounded-md p-2 text-sm"
                        >
                          <option value="">成立年限 (不限)</option>
                          <option value="1">1年以上</option>
                          <option value="3">3年以上</option>
                          <option value="5">5年以上</option>
                        </select>
                        <FilterToggle label="年报正常" field="isAnnualReportNormal" options={['不限', '是', '否']} />
                        <FilterToggle label="一人公司" field="isOnePerson" options={['不限', '是', '否']} />
                        <FilterToggle label="注册资本实缴" field="isPaidIn" options={['不限', '是', '否']} />
                        <FilterToggle label="货币出资" field="isMonetaryContribution" options={['不限', '是', '否']} />
                      </div>

                      {/* Column 2: Assets */}
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">资产与经营</h5>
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

                      {/* Column 3: Risk */}
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">风险与诉讼</h5>
                        <FilterToggle label="单笔大额被告诉讼" field="hasLargeLitigation" />
                        <FilterToggle label="原告起诉(应收)" field="hasPlaintiffLitigation" />
                        <FilterToggle label="欠税" field="hasTaxArrears" options={['不限', '是', '否']} />
                        <FilterToggle label="减资(负债减资)" field="hasCapitalReduction" options={['不限', '是', '否']} />
                      </div>

                      {/* Column 4: Pledge */}
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">抵质押情况</h5>
                        <FilterToggle label="股权质押" field="hasEquityPledge" />
                        <FilterToggle label="动产抵押" field="hasMovableMortgage" />
                        <FilterToggle label="不动产抵押" field="hasImmovableMortgage" />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
                    >
                      <Save className="w-4 h-4 mr-2" /> 保存
                    </button>
                  </div>
                </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
