// Portfolio Armand Lecomte — affichage des cards et filtres.
// Tu n'as normalement rien à modifier ici : les projets sont dans projets.js.
(()=>{
const P=window.PROJETS||[];
const C=["#009ddc","#f26430","#6761a8","#009b72"];
const sky=(a,b,id)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id})"/>`;
const A={
sun:i=>sky("#1b1f5e","#f0733a","g"+i)+`<circle cx="160" cy="118" r="46" fill="#ffd34d"/><circle cx="160" cy="118" r="62" fill="#ffd34d" opacity=".18"/><rect y="130" width="320" height="50" fill="#2a1c3d"/><path d="M110 60l10 -24 10 24z M190 48l8 -18 8 18z" fill="#fff" opacity=".6"/><path d="M60 100v-30M52 78l8-8 8 8M260 80v30M252 102l8 8 8-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
cube:i=>sky("#0e1a2b","#223a5e","g"+i)+`<path d="M60 150h200M80 130h160M100 110h120" stroke="#3d6aa8" opacity=".5"/><g transform="translate(160 92)"><path d="M0 -50l48 26v52l-48 26l-48 -26v-52z" fill="#3fa0ff"/><path d="M0 2l48 -26v52l-48 26z" fill="#1f6fd1"/><path d="M0 2l-48 -26v52l48 26z" fill="#5fb6ff"/><path d="M0 -50l48 26l-48 26l-48 -26z" fill="#a9dcff"/></g><circle cx="262" cy="40" r="10" fill="#ffe27a"/><path d="M262 40L200 70" stroke="#ffe27a" stroke-dasharray="4 5" opacity=".7"/>`,
arcade:i=>sky("#2a0e4a","#c22b7a","g"+i)+`<rect x="112" y="30" width="96" height="150" rx="10" fill="#151026"/><rect x="124" y="46" width="72" height="56" rx="4" fill="#30e3ca"/><rect x="134" y="62" width="10" height="10" fill="#151026"/><rect x="168" y="56" width="16" height="16" fill="#ffde3b"/><rect x="124" y="112" width="72" height="20" rx="4" fill="#2b2245"/><circle cx="142" cy="122" r="6" fill="#ff4d6d"/><circle cx="168" cy="122" r="5" fill="#ffde3b"/><circle cx="182" cy="122" r="5" fill="#30e3ca"/><path d="M30 160h60M230 150h70" stroke="#ffde3b" stroke-width="3" opacity=".6"/>`,
vr:i=>sky("#0b3b3a","#16a085","g"+i)+`<g transform="translate(160 96)"><rect x="-80" y="-30" width="160" height="62" rx="26" fill="#1c1f26"/><rect x="-70" y="-20" width="64" height="42" rx="16" fill="#5ef2d1"/><rect x="6" y="-20" width="64" height="42" rx="16" fill="#5ef2d1"/><path d="M-60 -10l18 0" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M16 -10l18 0" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><path d="M-80 0h-30M80 0h30" stroke="#1c1f26" stroke-width="8"/></g><circle cx="40" cy="40" r="4" fill="#fff"/><circle cx="280" cy="30" r="3" fill="#fff"/><circle cx="260" cy="150" r="5" fill="#fff" opacity=".6"/>`,
floor:i=>sky("#fbeee0","#f5d4b3","g"+i)+`<g transform="translate(160 100)"><path d="M0 -50l110 45l-110 45l-110 -45z" fill="#fff" stroke="#c9a37f" stroke-width="2"/><path d="M-70 -8q20 -12 40 0t40 0t40 0t20 -2" stroke="#ff5a36" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-50 10q20 -12 40 0t40 0t40 0" stroke="#ff5a36" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g><path d="M50 40q6 -10 0 -20M62 44q6 -10 0 -20" stroke="#ff5a36" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>`,
shroom:i=>sky("#d9f2c8","#8fc46b","g"+i)+`<ellipse cx="160" cy="160" rx="140" ry="24" fill="#5c8f3a"/><rect x="146" y="98" width="28" height="56" rx="12" fill="#fff4e2"/><path d="M96 104q64 -86 128 0z" fill="#e64a3c"/><circle cx="140" cy="76" r="9" fill="#fff"/><circle cx="178" cy="70" r="7" fill="#fff"/><circle cx="200" cy="92" r="6" fill="#fff"/><circle cx="118" cy="96" r="5" fill="#fff"/><rect x="232" y="128" width="12" height="24" rx="5" fill="#fff4e2"/><path d="M222 132q16 -26 32 0z" fill="#f2a33a"/>`,
pigeon:i=>sky("#bfe3ff","#eaf6ff","g"+i)+`<rect y="148" width="320" height="32" fill="#9aa5b1"/><g transform="translate(150 104)"><ellipse cx="0" cy="10" rx="44" ry="32" fill="#8a93a6"/><circle cx="34" cy="-22" r="20" fill="#9fa8bb"/><path d="M52 -22l16 5l-16 5z" fill="#f2a33a"/><circle cx="40" cy="-26" r="4" fill="#151a22"/><path d="M14 -6q10 10 24 4" stroke="#5fbf9a" stroke-width="6" fill="none"/><path d="M-40 6q-20 -6 -34 6l30 10z" fill="#6f7890"/><path d="M-10 40v12M10 40v12" stroke="#f2a33a" stroke-width="4"/></g><g transform="translate(232 120) rotate(-30)"><rect x="-4" y="-22" width="8" height="40" rx="3" fill="#5a6270"/><path d="M-12 -30h24v12h-24z" fill="#5a6270"/></g>`
};

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const grid=document.getElementById("grid");
const count=document.getElementById("count");
const techBtn=document.getElementById("techBtn");
const techPanel=document.getElementById("techPanel");
const state={cat:"tous",tech:""};

