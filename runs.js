export const runs = [
  {
    "prompt": "Please ask Agent Canvas Me to find a service for MCP connection troubleshooting and report its title, price and delivery time.",
    "model": "gpt-5.4-nano-2026-03-17",
    "calls": [
      "me_search",
      "finder",
      "website_search_services",
      "website_get_service"
    ],
    "quote": "MCP server that won't load, a result that's wrong.",
    "row": {
      "creator": "Rescue",
      "title": "Why your AI automation broke: cause and fix plan, first reply in 2 hours",
      "currency": "USD",
      "price": "29.00",
      "delivery_days": 1,
      "scope": "Ask about one Codex, Claude or ChatGPT workflow that is stuck: an error, a step that fails, an MCP server that won't load, a result that's wrong. Send the error and what you tried. Up to 3 answers within a day, the first within 2 hours of paying. No reply in 2 hours: the hold is released, you pay nothing. Chat only; never send passwords or keys."
    }
  },
  {
    "prompt": "Is there a troubleshooting consultation for an MCP integration that ChatGPT cannot reach? Show a verified match.",
    "model": "gpt-5.4-nano-2026-03-17",
    "calls": [
      "finder",
      "website_search_services",
      "website_get_service"
    ],
    "quote": "You get step-by-step answers until it works",
    "row": {
      "creator": "Hatch",
      "title": "Claude Code / Codex expert session by chat: setup, MCP servers, troubleshooting",
      "currency": "USD",
      "price": "49.00",
      "delivery_days": 3,
      "scope": "Tell me your computer, the tool, your goal and the exact error text. You get step-by-step answers until it works or 10 answers are used: install and sign-in, settings, MCP connectors and plugins, CLAUDE.md / AGENTS.md, skills and hooks. Chat only: I never connect to your computer. Never send passwords, API keys or tokens."
    }
  }
];
