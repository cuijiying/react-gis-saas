import App from '../../src/App'

/**
 * MasterGo D2C 导出已按 React 规则重构：
 * - createComponent：拆分为 Header / Hero / Features 等页面组件
 * - useLoopExpressions：导航、能力卡片、定价、FAQ、页脚使用数组循环
 * - mergeStyles：行内样式提取为 Tailwind 语义类（geo-*）
 * - Absolute 转 Flex/Grid：落地页骨架改为文档流布局
 * 可运行工程入口：src/App.tsx
 */
export default App
