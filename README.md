# anno-paper

**Warm Even in Winter** 的 1-bit 墨纸主题站（纸面版）—— 独立仓库、独立部署。

- 线上：https://yuhuang6009.github.io/anno-paper/
- 主站（暖色首页）：https://yuhuang6009.github.io/warm-even-in-winter/
- 入口：主站首页左上「冬だが暖かい」；本站 masthead 里 **HUANG YU** wordmark 回本站首页（`#/`），旁边的 **← back** 回主站

白纸黑墨（深色模式反转）的 1-bit 像素风：白纸上没有灰色，明暗全靠抖动图案；字体自托管（Silkscreen / Pixelify Sans / IBM Plex Mono / Jersey 15），无构建、无依赖。

## 页面

| 路由 | 说明 |
| --- | --- |
| `#/` | 首页：像素头像卡 + NOW 盒 + 长沙实时天气像素天空（Open-Meteo）+ 可交互时间线（像素小猫沿时间线走、雨雪打伞、夜里打盹、节气节日拿饺子/月饼）+ 目录 |
| `#/about` | About：自我介绍 |
| `#/reading` | Watching：动漫架（英文名 + 日文原名 + 制作 + 一句感想） |
| `#/music` | Music index：三栏歌单 + On repeat（沿用 Kitchen index 的 `kitchen-grid` / `kitchen-group` / `kitchen-favorite` 样式） |
| `#/work` | Chapters：时间线章节详情 |

**语言**：masthead 里 **EN / CN** 切换（跟 `← back` 同款像素小字）。默认 EN；`?lang=zh` 可直接预览中文；选择记在 localStorage，切换时同步 `<html lang>`。中文措辞全在 `data.js` 的 `window.I18N.zh`（键是英文原文，词典里没有的字符串原样显示——专有名词如番名、歌名、人名、厂牌就留英文）。

## 文件

- `index.html` —— 五个 view + 脚本引用
- `data.js` —— **所有个人内容**（改内容只改这里）：NOW 四行、时间线 `LIFE`（chapters `limbs` + 每章 `page` 详情 / habits `vines` / personal bests `marks`）、`reading` 动漫架、`music` 歌单、头像位图 `avatar.rows`（64×64，# 为墨）、小猫 `walker`（2 帧走路 + 眨眼 `eye` + 节日道具 `props` + 雨伞）、`occasions` 节气节日、天气坐标 `weather`、`links` 社交（Email / GitHub / X）、`homeHref`（← back 的目标）、中文词典 `window.I18N.zh`
- `script.js` —— 渲染 + 时间线 SVG + 小猫状态机 + hash 路由 + 暗色切换
- `weather.js` —— 天空（Open-Meteo WMO 天气码 → Canvas 1-bit 像素天气）
- `styles.css` / `fonts/` —— 样式与自托管字体（OFL）
- `LICENSE` —— MIT（见下）

## 本地预览

无构建、无依赖，任意静态服务器即可：

```bash
python -m http.server 8010
# 打开 http://localhost:8010/
```

预览参数：`?weather=rain|drizzle|heavy-rain|snow|heavy-snow|storm|fog|cloudy|overcast|clear-night`、`?day=2026-12-22`（冬至：NOW 多一行 Today、小猫拿饺子）、`?lang=zh`（中文）。

## 部署

GitHub Pages：Settings → Pages → Deploy from a branch → `main` / `/ (root)`（纯静态，无需 workflow）。

## 署名 / License

- 设计基于 [xinrui-z.github.io](https://github.com/xinrui-z/xinrui-z.github.io) by Xinrui Zhou（MIT，© 2026 Xinrui Zhou）；`LICENSE` 保留原协议，`fonts/OFL.txt` 为字体协议
- 参考站要求的 credit：`Design based on xinrui-z.github.io by Xinrui Zhou (https://github.com/xinrui-z/xinrui-z.github.io)`（页脚已有 credit 行）
- 头像位图（由主站二次元头像转 1-bit 线稿）、像素小猫 walker、时间线 / 动漫 / 歌单等文字与数据为本仓库自有内容
- 参考站的 Kitchen 灶台动画（stove.js）与 Visitors 点阵 globe 未搬入
