import React from 'react';
import { Company } from '../types';
import { motion } from 'motion/react';
import { X, Building2, Scale, FileText, AlertTriangle, CheckCircle2, XCircle, ShieldAlert } from 'lucide-react';

interface Props {
  company: Company;
  onClose: () => void;
}

export const CompanyDetailModal: React.FC<Props> = ({ company, onClose }) => {
  const sections = [
    {
      title: '基本信息',
      icon: Building2,
      items: [
        { label: '企业名称', value: company.name },
        { label: '统一社会信用代码', value: company.id },
        { label: '成立日期', value: company.establishedDate },
        { label: '经营状态', value: company.operatingStatus, isStatus: true },
        { label: '年报是否正常', value: company.isAnnualReportNormal ? '是' : '否', isBool: true },
        { label: '注册资本', value: `${company.registeredCapital} 万元` },
        { label: '是否实缴', value: company.isPaidIn ? '是' : '否', isBool: true },
        { label: '是否一人公司', value: company.isOnePerson ? '是' : '否', isBool: true },
        { label: '是否货币出资', value: company.isMonetaryContribution ? '是' : '否', isBool: true },
      ]
    },
    {
      title: '经营与资产',
      icon: FileText,
      items: [
        { label: '参保人数', value: `${company.employeeCount} 人` },
        { label: '是否存在资产', value: company.hasAssets ? '是' : '否', isBool: true },
        { label: '不动产情况', value: company.hasImmovableProperty ? '有' : '无', isBool: true },
        { label: '动产情况', value: company.hasMovableProperty ? '有' : '无', isBool: true },
        { label: '是否有分支机构', value: company.hasBranch ? '是' : '否', isBool: true },
        { label: '是否有对外投资', value: company.hasOutwardInvestment ? '是' : '否', isBool: true },
        { label: '是否存在网络销售', value: company.hasOnlineSales ? '是' : '否', isBool: true },
        { label: '是否有知识产权', value: company.hasIP ? '是' : '否', isBool: true },
        { label: '近两年是否有中标', value: company.hasBidding ? '是' : '否', isBool: true },
        { label: '是否有特殊资质/许可等', value: company.hasSpecialLicense ? '是' : '否', isBool: true },
      ]
    },
    {
      title: '风险与诉讼',
      icon: Scale,
      items: [
        { label: '是否有大额被告诉讼', value: company.hasLargeLitigation ? '是' : '否', isAlert: company.hasLargeLitigation },
        { label: '是否有原告起诉(应收)', value: company.hasPlaintiffLitigation ? '是' : '否', isBool: true },
        { label: '是否欠税', value: company.hasTaxArrears ? '是' : '否', isAlert: company.hasTaxArrears },
        { label: '是否存在减资', value: company.hasCapitalReduction ? '是' : '否', isAlert: company.hasCapitalReduction },
      ]
    },
    {
      title: '抵质押情况',
      icon: ShieldAlert,
      items: [
        { label: '是否股权质押', value: company.hasEquityPledge ? '是' : '否', isAlert: company.hasEquityPledge },
        { label: '是否动产抵押', value: company.hasMovableMortgage ? '是' : '否', isAlert: company.hasMovableMortgage },
        { label: '是否不动产抵押', value: company.hasImmovableMortgage ? '是' : '否', isAlert: company.hasImmovableMortgage },
      ]
    }
  ];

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
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col"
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
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map((section, idx) => {
              const Icon = section.icon;
              return (
                <div key={idx} className={idx === 0 || idx === 1 ? 'md:col-span-2' : ''}>
                  <h3 className="flex items-center text-lg font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2">
                    <Icon className="w-5 h-5 mr-2 text-indigo-500" />
                    {section.title}
                  </h3>
                  <div className={`grid gap-4 ${idx === 0 || idx === 1 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}>
                    {section.items.map((item, i) => (
                      <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100/50">
                        <div className="text-xs font-medium text-slate-500 mb-1">{item.label}</div>
                        <div className="flex items-center font-medium text-slate-900">
                          {item.isStatus ? (
                            <span className={`px-2 py-0.5 rounded text-xs ${
                              item.value === '在营' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                            }`}>
                              {item.value}
                            </span>
                          ) : item.isAlert ? (
                            <span className="flex items-center text-red-600 bg-red-50 px-2 py-0.5 rounded text-sm">
                              <AlertTriangle className="w-4 h-4 mr-1" />
                              {item.value}
                            </span>
                          ) : item.isBool ? (
                            <span className="flex items-center text-sm">
                              {item.value === '是' || item.value === '有' ? (
                                <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-500" />
                              ) : (
                                <XCircle className="w-4 h-4 mr-1 text-slate-400" />
                              )}
                              {item.value}
                            </span>
                          ) : (
                            <span className="text-sm">{item.value}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Footer */}
        <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors shadow-sm"
          >
            关闭
          </button>
        </div>
      </motion.div>
    </div>
  );
};
