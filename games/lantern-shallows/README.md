# Lantern Shallows

> Dusk lasts for weeks on this unnamed world. Step into the picture, read what lives here, and wake the valley.

A single-file WebGL game. Wade through a bioluminescent alien river valley under a ringed giant, read nine kinds of life to free their light, carry it to the Great Parasol, then take your ship up into the Hesper system and land back on the moon you started from.

There is no build step and no server code: open `index.html` in a browser.

## Play

Open `index.html` in a recent desktop browser with WebGL 2 (it also needs `DecompressionStream`: Chrome or Edge, Safari 16.4+, Firefox 113+). Opening the file directly works; so does any static server:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000/
```

Progress and the graphics setting are kept in the browser's `localStorage`. The page loads its two typefaces from Google Fonts; offline it falls back to system fonts.

### Controls

**On foot**

| Key | Action |
| --- | --- |
| ZQSD / WASD, arrows | walk (Shift to run) |
| Mouse | look (click to capture the pointer) |
| Hold E or left mouse | read a lifeform |
| F | sense what is still unread |
| Space | float jump |
| T, or E beside the ship | take off |
| J | field journal |
| P | photo mode |
| H | hide hints |
| M | sound on or off |
| Esc | pause menu (graphics quality, look speed) |

**Photo mode:** drag to look, move to fly, Space up, C down, H hides the panel. Sliders for lens, dusk to night and exposure; "Wallpaper angle" resets to the opening view; "Save 4K photo" renders at 3840 x 2160.

**In the ship**

| Key | Action |
| --- | --- |
| Mouse | steer toward the pointer |
| Click a world, or 1 to 9 | pulse drive there |
| Space | pulse drive to the world ahead, or drop out of it |
| Z / W, S | throttle up, down |
| Shift | boost |
| E | land (only Vael has a charted landing site) |

Touch devices get an on-screen stick and buttons.

## Technical notes

- One HTML file, about 7.8 MB. Roughly 0.76 MB of it is code and markup; the rest is embedded data (see below).
- WebGL 2 through [three.js](https://threejs.org) (bundled). The application code is bundled and minified in the same file.
- Sound is generated live with the Web Audio API.
- Planet surfaces in the Hesper system are built in the browser from per-world seeds and palettes when you launch.
- The valley is drawn at the device pixel ratio, capped to a pixel budget, and lowers its internal resolution if frames run long.

### What is embedded in `index.html`

This repository is **not** only text code. The HTML file carries binary data as base64:

| Block | What it is |
| --- | --- |
| `d-world` | gzip-compressed binary scene data for the valley (about 4.8 MB) |
| `d-sky` | sky image, JPEG (about 160 KB) |
| `d-planet` | planet texture, WebP (about 180 KB) |
| title poster | JPEG data URI in the title screen `<img>` (about 140 KB) |

## Third-party

- three.js, MIT, Copyright 2010-2026 Three.js Authors. The license header is kept inside `index.html`.
- Fraunces and Karla, SIL Open Font License 1.1, loaded from Google Fonts at runtime and not redistributed here.

## Related

[lantern-shallows-recorder](https://github.com/ChetasLua/lantern-shallows-recorder): the frame-exact recorder and director used to film a playthrough of this game.

## License

MIT, see `LICENSE`.

## Attribution & Mirror Notes

- **Original Creator**: [@ChetasLua](https://github.com/ChetasLua)
- **Original Repository**: [ChetasLua/lantern-shallows](https://github.com/ChetasLua/lantern-shallows)
- **License**: MIT
