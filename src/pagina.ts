// UI-objeto: fileira de ventiladores gigantes de captura direta diante de
// uma floresta. As pás giram (CSS), os contadores vêm da API local.
export const PAGINA_HTML = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 981 — Captura de Carbono</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:linear-gradient(#cfe8f7 0 55%,#9cc184 55% 100%);color:#21301f;min-height:100vh}
header{text-align:center;padding:22px 12px 4px}h1{margin:0;font-size:34px;letter-spacing:1px}
.sub{font-style:italic;color:#3d5540}.selo{display:inline-block;background:#fff3cd;border:2px dashed #b8860b;border-radius:8px;padding:4px 12px;font-size:13px;margin-top:8px}
.cena{position:relative;height:300px;overflow:hidden}
.floresta{position:absolute;bottom:0;left:0;right:0;font-size:64px;letter-spacing:-14px;white-space:nowrap;color:#2e5d33;opacity:.85;line-height:1}
.fileira{position:absolute;bottom:26px;left:0;right:0;display:flex;justify-content:center;gap:56px}
.vent{text-align:center}.aro{width:150px;height:150px;border:10px solid #455a64;border-radius:50%;background:rgba(255,255,255,.35);position:relative;margin:auto;box-shadow:0 6px 14px rgba(0,0,0,.25)}
.pas{position:absolute;inset:6px;animation:gira 3.2s linear infinite}
.pas i{position:absolute;left:50%;top:50%;width:16px;height:62px;background:#78909c;border-radius:50% 50% 50% 50%/70% 70% 30% 30%;transform-origin:50% 0}
.pas i:nth-child(1){transform:translate(-50%,-100%) rotate(0deg)}
.pas i:nth-child(2){transform:translate(-50%,-100%) rotate(120deg);transform-origin:50% 100%}
.pas i:nth-child(3){transform:translate(-50%,0) rotate(240deg)}
@keyframes gira{to{transform:rotate(360deg)}}
.eixo{position:absolute;left:50%;top:50%;width:26px;height:26px;background:#37474f;border-radius:50%;transform:translate(-50%,-50%)}
.poste{width:14px;height:64px;background:#546e7a;margin:-4px auto 0}
.painel{max-width:900px;margin:6px auto 34px;background:#fdfdf6;border:3px solid #2e5d33;border-radius:14px;padding:18px 22px;box-shadow:0 8px 22px rgba(0,0,0,.2)}
label{display:block;font-size:14px;margin:10px 0 2px}input[type=range]{width:100%}
button{background:#2e7d4f;color:#fff;border:0;border-radius:9px;padding:11px 22px;font-size:16px;cursor:pointer;font-family:inherit}
#saida{white-space:pre-wrap;background:#eef5e9;border-radius:9px;padding:12px;margin-top:14px;font-size:15px}
</style></head><body>
<header><h1>🌀 ARA 981 — Captura de Carbono</h1>
<div class="sub">Ventiladores gigantes sugando CO₂ do ar, com a floresta olhando.</div>
<div class="selo">⚠ SIMULAÇÃO educacional rotulada — plantas fictícias, sem valor de crédito de carbono</div></header>
<div class="cena"><div class="floresta">🌲🌳🌲🌳🌲🌳🌲🌳🌲🌳🌲🌳🌲🌳🌲🌳</div>
<div class="fileira">
<div class="vent"><div class="aro"><div class="pas"><i></i><i></i><i></i></div><div class="eixo"></div></div><div class="poste"></div></div>
<div class="vent"><div class="aro"><div class="pas" style="animation-duration:2.4s"><i></i><i></i><i></i></div><div class="eixo"></div></div><div class="poste"></div></div>
<div class="vent"><div class="aro"><div class="pas" style="animation-duration:4.1s"><i></i><i></i><i></i></div><div class="eixo"></div></div><div class="poste"></div></div>
</div></div>
<main class="painel">
<label>Capacidade bruta: <b id="vcap">120</b> t/dia</label>
<input id="cap" type="range" min="10" max="400" value="120">
<label>Intensidade da energia: <b id="vint">45</b> kg CO₂/MWh (45≈renovável · 820≈carvão)</label>
<input id="int" type="range" min="0" max="1000" value="45">
<label>Vazamento do armazenamento: <b id="vvaz">0.4</b>% no ano</label>
<input id="vaz" type="range" min="0" max="10" step="0.1" value="0.4">
<p><button id="rodar">Simular 365 dias</button></p>
<div id="saida">Ajuste os ventiladores e simule. O líquido é o que sobra depois da energia e do vazamento.</div>
</main>
<script>
const $=id=>document.getElementById(id);
for(const [r,v] of [["cap","vcap"],["int","vint"],["vaz","vvaz"]])
  $(r).addEventListener("input",()=>$(v).textContent=$(r).value);
$("rodar").onclick=async()=>{
  const corpo={nome:"Planta do painel (fictícia)",capacidade_t_dia:+$("cap").value,dias:365,
    eficiencia:0.92,energia_mwh_por_t:1.8,intensidade_kg_mwh:+$("int").value,
    vazamento_pct:+$("vaz").value,incerteza_pct:12};
  const r=await fetch("/api/balanco",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(corpo)});
  const b=await r.json();
  $("saida").textContent=r.ok?
    "Bruto "+b.bruto_t+" t · armazenado "+b.armazenado_t+" t\\nEnergia "+b.energia_mwh+" MWh → emite "+b.emissao_energia_t+" t · vazamento "+b.vazamento_t+" t\\nLÍQUIDO "+b.liquido_t+" t (faixa "+b.faixa_t[0]+".."+b.faixa_t[1]+" t)\\n"+b.veredito+"\\n("+b.rotulo+")"
    :"Erro: "+b.erro;
};
</script></body></html>
`;