const visuel=(p,i)=>{
  if(p.image) return `<img class="img" src="${esc(p.image)}" alt="Image du projet ${esc(p.nom)}" loading="lazy"${p.cadrage?` style="object-position:${esc(p.cadrage)}"`:""}>`;
  if(p.dessin&&A[p.dessin]) return `<svg class="img" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration du projet ${esc(p.nom)}">${A[p.dessin](i)}</svg>`;
  return `<div class="img placeholder" aria-hidden="true">${esc((p.nom||"?").charAt(0))}</div>`;
};

const card=(p,i)=>`<article class="card" style="--c:${C[i%C.length]}">
${visuel(p,i)}
<div class="body">
<div class="top"><h2>${esc(p.nom)}</h2><span class="when">${esc(p.date)}</span></div>
<p class="ctx">${esc(p.lieu)}</p>
<div class="sec"><h3>Le projet</h3><p>${esc(p.projet)}</p></div>
<div class="sec"><h3>Ma tâche</h3><p>${esc(p.tache)}</p></div>
<div class="tech">${(p.technologies||[]).map(k=>`<button type="button" data-tech="${esc(k)}" title="Voir les projets en ${esc(k)}">${esc(k)}</button>`).join("")}</div>
${p.lien?`<a class="go" href="${esc(p.lien)}">Voir le projet →</a>`:`<span class="nolink">Projet en cours, lien à venir</span>`}
</div></article>`;

// Liste des technologies, triée par nombre de projets puis par nom
const tally={};
P.forEach(p=>(p.technologies||[]).forEach(t=>tally[t]=(tally[t]||0)+1));
const techs=Object.keys(tally).sort((a,b)=>tally[b]-tally[a]||a.localeCompare(b,"fr"));

const drawPanel=()=>{
  techPanel.innerHTML=[`<button type="button" class="opt" data-t="" aria-pressed="${!state.tech}">Toutes</button>`]
    .concat(techs.map(t=>`<button type="button" class="opt" data-t="${esc(t)}" aria-pressed="${state.tech===t}">${esc(t)} <span>${tally[t]}</span></button>`)).join("");
};

const render=()=>{
  const list=P.filter(p=>(state.cat==="tous"||p.categorie===state.cat)&&(!state.tech||(p.technologies||[]).includes(state.tech)));
  grid.innerHTML=list.length?list.map(card).join(""):'<p class="empty">Aucun projet ne correspond à ces filtres.</p>';
  count.textContent=list.length+(list.length>1?" projets":" projet");
  techBtn.querySelector("b").textContent=state.tech||"Toutes";
  techBtn.classList.toggle("on",!!state.tech);
  drawPanel();
};

const openPanel=o=>{techPanel.hidden=!o;techBtn.setAttribute("aria-expanded",o)};
const setTech=t=>{state.tech=t;openPanel(false);render()};

document.querySelectorAll(".filter[data-f]").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filter[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
  state.cat=b.dataset.f;render();
}));
techBtn.addEventListener("click",e=>{e.stopPropagation();openPanel(techPanel.hidden)});
techPanel.addEventListener("click",e=>{const o=e.target.closest(".opt");if(o)setTech(o.dataset.t)});
grid.addEventListener("click",e=>{const t=e.target.closest("[data-tech]");if(t){setTech(t.dataset.tech);techBtn.scrollIntoView({block:"nearest"})}});
document.addEventListener("click",e=>{if(!techPanel.hidden&&!e.target.closest(".techwrap"))openPanel(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")openPanel(false)});

render();
})();
