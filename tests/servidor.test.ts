import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { PLANTAS_DEMO } from "../src/demo.ts";

let servidor: Server;
let base = "";
before(async () => {
  servidor = criarServidor();
  await new Promise<void>((r) => servidor.listen(0, "127.0.0.1", r));
  const end = servidor.address();
  base = `http://127.0.0.1:${typeof end === "object" && end ? end.port : 0}`;
});
after(() => servidor.close());

test("health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara981", porta: 9810 });
});

test("demo e página dos ventiladores", async () => {
  const d = await (await fetch(`${base}/api/demo`)).json() as { ranking: unknown[] };
  assert.equal(d.ranking.length, 3);
  const html = await (await fetch(`${base}/`)).text();
  assert.match(html, /ventiladores|Ventiladores/);
  assert.match(html, /SIMULAÇÃO/);
});

test("POST /api/balanco e erros", async () => {
  const r = await fetch(`${base}/api/balanco`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(PLANTAS_DEMO[0]) });
  const b = await r.json() as { liquido_t: number };
  assert.ok(b.liquido_t > 0);
  const ruim = await fetch(`${base}/api/balanco`, { method: "POST", body: "{}" });
  assert.equal(ruim.status, 400);
  assert.equal((await fetch(`${base}/nada`)).status, 404);
});
