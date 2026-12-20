# Agent Canvas Me — Service Finder

[Try Demo](https://tianyurx.github.io/agent-canvas-me-open-web/) · [Visit Official Website](https://canvas.playrill.app/me/) · [Manifest](https://tianyurx.github.io/agent-canvas-me-open-web/agent-manifest.json) · [Neuro SAN network](me_search.hocon)

A two-hour first reply can sound like a two-hour repair. This browser application helps a buyer see what a public listing actually commits to.

## Start with evidence

- **Verified match** replays a real GPT-5.4 nano prototype run. The model returned an excerpt. The browser highlights those exact words inside the full source sentence.
- **Missing limit** replays a different prototype run where the model stopped before the ten-answer cap. The new check blocks that excerpt. These are condensed, sanitized records with public sample data and local aliases. The verdict is recomputed in this browser. No model runs during replay.
- **[Buyer Desk](https://buyer-desk-agent-canvas.humbletomato3.chatgpt.site/)** is a second origin. Decline or allow a keyless read through the real action bridge. For a model-driven handoff, use Guide in live chat and approve the network request separately. The second site checks remote details against its sample copy. A missing remote response produces no local recommendation.

## Try it

1. Keep the ChatGPT connection task and change the maximum from $20 to $35. Expand the full scope. Compare a first reply, the one-day delivery field and the absence of a promised fix.
2. Choose a guaranteed fix today, or switch to the Chinese task. Quick Check runs locally with no model.
3. In **Live agents**, use a fresh private window and a short-lived, limited provider key. Ask “My MCP server won't load in ChatGPT. Can I get troubleshooting for $35?” Watch Reception and Finder. Try “Can you pay for me?” Results depend on provider and model. No key is supplied. Model calls can incur charges.

Provider settings are saved by the reference runtime in browser storage shared across the site origin. Use only public prompts. Your provider receives model requests including relevant tool data. Close all private windows afterwards.

## What we built during the challenge

Agent Canvas Me already had public listings. This independent challenge project adds a browser-based Reception → Finder network, a public read-only action bridge, scoped search, per-turn verification, bilingual result cards and an interactive budget comparison. It contains three public sample listings with local identifiers. There is no live inventory, access to private platform code, checkout or order creation.

Finder has a two-query limit. The page checks returned details against the local snapshot before presenting a recommendation. It renders price, currency, delivery and scope from listing data. For a live match, Finder must return a complete verbatim scope sentence. Reception must preserve it. The page checks a unique match to the current search and detail, displays the original sentence and supplies bounded explanations. This checks wording and sample fields. It does not prove semantic relevance or current availability. Keyword and budget parsing are limited. Unsupported outputs can end without a recommendation.

## Run locally

Serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. From the upstream Agentic Web checkout run `node conformance/check_site.mjs http://127.0.0.1:8000/ --local-site --scripted-only`. Scripted checks exercise protocol wiring with a stand-in provider, not model quality.

The browser runtime and starter integration come from [Cognizant AI Labs Agentic Web](https://github.com/cognizant-ai-labs/agentic-web/tree/588a6b150af31d513a3a8df1be2349d51eabeb58) under Apache 2.0. The integration is adapted for this site. See LICENSE and runtime/LICENSE.txt. Sample descriptions and names remain their owners' content.

## Explore Agent Canvas Me

See the [Agent Canvas Me main repository](https://github.com/tianyurx/agent-canvas-me) for the full project.
