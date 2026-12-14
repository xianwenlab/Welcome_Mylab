# 课题组网站 —— 发布与在线编辑指南

## 一、部署到 GitHub Pages（首次，约 10 分钟）

### 1. 创建仓库
登录 GitHub → 右上角 **+** → **New repository** → 名称填 `lab-website`（或任意）→ 选 **Public** → Create。

### 2. 上传本项目
在项目目录（本文件夹）中执行：

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/lab-website.git
git push -u origin main
```

> 首次推送会要求登录，推荐安装 GitHub Desktop，或使用 Token 作为密码。

### 3. 开启 Pages
仓库页面 → **Settings** → 左侧 **Pages** → **Build and deployment** 的 Source 选 **GitHub Actions**。

推送后会自动构建部署，约 1–2 分钟后访问：

```
https://你的用户名.github.io/lab-website/
```

每次 `git push`（或页面里点「发布到 GitHub」）都会自动重新部署。

---

## 二、在页面上拖动修改内容

### 进入编辑模式
打开网站，按 **Ctrl + Shift + E**（或访问 `你的网址/?edit=1`）。
普通访客看不到这个入口，也不知道快捷键，所以他们只会看到正常页面。

### 能做什么
| 操作 | 说明 |
|------|------|
| 改文字 | 点击任意文字（出现虚线下划线）直接改，点击别处即生效 |
| 拖动排序 | 按住每项左侧的 **⠿** 手柄，拖到目标位置松开 |
| 增删内容 | 编辑模式下会出现「+ 添加论文 / 添加成员 / 添加动态」按钮和每项右侧的「×」 |
| 改关键词 | 研究方向里的关键词可直接编辑，或点「+ 关键词」 |

修改会即时保存在你自己的浏览器里，先本地预览。

### 发布（写回 GitHub）
点底部工具栏 **设置**，填写：

| 字段 | 示例 |
|------|------|
| 仓库所有者 | your-name |
| 仓库名 | lab-website |
| 分支 | main |
| 内容文件路径 | public/content.json |
| Personal Access Token | github_pat_... |
| 提交说明 | 更新课题组网站内容 |

**生成 Token 的方法**：
GitHub → 头像 → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
→ Repository access 选 **Only select repositories** 并选中该仓库
→ Permissions 里 **Contents** 设为 **Read and write**
→ 生成后复制。

填写完点 **发布到 GitHub**，页面会把内容提交到仓库的 `public/content.json`，触发自动部署，1–2 分钟后网站更新。

> Token 只保存在你自己浏览器的 localStorage 中，不会发送给任何第三方，也不会写进代码仓库。
> 请勿在公共电脑上保存 Token；怀疑泄露时到 GitHub 撤销重发即可。

### 其它按钮
- **导出 JSON**：把当前内容下载成 `content.json`，可手动提交到仓库（不用 Token 的方式）。
- **导入 JSON**：从本地 JSON 文件载入内容。
- **撤销本地修改**：丢弃本地改动，恢复为线上已发布的内容。

---

## 三、日常维护

改完内容 → 点「发布到 GitHub」→ 等 1–2 分钟 → 刷新网站即可看到。无需本地跑任何命令。