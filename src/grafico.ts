import { resultadoDemo } from "./demo.ts";

// Gráfico SVG determinístico (byte a byte): balanço das plantas fictícias.
export function graficoSvg(): string {
  const ranking = resultadoDemo().ranking;
  const W = 880, H = 420, base = 340, escala = 0.0075;
  const cores = ["#2e7d4f", "#b03a2e", "#c98a1b"];
  let barras = "";
  ranking.forEach((b, i) => {
    const x = 110 + i * 250;
    const hArm = Math.max(2, b.armazenado_t * escala);
    const hEmi = Math.max(2, b.emissao_energia_t * escala);
    const hLiq = Math.max(2, Math.abs(b.liquido_t) * escala);
    const yLiq = b.liquido_t >= 0 ? base - hLiq : base;
    barras +=
      `<rect x="${x}" y="${(base - hArm).toFixed(1)}" width="52" height="${hArm.toFixed(1)}" fill="#7fb069"/>` +
      `<rect x="${x + 58}" y="${(base - hEmi).toFixed(1)}" width="52" height="${hEmi.toFixed(1)}" fill="#8d6e63"/>` +
      `<rect x="${x + 116}" y="${yLiq.toFixed(1)}" width="52" height="${hLiq.toFixed(1)}" fill="${cores[i]}"/>` +
      `<text x="${x + 84}" y="${base + 24}" text-anchor="middle" font-size="13" fill="#21301f">${b.nome.split(" (")[0]}</text>` +
      `<text x="${x + 142}" y="${(b.liquido_t >= 0 ? base - hLiq - 8 : base + hLiq + 18).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="bold" fill="${cores[i]}">${b.liquido_t} t</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#eef5e9"/>
<text x="440" y="42" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#21301f">Balanço simulado de captura direta (365 dias, plantas fictícias)</text>
<text x="440" y="68" text-anchor="middle" font-size="13" fill="#5a6b57">verde-claro: armazenado · marrom: emissão da energia · cor forte: líquido removido</text>
<line x1="60" y1="${base}" x2="840" y2="${base}" stroke="#21301f" stroke-width="2"/>
${barras}
<text x="440" y="402" text-anchor="middle" font-size="12" fill="#5a6b57">ARA 981 · simulação educacional rotulada — não é medição nem crédito de carbono</text>
</svg>
`;
}
