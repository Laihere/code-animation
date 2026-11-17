# Code Animation

Small animations written from scratch in code, in more than one language, each running live in
the browser with its code shown underneath. By Muhd Lai Razi Muhd Silmi, with AI assistance
(Claude by Anthropic).

Live site: https://laihere.github.io/code-animation/

## Animations

| # | Animation | Status | Languages |
|---|---|---|---|
| 1 | Sunset | Live | JavaScript |
| 2 | Sunrise | Planned | JavaScript |
| 3 | Night sky | Planned | JavaScript, Python |
| 4 | Falling star | Planned | JavaScript, Python |
| 5 | Ink mountains | Planned | JavaScript |

## Use the code

Everything here is under the [MIT licence](LICENSE): copy, change and share it freely, keeping the
copyright line. Each sketch is a single file that draws on the first `<canvas>` on the page:

```html
<!doctype html>
<html>
<body style="margin: 0">
  <canvas style="display: block; width: 100vw; height: 100vh"></canvas>
  <script src="sketch.js"></script>
</body>
</html>
```

## Layout

```
src/animations/<name>/index.md    page text and settings (title, status, what it teaches)
src/animations/<name>/sketch.js   the animation itself (sketch.py for Python versions)
src/_includes/                    page templates (base, animation page)
src/index.njk, src/about.md       gallery and About page
src/assets/                       styles and page controls (play/pause, copy)
tests/                            checks run before every deploy
```

## Adding an animation

1. Make `src/animations/<name>/` with an `index.md`. Copy the front matter from `sunset/index.md`.
   While it's being written, use `status: planned` and `permalink: false` (shows as "Coming soon").
2. Write `sketch.js` in the same folder. Start with the copyright line, draw on
   `document.querySelector("canvas")`, and check `canvas.dataset.paused` in the loop so the Pause
   button works.
3. Switch to `status: live`, remove `permalink: false`, and add `alt`, `sketch` and `learn`.

## Run it locally

Requires Node.js 18 or newer.

```sh
npm install
npm start      # preview at http://localhost:8080
npm test       # the same checks GitHub Actions runs
```

Pushing to `main` builds the site and deploys it to GitHub Pages (Settings → Pages → Source:
GitHub Actions).
