// Página: estufa escura premium — arcos de vidro, grade de canteiros,
// acento lima neon, números grandes de luz/rega.
export function paginaHTML(): string {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 181 · Jardinagem do Zero</title>
<style>
:root{--acc:#a3e635;--bg:#0b120c;--card:rgba(255,255,255,.06);--line:rgba(255,255,255,.12);--txt:#f8fafc;--mut:#94a3b8}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:var(--txt);
background:radial-gradient(900px 520px at 15% -10%,rgba(163,230,53,.25),transparent),var(--bg)}
.arcos{height:120px;background:
 radial-gradient(circle at 10% 130%,transparent 118px,rgba(163,230,53,.35) 119px,transparent 122px),
 radial-gradient(circle at 32% 130%,transparent 118px,rgba(163,230,53,.28) 119px,transparent 122px),
 radial-gradient(circle at 54% 130%,transparent 118px,rgba(163,230,53,.35) 119px,transparent 122px),
 radial-gradient(circle at 76% 130%,transparent 118px,rgba(163,230,53,.28) 119px,transparent 122px),
 radial-gradient(circle at 98% 130%,transparent 118px,rgba(163,230,53,.35) 119px,transparent 122px)}
main{max-width:1080px;margin:-46px auto 0;padding:0 20px 60px}
h1{font-size:44px;margin:0 0 4px}h1 b{color:var(--acc)}
.sub{color:var(--mut);font-size:18px;margin:0 0 20px}
.pills{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}
.pill{border:1px solid var(--line);background:var(--card);color:var(--txt);padding:10px 20px;border-radius:999px;cursor:pointer;font-size:16px;backdrop-filter:blur(8px)}
.pill.on{background:var(--acc);color:#14240a;font-weight:800;border-color:var(--acc);box-shadow:0 0 24px rgba(163,230,53,.5)}
.canteiros{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
.canteiro{border-radius:18px;padding:18px;border:1px solid rgba(163,230,53,.35);
background:linear-gradient(180deg,rgba(163,230,53,.14),rgba(60,40,20,.55) 72%);
box-shadow:inset 0 -14px 0 rgba(43,28,14,.85)}
.canteiro h3{margin:0 0 4px}.canteiro p{margin:0;color:#d9f99d}
.canteiro strong{font-size:34px;display:block}
.painel{margin-top:22px;background:var(--card);border:1px solid var(--line);border-radius:26px;padding:24px;backdrop-filter:blur(12px)}
label{display:block;color:var(--mut);font-size:14px;margin:12px 0 6px}
input{width:100%;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:#101a10;color:var(--txt);font-size:16px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}
button.go{margin-top:20px;background:var(--acc);color:#14240a;border:0;padding:14px 30px;border-radius:999px;font-size:17px;font-weight:800;cursor:pointer;box-shadow:0 0 28px rgba(163,230,53,.45)}
.nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px;margin:20px 0}
.num{background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:20px;padding:18px}
.num small{color:var(--acc);font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.num strong{display:block;font-size:46px;margin-top:4px}
ol,ul{line-height:1.65}footer{color:#64748b;margin-top:34px}
</style></head><body>
<div class="arcos" aria-hidden="true"></div>
<main>
<h1>ARA 181 · <b>Jardinagem do Zero</b></h1>
<p class="sub">Solo, luz, rega e primeiras plantas — avalie o cantinho antes de plantar.</p>
<div class="pills" id="pills"></div>
<div class="canteiros">
 <div class="canteiro"><h3>Tomate</h3><strong>6–8 h</strong><p>de luz · vaso 10 L+</p></div>
 <div class="canteiro"><h3>Alface</h3><strong>4–6 h</strong><p>de luz · solo sempre úmido</p></div>
 <div class="canteiro"><h3>Manjericão</h3><strong>5–7 h</strong><p>de luz · belisque as pontas</p></div>
 <div class="canteiro"><h3>Suculenta</h3><strong>1x</strong><p>rega/semana · drenagem total</p></div>
 <div class="canteiro"><h3>Samambaia</h3><strong>2–4 h</strong><p>luz indireta · umidade alta</p></div>
</div>
<section class="painel">
 <h2>Seu cantinho serve para esta planta?</h2>
 <div class="cols">
  <div><label for="luz">Horas de luz por dia</label><input id="luz" type="number" value="6" min="0" max="14" step="0.5"></div>
  <div><label for="vaso">Vaso (litros)</label><input id="vaso" type="number" value="10" min="0.5" max="200" step="0.5"></div>
  <div><label for="regas">Regas por semana</label><input id="regas" type="number" value="3" min="0" max="14"></div>
 </div>
 <button class="go" id="go">Avaliar cantinho</button>
 <div id="saida"></div>
</section>
<footer>127.0.0.1:1810 · local e privado · guia para começar, observe sua planta</footer>
</main>
<script>
const plantas=[["tomate","Tomate"],["alface","Alface"],["manjericao","Manjericão"],["suculenta","Suculenta"],["samambaia","Samambaia"]];
let atual="tomate";
const pills=document.getElementById("pills");
plantas.forEach(([v,n])=>{const b=document.createElement("button");b.className="pill"+(v===atual?" on":"");
 b.textContent=n;b.onclick=()=>{atual=v;document.querySelectorAll(".pill").forEach(p=>p.classList.remove("on"));b.classList.add("on")};
 pills.appendChild(b)});
async function avaliar(){
 const corpo={planta:atual,luz_horas:Number(document.getElementById("luz").value),
  vaso_litros:Number(document.getElementById("vaso").value),regas_semana:Number(document.getElementById("regas").value)};
 const r=await fetch("/api/avaliar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(corpo)});
 const d=await r.json();const s=document.getElementById("saida");
 if(!r.ok){s.innerHTML="<p>"+d.erro+"</p>";return}
 s.innerHTML='<div class="nums">'
  +'<div class="num"><small>Nota</small><strong>'+d.nota+'</strong></div>'
  +'<div class="num"><small>Luz ideal</small><strong style="font-size:32px">'+d.luz_ideal+'</strong></div>'
  +'<div class="num"><small>Água/rega</small><strong>'+(d.agua_ml_por_rega/1000).toFixed(1).replace(".",",")+' L</strong></div>'
  +'<div class="num"><small>Regas</small><strong>'+d.regas_ideais_semana+'x</strong></div></div>'
  +"<p><b>"+d.nome+"</b> — "+d.veredito+". Solo: "+d.solo+". Colheita/uso: "+d.colheita+".</p>"
  +"<h3>Recomendações</h3><ul>"+d.recomendacoes.map(x=>"<li>"+x+"</li>").join("")+"</ul>"
  +"<h3>Primeiros passos</h3><ol>"+d.primeiros_passos.map(x=>"<li>"+x+"</li>").join("")+"</ol>";
}
document.getElementById("go").onclick=avaliar;avaliar();
</script></body></html>`;
}
