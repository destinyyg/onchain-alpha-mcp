# Marketplace Listing Plan

Canonical repo:

```text
https://github.com/destinyyg/onchain-alpha-mcp
```

Canonical MCP endpoint:

```text
https://mcp.onchainalphamcp.link/mcp
```

## Submission Status

| Platform | Status | Notes |
| --- | --- | --- |
| Official MCP Registry | Published | `link.onchainalphamcp.mcp/onchain-alpha-lab` version `1.0.0` is active |
| MCP.Directory | Submitted for review | API returned `Server submitted for review!`; directory states review is usually within 24 hours |
| Glama | Prepared, waiting for indexing or login claim | Glama describes itself as a superset of the official MCP Registry; `glama.json` is included for maintainer metadata |
| MCP.so | Prepared, manual submit required | Submit page is behind a Cloudflare browser challenge from this server |
| Agentic.Market / x402scan | Endpoint prepared | x402 endpoint is live; marketplace discovery depends on x402 indexing/live payments |
| Apify Store | Draft package prepared | `apify/kol-distiller` is a deployable draft; needs Apify account/token |
| RapidAPI | Draft OpenAPI prepared | Needs RapidAPI provider account and REST/proxy billing decision |
| Agent.ai | Copy prepared | Requires Agent.ai account |
| Fetch.ai Agentverse | Copy prepared | Requires Agentverse account |
| Microsoft Marketplace | Copy prepared | Requires Partner Center publisher account |

## Ready For Direct Submission Assets

| Platform | Submission route | Prepared asset |
| --- | --- | --- |
| Official MCP Registry | `mcp-publisher publish` with HTTP domain auth | `server.json` |
| MCP.Directory | `POST /api/submit-server` or submit form | GitHub repo URL, description |
| Glama | Submit GitHub repo after GitHub auth | `glama.json`, README, endpoint |
| MCP.so | Submit page, manual due Cloudflare challenge | Repo URL and server config below |

## Agent And API Marketplaces

| Platform | Best listing shape | Current status |
| --- | --- | --- |
| Agentic.Market / x402scan | x402 paid MCP endpoint | Live OKX x402 endpoint is ready; discovery depends on x402 ecosystem indexing and live payments |
| Apify Store | Actor for KOL distillation | Draft actor wrapper in `apify/kol-distiller` |
| RapidAPI | REST/OpenAPI facade for the four tools | Draft OpenAPI template in `rapidapi/openapi.yaml`; needs RapidAPI provider account and proxy secret |
| Agent.ai | Lead-gen agent that calls the MCP endpoint | Copy prepared below; requires Agent.ai account |
| Fetch.ai Agentverse | External/uAgent wrapper around MCP | Copy prepared below; requires Agentverse account |
| Microsoft Marketplace | Enterprise AI app / agent listing | Requires Partner Center publisher account |

## MCP.so Server Config

```json
{
  "mcpServers": {
    "onchain-alpha-lab": {
      "type": "streamable-http",
      "url": "https://mcp.onchainalphamcp.link/mcp"
    }
  }
}
```

## Short Description

Paid MCP tools for onchain alpha research, X content analysis, and KOL distillation.

## Long Description

Onchain Alpha Lab provides paid remote MCP tools for crypto research workflows.
It supports token and creator screening, new-pool case reviews, Twitter/X content
analysis, and historical tweet distillation for a specified KOL and research
direction. Discovery is public; paid tool calls use x402 payment requirements.

## Agent.ai Copy

Name: Onchain Alpha Lab

Tagline: Onchain and social-market research tools for crypto teams.

Description: Connect to a paid MCP endpoint that provides token screening,
new-pool review reports, Twitter/X content analysis, and KOL tweet-history
distillation. Users provide the token, account, topic, or KOL direction; the
service returns research signals and verification steps.

## Fetch.ai Agentverse Copy

Name: Onchain Alpha Lab MCP Bridge

Description: External agent wrapper for the Onchain Alpha Lab remote MCP
endpoint. The agent exposes crypto research workflows for token analysis,
new-pool review, social content analysis, and KOL historical tweet distillation.

## Microsoft Marketplace Copy

Offer name: Onchain Alpha Lab

Summary: Remote MCP tools for crypto research operations.

Description: Onchain Alpha Lab provides a paid remote MCP endpoint for teams
that need onchain token screening, new-pool reviews, Twitter/X content analysis,
and KOL historical tweet distillation. The service is intended for research
and workflow automation use cases, not investment advice.
