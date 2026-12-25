const $=id=>document.getElementById(id);
const fmt=n=>{if(n<1000)return Math.floor(n).toLocaleString("it-IT");const units=["K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];let i=-1;while(n>=1000&&i<units.length-1){n/=1000;i++}return n.toFixed(2)+units[i]};
const producers=[
["Mano verde","Un piccolo aiuto dall'orto",1,15],["Coniglio raccoglitore","Instancabile e veloce",5,100],["Serra automatica","Carote in ogni stagione",25,750],["Trattore di radici","Scava senza sosta",120,6000],["Fattoria lunare","Coltiva sotto le stelle",650,50000],["Api carotifere","Impollinazione dimensionale",3500,400000],["Portale dell'orto","Importa raccolti lontani",18000,3500000],["Drago delle carote","Fiamme fertilizzanti",95000,30000000],["Fabbrica quantica","Produce in più realtà",520000,300000000],["Dea della carota","Benedice il raccolto",3000000,4000000000],["Nave interdimensionale","Raccoglie in universi remoti",18000000,50000000000],["Singolarità vegetale","La produzione diventa infinita",120000000,8e11],["Costellazione dorata","Ogni stella è un orto",9e8,1e13],["Custode del multiverso","Piega le leggi del raccolto",7e9,1e14],["Carrot Engine","Il cuore della dimensione",6e10,1e15]
];
let s=JSON.parse(localStorage.getItem("carrotDimensionSave")||"null")||{carrots:0,total:0,essence:0,prestiges:0,owned:Array(15).fill(0),upgrades:[],dimension:1,last:Date.now()};
let tab="producers";
function rate(){return producers.reduce((a,p,i)=>a+s.owned[i]*p[2],0)*(1+s.essence*.1)*(1+(s.dimension-1)*.5)*(s.upgrades.includes("boost")?2:1)}
function cost(i){return Math.floor(producers[i][3]*Math.pow(1.16,s.owned[i]))}
function save(){s.last=Date.now();localStorage.setItem("carrotDimensionSave",JSON.stringify(s));$("saveBtn").textContent="Salvato ✓";setTimeout(()=>$("saveBtn").textContent="Salva",1200)}
function renderStats(){$("carrots").textContent=fmt(s.carrots);$("rate").textContent=fmt(rate());$("essence").textContent=fmt(s.essence);$("total").textContent=fmt(s.total);$("prestiges").textContent=s.prestiges}
function buy(i){let c=cost(i);if(s.carrots>=c){s.carrots-=c;s.owned[i]++;render();save()}}
function render(){renderStats();let c=$("content");if(tab==="producers"){c.innerHTML="<h2>Produttori</h2>"+producers.map((p,i)=>`<div class="item"><div><h3>${p[0]} <span class="muted">×${s.owned[i]}</span></h3><div class="muted">${p[1]} · +${fmt(p[2])}/s</div><div class="muted">Costo: ${fmt(cost(i))}</div></div><button class="action" data-buy="${i}" ${s.carrots<cost(i)?"disabled":""}>Compra</button></div>`).join("");c.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>buy(+b.dataset.buy))}
if(tab==="upgrades"){let owned=s.upgrades.includes("boost");c.innerHTML=`<h2>Upgrade</h2><div class="item"><div><h3>Raccolto raddoppiato</h3><div class="muted">Raddoppia tutta la produzione · Costo: 25.000</div></div><button class="action" id="boost" ${owned||s.carrots<25000?"disabled":""}>${owned?"Acquistato":"Compra"}</button></div>`;$("boost").onclick=()=>{s.carrots-=25000;s.upgrades.push("boost");render();save()}}
if(tab==="dimensions"){c.innerHTML=`<h2>Dimensioni</h2><p>Ogni dimensione aumenta la produzione del 50%.</p><p>Dimensione attuale: <b>${s.dimension}/10</b></p><p class="muted">Costo per la prossima dimensione: ${fmt(1e6*Math.pow(100,s.dimension-1))} carote.</p><button class="action" id="dimension" ${s.dimension>=10||s.carrots<1e6*Math.pow(100,s.dimension-1)?"disabled":""}>Sblocca dimensione</button>`;$("dimension").onclick=()=>{s.carrots-=1e6*Math.pow(100,s.dimension-1);s.dimension++;render();save()}}
if(tab==="prestige"){let gain=Math.floor(Math.sqrt(s.total/1e6));c.innerHTML=`<h2>Ascensione</h2><p>Ricomincia il raccolto ottenendo Essenza di Carota permanente.</p><p>Essenza ottenibile ora: <b>${fmt(gain)}</b></p><p class="muted">Servono almeno 1.000.000 carote raccolte in totale. L'essenza aumenta la produzione del 10% per punto.</p><button class="action" id="ascend" ${gain<1?"disabled":""}>Ascendi</button>`;$("ascend").onclick=()=>{if(gain<1)return;s.essence+=gain;s.prestiges++;s.carrots=0;s.owned=Array(15).fill(0);s.upgrades=[];s.dimension=1;render();save()}}
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));render()});
$("bigCarrot").onclick=()=>{s.carrots++;s.total++;renderStats()};
$("saveBtn").onclick=save;
let elapsed=Math.min(86400000,Date.now()-(s.last||Date.now()));s.carrots+=rate()*elapsed/1000*.5;
setInterval(()=>{let r=rate()/10;s.carrots+=r;s.total+=r;renderStats()},100);
setInterval(save,10000);render();
if("serviceWorker"in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
