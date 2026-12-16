[简体中文](README.md)　/　**English**

# GTA VI · Disc Label Recreation

Three fan-made disc labels and an offline editor for personal collections. The project contains no game software or playable game data.

[Edit a label](#edit-a-label) · [Print settings](#print-settings) · [Maintenance](#maintenance) · [Credits](#assets-and-references) · [Rights](#rights-and-permissions)

## Choose a design

Open a **PNG** for printing or download the **JSON** to edit the layers.

| A1 · Sunset Duo | A2 · Masked Robbery | A3 · Beach Sunset |
| :---: | :---: | :---: |
| ![Sunset Duo](exports/A-600.png) | ![Masked Robbery](exports/A-Robbery-600.png) | ![Beach Sunset](exports/A-Beach-600.png) |
| [PNG](exports/A-600.png) · [JSON](designs/A.json) | [PNG](exports/A-Robbery-600.png) · [JSON](designs/A-Robbery.json) | [PNG](exports/A-Beach-600.png) · [JSON](designs/A-Beach.json) |

## Edit a label

Download or clone the repository and open [index.html](index.html) in Chrome. The editor runs offline without a server. The interface uses Chinese labels.

1. Switch between the three independent designs in the upper-left corner. The left panel lists layers from front to back. Click a dot to toggle visibility. Drag layers in the single-disc preview and adjust position, scale, rotation, opacity, and color in the right panel.
2. The copyright and platform text use Arial Narrow. Check fonts and line breaks before exporting on another computer. Compare the [rim text and serial numbers](previews/Rim-Serial.png) and [platform fine print](previews/PS5-detail.png).
3. Press **Cmd+Z** to undo and **Cmd+Shift+Z** to redo. Before refreshing or closing the editor, select each modified design and click **保存项目** (Save Project) to download its JSON file. The browser leaves the repository files unchanged.
4. Click **打开** (Open) to load a JSON file into its matching design. The JSON stores imported images. The offline bundle supplies built-in assets. PNG is the default export format. Other options include SVG, a single-disc PDF, an A4 PDF, and a calibration PDF.

## Print settings

**Print at 118 × 118 mm using 100% scale.** The circle touches all four edges. The corners and center hole are transparent.

| Disc diameter | Print diameter | Center hole | PNG dimensions | Output |
| --- | --- | --- | --- | --- |
| 120 mm | 118 mm | 23 mm | 2787 × 2787 px | 600 DPI · sRGB |

1. Measure the inner diameter, outer diameter, and hole position on your label stock. Enter the measurements in the right panel. In the beach layout, check the clearance around the characters’ chins if you enlarge the hole.
2. Enable the safe area and bleed previews. Cyan marks the safe area and centerlines, pink the cut lines, orange the bleed, and gray the physical disc edge. Guides and simulated bleed are excluded from exports.
3. For A4 sheets, measure each hole center from the top-left corner of the sheet. The default centers of (105, 74.25) and (105, 222.75) mm are examples. Print the calibration PDF on plain paper, measure the 100 mm scale, then hold the print and label sheet together against a light to check alignment.
4. Choose **Actual size** or **100%**. Disable fit-to-page scaling and borderless expansion. The digital files have been checked. A physical test print is still pending.

The A2 and A3 backgrounds are 2160 × 2160 pixels. At the current crop, their effective resolutions are approximately 425 and 392 DPI, respectively. Text and vector logos render at the selected output resolution.

## Maintenance

<details>
<summary>Project files and offline build</summary>

| Path | Contents |
| --- | --- |
| [assets/](assets/) | Backgrounds, vector logos, [reference photo](assets/5View.png), and [source URLs](assets/sources.txt) |
| [designs/](designs/) | Three editable JSON presets |
| [exports/](exports/) | Three printable PNGs |
| [previews/](previews/) | Close-ups for visual inspection |
| [src/app.js](src/app.js) · [src/style.css](src/style.css) | Editor controls, layout in millimeters, rendering, exports, and interface styles |
| [src/pack.py](src/pack.py) · [src/assets.js](src/assets.js) | Build script and offline bundle loaded by the browser |

Rebuild the bundle only after changing built-in JPGs, SVGs, or presets. Keep the three JSON filenames shown above. With Python 3 and ImageMagick’s `identify` command available, run the following from the project root.

```sh
python3 src/pack.py
```

Reopen the editor, check all three designs, and export updated PNGs as needed. The script leaves print files and close-ups unchanged. Offline use depends on the updated `src/assets.js`. Review its embedded assets before publication.

</details>

## Assets and references

**Game artwork**

A1 uses `Jason_and_Lucia_01_tablet.jpg` from [Rockstar’s artwork gallery](https://www.rockstargames.com/VI/media/artwork-wallpapers). A2 and A3 use the locally supplied `Jason_and_Lucia_Robbery_square.jpg` and `Jason_and_Lucia_Beach_square.jpg`, respectively. See [recorded source URLs](assets/sources.txt).

**Game and brand logos**

The [GTA VI logo](https://commons.wikimedia.org/wiki/File:Grand_Theft_Auto_VI_logo.svg) and [Rockstar logo](https://commons.wikimedia.org/wiki/File:Rockstar_Games_Logo.svg) come from Wikimedia Commons. The PlayStation, PS5, and monochrome Rockstar icons come from [Simple Icons 16.41.0](https://www.npmjs.com/package/simple-icons/v/16.41.0).

**Rating and media marks**

Rockstar’s website supplied `esrb.svg`. See the [ESRB rating page](https://www.esrb.org/ratings/41627/grand-theft-auto-vi/). The editor displays the [Ultra HD Blu-ray logo](https://commons.wikimedia.org/wiki/File:Ultra_HD_Blu-ray_(logo).svg) from Wikimedia Commons in white. The label dimensions are for DVD-R media.

**Disc photo and typography**

This [photo of the North American GTA V PS5 disc](https://shop.app/products/8061741695075/grand-theft-auto-v-sony-playstation-5-ps5-2022-disc-only?variantId=44347492597859) guided logo placement, the three copyright lines, and the five lines of platform text. The photo is stored as `assets/5View.png` and does not appear in the finished designs. The rim text was changed to “Manufactured in China.” The actual country of manufacture has not been verified.

## Rights and permissions

This independent project has no affiliation with Rockstar Games, Take-Two Interactive, Sony Interactive Entertainment, the ESRB, or the Blu-ray Disc Association. None of these organizations has licensed, endorsed, or sponsored it. It grants no rights to third-party artwork, logos, or trademarks.

- **Disc mockups.** All three designs are intended for personal collections. The identifiers `PPSA 06196` and `66196-1` are fictional. The licensing text around the rim, country of manufacture, copyright year, rating icon, and media logos are design elements. They establish no provenance, authorization, rating, or certification for a physical disc. Please do not sell, display, or distribute these designs as genuine games, official packaging, or licensed merchandise.

- **Third-party materials.** The respective rights holders retain their rights to game titles, characters, artwork, trademarks, rating symbols, media logos, and photographs. The [asset credits](#assets-and-references) document sources. Attribution, personal use, and free sharing do not automatically grant permission to reproduce, adapt, or redistribute these materials. Review the applicable terms, including [Section 2 of the Take-Two Terms of Service](https://www.take2games.com/legal/en-US/) and the [ESRB Website Use Agreement](https://www.esrb.org/terms-of-use/).

- **Code and dependencies.** The original code and layouts have no open-source license. Public access alone does not grant permission to copy, modify, or distribute them beyond what applicable law or platform terms allow. See [GitHub’s repository licensing guide](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository). The included [MIT license](src/LICENSE.md) applies only to pdf-lib. The editor uses locally installed fonts and includes no font files.

- **Rights inquiries.** To request a credit correction or removal, use GitHub Issues if enabled or the maintainer’s published contact details. Include the file path, a link to the original work, and the action you request. Keep identity documents and sensitive information out of public discussions.

> **The full project includes third-party originals and printable designs. Permission to redistribute those files publicly has not been confirmed.** To publish just the editor, prepare a separate copy with your own artwork.

<details>
<summary>Before publishing a public copy</summary>

1. Check the license for each image and logo in `assets/`, including the reference photo `5View.png`. Remove or replace materials whose redistribution rights you cannot confirm.
2. Inspect the layers, text, and `extra` field in `designs/*.json`. Imported images may be embedded as Base64 data. After replacing assets, run `python3 src/pack.py` to rebuild `src/assets.js`, which also embeds artwork and logos.
3. Regenerate or remove the files in `exports/` and `previews/` and the gallery images. Review both README files, release attachments, and screenshots. Reopen the editor and check that all three presets load.
4. Review the full history of the branch you plan to publish. The initial commit contains these materials. Deleting working files or adding a `.gitignore` leaves earlier versions intact. For a fresh public repository, keep the original local repository, copy only reviewed files into a new directory, and initialize Git there. Leave the original `.git/` directory behind.

</details>
