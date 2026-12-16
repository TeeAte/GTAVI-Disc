**简体中文**　/　[English](README.en.md)

# GTA VI · 碟面复原

三款个人收藏用的同人碟面，附离线标签编辑器。项目不含游戏程序或可运行的游戏数据。

[编辑碟面](#编辑碟面) · [打印设置](#打印设置) · [项目维护](#项目维护) · [素材来源](#素材与参考) · [版权说明](#版权与使用范围)

## 选择碟面

直接打印可选 **PNG**，需要调整图层可下载 **JSON**。

| A1 · 日落双人组 | A2 · 蒙面行动 | A3 · 海滩夕阳 |
| :---: | :---: | :---: |
| ![日落双人组](exports/A-600.png) | ![蒙面行动](exports/A-Robbery-600.png) | ![海滩夕阳](exports/A-Beach-600.png) |
| [PNG](exports/A-600.png) · [JSON](designs/A.json) | [PNG](exports/A-Robbery-600.png) · [JSON](designs/A-Robbery.json) | [PNG](exports/A-Beach-600.png) · [JSON](designs/A-Beach.json) |

## 编辑碟面

下载或克隆仓库，在 Chrome 中打开本地的 [index.html](index.html)。编辑器可离线运行，无需启动服务器。

1. 左上角切换三个独立版本。左侧图层从上到下叠放，圆点切换可见性。在单碟预览中拖动图层，右侧可调整位置、缩放、角度、透明度及色调。
2. 版权行和平台小字使用 Arial Narrow。换电脑重新导出时请检查字体与换行。查看 [环形字和编号](previews/Rim-Serial.png) 或 [底部小字](previews/PS5-detail.png)。
3. 用 Cmd+Z 撤销、Cmd+Shift+Z 重做。刷新或关闭前，分别点击“保存项目”下载所改版本的 JSON。浏览器不会自动覆盖仓库中的设计文件。
4. “打开”会把 JSON 载入对应版本。自行导入的图片随 JSON 保存，内置素材由离线包提供。默认导出 PNG，也可选择 SVG、圆盘 PDF、A4 PDF 或校准 PDF。

## 打印设置

**将图片宽高均设为 118 mm，按 100% 实际大小打印。** 外圆与方图四边相切，四角和中心孔透明。

| 光盘直径 | 打印外径 | 中心孔直径 | PNG 尺寸 | 输出规格 |
| --- | --- | --- | --- | --- |
| 120 mm | 118 mm | 23 mm | 2787 × 2787 px | 600 DPI · sRGB |

1. 量取标签纸的内径、外径和孔心位置，按实测值修改右侧参数。海滩版人物下巴靠近孔边，扩大内径时请重点检查。
2. 打开安全区和出血预览。青色表示安全区与中轴，粉色表示裁切线，橙色表示出血，灰色表示盘径。辅助线和模拟出血不会进入成品。
3. 用 A4 标签纸时，从纸张左上角量至孔心。默认两孔中心为 (105, 74.25) 和 (105, 222.75) mm，仅作示例。先在普通纸上打印校准 PDF，量取 100 mm 标尺并与标签纸对光比对。
4. 选择实际大小或 100%，关闭适合页面和无边距扩展。已核对数字文件，尚未实物试印。

蒙面和海滩底图均为 2160 像素方图，按当前裁幅计算，有效分辨率分别约为 425 和 392 DPI。文字与矢量标志按输出分辨率渲染。

## 项目维护

<details>
<summary>查看目录结构与离线打包步骤</summary>

| 路径 | 内容 |
| --- | --- |
| [assets/](assets/) | 背景、矢量标志、[实碟参考图](assets/5View.png)和[下载记录](assets/sources.txt) |
| [designs/](designs/) | 三套可编辑的 JSON 预设 |
| [exports/](exports/) | 三张印刷用 PNG |
| [previews/](previews/) | 局部放大图，仅供检查 |
| [src/app.js](src/app.js) · [src/style.css](src/style.css) | 编辑器、毫米排版、渲染与导出逻辑、界面样式 |
| [src/pack.py](src/pack.py) · [src/assets.js](src/assets.js) | 打包脚本和浏览器直接加载的离线包 |

仅在更新内置 JPG、SVG 或预设时需要重新打包。保留表中的三个 JSON 文件名，确保 Python 3 和 ImageMagick 的 `identify` 命令可用，在项目根目录运行

```sh
python3 src/pack.py
```

重新打开编辑器，检查三个版本并按需重新导出 PNG。打包脚本不会更新成品或局部预览。离线运行依赖更新后的 `src/assets.js`，公开前需同时核验包内素材。

</details>

## 素材与参考

**游戏原画**

[Rockstar 官方图库](https://www.rockstargames.com/VI/media/artwork-wallpapers) 的 `Jason_and_Lucia_01_tablet.jpg` 用于 A1。A2 和 A3 使用本地提供的 `Jason_and_Lucia_Robbery_square.jpg` 和 `Jason_and_Lucia_Beach_square.jpg`。部分原始链接见[下载记录](assets/sources.txt)。

**游戏与品牌标志**

Wikimedia Commons 的 [GTA VI 标志](https://commons.wikimedia.org/wiki/File:Grand_Theft_Auto_VI_logo.svg) 和 [Rockstar 标志](https://commons.wikimedia.org/wiki/File:Rockstar_Games_Logo.svg)。PlayStation、PS5 和单色 Rockstar 图形取自 [Simple Icons 16.41.0](https://www.npmjs.com/package/simple-icons/v/16.41.0)。

**评级及介质标志**

`esrb.svg` 取自 Rockstar 网站，参见 [ESRB 游戏评级页](https://www.esrb.org/ratings/41627/grand-theft-auto-vi/)。[Ultra HD Blu-ray 标志](https://commons.wikimedia.org/wiki/File:Ultra_HD_Blu-ray_(logo).svg) 来自 Wikimedia Commons，编辑器中以白色显示。实际标签按 DVD-R 尺寸设计。

**实碟照片与文字**

[GTA V 北美版 PS5 实碟照片](https://shop.app/products/8061741695075/grand-theft-auto-v-sony-playstation-5-ps5-2022-disc-only?variantId=44347492597859) 用于对照标志位置、三行版权字及底部五行小字。照片保存在 `assets/5View.png`，未嵌入成品。环形文字中的 “Manufactured in China.” 为自行修改，未核实实际产地。

## 版权与使用范围

本项目由个人独立制作，与 Rockstar Games、Take-Two Interactive、Sony Interactive Entertainment、ESRB 及 Blu-ray Disc Association 无隶属关系，未获上述机构的官方授权、认可或赞助。

- **碟面示意**　三个版本仅为个人收藏设计。图中的 `PPSA 06196` 和 `66196-1` 是虚构编号。环形授权文字、产地、版权年份、评级及介质标志用于模拟排版，不证明实物来源、官方授权、评级或介质认证。请勿将成品冒充正版游戏、官方包装或授权商品销售、展示或分发。

- **第三方素材**　游戏名称、角色、原画、商标、评级图标、介质标志及实拍照片的权利归各自权利人。[素材来源](#素材与参考)用于注明出处，不能代替转载、改编或再分发许可。个人收藏、免费分享和标注作者都不自动取得这些权利。使用前请核对适用条款，包括 [Take-Two 服务条款第 2 节](https://www.take2games.com/legal/en-US/) 和 [ESRB 使用条款](https://www.esrb.org/terms-of-use/)。

- **代码与依赖**　仓库尚未为原创代码或排版授予开源许可。公开可见不等于可以任意复制、修改或分发，平台条款及适用法律另有规定的情形除外。详见 [GitHub 仓库许可说明](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)。[MIT 许可](src/LICENSE.md) 仅适用于随附的 pdf-lib。编辑器调用本机字体，未附带字体文件。

- **权利反馈**　如需更正署名或请求移除内容，请通过仓库 Issues（如已启用）或维护者公开的联系方式提供文件路径、原作链接及具体诉求。请勿在公开讨论中提交身份证件或其他敏感材料。

> **当前完整版本含第三方原图和可打印成品，尚未确认这些文件的公开再分发许可。** 若只计划公开编辑器，建议在独立目录中准备使用自有素材的版本，完成以下检查后再发布。

<details>
<summary>公开发布前检查</summary>

1. 核对 `assets/` 中每张图片和标志的许可，包括仅用于对照的 `5View.png`。未确认可公开分发的文件应移出公开版本或换为有授权的素材。
2. 检查 `designs/*.json` 的图层、文字和 `extra` 字段。导入图片可能以 Base64 存入项目。替换后运行 `python3 src/pack.py` 重建 `src/assets.js`，该文件也嵌入了原图与标志。
3. 重新生成或移除 `exports/`、`previews/` 及顶部展示图，核对 README、发布附件与截图。重新打开编辑器，确认三个预设能正常加载。
4. 检查待发布分支的完整历史。原始提交已包含上述素材，删除工作区文件或新增 `.gitignore` 不会移除旧版本。若采用新的公开仓库，只复制已核验文件并重新初始化，保留本地原仓库，不复制其 `.git/`。

</details>
