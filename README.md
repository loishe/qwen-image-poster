# Qwen Image - 海报生成器

一个简洁商务风格的海报生成网站，帮助用户快速创建专业的营销海报。

## 🎯 项目简介

**域名**: qwen-image.online  
**风格**: 简洁商务，黑白灰 + 品牌主色（蓝/橙）  
**用途**: LinkedIn 广告、科技产品宣传

## ✨ 核心功能

### 1. 文本输入
- 主标题输入
- 副标题输入
- 实时预览

### 2. 模板选择
- 3种预设模板风格
- 现代简洁风格
- 大胆动态风格
- 专业商务风格

### 3. 海报生成
- 一键生成海报
- 实时预览效果
- 可编辑文本内容

### 4. 下载功能
- PNG格式导出
- 高质量图片
- 免费10次生成

## 🛠️ 技术栈

- **HTML5**: 语义化标签
- **CSS3**: 现代样式和动画
- **Tailwind CSS**: 快速样式开发
- **Vanilla JavaScript**: 轻量级交互
- **Google Fonts**: Montserrat + Lato字体
- **html2canvas**: 图片生成

## 📁 项目结构

```
/
├── index.html          # 主页面
├── styles.css          # 自定义样式
├── script.js           # 交互逻辑
├── README.md           # 项目说明
└── assets/             # 资源文件夹
    ├── images/         # 图片资源
    └── templates/      # 模板预览图
```

## 🚀 快速开始

1. **克隆项目**
   ```bash
   git clone [项目地址]
   cd qwen-image
   ```

2. **本地运行**
   - 直接打开 `index.html` 文件
   - 或使用本地服务器（推荐）

3. **使用本地服务器**
   ```bash
   # 使用Python
   python -m http.server 3000
   
   # 使用Node.js
   npx serve . -p 3000
   ```

4. **访问网站**
   打开浏览器访问 `http://localhost:3000`

## 🎨 设计规范

### 颜色方案
- **主色蓝色**: #3B82F6
- **主色橙色**: #F97316
- **背景灰色**: #F9FAFB
- **文字深灰**: #1F2937

### 字体系统
- **标题字体**: Montserrat Bold
- **正文字体**: Lato Regular
- **按钮字体**: Montserrat Bold

### 响应式设计
- 移动端优先
- 断点: 768px, 1024px
- 自适应布局

## 🔧 功能特性

### 交互功能
- ✅ 模板选择（点击选中）
- ✅ 实时文本预览
- ✅ 可编辑海报文本
- ✅ 一键生成海报
- ✅ PNG格式下载
- ✅ 键盘快捷键支持

### 用户体验
- ✅ 加载状态提示
- ✅ 平滑滚动动画
- ✅ 悬停效果
- ✅ 响应式设计
- ✅ 错误提示

### 键盘快捷键
- `Ctrl/Cmd + Enter`: 生成海报
- `Ctrl/Cmd + S`: 下载海报

## 📱 浏览器兼容性

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## 🔄 更新日志

### v1.0.0 (2024-01-XX)
- ✨ 初始版本发布
- 🎨 3种预设模板
- 📱 响应式设计
- 💾 PNG下载功能
- ⌨️ 键盘快捷键

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 📄 许可证

MIT License

## 📞 联系方式

- **网站**: qwen-image.online
- **邮箱**: [联系邮箱]

---

© 2024 Qwen Image. All rights reserved. 