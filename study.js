const el=id=>document.getElementById(id),app=el('app'),screenBox=el('screen');
const icons={
trend:'M3 18L10 11L14 15L21 6M14 6H21V13',
layers:'M2 8L12 3 22 8 12 13Z M2 12L12 17 22 12M2 16L12 21 22 16',
book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 7h8M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h.1M16 17h.1',
flask:'M9 3h6m-5 0v6L3 19q-1 2 2 2h14q3 0 2-2L14 9V3M7 14h10',
lock:'M6 11h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM7 11V7a5 5 0 0 1 10 0v4m-5 5v2',
sound:'M11 4 6 9H2v6h4l5 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
mute:'M11 4 6 9H2v6h4l5 5ZM16 9l6 6m0-6-6 6',
moon:'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
stack:'M2 7 12 2l10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
pen:'M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1ZM14 5l5 5M4 15l5 5',
slides:'M3 4h18v13H3zM1 4h22M12 17v5m-4 0 4-3 4 3M7 13l3-4 3 2 4-4',
arrow:'M4 12h16m-7-7 7 7-7 7',next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',down:'m5 9 7 7 7-7',
check:'M4 12l5 5L20 6',cross:'M6 6l12 12M6 18 18 6',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5 5 5',
save:'M5 5q0-2 2-2h10q2 0 2 2v16l-7-5-7 5Z',
shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
full:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5 6-6V3l3-2v3h3l-3 3h-3',
back:'M20 12H4m7-7-7 7 7 7',eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
retry:'M4 10a8 8 0 1 1 2 8M4 4v6h6',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10v.1',
calendar:'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',pie:'M20 14a8 8 0 1 1-10-10v10ZM14 2a8 8 0 0 1 8 8h-8Z',
graph:'M3 3v18h18M6 15l5-7 4 4 6-8',list:'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
};
const i=(id,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[id]}"/></svg>`;
function read(key,def){try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}}
let cloudWrite=null;
function put(k,v,field){
if(cloudWrite && k!=='study-sound'){cloudWrite(k,field);return}try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const st=read('sg',{}), saved=new Set(read('study-saved',[])), pages=read('study-pages',{});
let sound=read('study-sound',true),ac,lastHover=0,last=read('study-last',''),filter='all',search='',folded=new Set(),lastHash='',mixList=[],reviewList=[],deck=null;
const qs=done.flatMap(l=>l.qs.map((q,n)=>({l,q,n,key:l.id+n}))),total=qs.length,slides=Object.values(S).reduce((a,b)=>a+b,0);
function layout(){
el('subjects').innerHTML=[['home','Math','calc'],['english','English','book'],['science','Science','flask']].map(([k,t,ic])=>`<a href="#${k}" data-sub="${k}">${i(ic,18)}${t}${k==='english'?i('lock',13):''}</a>`).join('');
prefs()
}
function prefs(){
let dark=document.documentElement.dataset.theme==='dark';
for(const [id,ic,title,on] of [['sound',sound?'sound':'mute',sound?'Mute sounds':'Enable sounds',sound],['theme',dark?'sun':'moon',dark?'Use light mode':'Use dark mode',dark]]){
const b=el(id);b.innerHTML=i(ic,21);b.title=title;b.setAttribute('aria-pressed',on)}
}
el('sound').onclick=()=>{sound=!sound;put('study-sound',sound);prefs();notify(sound?'Sound on':'Muted')};
el('theme').onclick=()=>{let t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('study-theme',t)}catch{}prefs()};
function unlock(){
if(!sound)return;
try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}
}
function tone(name){
if(!sound||!ac)return;
let hover=name==='hover',notes=hover?[790]:name==='good'?[590,885,1180]:name==='save'?[660,990]:name==='back'?[440,330]:[520,725];
notes.forEach((f,n)=>{let t=ac.currentTime+n*(name==='good'?.072:.033),o=ac.createOscillator(),v=ac.createGain(),len=hover?.055:.15;
o.type='sine';o.frequency.setValueAtTime(f*.92,t);o.frequency.exponentialRampToValueAtTime(f,t+.018);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(hover?.013:.042,t+.007);v.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+len+.01)})
}
addEventListener('pointerdown',unlock);addEventListener('keydown',unlock);
document.addEventListener('pointerover',e=>{
const b=e.target.closest('a,button:not(:disabled),summary,select');if(!b||b.contains(e.relatedTarget)||e.pointerType!=='mouse'||performance.now()-lastHover<85)return;
lastHover=performance.now();tone('hover')
});
document.addEventListener('click',e=>{const b=e.target.closest('a,button,summary');if(!b)return;unlock();tone(b.dataset.mark==='g'?'good':b.hasAttribute('data-save')?'save':b.dataset.mark==='m'?'back':'tap')});
let timer;function notify(s){el('toast').textContent=s;el('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>el('toast').classList.remove('show'),1600)}
const state=q=>st[q.key],find=id=>done.find(l=>l.id===id),correct=l=>qs.filter(q=>(!l||q.l.id===l.id)&&state(q)==='g').length;
const symbol={l11:'x²',l12:'( )',l13:'ℝ',l15:'±',l16:'÷',l17:'a(b)',l18:i('graph',23),l23:'=',l24:'2x'};
const emblem=l=>`<span class="emblem ${l.id}">${l.lock?i('lock'):symbol[l.id]}</span>`;
const bookmark=l=>`<button class="bookmark tool" data-save="${l.id}" aria-label="Save lesson ${l.n}" title="${saved.has(l.id)?'Remove bookmark':'Bookmark lesson'}" aria-pressed="${saved.has(l.id)}">${i('save',20)}</button>`;
const meta=l=>`<span class="meta">${i('pen',14)}${l.qs.length} questions ${l.slides?`<span>·</span>${i('slides',15)}${S[l.slides]} slides`:''}</span>`;
function hero(){
let resume=find(last.split('/')[0]),first=resume||done[0];
return `<section class="hero"><div class="hero-copy"><div class="eyebrow"><b>${i("calendar",15)} Semester 1</b><span></span> Chapters 1–4</div>
<h1>Math <span>study guide</span></h1>
<div class="stats"><span>${i('book')} ${done.length} lessons</span><span>${i('pen')} ${total} questions</span><span>${i('slides')} ${slides} slides</span></div>
<div class="group"><a class="btn primary" href="#${resume&&/^l\d\d(\/(qs|slides))?$/.test(last)?last:first.id}">${resume?'Continue studying':'Start studying'} ${i('arrow',18)}</a><a class="btn glass" href="#mix">${i('shuffle',18)}Mixed practice</a></div>${resume?'<div class="resume">Lesson '+resume.n+' · '+resume.t+(last.endsWith('/slides')?' · Slide '+(pages[resume.id]||1):last.endsWith('/qs')?' · Practice':'')+'</div>':''}</div><img src="landscape.svg" alt="" class="art"></section>`
}
function sparkle(button){
  if(!button.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const r=button.getBoundingClientRect();
  for(let n=0;n<8;n++){
    const star=document.createElement('span'),theta=Math.PI*n/4,d=n%2?46:62;
    star.className='sparkle';star.setAttribute('aria-hidden','true');
    star.textContent=n%2?'✦':'★';star.style.color=['#ffbc40','#21938b','#20bf9b'][n%3];
    star.style.left=(r.left+r.width/2)+'px';star.style.top=(r.top+r.height/2)+'px';document.body.append(star);
    const flight=star.animate([{opacity:1,transform:'scale(.5)'},{opacity:1,offset:.5},{opacity:0,transform:'translate('+Math.cos(theta)*d+'px,'+Math.sin(theta)*d+'px) rotate(80deg) scale(1.2)'}],{duration:580,easing:'ease-out'});
    flight.onfinish=flight.oncancel=()=>star.remove();
  }
}
function lessonMeter(l){
return '<span class="meter" aria-label="'+correct(l)+' of '+l.qs.length+' mastered">'+l.qs.map((_,n)=>'<span class="'+(st[l.id+n]||'')+'"></span>').join('')+'</span>'
}
function progress(list=qs,review='review'){
let total=list.length,g=list.filter(q=>state(q)==='g').length,m=list.filter(q=>state(q)==='m').length,pct=Math.round(g*100/total);
return `<section class="panel progress"><h2>Your progress <span class="chart-icon">${i("trend",18)}</span></h2><div class="progress-inner"><div class="ring" style="--g:${g*360/total}deg;--m:${(g+m)*360/total}deg"><div><strong>${pct}%</strong><small>Mastered</small></div></div>
<div class="legend">${[['Got it',g],['Missed it',m],['Not started',total-g-m]].map(([s,n])=>`<div><em></em>${s}<b>${n}</b></div>`).join('')}</div></div>
${m?`<a class="btn wide" href="#${review}">${i('retry')}Review missed (${m})</a>`:`<p class="progress-note">${g===total?'You got every question right!':g?'Keep going! Mark questions as you practice.':'Mark your answers in practice to see your progress here.'}</p>`}</section>`
}
function sidebar(){let next=all.find(l=>l.lock),n=Math.round(done.length/all.length*100);
return progress()+`<a class="tip" href="#mistakes"><img class="notebook" width="110" height="110" src="notebook.svg" alt="">
<h2>Mistakes to avoid</h2><p>${M.length} common errors<br>and how to avoid them.</p><b>Review tips ${i('arrow',16)}</b></a>
<section class="panel coverage"><h3>Syllabus coverage <b>${n}%</b></h3><div class="track"><div style="width:${n}%"></div></div><p>${done.length} of ${all.length} lessons ready</p><small>Next up · ${next.n} ${next.t}</small></section>`}

function home(){
app.innerHTML=hero()+`<div class="dashboard"><section class="library"><div class="library-head"><h2>Lessons</h2><a class="mini" href="#mistakes">Mistakes ${i('arrow',14)}</a><div class="switch"><button data-filter="all">All</button><button data-filter="saved">${i('save',16)}Saved</button></div>
<label class="search">${i('search',18)}<input id="search" type="search" placeholder="Search lessons" aria-label="Search lessons"><kbd>/</kbd></label></div><div id="chapters"></div></section><aside>${sidebar()}</aside></div>`;
el('search').value=search;el('search').oninput=e=>{search=e.target.value;chapters()};
chapters()
}
function chapters(){
app.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',filter===b.dataset.filter));
let s=search.toLowerCase().trim();
el('chapters').innerHTML=C.map(c=>{
let rows=c.lessons.filter(l=>(filter==='all'||saved.has(l.id))&&[l.n,l.t,c.name,c.sub].join(' ').toLowerCase().includes(s));
if(!rows.length)return '';
return `<details class="panel chapter" data-ch="${c.id}" ${s||filter==='saved'||!folded.has(c.id)?'open':''}><summary><span class="ch-num">${i("layers",16)} Chapter ${c.id}</span><div class="ch-name"><h3>${c.name.split(': ')[1]}</h3><small>${c.sub}</small></div>${i('down',18)}</summary>
${rows.map(l=>l.lock?`<div class="lesson locked">${emblem(l)}<div><h4>${l.n} &nbsp; ${l.t}</h4></div><small>Coming soon</small></div>`:`<div class="lesson"><a href="#${l.id}">${emblem(l)}<div><h4><span>${l.n}</span> ${l.t}</h4>${meta(l)}</div>${lessonMeter(l)}${correct(l)===l.qs.length?`<span class="complete">${i('check',16)}</span>`:''}</a>${bookmark(l)}${i('next',17)}</div>`).join('')}</details>`
}).join('')||`<section class="panel empty">${i(search?'search':'save',32)}<h3>${search?'No lessons found':'No saved lessons yet'}</h3><p>${search?'Try a different lesson name or number.':'Select the bookmark beside any lesson to keep it here.'}</p><button class="btn" data-filter="reset">View all lessons</button></section>`;
app.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(!s&&filter==='all')d.open?folded.delete(d.dataset.ch):folded.add(d.dataset.ch)})
}
function tabs(l,tab){
return `<nav class="tabs" aria-label="Lesson sections">${[['notes','book','Key points'],['qs','pen','Practice'],['slides','slides','Slides']].map(([k,ic,t])=>`<a class="${k===tab?'active':''}" href="#${l.id}/${k}">${i(ic,17)}${t}</a>`).join('')}</nav>`
}
function heading(title,eyebrow,extra=''){
return `<div class="page-head"><a href="#home" class="back">${i('back',17)}All lessons</a><div class="eyebrow">${eyebrow}</div><div class="headline"><h1>${title}</h1>${extra}</div></div>`
}
function notes(l){
return `<section class="panel notes">${l.notes.map((note,n)=>typeof note==='string'?`<div class="point"><span class="num">${n+1}</span><div>${note}</div></div>`:`<div class="callout">${i('info',21)}<div><b>${note.warn?'Watch out':'Slide correction'}</b><p>${note.warn||note.fix}</p></div></div>`).join('')}</section><div class="line"><a class="btn primary" href="#${l.id}/qs">Practice ${l.qs.length} questions ${i('arrow',17)}</a></div>`
}
let activeQs=[];
function practice(list,showLesson=false){
activeQs=list;
if(!list.length)return '<section class="panel empty"><h3>No missed questions</h3><p>Choose “Missed it” during practice to add a question here.</p><a href="'+(location.hash.startsWith('#sci')?'#s1/qs">Practice section 1':'#mix">Try mixed practice')+'</a></section>';
return `<div class="line desc"><span>Try each question before revealing the answer.</span><b id="score"></b></div>`+
list.map(({q,l,key},idx)=>`<article class="panel question"><div class="point"><span class="num">${idx+1}</span><div>${showLesson?`<a class="source" href="#${l.id}">${l.n} · ${l.t}</a>`:''}<h3>${q[0]}</h3></div></div>
<div id="answer${idx}" hidden class="answer"><b>${q[1]}</b>${q[2]?`<p>${q[2]}</p>`:''}</div>
<div class="group"><button class="btn reveal" aria-expanded="false" aria-controls="answer${idx}" data-answer="${idx}">${i('eye',17)}Show answer</button>
${[['m','retry','Missed it'],['g','check','Got it']].map(([m,ic,t])=>`<button class="btn mark" data-mark="${m}" data-key="${key}" aria-pressed="${st[key]===m}">${i(ic,16)}${t}</button>`).join('')}</div></article>`).join('')
}
function score(){if(el('score'))el('score').textContent=activeQs.filter(q=>state(q)==='g').length+' of '+activeQs.length+' got it'}
function lesson(l,section){
last=l.id+(['slides','qs'].includes(section)?'/'+section:'');put('study-last',last);
let n=done.indexOf(l),tab=['slides','qs'].includes(section)?section:'notes';
app.innerHTML=`<div class="reader ${tab==='slides'?'big':''}">${heading(l.t,'Chapter '+l.ch.id+' &nbsp; / &nbsp; Lesson '+l.n,bookmark(l))}${tabs(l,tab)}
${tab==='notes'?notes(l):tab==='qs'?practice(qs.filter(q=>q.l===l)):'<div id="deck"></div>'}
<div class="line pager">${n?`<a href="#${done[n-1].id}">${i('prev',16)}Lesson ${done[n-1].n}</a>`:'<span></span>'}
${n<done.length-1?`<a href="#${done[n+1].id}">Lesson ${done[n+1].n}${i('next',16)}</a>`:'<a href="#home">All lessons</a>'}</div></div>`;
if(tab==='slides')setupDeck(l);score()
}
function resource(path){return path}
function imgPath(l,p){return resource('slides/'+l.slides+'-'+String(p).padStart(2,'0')+'.jpg')}
function setupDeck(l){
if(!l.slides){el('deck').innerHTML=`<div class="panel empty">${i('slides',32)}<h3>No slides for this lesson</h3><p>The original guide includes key points and practice for lesson ${l.n}.</p><a href="#${l.id}/qs" class="btn">Open practice</a></div>`;return}
deck={l,n:S[l.slides],p:pages[l.id]||1};
el('deck').innerHTML=`<section class="panel viewer"><div class="line"><span class="group"><button class="btn" data-deck="grid" aria-expanded="false">${i('grid',16)}All slides</button><a class="btn" href="${resource('pdf/'+l.slides+'.pdf')}" download="Lesson-${l.n}.pdf">${i('download',16)}PDF</a></span><button class="btn" data-deck="present">${i('full',16)}Present</button></div>
<div class="thumbs" hidden>${Array.from({length:deck.n},(_,j)=>`<button data-jump="${j+1}"><img loading="lazy" src="${imgPath(l,j+1)}" alt="">${j+1}</button>`).join('')}</div>${slideBody()}</section>`;
updateSlide(deck.p)
}
function slideBody(){return `<img class="slide" draggable="false" alt=""><div class="controls"><button class="btn" aria-label="Previous slide" data-deck="prev">${i('prev')}</button><span class="page" aria-live="polite"></span><button class="btn" aria-label="Next slide" data-deck="next">${i('next')}</button></div>`}
function updateSlide(n){
if(!deck)return;
const {l}=deck;
deck.p=Math.min(deck.n,Math.max(1,n));
pages[l.id]=deck.p;put('study-pages',pages,l.id);
document.querySelectorAll('.slide').forEach(img=>{img.src=imgPath(l,deck.p);img.alt=l.t+', slide '+deck.p});
document.querySelectorAll('.page').forEach(pg=>pg.textContent=deck.p+' / '+deck.n);
document.querySelectorAll('[data-deck="prev"]').forEach(b=>b.disabled=deck.p===1);
document.querySelectorAll('[data-deck="next"]').forEach(b=>b.disabled=deck.p===deck.n);
document.querySelectorAll('[data-jump]').forEach(b=>b.classList.toggle('current',Number(b.dataset.jump)===deck.p))
}
function slideAction(action){
if(action==='present'){
screenBox.innerHTML=`<button class="tool exit" aria-label="Exit presentation" data-deck="close">${i('cross',24)}</button>${slideBody()}`;
screenBox.showModal();document.body.classList.add('presenting');updateSlide(deck.p)
}else if(action==='close')screenBox.close();
else if(action==='grid'){let box=document.querySelector('.thumbs');box.hidden=!box.hidden;document.querySelector('[data-deck=grid]').setAttribute('aria-expanded',!box.hidden)}
else updateSlide(deck.p+(action==='next'?1:-1))
}
screenBox.onclose=()=>{screenBox.innerHTML='';document.body.classList.remove('presenting')};
let touch;
document.addEventListener('touchstart',e=>{touch=e.target.matches('.slide')&&e.touches.length===1?e.touches[0]:null},{passive:true});
document.addEventListener('touchend',e=>{if(!touch||!deck)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>Math.max(40,Math.abs(dy)*1.6)){slideAction(dx<0?'next':'prev');tone('tap')}touch=null},{passive:true});
addEventListener('keydown',e=>{
if(!deck||!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey)return;
e.preventDefault();slideAction(e.key==='ArrowRight'?'next':'prev');tone('tap')
});
function mistakes(){
app.innerHTML=`<div class="reader">${heading('Mistakes to avoid','Semester 1 · Math')}<p class="desc">All ${M.length} reminders came from practice. Review them before each test.</p><div class="panel notes">${M.map(([s,num],n)=>`<div class="point"><span class="num">${n+1}</span><div>${s}<small>Lesson ${num.split(', ').map(k=>`<a href="#${done.find(l=>l.n.split('–').includes(k)).id}">${k}</a>`).join(', ')}</small></div></div>`).join('')}</div></div>`
}
function mixed(review){
if(review){if(lastHash!=='review')reviewList=qs.filter(q=>state(q)==='m')}
else{
mixList=qs.slice();
for(let i=mixList.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[mixList[i],mixList[j]]=[mixList[j],mixList[i]]}
mixList=mixList.slice(0,10)
}
app.innerHTML=`<div class="reader">${heading(review?'Review missed questions':'Mixed practice','Semester 1 · Math',review?'':`<button id="shuffle" class="btn">${i('shuffle')}New set</button>`)}${practice(review?reviewList:mixList,true)}<div class="line"><a class="btn" href="#home">All lessons</a>${review?'':'<button id="again" class="btn primary">New set</button>'}</div></div>`;score()
}
document.addEventListener('click',e=>{
let b=e.target.closest('button');if(!b)return;
let d=b.dataset;
if(d.save){
let id=d.save;saved.has(id)?saved.delete(id):saved.add(id);put('study-saved',[...saved],id);b.setAttribute('aria-pressed',saved.has(id));b.title=saved.has(id)?'Remove bookmark':'Bookmark lesson';notify(saved.has(id)?'Lesson saved':'Bookmark removed');if(filter==='saved'&&el('chapters'))chapters()
}else if(d.filter){filter=d.filter==='saved'?'saved':'all';if(d.filter==='reset')el('search').value=search='';chapters()}
else if(d.answer!=null){
const box=el('answer'+d.answer);box.hidden=!box.hidden;b.setAttribute('aria-expanded',!box.hidden);b.innerHTML=i('eye',17)+(box.hidden?'Show answer':'Hide answer')
}else if(d.mark){
const k=d.key;
if(st[k]===d.mark)delete st[k];else st[k]=d.mark;
if(st[k]==='g')sparkle(b);
put('sg',st,k);score();b.parentElement.querySelectorAll('.mark').forEach(a=>a.setAttribute('aria-pressed',st[k]===a.dataset.mark))
}else if(d.deck)slideAction(d.deck);
else if(d.jump){updateSlide(Number(d.jump));slideAction('grid')}
else if(b.id==='shuffle'||b.id==='again'){mixed(false);window.scrollTo(0,0)}
});
function route(){
if(screenBox.open)screenBox.close();deck=null;
const [hash,section]=(location.hash.slice(1)||'home').split('/'),l=find(hash),soon=hash==='english',sci=sciReady.find(x=>x.id===hash);
document.querySelectorAll('[data-sub]').forEach(a=>a.classList.toggle('active',a.dataset.sub===(soon?'english':sci||hash.startsWith('science')?'science':'home')));
if(l)lesson(l,section);
else if(sci)sciSection(sci,section);
else if(hash==='science')sciHome();
else if(hash==='science-review')sciReview();
else if(hash==='mistakes')mistakes();
else if(hash==='review'||hash==='mix')mixed(hash==='review');
else if(soon)app.innerHTML=`<section class="panel empty soon">${i('book',46)}<h1>English</h1><p>Coming soon. Lessons will appear here as you study this subject.</p><a class="btn primary" href="#home">Back to Math</a></section>`;
else home();
lastHash=hash;document.title=(app.querySelector('h1')?.textContent||'Math')+' · Studyspace';window.scrollTo(0,0)
}
layout();addEventListener('hashchange',route);
addEventListener('keydown',e=>{
  if(e.key==='/' && !e.ctrlKey && !e.metaKey && !e.altKey && el('search') && !document.querySelector('dialog[open]') && e.target.tagName!=='INPUT'){
    e.preventDefault();el('search').focus();
  }
});
route();
