# Starting a new project

## 1. Create the repo

```bash
cd ~/dev && pwd
gh repo create <name> --template theocornell/mvc-skeleton --public --clone
cd <name>
npm install
```

`npm install` is required. `node_modules/` isn't in the template, so ESLint
won't work until you run it.

## 2. Rename things

- [ ] `package.json` → `"name"`
- [ ] `index.html` → `<title>` and `<h1>`
- [ ] `README.md` → rewrite for the new project

## 3. Design before code

- [ ] Fill in `DESIGN.md`: data model, what each layer owns, data flow
- [ ] If I can't explain it on paper, I'm not ready to write it

## 4. Replace the demo

- [ ] Keep `pubsub.js` and its tests
- [ ] Replace the counter in `model.js`, `view.js`, `controller.js`, and `index.html`
- [ ] Replace `tests/model.test.js` with tests for the new Model

## 5. Deploy early

- [ ] Commit and push a "hello world" version
- [ ] Settings → Pages → Deploy from branch → `main` / root
- [ ] Check it at `https://theocornell.github.io/<name>/`
- [ ] Link it from my theocornell.github.io hub

## Habits

- Run `pwd` before `git init` or `git clone`
- Small commits, imperative messages ("Add…", "Fix…")
- Fix ESLint squiggles before refreshing the browser
- `npm test` before every push
