# korean-romanize

Converts Korean (Hangul) text such as addresses, place names, menus and signage to the official Revised Romanization of Korean (2000). Runs on Cloudflare Pages as a plain HTTP API, a remote MCP server and an x402 pay-per-call endpoint.

- Website: https://korean-romanize.pages.dev/home
- Remote MCP (Streamable HTTP, no API key): `https://korean-romanize.pages.dev/mcp`, tool `romanize`
- Free HTTP API: `POST https://korean-romanize.pages.dev/` with `{"task":"서울 강남구 테헤란로"}`
- x402 v2 paid endpoint: `POST https://korean-romanize.pages.dev/x402/romanize` (Base USDC, $0.002 per call)
- x402 discovery: https://korean-romanize.pages.dev/.well-known/x402

## Example

```sh
curl -s https://korean-romanize.pages.dev/ -H 'content-type: application/json' -d '{"task":"서울 강남구 테헤란로"}'
```

```json
{"input":"서울 강남구 테헤란로","romanized":"seoul gangnamgu teheran-ro","notes":"..."}
```

## API reference

Base URL: `https://korean-romanize.pages.dev`. No API key, account or cookie.

| Method and path | Price | Request | Success response |
|---|---|---|---|
| `POST /` | free | JSON body `{"task": "<Korean text>"}` (`text` is accepted as an alias) | `200` `{"input", "romanized", "notes"}` |
| `GET /?task=<Korean text>` | free | query string `task` (or `text`) | `200` `{"input", "romanized"}` |
| `GET /` | free | none | `200` usage JSON with an example |
| `POST /mcp` | free | MCP JSON-RPC over Streamable HTTP, tool `romanize` with argument `text` | JSON-RPC result `{"content": [{"type": "text", "text": "<romanized>"}]}` |
| `POST /x402/romanize` | $0.002 per call (USDC on Base) | same body as `POST /`, plus an x402 `PAYMENT-SIGNATURE` (or `X-PAYMENT`) header | `200` `{"input", "romanized"}` and a `PAYMENT-RESPONSE` header |

Response fields: `input` is the text that was converted, `romanized` is the Revised Romanization (lower case, words separated as in the input, hyphens for road-name suffixes), `notes` describes the rules used.

Errors (all JSON):

| Status | Body | When |
|---|---|---|
| `400` | `{"error": "send JSON {\"task\": \"<Korean text>\"}"}` | the body is not JSON |
| `400` | `{"error": "no Hangul found in task", "input": "..."}` | `task` is missing or has no Hangul syllable |
| `402` | `{"x402Version": 2, "error": "...", "accepts": [...]}` plus a `PAYMENT-REQUIRED` header | paid route called without a valid payment |

Limits and terms: input longer than 5,000 characters is cut to the first 5,000. There is no per-key rate limit; Cloudflare's platform limits apply. The free routes have no SLA and may change; breaking changes will be noted in this README. Machine-readable spec of the paid route: [`/openapi.json`](https://korean-romanize.pages.dev/openapi.json); x402 discovery: [`/.well-known/x402`](https://korean-romanize.pages.dev/.well-known/x402).

## Claude Code plugin

```
/plugin install korean-romanize --marketplace GeunwooH/korean-romanize
```

## MCP client config

```json
{ "mcpServers": { "korean-romanize": { "url": "https://korean-romanize.pages.dev/mcp" } } }
```

## Privacy

The server keeps no logs, accounts or cookies: each request's text is romanized in memory and discarded after the response. Paid x402 calls send only the payment payload to the x402 facilitator for settlement.

## Rules implemented

Rule-based Revised Romanization: syllable decomposition, liaison, ㄴ+ㄹ / ㄹ+ㄹ -> ll, nasal assimilation, coda neutralization, and road-name suffixes (-ro, -gil, -daero). Personal names may follow personal spellings, which no rule can predict.

## Deploy

`public/` is the Cloudflare Pages output (`_worker.js` advanced mode plus static assets):

```sh
npx wrangler pages deploy public --project-name korean-romanize
```

## License

MIT
