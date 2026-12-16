import { comparar, type Balanco, type Planta } from "./carbono.ts";

export const DATA_REFERENCIA = "2026-12-16";

// Plantas FICTÍCIAS fixas para a demo determinística offline.
export const PLANTAS_DEMO: Planta[] = [
  { nome: "Ventania do Cerrado (fictícia)", capacidade_t_dia: 120, dias: 365, eficiencia: 0.92, energia_mwh_por_t: 1.8, intensidade_kg_mwh: 45, vazamento_pct: 0.4, incerteza_pct: 12 },
  { nome: "Fornalha a Carvão (fictícia)", capacidade_t_dia: 120, dias: 365, eficiencia: 0.92, energia_mwh_por_t: 1.8, intensidade_kg_mwh: 820, vazamento_pct: 0.4, incerteza_pct: 12 },
  { nome: "Brisa Costeira (fictícia)", capacidade_t_dia: 40, dias: 365, eficiencia: 0.88, energia_mwh_por_t: 2.4, intensidade_kg_mwh: 120, vazamento_pct: 1.5, incerteza_pct: 20 },
];

export function resultadoDemo(): { simulacao: true; data_referencia: string; ranking: Balanco[] } {
  return { simulacao: true, data_referencia: DATA_REFERENCIA, ranking: comparar(PLANTAS_DEMO) };
}

export function textoDemo(): string {
  const d = resultadoDemo();
  const linhas = [
    "ARA 981 — Captura de Carbono (SIMULAÇÃO rotulada, plantas fictícias)",
    `Data de referência fixa: ${d.data_referencia} · período: 365 dias`,
    "",
  ];
  for (const b of d.ranking) {
    linhas.push(
      `${b.nome}`,
      `  bruto ${b.bruto_t} t · armazenado ${b.armazenado_t} t · energia ${b.energia_mwh} MWh`,
      `  emissão da energia ${b.emissao_energia_t} t · vazamento ${b.vazamento_t} t`,
      `  LÍQUIDO ${b.liquido_t} t (faixa ${b.faixa_t[0]}..${b.faixa_t[1]} t, ${b.eficiencia_liquida_pct}% do bruto)`,
      `  ${b.veredito}`,
      "",
    );
  }
  linhas.push("Modelo de brinquedo educacional: não mede planta real nem certifica crédito.");
  return linhas.join("\n") + "\n";
}
