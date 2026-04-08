import React, { useState } from 'react';
import { useAppContext } from '../store';
import { PropertyType, PropertyItem, CompanyPropertyMining } from '../types';
import { 
  Search, Database, Home, Award, TrendingUp, FileText, Share2, 
  ChevronRight, Loader2, Info, ArrowLeft, Building2, 
  AlertCircle, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PropertyMining: React.FC = () => {
  const { miningResults } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<CompanyPropertyMining | null>(null);
  const [selectedItem, setSelectedItem] = useState<PropertyItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<PropertyType | '全部'>('全部');

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchTerm.trim()) return;

    setIsSearching(true);
    setSearchResult(null);

    // Mock search delay
    setTimeout(() => {
      const result = miningResults.find(r => r.companyName.includes(searchTerm));
      setSearchResult(result || null);
      setIsSearching(false);
    }, 800);
  };

  const filteredItems = searchResult?.items.filter(item => 
    activeFilter === '全部' || item.type === activeFilter
  ) || [];

  const getTypeIcon = (type: PropertyType) => {
    switch (type) {
      case '房产': return Home;
      case '专利': return Award;
      case '对外投资': return TrendingUp;
      case '应收账款': return FileText;
      case '媒体账号': return Share2;
      default: return Database;
    }
  };

  const getTypeColor = (type: PropertyType) => {
    switch (type) {
      case '房产': return 'text-blue-600 bg-blue-50 border-blue-100';
      case '专利': return 'text-purple-600 bg-purple-50 border-purple-100';
      case '对外投资': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case '应收账款': return 'text-amber-600 bg-amber-50 border-amber-100';
      case '媒体账号': return 'text-rose-600 bg-rose-50 border-rose-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      {!searchResult && !isSearching ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl text-center space-y-8"
          >
            <div className="space-y-4">
              <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-indigo-200">
                <Database className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-slate-900 tracking-tight">财产信息挖掘</h1>
              <p className="text-lg text-slate-500 max-w-lg mx-auto">
                输入公司名称，深度挖掘对外投资、专利、房产、应收账款及高价值媒体账号等核心财产线索。
              </p>
            </div>

            <form onSubmit={handleSearch} className="relative group">
              <Search className="w-6 h-6 absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
              <input
                type="text"
                placeholder="请输入完整的公司名称进行挖掘..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-14 pr-32 py-5 bg-white border-2 border-slate-100 rounded-3xl shadow-xl focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 text-lg transition-all"
              />
              <button
                type="submit"
                className="absolute right-3 top-3 bottom-3 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-200 active:scale-95"
              >
                开始挖掘
              </button>
            </form>

            <div className="flex items-center justify-center space-x-8 pt-8">
              {[
                { label: '对外投资', icon: TrendingUp },
                { label: '专利资产', icon: Award },
                { label: '房产土地', icon: Home },
                { label: '应收账款', icon: FileText },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 bg-white rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => { setSearchResult(null); setSearchTerm(''); }}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center font-bold">
                  {searchResult?.companyName.charAt(0) || '?'}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{searchResult?.companyName || '搜索中...'}</h2>
                  <p className="text-xs text-slate-500">最后挖掘时间: {searchResult?.lastMinedAt || '-'}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="在结果中搜索..."
                  className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
                />
              </div>
              <button className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-indigo-700 transition-colors">
                <Database className="w-4 h-4" />
                <span>挖掘</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            {isSearching ? (
              <div className="h-full flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
                <p className="text-slate-500 font-medium">正在调取多维度接口挖掘财产线索...</p>
              </div>
            ) : !searchResult ? (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <AlertCircle className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">未找到相关企业</h3>
                <p className="text-slate-500 mt-2 max-w-sm">
                  抱歉，系统未能在当前数据库中挖掘到该企业的财产线索。请检查名称是否正确。
                </p>
                <button 
                  onClick={() => { setSearchResult(null); setSearchTerm(''); }}
                  className="mt-6 text-indigo-600 font-bold hover:underline"
                >
                  返回重新搜索
                </button>
              </div>
            ) : (
              <div className="max-w-6xl mx-auto p-6 space-y-6">
                {/* Summary Stats */}
                <div className="grid grid-cols-5 gap-4">
                  {[
                    { label: '对外投资', count: searchResult.summary.investmentCount, icon: TrendingUp, type: '对外投资' },
                    { label: '专利资产', count: searchResult.summary.patentCount, icon: Award, type: '专利' },
                    { label: '房产土地', count: searchResult.summary.landCount, icon: Home, type: '房产' },
                    { label: '应收账款', count: searchResult.summary.receivableCount, icon: FileText, type: '应收账款' },
                    { label: '媒体账号', count: searchResult.summary.mediaCount, icon: Share2, type: '媒体账号' },
                  ].map((stat, i) => (
                    <button 
                      key={i}
                      onClick={() => setActiveFilter(stat.type as any)}
                      className={`p-4 rounded-2xl border transition-all text-left group ${
                        activeFilter === stat.type 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                          : 'bg-white border-slate-100 hover:border-indigo-200 text-slate-600'
                      }`}
                    >
                      <stat.icon className={`w-5 h-5 mb-3 ${activeFilter === stat.type ? 'text-white' : 'text-indigo-500'}`} />
                      <div className={`text-2xl font-bold ${activeFilter === stat.type ? 'text-white' : 'text-slate-900'}`}>{stat.count}</div>
                      <div className={`text-xs font-medium ${activeFilter === stat.type ? 'text-indigo-100' : 'text-slate-500'}`}>{stat.label}</div>
                    </button>
                  ))}
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1 bg-slate-200/50 p-1 rounded-xl">
                    {['全部', '对外投资', '专利', '房产', '应收账款', '媒体账号'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setActiveFilter(f as any)}
                        className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                          activeFilter === f 
                            ? 'bg-white text-indigo-600 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                  <div className="text-sm text-slate-500">
                    共挖掘到 <span className="font-bold text-slate-900">{filteredItems.length}</span> 条财产线索
                  </div>
                </div>

                {/* Result List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredItems.map((item) => {
                    const Icon = getTypeIcon(item.type);
                    const colorClass = getTypeColor(item.type);
                    return (
                      <motion.div
                        layoutId={item.id}
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className="bg-white border border-slate-100 rounded-2xl p-5 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer group relative overflow-hidden"
                      >
                        <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 transition-transform group-hover:scale-110 ${colorClass.split(' ')[1]}`} />
                        
                        <div className="flex items-start justify-between mb-4">
                          <div className={`p-2.5 rounded-xl border ${colorClass}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex flex-wrap gap-1 justify-end">
                            {item.tags.map((tag, i) => (
                              <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase tracking-wider">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-slate-500 font-medium mb-4">{item.subTitle}</p>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                          <div className="flex items-center text-indigo-600 text-sm font-bold ml-auto opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                            查看详情 <ChevronRight className="w-4 h-4 ml-0.5" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="px-8 py-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-2xl border ${getTypeColor(selectedItem.type)}`}>
                    {React.createElement(getTypeIcon(selectedItem.type), { className: "w-6 h-6" })}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{selectedItem.type}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">{selectedItem.title}</h2>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-600 transition-all shadow-sm border border-transparent hover:border-slate-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-auto p-8 space-y-8">
                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {selectedItem.details.map((detail, i) => (
                    <div key={i} className="space-y-1">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{detail.label}</div>
                      <div className="text-base font-semibold text-slate-800">{detail.value}</div>
                    </div>
                  ))}
                  {selectedItem.date && (
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">日期/时间</div>
                      <div className="text-base font-semibold text-slate-800">{selectedItem.date}</div>
                    </div>
                  )}
                  {selectedItem.status && (
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">当前状态</div>
                      <div className="flex items-center space-x-1.5">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <div className="text-base font-semibold text-slate-800">{selectedItem.status}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Description */}
                {selectedItem.description && (
                  <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5">
                    <div className="flex items-center space-x-2 text-indigo-700 mb-2">
                      <Info className="w-4 h-4" />
                      <span className="text-sm font-bold">挖掘分析说明</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {selectedItem.description}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="pt-4">
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-2xl transition-all shadow-lg shadow-slate-200 flex items-center justify-center space-x-2"
                  >
                    <span>关闭详情</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

