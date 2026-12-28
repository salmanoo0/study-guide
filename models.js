// Section 1 models (section 2 is in models2.js). Every drawing is made here in SVG, so there are no picture files to load.
// mv(): a shape that moves when the step changes. on: the steps it is visible in.
const Model=(()=>{
const P=(r=10)=>`<circle class="qp" r="${r}"/><path class="qs" d="M${-r*.5} 0h${r}M0 ${-r*.5}v${r}"/>`;
const N=(r=10)=>`<circle class="qn" r="${r}"/><path class="qs" d="M${-r*.5} 0h${r}"/>`;
const mv=(inner,pos,on)=>`<g class="mv" data-pos="${pos.map(p=>p.join(',')).join(';')}"${on?` data-on="${on}"`:''}>${inner}</g>`;
const at=(inner,x,y)=>`<g transform="translate(${x} ${y})">${inner}</g>`;
const on=(steps,inner)=>`<g class="fade" data-on="${steps}">${inner}</g>`;
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
// arrow drawn as one shape, from (x,y) pointing along angle a, length l
const A=(x,y,l,a=0,c='')=>`<g transform="translate(${x} ${y}) rotate(${a})" class="arr ${c}"><path d="M0 0H${l-9}"/><path class="tip" d="M${l-11} -7L${l} 0L${l-11} 7Z"/></g>`;
const lead=(x1,y1,x2,y2)=>`<path class="lead" d="M${x1} ${y1}L${x2} ${y2}"/><circle class="dot" cx="${x2}" cy="${y2}" r="2.6"/>`;
const bolt='M0 0L-26 44L-6 40L-30 92L-9 86L-22 128L22 70L3 74L25 30L6 33L14 0Z';

const list={
atom:{w:640,n:[44,580],h:290,cap:'Protons and neutrons are in the nucleus. Electrons are around the outside.',
svg:()=>`<circle class="glow" cx="320" cy="145" r="118"/><circle class="orbit" cx="320" cy="145" r="118"/>
${at(P(17),306,132)}${at(`<circle class="q0" r="17"/>`,336,134)}${at(`<circle class="q0" r="17"/>`,306,161)}${at(P(17),335,162)}
${at(N(12),320,27)}${at(N(12),320,263)}
${lead(196,52,304,29)}${T(190,48,'Electrons (e⁻)','b','end')}${T(190,68,'negative charge','m','end')}
${lead(458,116,356,155)}${T(464,112,'Protons (p⁺)','b','start')}${T(464,132,'positive charge','m','start')}
${lead(182,210,293,167)}${T(176,210,'Neutrons (n)','b','end')}${T(176,230,'no charge','m','end')}
${lead(458,216,346,180)}${T(464,215,'Nucleus','b','start')}${T(464,235,'center of the atom','m','start')}`},

law:{w:640,h:215,cap:'Like charges repel. Opposite charges attract.',
svg:()=>{const pair=(x,a,b,h,d,t)=>`<rect class="wood" x="${x-82}" y="16" width="164" height="11" rx="3"/><path class="line" d="M${x-h} 27L${x-h-d} 127M${x+h} 27L${x+h+d} 127"/>${at(a(19),x-h-d,136)}${at(b(19),x+h+d,136)}${d>0?A(x-h-d-24,136,28,180)+A(x+h+d+24,136,28,0):A(x-h-d+23,136,24,0)+A(x+h+d-23,136,24,180)}${T(x,194,t,'b')}`;
return pair(104,P,P,26,13,'Repel')+pair(320,N,N,26,13,'Repel')+pair(536,P,N,60,-9,'Attract')}},

field:{w:640,n:[34,572],h:270,cap:'The shaded region is the electric field. Another charge inside it is pushed or pulled.',
svg:()=>`<circle class="field" cx="320" cy="135" r="122"/><circle class="field" cx="320" cy="135" r="84"/><circle class="field" cx="320" cy="135" r="50"/>
${at(P(26),320,135)}${at(P(13),235,135)}${A(217,135,52,180)}${at(N(13),412,135)}${A(394,135,40,180)}
${T(108,130,'Like charge:','b')}${T(108,150,'pushed away','m')}${T(520,130,'Opposite charge:','b')}${T(520,150,'pulled in','m')}
${T(320,36,'Electric field','b')}`},

friction:{w:640,n:[62,545],h:250,steps:['Before','Rubbing','After'],caps:['Both objects start with equal positive and negative charges.','Rubbing wipes electrons from the cloth onto the ruler.','The ruler gained electrons, so it is negative. The cloth lost electrons, so it is positive.'],
svg:()=>{let s=`<rect class="ruler" x="110" y="150" width="420" height="42" rx="5"/><path class="tick" d="${Array.from({length:20},(_,k)=>`M${130+k*20} 150v${k%5?8:14}`).join('')}"/>`;
const cx=[320,235,320],cy=[70,118,62],off=[[-60,-6],[-20,-6],[20,-6],[60,-6]];
s+=mv('<path class="cloth" d="M-92 -30Q-70 -40 -46 -31T0 -32T46 -31T92 -30Q98 0 90 30Q66 40 44 31T0 32T-46 31T-90 30Q-98 0 -92 -30Z"/>',cx.map((x,k)=>[x,cy[k]]));
off.forEach(([x,y])=>s+=mv(P(9),cx.map((c,k)=>[c+x,cy[k]+y-5])));
[[-40,14],[0,14]].forEach(([x,y])=>s+=mv(N(9),cx.map((c,k)=>[c+x,cy[k]+y])));
s+=mv(N(9),[[360,84],[238,176],[332,176]])+mv(N(9),[[400,84],[218,176],[228,176]]);
[150,250,350,450].forEach(x=>s+=at(P(9),x+15,176));[180,290,390,490].forEach(x=>s+=at(N(9),x+10,176));
return s+T(320,226,'Plastic ruler','b')+on('0',T(440,66,'Cloth','b','start')+T(440,86,'no overall charge','m','start'))+on('1',A(356,104,60,0)+A(130,104,60,180,'')+T(440,66,'Cloth','b','start'))+on('2',T(440,56,'Cloth','b','start')+T(440,76,'positively charged','pos','start')+T(384,226,'negatively charged','neg','start'))}},

conduction:{w:640,n:[50,575],h:285,steps:['Before','Touching','After'],caps:['The glass rod is positively charged. The metal has no overall charge.','They touch, so electrons from the metal move to the glass rod.','The metal lost electrons, so it is now positively charged.'],
svg:()=>{const x=[60,205,60];let s=`<path class="stand" d="M458 160V250"/><rect class="stand2" x="400" y="248" width="116" height="13" rx="5"/><circle class="metal" cx="458" cy="108" r="60"/>`;
s+=mv('<rect class="glass" x="0" y="-19" width="193" height="38" rx="19"/>',x.map(v=>[v,108]));
[22,52,82,112,142,170].forEach(d=>s+=mv(P(8),x.map(v=>[v+d,98])));
[[430,82],[486,82],[430,134],[486,134]].forEach(([a,b])=>s+=at(P(10),a,b));
s+=at(N(8),458,72)+at(N(8),458,144);
s+=mv(N(8),[[424,108],[372,117],[227,117]])+mv(N(8),[[492,108],[342,117],[197,117]]);
return s+T(156,160,'Glass rod','b')+on('1',A(428,186,74,180)+T(376,210,'electrons move','m'))+T(540,96,'Metal','b','start')+on('0',T(540,116,'no charge','m','start'))+on('2',T(540,116,'positive','pos','start'))}},

induction:{w:640,n:[44,445],h:318,steps:['Balloon far away','Balloon near the wall'],caps:['The wall is neutral. Its positive and negative charges are spread out.','Electrons in the wall move away from the balloon, so the near side becomes positive. The balloon and the wall attract.'],
svg:()=>{const bx=[120,268];let s=`<rect class="wall" x="360" y="38" width="96" height="242" rx="4"/>`;
s+=mv('<path class="string" d="M0 78q-8 22 4 42t-4 34"/><path class="balloon" d="M0 -74C46 -74 64 -38 62 -8C60 32 24 62 0 72C-24 62 -60 32 -62 -8C-64 -38 -46 -74 0 -74Z"/><path class="balloon" d="M-7 80L0 70L7 80Z"/>',bx.map(v=>[v,140]));
[[0,-54],[-34,-36],[34,-36],[-44,0],[44,0],[-28,32],[28,32],[0,48]].forEach(([a,b])=>s+=mv(N(8),bx.map(v=>[v+a,140+b])));
[60,98,136,174,212,250].forEach(y=>{s+=at(P(9),380,y);s+=mv(N(9),[[412,y+17],[437,y]])});
return s+T(408,304,'Neutral wall','b')+on('1',A(294,236,46,0)+T(318,262,'attraction','m')+T(402,28,'positive','pos','end')+T(414,28,'negative','neg','start'))}},

electroscope:{w:640,n:[0,560],h:400,steps:['Not charged','Negative ruler touches','Positive object touches','Negative balloon nearby'],caps:['With no charge, the leaves hang straight down.','Electrons move from the ruler into the electroscope. Both leaves become negative and repel.','Electrons move off the electroscope. Both leaves become positive and repel.','The balloon does not touch, so this is induction. Electrons are pushed down into the leaves and they repel. The electroscope stays neutral overall.'],
svg:()=>{let s=`<path class="flask" d="M292 116V172L212 340Q204 366 232 368H408Q436 366 428 340L348 172V116"/><path class="rubber" d="M284 92H356L346 136H294Z"/><path class="rod" d="M320 60V262"/><circle class="knob" cx="320" cy="48" r="20"/>
<g class="leaf" data-rot="3;24;24;24" transform="translate(319 260)"><path class="foil" d="M-6 0H1V74H-10Z"/></g><g class="leaf" data-rot="-3;-24;-24;-24" transform="translate(321 260)"><path class="foil" d="M6 0H-1V74H10Z"/></g>`;
s+=on('1',at(N(8),296,318)+at(N(8),345,318)+at(N(7),320,240)+at(N(7),320,200)+at(N(7),314,48)+`<g><rect class="ruler" x="346" y="32" width="200" height="30" rx="4"/>${[370,402,434,466,498,528].map(x=>at(N(8),x,47)).join('')}</g>`+T(446,20,'Negatively charged ruler','neg')+A(420,80,60,180));
s+=on('2',at(P(8),296,318)+at(P(8),345,318)+at(P(7),320,240)+at(P(7),320,200)+at(P(7),314,48)+`<g><rect class="glass" x="346" y="32" width="200" height="30" rx="15"/>${[370,402,434,466,498,524].map(x=>at(P(8),x,47)).join('')}</g>`+T(446,20,'Positively charged object','pos')+A(360,80,60,0)+T(432,85,'electrons','m','start'));
s+=on('3',at(N(8),296,318)+at(N(8),345,318)+at(N(7),320,240)+at(P(7),312,44)+at(P(7),328,52)+`<ellipse class="balloon" cx="426" cy="62" rx="44" ry="50"/>${[[418,36],[448,34],[408,62],[436,62],[464,60],[420,90],[450,90]].map(([x,y])=>at(N(7),x-10,y)).join('')}`+T(477,58,'Negative','neg','start')+T(477,76,'balloon','neg','start')+A(344,170,52,90)+T(378,196,'electrons','m','start'));
[[48,300,'Metal knob'],[110,286,'Rubber stopper'],[190,319,'Metal rod'],[250,254,'Glass container'],[312,300,'Metal leaves']].forEach(([y,x,t])=>s+=lead(150,y,x,y)+T(142,y+5,t,'b','end'));
return s}},

materials:{w:640,h:215,cap:'In a conductor, electrons move easily. In an insulator, they are held tightly in the atoms.',
svg:()=>{let s='';const bar=(x,c)=>`<rect class="${c}" x="${x}" y="44" width="280" height="112" rx="12"/>`;
s+=bar(24,'metal')+bar(336,'plastic');
for(let r=0;r<2;r++)for(let k=0;k<4;k++){const x=52+k*62,y=76+r*50;s+=at(P(11),x,y)+at(N(7),x+27,y-12)+A(x+35,y-12,18,0,'sm');
const u=374+k*66;s+=`<circle class="orbit hold" cx="${u}" cy="${y}" r="19"/>`+at(P(11),u,y)+at(N(7),u+13,y-13)}
return s+T(164,28,'Conductor','b')+T(476,28,'Insulator','b')+T(164,184,'copper, gold, silver, aluminum','m')+T(476,184,'plastic, rubber, glass, wood, air','m')}},

lightning:{w:640,h:370,steps:['1. Charges build up','2. Lightning strikes','3. Between clouds'],caps:['Water droplets, ice and air move inside the cloud. Negative charges often build up at the bottom and positive charges at the top.','The negative bottom of the cloud induces a positive charge on the ground. The large charge difference causes a rapid discharge.','Different parts of clouds have different charges. Most lightning happens within and between clouds.'],
svg:()=>{const c='M60 128Q18 126 22 92Q26 62 60 62Q66 20 114 20Q146 -2 182 16Q222 6 240 40Q286 40 288 82Q290 126 246 128Z';
let s=`<path class="ground" d="M0 318Q160 304 330 314T640 308V370H0Z"/><g transform="translate(60 24)"><path class="cloud" d="${c}"/></g><g transform="translate(420 62) scale(.62)"><path class="cloud" d="${c}"/></g>`;
[[156,72],[196,58],[240,62],[282,78]].forEach(([x,y])=>s+=at(P(10),x,y));
[[112,134],[146,130],[180,134],[214,130],[248,134],[282,130],[314,132]].forEach(([x,y])=>s+=at(N(10),x,y));
[[486,88],[520,82],[554,92]].forEach(([x,y])=>s+=at(P(8),x,y));[[470,128],[506,128],[542,128],[574,126]].forEach(([x,y])=>s+=at(N(8),x,y));
s+=on('1,2',[120,160,200,240,280].map(x=>at(P(10),x,332)).join('')+T(306,338,'induced positive charge','gnd','start'));
s+=on('1',`<g transform="translate(206 160) scale(1 1.15)"><path class="bolt" d="${bolt}"/></g>`+T(250,230,'Rapid electric discharge','b','start')+T(250,250,'(lightning)','m','start'));
s+=on('2',`<g transform="translate(446 92) rotate(74) scale(.62 .78)"><path class="bolt" d="${bolt}"/></g><g transform="translate(262 82) rotate(64) scale(.4 .42)"><path class="bolt" d="${bolt}"/></g>`);
return s}},

rod:{w:640,n:[160,496],h:370,cap:'The rod is the highest point, so the charges take its path safely down to Earth.',
svg:()=>`<g transform="translate(250 -4) scale(.86)"><path class="cloud" d="M60 88Q18 86 22 62Q26 42 60 42Q70 10 114 14Q146 -2 182 12Q222 6 240 30Q286 32 288 58Q290 86 246 88Z"/></g>${[300,334,368,402,436,470].map(x=>at(N(8),x,58)).join('')}
<path class="ground" d="M0 268H640V370H0Z"/><path class="house" d="M190 268V176H380V268Z"/><path class="roof" d="M172 180L285 112L398 180Z"/><rect class="win" x="214" y="200" width="34" height="32" rx="3"/><rect class="door" x="300" y="212" width="36" height="56" rx="3"/>
<g transform="translate(372 72) scale(.62 .4)"><path class="bolt" d="${bolt}"/></g>
<path class="copper" d="M358 118V160L404 184V336"/><path class="tipmetal" d="M353 134L358 112L363 134Z"/><rect class="tipmetal" x="384" y="334" width="40" height="16" rx="3"/>
${A(424,146,56,90)}${lead(446,128,366,128)}${T(452,133,'Lightning rod','b','start')}${lead(446,232,408,232)}${T(452,230,'Thick copper','b','start')}${T(452,250,'conductor','b','start')}${lead(446,342,428,342)}${T(452,347,'Deep into the earth','b','start')}`},

car:{w:640,h:270,cap:'The negative paint is attracted to the positive car body.',
svg:()=>{let s=`<path class="carbody" d="M34 206V160Q36 146 58 142L104 134L150 88Q158 80 172 80H284Q298 80 306 90L334 134Q352 138 352 156V206Z"/><path class="win" d="M124 134L160 98H214V134Z"/><path class="win" d="M226 98H282L304 134H226Z"/><circle class="tyre" cx="104" cy="208" r="29"/><circle class="hub" cx="104" cy="208" r="12"/><circle class="tyre" cx="284" cy="208" r="29"/><circle class="hub" cx="284" cy="208" r="12"/>`;
[[58,168],[104,158],[150,158],[196,158],[242,158],[290,158],[332,160],[190,88],[250,88],[160,186],[220,186]].forEach(([x,y])=>s+=at(P(9),x,y));
let r=7;const rnd=()=>(r=(r*73+41)%997)/997;
for(let k=0;k<90;k++){const t=rnd(),x=496-t*134,y=138+(rnd()-.5)*(12+t*120);s+=`<circle class="paint" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.3+rnd()*1.6).toFixed(1)}"/>`}
[[470,138],[440,122],[436,154],[404,104],[402,140],[400,176],[374,86],[372,122],[370,158],[374,194]].forEach(([x,y])=>s+=at(N(8),x,y));
s+=`<path class="gun" d="M500 128H568Q574 128 574 134V152H548L560 206H532L520 152H500Z"/><path class="line" d="M546 206Q546 238 600 236"/>`;
return s+T(196,60,'Car body: positive','pos')+T(430,54,'Paint: negative','neg')+T(590,118,'Spray gun','b')+A(462,232,74,180)+T(425,256,'attraction','m')}}
};

const coulomb=()=>`<figure class="model" id="coulomb"><div class="stage"><svg viewBox="104 0 432 224" role="img" aria-label="Two charged balloons with arrows showing the electric force"><path class="line dash" id="cr" d=""/><g id="c1"></g><g id="c2"></g><g id="ca"></g><text id="crt" y="216" text-anchor="middle" class="m"></text></svg></div>
<div class="seg" role="group" aria-label="Examples from the slides"><button data-c="6,-6,1">+6 and −6</button><button data-c="100,-100,1">+100 and −100</button><button data-c="100,-100,2.4">+100 and −100, far apart</button><button data-c="100,100,1">+100 and +100</button></div>
<div class="knobs"><label>Charge q₁ <output id="o1"></output><input type="range" id="k1" min="-100" max="100" step="1"></label><label>Charge q₂ <output id="o2"></output><input type="range" id="k2" min="-100" max="100" step="1"></label><label>Distance r <output id="o3"></output><input type="range" id="k3" min="1" max="3" step="0.1"></label></div>
<div class="force"><span>Electric force</span><div><i id="cf"></i></div><b id="ct"></b></div>
<figcaption>Longer arrows mean a greater electric force. Drag the sliders to change the charges and the distance.</figcaption></figure>`;

const narrow=matchMedia('(max-width:700px)'); // phones crop the empty edges so labels stay readable
const html=(id)=>{
 if(custom[id])return custom[id].html();
 const m=list[id];
 return `<figure class="model" data-model="${id}" data-step="0"><div class="stage"><svg viewBox="${narrow.matches&&m.n?m.n[0]+" 0 "+m.n[1]:"0 0 "+m.w} ${m.h}" class="${m.n?"":"wide"}" role="img" aria-label="${m.steps?m.caps[0]:m.cap}">${m.svg()}</svg></div>
${m.steps?`<div class="seg" role="group" aria-label="Steps">${m.steps.map((s,k)=>`<button data-step="${k}" aria-pressed="${!k}">${s}</button>`).join('')}</div>`:''}<figcaption aria-live="polite">${m.steps?m.caps[0]:m.cap}</figcaption></figure>`};

function step(f,k){
 const m=list[f.dataset.model];f.dataset.step=k;
 f.querySelectorAll('.mv').forEach(g=>{const p=g.dataset.pos.split(';');const [x,y]=p[Math.min(k,p.length-1)].split(',');g.style.transform=`translate(${x}px,${y}px)`});
 f.querySelectorAll('.leaf').forEach(g=>g.firstElementChild.style.transform=`rotate(${g.dataset.rot.split(';')[k]}deg)`);
 f.querySelectorAll('[data-on]').forEach(g=>g.classList.toggle('off',!g.dataset.on.split(',').includes(String(k))));
 if(m.steps){f.querySelector('figcaption').textContent=m.caps[k];f.querySelector('svg').setAttribute('aria-label',m.caps[k]);f.querySelectorAll('.seg button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k))}
}
const sign=n=>n>0?'+'+n:n<0?'−'+(-n):'0';
function drawForce(){
 const $=id=>document.getElementById(id),q1=+$('k1').value,q2=+$('k2').value,r=+$('k3').value;
 const gap=62*r+36,x1=320-gap/2-28,x2=320+gap/2+28,F=Math.abs(q1*q2)/1e4/(r*r),rep=q1*q2>0;
 const ball=(q,x)=>{const n=Math.ceil(Math.abs(q)/12);let s=`<path class="string" d="M${x} 150q-6 14 3 26"/><ellipse class="balloon ${q>0?'bp':q<0?'bn':''}" cx="${x}" cy="94" rx="46" ry="55"/>`;
  for(let k=0;k<n;k++){const a=k*2.4,d=11*Math.sqrt(k);s+=at(q>0?P(6):N(6),(x+Math.cos(a)*d).toFixed(1),(94+Math.sin(a)*d*1.15).toFixed(1))}
  return s+T(x,26,sign(q),'b')};
 $('c1').innerHTML=ball(q1,x1);$('c2').innerHTML=ball(q2,x2);
 const l=F?14+Math.sqrt(F)*66:0;
 $('ca').innerHTML=l?(rep?A(x1-50,94,l,180)+A(x2+50,94,l,0):A(x1-10,186,l,0)+A(x2+10,186,l,180)):'';
 $('cr').setAttribute('d',`M${x1} 200H${x2}`);$('crt').setAttribute('x',320);$('crt').textContent='distance r';
 $('o1').textContent=sign(q1);$('o2').textContent=sign(q2);$('o3').textContent=r===1?'close':r<2?'further':'far';
 $('cf').style.width=(F*100)+'%';$('ct').textContent=!F?'No force':rep?'Repel':'Attract';
 document.querySelectorAll('#coulomb [data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===[q1,q2,r].join()));
}
const custom={coulomb:{html:coulomb}};
function start(root){
 for(const k in custom)if(custom[k].start&&root.querySelector('#'+k))custom[k].start();
 root.querySelectorAll('.model[data-model]').forEach(f=>step(f,0));
 if(document.getElementById('coulomb')){setForce('100,-100,1');for(const k of['k1','k2','k3'])document.getElementById(k).oninput=drawForce}
}
function setForce(v){v.split(',').forEach((n,k)=>document.getElementById('k'+(k+1)).value=n);drawForce()}
document.addEventListener('click',e=>{const b=e.target.closest('.seg button');if(!b)return;if(b.dataset.c)setForce(b.dataset.c);else if(b.dataset.step)step(b.closest('.model'),+b.dataset.step)});
return {html,start,step,setForce,list,custom,draw:{P,N,at,on,T,A,lead}};
})();
