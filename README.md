# YSWCZ · 掌上实验室

[个人网站](https://yswcz.github.io/) · [GitHub 主页](https://github.com/YSWCZ)

这里放我的 Android 文件系统工具、设备构建记录和实验笔记。页面由静态 HTML、CSS 和原生 JavaScript 组成，无需安装依赖或运行构建工具。

## 本地预览

在仓库根目录运行以下命令，再访问 <http://127.0.0.1:8000/>。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## 更新内容

- [index.html](index.html)：首页文案、仓库入口和笔记目录。个人工作和上游 Fork 分开列出。
- [notes/](notes/)：每篇笔记都是一个可独立访问的页面。新增笔记时同步更新首页索引、页间导航和 canonical 地址。
- [assets/](assets/)：原创分层手机示意图、站点标志、分享卡片、样式和交互。插图只表达概念，不是设备拆解图。

GitHub Pages 使用 `main` 的根目录。提交前应检查移动端布局、浅色与深色模式、相对链接和项目归属；本站不列出非公开仓库。
