import { Actor } from "apify";

const MCP_ENDPOINT = process.env.MCP_ENDPOINT || "https://mcp.onchainalphamcp.link/mcp";

await Actor.init();

const input = await Actor.getInput();
const username = String(input?.username || "").trim().replace(/^@/, "");
const direction = String(input?.direction || "").trim();
const maxTweets = Math.max(20, Math.min(Number(input?.maxTweets || 500), 500));

if (!username || !direction) {
  throw new Error("username and direction are required");
}

const headers = {
  "content-type": "application/json",
  accept: "application/json, text/event-stream",
};

if (input?.paymentSignatureHeader) {
  headers["payment-signature"] = input.paymentSignatureHeader;
}

const response = await fetch(MCP_ENDPOINT, {
  method: "POST",
  headers,
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: {
      name: "distill_kol_history",
      arguments: {
        username,
        direction,
        max_tweets: maxTweets,
      },
    },
  }),
});

const text = await response.text();
let payload;
try {
  payload = JSON.parse(text);
} catch {
  payload = { raw: text };
}

await Actor.pushData({
  username,
  direction,
  status: response.status,
  paymentRequired: response.status === 402,
  result: payload,
});

await Actor.exit();

