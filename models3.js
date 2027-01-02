// Section 3 models: momentum, motion graphs, collisions and Newton's third law.
(()=>{
const {at,on,T,A}=Model.draw,L=Model.list;
const mv=(inner,pos)=>`<g class="mv" data-pos="${pos.map(p=>p.join(',')).join(';')}">${inner}</g>`;
const wheel=(x,y,r=9)=>`<circle class="tyre" cx="${x}" cy="${y}" r="${r}"/><circle class="hub" cx="${x}" cy="${y}" r="${r*.42}"/>`;
const car=c=>`<path class="mo-body ${c}" d="M0 32V20Q0 15 7 14L24 11L40 0H70L86 13Q102 15 102 21V32Z"/><path class="mo-glass" d="M33 12L43 4H54V12ZM59 4H68L78 12H59Z"/>${wheel(24,33)}${wheel(80,33)}`;
const truck=`<rect class="mo-body mo-box" x="0" y="-38" width="104" height="66" rx="4"/><path class="mo-body mo-c2" d="M108 28V-18H130L146 2V28Z"/><path class="mo-glass" d="M114 -12H127L138 2H114Z"/>${wheel(22,31,10)}${wheel(78,31,10)}${wheel(128,31,10)}`;
const ground=y=>`<path class="line" d="M20 ${y}H620"/>`;

L.factors={w:640,h:250,steps:['Mass','Velocity'],caps:['The car and the truck have the same velocity. The truck has more mass, so it has more momentum and is harder to stop.','The two cars have the same mass. The fast car has more velocity, so it has more momentum and is harder to stop.'],
svg:()=>ground(104)+ground(214)+on('0',at(car('mo-c1'),50,62)+at(truck,40,172)+A(230,82,76,0,'mo-p')+A(230,190,250,0,'mo-p')+T(230,64,'small mass, less momentum','b','start')+T(230,172,'large mass, more momentum','b','start'))+on('1',at(car('mo-c1'),50,62)+at(car('mo-c1'),50,172)+A(230,82,76,0,'mo-p')+A(230,190,250,0,'mo-p')+T(230,64,'slow, less momentum','b','start')+T(230,172,'fast, more momentum','b','start')+`<path class="line" d="M14 178H38M6 190H36M14 202H38"/>`)};

const tape=(y,t,gaps)=>{let x=42,s=`<circle class="mo-dot" cx="${x}" cy="${y+18}" r="5"/>`;for(const g of gaps){x+=g;s+=`<circle class="mo-dot" cx="${x}" cy="${y+18}" r="5"/>`}return T(24,y-9,t,'b','start')+`<rect class="mo-tape" x="24" y="${y}" width="592" height="36" rx="4"/>`+s};
L.dots={w:640,h:246,cap:'The time between dots is always the same. Dots that are further apart mean the object is moving faster.',
svg:()=>tape(28,'Constant speed',[78,78,78,78,78,78,78])+tape(112,'Accelerating',[22,34,48,64,82,102,124])+tape(196,'Lots of acceleration',[38,84,146,222])};

const ax=(x,y,w,h,xl,yl)=>`<path class="axis" d="M${x} ${y}V${y+h}H${x+w}"/>${T(x+w,y+h+24,xl,'m','end')}${T(x+8,y+6,yl,'m','start')}`;
L.motion={w:640,h:290,steps:['Constant speed','Stationary','Acceleration','Deceleration'],caps:['A straight line that goes up. The distance goes up by the same amount every second.','A flat line. The distance isn’t changing, so the object isn’t moving.','The line curves and gets steeper. The object is speeding up.','The line gets flatter. The object is slowing down.'],
svg:()=>{const seg=['M60 250L180 170','M180 170H320','M320 170C395 170 432 156 450 112','M450 112C468 72 520 52 606 50'],lab=[[126,196,'Constant speed','end',-14,-14],[250,156,'Stationary','middle',0,0],[402,200,'Acceleration','middle',0,0],[500,36,'Deceleration','middle',0,0]];
return ax(60,24,560,226,'Time','Distance')+seg.map(d=>`<path class="plot mo-dim" d="${d}"/>`).join('')+seg.map((d,k)=>on(k,`<path class="plot mo-hot" d="${d}"/>`)).join('')+on('0',T(150,232,'Constant speed','b','start'))+on('1',T(250,156,'Stationary','b'))+on('2',T(404,200,'Acceleration','b'))+on('3',T(500,38,'Deceleration','b'))}};

const shape=(x,k)=>`<path class="plot" d="${[`M${x} 200L${x+220} 60`,`M${x} 120H${x+220}`,`M${x} 60L${x+220} 200`][k]}"/>`;
L.velmom={w:640,h:236,steps:['Increasing','Constant','Decreasing'],caps:['The velocity is going up. The mass stays the same, so the momentum is going up too.','The velocity stays the same. The mass stays the same too, so the momentum is constant.','The velocity is going down to zero, so the momentum is going down to zero too.'],
svg:()=>ax(44,24,230,176,'Time','Velocity')+ax(366,24,230,176,'Time','Momentum')+[0,1,2].map(k=>on(k,shape(44,k)+shape(366,k))).join('')};

L.pgraph={w:640,h:314,steps:['Constant','Increasing'],caps:['The momentum is 1,000 kg·m/s the whole time, so it is constant.','The momentum goes up by 400 kg·m/s every second. The object is accelerating.'],
svg:()=>{const x0=92,y0=42,W=510,H=210,X=t=>x0+t*102,Y=p=>y0+H-p*H/2000;let s='';
for(let t=0;t<=5;t++)s+=`<path class="grid" d="M${X(t)} ${y0}V${y0+H}"/>`+T(X(t),y0+H+22,t,'m');
for(let p=0;p<=2000;p+=400)s+=`<path class="grid" d="M${x0} ${Y(p)}H${x0+W}"/>`+T(x0-10,Y(p)+5,p.toLocaleString('en-US'),'m','end');
s+=`<path class="axis" d="M${x0} ${y0}V${y0+H}H${x0+W}"/>`+T(x0+W/2,y0+H+48,'Time (s)','b')+T(4,16,'Momentum (kg·m/s)','b','start');
const pl=f=>`<path class="plot" d="M${X(0)} ${Y(f(0))}L${X(5)} ${Y(f(5))}"/>`+[0,1,2,3,4,5].map(t=>`<circle class="pt" cx="${X(t)}" cy="${Y(f(t))}" r="6"/>`).join('');
return s+on('0',pl(()=>1000))+on('1',pl(t=>400*t))}};

const V=[[0,0],[2,2],[4,6],[5,6],[7,0],[8,-3],[10,-3]];
L.cargraph={w:640,h:352,steps:['Zero','Greatest','Constant','The two points'],caps:['The momentum is zero at 0 s and at 7 s, because the velocity is 0.','The momentum is greatest from 4 s to 5 s. p = 1,000 × 6 = 6,000 kg·m/s.','The momentum is constant where the line is flat: from 4 s to 5 s, and again from 8 s to 10 s.','The velocity is 3 m/s at the first point and −3 m/s at the second. The momentums are not the same, because they are in opposite directions.'],
svg:()=>{const x0=58,X=t=>x0+t*55,Y=v=>42+(7-v)*25,P=a=>a.map((p,k)=>(k?'L':'M')+X(p[0])+' '+Y(p[1])).join('');let s='';
for(let t=0;t<=10;t++)s+=`<path class="grid" d="M${X(t)} ${Y(7)}V${Y(-4)}"/>`+(t?T(X(t)+(t===7?13:0),Y(0)+(t===7?-9:21),t,'m'):'');
for(let v=-4;v<=7;v++)s+=`<path class="grid" d="M${X(0)} ${Y(v)}H${X(10)}"/>`+(v%2===0?T(x0-9,Y(v)+5,v<0?'−'+-v:v,'m','end'):'');
s+=`<path class="axis" d="M${X(0)} ${Y(7)}V${Y(-4)}M${X(0)} ${Y(0)}H${X(10)}"/>`+T(4,24,'Velocity (m/s)','b','start')+T(X(10),Y(-4)+24,'Time (s)','b','end');
const dot=(t,v)=>`<circle class="pt" cx="${X(t)}" cy="${Y(v)}" r="8"/>`,hot=a=>`<path class="plot mo-hot" d="${P(a)}"/>`;
return s+`<path class="plot" d="${P(V)}"/>`+on('0',dot(0,0)+dot(7,0))+on('1',hot([[4,6],[5,6]])+T(X(4.5),Y(6)-12,'6 m/s','b'))+on('2',hot([[4,6],[5,6]])+hot([[8,-3],[10,-3]]))+on('3',dot(2.5,3)+dot(8,-3)+T(X(2.5)-14,Y(3)-4,'3 m/s','b','end')+T(X(8)+14,Y(-3)-10,'−3 m/s','b','start'))}};

const ball=(c,r,t='')=>`<circle class="mo-ball ${c}" r="${r}"/>${t?`<text y="5" text-anchor="middle" class="b ${c==='mo-white'?'mo-ink':'mo-on'}">${t}</text>`:''}`;
L.elastic={w:640,h:200,steps:['Before','Collision','After'],caps:['The white cue ball is moving, so it has momentum. The red ball is at rest.','The balls hit. All of the cue ball’s momentum is transferred to the red ball.','The red ball moves away with the same amount of momentum the cue ball had. They bounced off, so this is an elastic collision.'],
svg:()=>`<rect class="mo-felt" x="10" y="30" width="620" height="130" rx="14"/>`+mv(ball('mo-white',28),[[150,95],[292,95],[292,95]])+mv(ball('mo-red',28),[[350,95],[350,95],[500,95]])+on('0',A(190,95,80,0,'mo-lite'))+on('2',A(540,95,70,0,'mo-lite'))+on('0',T(150,188,'moving','b')+T(350,188,'at rest','b'))+on('1',T(320,188,'momentum is transferred','b'))+on('2',T(292,188,'stopped','b')+T(500,188,'moving','b'))};

L.inelastic={w:640,h:214,steps:['Before','After'],caps:['A 4 kg ball moves at 6 m/s toward a 2 kg ball at rest. Total momentum = 4 × 6 + 2 × 0 = 24 kg·m/s.','They stick together and move as one 6 kg object. Total momentum is still 24 kg·m/s, so the velocity is 24 / 6 = 4 m/s.'],
svg:()=>ground(150)+mv(ball('mo-red',42,'4 kg'),[[120,108],[300,108]])+mv(ball('mo-blue',30,'2 kg'),[[440,120],[371,120]])+on('0',A(172,108,120,0)+T(230,92,'6 m/s','b')+T(440,78,'at rest','b')+T(440,178,'0 m/s','m'))+on('1',A(412,112,80,0)+T(450,96,'4 m/s','b')+T(336,186,'stuck together: 6 kg','b'))};

L.newton={w:640,h:214,steps:['Billiard balls','Bat and ball'],caps:['The cue ball pushes the red ball (action force). The red ball pushes back just as hard in the opposite direction (reaction force), which stops the cue ball.','The bat pushes the ball, and the ball pushes the bat. The two forces are equal and opposite.'],
svg:()=>on('0',`<rect class="mo-felt" x="10" y="52" width="620" height="110" rx="14"/>`+at(ball('mo-white',30),290,107)+at(ball('mo-red',30),350,107)+A(212,107,105,0,'mo-act')+A(428,107,105,180,'mo-rea')+T(120,112,'Action force','b mo-on')+T(524,112,'Reaction force','b mo-on')+T(290,190,'cue ball','m')+T(372,190,'red ball','m'))
+on('1',`<g transform="translate(300 112) rotate(24)"><path class="mo-bat" d="M-13 -78Q0 -92 13 -78L11 10L5 92H-5L-11 10Z"/><rect class="mo-grip" x="-6" y="62" width="12" height="32" rx="3"/></g>`+at(`<circle class="mo-base" r="23"/><path class="mo-stitch" d="M-13 -19Q-4 0 -13 19M13 -19Q4 0 13 19"/>`,352,72)+A(380,72,110,0)+A(300,72,110,180)+T(498,70,'Force of bat','b','start')+T(498,90,'on ball','b','start')+T(180,70,'Force of ball','b','end')+T(180,90,'on bat','b','end'))};

L.explosion={w:640,h:206,steps:['Before','After'],caps:['The 5 kg and 3 kg blocks are together and at rest, so the total momentum is 0.','They push apart in opposite directions. Their momentums are equal and opposite, so the total momentum is still 0.'],
svg:()=>{const bx=(w,t,c)=>`<rect class="mo-block ${c}" x="0" y="-52" width="${w}" height="52" rx="4"/><text x="${w/2}" y="-20" text-anchor="middle" class="b mo-on">${t}</text>`;
return ground(140)+mv(bx(120,'5 kg','mo-b1'),[[208,140],[130,140]])+mv(bx(92,'3 kg','mo-b2'),[[328,140],[456,140]])+on('1',`<path class="mo-pop" d="M353 60l9 22 22-9-9 22 22 9-22 9 9 22-22-9-9 22-9-22-22 9 9-22-22-9 22-9-9-22 22 9Z"/>`+A(122,114,74,180)+A(556,114,74,0)+T(190,172,'slower','m')+T(502,172,'faster','m'))+on('0',T(314,172,'at rest','b'))}};

// Momentum calculator: mass and velocity sliders, left is negative and right is positive
Model.custom.pcalc={html:()=>`<figure class="model" id="pcalc"><div class="stage"><svg viewBox="0 0 640 150" role="img" aria-label="An object with its momentum arrow" id="pcs"></svg></div><div class="eqline" aria-live="polite" id="pce"></div>
<div class="seg" role="group" aria-label="Examples"><button data-pm="120,16">Ostrich</button><button data-pm="60,9">Halfback</button><button data-pm="6,10">Bowling ball</button><button data-pm="40,-2">Freshman, other way</button></div>
<div class="knobs two2"><label>Mass m <output id="pmo"></output><input type="range" id="pm" min="0" max="150" step="1"></label><label>Velocity v <output id="pvo"></output><input type="range" id="pv" min="-20" max="20" step="1"></label></div>
<figcaption>More mass or more velocity gives more momentum. The arrow always points the same way as the velocity. Here right is + and left is −.</figcaption></figure>`,
start(){for(const k of ['pm','pv'])document.getElementById(k).oninput=drawP;setP('120,16')}};
function setP(v){const [a,b]=v.split(',');document.getElementById('pm').value=a;document.getElementById('pv').value=b;drawP()}
function drawP(){const $=i=>document.getElementById(i),m=+$('pm').value,v=+$('pv').value,p=m*v,w=34+m*.55,h=26+m*.36,l=p?16+Math.abs(p)/3000*190:0,g=n=>(n<0?'−':'')+Math.abs(n).toLocaleString('en-US');
$('pcs').innerHTML=ground(120)+`<rect class="mo-block mo-b1" x="${320-w/2}" y="${120-h}" width="${w}" height="${h}" rx="5"/>`+(l?A(320+(v>0?1:-1)*(w/2+8),120-h/2,l,v>0?0:180,'mo-p'):'')+T(320,142,'momentum '+(p>0?'to the right':p<0?'to the left':'is zero'),'b');
$('pmo').textContent=m+' kg';$('pvo').textContent=g(v)+' m/s';$('pce').innerHTML=`<span>p = m × v = ${m} × ${v<0?'('+g(v)+')':v}</span><b>= ${g(p)} kg·m/s</b>`;
document.querySelectorAll('[data-pm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pm===m+','+v))}
Model.setP=setP;
document.addEventListener('click',e=>{const b=e.target.closest('[data-pm]');if(b)setP(b.dataset.pm)});
})();
