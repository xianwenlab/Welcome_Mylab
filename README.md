# 课题组官网

展示课题组研究方向、论文发表、团队成员与新闻动态的网站，支持**在线拖动编辑**并一键保存回 GitHub。

## 本地运行
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 产出 dist/
```

## 内容从哪来
- 运行时内容：`public/content.json`（部署后位于站点根目录，页面启动时加载）
- 内置兜底：`src/data/defaults.json`（与上者内容一致，用于本地开发与加载失败时）

## 在线编辑
按 **Ctrl + Shift + E** 进入编辑模式：文字可改、列表可拖动排序、可增删条目。
底部工具栏可「发布到 GitHub」（需填仓库与 Token）、导出/导入 JSON。

详细步骤见 [docs/GitHub发布与编辑指南.md](docs/GitHub发布与编辑指南.md)。

## 部署到 GitHub Pages
仓库 Settings → Pages → Source 选 **GitHub Actions**；推送 `main` 分支即自动部署
（工作流见 `.github/workflows/deploy.yml`）。

## 目录结构
```
public/content.json       # 网站内容（在线编辑提交的目标）
.github/workflows/        # 自动部署
src/
├── components/           # 导航、页脚、可编辑文本、拖动排序、编辑工具栏
├── pages/                # 五个页面
└── data/                 # 类型定义、默认数据、数据状态与 GitHub 提交逻辑
```
