// Placeholder product "photos" drawn as SVG until real photos exist.
function boardSVG(p, view){
  const pads = p.pins.map((n,i)=>{
    const x = 40 + i*(320/Math.max(p.pins.length-1,1));
    return `<circle cx="${x}" cy="250" r="7" fill="var(--pad)"/><text x="${x}" y="275" font-size="9" text-anchor="middle" fill="currentColor">${n}</text>`;
  }).join("");
  const label = {top:"TOP",bot:"BOTTOM",pin:"PINOUT",use:"IN USE"}[view];
  const body = view==="pin" ? pads :
    view==="bot" ? `<g opacity=".7">${[...Array(12)].map((_,i)=>`<circle cx="${60+i*25}" cy="${120+(i%3)*30}" r="3" fill="currentColor"/>`).join("")}</g><text x="200" y="250" font-size="11" text-anchor="middle" fill="currentColor">${p.id} · REV A · MADE IN INDIA</text>` :
    view==="use" ? `<path d="M30 150 H120 M280 150 H370" stroke="var(--copper)" stroke-width="6"/><rect x="120" y="100" width="160" height="100" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="200" y="155" font-size="12" text-anchor="middle" fill="currentColor">${p.name}</text>` :
    `<rect x="70" y="70" width="110" height="90" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="125" y="120" font-size="11" text-anchor="middle" fill="currentColor">U1</text>
     <circle cx="270" cy="115" r="35" fill="none" stroke="currentColor" stroke-width="2"/><text x="270" y="119" font-size="11" text-anchor="middle" fill="currentColor">L1</text>
     <path d="M180 100 H235 M180 130 H235 M125 160 V215 H300" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".7"/>
     <circle cx="300" cy="215" r="6" fill="var(--pad)"/><circle cx="60" cy="215" r="6" fill="var(--pad)"/>`;
  return `<svg viewBox="0 0 400 300" font-family="monospace" role="img" aria-label="${p.name} ${label}">
    <rect x="15" y="15" width="370" height="270" rx="14" fill="none" stroke="currentColor" stroke-width="2"/>
    ${body}<text x="28" y="38" font-size="10" fill="currentColor" opacity=".7">${p.id} · ${label}</text></svg>`;
}

function blankCards(n){
  return `<article class="card blank"><div class="img"><svg viewBox="0 0 400 300" aria-hidden="true"><rect x="15" y="15" width="370" height="270" rx="14" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="8 8" opacity=".5"/><circle cx="40" cy="40" r="7" fill="var(--pad)"/><circle cx="360" cy="260" r="7" fill="var(--pad)"/></svg></div>
    <div class="body"><span class="badge soon">Coming soon</span><h3>Planned to launch soon</h3><p>Details, pinout and buy links will appear here at launch.</p></div></article>`.repeat(n);
}
function cards(list){
  return list.map(p=>`
    <article class="card product" tabindex="0" data-id="${p.id}">
      <div class="img">${boardSVG(p,"top")}</div>
      <div class="body">
        <span class="badge ${p.tag==="Soon"?"soon":""}">${p.tag==="Soon"?"Coming soon":"Launch module"}</span>
        <h3>${p.name}</h3>
        <p>${p.short}</p>
        <div class="specs"><span>${p.id}</span>${Object.values(p.specs).slice(0,2).map(v=>`<span>${v}</span>`).join("")}</div>
      </div>
    </article>`).join("");
}
const grid = document.getElementById("grid");
if (grid) {
function render(f){
  // No products yet: show blank "coming soon" cards and hide the filters
  if (!products.length) { document.getElementById("filters").hidden = true; grid.innerHTML = blankCards(8); return; }
  document.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.f===f));
  grid.innerHTML = cards(products.filter(p=>f==="all"||p.cat===f));
}
render(new URLSearchParams(location.search).get("cat") || "all");
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest(".chip"); if(b) render(b.dataset.f);});



}

