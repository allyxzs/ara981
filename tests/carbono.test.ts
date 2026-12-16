import { test } from "node:test";
import assert from "node:assert/strict";
import { balanco, comparar, type Planta } from "../src/carbono.ts";
import { PLANTAS_DEMO, resultadoDemo, textoDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

const base: Planta = { nome: "Teste", capacidade_t_dia: 100, dias: 10, eficiencia: 0.9, energia_mwh_por_t: 2, intensidade_kg_mwh: 50, vazamento_pct: 1, incerteza_pct: 10 };

test("balanço: contas do líquido, energia e vazamento", () => {
  const b = balanco(base);
  assert.equal(b.bruto_t, 1000);
  assert.equal(b.armazenado_t, 900);
  assert.equal(b.energia_mwh, 2000);
  assert.equal(b.emissao_energia_t, 100);
  assert.equal(b.vazamento_t, 9);
  assert.equal(b.liquido_t, 791);
  assert.deepEqual(b.faixa_t, [711.9, 870.1]);
  assert.equal(b.simulacao, true);
});

test("energia a carvão pode zerar o líquido", () => {
  const b = balanco({ ...base, intensidade_kg_mwh: 1000 });
  assert.ok(b.liquido_t < 0);
  assert.match(b.veredito, /negativo/);
});

test("validação rejeita parâmetros fora do intervalo", () => {
  assert.throws(() => balanco({ ...base, eficiencia: 2 }), /eficiencia/);
  assert.throws(() => balanco({ ...base, nome: " " }), /nome/);
  assert.throws(() => comparar([]), /vazia/);
});

test("demo determinística: renovável vence carvão", () => {
  const d1 = resultadoDemo(), d2 = resultadoDemo();
  assert.deepEqual(d1, d2);
  assert.match(d1.ranking[0].nome, /Ventania/);
  assert.ok(d1.ranking[2].liquido_t < d1.ranking[0].liquido_t);
  assert.match(textoDemo(), /SIMULAÇÃO/);
  assert.equal(PLANTAS_DEMO.length, 3);
});

test("grafico determinístico e rotulado", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /simulação educacional/);
});
