# 制作 SecRandom 全屏通知动画包

复制 [example](../example/) 目录并命名为 `my-pack`。这个目录包含一份[清单](../example/manifest.json)和一个[绘制脚本](../example/aurora.js)。制作新包时，先把 `collectionId` 改成自己的包 ID，再同步修改每个主题 `id` 的前缀，避免导入时覆盖示例包。

## 包结构

动画包采用 ZIP 格式，扩展名可用 `.sranim` 或 `.zip`。打开压缩包时应直接看到 `manifest.json` 和每个主题各自的一个 JS 文件。不要包含外层文件夹、子目录、图片、HTML 或额外文件。所有文件使用 UTF-8。压缩包和解压后总大小各不超过 1 MiB，清单不超过 16 KiB，每个脚本不超过 256 KiB。

```json
{
  "formatVersion": 1,
  "collectionId": "example.festival",
  "themes": [
    {
      "id": "example.festival.aurora",
      "name": "极光雪夜",
      "version": "1.0.0",
      "description": "雪峰之上，极光随风掠过夜空，星光聚拢后揭晓结果",
      "renderer": "aurora.js"
    }
  ]
}
```

- `formatVersion` 固定为数字 1。`themes` 可含 1 至 12 个主题。
- `collectionId` 最多 80 个字符，至少两段，以点分隔。每段以小写英文字母开头，仅含小写英文字母、数字和连字符，每段最多 31 个字符。首段避开内置的 `secrandom` 和 Windows 设备名（例如 `con`、`nul`、`com1`、`lpt1`）。
- `id` 是包 ID 加一个点和一个主题段。每个主题 ID 必须唯一，升级时保持稳定。`name` 最长 60，`version` 最长 24，可选的 `description` 最长 180，均使用单行文字。
- `renderer` 是脚本文件名，扩展名为 `.js`，主文件名由 1 至 64 个英文字母、数字、下划线或连字符组成。同一包内的文件名忽略大小写后也要唯一。

## 绘制接口

脚本在独立 Worker 中运行，用 OffscreenCanvas 的 2D 上下文绘制，不依赖 DOM、外部页面或网络。注册名是主题 ID 最后一段。下面是一份可替换 `aurora.js` 的最小示例。

```js
SecRandomThemes.register('aurora', (width, height, pool, label) => {
    const { grid, type, smooth } = SecRandomThemes;
    return (ctx, t, p, results) => {
        ctx.fillStyle = '#09233c';
        ctx.fillRect(0, 0, width, height);
        ctx.translate(width / 2, height / 2);
        const font = '"Microsoft YaHei", sans-serif';
        if (!results.length) {
            const candidate = pool[Math.floor(t * 3) % Math.max(1, pool.length)] || label;
            type(ctx, candidate, 0, 0, height * .1, width * .8, font, '#8ceaff');
            return;
        }
        ctx.globalAlpha = smooth(0, .7, p);
        grid(results.length, width * .86, height * .62, 3, (i, x, y, w, h) => {
            type(ctx, results[i], x, y, Math.min(h * .55, height * .15), w * .9, font, '#fff');
        });
    };
});
```

画布尺寸变化时会重新调用工厂。`width` 和 `height` 是画布像素尺寸，`pool` 是最多 256 条候选展示文字，可能为空，`label` 是抽取类型文案。每帧从左上角原点开始绘制，宿主负责保存和恢复绘图状态。

`t` 是场景开始后的秒数。等待时 `p = 0`，`results` 为空。真实抽取提交成功后，宿主才传入完整结果文字数组，`p` 从 0 增至 1。按数组原顺序显示所有结果，保留同名项。最后一帧必须显示完整结果。减少动态效果时进度可直接跳到 1。画布顶部和底部要给倒计时、剩余数量和关闭提示留出空间。

[stage.js](../preview/stage.js) 提供 `grid` 居中排版、`type` 自适应文字、`smooth` 缓动、`noise` 固定种子装饰和 `layer` 缓存静态图层等工具。宿主管理帧循环、关闭和超时，主题无需自行创建定时器。

## 打包和测试

在仓库根目录执行以下命令。打包工具会把清单和源目录下所有 `.js` 文件放到压缩包根目录。请删除未在清单中声明的脚本。

```powershell
python pack.py my-pack packs/my-pack.sranim
```

1. 在 SecRandom 中打开 **设置 → 通知设置 → 全屏通知渠道 → 播放**，选择 **高级动画**，导入 `packs/my-pack.sranim`。
2. 选择新主题，用 **预览全屏效果** 分别检查 1、2、4、9 条结果。确认长名字、同名项和多行布局都能看清，画面不会遮挡倒计时或关闭提示。
3. 修改脚本后重新打包，导入并确认替换，再次预览。一个包包含多个主题时，请逐个检查。

仓库的 [浏览器预览页](../index.html) 直接加载 `example/aurora.js` 和三套内置主题。它不会读取新打包的文件。要检查导入、运行和结果展示，请使用软件内的全屏预览。