// Request form: emailed via FormSubmit (action="" in custom-design/index.html)
const reqForm = document.getElementById("reqForm");
if (reqForm) {
  const box = document.getElementById("alertBox");
  document.getElementById("f-next").value = location.origin + "/custom-design/?sent=1";
  if (new URLSearchParams(location.search).has("sent")) box.textContent = "Thanks! Your request was sent. We reply within two working days.";
  reqForm.addEventListener("submit", e => {
    const total = [...document.getElementById("f-files").files].reduce((n, f) => n + f.size, 0);
    if (total > 5 * 1048576) { e.preventDefault(); box.textContent = "Files are over 5 MB in total. Please share a link instead."; return; }
    box.textContent = "Sending…";
  });
}



if (window.founders) {
const person = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="11" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M12 58 a20 17 0 0 1 40 0" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
const photo = f => `<div class="frame"><div class="ph">${f.photo ? `<img src="${f.photo}" alt="${f.name}">` : person}</div></div>`;
const teamGrid = document.getElementById("teamGrid"), teamStrip = document.getElementById("teamStrip");
if (teamGrid) teamGrid.innerHTML = founders.map((f,i)=>`
  <article class="card member">
    <span class="ref">U${i+1}</span>
    ${photo(f)}
    <h3>${f.name}</h3>
    <div class="role">Co-founder · ${f.role}</div>
    ${f.bio ? `<p>${f.bio}</p>` : ""}
    <div class="mlinks"><a href="${f.linkedin}" aria-label="${f.name} on LinkedIn">in</a></div>
  </article>`).join("");
if (teamStrip) teamStrip.innerHTML = founders.map(f=>`<a href="/team/">${photo(f)}<div><b>${f.name}</b><span>${f.role}</span></div></a>`).join("");
}

// Hero: emblem reveal with glowing pads (click to replay)
const emb=document.getElementById("emb");
if (emb) {
[[49.5,21],[32.8,24],[66.9,24],[23.6,34.9],[76,34.9],[43.8,57.5],[55.4,57.5],[23.6,65.1],[76,65.1],[49.5,79.6]].forEach(([x,y],i)=>{
  const g=document.createElement("span");g.className="glow";g.style.left=x+"%";g.style.top=y+"%";g.style.animationDelay=(2.1+i*.08)+"s, "+(2.6+i*.2)+"s";emb.appendChild(g)});
const playEmb=()=>{emb.classList.remove("run");void emb.offsetWidth;emb.classList.add("run")};
emb.addEventListener("click",playEmb);

// Hero E: trace art across the hero, shown once the emblem intro finishes
{
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  let paths="",pulses="",vias="";
  for(let k=0;k<25;k++){
    let x=300+rnd()*250,y=14+k*20+rnd()*6,d=`M${x|0} ${y|0}`;
    while(x<1220){x+=60+rnd()*160;d+=` H${x|0}`;if(rnd()<.5){const dy=(rnd()<.5?-1:1)*(10+rnd()*30);x+=Math.abs(dy);y+=dy;d+=` L${x|0} ${y|0}`}}
    paths+=`<path class="tr" d="${d}"/>`;
    if(k%3===0)pulses+=`<path class="pl" d="${d}" style="animation-delay:${(-rnd()*5).toFixed(2)}s"/>`;
    const [sx,sy]=d.slice(1).split(" ");vias+=`<circle class="vd" cx="${sx}" cy="${sy}" r="4"/>`;
  }
  document.getElementById("traceArt").innerHTML=paths+pulses+vias;
  const hero=document.getElementById("hero");
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ht;
  window.heroIntro=()=>{hero.classList.remove("settled");playEmb();clearTimeout(ht);ht=setTimeout(()=>hero.classList.add("settled"), reduce?0:4600)};
  heroIntro();
}


}

