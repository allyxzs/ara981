import { readFileSync, writeFileSync } from "node:fs";
import { balanco, type Planta } from "./carbono.ts";
import { textoDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { criarServidor, PORTA_PADRAO } from "./servidor.ts";

const VERSAO = "ara981 1.0.0";
const [cmd, ...args] = process.argv.slice(2);

function ajuda(): void {
  console.log(`${VERSAO} — Captura de Carbono (simulação rotulada, local/privado)
Uso:
  ara981 demo                      balanço das 3 plantas fictícias
  ara981 balanco <planta.json>     balanço simulado de uma planta
  ara981 grafico [arquivo.svg]     gráfico SVG determinístico
  ara981 serve [--porta N]         página + API em 127.0.0.1:${PORTA_PADRAO}
  ara981 --version`);
}

if (cmd === "--version" || cmd === "-v") console.log(VERSAO);
else if (cmd === "demo") process.stdout.write(textoDemo());
else if (cmd === "balanco") {
  if (!args[0]) { console.error("uso: ara981 balanco <planta.json>"); process.exit(2); }
  const planta = JSON.parse(readFileSync(args[0], "utf-8")) as Planta;
  console.log(JSON.stringify(balanco(planta), null, 2));
} else if (cmd === "grafico") {
  const destino = args[0] ?? "assets/grafico.svg";
  writeFileSync(destino, graficoSvg());
  console.log(`gráfico gravado em ${destino}`);
} else if (cmd === "serve") {
  const i = args.indexOf("--porta");
  const porta = i >= 0 ? Number(args[i + 1]) : PORTA_PADRAO;
  criarServidor().listen(porta, "127.0.0.1", () =>
    console.log(`ARA 981 em http://127.0.0.1:${porta} (só local)`));
} else ajuda();
