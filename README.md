<p align="center">
  <img src="assets/demo.gif" width="820" alt="Três ventiladores gigantes de captura direta girando diante de uma floresta">
</p>

<p align="center">
  <img src="assets/logo.svg" width="96" alt="Ventilador de captura direta sobre pinheiros">
</p>

<h1 align="center">ARA 981 — Captura de Carbono</h1>

<p align="center"><em>CO₂ removido do ar e guardado com segurança — com a conta completa, incluindo a energia.</em></p>

<p align="center">
  <img src="assets/print.png" width="820" alt="Fileira de ventiladores gigantes diante da floresta, com o líquido simulado em destaque">
</p>

A **Captura de Carbono** simula o balanço de uma planta de **captura direta
do ar (DAC)**: quanto CO₂ bruto os ventiladores sugam, quanto vai de fato
para o armazenamento, quanta **energia** isso consome (e quanto essa energia
emite, conforme a fonte), quanto **vaza** do armazenamento e qual é o
**líquido removido**, com **faixa de incerteza**. Tudo **100% na sua
máquina**, em TypeScript só com a biblioteca padrão do Node 22+.

> **Simulação rotulada:** é um **modelo de brinquedo educacional** com
> parâmetros fictícios. Não mede planta real, não certifica crédito de
> carbono e não substitui estudo de engenharia. A lição que ele ensina é
> real, porém: a mesma planta com energia renovável remove líquido; com
> energia a carvão, emite mais do que guarda.

## Exemplo conferido (`./bin/ara981 demo`)

```
ARA 981 — Captura de Carbono (SIMULAÇÃO rotulada, plantas fictícias)
Data de referência fixa: 2026-12-16 · período: 365 dias

Ventania do Cerrado (fictícia)
  bruto 43800 t · armazenado 40296 t · energia 78840 MWh
  emissão da energia 3547.8 t · vazamento 161.18 t
  LÍQUIDO 36587.02 t (faixa 32196.57..40977.46 t, 83.53% do bruto)

Brisa Costeira (fictícia)
  LÍQUIDO 8450.48 t (faixa 6760.38..10140.58 t, 57.88% do bruto)

Fornalha a Carvão (fictícia)
  LÍQUIDO -24513.98 t (faixa -27455.66..-21572.31 t, -55.97% do bruto)
  líquido nulo ou negativo nesta simulação: a planta emite/vaza tanto quanto guarda
```

<p align="center">
  <img src="assets/grafico.svg" width="820" alt="Gráfico de barras: armazenado, emissão da energia e líquido das três plantas fictícias">
</p>

## Como rodar

Requer Node 22+ (type stripping nativo), zero dependências.

```sh
./bin/ara981 demo                          # balanço das 3 plantas fictícias
./bin/ara981 balanco exemplo/planta.json   # sua planta (JSON)
./bin/ara981 grafico assets/grafico.svg    # gráfico SVG determinístico
./bin/ara981 serve                         # http://127.0.0.1:9810
make check                                 # testes + diff do gráfico
```

Na página, três ventiladores gigantes giram diante da floresta; os
controles deslizantes ajustam capacidade, intensidade da energia e
vazamento, e o balanço é recalculado pela API local.

## API (só 127.0.0.1:9810)

| Rota | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara981","porta":9810}` |
| `GET /api/demo` | ranking simulado das plantas fictícias |
| `POST /api/balanco` | corpo = planta JSON → balanço com líquido e faixa |

## Testes

```sh
node --test tests/*.test.ts   # núcleo, demo/grafico determinísticos, servidor
```

## Privacidade

Local e privado: servidor só em `127.0.0.1`, sem rede externa, sem CDN,
sem telemetria. Seus parâmetros nunca saem da máquina.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
