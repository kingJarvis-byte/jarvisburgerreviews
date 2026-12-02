const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LAYERS=[["bun","bun-t"],["sauce","l-sauce"],["toppings","l-top"],["patty","l-patty"],["bun","bun-b"]];
const fmt=d=>{const t=new Date(d+"T00:00");return isNaN(t)?d:t.toLocaleDateString("en-AU",{day:"numeric",month:"short",year:"numeric"})};
function row(r){
  const n=k=>Math.max(0,Math.min(10,+r[k]||0));
  const layers=LAYERS.map(([k,c])=>`<i class="${c}" style="--v:${n(k)}"></i>`).join("");
  const facts=[r.place,r.city,fmt(r.date),r.price].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("");
  const txt=`bun ${n("bun")}, patty ${n("patty")}, toppings ${n("toppings")}, sauce ${n("sauce")}`;
  return `<article class="row"><div class="ph">${r.photo?`<img src="${esc(r.photo)}" alt="${esc(r.name)}" loading="lazy">`:"No photo yet"}</div>
<div class="info"><h3>${esc(r.name)}</h3><p class="sub">${facts}</p><p class="verdict">${esc(r.verdict)}</p></div>
<div class="side"><div><div class="score">${(+r.score||0).toFixed(1)}<small>/10</small></div><div class="stack" role="img" aria-label="${txt}">${layers}</div></div><p class="legend">${txt}</p></div></article>`;
}
