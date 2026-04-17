import { Company, FilterPreset, CompanyPropertyMining } from './types';

const generateMockCompanies = (): Company[] => {
  const companies: Company[] = [];
  const statuses: ('在营' | '吊销' | '注销')[] = ['在营', '在营', '在营', '在营', '吊销', '注销'];
  
  for (let i = 1; i <= 100; i++) {
    const year = 2000 + Math.floor(Math.random() * 24);
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    
    const hasAssets = Math.random() > 0.4;
    const hasLargeLitigation = Math.random() > 0.7;
    const hasTaxArrears = Math.random() > 0.9;
    const hasEquityPledge = Math.random() > 0.8;
    const hasIP = Math.random() > 0.3;
    const hasBidding = Math.random() > 0.7;
    const hasSpecialLicense = Math.random() > 0.5;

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
      hasAssets,
      hasImmovableProperty: Math.random() > 0.6,
      hasMovableProperty: Math.random() > 0.5,
      hasBranch: Math.random() > 0.6,
      hasOutwardInvestment: Math.random() > 0.6,
      hasOnlineSales: Math.random() > 0.4,
      hasIP,
      hasBidding,
      hasSpecialLicense,
      isMonetaryContribution: Math.random() > 0.1,
      isInKindContribution: Math.random() > 0.7,
      isTechContribution: Math.random() > 0.8,

      // 风险与诉讼
      hasLargeLitigation,
      hasPlaintiffLitigation: Math.random() > 0.5,
      hasTaxArrears,
      hasCapitalReduction: Math.random() > 0.85,
      
      // 抵质押情况
      hasEquityPledge,
      hasMovableMortgage: Math.random() > 0.7,
      hasImmovableMortgage: Math.random() > 0.6,

      // 批次与详情
      batchId: i <= 50 ? 'batch-initial' : 'batch-latest',
      details: {
        assets: hasAssets ? [
          { name: '办公楼', location: '上海市浦东新区', area: '1200平米', value: '5000万' },
          { name: '研发中心', location: '杭州市滨江区', area: '800平米', value: '3000万' },
          { name: '生产车间', location: '苏州市工业园区', area: '2500平米', value: '4500万' }
        ].slice(0, Math.floor(Math.random() * 3) + 1) : undefined,
        branch: Math.random() > 0.6 ? [
          { name: `测试企业${i}科技有限公司北京分公司`, manager: '张三', status: '在营', address: '北京市朝阳区某某大厦', establishedDate: '2015-06-01' },
          { name: `测试企业${i}科技有限公司深圳分公司`, manager: '李四', status: '在营', address: '深圳市南山区科技园', establishedDate: '2018-03-12' },
          { name: `测试企业${i}科技有限公司广州办事处`, manager: '王五', status: '在营', address: '广州市天河区中心', establishedDate: '2020-11-20' }
        ].slice(0, Math.floor(Math.random() * 3) + 1) : undefined,
        immovableProperty: Math.random() > 0.6 ? [
          { type: '房产', address: `上海市浦东新区某路${100 + i}号`, area: '500平米' },
          { type: '商住两用', address: `上海市静安区某路${50 + i}号`, area: '120平米' }
        ].slice(0, Math.floor(Math.random() * 2) + 1) : undefined,
        movableProperty: Math.random() > 0.5 ? [
          { name: '生产线A', type: '机械设备', count: 5 },
          { name: '工程车辆', type: '重型卡车', count: 12 },
          { name: '存储服务器', type: 'IT设备', count: 50 }
        ].slice(0, Math.floor(Math.random() * 3) + 1) : undefined,
        ip: hasIP ? [
          { type: '发明专利', name: '一种高效数据处理方法', date: '2023-01-01' },
          { type: '实用新型', name: '一种新型散热装置', date: '2023-05-12' },
          { type: '软件著作权', name: '智能风控分析系统 V1.0', date: '2022-11-20' },
          { type: '外观设计', name: '工业机器人外壳', date: '2024-02-01' }
        ].slice(0, Math.floor(Math.random() * 4) + 1) : undefined,
        bidding: hasBidding ? [
          { project: '某市政工程项目', amount: '200万', date: '2024-03-15' },
          { project: '智慧城市建设项目', amount: '1500万', date: '2023-11-30' },
          { project: '高校实验室设备采购', amount: '450万', date: '2024-01-20' }
        ].slice(0, Math.floor(Math.random() * 3) + 1) : undefined,
        specialLicense: hasSpecialLicense ? [
          { name: '安全生产许可证', code: 'SP123456', expiry: '2027-12-31' },
          { name: '排污许可证', code: 'PW789012', expiry: '2025-06-30' },
          { name: '环评批复文件', code: 'HP2023001', expiry: '2028-09-15' }
        ].slice(0, Math.floor(Math.random() * 3) + 1) : undefined,
        litigation: hasLargeLitigation ? [
          { 
            caseNo: `(2023)沪01民初${1000 + i}号`, 
            plaintiff: '某某商业银行股份有限公司',
            defendant: `测试企业${i}科技有限公司`,
            cause: '金融借款合同纠纷', 
            amount: `${Math.floor(Math.random() * 500 + 100)}万元`,
            date: '2023-10-12',
            result: '一审判决'
          },
          { 
            caseNo: `(2023)京01民初${500 + i}号`, 
            plaintiff: '某某建设工程有限公司',
            defendant: `测试企业${i}科技有限公司`,
            cause: '建设工程合同纠纷', 
            amount: '230万元',
            date: '2023-12-05',
            result: '调解结案'
          }
        ].slice(0, Math.floor(Math.random() * 2) + 1) : undefined,
        plaintiffLitigation: Math.random() > 0.5 ? [
          { 
            caseNo: `(2024)沪01民初${2000 + i}号`, 
            plaintiff: `测试企业${i}科技有限公司`,
            defendant: '某某贸易有限公司',
            cause: '买卖合同纠纷', 
            amount: '50万元',
            date: '2024-02-15',
            result: '审理中'
          },
          { 
            caseNo: `(2024)浙01民初${800 + i}号`, 
            plaintiff: `测试企业${i}科技有限公司`,
            defendant: '某某信息技术有限公司',
            cause: '知识产权侵权纠纷', 
            amount: '12万元',
            date: '2024-04-01',
            result: '立案'
          }
        ].slice(0, Math.floor(Math.random() * 2) + 1) : undefined,
        taxArrears: hasTaxArrears ? [{ type: '增值税', amount: '10.5万元', date: '2024-01-10' }, { type: '企业所得税', amount: '5.2万元', date: '2024-03-15' }].slice(0, Math.floor(Math.random() * 2) + 1) : undefined,
        capitalReduction: Math.random() > 0.85 ? [{ date: '2024-05-20', amount: '100万元', reason: '业务调整' }] : undefined,
        equityPledge: hasEquityPledge ? [{ pledgor: '法定代表人', pledgee: '某商业银行', amount: '500万股', status: '有效' }, { pledgor: '大股东', pledgee: '某投资公司', amount: '200万股', status: '已解除' }].slice(0, Math.floor(Math.random() * 2) + 1) : undefined,
        movableMortgage: Math.random() > 0.7 ? [{ item: '生产设备', amount: '200万元', date: '2023-11-11' }, { item: '挖掘机', amount: '80万元', date: '2024-02-01' }].slice(0, Math.floor(Math.random() * 2) + 1) : undefined,
        immovableMortgage: Math.random() > 0.6 ? [{ item: '办公楼', amount: '1000万元', date: '2023-10-05' }, { item: '工业厂房', amount: '2500万元', date: '2023-08-20' }].slice(0, Math.floor(Math.random() * 2) + 1) : undefined,
      }
    });
  }
  return companies;
};

