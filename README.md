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
