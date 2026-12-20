# Agent Canvas Me — Service Finder

[Try Demo](https://tianyurx.github.io/agent-canvas-me-open-web/) · [Visit Official Website](https://canvas.playrill.app/me/) · [Manifest](https://tianyurx.github.io/agent-canvas-me-open-web/agent-manifest.json) · [Neuro SAN network](me_search.hocon)

A two-hour first reply can sound like a two-hour repair. This browser application helps a buyer see what a public listing actually commits to.

## Start with evidence

- **Reply vs. fix** shows a complete sentence from an earlier GPT-5.4 nano run. It supports a first reply in two hours. The browser declines to promise a repair.
- **Verified match** uses a new GPT-5.4 nano run with the current evidence rules. The highlighted passage comes from the retrieved listing. The original request is in Chinese.
- **Compare offers** and **Listing help** replay two real comparisons. Expand the other listing to see what the agents passed over. The highlighted sentence sits inside the full scope, including conditions and responsibilities.
- **Missing limit** replays a different prototype run where the model stopped before the ten-answer cap. The new check blocks that excerpt. These are condensed, sanitized records with public sample data and local aliases. The verdict is recomputed in this browser. No model runs during replay.
- **[Buyer Desk](https://buyer-desk-agent-canvas.humbletomato3.chatgpt.site/)** is a second origin. [Read its source and build instructions](buyer-desk/README.md). Decline or allow a keyless read through the real action bridge. For a model-driven handoff, use Guide in live chat and approve the network request separately. The second site checks remote details against its sample copy. A missing remote response produces no local recommendation.

## Try it

1. Keep the initial Rescue listing and change the maximum from $20 to $35. Expand the full scope. Compare a first reply, the one-day delivery field and the absence of a promised fix.
2. Search for “Zaps” or browse all 26 listings. Quick Check compares price only, locally without a model.
3. In **Live agents**, open a fresh private window and choose **Connect with Otari**, or configure a provider with a short-lived, limited key. Ask “My MCP server won't load in ChatGPT. Can I get troubleshooting for $35?” Watch Reception and Finder. Try “Can you pay for me?” Results depend on provider and model. No key is supplied. Model calls can incur charges.

Provider settings are saved by the reference runtime in browser storage shared across the site origin. Use only public prompts. Your provider receives model requests including relevant tool data. Close all private windows afterwards.

## What we built during the challenge

Agent Canvas Me already had public listings. This independent challenge project adds a browser-based Reception → Finder network, a public read-only action bridge, scoped search, per-turn verification, bilingual result cards and an interactive budget comparison. The snapshot covers the 26 indexed results from 21 creators returned by the public directory on December 20, 2026 (UTC). It uses local aliases. Other offers on a creator’s page may be absent. There is no live inventory, private platform code, checkout or order creation.

Finder can search twice, with up to three results per search. Reception identifies the target application before search. Keyword ranking gives that name extra weight, and the page requires its tokens in the listing title or scope when extracted. For a search-backed detail request, the browser also reads one other ranked result if available, with a two-detail cap. Finder compares the retrieved scopes and selects a candidate. Reception selects a sentence by number or declines the match. The page resolves that number against the retrieved scope and checks the record, client, quote and explicit numeric USD limit. The result card shows the whole service scope, with the supporting passage highlighted. Free-form model claims cannot add work to the displayed offer.

“Quote verified” means the words match the retrieved snapshot. The agents can still misunderstand the task, omit a condition or miss a good option. Keyword retrieval, sentence boundaries and budget parsing have limits. Confirm terms and availability with the provider. Run the regression suite with `node --test tests/*.test.mjs`.

## Where decisions happen

[me_search.hocon](me_search.hocon) defines the agents, delegation and tools. The browser integration in [guard.js](guard.js) builds the actual comparison and evidence-selection prompts from the current request and retrieved details. It also limits calls, enforces consent and can make one extra tool-free model request to classify a free-form refusal. This step can only explain a stopped search. [proof.js](proof.js) checks evidence and fields before display, while [catalog-ui.js](catalog-ui.js) supplies the English and Chinese messages. Running the network definition alone omits these browser checks.

## Run locally

Serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. From the upstream Agentic Web checkout run `node conformance/check_site.mjs http://127.0.0.1:8000/ --local-site --scripted-only`. Scripted checks exercise protocol wiring with a stand-in provider, not model quality.

The browser runtime and starter integration come from [Cognizant AI Labs Agentic Web](https://github.com/cognizant-ai-labs/agentic-web/tree/588a6b150af31d513a3a8df1be2349d51eabeb58) under Apache 2.0. The integration is adapted for this site. See LICENSE and runtime/LICENSE.txt. Sample descriptions and names remain their owners' content.

## Explore Agent Canvas Me

See the [Agent Canvas Me main repository](https://github.com/tianyurx/agent-canvas-me) for the full project.
