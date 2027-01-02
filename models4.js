// Section 4 models: free body diagrams, pressure, the atmosphere, water pressure and fluid flow.
(()=>{
const {at,on,T,A}=Model.draw,L=Model.list;
const mv=(inner,pos)=>`<g class="mv" data-pos="${pos.map(p=>p.join(',')).join(';')}">${inner}</g>`;
const R=(c,x,y,w,h,r=4)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const pol=(cx,cy,r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
const ground=(y,a=20,b=620)=>`<path class="line" d="M${a} ${y}H${b}"/>`;

L.fbd={w:640,h:300,steps:['Lifted by two forces','Sitting on a chair','Car at rest','Car speeding up'],caps:['Two forces of 200 N pull up and gravity pulls down with 400 N. 200 + 200 − 400 = 0, so the forces are balanced.','The chair pushes up (normal force) as hard as gravity pulls down. Fnet = 0, so the forces are balanced.','The ground pushes up (normal force) as hard as gravity pulls down. The car stays at rest.','The force of the ground on the car is greater than the force of the air, so the car accelerates to the right.'],
svg:()=>{const up=(x,l,t)=>A(x,112,l,-90)+t,down=(l)=>A(320,188,l,90);
return R('fl-box',260,112,120,76)+`<g class="fl-ax"><path d="M80 110V190M40 150H120"/></g>`+T(80,102,'+','b')+T(80,210,'−','b')+T(130,156,'+','b')+T(30,156,'−','b')
+on('0',up(290,54,T(278,76,'+200 N','b','end'))+up(350,54,T(364,76,'+200 N','b','start'))+down(96)+T(336,262,'F gravity = −400 N','b','start'))
+on('1,2',up(320,76,T(336,60,'F normal','b','start'))+down(76)+T(336,250,'F gravity','b','start'))
+on('3',up(320,76,T(336,60,'F normal','b','start'))+down(76)+T(336,250,'F gravity','b','start')+A(380,150,118,0,'mo-p')+A(260,150,56,180)+T(390,134,'F ground on the car','b','start')+T(390,178,'(applied force)','m','start')+T(232,134,'F air','b'))}};

L.tire={w:640,h:264,n:[40,560],cap:'Air particles hit each other and the inner surface of the tire. Together these collisions create a force, and that is the pressure that keeps the tire inflated.',
svg:()=>{let s=`<circle class="fl-tyre" cx="320" cy="132" r="104"/><circle class="fl-air" cx="320" cy="132" r="90"/>`;
for(let k=0;k<8;k++){const [x,y]=pol(320,132,58,k*45+22);s+=A(x,y,29,k*45+22)}
[[300,110],[338,118],[316,146],[350,150],[286,142],[322,92],[300,172],[340,176]].forEach(([x,y])=>s+=`<circle class="fl-p" cx="${x}" cy="${y}" r="6"/>`);
return s+`<path class="lead" d="M168 92L287 139M472 132H421"/>`+T(160,88,'Air particles','b','end')+T(480,128,'Inner surface','b','start')+T(480,148,'of the tire','b','start')}};

const tri=(top,a,b,forms)=>({w:640,h:210,n:[70,500],steps:[`Find ${a}`,`Find ${top}`,`Find ${b}`],caps:forms.map(f=>f[1]),
svg:()=>{const cover=(st,d)=>on(st,`<path class="cover" d="${d}"/>`);
return `<path class="tri" d="M220 16L340 190H100Z"/><path class="triln" d="M158 104H282M220 104V190"/>`+cover('1','M220 16L282 104H158Z')+cover('0','M158 104H220V190H100Z')+cover('2','M220 104H282L340 190H220Z')+T(220,82,top,'big')+T(182,162,a,'big')+T(258,162,b,'big')+forms.map((f,k)=>on(k,T(470,112,f[0],'eq'))).join('')}});
L.triF=tri('F','P','A',[['P = F / A','Cover P. F is above A, so divide.'],['F = P × A','Cover F. P and A are side by side, so multiply them.'],['A = F / P','Cover A. F is above P, so divide.']]);

const man=(x,one)=>`<g class="fl-man"><circle cx="${x}" cy="44" r="16"/><path d="M${x} 60V122M${x} 78L${x-28} 104M${x} 78L${x+28} 104M${x} 122L${x-14} 176${one?`M${x} 122L${x+24} 140L${x+12} 158`:`M${x} 122L${x+14} 176`}"/><path class="fl-foot" d="M${x-26} 177H${x-8}${one?'':`M${x+8} 177H${x+26}`}"/></g>`;
L.area={w:640,h:246,steps:['Standing','Walking on snow','Cutting a watermelon'],caps:['The weight is the same. On one foot the area is smaller, so the pressure is greater.','A snow shoe spreads your weight over a large area, so the pressure is small and you don’t sink. A stiletto heel has a tiny area, so it sinks.','A sharp knife has a very small area, so a small force makes a large pressure. A ruler has a larger area, so it makes less pressure.'],
svg:()=>on('0',man(160)+man(480,1)+ground(182,60,580))+on('1',`<rect class="fl-snow" x="40" y="150" width="560" height="56" rx="4"/>`+R('fl-shoe',86,134,150,14,7)+R('fl-leg',146,50,30,86)+`<path class="fl-heel" d="M414 148L410 96Q448 112 462 150L470 204H480L492 96H410Z"/>`)+on('2',[160,480].map(x=>`<path class="fl-rind" d="M${x-86} 182A86 78 0 0 1 ${x+86} 182Z"/><path class="fl-melon" d="M${x-74} 182A74 66 0 0 1 ${x+74} 182Z"/>`).join('')+`<path class="fl-ruler" d="M86 84H234V102H86Z"/><path class="fl-knife" d="M400 104H540V126L400 130Z"/>`+R('fl-grip',540,100,62,20,6)+A(160,34,44,90)+A(480,34,44,90)+ground(182,60,580))
+T(160,232,'large area, less pressure','b')+T(480,232,'small area, more pressure','b')};

L.syringe={w:640,h:214,n:[10,620],cap:'The pressure is the same in both syringes. The bigger one has a greater area, so it needs more force to push.',
svg:()=>R('fl-glass',110,86,140,36)+R('fl-liq',164,89,83,30,2)+R('fl-plunge',60,98,102,12,3)+R('fl-plunge',154,89,10,30,2)+R('fl-glass',390,50,150,108)+R('fl-liq',393,53,90,102,2)+R('fl-plunge',492,94,90,20,3)+R('fl-plunge',482,53,11,102,2)+`<path class="fl-tube" d="M252 104H388"/>`
+A(14,104,42,0,'mo-p')+A(636,104,48,180,'mo-p')+A(636,76,48,180,'mo-p')+A(636,132,48,180,'mo-p')+T(180,150,'Small syringe','b')+T(180,170,'less force','m')+T(465,186,'Big syringe','b')+T(465,206,'more force','m')+T(320,84,'same pressure','m')};

L.squash={w:640,h:288,n:[10,620],cap:'The air inside the balloon pushes out as hard as the atmosphere pushes in. The fluids inside your body do the same, so you aren’t crushed.',
svg:()=>{let s=`<ellipse class="fl-balloon" cx="320" cy="138" rx="94" ry="104"/><path class="fl-balloon" d="M311 254L320 241L329 254Z"/>`;
for(const a of [-90,-42,0,42,138,180,222]){const [x,y]=[320+38*Math.cos(a*Math.PI/180),138+46*Math.sin(a*Math.PI/180)];s+=A(x,y,46,a,'fl-out');const [u,v]=[320+150*Math.cos(a*Math.PI/180),138+(a===-90?137:154)*Math.sin(a*Math.PI/180)];s+=A(u,v,a===-90?32:46,a+180,'fl-in')}
return s+T(104,42,'Atmospheric pressure','neg')+T(104,62,'pushes in','m')+T(516,42,'Air inside','pos')+T(516,62,'pushes out','m')}};

const bars=(rows,max,cls,x0,unit)=>rows.map(([h,name,v,t],k)=>{const y=14+k*58;return R(cls+k,0,y-8,640,58,0)+T(16,y+18,h,'b','start')+T(16,y+38,name,'m','start')+R('fl-bar',x0,y+9,Math.max(3,v/max*(530-x0)),24,3)+T(x0+10+Math.max(3,v/max*(530-x0)),y+27,t,'b','start')}).join('');
L.heights={w:640,h:296,cap:'The higher you go, the lower the atmospheric pressure is, because there is less air above you.',
svg:()=>bars([['150,000 m','top of atmosphere',0,'almost 0'],['12,000 m','airplane',20,'20 kPa'],['8,847 m','Mount Everest',33,'33 kPa'],['4,000 m','La Paz, Bolivia',51,'51 kPa'],['0 m','sea level',101,'101 kPa']],101,'fl-sky fl-s',214)};
L.depths={w:640,h:354,cap:'The deeper you go, the greater the pressure is, because there is more water above you.',
svg:()=>bars([['0 m','surface',101,'101 kPa'],['10 m','diver',201,'201 kPa'],['500 m','suit needed',5000,'5,000 kPa'],['3,660 m','Titanic wreck',36600,'36,600 kPa'],['8,000 m','viper fish',80000,'80,000 kPa'],['11,000 m','the Trieste, 1960',110000,'110,000 kPa']],130000,'fl-sea fl-d',214)};

const PT=[[0,100],[5,50],[10,25],[15,15],[20,10],[25,5],[30,2],[35,1]];
L.altgraph={w:640,h:330,cap:'Effect of altitude on atmospheric pressure. The pressure drops quickly at first, then more slowly.',
svg:()=>{const X=v=>72+v*15.2,Y=v=>40+(100-v)*2.3;let s='';
for(let k=0;k<=35;k+=5)s+=`<path class="grid" d="M${X(k)} 40V270"/>`+T(X(k),292,k,'m');for(let k=0;k<=100;k+=20)s+=`<path class="grid" d="M72 ${Y(k)}H604"/>`+T(62,Y(k)+5,k,'m','end');
const d=PT.slice(1).map((p,i)=>(p[1]-PT[i][1])/5),m=PT.map((_,i)=>i===0?d[0]*1.35:i===7?d[6]:2*d[i-1]*d[i]/(d[i-1]+d[i]));
let p=`M${X(0)} ${Y(100)}`;for(let i=0;i<7;i++){const [a,b]=PT[i],[c,e]=PT[i+1];p+=`C${X(a+5/3)} ${Y(b+m[i]*5/3)} ${X(c-5/3)} ${Y(e-m[i+1]*5/3)} ${X(c)} ${Y(e)}`}
return s+`<path class="axis" d="M72 40V270H604"/><path class="plot" d="${p}"/>`+PT.map(([a,b])=>`<circle class="pt" cx="${X(a)}" cy="${Y(b)}" r="6"/>`).join('')+T(4,22,'Pressure (kPa)','b','start')+T(338,318,'Altitude (km)','b')}};

const diver=(x,y)=>`<g class="fl-diver" transform="translate(${x} ${y})"><circle cx="18" cy="-4" r="7"/><path d="M10 0L-14 4L-30 -2M-14 4L-28 12M6 2L12 14"/></g>`;
L.pond={w:640,h:226,cap:'Both swimmers are 3 m deep, so the pressure on them is the same. The total amount of water doesn’t matter.',
svg:()=>`<path class="fl-land" d="M0 50H40V150Q40 166 56 166H144Q160 166 160 150V50H220V190Q220 200 232 200H640V214H0Z"/><path class="fl-water" d="M40 62H160V150Q160 166 144 166H56Q40 166 40 150ZM220 62H640V200H232Q220 200 220 190Z"/><path class="ptline" d="M40 126H640"/>`+diver(100,124)+diver(430,124)+T(100,38,'Pond','b')+T(430,38,'Ocean','b')+`<path class="lead" d="M560 64V124"/>`+T(570,100,'3 m','b mo-ink','start')+T(430,162,'same pressure as the pond','b mo-ink')};

L.tank={w:640,h:270,cap:'The lowest hole has the most water above it, so the pressure is highest there and the water jets out the furthest.',
svg:()=>R('fl-stand',90,214,210,36,3)+R('fl-glass',100,30,190,184,6)+R('fl-water',103,48,184,163,4)+`<g class="fl-jet"><path d="M290 84Q356 92 368 250"/><path d="M290 138Q398 144 424 250"/><path d="M290 192Q452 194 488 250"/></g>`+ground(251,40,600)+T(195,86,'Lowest pressure','b mo-ink')+T(195,142,'Water','m mo-ink')+T(195,198,'Highest pressure','b mo-ink')+A(66,54,150,90,'mo-p')+T(504,222,'furthest','b','start')};

L.dam={w:640,h:250,cap:'Water pressure is greater at the bottom, so the wall of a dam is thicker at the bottom to avoid cracks.',
svg:()=>R('fl-water',20,46,380,172,0)+`<path class="fl-dam" d="M400 26H440L530 218H400Z"/>`+R('fl-land',0,218,640,18,0)+[[74,46],[118,94],[162,142],[202,190]].map(([y,l])=>A(394-l,y,l,0)).join('')+T(40,80,'Lower pressure','b mo-ink','start')+T(40,206,'Higher pressure','b mo-ink','start')+T(470,58,'thin wall','b','start')+T(540,206,'thick wall','b','start')};

L.straw={w:640,h:292,n:[10,600],steps:['Before','Drinking'],caps:['The pressure inside the straw is the same as outside, so the drink stays at the same level.','You remove some air, so the pressure inside the straw drops. The atmospheric pressure outside pushes the drink up the straw.'],
svg:()=>`<path class="fl-cup" d="M230 96H410L394 276H246Z"/><path class="fl-juice" d="M235 140H405L394 273H246Z"/>`+R('fl-straw',308,20,26,236,3)+on('0',R('fl-juice2',311,140,20,113,0))+on('1',R('fl-juice2',311,24,20,229,0)+A(321,118,70,-90,'fl-white')+A(268,76,56,90)+A(374,76,56,90)+T(216,70,'Atmospheric pressure','b','end')+T(216,90,'(higher)','m','end')+T(350,34,'Lower pressure','b','start')+T(350,54,'inside the straw','m','start'))+on('0',A(268,76,56,90)+A(374,76,56,90)+A(321,84,48,90)+T(426,92,'same pressure','b','start'))};

const lung=(x,y,s,f)=>`<path class="fl-lung" transform="translate(${x} ${y}) scale(${f*s} ${s})" d="M0 -70C26 -66 50 -20 52 40C53 66 40 72 20 66C4 62 -6 50 -6 20C-6 -20 -12 -60 0 -70Z"/>`;
L.breath={w:640,h:318,n:[20,600],steps:['Inhale','Exhale'],caps:['A muscle increases the space in your chest. The pressure in your lungs gets lower than outside, so air flows in.','The muscle moves up and decreases the space in your chest. The pressure in your lungs gets higher than outside, so air flows out.'],
svg:()=>`<path class="fl-body" d="M236 300V150Q238 106 290 98V60H350V98Q402 106 404 150V300Z"/><path class="fl-pipe" d="M320 50V120"/>`+on('0',lung(338,170,1,1)+lung(302,170,1,-1)+`<path class="fl-mus" d="M246 262Q320 236 394 262"/>`+A(320,8,46,90,'mo-p')+A(320,256,36,90)+T(430,172,'Low pressure','b','start')+T(430,192,'in the lungs','m','start')+T(212,44,'Higher pressure','b','end')+T(212,64,'outside','m','end')+T(212,256,'muscle moves down','m','end'))
+on('1',lung(336,158,.74,1)+lung(304,158,.74,-1)+`<path class="fl-mus" d="M246 244Q320 192 394 244"/>`+A(320,54,46,-90,'mo-p')+A(320,276,42,-90)+T(430,172,'High pressure','b','start')+T(430,192,'in the lungs','m','start')+T(212,44,'Lower pressure','b','end')+T(212,64,'outside','m','end')+T(212,256,'muscle moves up','m','end'))};
})();
