// ARA 981 — Captura de Carbono: balanço SIMULADO e rotulado de captura
// direta do ar (DAC). Modelo de brinquedo educacional: NÃO mede uma planta
// real, NÃO certifica crédito de carbono. Só stdlib, 100% local.

export interface Planta {
  nome: string;
  capacidade_t_dia: number;      // CO2 bruto capturado por dia (t)
  dias: number;                  // período simulado
  eficiencia: number;            // fração do bruto que vai ao armazenamento (0..1)
  energia_mwh_por_t: number;     // energia gasta por tonelada bruta
  intensidade_kg_mwh: number;    // kg CO2 emitido por MWh da fonte de energia
  vazamento_pct: number;         // % do armazenado que vaza no período
  incerteza_pct: number;         // incerteza simétrica do líquido (%)
}

export interface Balanco {
  simulacao: true;
  rotulo: string;
  nome: string;
  dias: number;
  bruto_t: number;
  armazenado_t: number;
  energia_mwh: number;
  emissao_energia_t: number;
  vazamento_t: number;
  liquido_t: number;
  faixa_t: [number, number];
  liquido_por_dia_t: number;
  eficiencia_liquida_pct: number;
  veredito: string;
}

const r2 = (x: number): number => Math.round(x * 100) / 100;

function validar(p: Planta): void {
  if (!p || typeof p.nome !== "string" || p.nome.trim() === "") throw new Error("campo 'nome' obrigatório");
  const campos: Array<[string, number, number, number]> = [
    ["capacidade_t_dia", p.capacidade_t_dia, 0.01, 1e6],
    ["dias", p.dias, 1, 36500],
    ["eficiencia", p.eficiencia, 0.01, 1],
    ["energia_mwh_por_t", p.energia_mwh_por_t, 0, 100],
    ["intensidade_kg_mwh", p.intensidade_kg_mwh, 0, 5000],
    ["vazamento_pct", p.vazamento_pct, 0, 100],
    ["incerteza_pct", p.incerteza_pct, 0, 100],
  ];
  for (const [nome, v, min, max] of campos) {
    if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
      throw new Error(`campo '${nome}' fora do intervalo ${min}..${max}`);
  }
}

export function balanco(p: Planta): Balanco {
  validar(p);
  const bruto = p.capacidade_t_dia * p.dias;
  const armazenado = bruto * p.eficiencia;
  const energia = bruto * p.energia_mwh_por_t;
  const emissao = (energia * p.intensidade_kg_mwh) / 1000;
  const vazamento = (armazenado * p.vazamento_pct) / 100;
  const liquido = armazenado - emissao - vazamento;
  const margem = (Math.abs(liquido) * p.incerteza_pct) / 100;
  const veredito =
    liquido <= 0
      ? "líquido nulo ou negativo nesta simulação: a planta emite/vaza tanto quanto guarda"
      : emissao > armazenado * 0.5
        ? "líquido positivo, mas a energia consome mais da metade do armazenado — fonte limpa muda o jogo"
        : "líquido positivo nesta simulação (modelo de brinquedo, sem valor de certificação)";
  return {
    simulacao: true,
    rotulo: "SIMULAÇÃO educacional com parâmetros fictícios — não é medição nem crédito de carbono",
    nome: p.nome,
    dias: p.dias,
    bruto_t: r2(bruto),
    armazenado_t: r2(armazenado),
    energia_mwh: r2(energia),
    emissao_energia_t: r2(emissao),
    vazamento_t: r2(vazamento),
    liquido_t: r2(liquido),
    faixa_t: [r2(liquido - margem), r2(liquido + margem)],
    liquido_por_dia_t: r2(liquido / p.dias),
    eficiencia_liquida_pct: r2((liquido / bruto) * 100),
    veredito,
  };
}

export function comparar(plantas: Planta[]): Balanco[] {
  if (!Array.isArray(plantas) || plantas.length === 0) throw new Error("lista de plantas vazia");
  return plantas.map(balanco).sort((a, b) => b.liquido_t - a.liquido_t);
}
