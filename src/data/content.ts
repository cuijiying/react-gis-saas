export const navLinks = [
  { label: '产品', href: '#features' },
  { label: '解决方案', href: '#studio' },
  { label: '定价', href: '#pricing' },
  { label: '文档', href: '#developers' },
  { label: '关于', href: '#faq' },
] as const

export const heroStats = [
  { value: '99.99%', label: '服务可用性' },
  { value: '<50ms', label: '全球响应延迟' },
  { value: '500+', label: '企业客户' },
] as const

export const liveMetrics = [
  { label: '活跃图层', value: '2,847' },
  { label: 'QPS', value: '128.4K' },
  { label: '节点', value: '34' },
] as const

export const brands = ['Tesla', 'Alibaba', 'DHL', 'JD', 'Bayer', 'StateGrid'] as const

export const features = [
  {
    title: '矢量地图引擎',
    desc: 'GPU 加速的矢量瓦片渲染，支持 60fps 流畅交互，自定义样式语言',
    icon: 'map' as const,
    iconWrap: 'bg-[linear-gradient(135deg,rgba(0,102,204,0.2),rgba(0,102,204,0.05))]',
    iconClass: 'text-geo-blue',
  },
  {
    title: '空间分析',
    desc: '地理围栏、路径优化、热力图聚合、空间关联分析，SQL 式查询语法',
    icon: 'box' as const,
    iconWrap: 'bg-[linear-gradient(135deg,rgba(0,212,170,0.2),rgba(0,212,170,0.05))]',
    iconClass: 'text-geo-cyan',
  },
  {
    title: '数据管理',
    desc: '多源数据接入、自动 ETL、版本控制、协作编辑，支持 50+ 格式',
    icon: 'database' as const,
    iconWrap: 'bg-[linear-gradient(135deg,rgba(0,180,216,0.2),rgba(0,180,216,0.05))]',
    iconClass: 'text-geo-sky',
  },
  {
    title: 'API 集成',
    desc: 'REST、GraphQL、WebSocket 实时流，SDK 覆盖 Web/iOS/Android',
    icon: 'code' as const,
    iconWrap: 'bg-[linear-gradient(135deg,rgba(139,92,246,0.22),rgba(139,92,246,0.05))]',
    iconClass: 'text-violet-400',
  },
] as const

export const studioHighlights = [
  {
    title: '亚秒级查询响应',
    desc: '基于列式存储与空间索引，十亿级记录查询 < 1 秒',
    tone: 'blue' as const,
  },
  {
    title: '可视化查询构建器',
    desc: '拖拽式界面，自动生成优化后的空间 SQL',
    tone: 'cyan' as const,
  },
  {
    title: '一键分享与嵌入',
    desc: '生成公开链接或 iframe 嵌入，权限粒度到字段级',
    tone: 'sky' as const,
  },
]

export const studioTabs = ['热力图', '聚类分析', '路径规划', '地理围栏'] as const

export const sdkSnippet = `import { GeoSphere } from '@geosphere/sdk';

const map = new GeoSphere.Map({
  container: '#map',
  style: 'dark-v3',
  center: [116.4, 39.9]
});`

export const complianceBadges = ['SOC 2', 'GDPR', 'ISO 27001', 'HIPAA'] as const

export const scaleRows = [
  { label: '存储', status: '自动扩展' },
  { label: '计算', status: '自动扩展' },
] as const

export const bigStats = [
  { value: '10B+', label: '日处理位置点' },
  { value: '99.99%', label: 'SLA 可用性' },
  { value: '<50ms', label: '全球 P99 延迟' },
  { value: '500+', label: '企业客户' },
] as const

export const plans = [
  {
    name: 'Starter',
    desc: '适合个人开发者与小型项目',
    price: '¥0',
    period: '/月',
    cta: '开始使用',
    featured: false,
    features: [
      { text: '50,000 API 调用/月', included: true },
      { text: '3 个活跃图层', included: true },
      { text: '社区支持', included: true },
      { text: 'SLA 保障', included: false },
    ],
  },
  {
    name: 'Professional',
    desc: '适合成长中的团队与企业',
    price: '¥899',
    period: '/月',
    cta: '开始免费试用',
    featured: true,
    features: [
      { text: '5,000,000 API 调用/月', included: true },
      { text: '无限图层', included: true },
      { text: '优先邮件支持', included: true },
      { text: '99.9% SLA', included: true },
    ],
  },
  {
    name: 'Enterprise',
    desc: '适合大规模部署与定制需求',
    price: '定制',
    period: '',
    cta: '联系销售',
    featured: false,
    features: [
      { text: '无限 API 调用', included: true },
      { text: '专属客户经理', included: true },
      { text: '私有化部署选项', included: true },
      { text: '99.99% SLA', included: true },
    ],
  },
] as const

export const faqs = [
  {
    q: 'GeoSphere 支持哪些数据格式？',
    a: '支持 GeoJSON、Shapefile、GeoTIFF、KML、CSV、PostGIS、以及 50+ 栅格与矢量格式。可通过 ETL 管道自动转换坐标系与属性字段。',
  },
  {
    q: '如何保障数据安全与合规？',
    a: '平台通过 SOC 2 Type II、ISO 27001、GDPR 与 HIPAA 认证。数据端到端加密，并提供全球 15 个区域的数据驻留选项。',
  },
  {
    q: '免费版有什么限制？',
    a: 'Starter 每月提供 50,000 次 API 调用和 3 个活跃图层，包含社区支持。不包含 SLA 保障与私有化部署。',
  },
  {
    q: '是否支持离线地图与移动端？',
    a: '提供 iOS / Android SDK 与离线矢量包下载。可在弱网环境缓存瓦片，并在恢复连接后自动同步增量数据。',
  },
] as const

export const footerColumns = [
  {
    title: '产品',
    links: ['地图引擎', '空间分析', '数据管理', '移动 SDK'],
  },
  {
    title: '解决方案',
    links: ['智慧城市', '物流优化', '精准农业', '金融风控'],
  },
  {
    title: '开发者',
    links: ['API 文档', 'SDK 下载', '示例代码', '状态页'],
  },
  {
    title: '公司',
    links: ['关于我们', '加入我们', '新闻动态', '联系方式'],
  },
] as const
