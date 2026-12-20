# Buyer Desk

[Open the independent buyer site](https://buyer-desk-agent-canvas.humbletomato3.chatgpt.site/)

From this directory run `node assemble.mjs`. This copies the shared browser runtime, evidence policy, styles and sample data from the parent, then builds the Worker at `dist/server/index.js`. Node 24 was used for testing. No API key is needed to build. To preview the browser app, serve `public/` on a different local port with `python3 -m http.server 8020 --bind 127.0.0.1 --directory public`.

The buyer origin requests consent before reading the demonstration site's manifest and calling two public actions. This direct bridge check requires no model. In live mode the Guide agent delegates to the remote network, with its own consent check. The remote detail must agree with the sample before the page shows a recommendation. No order or payment tools are present. The Worker sets cross-origin read access only on public discovery files.
