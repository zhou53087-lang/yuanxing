import React, { useState, useRef } from 'react';
import { Company } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Building2, Scale, FileText, AlertTriangle, CheckCircle2, XCircle, ShieldAlert, ChevronRight } from 'lucide-react';

interface Props {
  company: Company;
  onClose: () => void;
}

export const CompanyDetailModal: React.FC<Props> = ({ company, onClose }) => {
  const [activeSection, setActiveSection] = useState(0);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (index: number) => {
    setActiveSection(index);
    if (scrollContainerRef.current) {
      const width = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollTo({
        left: index * width,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const width = container.offsetWidth;
    const newIndex = Math.round(scrollLeft / width);
    if (activeSection !== newIndex && newIndex >= 0 && newIndex < sections.length) {
      setActiveSection(newIndex);
    }
  };

  const sections = [
    {
      title: '基础与状态',
      icon: Building2,
      type: 'grid',
      items: [
        { label: '企业名称', value: company.name },
        { label: '统一社会信用代码', value: company.id },
        { label: '成立日期', value: company.establishedDate },
        { label: '经营状态', value: company.operatingStatus, isStatus: true },
        { label: '年报正常', value: company.isAnnualReportNormal ? '是' : '否', isBool: true },
        { label: '注册资本', value: `${company.registeredCapital} 万元` },
        { label: '注册资本实缴', value: company.isPaidIn ? '是' : '否', isBool: true },
        { label: '一人公司', value: company.isOnePerson ? '是' : '否', isBool: true },
        { label: '货币出资', value: company.isMonetaryContribution ? '是' : '否', isBool: true },
      ]
    },
    {
      title: '经营与资产',
      icon: FileText,
      type: 'list',
      subSections: [
        { title: '资产信息', label: '资产', value: (company.details?.assets?.length || 0) > 0 ? '是' : (company.hasAssets ? '是' : '否'), isBool: true, detail: company.details?.assets },
        { title: '分支机构', label: '分支机构', value: (company.details?.branch?.length || 0) > 0 ? '是' : (company.hasBranch ? '是' : '否'), isBool: true, detail: company.details?.branch },
        { title: '不动产信息', label: '不动产', value: (company.details?.immovableProperty?.length || 0) > 0 ? '有' : (company.hasImmovableProperty ? '有' : '无'), isBool: true, detail: company.details?.immovableProperty },
        { title: '动产信息', label: '动产', value: (company.details?.movableProperty?.length || 0) > 0 ? '有' : (company.hasMovableProperty ? '有' : '无'), isBool: true, detail: company.details?.movableProperty },
        { title: '知识产权', label: '知识产权', value: (company.details?.ip?.length || 0) > 0 ? '是' : (company.hasIP ? '是' : '否'), isBool: true, detail: company.details?.ip },
        { title: '中标信息', label: '近两年中标', value: (company.details?.bidding?.length || 0) > 0 ? '是' : (company.hasBidding ? '是' : '否'), isBool: true, detail: company.details?.bidding },
        { title: '特殊资质', label: '特殊资质/许可', value: (company.details?.specialLicense?.length || 0) > 0 ? '是' : (company.hasSpecialLicense ? '是' : '否'), isBool: true, detail: company.details?.specialLicense },
      ]
    },
    {
      title: '风险与诉讼',
      icon: Scale,
      type: 'list',
      subSections: [
        { title: '被告诉讼', label: '单笔大额被告诉讼', value: (company.details?.litigation?.length || 0) > 0 ? '是' : (company.hasLargeLitigation ? '是' : '否'), isAlert: company.hasLargeLitigation || (company.details?.litigation?.length || 0) > 0, detail: company.details?.litigation },
        { title: '原告起诉', label: '原告起诉(应收)', value: (company.details?.plaintiffLitigation?.length || 0) > 0 ? '是' : (company.hasPlaintiffLitigation ? '是' : '否'), isBool: true, detail: company.details?.plaintiffLitigation },
        { title: '欠税信息', label: '欠税', value: (company.details?.taxArrears?.length || 0) > 0 ? '是' : (company.hasTaxArrears ? '是' : '否'), isAlert: company.hasTaxArrears || (company.details?.taxArrears?.length || 0) > 0, detail: company.details?.taxArrears },
        { title: '减资记录', label: '减资(负债减资)', value: (company.details?.capitalReduction?.length || 0) > 0 ? '是' : (company.hasCapitalReduction ? '是' : '否'), isAlert: company.hasCapitalReduction || (company.details?.capitalReduction?.length || 0) > 0, detail: company.details?.capitalReduction },
      ]
    },
    {
      title: '抵质押情况',
      icon: ShieldAlert,
      type: 'list',
      subSections: [
        { title: '股权质押', label: '股权质押', value: (company.details?.equityPledge?.length || 0) > 0 ? '是' : (company.hasEquityPledge ? '是' : '否'), isAlert: company.hasEquityPledge || (company.details?.equityPledge?.length || 0) > 0, detail: company.details?.equityPledge },
        { title: '动产抵押', label: '动产抵押', value: (company.details?.movableMortgage?.length || 0) > 0 ? '是' : (company.hasMovableMortgage ? '是' : '否'), isAlert: company.hasMovableMortgage || (company.details?.movableMortgage?.length || 0) > 0, detail: company.details?.movableMortgage },
        { title: '不动产抵押', label: '不动产抵押', value: (company.details?.immovableMortgage?.length || 0) > 0 ? '是' : (company.hasImmovableMortgage ? '是' : '否'), isAlert: company.hasImmovableMortgage || (company.details?.immovableMortgage?.length || 0) > 0, detail: company.details?.immovableMortgage },
      ]
    }
  ];

  const handleExport = () => {
    const content = `企业名称: ${company.name}
统一社会信用代码: ${company.id}
成立日期: ${company.establishedDate}
经营状态: ${company.operatingStatus}
注册资本: ${company.registeredCapital} 万元
参保人数: ${company.employeeCount} 人

--- 资产与经营 ---
资产: ${company.hasAssets ? '是' : '否'}${company.details?.assets ? `\n详情: ${JSON.stringify(company.details.assets)}` : ''}
分支机构: ${company.hasBranch ? '是' : '否'}${company.details?.branch ? `\n详情: ${JSON.stringify(company.details.branch)}` : ''}
不动产: ${company.hasImmovableProperty ? '有' : '无'}${company.details?.immovableProperty ? `\n详情: ${JSON.stringify(company.details.immovableProperty)}` : ''}
动产: ${company.hasMovableProperty ? '有' : '无'}${company.details?.movableProperty ? `\n详情: ${JSON.stringify(company.details.movableProperty)}` : ''}
对外投资: ${company.hasOutwardInvestment ? '是' : '否'}
网络销售: ${company.hasOnlineSales ? '是' : '否'}
知识产权: ${company.hasIP ? '是' : '否'}${company.details?.ip ? `\n详情: ${JSON.stringify(company.details.ip)}` : ''}
近两年中标: ${company.hasBidding ? '是' : '否'}${company.details?.bidding ? `\n详情: ${JSON.stringify(company.details.bidding)}` : ''}
特殊资质/许可: ${company.hasSpecialLicense ? '是' : '否'}${company.details?.specialLicense ? `\n详情: ${JSON.stringify(company.details.specialLicense)}` : ''}

--- 风险与诉讼 ---
单笔大额被告诉讼: ${company.hasLargeLitigation ? '是' : '否'}${company.details?.litigation ? `\n详情: ${JSON.stringify(company.details.litigation)}` : ''}
原告起诉(应收): ${company.hasPlaintiffLitigation ? '是' : '否'}${company.details?.plaintiffLitigation ? `\n详情: ${JSON.stringify(company.details.plaintiffLitigation)}` : ''}
欠税: ${company.hasTaxArrears ? '是' : '否'}${company.details?.taxArrears ? `\n详情: ${JSON.stringify(company.details.taxArrears)}` : ''}
减资(负债减资): ${company.hasCapitalReduction ? '是' : '否'}${company.details?.capitalReduction ? `\n详情: ${JSON.stringify(company.details.capitalReduction)}` : ''}

--- 抵质押情况 ---
股权质押: ${company.hasEquityPledge ? '是' : '否'}${company.details?.equityPledge ? `\n详情: ${JSON.stringify(company.details.equityPledge)}` : ''}
动产抵押: ${company.hasMovableMortgage ? '是' : '否'}${company.details?.movableMortgage ? `\n详情: ${JSON.stringify(company.details.movableMortgage)}` : ''}
不动产抵押: ${company.hasImmovableMortgage ? '是' : '否'}${company.details?.immovableMortgage ? `\n详情: ${JSON.stringify(company.details.immovableMortgage)}` : ''}
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${company.name}_详情.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderValue = (item: any) => {
    if (!item) return null;
    if (item.isStatus) {
      return (
        <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
          item.value === '在营' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
        }`}>
          {item.value}
        </span>
      );
    }
    if (item.isAlert) {
      return (
        <span className="inline-flex items-center text-red-700 bg-red-50 px-2.5 py-1 rounded-md text-sm font-bold">
          <AlertTriangle className="w-4 h-4 mr-1.5" />
          {item.value}
        </span>
      );
    }
    if (item.isBool) {
      return (
        <span className="inline-flex items-center text-sm font-medium">
          {item.value === '是' || item.value === '有' ? (
            <CheckCircle2 className="w-4 h-4 mr-1.5 text-emerald-500" />
          ) : (
            <XCircle className="w-4 h-4 mr-1.5 text-slate-300" />
          )}
          <span className={item.value === '是' || item.value === '有' ? 'text-emerald-700' : 'text-slate-500'}>
            {item.value}
          </span>
        </span>
      );
    }
    return <span className="text-sm font-medium text-slate-900">{item.value}</span>;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-6xl h-[95vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center font-bold text-xl shadow-sm border border-indigo-200/50">
              {company.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{company.name}</h2>
              <div className="flex items-center space-x-3 mt-1 text-sm text-slate-500">
                <span>{company.id}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                  company.operatingStatus === '在营' ? 'bg-emerald-100 text-emerald-800' :
                  company.operatingStatus === '吊销' ? 'bg-red-100 text-red-800' :
                  'bg-slate-100 text-slate-800'
                }`}>
                  {company.operatingStatus}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleExport}
              className="px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl text-sm font-bold transition-colors flex items-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>导出详情</span>
            </button>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-slate-600 transition-all shadow-sm border border-transparent hover:border-slate-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Sticky Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50/90 backdrop-blur-md sticky top-0 z-20 px-8">
          {sections.map((s, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(i)}
              className={`px-6 py-3.5 text-sm font-bold border-b-2 transition-all relative ${
                activeSection === i 
                  ? 'text-indigo-600' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {s.title}
              {activeSection === i && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                />
              )}
            </button>
          ))}
        </div>

        {/* Horizontal Sliding Content */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-x-hidden overflow-y-auto flex snap-x snap-mandatory scroll-smooth" 
          onScroll={handleScroll}
        >
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div 
                key={idx} 
                className="w-full flex-shrink-0 snap-start p-8 overflow-y-auto"
              >
                <div className="max-w-5xl mx-auto space-y-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="flex items-center text-xl font-bold text-slate-900">
                      <Icon className="w-6 h-6 mr-3 text-indigo-600" />
                      {section.title}
                    </h3>
                  </div>

                  {/* Sub-navigation for list types */}
                  {section.type === 'list' && (
                    <div className="flex flex-wrap gap-2 mb-8">
                      {section.subSections?.map((sub, sIdx) => {
                        const hasData = sub.detail && sub.detail.length > 0;
                        return (
                          <button
                            key={sIdx}
                            onClick={() => {
                              const el = document.getElementById(`sub-${idx}-${sIdx}`);
                              el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                              hasData 
                                ? 'bg-indigo-50 border-indigo-100 text-indigo-700 hover:bg-indigo-100' 
                                : 'bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            {sub.label} ({sub.detail?.length || 0})
                          </button>
                        );
                      })}
                    </div>
                  )}
                  
                  {section.type === 'grid' ? (
                    <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                      <table className="w-full border-collapse text-sm">
                        <tbody>
                          {Array.from({ length: Math.ceil(section.items!.length / 2) }).map((_, rIdx) => {
                            const item1 = section.items![rIdx * 2];
                            const item2 = section.items![rIdx * 2 + 1];
                            return (
                              <tr key={rIdx} className="border-b border-slate-100 last:border-0">
                                <td className="bg-slate-50/80 p-5 border-r border-slate-100 font-medium text-slate-500 w-[20%]">{item1?.label}</td>
                                <td className="p-5 border-r border-slate-100 w-[30%]">{renderValue(item1)}</td>
                                <td className="bg-slate-50/80 p-5 border-r border-slate-100 font-medium text-slate-500 w-[20%]">{item2 ? item2.label : ''}</td>
                                <td className="p-5 w-[30%]">{item2 ? renderValue(item2) : ''}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="space-y-10">
                      {section.subSections?.map((sub, sIdx) => (
                        <div key={sIdx} id={`sub-${idx}-${sIdx}`} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm scroll-mt-20">
                          <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h4 className="text-base font-bold text-slate-800 flex items-center">
                              <span className="w-1.5 h-5 bg-indigo-600 rounded-full mr-3"></span>
                              {sub.title}
                            </h4>
                          </div>
                          
                          {/* Status Row */}
                          <div className="p-6 flex items-center justify-between bg-white">
                            <span className="text-sm text-slate-500 font-medium">{sub.label}</span>
                            <div>{renderValue(sub)}</div>
                          </div>

                          {/* Detailed Table for this item */}
                          {sub.detail && Array.isArray(sub.detail) && sub.detail.length > 0 && (
                            <div className="border-t border-slate-100 overflow-x-auto">
                              <table className="w-full border-collapse text-xs">
                                <thead>
                                  <tr className="bg-slate-50/50 border-b border-slate-100">
                                    <th className="p-3 font-bold text-slate-500 text-left w-12">序号</th>
                                    {Object.keys(sub.detail[0]).map((key) => (
                                      <th key={key} className="p-3 font-bold text-slate-500 text-left whitespace-nowrap">
                                        {key === 'caseNo' ? '案号' : 
                                         key === 'role' ? '角色' : 
                                         key === 'cause' ? '案由' : 
                                         key === 'amount' ? '金额' : 
                                         key === 'name' ? '名称' : 
                                         key === 'status' ? '状态' : 
                                         key === 'date' ? '日期' : 
                                         key === 'type' ? '类型' : 
                                         key === 'location' ? '地点' :
                                         key === 'area' ? '面积' :
                                         key === 'value' ? '价值' :
                                         key === 'manager' ? '负责人' :
                                         key === 'address' ? '地址' :
                                         key === 'count' ? '数量' :
                                         key === 'project' ? '项目' :
                                         key === 'code' ? '代码' :
                                         key === 'expiry' ? '有效期' :
                                         key === 'pledgor' ? '出质人' :
                                         key === 'pledgee' ? '质权人' :
                                         key === 'reason' ? '原因' :
                                         key === 'item' ? '抵押物' :
                                         key === 'plaintiff' ? '原告' :
                                         key === 'defendant' ? '被告' :
                                         key === 'result' ? '结果' :
                                         key === 'establishedDate' ? '成立日期' : key}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {sub.detail.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-indigo-50/30 transition-colors">
                                      <td className="p-3 text-slate-400 font-medium">{rIdx + 1}</td>
                                      {Object.values(row).map((val: any, vIdx) => (
                                        <td key={vIdx} className="p-3 text-slate-600">
                                          {val}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Footer */}
        <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors shadow-sm"
          >
            关闭项目列表
          </button>
        </div>
      </motion.div>
    </div>
  );
};
