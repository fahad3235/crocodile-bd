"use strict";
const C=window.CORE;
let lang=localStorage.getItem("crocodile-lang")||"en";
let tab=0;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=n=>lang==="bn"?C.bnDigits(n):String(n);
const t=()=>C.STR[lang];

function renderTabs(){
  $("tabs").innerHTML=t().tabs.map((x,i)=>`<button class="${i===tab?"on":""}" data-tab="${i}">${esc(x)}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
  $("tag").textContent=t().tag;
  $("lang").textContent=lang==="en"?"বাংলা":"English";
}
function render(){
  renderTabs();
  [viewGuide,viewSpecies,viewIdentify,viewPlaces,viewLog,viewQuiz][tab]();
}
function viewGuide(){
  $("main").innerHTML=C.FACTS.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f[lang].s)}</p></article>`).join("")
    +`<p class="safety">${esc(t().safety)}</p>`;
}
function viewSpecies(){
  $("main").innerHTML=`<div class="row"><input id="q" type="search" placeholder="${esc(t().search)}" aria-label="search">
    <select id="st"><option value="all">${esc(t().all)}</option><option value="endangered">${esc(t().endangered)}</option>
    <option value="critical">${esc(t().critical)}</option><option value="extinct-wild">${esc(t()["extinct-wild"])}</option></select></div><div id="list"></div>`;
  const draw=()=>{
    const rows=C.searchSpecies($("q").value,$("st").value,lang);
    $("list").innerHTML=rows.length?rows.map(sp=>`<article class="card"><h3>${esc(sp[lang].name)} <span class="sci">${esc(sp.sci)}</span></h3>
      <p><span class="badge ${sp.status}">${esc(t()[sp.status])}</span> ${esc(sp[lang].where)}</p><p>${esc(sp[lang].note)}</p></article>`).join("")
      :`<p class="empty">${esc(t().noResults)}</p>`;
  };
  $("q").oninput=draw;$("st").onchange=draw;draw();
}
function viewIdentify(){
  $("main").innerHTML=`<p>${esc(t().identifyIntro)}</p>`+C.FEATURES.map(f=>
    `<label class="check"><input type="checkbox" value="${f.id}"> ${esc(f[lang])}</label>`).join("")
    +`<div id="res"></div>`;
  const draw=()=>{
    const sel=[...document.querySelectorAll(".check input:checked")].map(x=>x.value);
    const rows=C.identify(sel).filter(r=>r.grade!=="none");
    $("res").innerHTML=rows.length?rows.map(r=>{
      const sp=C.SPECIES.find(s=>s.id===r.id);
      return `<article class="card"><h3>${esc(sp[lang].name)}</h3><p><span class="badge grade-${r.grade}">${esc(t()[r.grade])}</span> ${num(r.score)}</p></article>`;
    }).join(""):`<p class="empty">${esc(t().noMatch)}</p>`;
  };
  document.querySelectorAll(".check input").forEach(x=>x.onchange=draw);draw();
}
function viewPlaces(){
  $("main").innerHTML=C.PLACES.map(p=>`<article class="card"><h3>${esc(p[lang].name)}</h3><p>${esc(p[lang].note)}</p></article>`).join("");
}
function loadLog(){try{return JSON.parse(localStorage.getItem("crocodile-log")||"[]");}catch{return[];}}
function saveLog(rows){localStorage.setItem("crocodile-log",JSON.stringify(rows));}
function viewLog(){
  const rows=loadLog();
  const opts=["saltwater","gharial","mugger","unknown"].map(id=>{
    const label=id==="unknown"?t().unknown:C.SPECIES.find(s=>s.id===id)[lang].name;
    return `<option value="${id}">${esc(label)}</option>`;}).join("");
  $("main").innerHTML=`<div class="form">
    <label>${esc(t().place)}<input id="p" maxlength="80"></label>
    <label>${esc(t().date)}<input id="d" type="date"></label>
    <label>${esc(t().count)}<input id="n" type="number" min="1" max="999" value="1"></label>
    <label>${esc(t().species)}<select id="sp">${opts}</select></label>
    <button id="add" class="primary">${esc(t().add)}</button><p id="e" class="err" role="alert"></p></div>
    <p>${num(rows.length)} ${esc(t().total)}</p>
    <div id="rows">${rows.length?rows.map(r=>`<article class="card"><h3>${esc(r.place)}</h3><p>${esc(r.date)} · ${num(r.count)} · ${esc(r.species==="unknown"?t().unknown:C.SPECIES.find(s=>s.id===r.species)[lang].name)}</p></article>`).join(""):`<p class="empty">${esc(t().emptyLog)}</p>`}</div>
    <div class="row"><button id="exp">${esc(t().export)}</button><label class="filebtn">${esc(t().import)}<input id="imp" type="file" accept=".json,application/json" hidden></label><button id="erase">${esc(t().erase)}</button></div>`;
  $("add").onclick=()=>{
    const v={place:$("p").value.trim(),date:$("d").value,count:Number($("n").value),species:$("sp").value};
    const err=C.validateSighting(v,new Date().toISOString().slice(0,10));
    if(err){$("e").textContent=t()[err];return;}
    rows.push(v);saveLog(rows);viewLog();
  };
  $("exp").onclick=()=>{
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([JSON.stringify(rows,null,2)],{type:"application/json"}));
    a.download="crocodile-sightings.json";a.click();URL.revokeObjectURL(a.href);
  };
  $("imp").onchange=async e=>{
    try{const imported=C.parseImport(await e.target.files[0].text());saveLog(rows.concat(imported));viewLog();}
    catch{$("e").textContent=t().errImport;}
  };
  $("erase").onclick=()=>{saveLog([]);viewLog();};
}
function viewQuiz(){
  const best=Number(localStorage.getItem("crocodile-best")||0);
  $("main").innerHTML=C.QUIZ.map((q,i)=>`<fieldset class="card"><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>`
    +q[lang].o.map((o,j)=>`<label class="check"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")
    +`<p class="explain" id="x${i}"></p></fieldset>`).join("")
    +`<button id="check" class="primary">${esc(t().check)}</button><p id="score">${best?esc(t().best)+": "+num(best)+"/"+num(C.QUIZ.length):""}</p>`;
  $("check").onclick=()=>{
    const answers=C.QUIZ.map((q,i)=>{const sel=document.querySelector(`input[name=q${i}]:checked`);return sel?+sel.value:-1;});
    const score=C.quizScore(answers);
    C.QUIZ.forEach((q,i)=>{$("x"+i).textContent=(answers[i]===q.a?"✓ ":"✗ ")+q[lang].x;});
    if(score>best)localStorage.setItem("crocodile-best",String(score));
    $("score").textContent=`${t().score}: ${num(score)}/${num(C.QUIZ.length)} · ${t().best}: ${num(Math.max(best,score))}/${num(C.QUIZ.length)}`;
  };
}
$("lang").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("crocodile-lang",lang);render();};
render();
