// Section 5 models: buoyant force, floating and sinking, density, ships and submarines.
(()=>{
const {at,on,T,A}=Model.draw,L=Model.list;
const mv=(inner,pos)=>`<g class="mv" data-pos="${pos.map(p=>p.join(',')).join(';')}">${inner}</g>`;
const R=(c,x,y,w,h,r=4)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const sea=(x,w,top,bed,h)=>R('bu-sky',x,10,w,h-20,8)+`<path class="bu-sea" d="M${x} ${top}H${x+w}V${bed}H${x}Z"/><path class="bu-bed" d="M${x} ${bed}H${x+w}V${h-18}Q${x+w} ${h-10} ${x+w-8} ${h-10}H${x+8}Q${x} ${h-10} ${x} ${h-18}Z"/>`;

L.cube={w:640,h:300,cap:'The pressure on the sides cancels out. The pressure at the bottom is greater than at the top, because it is deeper. This gives a net upward force: the buoyant force.',
svg:()=>{let s=sea(30,580,42,276,300)+R('bu-box',270,110,100,100);
for(const x of [290,320,350])s+=A(x,82,26,90)+A(x,268,56,-90);
for(const [y,l] of [[130,30],[160,42],[190,56]])s+=A(268-l,y,l,0)+A(372+l,y,l,180);
return s+T(376,74,'less pressure','b mo-ink','start')+T(376,256,'more pressure','b mo-ink','start')+T(200,136,'sides','b mo-ink','end')+T(200,156,'cancel out','b mo-ink','end')}};

L.displace={w:640,h:260,n:[60,520],steps:['Before','After'],caps:['The glass is filled with water to this level.','The stone takes the place of some water, so the water level rises. The buoyant force equals the weight of the water it displaces.'],
svg:()=>`<path class="fl-cup" d="M240 60H400V236Q400 246 390 246H250Q240 246 240 236Z"/>`+on('0',R('fl-water',243,130,154,113,5))+on('1',R('fl-water',243,98,154,145,5)+`<path class="ptline" d="M243 130H397"/>`)+mv('<path class="bu-rock" d="M-34 22Q-40 -2 -20 -18Q4 -30 26 -14Q40 2 34 22Z"/>',[[320,32],[320,218]])+on('0',T(410,136,'water level','b','start'))+on('1',T(410,104,'new level','b','start')+T(410,136,'old level','m','start')+A(226,132,32,-90,'mo-p'))};

const duck='<path class="bu-duck" d="M-46 -6Q-30 22 6 22Q40 20 46 -14Q34 -6 18 -10Q0 -20 -16 -12L-24 -10Q-34 -12 -46 -6Z"/><path class="bu-duck" d="M-44 2Q-52 -24 -40 -36Q-28 -46 -18 -34Q-12 -22 -20 -6Z"/><path class="bu-beak" d="M-46 -30L-62 -24L-44 -20Z"/><circle class="bu-eye" cx="-34" cy="-30" r="3"/>';
const fish=(s=1)=>`<g transform="scale(${s})"><path class="bu-fish" d="M-50 0Q-20 -28 26 -6L48 -22V22L26 6Q-20 28 -50 0Z"/><circle class="bu-eye" cx="-32" cy="-4" r="3"/></g>`;
L.float={w:640,h:300,n:[14,616],steps:['Fish','Duck','Rock','Ice cube'],caps:['The fish’s weight equals the buoyant force, so it floats and is suspended in the water.','The duck only has to displace 9 N of water with its feet, legs, and stomach, so it floats on the surface.','The rock’s weight is greater than the buoyant force, so it sinks.','You push an ice cube underwater and let go. The buoyant force is greater than its weight, so it is buoyed up to the surface.'],
svg:()=>{const t=(k,a,b,c)=>on(k,T(414,112,a,'b','start')+T(414,138,b,'b','start')+T(414,176,c,'pos','start')),P=(x,y,u,d,ou,od)=>A(x,y-ou,u,-90,'mo-p')+A(x,y+od,d,90);
return sea(20,370,90,268,300)+on('0',at(fish(),205,180)+P(205,180,46,46,20,20))+on('1',at(duck,205,86)+P(212,86,44,44,20,26))+on('2',at('<path class="bu-rock" d="M-52 30Q-58 -8 -26 -26Q8 -42 40 -18Q58 6 52 30Z"/>',205,238)+A(205,200,46,-90,'mo-p')+A(290,196,66,90)).replace('<g transform="translate(290 196)','<g transform="translate(290 196)')+on('3',R('bu-ice',183,186,44,44,6)+P(205,208,76,26,24,24))
+t('0','Weight = 12 N','Buoyant force = 12 N','Suspended')+t('1','Weight = 9 N','Buoyant force = 9 N','Floats on the surface')+t('2','Weight = 75 N','Buoyant force = 50 N','Sinks')+on('3',T(414,112,'Buoyant force is','b','start')+T(414,138,'greater than weight','b','start')+T(414,176,'Buoyed up','pos','start'))+T(414,226,'green: buoyant force','m','start')+T(414,248,'dark: weight','m','start')}};

L.bfbd={w:640,h:300,n:[60,520],steps:['Cork or wood','Aluminum','Copper block','Beach ball','Hot air balloon'],caps:['The cork and the wood float, so the buoyant force equals gravity. The arrows are the same length.','Aluminum sinks. Gravity is greater than the buoyant force, so its arrow is longer.','The weight is 1.5 N and the buoyant force is only 0.16 N, so the block sinks.','The beach ball floats on water, so the buoyant force equals gravity.','Air is a fluid too, so it pushes the balloon up. While the balloon floats at one height, the two forces are equal.'],
svg:()=>{const b=(k,u,d,lu='F buoyant',ld='F gravity')=>on(k,A(320,112,u,-90,'mo-p')+A(320,188,d,90)+T(338,112-u+14,lu,'b','start')+T(338,188+d-4,ld,'b','start'));
return R('fl-box',260,112,120,76)+on('0',T(320,156,'cork / wood','m mo-ink'))+on('1',T(320,156,'aluminum','m mo-ink'))+on('2',T(320,156,'copper','m mo-ink'))+on('3',T(320,156,'beach ball','m mo-ink'))+on('4',T(320,156,'balloon','m mo-ink'))+b('0,3,4',66,66)+b('1',38,92)+b('2',24,100,'F buoyant = 0.16 N','F gravity = 1.5 N')}};

const tri=(top,a,b,forms)=>({w:640,h:210,n:[70,500],steps:[`Find ${a}`,`Find ${top}`,`Find ${b}`],caps:forms.map(f=>f[1]),
svg:()=>{const cover=(st,d)=>on(st,`<path class="cover" d="${d}"/>`);
return `<path class="tri" d="M220 16L340 190H100Z"/><path class="triln" d="M158 104H282M220 104V190"/>`+cover('1','M220 16L282 104H158Z')+cover('0','M158 104H220V190H100Z')+cover('2','M220 104H282L340 190H220Z')+T(220,82,top,'big')+T(182,162,a,'big')+T(258,162,b,'big')+forms.map((f,k)=>on(k,T(470,112,f[0],'eq'))).join('')}});
L.triD=tri('M','D','V',[['D = M / V','Cover D. M is above V, so divide.'],['M = D × V','Cover M. D and V are side by side, so multiply them.'],['V = M / D','Cover V. M is above D, so divide.']]);

L.ship={w:640,h:300,cap:'Both have the same mass of steel. The hollow shape has a larger volume, so its overall density is less than water and it floats.',
svg:()=>sea(20,600,96,268,300)+R('bu-steel',110,178,90,90,2)+`<path class="bu-air" d="M378 74H542V104Q542 154 460 154Q378 154 378 104Z"/><path class="bu-steel" d="M360 64H378V104Q378 154 460 154Q542 154 542 104V64H560V108Q560 176 460 176Q360 176 360 108Z"/>`+T(155,142,'Solid block of steel','b mo-ink')+T(155,162,'sinks','bu-red')+T(460,120,'hollow (air)','m mo-ink')+T(460,212,'Same steel, hollow shape','b mo-ink')+T(460,232,'floats','bu-red')};

const SUB=w=>`<path class="bu-hull" d="M-11 -70H11V-112H-11Z"/><path class="bu-hull" d="M-32 -100H32V-94H-32Z"/><path class="bu-hull" d="M-46 -64H46L60 -44H-60Z"/><clipPath id="bu-c${w}"><ellipse rx="92" ry="72"/></clipPath><ellipse class="bu-tankair" rx="92" ry="72"/><g clip-path="url(#bu-c${w})"><rect class="bu-tankw" x="-92" y="${w}" width="184" height="${80-w}"/></g><ellipse class="bu-rim" rx="92" ry="72"/><ellipse class="bu-inner" rx="60" ry="71"/><path class="bu-deck" d="M-56 -22H56M-56 22H56"/>`;
L.sub={w:640,h:356,n:[14,616],steps:['Floating','Diving','Rising'],caps:['The ballast tanks are filled mostly with air. The overall density is less than water, so the submarine floats.','Vent holes open and sea water flows into the tanks while air escapes. The mass goes up but the volume stays the same, so the density goes up and it dives.','The vent holes close and compressed air blows the water out of the tanks. The mass and the density go down, so the submarine rises.'],
svg:()=>{const t=(k,a)=>on(k,a.map((s,i)=>T(424,130+i*26,s,i===a.length-1?'pos':'b','start')).join(''));
return sea(20,380,118,326,356)+mv(on('0',SUB(34))+on('1',SUB(-44))+on('2',SUB(4)),[[210,158],[210,236],[210,222]])+on('0',T(210,266,'Ballast tanks','b mo-ink')+`<path class="lead" d="M170 250L142 196M250 250L278 196"/>`)+on('1',A(96,300,40,-60)+A(324,300,40,-120)+T(70,322,'water in','b mo-ink','start')+A(360,196,60,90,'mo-p'))+on('2',A(138,256,40,120)+A(282,256,40,60)+T(210,316,'water out','b mo-ink')+A(360,256,60,-90,'mo-p'))
+t('0',['Tanks: mostly air','Less mass','Floats'])+t('1',['Tanks fill with water','More mass','Same volume','More density','Dives'])+t('2',['Air pushes water out','Less mass','Same volume','Less density','Rises'])}};

L.bladder={w:640,h:250,steps:['Less gas','More gas'],caps:['With less gas in the swim bladder, the fish’s volume is smaller and its overall density is greater.','More gas inflates the swim bladder. The volume goes up and the overall density goes down, which keeps the fish from sinking.'],
svg:()=>R('fl-water',20,14,600,220,10)+`<path class="bu-fish" d="M150 124Q240 46 400 102L478 62V186L400 146Q240 202 150 124Z"/><path class="bu-fin" d="M262 78Q300 44 350 84Z"/><circle class="bu-eye" cx="196" cy="114" r="6"/>`+on('0','<ellipse class="bu-blad" cx="306" cy="116" rx="40" ry="8"/>')+on('1','<ellipse class="bu-blad" cx="306" cy="118" rx="66" ry="20"/>')+`<path class="lead" d="M306 118V196"/>`+T(306,214,'Swim bladder','b mo-ink')};
})();
