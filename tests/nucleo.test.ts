import { test } from "node:test";
import assert from "node:assert/strict";
import { avaliar, demo, formatar, CATALOGO } from "../src/nucleo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo tomate nota 100", () => {
  const d = demo();
  assert.equal(d.nota, 100);
  assert.equal(d.agua_ml_por_rega, 1200);
  assert.equal(d.veredito, "pronto para plantar");
});

test("luz curta derruba a nota e recomenda", () => {
  const a = avaliar({ planta: "tomate", luz_horas: 2, vaso_litros: 10, regas_semana: 3 });
  assert.ok(a.nota < 65);
  assert.ok(a.recomendacoes.some((r) => r.includes("Luz curta")));
});

test("vaso pequeno e rega demais penalizam", () => {
  const a = avaliar({ planta: "suculenta", luz_horas: 5, vaso_litros: 0.5, regas_semana: 6 });
  assert.ok(a.nota <= 50);
  assert.ok(a.recomendacoes.some((r) => r.includes("Rega demais")));
});

test("samambaia gosta de sombra", () => {
  const a = avaliar({ planta: "samambaia", luz_horas: 3, vaso_litros: 6, regas_semana: 4 });
  assert.equal(a.nota, 100);
});

test("validações", () => {
  assert.throws(() => avaliar({ planta: "orquidea", luz_horas: 5, vaso_litros: 5, regas_semana: 2 }));
  assert.throws(() => avaliar({ planta: "alface", luz_horas: 99, vaso_litros: 5, regas_semana: 2 }));
  assert.throws(() => avaliar({ planta: "alface", luz_horas: 5, vaso_litros: 0, regas_semana: 2 }));
});

test("catálogo tem 5 plantas e gráfico é determinístico", () => {
  assert.equal(Object.keys(CATALOGO).length, 5);
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("#a3e635"));
});

test("formatar contém nota e passos", () => {
  const txt = formatar(demo());
  assert.ok(txt.includes("100/100") && txt.includes("primeiros passos:"));
});
