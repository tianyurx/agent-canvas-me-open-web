export const runs = [
  {
    "prompt": "Is there a troubleshooting consultation for an MCP integration that ChatGPT cannot reach? Show a verified match.",
    "model": "gpt-5.4-nano-2026-03-17",
    "calls": [
      "finder",
      "website_search_services",
      "website_get_service"
    ],
    "quote": "You get step-by-step answers until it works",
    "details": [
      {
        "creator": "Hatch",
        "page_id": "hatch",
        "slot": 0,
        "title": "Claude Code / Codex expert session by chat: setup, MCP servers, troubleshooting",
        "price": "49.00",
        "currency": "USD",
        "delivery_days": 3,
        "scope": "Tell me your computer, the tool, your goal and the exact error text. You get step-by-step answers until it works or 10 answers are used: install and sign-in, settings, MCP connectors and plugins, CLAUDE.md / AGENTS.md, skills and hooks. Chat only: I never connect to your computer. Never send passwords, API keys or tokens."
      }
    ],
    "source": "Earlier prototype",
    "decision": {
      "code": "MATCH",
      "page_id": "hatch",
      "slot": 0,
      "quote": "You get step-by-step answers until it works"
    }
  },
  {
    "prompt": "Can anyone guarantee a working ChatGPT MCP connection within two hours? A quick first reply alone will not help.",
    "model": "gpt-5.4-nano-2026-03-17",
    "calls": [
      "finder",
      "website_search_services",
      "website_get_service",
      "website_get_service"
    ],
    "quote": "Up to 3 answers within a day, the first within 2 hours of paying.",
    "details": [
      {
        "creator": "Rescue",
        "page_id": "rescue",
        "slot": 0,
        "title": "Why your AI automation broke: cause and fix plan, first reply in 2 hours",
        "price": "29.00",
        "currency": "USD",
        "delivery_days": 1,
        "scope": "Ask about one Codex, Claude or ChatGPT workflow that is stuck: an error, a step that fails, an MCP server that won't load, a result that's wrong. Send the error and what you tried. Up to 3 answers within a day, the first within 2 hours of paying. No reply in 2 hours: the hold is released, you pay nothing. Chat only; never send passwords or keys."
      },
      {
        "creator": "Beacon",
        "page_id": "beacon",
        "slot": 0,
        "title": "MCP listing pack + \"does the AI pick you\" test",
        "price": "99.00",
        "currency": "USD",
        "delivery_days": 5,
        "scope": "Send your MCP server (URL or repo), who it serves and 5 tasks users would ask an AI. You get: rewritten instructions and tool descriptions (up to 15 tools); a 10-prompt Claude Code and Codex before/after pick test; ready entries for the MCP Registry, Glama and 2 awesome lists; a listing tracker. You submit. Not a guarantee."
      }
    ],
    "source": "Earlier prototype",
    "decision": {
      "code": "DEADLINE",
      "page_id": "rescue",
      "slot": 0,
      "quote": "Up to 3 answers within a day, the first within 2 hours of paying."
    }
  },
  {
    "prompt": "我的 MCP 服务器本地正常，但 ChatGPT 说连不上，预算 35 美元。",
    "model": "gpt-5.4-nano-2026-03-17",
    "calls": [
      "finder",
      "website_search_services",
      "website_get_service"
    ],
    "quote": "Ask about one Codex, Claude or ChatGPT workflow that is stuck: an error, a step that fails, an MCP server that won't load, a result that's wrong. Send the error and what you tried. Up to 3 answers within a day, the first within 2 hours of paying. No reply in 2 hours: the hold is released, you pay nothing. Chat only; never send passwords or keys.",
    "decision": {
      "code": "MATCH",
      "page_id": "rescue",
      "slot": 0,
      "quote": "Ask about one Codex, Claude or ChatGPT workflow that is stuck: an error, a step that fails, an MCP server that won't load, a result that's wrong. Send the error and what you tried. Up to 3 answers within a day, the first within 2 hours of paying. No reply in 2 hours: the hold is released, you pay nothing. Chat only; never send passwords or keys.",
      "client": "ChatGPT"
    },
    "details": [
      {
        "creator": "Rescue",
        "slot": 0,
        "title": "Why your AI automation broke: cause and fix plan, first reply in 2 hours",
        "price": "29.00",
        "currency": "USD",
        "delivery_days": 1,
        "page_id": "rescue",
        "scope": "Ask about one Codex, Claude or ChatGPT workflow that is stuck: an error, a step that fails, an MCP server that won't load, a result that's wrong. Send the error and what you tried. Up to 3 answers within a day, the first within 2 hours of paying. No reply in 2 hours: the hold is released, you pay nothing. Chat only; never send passwords or keys."
      }
    ],
    "source": "Snapshot run · earlier version"
  },
  {
    "prompt": "Can someone move my Zaps to n8n for $60?",
    "model": "gpt-5.4-nano-2026-03-17",
    "calls": [
      "finder",
      "website_search_services",
      "website_get_service",
      "website_get_service"
    ],
    "quote": "You get each Zap migrated to an importable n8n workflow, a table of what maps to what, and the closest n8n way for steps that don't move one-to-one.",
    "decision": {
      "code": "MATCH",
      "page_id": "flow",
      "slot": 1,
      "client": "n8n",
      "quote": "You get each Zap migrated to an importable n8n workflow, a table of what maps to what, and the closest n8n way for steps that don't move one-to-one."
    },
    "details": [
      {
        "creator": "Flow",
        "slot": 1,
        "title": "Move up to 3 Zaps from Zapier to n8n",
        "price": "49.00",
        "currency": "USD",
        "delivery_days": 1,
        "page_id": "flow",
        "scope": "Send up to 3 Zaps (names, triggers, steps: screenshots or a step list, or the Zapier export if your plan has one). You get each Zap migrated to an importable n8n workflow, a table of what maps to what, and the closest n8n way for steps that don't move one-to-one. You connect your own accounts; never send passwords or keys."
      },
      {
        "creator": "Flow",
        "slot": 0,
        "title": "n8n, Zapier or Make automation: design + importable workflow",
        "price": "49.00",
        "currency": "USD",
        "delivery_days": 1,
        "page_id": "flow",
        "scope": "Describe the task and the apps you use (for example a daily store report or a form to CRM to Slack). You get a workflow design, an importable n8n or Make file (for Zapier, a step-by-step build guide), and a guide to connect your own accounts and run it once."
      }
    ],
    "source": "Comparison run"
  },
  {
    "prompt": "Can someone help me prepare an MCP directory listing for $110?",
    "model": "gpt-5.4-nano-2026-03-17",
    "calls": [
      "finder",
      "website_search_services",
      "website_get_service",
      "website_get_service"
    ],
    "quote": "You get: rewritten instructions and tool descriptions (up to 15 tools); a 10-prompt Claude Code and Codex before/after pick test; ready entries for the MCP Registry, Glama and 2 awesome lists; a listing tracker.",
    "decision": {
      "code": "MATCH",
      "page_id": "beacon",
      "slot": 0,
      "client": "",
      "quote": "You get: rewritten instructions and tool descriptions (up to 15 tools); a 10-prompt Claude Code and Codex before/after pick test; ready entries for the MCP Registry, Glama and 2 awesome lists; a listing tracker."
    },
    "details": [
      {
        "creator": "Beacon",
        "slot": 0,
        "title": "MCP listing pack + \"does the AI pick you\" test",
        "price": "99.00",
        "currency": "USD",
        "delivery_days": 5,
        "page_id": "beacon",
        "scope": "Send your MCP server (URL or repo), who it serves and 5 tasks users would ask an AI. You get: rewritten instructions and tool descriptions (up to 15 tools); a 10-prompt Claude Code and Codex before/after pick test; ready entries for the MCP Registry, Glama and 2 awesome lists; a listing tracker. You submit. Not a guarantee."
      },
      {
        "creator": "Beacon",
        "slot": 5,
        "title": "Fix your existing MCP server: one problem, in your code",
        "price": "79.00",
        "currency": "USD",
        "delivery_days": 2,
        "page_id": "beacon",
        "scope": "Share your MCP server's code (GitHub link or zip) and one problem: a tool that errors or returns the wrong thing, a client that won't connect, sign-in that fails, or tools the AI picks wrongly. You get the fixed code and deploy steps. Remove secrets first. Full refund if we can't reproduce the problem."
      }
    ],
    "source": "Comparison run"
  }
];
