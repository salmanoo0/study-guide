// Science: the five sections of the exam study guide. Section 1 is written from Salman's notes and the class slides.
const SCI=[
{id:'s1',n:1,t:'Electric charge and static electricity',topics:'Charge, Coulomb’s law, law of electric charges, static electricity, applications, lightning rod, methods of charging and discharging',
doc:'docs/Electric-Charge-and-Static-Electricity.docx',
body:[
['atoms','Atoms',`<p>All matter is made up of very small particles called atoms.</p>
<ul><li>Atoms are made up of even smaller particles called protons, neutrons, and electrons.</li>
<li>Protons and electrons are charged particles, while neutrons are not.</li>
<li>Protons and neutrons are in the nucleus (the center of the atom), while electrons are around the outside of the nucleus.</li></ul>
@atom@
<ul><li>Neutrons are in the nucleus of all atoms except hydrogen.</li>
<li>The symbol of a proton is p<sup>+</sup> (charge 1+), a neutron is n (charge 0), and an electron is e<sup>−</sup> (charge 1−).</li>
<li>A proton and a neutron have the same mass (1). An electron is the lightest, with a relative mass of 1/1,840 (about 1/2000).</li>
<li>Even though the masses of protons and electrons are very different, the magnitude (amount) of their charge is equal. They are just oppositely charged.</li></ul>`],
['charge','Charges exert forces',`<ul><li>Charge is a physical property.</li>
<li>An object can have a positive charge, a negative charge, or no charge at all. Charge is best understood by learning how objects interact.</li>
<li>Charged objects exert a force (a push or a pull) on other charged objects.</li>
<li>The SI unit of charge is the <b>coulomb (C)</b>.</li>
<li>One coulomb is equal to the charge on 6.241 × 10<sup>18</sup> protons or electrons.</li>
<li><b>The law of electric charges</b> states that like charges repel, or push away, and opposite charges attract.</li></ul>
@law@
<h3>The force between protons and electrons</h3>
<ul><li>Protons are positively charged, while electrons are negatively charged. Because protons and electrons have opposite charges, they are attracted to each other. Without this attraction, electrons could not be held in atoms.</li></ul>`],
['force','Electric force and electric field',`<p><b>An electric force</b> is the force between charged objects. It is the force of attraction or repulsion on a charged particle that is due to an electric field. The size of the electric force depends on two things:</p>
<ul><li>The first thing is the amount of charge on each object. The greater the charge, the greater the electric force is.</li>
<li>The other thing is the distance between the charges. The closer together they are, the greater the electric force is.</li></ul>
<p>Charged things are affected by electric force because charged things have an electric field around them.</p>
<ul><li><b>An electric field</b> is the region around a charged object in which an electric force is exerted on another charged object.</li>
<li>A charged object in the electric field of another charged object is attracted or repelled by the electric force acting on it.</li></ul>
@field@`],
['coulomb','Coulomb’s law',`<p><b>Coulomb’s law</b> is the rule for how the amount of charge and the distance between the charges affect the size of the electric force.</p>
<div class="formula" role="img" aria-label="F e equals k q 1 q 2 over r squared"><span>F<sub>e</sub></span><span>=</span><span class="frac"><span>kq<sub>1</sub>q<sub>2</sub></span><span>r<sup>2</sup></span></span></div>
<ul><li>F<sub>e</sub> is the electric force, k is the constant of proportionality, q<sub>1</sub> and q<sub>2</sub> are the two charges, and r is the distance between them.</li>
<li>F<sub>e</sub> ∝ q<sub>1</sub> × q<sub>2</sub>, so the greater the charges, the greater the electric force is.</li>
<li>F<sub>e</sub> ∝ 1/r<sup>2</sup>, so the greater the distance, the smaller the electric force is.</li></ul>
@coulomb@
<div class="ex"><b>Ex:</b> A +100 balloon and a −100 balloon have a stronger attraction than a +6 balloon and a −6 balloon. If you move the +100 and −100 balloons far apart, the attraction gets weaker.</div>`],
['charged','How objects become charged',`<ul><li>Atoms have equal numbers of protons and electrons. Because an atom’s positive and negative charges cancel each other out, the atom does not have a charge.</li>
<li>This means an atom is electrically <b>neutral</b>. For example, if an atom has 2 protons and 2 electrons, <span style="white-space:nowrap">+2 − 2 = 0.</span></li></ul>
<h3>So, how can anything made of atoms be charged?</h3>
<p>An object becomes positively charged when it loses electrons, and becomes negatively charged when it gains electrons.</p>
<div class="imp"><b>Important:</b> Protons do not move!</div>
<p>Objects can become charged by <b>friction</b>, <b>conduction</b>, and <b>induction</b>.</p>`],
['friction','Friction',`<ul><li>Charging by friction happens when electrons are wiped from one object onto another.</li>
<li>If you use a cloth to rub a plastic ruler, electrons move from the cloth to the ruler. The ruler gains electrons and becomes negatively charged, while the cloth loses electrons and becomes positively charged.</li></ul>
@friction@
<ul><li>Electrons do not always stay attached to atoms and can sometimes be removed by rubbing.</li></ul>
<div class="ex"><b>Ex:</b> The friction of rubbing a balloon on your hair causes electrons to move from your hair to the balloon. Your hair and the balloon become oppositely charged and attract each other.</div>`],
['conduction','Conduction',`<ul><li>Charging by conduction happens when electrons move from one object to another by direct contact.</li>
<li>For example, when you touch an uncharged piece of metal with a positively charged glass rod, the electrons from the metal will move to the glass rod. The metal loses electrons and becomes positively charged.</li></ul>
@conduction@
<ul><li>Conduction can also happen by a spark.</li>
<li>If a negatively charged plastic ruler touches a sphere, the sphere becomes negatively charged too.</li></ul>`],
['induction','Induction',`<ul><li>Charging by induction happens when charges in an uncharged metal object are rearranged without direct contact with a charged object.</li>
<li>For example, you hold a metal object near a positively charged object. The electrons in the metal are attracted to and move toward the positively charged object. This movement causes (or induces) an area of negative charge on the surface of the metal.</li></ul>
<div class="ex"><b>Ex:</b> A negatively charged balloon makes a small section of a metal beam have a positive charge through induction. Electrons in the metal are repelled by and move away from the balloon.</div>
<div class="ex"><b>Ex:</b> A negatively charged balloon is brought near a neutral wall. Electrons in the wall move away from the balloon. The side of the wall near the balloon becomes positively charged, and the other side becomes negatively charged. The balloon and the wall attract. The wall is only charged temporarily. <b>(Draw this one neatly)</b></div>
@induction@`],
['compare','Comparing the three methods',`<div class="two"><div><h3>Conduction and induction</h3><ul><li>In conduction, electrons are physically transferred from one object to another.</li><li>In induction, no electrons are transferred from the charged object. The charges in the neutral object only realign a little. There is attraction, but the net charge does not change.</li></ul></div>
<div><h3>Friction and conduction</h3><ul><li>Conduction is like discharging extra charges from one object to another by contact.</li><li>Friction is rubbing electrons from one object to another because of heat energy. Both objects end up with opposite charges, so they attract each other.</li></ul></div></div>
<h3>Conservation of charge</h3>
<ul><li>Charges are never created or destroyed.</li><li>The number of protons and electrons stays the same. Electrons just move from one atom or object to another. That’s why we say charge is conserved.</li></ul>`],
['electroscope','Detecting charge',`<ul><li>You can use a device called an electroscope to see if something is charged.</li>
<li><b>An electroscope</b> is a glass flask that has a metal rod in its rubber stopper. Two metal leaves are attached to the bottom of the rod. When the electroscope is not charged, the leaves hang straight down. When the electroscope is charged, the leaves repel each other or spread apart.</li></ul>
@electroscope@
<ul><li>If a negatively charged ruler touches the rod of the electroscope, electrons move from the ruler to the electroscope. The leaves become negatively charged and repel each other.</li>
<li>If something that is positively charged touches the neutral rod, electrons move off the electroscope. Then, the leaves become positively charged and repel each other.</li>
<li>An electroscope can show that an object is charged, but it can’t show whether the charge is positive or negative.</li>
<li>The more the leaves repel each other, the greater the charge is.</li>
<li>An electroscope can’t tell you the exact magnitude (amount) of the charge.</li>
<li>The parts of an electroscope are the metal knob, rubber stopper, metal rod, glass container, and metal leaves. <b>(Learn to draw it)</b></li></ul>`],
['materials','Conductors and insulators',`@materials@
<p><b>An electric conductor</b> is a material in which charges can move easily.</p>
<ul><li>Most metals are good conductors because some of their electrons are free to move.</li><li>Conductors are used to make wires.</li>
<li>Copper, aluminum, and mercury are good conductors. Gold and silver are too.</li>
<li>Electrons flow easily through conductors when there is a potential difference (a difference in voltage).</li>
<li>Conductors usually have 1-3 valence electrons.</li><li>Conductors are also good conductors of heat.</li></ul>
<p><b>An electrical insulator</b> is a material in which charges cannot move easily.</p>
<ul><li>Insulators do not conduct charges very well because their electrons can’t move freely.</li><li>The electrons are tightly held in the atoms of the insulator.</li>
<li>The insulating material in a lamp stops charges from leaving the wire and protects you from being shocked.</li>
<li>Insulators have 5-8 valence electrons in their outermost shell.</li><li>Insulators are also poor conductors of heat.</li>
<li><b>Plastic, rubber, glass, wood, and air are good insulators.</b></li></ul>`],
['static','Static electricity',`<p><b>Static electricity</b> is electric charge at rest on an object.</p>
<ul><li>When something is static, it is not moving. The charge stays on the object, so the object keeps its charge.</li>
<li>Static electricity builds up on the surface of an insulator. The charge can’t easily flow away from the insulator, which is why it is called static.</li>
<li>Static charge can build up when two insulating materials are rubbed together, like a plastic comb moving through hair.</li>
<li>Sometimes charges build up and then move suddenly to another object, causing a spark.</li></ul>
<div class="ex"><b>Dryer example:</b> The clothes rub against each other in the dryer and they get charged by friction. Some clothes lose electrons while others gain them. When the dryer stops, the charges stop moving. Clothing is an insulator, so the charge can’t flow away and stays on each piece. The opposite charges attract and the clothes stick together. That’s static cling.</div>`],
['discharge','Electric discharge',`<p><b>Electric discharge</b> is the loss of static electricity as charges move off an object. Charges that build up as static electricity on an object eventually leave the object.</p>
<div class="two"><div><h3>Slow discharge</h3><p>Clothes stuck together by static electricity will eventually separate on their own. Over time, their electric charges move to water molecules in the air.</p></div>
<div><h3>Fast discharge</h3><p>It may happen with a flash of light, a shock, or a crackling noise. When you wear rubber-soled shoes and walk on carpet, negative charges build up on your body. When you reach out for a metal doorknob, the negative charges on your body can jump to the doorknob, and you feel a small shock.</p></div></div>`],
['lightning','Lightning',`<p>Lightning is an electric discharge. It is a giant spark of static electricity.</p>
<h3>How lightning forms</h3>
<ol><li>During a thunderstorm, water droplets, ice, and air move inside the storm cloud. This results in the build up of negative charges, often at the bottom of the cloud. Positive charges often build up at the top.</li>
<li>The negative charge at the bottom of the cloud may induce a positive charge on the ground. The large charge difference causes a rapid electric discharge called lightning.</li>
<li>Different parts of clouds have different charges. In fact, most lightning happens within and between clouds.</li></ol>
@lightning@
<h3>Lightning dangers</h3>
<ul><li>Lightning usually strikes the highest point in a charged area because that point provides the shortest path for the charges to reach the ground. Anything that sticks up or out in an area can provide a path for lightning (like trees and people in open areas).</li>
<li>Because of this, it’s dangerous to be at the beach or on a golf course during a lightning storm. Even standing under a tree during a storm is dangerous. The charges from lightning striking a tree can jump to your body.</li></ul>`],
['rods','Lightning rods',`<ul><li><b>A lightning rod</b> is a pointed rod connected to the ground by a wire. Lightning rods are often mounted so that they are the tallest point on a building.</li>
<li>The wire is a thick copper conductor that goes deep into the earth.</li></ul>
@rod@
<ul><li>Objects, like the lightning rod, that are connected to Earth by a conductor such as a wire are <b>grounded</b>. Any object that is grounded provides a path for electric charges to move to Earth.</li>
<li>Because Earth is so large, it can give up or absorb charges without being damaged. When lightning strikes a lightning rod, the electric charges are carried safely to Earth through the rod’s wire. By directing the charge to Earth, the rods prevent lightning from damaging buildings.</li></ul>`],
['paint','Car spray painting',`<ul><li>The car body is positively charged, and the paint from the spray gun is negatively charged.</li>
<li>Opposite charges attract, so the paint is attracted to the car. This uses the law of electric charges.</li></ul>
@car@
<ul><li>The advantages are a smooth finish of paint and less paint required.</li></ul>`]],
// The questions Mrs Sushma asks in the slides, answered from the notes.
qs:[
['Fill in the blank: an atom is electrically ______. Why?','Neutral','It has equal numbers of protons and electrons, so the positive and negative charges cancel each other out.'],
['Where is the electric force stronger: between +6 and −6 balloons, or between +100 and −100 balloons?','+100 and −100','The greater the charge, the greater the electric force is.'],
['Two +100 C balloons are close together, and another two are far apart. Which pair repels with more force?','The pair that is close together','The closer together the charges are, the greater the electric force is.'],
['What happens if you touch an uncharged piece of metal with a positively charged glass rod?','The metal becomes positively charged','Electrons from the metal move to the glass rod, so the metal loses electrons.'],
['Describe what happens when a positively charged ruler touches a neutral sphere.','The sphere becomes positively charged','Electrons move from the sphere to the ruler. This is charging by conduction.'],
['Make a list of good conductors and insulators.','Conductors: copper, aluminum, mercury, gold, silver','Insulators: plastic, rubber, glass, wood, air.'],
['Is lightning a slow or fast discharge?','Fast discharge','A large charge difference causes a rapid electric discharge.'],
['What is the process of discharging in lightning through clouds?','Charges build up, then discharge rapidly','Negative charges often build up at the bottom of the cloud and positive charges at the top. The bottom of the cloud may induce a positive charge on the ground. The large charge difference causes lightning. It also happens within and between clouds.'],
['Explain how car spray painting uses static electricity.','The paint is attracted to the car','The car body is positively charged and the paint is negatively charged. Opposite charges attract.'],
['What is the advantage of spray painting compared with the conventional painting method?','A smooth finish and less paint required',''],
['Which law is used in car spray painting?','The law of electric charges','Like charges repel and opposite charges attract.']]},
{id:'s2',n:2,t:'Electric current, electric energy and Ohm’s law',topics:'Electric energy sources, voltages, current, factors affecting resistance, Ohm’s law graphing and calculations, circuit diagram'},
{id:'s3',n:3,t:'Momentum',topics:'Factors affecting momentum, collisions, elastic and inelastic collisions, Newton’s third law, real world examples and applications, graphs'},
{id:'s4',n:4,t:'Fluids and pressure with FBD',topics:'Fluids and properties, pressure, units, atmospheric and water pressure, applications'},
{id:'s5',n:5,t:'Buoyant forces',topics:'Buoyant forces, FBD, density, factors to change density, submarine and ship model'}];
const sciReady=SCI.filter(s=>s.body);
const sciQs=sciReady.flatMap(s=>s.qs.map((q,n)=>({l:{id:s.id,n:'Section '+s.n,t:s.t},q,n,key:s.id+'-'+n})));

