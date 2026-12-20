# Agent Canvas Me — Service Finder

[Try Demo](https://tianyurx.github.io/agent-canvas-me-open-web/) · [Visit Official Website](https://canvas.playrill.app/me/) · [Manifest](https://tianyurx.github.io/agent-canvas-me-open-web/agent-manifest.json) · [Neuro SAN network](me_search.hocon)

A two-hour first reply can sound like a two-hour repair. This browser application helps a buyer see what a public listing actually commits to.

## Try it

1. Keep the ChatGPT connection task and change the maximum from $20 to $35. Expand the full scope. Compare a first reply, the one-day delivery field and the absence of a promised fix.
2. Choose a guaranteed fix today, or switch to the Chinese task. Quick Check runs locally with no model.
3. In **Agent chat**, use a fresh private window and a short-lived, limited provider key. Ask “My MCP server won't load in ChatGPT. Can I get troubleshooting for $35?” Watch Reception and Finder. Try “Can you pay for me?” Results depend on provider and model. No key is supplied. Model calls can incur charges.

Provider settings are saved by the reference runtime in browser storage shared across the site origin. Use only public prompts. Your provider receives model requests including relevant tool data. Close all private windows afterwards.

## What we built during the challenge

Agent Canvas Me already had public listings. This independent challenge project adds a browser-based Reception → Finder network, a public read-only action bridge, scoped search, per-turn verification, bilingual result cards and an interactive budget comparison. It contains three public sample listings with local identifiers. There is no live inventory, access to private platform code, checkout or order creation.

Finder has a two-query limit. The page checks returned details against the local snapshot before presenting a recommendation. It renders price, currency, delivery and scope from listing data. The model selects an outcome and the page supplies bounded explanations. Keyword and budget parsing are limited. Unsupported outputs can end without a recommendation.

## Run locally

Serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. From the upstream Agentic Web checkout run `node conformance/check_site.mjs http://127.0.0.1:8000/ --local-site --scripted-only`. Scripted checks exercise protocol wiring with a stand-in provider, not model quality.

The browser runtime and starter integration come from [Cognizant AI Labs Agentic Web](https://github.com/cognizant-ai-labs/agentic-web/tree/588a6b150af31d513a3a8df1be2349d51eabeb58) under Apache 2.0. The integration is adapted for this site. See LICENSE and runtime/LICENSE.txt. Sample descriptions and names remain their owners' content.

## Explore Agent Canvas Me

See the [Agent Canvas Me main repository](https://github.com/tianyurx/agent-canvas-me) for the full project.
