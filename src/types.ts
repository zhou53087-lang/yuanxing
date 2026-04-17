export interface Company {
  id: string;
  name: string;
  establishedDate: string;
  registeredCapital: number; // 万元
  isPaidIn: boolean; // 是否实缴
  isOnePerson: boolean; // 是否一人公司
  operatingStatus: '在营' | '吊销' | '注销'; // 在营状态/是否吊销/是否注销
  isAnnualReportNormal: boolean; // 年报是否正常
  employeeCount: number;
  
  // 资产与经营
  hasAssets: boolean; // 是否存在资产
  hasImmovableProperty: boolean; // 不动产情况
  hasMovableProperty: boolean; // 动产情况
  hasBranch: boolean; // 是否有分支公司
  hasOutwardInvestment: boolean; // 是否有对外投资
  hasOnlineSales: boolean; // 是否存在网络销售
  hasIP: boolean; // 知识产权
  hasBidding: boolean; // 近两年是否有中标信息
  hasSpecialLicense: boolean; // 是否有特殊资质、许可，环评化工，危险品、排污指标、生产指标
  isMonetaryContribution: boolean; // 是否货币出资
  isInKindContribution: boolean;
  isTechContribution: boolean;

  // 风险与诉讼
  hasLargeLitigation: boolean; // 是否单笔被告诉讼（金融借贷、民间借贷、大额诉讼）
  hasPlaintiffLitigation: boolean; // 是否有原告起诉，应收
  hasTaxArrears: boolean; // 是否欠税
  hasCapitalReduction: boolean; // 是否存在减资（负债情况下减资）
  
  // 抵质押情况
  hasEquityPledge: boolean; // 是否股权质押
  hasMovableMortgage: boolean; // 是否动产抵押
  hasImmovableMortgage: boolean; // 是否不动产抵押

  // 新增：批次与详情信息
  batchId?: string; // 导入批次ID
  details?: {
    assets?: any[];
    branch?: any[];
    immovableProperty?: any[];
    movableProperty?: any[];
    ip?: any[];
    bidding?: any[];
    specialLicense?: any[];
    litigation?: any[];
    plaintiffLitigation?: any[];
    taxArrears?: any[];
    capitalReduction?: any[];
    equityPledge?: any[];
    movableMortgage?: any[];
    immovableMortgage?: any[];
  };
}

export interface FilterCriteria {
  minCapital?: number;
  maxCapital?: number;
  onlyLatestBatch?: boolean;
  minEstablishedYears?: number;
  operatingStatus?: string[];
  
  // 基础特征
  isOnePerson?: boolean;
  isPaidIn?: boolean;
  isMonetaryContribution?: boolean;
  isAnnualReportNormal?: boolean;
  
  // 资产与经营
  hasAssets?: boolean;
  hasImmovableProperty?: boolean;
  hasMovableProperty?: boolean;
  hasBranch?: boolean;
  hasOutwardInvestment?: boolean;
  hasOnlineSales?: boolean;
  hasIP?: boolean;
  hasBidding?: boolean;
  hasSpecialLicense?: boolean;
  minEmployeeCount?: number;

  // 风险与诉讼
  hasLargeLitigation?: boolean;
  hasPlaintiffLitigation?: boolean;
  hasTaxArrears?: boolean;
  hasCapitalReduction?: boolean;

  // 抵质押情况
  hasEquityPledge?: boolean;
  hasMovableMortgage?: boolean;
  hasImmovableMortgage?: boolean;
}

export interface FilterPreset {
  id: string;
  name: string;
  description: string;
  criteria: FilterCriteria;
}

export type PropertyType = '对外投资' | '专利' | '房产' | '应收账款' | '媒体账号';

export interface PropertyItem {
  id: string;
  type: PropertyType;
  title: string;
  subTitle?: string;
  tags: string[];
  date?: string;
  status?: string;
  source: string;
  details: {
    label: string;
    value: string;
  }[];
  description?: string;
}

export interface CompanyPropertyMining {
  companyId: string;
  companyName: string;
  summary: {
    investmentCount: number;
    patentCount: number;
    landCount: number;
    receivableCount: number;
    mediaCount: number;
  };
  items: PropertyItem[];
  lastMinedAt: string;
}