// File box: list chosen files, highlight on drag
{
  const fi=document.getElementById("f-files"),fl=document.getElementById("fileList"),dz=fi&&fi.parentElement;
  if (fi) {
  fi.addEventListener("change",()=>{fl.textContent="";[...fi.files].forEach(f=>{const t=document.createElement("span");t.textContent=`${f.name} (${(f.size/1048576).toFixed(1)} MB)`;fl.appendChild(t)})});
  ["dragenter","dragover"].forEach(e=>fi.addEventListener(e,()=>dz.classList.add("over")));
  ["dragleave","drop"].forEach(e=>fi.addEventListener(e,()=>dz.classList.remove("over")));
  }
}

// Highlight the current page in the navbar
document.querySelectorAll("#links a").forEach(a=>{ if (a.getAttribute("href") === location.pathname) a.setAttribute("aria-current","page"); });

// Product detail with auto-rotating gallery
const pd = document.getElementById("pd");
if (pd) {
const gal = document.getElementById("gal"), dots = document.getElementById("dots");
let timer;
function openProduct(id){
  const p = products.find(x=>x.id===id);
  const views = ["top","bot","pin","use"];
  gal.querySelectorAll("svg").forEach(s=>s.remove());
  views.forEach(v=>gal.insertAdjacentHTML("afterbegin",boardSVG(p,v)));
  const slides = [...gal.querySelectorAll("svg")].reverse();
  dots.innerHTML = views.map((v,i)=>`<button aria-label="Image ${i+1}"></button>`).join("");
  let i = 0;
  const show = n => { i = n % slides.length; slides.forEach((s,k)=>s.classList.toggle("on",k===i)); [...dots.children].forEach((d,k)=>d.classList.toggle("on",k===i)); };
  [...dots.children].forEach((d,k)=>d.onclick=()=>{show(k);restart();});
  const restart = () => { clearInterval(timer); timer = setInterval(()=>show(i+1),3000); };
  show(0); restart();
  document.getElementById("info").innerHTML = `
    <span class="ref">${p.id}</span>
    <h2 style="margin-top:10px">${p.name}</h2>
    <p style="color:var(--silk-dim)">${p.short}</p>
    <div class="label" style="margin-top:16px">Electrical characteristics</div>
    <table class="ds">${Object.entries(p.specs).map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table>
    <div class="label">Pinout</div>
    <div class="pins">${p.pins.map(n=>`<span>${n}</span>`).join("")}</div>
    <div class="label" style="margin-top:16px">Buy</div>
    <div class="buy">
      <a class="btn pad" href="#" ${p.tag==="Soon"?'aria-disabled="true" style="opacity:.5;pointer-events:none"':""}>Amazon ↗</a>
      <a class="btn" href="#" ${p.tag==="Soon"?'aria-disabled="true" style="opacity:.5;pointer-events:none"':""}>Robu.in ↗</a>
      <a class="btn" href="/contact/">Bulk / lab enquiry</a>
    </div>
    <div class="label" style="margin-top:20px">Guides &amp; projects</div>
    ${(guides[p.id]||[]).length ? `<ul class="guides">${guides[p.id].map(([k,t])=>`<li><span class="ref">${k}</span> ${t}</li>`).join("")}</ul>` : `<p style="color:var(--silk-dim);margin:.4em 0 0">Published when this module launches.</p>`}`;
  pd.showModal();
}
pd.addEventListener("close",()=>clearInterval(timer));
grid.addEventListener("click",e=>{const c=e.target.closest(".product"); if(c) openProduct(c.dataset.id);});
grid.addEventListener("keydown",e=>{if(e.key==="Enter"){const c=e.target.closest(".product"); if(c) openProduct(c.dataset.id);}});
}

// Theme: black PCB (dark) / green PCB (light)
const root = document.documentElement;
document.getElementById("theme").onclick = () => { root.dataset.theme = root.dataset.theme==="dark"?"light":"dark"; try{localStorage.setItem("theme",root.dataset.theme)}catch(e){} };
document.getElementById("menu").onclick = () => document.getElementById("links").classList.toggle("open");
document.querySelectorAll("#links a").forEach(a=>a.addEventListener("click",()=>document.getElementById("links").classList.remove("open")));
