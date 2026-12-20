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
      "client": "ChatGPT",
      "reason": "这属于 ChatGPT/MCP 连接失败的排障与修复诊断，且匹配到指定的 ChatGPT 客户端支持范围。"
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
    "source": "Snapshot run"
  }
];
