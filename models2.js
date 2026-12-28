// Section 2 models: current, resistance, energy sources, Ohm's law and circuits.
(()=>{
const {P,N,at,on,T,A,lead}=Model.draw,L=Model.list;
// A row of electrons that keeps moving along a wire. sway: true makes it go back and forth.
const row=(x0,x1,y,gap,sway,r=9)=>{let s='';for(let x=x0-gap;x<=x1+gap;x+=gap)s+=at(N(r),x,y);return `<g class="${sway?'sway':'run'}" style="--gap:${gap}px;--t:${(gap/52).toFixed(2)}s">${s}</g>`};
const wire=(id,x,y,w,h,inner)=>`<clipPath id="${id}"><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="7"/></clipPath><rect class="cu" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/><g clip-path="url(#${id})">${inner}</g>`;

L.current={w:640,h:190,steps:['Lower current','Higher current'],caps:['Fewer charges pass the point each second.','More charges pass the point each second, so the current is higher.'],
svg:()=>on('0',wire('w1',40,72,560,52,row(40,600,98,112)))+on('1',wire('w2',40,72,560,52,row(40,600,98,37)))+`<path class="ptline" d="M320 48V146"/>`+T(320,38,'a given point','b')+A(500,158,70,0)+T(490,163,'electrons','m','end')};

L.acdc={w:640,h:200,steps:['Direct current (DC)','Alternating current (AC)'],caps:['The charges always flow in the same direction. Batteries give DC.','The charges keep switching direction. The outlets in your home give AC.'],
svg:()=>on('0',wire('w3',40,82,560,52,row(40,600,108,56))+[130,290,450].map(x=>A(x,58,62,0)).join('')+T(320,172,'one way','b'))+on('1',wire('w4',40,82,560,52,row(40,600,108,56,true))+[130,290,450].map(x=>A(x+30,58,34,0)+A(x+32,58,34,180)).join('')+T(320,172,'two ways','b'))};

L.resist={w:640,h:226,steps:['Material','Thickness','Length','Temperature'],caps:['Copper is a good conductor, so it has low resistance. Iron has higher resistance.','A thick wire has less resistance than a thin wire.','A short wire has less resistance than a long wire.','A cool metal has less resistance than a hot one, because hot atoms vibrate faster and get in the way.'],
svg:()=>{const w=(c,x,y,W,H)=>`<rect class="${c}" x="${x}" y="${y}" width="${W}" height="${H}" rx="${Math.min(10,H/2)}"/>`,
lab=(st,a,b)=>on(st,T(18,88,a,'m','start')+T(18,190,b,'m','start'));
let s=T(18,64,'Less resistance','b','start')+T(18,166,'More resistance','b','start')+`<path class="lead" d="M18 113H622"/>`;
s+=lab('0','copper','iron')+lab('1','thick','thin')+lab('2','short','long')+lab('3','cool','hot');
s+=on('0',w('cu',210,52,400,36)+w('fe',210,154,400,36))+on('1',w('cu',210,40,400,60)+w('cu',210,164,400,16))+on('2',w('cu',210,52,150,36)+w('cu',210,154,400,36));
const atoms=(y,c)=>[...Array(12)].map((_,k)=>`<g transform="translate(${232+k*32} ${y+(k%2?-9:9)})"><circle class="atom ${c}" r="7" style="--k:${k%5}"/></g>`).join('');
return s+on('3',w('cu cold',210,48,400,46)+atoms(71,'')+w('cu hot',210,150,400,46)+atoms(173,'shake'))}};

L.cell={w:640,h:372,n:[20,600],steps:['Zinc','Copper','Connected by a wire'],caps:['A chemical reaction with the electrolyte leaves extra electrons on the zinc electrode.','A different chemical reaction pulls electrons off the copper electrode.','Electrons flow through the wire from the zinc to the copper, and ions move in the electrolyte. The moving charges make an electric current.'],
svg:()=>{let s=`<path class="liquid" d="M224 190H416V338Q416 352 402 352H238Q224 352 224 338Z"/><path class="flask" d="M214 128H224V338Q224 352 238 352H402Q416 352 416 338V128H426"/><rect class="zn" x="252" y="84" width="24" height="244" rx="4"/><rect class="cuel" x="364" y="84" width="24" height="244" rx="4"/>`;
s+=on('0',[120,150,180,210,240,270,300].map(y=>at(N(9),264,y)).join(''))+on('1',[120,150,180,210,240,270,300].map(y=>at(P(9),376,y)).join('')+[225,265,305].map(y=>at(N(8),338,y)).join('')+A(356,245,30,180).replace('arr','arr hide'));
s+=on('2',`<path class="wirep" d="M264 84C264 26 376 26 376 84"/>`+[[267,66],[286,47],[320,40],[354,47],[373,66]].map(([x,y])=>at(N(8),x,y)).join('')+[130,170,210].map(y=>at(N(8),264,y)).join('')+A(286,18,68,0)+T(278,22,'electrons flow','m','end')+[[300,240],[334,280],[308,310]].map(([x,y])=>`<circle class="ion" cx="${x}" cy="${y}" r="6"/>`).join('')+T(320,216,'ions','m'));
return s+lead(200,112,254,112)+T(192,109,'Electrode','b','end')+T(192,128,'(zinc)','m','end')+lead(440,112,386,112)+T(448,109,'Electrode','b','start')+T(448,128,'(copper)','m','start')+lead(440,262,408,262)+T(448,260,'Electrolyte','b','start')+T(448,279,'lets charges flow','m','start')}};

L.thermo={w:640,h:330,n:[24,592],cap:'One section of the loop is heated and one section is cooled. The temperature difference makes charges flow.',
svg:()=>`<path class="flame" d="M128 176C96 150 118 128 126 96C146 122 164 146 128 176Z"/><rect class="burner" x="118" y="178" width="20" height="92" rx="3"/><path class="burner" d="M84 286L104 268H152L172 286Z"/>
<path class="liquid" d="M462 176H582V276Q582 288 570 288H474Q462 288 462 276Z"/><path class="flask" d="M454 132H462V276Q462 288 474 288H570Q582 288 582 276V132H590"/>${[[480,186],[514,178],[546,190],[494,226],[536,232]].map(([x,y])=>`<rect class="ice" x="${x}" y="${y}" width="24" height="24" rx="5"/>`).join('')}
<path class="wcu" d="M126 108C220 20 440 20 522 240"/><path class="wfe" d="M126 108C190 120 230 200 276 262M364 262C430 262 456 90 490 120C510 140 514 200 522 240"/>
<rect class="mtr" x="262" y="216" width="116" height="84" rx="10"/><path class="dial" d="M284 268A42 42 0 0 1 356 268"/><path class="needle" d="M320 276L342 244"/><circle class="dot" cx="126" cy="108" r="4"/><circle class="dot" cx="522" cy="240" r="4"/>
${T(128,310,'Heat','pos')}${T(522,312,'Ice water','neg')}${T(320,320,'Current meter','b')}${T(320,30,'Copper wire','b')}${T(196,130,'Iron wire','b','start')}`};

L.photo={w:640,h:240,cap:'Light gives the electrons enough energy to move through the wire and power the calculator.',
svg:()=>`<circle class="sun" cx="74" cy="66" r="32"/>${[0,1,2].map(k=>A(118,70+k*26,78,22,'ray')).join('')}<g transform="translate(212 84)"><path class="pv" d="M30 0H168L138 92H0Z"/><path class="cellln" d="M64 0L34 92M99 0L69 92M133 0L103 92M20 31H158M10 61H148"/></g>
<path class="wirep" d="M366 150H476"/>${[384,412,440,464].map(x=>at(N(8),x,150)).join('')}${A(392,124,56,0)}
<rect class="calc" x="478" y="70" width="104" height="136" rx="10"/><rect class="screen" x="490" y="82" width="80" height="30" rx="4"/><text x="562" y="104" text-anchor="end" class="b">1.5</text>${[0,1,2].flatMap(a=>[0,1,2].map(b=>`<rect class="key" x="${491+b*28}" y="${124+a*25}" width="22" height="18" rx="4"/>`)).join('')}
${T(74,124,'Light','b')}${T(278,206,'Photocells','b')}${T(278,225,'(solar panel)','m')}${T(420,184,'electrons','m')}${T(530,228,'Calculator','b')}`};

const tri=(top,a,b,forms)=>({w:640,h:210,n:[70,500],steps:[`Find ${top}`,`Find ${a}`,`Find ${b}`],caps:forms.map(f=>f[1]),
svg:()=>{const cover=(st,d)=>on(st,`<path class="cover" d="${d}"/>`);
return `<path class="tri" d="M220 16L340 190H100Z"/><path class="triln" d="M158 104H282M220 104V190"/>`+cover('0','M220 16L282 104H158Z')+cover('1','M158 104H220V190H100Z')+cover('2','M220 104H282L340 190H220Z')+T(220,82,top,'big')+T(182,162,a,'big')+T(258,162,b,'big')+forms.map((f,k)=>on(k,T(470,112,f[0],'eq'))).join('')}});
L.triQ=tri('Q','I','t',[['Q = I × t','Cover Q. I and t are side by side, so multiply them.'],['I = Q / t','Cover I. Q is above t, so divide.'],['t = Q / I','Cover t. Q is above I, so divide.']]);
L.triV=tri('V','I','R',[['V = I × R','Cover V. I and R are side by side, so multiply them.'],['I = V / R','Cover I. V is above R, so divide.'],['R = V / I','Cover R. V is above I, so divide.']]);

// Circuit symbols, each centred on 0,0 with wires out to 46 on both sides
const Y={
open:'<path d="M-46 0H-20M20 0H46M-15 3L12 24"/><circle cx="-15" r="5"/><circle cx="15" r="5"/>',
closed:'<path d="M-46 0H-20M20 0H46M-10 0H10"/><circle cx="-15" r="5"/><circle cx="15" r="5"/>',
resistor:'<path d="M-46 0H-26L-21 -11L-12 11L-3 -11L6 11L15 -11L21 0H46"/>',
lamp:'<path d="M-46 0H-17M17 0H46"/><circle r="17"/><path d="M-12 -12L12 12M-12 12L12 -12"/>',
fuse:'<path d="M-46 0H46"/><rect x="-24" y="-9" width="48" height="18"/>',
ground:'<path d="M0 -24V-2M-20 -2H20M-13 7H13M-6 16H6"/>',
volt:'<path d="M-46 0H-17M17 0H46"/><circle r="17"/><text y="6" text-anchor="middle" class="b">V</text>',
amp:'<path d="M-46 0H-17M17 0H46"/><circle r="17"/><text y="6" text-anchor="middle" class="b">A</text>',
motor:'<path d="M-46 0H-17M17 0H46"/><circle r="17"/><text y="6" text-anchor="middle" class="b">M</text>',
led:'<path d="M-46 0H46M12 -15V15"/><path class="fillsym" d="M-12 -15L12 0L-12 15Z"/><path d="M2 -18L10 -29M4 -29H10V-23"/>',
cell:'<path d="M-46 0H-6M6 0H46M6 -20V20"/><path class="thick" d="M-6 -10V10"/>'};
const sym=(k,x,y,rot=0)=>`<g class="sym" transform="translate(${x} ${y})${rot?` rotate(${rot})`:''}">${Y[k]}</g>`;
L.symbols={w:640,h:396,cap:'The circuit symbols from class, plus the cell, which is the energy source.',
svg:()=>[['open','Switch (open)'],['closed','Switch (closed)'],['resistor','Resistor'],['lamp','Lamp'],['fuse','Fuse'],['ground','Ground'],['cell','Cell'],['volt','Voltmeter'],['amp','Ammeter'],['motor','Motor'],['led','LED']].map(([k,t],n)=>{const x=n<6?72:384,y=38+(n%6)*64;return sym(k,x,y)+T(x+62,y+5,t,'b','start')}).join('')};

const loop=d=>`<path class="line2" d="${d}"/>`,live=d=>`<path class="live" d="${d}"/>`;
const bulb=(x,y,lit,out)=>`${lit?`<circle class="halo" cx="${x}" cy="${y}" r="38"/>`:''}<g class="sym ${lit?'lit':out?'dead':'unlit'}" transform="translate(${x} ${y})"><circle r="19"/><path d="M-13 -13L13 13M-13 13L13 -13"/></g>${out?`<path class="crack" d="M${x-24} ${y+24}L${x+24} ${y-24}"/>`:''}`;
const src=(x,y)=>`<rect class="gap" x="${x-12}" y="${y-7}" width="24" height="14"/><path class="line2" d="M${x-22} ${y-7}H${x+22}"/><path class="line2 thick" d="M${x-12} ${y+7}H${x+12}"/>`;
L.switchm={w:640,h:260,n:[60,520],steps:['Closed (on)','Open (off)'],caps:['The switch is closed, so the path is complete and charges flow through the circuit.','The switch is open, so there is a gap in the loop and charges cannot flow.'],
svg:()=>{const d='M140 50H500V220H140V50';let s=loop('M140 50H290M350 50H500V220H140V50');
s+=on('0',live(d)+loop('M298 50H342'))+on('1',loop('M297 53L336 84'))+`<circle class="term" cx="293" cy="50" r="6"/><circle class="term" cx="347" cy="50" r="6"/>`;
return s+src(140,135)+on('0',bulb(500,135,1))+on('1',bulb(500,135,0))+T(320,28,'Switch','b')+T(168,140,'Energy source','b','start')+T(468,140,'Load','b','end')+T(320,246,'Wires','b')}};
L.circuits={w:640,h:290,steps:['Series','Series: one burns out','Parallel','Parallel: one burns out'],caps:['There is one path. The same current goes through every bulb.','A burned-out bulb breaks the only path, so every bulb goes off.','Each bulb has its own branch and gets the full voltage of the battery.','The other branches are still complete, so the other bulbs stay on.'],
svg:()=>{const S='M110 70H560V240H110V70',xs=[230,360,490],R='M110 60H520V240H110V60';let s='';
s+=on('0,1',loop(S))+on('0',live(S)+xs.map(x=>bulb(x,70,1)).join(''))+on('1',bulb(230,70,0)+bulb(360,70,0,1)+bulb(490,70,0));
const rail=loop('M110 60H520V240H110V60M260 60V240M390 60V240');
s+=on('2,3',rail)+on('2',live(R)+live('M260 60V240')+live('M390 60V240')+[260,390,520].map(x=>bulb(x,150,1)).join(''))+on('3',live(R)+live('M260 60V240')+bulb(260,150,1)+bulb(390,150,0,1)+bulb(520,150,1));
return s+src(110,155)+T(84,160,'Cell','b','end')}};
L.fuse={w:640,h:200,steps:['Safe current','Current too high'],caps:['Charges flow through the thin metal strip.','The metal strip melts. The circuit is broken and charges stop flowing.'],
svg:()=>`<path class="line2" d="M30 100H140M500 100H610"/><rect class="glass" x="170" y="66" width="300" height="68" rx="10"/><rect class="metal" x="132" y="58" width="62" height="84" rx="8"/><rect class="metal" x="446" y="58" width="62" height="84" rx="8"/>`+on('0',`<path class="strip" d="M194 100H446"/>`+live('M30 100H610')+T(320,170,'metal strip','b'))+on('1',`<path class="strip" d="M194 100H282M358 100H446"/><circle class="melt" cx="286" cy="103" r="8"/><circle class="melt" cx="354" cy="103" r="8"/>`+T(320,170,'melted strip','pos'))+T(320,40,'Fuse','b')};

// Ohm's law explorer: both graphs from the book, with a dot for the chosen values
const nice=v=>[1,2.5,5,10,15,20,30,40,50].find(n=>n>=v-1e-9)||50, fmt=n=>+n.toFixed(2);
const axes=(x,title,xl,xm,ym)=>{let s=`<text x="${x+110}" y="18" text-anchor="middle" class="b">${title}</text>`;for(let k=0;k<=5;k++){const X=x+k*44,Y=220-k*36;s+=`<path class="grid" d="M${X} 40V220M${x} ${Y}H${x+220}"/><text x="${X}" y="238" text-anchor="middle" class="m sm">${xm/5*k}</text><text x="${x-7}" y="${Y+4}" text-anchor="end" class="m sm">${fmt(ym/5*k)}</text>`}
return s+`<path class="axis" d="M${x} 40V220H${x+220}"/><text x="${x+110}" y="260" text-anchor="middle" class="m">${xl}</text>`};
Model.custom.ohm={html:()=>`<figure class="model" id="ohm"><div class="stage graphs"><svg viewBox="0 0 300 266" role="img" aria-label="Graph of current against voltage" id="og1"></svg><svg viewBox="0 0 300 266" role="img" aria-label="Graph of current against resistance" id="og2"></svg></div>
<div class="eqline" aria-live="polite" id="oeq"></div>
<div class="seg" role="group" aria-label="Examples"><button data-o="9,10">Lab: 1 cell</button><button data-o="18,10">Lab: 2 cells</button><button data-o="27,10">Lab: 3 cells</button><button data-o="16,4">Book: 16 V, 4 Ω</button><button data-o="16,8">Book: 16 V, 8 Ω</button></div>
<div class="knobs two2"><label>Voltage V <output id="ov"></output><input type="range" id="ovr" min="0" max="50" step="1"></label><label>Resistance R <output id="or"></output><input type="range" id="orr" min="1" max="20" step="1"></label></div>
<figcaption>More voltage gives more current, in a straight line. More resistance gives less current, in a curve.</figcaption></figure>`,
start(){const $=i=>document.getElementById(i);for(const k of ['ovr','orr'])$(k).oninput=drawOhm;setOhm('18,10')}};
function setOhm(v){const [a,b]=v.split(',');document.getElementById('ovr').value=a;document.getElementById('orr').value=b;drawOhm()}
function drawOhm(){const $=i=>document.getElementById(i),V=+$('ovr').value,R=+$('orr').value,I=V/R,x=50;
const y1=nice(50/R),y2=nice(Math.max(V,1));
$('og1').innerHTML=axes(x,'Current and voltage','Voltage (V)',50,y1)+`<path class="plot" d="M${x} 220L${x+220} ${220-180*(50/R)/y1}"/><circle class="pt" cx="${x+V*4.4}" cy="${220-180*I/y1}" r="7"/><text x="${x+12}" y="56" class="m sm">Current (A)</text>`;
let d='';for(let r=.5;r<=20;r+=.25){const y=V/r;if(y<=y2)d+=(d?'L':'M')+(x+r*11).toFixed(1)+' '+(220-180*y/y2).toFixed(1)}
$('og2').innerHTML=axes(x,'Current and resistance','Resistance (Ω)',20,y2)+(V?`<path class="plot" d="${d}"/>`:'')+`<circle class="pt" cx="${x+R*11}" cy="${220-180*I/y2}" r="7"/><text x="${x+214}" y="56" text-anchor="end" class="m sm">Current (A)</text>`;
$('ov').textContent=V+' V';$('or').textContent=R+' Ω';$('oeq').innerHTML=`<span>I = V / R = ${V} / ${R}</span><b>${V%R&&fmt(I)!==I?'≈':'='} ${fmt(I)} A</b>`;
document.querySelectorAll('[data-o]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===V+','+R))}
Model.setOhm=setOhm;
document.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b)setOhm(b.dataset.o)});
})();
