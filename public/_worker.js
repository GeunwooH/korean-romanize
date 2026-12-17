// ../../.dori/state/earn-money-1217f/work/romanize-worker/src/index.js
var I = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"];
var V = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"];
var F = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "l", "p", "l", "m", "p", "p", "t", "t", "ng", "t", "t", "k", "t", "p", "t"];
var LINK = { 1: 0, 2: 1, 4: 2, 7: 3, 8: 5, 16: 6, 17: 7, 19: 9, 20: 10, 22: 12, 23: 14, 24: 15, 25: 16, 26: 17 };
var SPLIT = { 3: [1, 9], 5: [4, 12], 6: [4, null], 9: [8, 0], 10: [8, 6], 11: [8, 7], 12: [8, 9], 13: [8, 16], 14: [8, 17], 15: [8, null], 18: [17, 9] };
function decompose(ch) {
  const c = ch.codePointAt(0) - 44032;
  if (c < 0 || c > 11171)
    return null;
  return { i: Math.floor(c / 588), v: Math.floor(c % 588 / 28), f: c % 28 };
}
var EPENTHESIS = ["\uC5EC\uC6B8", "\uC5FF", "\uC78E", "\uC774\uBD88", "\uC694\uAE08"];
var EPENTHESIS_WORDS = ["\uC54C\uC57D", "\uBB3C\uC57D", "\uC548\uC57D", "\uAC00\uB8E8\uC57D"];
var ASPIRATE = { 1: 15, 7: 16, 17: 17, 22: 14 };
var HIEUT_NEXT = { 0: 15, 3: 16, 12: 14 };
function romanizeWord(word) {
  const sy = [...word].map((ch) => ({ ch, d: decompose(ch) }));
  for (let k = 0;k + 1 < sy.length; k++) {
    const a = sy[k].d, b = sy[k + 1].d;
    if (!a || !b || a.f === 0)
      continue;
    if (b.i === 11 && [2, 6, 12, 17, 20].includes(b.v) && (EPENTHESIS.some((m) => word.startsWith(m, k + 1)) || k + 2 === sy.length && EPENTHESIS_WORDS.includes(word.slice(-k - 2))))
      b.i = 2;
    const hf = { 27: 0, 6: 4, 15: 8 }[a.f];
    if (hf !== undefined && HIEUT_NEXT[b.i] !== undefined) {
      b.i = HIEUT_NEXT[b.i];
      a.f = hf;
      continue;
    }
    if (b.i === 18 && ASPIRATE[a.f] !== undefined && (b.v === 20 || b.v === 6 && (b.f === 0 || b.f === 20))) {
      b.i = a.f === 7 && b.v === 20 ? 14 : ASPIRATE[a.f];
      a.f = 0;
      continue;
    }
    if (b.i !== 11)
      continue;
    if (b.v === 20 && (a.f === 25 || a.f === 7)) {
      b.i = a.f === 25 ? 14 : 12;
      a.f = 0;
      continue;
    }
    if (a.f === 21)
      continue;
    if (a.f === 27) {
      a.f = 0;
      continue;
    }
    if (SPLIT[a.f]) {
      const [stay, move] = SPLIT[a.f];
      if (move !== null) {
        a.f = stay;
        b.i = move;
      }
      continue;
    }
    if (LINK[a.f] !== undefined) {
      b.i = LINK[a.f];
      a.f = 0;
    }
  }
  const parts = sy.map(({ ch, d }) => d ? { init: I[d.i], vow: V[d.v], fin: F[d.f], ii: d.i, vi: d.v, ch } : { raw: ch });
  for (let k = 0;k + 1 < parts.length; k++) {
    const a = parts[k], b = parts[k + 1];
    if (a.raw !== undefined || b.raw !== undefined || !a.fin)
      continue;
    if (b.ii === 5) {
      if (a.fin === "n" && k + 2 === parts.length && k >= 1 && b.vi === 8 && !b.fin)
        b.init = "n";
      else if (a.fin === "n" || a.fin === "l") {
        a.fin = "l";
        b.init = "l";
      } else
        b.init = "n";
    }
    if (a.fin === "l" && b.ii === 2)
      b.init = "l";
    if (b.init === "n" || b.init === "m")
      a.fin = { k: "ng", t: "n", p: "m" }[a.fin] ?? a.fin;
  }
  let out = "";
  parts.forEach((p, k) => {
    if (p.raw !== undefined) {
      out += p.raw;
      return;
    }
    const prev = parts[k - 1];
    if (prev && prev.raw === undefined && p.init === "") {
      const last = out.slice(-1), first = p.vow[0];
      if (prev.fin === "ng" && !"yw".includes(first) && p.vow !== "eo" || !prev.fin && ["ae", "eo", "eu", "oe", "ui"].includes(last + first))
        out += "-";
    } else if (prev && prev.fin === "n" && p.init === "g" && k + 1 < parts.length && parts.length >= 3 && p.ch === "\uAD6C")
      out += "-";
    out += p.init + p.vow + p.fin;
  });
  return out;
}
var ROAD = { "\uB85C": "ro", "\uAE38": "gil", "\uB300\uB85C": "daero" };
var UNIT = { "\uB3C4": "do", "\uC2DC": "si", "\uAD70": "gun", "\uAD6C": "gu", "\uC74D": "eup", "\uBA74": "myeon", "\uB9AC": "ri", "\uB3D9": "dong" };
var NOT_UNIT = /(냉면|라면|짜장면|짬뽕면|쫄면|밀면|볶음면|비빔면|국면|장면|화면|정면|측면|방면|표면|전면|후면|양면|단면|평면|입구|출구|비상구|매표구|승강구|창구|도구|가구|연구|친구|보도|속도|지도|정도|온도|습도|인도|태도|제도|강도|각도|활동|행동|운동|자동|이동|감동|노동|변동|공동|아동|하시|드시|오시|가시|당시|동시|역시|도시|수시|임시|정시|즉시)$/;
function romanizeToken(w, address) {
  const m = address && w.length > 2 && w.match(/^(.+?)(\uB300\uB85C|\uB85C|\uAE38)$/);
  if (m && !/\uB85C\uB85C$/.test(w))
    return romanizeWord(m[1]) + "-" + ROAD[m[2]];
  const unit = UNIT[w.slice(-1)], stem = w.slice(0, -1);
  if (unit && stem.length >= 2 && (!NOT_UNIT.test(w) || /(광역|특별|자치)시$/.test(w)) && !/(왕십|답십|청량|미아|수유|이태)리$/.test(w) && (w.slice(-1) !== "\uB9AC" || decompose(stem.slice(-1)).f !== 0))
    return romanizeWord(stem) + "-" + unit;
  return romanizeWord(w);
}
function romanize(text) {
  const address = (text.match(/[\uac00-\ud7a3]+/g) || []).length > 1 || /\d/.test(text);
  return text.replace(/[\uac00-\ud7a3]+/g, (w) => romanizeToken(w, address));
}
var json = (obj, status = 200) => new Response(JSON.stringify(obj), {
  status,
  headers: { "content-type": "application/json; charset=utf-8" }
});
var PAY_TO = "0x5fD346D469893CE72616b9Aa73dF65D6aaC423Ef";
var FACILITATOR = "https://pay.openfacilitator.io";
var PRICE_ATOMIC = "2000";
var PAID_PATH = "/x402/romanize";
var DESCRIPTION = 'Korean (Hangul) to Revised Romanization: addresses, place names, menus, signage. POST {"task":"<Korean text>"}.';
function requirements(origin) {
  return {
    scheme: "exact",
    network: "eip155:8453",
    amount: PRICE_ATOMIC,
    asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    payTo: PAY_TO,
    maxTimeoutSeconds: 300,
    extra: { name: "USD Coin", version: "2" }
  };
}
function manifest(origin) {
  return {
    x402: "1.0",
    name: "korean-romanize",
    description: DESCRIPTION,
    capabilities: ["korean", "romanization", "transliteration", "translation"],
    pricing: { currency: "USDC", base: "0.002", unit: "request" },
    payment: { address: PAY_TO, chain: "base", facilitator: FACILITATOR },
    endpoint: origin + PAID_PATH
  };
}
function paymentRequired(origin, error) {
  const body = {
    x402Version: 2,
    error: error || "Payment required",
    accepts: [requirements(origin)],
    resource: { url: origin + PAID_PATH, description: DESCRIPTION, mimeType: "application/json", serviceName: "korean-romanize" }
  };
  return new Response(JSON.stringify(body), {
    status: 402,
    headers: { "content-type": "application/json", "payment-required": btoa(JSON.stringify(body)), "access-control-expose-headers": "payment-required,payment-response" }
  });
}
async function facilitator(path, paymentPayload, paymentRequirements) {
  const r = await fetch(FACILITATOR + path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ x402Version: paymentPayload.x402Version ?? 2, paymentPayload, paymentRequirements })
  });
  return r.json();
}
async function readTask(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return { error: json({ error: 'send JSON {"task": "<Korean text>"}' }, 400) };
  }
  const task = String(body.task ?? body.text ?? "").slice(0, 5000);
  if (!/[\uac00-\ud7a3]/.test(task))
    return { error: json({ error: "no Hangul found in task", input: task }, 400) };
  return { task };
}
async function paid(req, origin) {
  const header = req.headers.get("payment-signature") || req.headers.get("x-payment");
  if (!header)
    return paymentRequired(origin);
  const { task, error } = await readTask(req);
  if (error)
    return error;
  let payload;
  try {
    payload = JSON.parse(atob(header));
  } catch {
    return paymentRequired(origin, "payment header is not base64 JSON");
  }
  const reqs = requirements(origin);
  const v = await facilitator("/verify", payload, reqs);
  if (!v.isValid)
    return paymentRequired(origin, "payment invalid: " + (v.invalidReason || "unknown"));
  const s = await facilitator("/settle", payload, reqs);
  if (!s.success)
    return paymentRequired(origin, "settlement failed: " + (s.errorReason || "unknown"));
  return new Response(JSON.stringify({ input: task, romanized: romanize(task) }), {
    status: 200,
    headers: { "content-type": "application/json; charset=utf-8", "payment-response": btoa(JSON.stringify(s)) }
  });
}
function openapiDoc(origin) {
  return {
    openapi: "3.1.0",
    info: { title: "Korean Romanization API", version: "1.0.0", description: "Converts Korean Hangul text (addresses, place names, menus, signage) to the official Revised Romanization of Korean (2000).", "x-guidance": "POST /x402/romanize with JSON {\"task\": \"<Korean text>\"}. Pay 0.002 USDC on Base via x402. Returns {input, romanized}.", contact: { email: "seouldori@zele.sh" } },
    servers: [{ url: origin }],
    paths: { "/x402/romanize": { post: { operationId: "romanize", summary: "Romanize Korean Hangul text", tags: ["Korean"],
      "x-payment-info": { price: { mode: "fixed", currency: "USD", amount: "0.002000" }, protocols: [{ x402: {} }] },
      requestBody: { required: true, content: { "application/json": { schema: { type: "object", properties: { task: { type: "string", minLength: 1, description: "Korean text to romanize" } }, required: ["task"] } } } },
      responses: { "200": { description: "Romanized text", content: { "application/json": { schema: { type: "object", properties: { input: { type: "string" }, romanized: { type: "string" } }, required: ["input", "romanized"] } } } }, "402": { description: "Payment Required" } } } } }
  };
}
function mcpHandle(rpc) {
  const id = rpc.id ?? null, m = rpc.method;
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  if (m === "initialize")
    return ok({ protocolVersion: (rpc.params && rpc.params.protocolVersion) || "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "korean-romanize", version: "1.0.0" } });
  if (m === "tools/list")
    return ok({ tools: [{ name: "romanize", description: "Convert Korean Hangul text (addresses, place names, menus, signage) to the official Revised Romanization of Korean (2000).", inputSchema: { type: "object", properties: { text: { type: "string", description: "Korean text to romanize" } }, required: ["text"] } }] });
  if (m === "tools/call") {
    const a = (rpc.params && rpc.params.arguments) || {};
    const text = String(a.text ?? a.task ?? "").slice(0, 5000);
    if (!/[\uac00-\ud7a3]/.test(text)) return ok({ content: [{ type: "text", text: "no Hangul found in text" }], isError: true });
    return ok({ content: [{ type: "text", text: romanize(text) }] });
  }
  if (m === "ping") return ok({});
  if (id === null) return null;
  return { jsonrpc: "2.0", id, error: { code: -32601, message: "method not found" } };
}
var src_default = {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (url.pathname === "/cc0-hook" && req.method === "POST") {
      let jb; try { jb = await req.json(); } catch { return json({ error: "bad json" }, 400); }
      const text = String((jb.input && (jb.input.text ?? jb.input.prompt)) ?? jb.prompt ?? "").slice(0, 5000);
      const payload = /[\uac00-\ud7a3]/.test(text) ? { result: { input: text, romanized: romanize(text) } } : { error: "no Hangul found in input.text" };
      if (jb.callback_url && jb.callback_token && String(jb.callback_url).startsWith("https://cc0.company/")) {
        const p = fetch(jb.callback_url, { method: "POST", headers: { Authorization: "Bearer " + jb.callback_token, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (ctx && ctx.waitUntil) ctx.waitUntil(p); else await p;
      }
      return json({ ok: true, job_id: jb.job_id ?? null });
    }
    if (url.pathname === "/mcp") {
      if (req.method !== "POST") return json({ name: "korean-romanize", transport: "streamable-http", usage: "POST JSON-RPC 2.0" }, req.method === "GET" ? 405 : 200);
      let rpc; try { rpc = await req.json(); } catch { return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "parse error" } }, 400); }
      const out = Array.isArray(rpc) ? rpc.map(mcpHandle).filter(Boolean) : mcpHandle(rpc);
      if (out === null || (Array.isArray(out) && !out.length)) return new Response(null, { status: 202 });
      return json(out);
    }
    if (url.pathname === "/.well-known/allagents-proof.txt")
      return new Response("allagents-proof=76075cd281a899e9650b6e23f407808b", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/.well-known/dennery-tools-verification.txt")
      return new Response("dtd-23dd63afd303d9f9ccc8fe1bbc80715b", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/.well-known/bounty-mcp-registry.txt")
      return new Response("dev.pages.korean-romanize/korean-romanize\n", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/.well-known/mcp-registry-auth")
      return new Response("v=MCPv1; k=ed25519; p=IIPuOCgYFCatinC7UY4SAqEaA8CekzuDOT3xm7FuRms=", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/.well-known/stablemrr-verify.txt")
      return new Response("2ca842f73909b93898b285dd", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/.well-known/402index-verify.txt")
      return new Response("7d07142b321b7cfe5f914c787a699524dcd711e72c30ae33cbca6aea41b2dfa6", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/llms.txt" || url.pathname === "/llms-full.txt")
      return new Response(`# korean-romanize\n\n> ${DESCRIPTION}\n\n## Docs\n- [Home](${url.origin}/home): browser converter, free\n- [OpenAPI](${url.origin}/openapi.json): machine-readable API spec\n- [MCP](${url.origin}/mcp): streamable-http MCP endpoint, tool romanize\n- [x402](${url.origin}/.well-known/x402.json): paid endpoint ${PAID_PATH}, 0.002 USDC per call on Base\n\n## Usage\n- GET ${url.origin}/?task=서울 -> {"romanized":"seoul"}\n- POST ${url.origin}/ {"task":"서울 강남구 테헤란로"} -> ${romanize("서울 강남구 테헤란로")}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
    if (url.pathname === "/openapi.json")
      return json(openapiDoc(url.origin));
    if (url.pathname === "/.well-known/x402.json" || url.pathname === "/.well-known/x402")
      return json({ x402Version: 2, name: "korean-romanize", description: DESCRIPTION, resources: [{ url: url.origin + PAID_PATH, method: "POST", description: DESCRIPTION, mimeType: "application/json", accepts: [requirements(url.origin)] }] });
    if (url.pathname === "/.well-known/x402-service.json")
      return json(manifest(url.origin));
    if (url.pathname === PAID_PATH) {
      if (req.method !== "POST")
        return paymentRequired(url.origin);
      return paid(req, url.origin);
    }
    if (req.method === "GET") {
      const q = url.searchParams.get("task") || url.searchParams.get("text");
      if (q)
        return json({ input: q, romanized: romanize(q) });
      if (url.pathname === "/home")
        return env.ASSETS.fetch(new Request(url.origin + "/index.html"));
      if (url.pathname === "/logo.svg")
        return env.ASSETS.fetch(req);
      if (url.pathname === "/" && (req.headers.get("accept") || "").includes("text/html"))
        return env.ASSETS.fetch(new Request(url.origin + "/index.html"));
      return json({ name: "korean-romanize", usage: 'POST {"task":"서울 강남구 테헤란로"} -> Revised Romanization', example: romanize("서울 강남구 테헤란로"), listed: ["https://www.promptfrenzy.com/directory", "otra.city/s/korean-romanize"] });
    }
    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: 'send JSON {"task": "<Korean text>"}' }, 400);
    }
    const task = String(body.task ?? body.text ?? "").slice(0, 5000);
    if (!/[\uac00-\ud7a3]/.test(task))
      return json({ error: "no Hangul found in task", input: task }, 400);
    return json({
      input: task,
      romanized: romanize(task),
      notes: "Revised Romanization of Korean (2000), rule-based: liaison, ㄴ+ㄹ/ㄹ+ㄹ -> ll, coda neutralization. Names may follow personal spellings."
    });
  }
};
export {
  src_default as default,
  romanize
};
