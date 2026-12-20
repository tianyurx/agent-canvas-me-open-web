# Buyer Desk

[Open the independent buyer site](https://agent-canvas-buyer-desk.pages.dev/)

From this directory run `node assemble.mjs`. This copies the shared browser runtime, evidence policy, styles and sample data from the parent, then builds the Worker at `dist/server/index.js`. Node 24 was used for testing. No API key is needed to build. To preview the browser app, serve `public/` on a different local port with `python3 -m http.server 8020 --bind 127.0.0.1 --directory public`.

The buyer origin requests consent before reading the demonstration site's manifest and calling two public actions. This direct bridge check requires no model. In live mode the Guide agent delegates to the remote network, with its own consent check. The remote detail must agree with the sample before the page shows a recommendation. No order or payment tools are present. The Worker sets cross-origin read access only on public discovery files.

## Cloudflare Pages

The public site uses static files from the frozen browser build. From a clean checkout, run these commands inside `buyer-desk/` to prepare a separate upload directory. The Worker bundle is unused on Pages.

```sh
node assemble.mjs
mkdir -p dist/pages
cp -R public/. dist/pages/
cp pages/_headers pages/404.html dist/pages/
```

Upload only `dist/pages/` to the existing Cloudflare Pages project `agent-canvas-buyer-desk` on branch `main`. Keep the hidden `.well-known/` directory. The headers expose the discovery files for cross-origin reads. The top-level 404 file prevents missing assets from returning the app shell.
