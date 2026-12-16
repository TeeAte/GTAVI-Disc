# GTA VI · Disc Studio

用于制作 GTA VI 同人收藏碟面和预切标签纸的离线编辑器。用 Chrome 打开 [index.html](index.html) 即可编辑，无需启动服务器。直接打印可从下表选择透明 PNG。

| A1 · 日落双人组 | A2 · 蒙面行动 | A3 · 海滩夕阳 |
| :---: | :---: | :---: |
| ![日落双人组](exports/A-600.png) | ![蒙面行动](exports/A-Robbery-600.png) | ![海滩夕阳](exports/A-Beach-600.png) |
| [PNG](exports/A-600.png) · [设计文件](designs/A.json) | [PNG](exports/A-Robbery-600.png) · [设计文件](designs/A-Robbery.json) | [PNG](exports/A-Beach-600.png) · [设计文件](designs/A-Beach.json) |

## 打印前检查

成品为 2787 × 2787 px、600 DPI、sRGB 透明 PNG。外圆与方图四边相切，四角与中心孔透明。按默认尺寸打印时，将图片宽高都设为 **118 mm**，中心孔为 **23 mm**。120 mm 是光盘直径。

1. 量取标签纸的内径、外径和孔心位置，按实测值修改右侧参数。海滩版人物下巴靠近孔边，扩大内径时请重点检查。
2. 打开安全区和出血预览。青色表示安全区与中轴，粉色表示裁切线，橙色表示出血，灰色表示盘径。辅助线和模拟出血不会进入成品。
3. 用 A4 标签纸时，从纸张左上角量至孔心。默认两孔中心为 (105, 74.25) 和 (105, 222.75) mm，仅作示例。先在普通纸上打印校准 PDF，量取 100 mm 标尺并与标签纸对光比对。
4. 选择实际大小或 100%，关闭适合页面和无边距扩展。已核对数字文件，尚未实物试印。

蒙面和海滩底图均为 2160 像素方图，按当前裁幅计算，有效分辨率分别约为 425 和 392 DPI。文字与矢量标志按输出分辨率渲染。

## 编辑与保存

- 左上角切换三个独立版本。左侧图层从上到下叠放，圆点切换可见性。在单碟预览中拖动图层，右侧可调整位置、缩放、角度、透明度及色调。
- 版权行和平台小字使用 Arial Narrow。换电脑重新导出时请检查字体与换行。查看 [环形字和编号](previews/Rim-Serial.png) 或 [底部小字](previews/PS5-detail.png)。
- 用 Cmd+Z 撤销、Cmd+Shift+Z 重做。刷新或关闭前，分别点击“保存项目”下载所改版本的 JSON。浏览器不会自动覆盖仓库中的设计文件。
- “打开”会把 JSON 载入对应版本。自行导入的图片随 JSON 保存，内置素材由离线包提供。默认导出 PNG，也可选择 SVG、圆盘 PDF、A4 PDF 或校准 PDF。

## 项目维护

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

重新打开编辑器，检查三个版本并按需重新导出 PNG。打包脚本不会更新成品或局部预览。提交改动时请一并保留更新后的 `src/assets.js`，方便检出仓库后直接离线使用。

## 素材与参考

本项目是个人同人设计。碟面的编号、授权及产地文字仅作视觉复刻。PDF 导出使用本地 pdf-lib，详见 [MIT 许可](src/LICENSE.md)。该许可仅适用于该依赖。


- [Rockstar 原画](https://www.rockstargames.com/VI/media/artwork-wallpapers) 提供 Jason_and_Lucia_01 系列，原版选用 3840 方图。下载直链见 assets/sources.txt。[ESRB 评级页](https://www.esrb.org/ratings/41627/grand-theft-auto-vi/) 对应 Rockstar 官网的 esrb.svg。
- Downloads 提供 Jason_and_Lucia_Robbery_square.jpg 和 Jason_and_Lucia_Beach_square.jpg，分别用于蒙面和海滩版。
- [GTA VI 矢量标志](https://commons.wikimedia.org/wiki/File:Grand_Theft_Auto_VI_logo.svg) 与 [Rockstar 标志](https://commons.wikimedia.org/wiki/File:Rockstar_Games_Logo.svg) 来自 Wikimedia Commons。PS、PS5、备用单色 Rockstar 来自 [Simple Icons 16.41.0](https://www.npmjs.com/package/simple-icons/v/16.41.0)。商标和原画归各自权利人所有。
- [GTA V PS5 正面实拍](https://shop.app/products/8061741695075/grand-theft-auto-v-sony-playstation-5-ps5-2022-disc-only?variantId=44347492597859) 是 A 的布局参考，左右分置评级和标题，底部蓝线分隔平台标识。左下采用 [Ultra HD Blu-ray 矢量标志](https://commons.wikimedia.org/wiki/File:Ultra_HD_Blu-ray_(logo).svg)，在编辑器中反白，作为参考碟的装饰元素。实物介质仍为 DVD-R。右下的 PPSA 06196 和 66196-1 均为虚构占位编号。上沿授权与奥地利产地文字仿照参考照片，仅作版式复刻，不代表实际授权或产地。该层可单独调整弧线内缩、字距和字号。版权行使用 2026 和 GTA VI 名称，仿照 GTA V 参考碟编排，未核实 GTA VI 原盘版权行。参考照片未用于成品。

A 的三个版本均按用户标注的 GTA V 北美实碟照片重排 PS5 下方五行英文，第一行使用独立 PS 和 PS5 矢量图层。该段保留参考盘中的 Blu-ray 商标说明，仅用于版式复刻。预览局部见 previews/PS5-detail.png。
