import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  if (typeof endereco === "object" && endereco) base = `http://127.0.0.1:${endereco.port}`;
});

after(() => servidor.close());

test("health", async () => {
  const corpo = await (await fetch(`${base}/api/health`)).json();
  assert.deepEqual(corpo, { ok: true, agente: "ara181", porta: 1810 });
});

test("demo endpoint", async () => {
  const corpo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(corpo.nota, 100);
  assert.equal(corpo.planta, "tomate");
});

test("POST avaliar", async () => {
  const r = await fetch(`${base}/api/avaliar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ planta: "alface", luz_horas: 5, vaso_litros: 4, regas_semana: 5 }),
  });
  assert.equal(r.status, 200);
  const corpo = await r.json();
  assert.equal(corpo.nome, "Alface");
});

test("POST inválido devolve 400", async () => {
  const r = await fetch(`${base}/api/avaliar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ planta: "x" }),
  });
  assert.equal(r.status, 400);
});

test("página da estufa", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("Jardinagem do Zero"));
  assert.ok(html.includes("#a3e635"));
  assert.ok(html.includes("canteiros"));
});
