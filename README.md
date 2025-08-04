# 📸 相册滑动管理器 (Photo Swipe Manager)

一个现代化的相册管理工具，采用类似 Dating App 的滑动交互设计，让照片管理变得有趣而直观。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.0+-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/Vite-5.0+-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3.0+-38B2AC?logo=tailwind-css)

## 🌟 项目概述

相册滑动管理器是一个基于 React 和 Framer Motion 构建的现代化 Web 应用，提供了类似 Tinder 的滑动交互体验来管理照片。用户可以通过简单的手势操作来分类和管理照片，包括保存、删除和收藏功能。

### 🎯 设计理念

- **直观交互**: 采用手势操作，符合移动端用户习惯
- **视觉反馈**: 丰富的动画和视觉提示，提升用户体验
- **响应式设计**: 完美适配桌面端和移动端设备
- **现代化UI**: 使用最新的设计语言和组件库

## ✨ 功能特性

### 核心功能
- **🔄 滑动操作**
  - 右滑保存：将照片标记为已保存
  - 左滑删除：将照片标记为已删除
  - 上滑收藏：将照片标记为已收藏

- **🎨 视觉体验**
  - 流畅的卡片滑动动画
  - 实时的拖拽视觉反馈
  - 动态背景颜色变化
  - 优雅的通知系统

- **📊 状态管理**
  - 实时统计各类操作数量
  - 进度指示器显示当前位置
  - 完成后的汇总展示

### 交互细节
- **拖拽提示**: 拖拽时显示对应操作图标
- **颜色反馈**: 卡片背景根据拖拽方向变色
- **动画效果**: 平滑的过渡和缩放动画
- **通知系统**: 操作完成后的即时反馈

## 🛠️ 技术栈

### 前端框架
- **React 18**: 现代化的前端框架
- **Vite**: 快速的构建工具
- **JavaScript (JSX)**: 开发语言

### UI 和样式
- **Tailwind CSS**: 实用优先的 CSS 框架
- **shadcn/ui**: 高质量的 React 组件库
- **Lucide React**: 现代化的图标库

### 动画和交互
- **Framer Motion**: 强大的动画库
- **手势识别**: 自定义拖拽逻辑
- **响应式设计**: 移动端优化

## 🚀 快速开始

### 环境要求
- Node.js 16.0 或更高版本
- npm 或 yarn 包管理器
- 现代浏览器（Chrome 88+, Firefox 85+, Safari 14+）

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/your-username/photo-swipe-manager.git
cd photo-swipe-manager
```

2. **安装依赖**
```bash
npm install
# 或使用 yarn
yarn install
```

3. **启动开发服务器**
```bash
npm run dev
# 或使用 yarn
yarn dev
```

4. **打开浏览器**
访问 `http://localhost:5173` 查看应用

### 构建部署

```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# 部署到静态托管服务
# 构建文件位于 dist/ 目录
```

## 📱 使用指南

### 基本操作

1. **查看照片**: 应用启动后会显示第一张照片
2. **滑动操作**: 
   - 向右拖拽卡片：保存照片
   - 向左拖拽卡片：删除照片
   - 向上拖拽卡片：收藏照片
3. **查看统计**: 底部显示各类操作的数量统计
4. **重新开始**: 完成所有照片后可点击重新开始

### 视觉提示

- **拖拽图标**: 拖拽时会显示对应的操作图标
- **背景变色**: 
  - 左拖时背景变红（删除）
  - 右拖时背景变绿（保存）
  - 上拖时显示收藏图标
- **通知消息**: 操作完成后显示确认通知

### 移动端体验

- 在移动设备上打开获得最佳体验
- 支持触摸手势操作
- 可添加到主屏幕作为 PWA 使用

## 🔧 自定义配置

### 添加自己的图片

1. 将图片文件放入 `public/images/` 目录
2. 编辑 `src/App.jsx` 文件中的 `sampleImages` 数组：

```javascript
const sampleImages = [
  {
    id: 1,
    src: '/images/your-image.jpg',
    title: '图片标题',
    description: '图片描述'
  },
  // 添加更多图片...
]
```

### 调整手势阈值

在 `PhotoCard` 组件中修改拖拽阈值：

```javascript
const handleDragEnd = (event, info) => {
  const threshold = 100        // 左右滑动阈值
  const upThreshold = -80      // 上滑阈值
  // ...
}
```

### 自定义样式

- 修改 `src/App.css` 中的全局样式
- 使用 Tailwind CSS 类名调整组件样式
- 在组件中直接修改 className 属性

## 📁 项目结构

```
photo-swipe-manager/
├── public/                  # 静态资源
│   ├── images/             # 示例图片
│   └── favicon.ico         # 网站图标
├── src/                    # 源代码
│   ├── components/         # React 组件
│   │   └── ui/            # UI 组件库
│   ├── App.jsx            # 主应用组件
│   ├── App.css            # 样式文件
│   ├── main.jsx           # 应用入口
│   └── index.css          # 全局样式
├── package.json           # 项目配置
├── vite.config.js         # Vite 配置
├── tailwind.config.js     # Tailwind 配置
├── components.json        # shadcn/ui 配置
└── README.md             # 项目说明
```

## 🎨 设计系统

### 颜色方案
- **主色调**: 粉紫渐变背景
- **操作颜色**:
  - 保存：绿色 (#22C55E)
  - 删除：红色 (#EF4444)
  - 收藏：粉色 (#EC4899)

### 动画效果
- **卡片动画**: 拖拽时的旋转和缩放
- **通知动画**: 淡入淡出效果
- **过渡动画**: 平滑的状态切换

### 响应式设计
- 移动端优先的设计理念
- 灵活的布局适配不同屏幕尺寸
- 触摸友好的交互元素

## 🔍 技术细节

### 核心组件

1. **App 组件**: 主应用逻辑和状态管理
2. **PhotoCard 组件**: 照片卡片和拖拽逻辑
3. **Notification 组件**: 通知系统

### 状态管理
- 使用 React Hooks 管理应用状态
- 本地状态存储操作结果
- 实时更新 UI 反馈

### 动画实现
- Framer Motion 提供流畅动画
- useMotionValue 和 useTransform 实现拖拽效果
- AnimatePresence 处理组件进出动画

## 🌐 浏览器兼容性

| 浏览器 | 最低版本 | 支持状态 |
|--------|----------|----------|
| Chrome | 88+ | ✅ 完全支持 |
| Firefox | 85+ | ✅ 完全支持 |
| Safari | 14+ | ✅ 完全支持 |
| Edge | 88+ | ✅ 完全支持 |

## 🚀 部署选项

### 静态托管
- **Vercel**: 推荐，零配置部署
- **Netlify**: 简单易用的静态托管
- **GitHub Pages**: 免费的 GitHub 集成

### 部署步骤 (Vercel)
1. 连接 GitHub 仓库
2. 选择项目目录
3. 自动检测 Vite 配置
4. 一键部署

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 开发规范
- 使用 ESLint 进行代码检查
- 遵循 React 最佳实践
- 编写清晰的提交信息
- 添加必要的注释

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [React](https://reactjs.org/) - 前端框架
- [Framer Motion](https://www.framer.com/motion/) - 动画库
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [shadcn/ui](https://ui.shadcn.com/) - UI 组件库
- [Lucide](https://lucide.dev/) - 图标库

## 📞 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 Issue
- 发起 Discussion
- 邮件联系

---

**享受滑动管理照片的乐趣！** 📸✨

> 由 Manus AI 开发 - 让技术更有温度

