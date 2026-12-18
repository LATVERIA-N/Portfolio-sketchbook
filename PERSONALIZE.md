# PERSONALIZE.md: every place that holds personal content

Use this map when the portfolio needs an update.

## 1. Text and links (code)

| File | What it holds |
|---|---|
| `src/config/portfolio.js` | **The main file.** Name, tagline, motto, links, door-sign words, projects, award cards, journey, skills, contact barrels |
| `src/components/canvas/rooms/Studio/contentData.js` | Screens in the Experience room (TVs, monitors, phones) |
| `index.html` | `<title>`, meta description, author, keywords, Open Graph/Twitter tags, and the hidden `#seo-content` block |
| `src/hooks/useDocumentMeta.js` | Page title and description per room |
| `src/components/ui/ScreenReaderOverlay.jsx` | Accessibility text |
| `src/components/canvas/corridor/CorridorDecorations.jsx` | Words in the two picture frames (search `signature:`) |
| `src/config/texturePreloadList.js` | File names of every image that is preloaded. Update it when an image is added, renamed or removed |
| `LICENSE` | Content copyright line. **Keep ITom's MIT notice** |

Room ids `gallery`, `studio`, `about` and `contact` are internal and must not change. To rename a room, edit `ROOM_NAMES` in `portfolio.js`.

### Links
`LINKS` in `portfolio.js` hides anything left as `''` or `[]`. `email` and `github` are lists: with one entry the barrel opens it directly, with several it shows a list to pick from.

## 2. Images with personal content (`public/`)

Most textures have a **pencil-sketch** version (`name.webp`) and a **painted** version (`name_painted.webp`) that is revealed on hover.

| Image | Size | What it is |
|---|---|---|
| `textures/corridor/avatar_anim/1.webp` … `9.webp` | 1024×1024, transparent | Full-body avatar in the corridor (9 frames) |
| `textures/entrance/avatar_window.webp` | 1024×1024, transparent | Upper body in the entrance window |
| `textures/about/awatarnachmurce.webp` | 1781×890, transparent | Avatar behind a cloud, About room intro |
| `favico.png` | 256×256 | Round face icon |
| `og-image.webp` | 1200×630 | Link-preview image |
| `textures/gallery/{pike,umb,navica}przod.webp` + `_painted` | 1024×2048 | Project cards. Art window: `x=56, y=614, w=912, h=1290` |
| `textures/gallery/<tech>logo.webp` + `_painted` | 256×256, transparent | Tech logos on the back of the cards (4 per project) |
| `textures/studio/tvfront_*.webp` + `_painted` | 2048×1024 / 1720×860 | TV screens. Blank frames: `tv_front.webp` (215,123,1280,666), `tv_front_painted.webp` (172,103,1100,576) |
| `textures/studio/monitorfront_cert*.webp` + `_painted` | 1024×512 / 2048×1024 | Certification monitors. Blank frames: `monitor_front.webp` (44,39,936,414), `monitor_front_painted.webp` (72,67,1833,773) |
| `textures/studio/phonefront_prof*.webp` + `_painted` | 1024×2048 / 512×1024 | Focus-area phones. Blank frames: `phone_front.webp` (53,198,914,1651), `phone_front_painted.webp` (20,92,449,824) |
| `textures/about/a4_{cert,win,edu}*.webp` | 600×848 | Images that open from the CERTS, IMPACT and STUDIES cards |
| `textures/about/uowyspa.webp`, `freelancewyspa.webp` | 1372×686, 1351×675, transparent | Journey islands ("LTIM", "HEXAWARE") |
| `textures/about/<skill>{duzy,sredni,maly}balon.webp` + `_painted` | 512×1024 + painted sizes | Skill balloons (large, medium, small) |
| `textures/corridor/doors/drzwisocial.webp` + `_painted` | 1024×2048 | Experience door with stickers ("CI / CD", "5 YRS", "CERTS × 5") |

After any change, run `npm run build`, then `npm run dev` to check every room.
