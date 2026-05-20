# Torn Bazaar Builder

A small repository that lets you develop a structured HTML layout locally and export it into Torn-compatible HTML (minified output).

---

## 📦 Usage

Make sure you have [Node.js](https://nodejs.org/en) installed

Run this inside the repository

```bash
npm i
```

Then after making your edits in `src/bazaar.html` run

```bash
npm run build
```

A `dist` folder will be created with a `bazaar.html` and `testEnv.html`. `bazaar.html` should be copied into your bazaar personalization (For me it copies formatting from vscode so I just copy it beforehand into any simple text editor then copy again from there).

To check how the output would look in torn open the `testEnv.html` in your browser.

## 🪛 Contribution

This is a very simple tool I hacked together for myself, it could be waaaaay more sophisticated. If you have the drive to improve this, feel free to drop a PR.
