# SecRandom 全屏通知动画包开发示例

用「极光雪夜」了解 SecRandom 如何在全屏通知中播放动画。这个示例包含 [主题源码](example/)、[离线预览页](index.html) 和 [打包工具](pack.py)。

[下载极光雪夜](https://github.com/SECTL/SecRandom-AnimationPacks/raw/refs/heads/master/packs/aurora.sranim) · [制作自己的动画包](docs/authoring.md) · [浏览动画包市场](https://secrandom.sectl.cn/animations/)

![极光雪夜的全屏效果](docs/themes.jpg)

## 导入极光雪夜

1. 在支持高级动画的 SecRandom 桌面版中选择**全功能**方案，打开 **设置 → 通知设置 → 全屏通知渠道 → 播放**。
2. 把 **动画样式** 设为 **高级动画**，点击 **导入动画包**，选择下载的 `aurora.sranim` 并确认。GitHub 的 **Download ZIP** 包含完整仓库，不能直接导入。
3. 在 **动画主题** 中选中 **极光雪夜**，选择示例数量，点击 **预览全屏效果**。
4. 要在实际抽取时播放，请启用全屏通知渠道，并在显示内容中至少选一项文字。只选图片时使用图片墙。

SecRandom 不预装高级动画主题。同一个动画包可在 Windows、Linux 和 macOS 上使用。Windows 使用 WebView2，macOS 使用系统自带的 WKWebView。Linux 的 X11 会话推荐安装 WebKitGTK 4.1，也可使用 WPE WebKit。播放需要引擎支持在 Worker 中使用离屏画布。

开启低配模式、运行时不可用、主题缺失或播放失败时，SecRandom 会直接显示结果。播放中按 **Esc** 或快速连点三次可提前关闭。

只导入可信来源的动画包。外部脚本在本机离线运行，可以读取允许展示的候选和结果文字。SecRandom 负责抽取，并在外部动画结束后显示正式结果。

再次导入相同 `collectionId` 的包需要确认整包替换。选中外部主题后点击 **移除动画包**，将删除该包的全部主题并清空选择。再次选择主题前，软件会直接显示结果。

## 在浏览器里预览

下载并解压仓库，双击根目录的 [index.html](index.html)。预览页显示「极光雪夜」，使用固定示例名单，可离线运行。

- 选择 1、3、6 或 12 人，点击 **揭晓结果** 或按空格播放。
- 按 **F** 切换全屏。页面会遵循系统的减少动态效果设置。

## 制作动画包

安装 Python 3 后，在仓库根目录运行以下命令即可重新生成示例包。

```powershell
python pack.py example packs/aurora.sranim
```

从 [example/](example/) 开始修改清单和绘制脚本。[制作指南](docs/authoring.md) 介绍包结构、主题标识、绘制接口和测试方法。
