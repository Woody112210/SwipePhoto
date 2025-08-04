# 🚀 部署指南

## GitHub 推送步骤

### 方法一：使用 GitHub CLI (推荐)

1. **认证 GitHub CLI**
```bash
gh auth login
```
按照提示完成认证

2. **创建仓库并推送**
```bash
gh repo create photo-swipe-manager --public --description "📸 相册滑动管理器 - 类似Dating App的照片管理工具，支持滑动手势操作"
git remote add origin https://github.com/YOUR_USERNAME/photo-swipe-manager.git
git push -u origin main
```

### 方法二：手动创建仓库

1. **在 GitHub 网站创建新仓库**
   - 访问 https://github.com/new
   - 仓库名称：`photo-swipe-manager`
   - 描述：`📸 相册滑动管理器 - 类似Dating App的照片管理工具，支持滑动手势操作`
   - 选择 Public
   - 不要初始化 README（我们已经有了）

2. **添加远程仓库并推送**
```bash
git remote add origin https://github.com/YOUR_USERNAME/photo-swipe-manager.git
git push -u origin main
```

## 在线部署

### Vercel 部署 (推荐)

1. 访问 [vercel.com](https://vercel.com)
2. 连接 GitHub 账号
3. 选择 `photo-swipe-manager` 仓库
4. 点击 Deploy
5. 自动检测 Vite 配置并部署

### Netlify 部署

1. 访问 [netlify.com](https://netlify.com)
2. 连接 GitHub 账号
3. 选择 `photo-swipe-manager` 仓库
4. 构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
5. 点击 Deploy

### GitHub Pages 部署

1. 在仓库设置中启用 GitHub Pages
2. 选择 GitHub Actions 作为源
3. 创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm install
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 环境要求

- Node.js 16.0+
- npm 或 yarn
- 现代浏览器支持

## 故障排除

### 推送失败
- 检查 GitHub 认证状态
- 确认仓库权限
- 检查网络连接

### 构建失败
- 检查 Node.js 版本
- 清除 node_modules 重新安装
- 检查依赖版本兼容性

### 部署问题
- 确认构建目录正确 (dist/)
- 检查环境变量配置
- 查看部署日志错误信息

---

**部署成功后，您的相册滑动管理器就可以在线访问了！** 🎉

