# Nexus Homepage

## 🛠️ Setup for development

1. Install node
2. Install packages: `npm install`
3. Hot module reload for development: `npm run dev`

## 🖥️ Production preview

1. Build project: `npm run build`
2. Run preview version: `npm run preview`
3. The build project is located in the `dist` folder

## 🚀 Manual deployment

1. Checkout main branch
1. Build project: `npm run build`
1. Deploy to Github Pages: `npm run deploy`

## 🚀 Deployment via GitHub Actions

Run the `Deploy` workflow manually (Actions tab) on `main`. It lints, builds and publishes `dist` to the `gh-pages` branch.

## 🧪 Screenshot tests

Playwright (Chromium) compares screenshots of key pages (desktop and mobile) against the baselines in `e2e/__screenshots__`.

1. Install the browser once: `npx playwright install chromium`
2. Run the tests: `npm run test:e2e` (builds the project and starts the preview automatically)
3. After intended visual changes update the baselines: `npm run test:e2e:update` and commit them

The baselines are created on Windows, the `PR` workflow runs on `windows-latest`. Lint (`npm run lint`), type check and build run in the same workflow; a Playwright report is uploaded as artifact on failures.