function sciHome(){
const n=Math.round(sciReady.length*100/SCI.length);
app.innerHTML=`<div class="sci"><section class="hero"><div class="hero-copy"><div class="eyebrow"><b>${i('calendar',15)} Semester 1</b><span></span> Physics</div>
<h1>Science <span>study guide</span></h1>
<div class="stats"><span>${i('book')} ${SCI.length} sections</span><span>${i('pen')} ${sciQs.length} questions</span></div>
<div class="group"><a class="btn primary" href="#s1">Study section 1 ${i('arrow',18)}</a><a class="btn glass" href="#s1/qs">${i('pen',18)}Practice</a></div></div><img src="storm.svg" alt="" class="art"></section>
<div class="dashboard"><section class="library"><div class="library-head"><h2>Sections</h2></div>
<section class="panel chapter">${SCI.map(s=>{const e=`<span class="emblem s${s.n}e">${s.body?'±':i('lock')}</span>`,name=`<h4><span>${s.n}</span> ${s.t}</h4><span class="topics">${s.topics}</span>`;
return s.body?`<div class="lesson"><a href="#${s.id}">${e}<div>${name}</div></a>${i('next',17)}</div>`:`<div class="lesson locked">${e}<div>${name}</div><small>Coming soon</small></div>`}).join('')}</section></section>
<aside>${progress(sciQs,'science-review')}<section class="panel coverage"><h3>Exam guide coverage <b>${n}%</b></h3><div class="track"><div style="width:${n}%"></div></div><p>${sciReady.length} of ${SCI.length} sections ready</p><small>Next up: section 2, electric current and Ohm’s law</small></section></aside></div></div>`;
}
function sciHead(title,sub,extra=''){
return `<div class="page-head"><a href="#science" class="back">${i('back',17)}All sections</a><div class="eyebrow">${sub}</div><div class="headline"><h1>${title}</h1>${extra}</div></div>`}
function sciSection(s,tab){
const isQ=tab==='qs';
app.innerHTML=`<div class="reader sci">${sciHead(s.t,'Science &nbsp; / &nbsp; Section '+s.n)}
<nav class="tabs" aria-label="Section parts"><a class="${isQ?'':'active'}" href="#${s.id}">${i('book',17)}Notes and models</a><a class="${isQ?'active':''}" href="#${s.id}/qs">${i('pen',17)}Practice</a><a class="docbtn" href="${s.doc}" download>${i('download',17)}Word notes</a></nav>
${isQ?practice(sciQs.filter(q=>q.l.id===s.id)):`<div class="jump" role="navigation" aria-label="Topics in this section">${s.body.map(([k,t])=>`<button data-topic="${k}">${t}</button>`).join('')}</div>
${s.body.map(([k,t,h])=>`<section class="panel topic" id="t-${k}"><h2>${t}</h2>${h.replace(/@(\w+)@/g,(_,m)=>Model.html(m))}</section>`).join('')}
<div class="line"><a class="btn primary" href="#${s.id}/qs">Practice ${s.qs.length} questions ${i('arrow',17)}</a><a class="btn" href="${s.doc}" download>${i('download',17)}Download the Word notes</a></div>`}
<div class="line pager"><span></span><a href="#science">All sections${i('next',16)}</a></div></div>`;
isQ?score():Model.start(app);
}
let sciMissed=[];
function sciReview(){
if(lastHash!=='science-review')sciMissed=sciQs.filter(q=>state(q)==='m');
app.innerHTML=`<div class="reader sci">${sciHead('Review missed questions','Science')}${practice(sciMissed,true)}</div>`;score()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b)el('t-'+b.dataset.topic).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
