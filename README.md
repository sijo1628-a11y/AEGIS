# AEGIS — Offline Cybersecurity Assistant

A self-contained, client-side (no backend, no API keys) HUD-style assistant with
voice I/O and an embedded knowledge base covering cybersecurity, networking,
CLI commands, and programming. Pure HTML/CSS/JS — nothing to build or install.

## Run it locally

Just open `index.html` in a browser. For voice input specifically, some
browsers restrict microphone access on `file://` pages — if the mic button
doesn't work, serve the folder locally instead:

```bash
# from inside the project folder
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages (free)

1. Create a new **public** repo on GitHub (e.g. `aegis-assistant`).
2. Push this folder to it:
   ```bash
   cd cyber-ai-assistant
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
5. GitHub gives you a live URL a minute or two later, in the form:
   `https://<your-username>.github.io/<repo-name>/`

Any future `git push` to `main` redeploys automatically.

## Notes on "offline"

- No backend calls, no API keys, no analytics — the app is 100% client-side.
- Text chat and text-to-speech work fully offline once the page is loaded.
- Speech-to-text (voice input) depends on the browser: Chrome/Edge's
  implementation sends audio off-device to work, so the mic button is
  disabled while `navigator.onLine` is false. Text input is unaffected.
- Fonts (Orbitron / Rajdhani / Share Tech Mono) are loaded from Google
  Fonts in `index.html` for simplicity, since a GitHub Pages site is
  already served over the internet. For a strict offline/local build,
  download those three font families and self-host them via `@font-face`
  in `css/main.css` instead, then remove the `<link>` tags in `index.html`.

## Extending the knowledge base

Every topic file in `js/knowledge/` (`cybersecurity.js`, `networking.js`,
`commands.js`, `programming.js`) is a plain array of objects shaped like:

```js
{
  id: 'unique-slug',
  keywords: ['lowercase', 'trigger', 'phrases'],
  title: 'Display Title',
  content: 'The answer text.',
  examples: ['optional', 'example', 'lines']   // omit or [] if none
}
```

Add more objects to any of those arrays — `brain.js` picks them up
automatically, no other code changes needed. Each file currently ships
with a small starter set (the original plan called for ~80+ cybersecurity
entries alone) so you can grow it at your own pace.

## Project structure

```
cyber-ai-assistant/
├── index.html
├── css/
│   ├── main.css       — layout, design tokens, typography
│   ├── hud.css         — state-label flicker animation
│   └── chat.css        — message bubbles, input bar
├── js/
│   ├── app.js           — wires everything together
│   ├── hud.js            — canvas HUD (rings, core, particles, waveform)
│   ├── chat.js            — chat log rendering, typewriter effect
│   ├── voice.js            — speech recognition + speech synthesis
│   ├── brain.js             — intent detection + response generation
│   ├── memory.js             — localStorage-backed name/preference recall
│   └── knowledge/
│       ├── cybersecurity.js
│       ├── networking.js
│       ├── commands.js
│       ├── programming.js
│       └── identity.js        — creator info, small talk, safety responses
```
