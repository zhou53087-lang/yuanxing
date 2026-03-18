import { Company, FilterPreset } from './types';

const generateMockCompanies = (): Company[] => {
  const companies: Company[] = [];
  const statuses: ('在营' | '吊销' | '注销')[] = ['在营', '在营', '在营', '在营', '吊销', '注销'];
  
  for (let i = 1; i <= 100; i++) {
    const year = 2000 + Math.floor(Math.random() * 24);
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    
    companies.push({
      id: `COMP-${String(i).padStart(4, '0')}`,
      name: `测试企业${i}科技有限公司`,
      establishedDate: `${year}-${month}-${day}`,
      registeredCapital: Math.floor(Math.random() * 10000), // 0 - 10000 万元
      isPaidIn: Math.random() > 0.3,
      isOnePerson: Math.random() > 0.8,
      operatingStatus: statuses[Math.floor(Math.random() * statuses.length)],
      isAnnualReportNormal: Math.random() > 0.2, // 80% 正常
      employeeCount: Math.floor(Math.random() * 500),
      
      // 资产与经营
      hasAssets: Math.random() > 0.4,
      hasImmovableProperty: Math.random() > 0.6,
      hasMovableProperty: Math.random() > 0.5,
      hasBranch: Math.random() > 0.6,
      hasOutwardInvestment: Math.random() > 0.6,
      hasOnlineSales: Math.random() > 0.4,
      hasIP: Math.random() > 0.3,
      hasBidding: Math.random() > 0.7,
      hasSpecialLicense: Math.random() > 0.5,
      isMonetaryContribution: Math.random() > 0.1,
      isInKindContribution: Math.random() > 0.7,
      isTechContribution: Math.random() > 0.8,

      // 风险与诉讼
      hasLargeLitigation: Math.random() > 0.7,
      hasPlaintiffLitigation: Math.random() > 0.5,
      hasTaxArrears: Math.random() > 0.9,
      hasCapitalReduction: Math.random() > 0.85,
      
      // 抵质押情况
      hasEquityPledge: Math.random() > 0.8,
      hasMovableMortgage: Math.random() > 0.7,
      hasImmovableMortgage: Math.random() > 0.6,
    });
  }
  return companies;
};

export const mockCompanies = generateMockCompanies();

export const defaultPresets: FilterPreset[] = [
  {
    id: 'preset-1',
    name: '优质高潜案件 (模式一)',
    description: '注册资本≥500万、一人公司、成立≥3年、在营、有大额诉讼',
    criteria: {
      minCapital: 500,
      isOnePerson: true,
      minEstablishedYears: 3,
      operatingStatus: ['在营'],
      hasLargeLitigation: true,
    }
  },
  {
    id: 'preset-2',
    name: '资产充实型',
    description: '有资产、有不动产、有对外投资、在营、注册资本≥1000万',
    criteria: {
      minCapital: 1000,
      operatingStatus: ['在营'],
      hasAssets: true,
      hasImmovableProperty: true,
      hasOutwardInvestment: true,
    }
  },
  {
    id: 'preset-3',
    name: '活跃经营型',
    description: '年报正常、近两年有中标、有网络销售、有特殊资质',
    criteria: {
      isAnnualReportNormal: true,
      hasBidding: true,
      hasOnlineSales: true,
      hasSpecialLicense: true,
      operatingStatus: ['在营'],
    }
  },
  {
    id: 'preset-4',
    name: '高风险追索型',
    description: '有大额被告诉讼、有欠税、存在减资、有股权质押',
    criteria: {
      hasLargeLitigation: true,
      hasTaxArrears: true,
      hasCapitalReduction: true,
      hasEquityPledge: true,
    }
  }
];