export const mockCompanies = generateMockCompanies();

export const defaultPresets: FilterPreset[] = [
  {
    id: 'preset-1',
    name: '优质高潜方案',
    description: '注册资本≥500万、一人公司、成立≥3年、在营、单笔大额被告诉讼',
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
    description: '资产、不动产、对外投资、在营、注册资本≥1000万',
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
    description: '年报正常、近两年中标、网络销售、特殊资质/许可/环评/排污等',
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
    description: '单笔大额被告诉讼、欠税、减资(负债减资)、股权质押',
    criteria: {
      hasLargeLitigation: true,
      hasTaxArrears: true,
      hasCapitalReduction: true,
      hasEquityPledge: true,
    }
  }
];

export const mockMiningResults: CompanyPropertyMining[] = [
  {
    companyId: 'COMP-0001',
    companyName: '测试企业1科技有限公司',
    lastMinedAt: '2024-03-20 14:30',
    summary: {
      investmentCount: 2,
      patentCount: 2,
      landCount: 1,
      receivableCount: 1,
      mediaCount: 1
    },
    items: [
      {
        id: 'prop-1',
        type: '对外投资',
        title: '北京某某智能科技有限公司',
        subTitle: '最优股比计算: 35.5%',
        tags: ['三层族谱', '集团对外投资'],
        date: '2022-05-20',
        status: '存续',
        source: '接口 ID28.60',
        details: [
          { label: '投资比例', value: '35.5%' },
          { label: '注册资本', value: '1000万元' },
          { label: '注册时间', value: '2022-05-20' },
          { label: '投资层级', value: '第2层' },
          { label: '关联关系', value: '子公司' }
        ],
        description: '通过三层族谱穿透发现，该企业为集团核心投资标的。'
      },
      {
        id: 'prop-2',
        type: '专利',
        title: '一种高精度传感器制造工艺',
        subTitle: '专利类型: 发明专利',
        tags: ['有效', '已授权'],
        date: '2024-01-10',
        status: '有效',
        source: '接口 ID8.10',
        details: [
          { label: '专利ID', value: 'PAT2024001' },
          { label: '申请人', value: '测试企业1科技有限公司' },
          { label: '法律状态', value: '授权' },
          { label: '摘要', value: '本发明公开了一种高精度传感器制造工艺，涉及半导体制造领域...' },
          { label: '权利要求', value: '1.一种制造工艺，其特征在于...' }
        ]
      },
      {
        id: 'prop-3',
        type: '房产',
        title: '浦东新区张江路土地成交信息',
        subTitle: '位置: 上海市浦东新区张江路XXX号',
        tags: ['土地成交', '购地信息'],
        date: '2023-12-15',
        status: '已成交',
        source: '接口 ID71.13',
        details: [
          { label: '成交价', value: '4500万元' },
          { label: '受让方', value: '测试企业1科技有限公司' },
          { label: '面积', value: '1200.5平方米' },
          { label: '出让年限', value: '50年' },
          { label: '地块位置', value: '张江高科技园区核心区' }
        ]
      },
      {
        id: 'prop-4',
        type: '应收账款',
        title: '某大型国企年度采购合同债权',
        subTitle: '关联判决书确认金额',
        tags: ['法律文书关联', '应收账款纠纷'],
        date: '2024-02-28',
        status: '待执行',
        source: '方案 3 - 法律文书关联查询',
        details: [
          { label: '判决书确认金额', value: '1200万元' },
          { label: '主要客户', value: '某大型国有企业' },
          { label: '诉讼案号', value: '(2023)沪01民初XXXX号' },
          { label: '合同类型', value: '年度采购框架协议' }
        ],
        description: '通过裁判文书排查发现，该企业存在一笔已获判决确认的应收账款。'
      },
      {
        id: 'prop-5',
        type: '媒体账号',
        title: '“XX传媒”相关商标资产',
        subTitle: '商标类别: 38类-通讯服务',
        tags: ['商标关联', '媒体布局'],
        date: '2024-03-01',
        status: '已注册',
        source: '直接挖掘 - 商标关联',
        details: [
          { label: '商标名称', value: 'XX传媒' },
          { label: '注册号', value: 'TM668899' },
          { label: '经营范围', value: '互联网信息服务、广播电视节目制作' },
          { label: '关联业务', value: '媒体运营、直播服务' }
        ],
        description: '企业持有多个媒体类商标，且经营范围包含互联网信息服务。'
      }
    ]
  }
];
