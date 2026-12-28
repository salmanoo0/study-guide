const sciReady=SCI.filter(s=>s.body);
const sciQs=sciReady.flatMap(s=>s.qs.map((q,n)=>({l:{id:s.id,n:'Section '+s.n,t:s.t},q,n,key:s.id+'-'+n})));

function sciHome(){
const n=Math.round(sciReady.length*100/SCI.length),next=SCI.find(s=>!s.body);
app.innerHTML=`<div class="sci"><section class="hero"><div class="hero-copy"><div class="eyebrow"><b>${i('calendar',15)} Semester 1</b><span></span> Physics</div>
<h1>Science <span>study guide</span></h1>
<div class="stats"><span>${i('book')} ${SCI.length} sections</span><span>${i('pen')} ${sciQs.length} questions</span></div>
<div class="group">${sciReady.map((s,n)=>`<a class="btn ${n?'glass':'primary'}" href="#${s.id}">Section ${s.n} ${i('arrow',18)}</a>`).join('')}</div></div><img src="storm.svg" alt="" class="art"></section>
<div class="dashboard"><section class="library"><div class="library-head"><h2>Sections</h2></div>
<section class="panel chapter">${SCI.map(s=>{const e=`<span class="emblem s${s.n}e">${s.body?s.sym:i('lock')}</span>`,name=`<h4><span>${s.n}</span> ${s.t}</h4><span class="topics">${s.topics}</span>`;
return s.body?`<div class="lesson"><a href="#${s.id}">${e}<div>${name}</div></a>${i('next',17)}</div>`:`<div class="lesson locked">${e}<div>${name}</div><small>Coming soon</small></div>`}).join('')}</section></section>
<aside>${progress(sciQs,'science-review')}<section class="panel coverage"><h3>Exam guide coverage <b>${n}%</b></h3><div class="track"><div style="width:${n}%"></div></div><p>${sciReady.length} of ${SCI.length} sections ready</p>${next?`<small>Next up: section ${next.n}, ${next.t.toLowerCase()}</small>`:''}</section></aside></div></div>`;
}
function sciHead(title,sub,extra=''){
return `<div class="page-head"><a href="#science" class="back">${i('back',17)}All sections</a><div class="eyebrow">${sub}</div><div class="headline"><h1>${title}</h1>${extra}</div></div>`}
function sciSection(s,tab){
const isQ=tab==='qs',at=sciReady.indexOf(s),p=sciReady[at-1],nx=sciReady[at+1];
app.innerHTML=`<div class="reader sci">${sciHead(s.t,'Science &nbsp; / &nbsp; Section '+s.n)}
<nav class="tabs" aria-label="Section parts"><a class="${isQ?'':'active'}" href="#${s.id}">${i('book',17)}Notes and models</a><a class="${isQ?'active':''}" href="#${s.id}/qs">${i('pen',17)}Practice</a><a class="docbtn" href="${s.doc}" download>${i('download',17)}Word notes</a></nav>
${isQ?practice(sciQs.filter(q=>q.l.id===s.id)):`<div class="jump" role="navigation" aria-label="Topics in this section">${s.body.map(([k,t])=>`<button data-topic="${k}">${t}</button>`).join('')}</div>
${s.body.map(([k,t,h])=>`<section class="panel topic" id="t-${k}"><h2>${t}</h2>${h.replace(/@(\w+)@/g,(_,m)=>Model.html(m))}</section>`).join('')}
<div class="line"><a class="btn primary" href="#${s.id}/qs">Practice ${s.qs.length} questions ${i('arrow',17)}</a><a class="btn" href="${s.doc}" download>${i('download',17)}Download the Word notes</a></div>`}
<div class="line pager">${p?`<a href="#${p.id}">${i('prev',16)}Section ${p.n}</a>`:'<span></span>'}${nx?`<a href="#${nx.id}">Section ${nx.n}${i('next',16)}</a>`:`<a href="#science">All sections${i('next',16)}</a>`}</div></div>`;
isQ?score():Model.start(app);
}
let sciMissed=[];
function sciReview(){
if(lastHash!=='science-review')sciMissed=sciQs.filter(q=>state(q)==='m');
app.innerHTML=`<div class="reader sci">${sciHead('Review missed questions','Science')}${practice(sciMissed,true)}</div>`;score()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b)el('t-'+b.dataset.topic).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
