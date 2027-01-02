// Section 5, written from the textbook (pages 72 to 77) and Salman's notebook. There are no slides for it.
(()=>{
const tb=(head,rows)=>`<div class="tbl"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const fr=(l,n,d,t)=>`<div class="formula" role="img" aria-label="${t}"><span>${l}</span><span>=</span><span class="frac"><span>${n}</span><span>${d}</span></span></div>`;
Object.assign(SCI.find(s=>s.id==='s5'),{sym:'ρ',doc:'docs/Buoyant-Forces.docx',
body:[
['what','Buoyant force',`<ul><li><b>Buoyant force</b> is the upward force that keeps an object immersed in, suspended in, or floating on a fluid (gases and liquids).</li>
<li>All fluids exert a buoyant force on all matter.</li></ul>
<h3>What causes it</h3>
<ul><li>Water exerts pressure on all sides of an object. The pressures on the sides are equal, so they cancel out.</li>
<li>Pressure increases with depth, so the pressure at the bottom is greater than at the top.</li>
<li>This difference in pressure makes a net upward force, which is the buoyant force.</li></ul>
@cube@
<div class="ex"><p><b>Ex:</b> A lifebuoy is a rescue device. It floats in the water, so anyone who holds on to it floats too.</p></div>`],
['archi','Archimedes’ principle',`<p><b>Archimedes’ principle</b>: the buoyant force on an object in a fluid is an upward force equal to the <b>weight of the fluid that the object displaces</b>.</p>
<ul><li>To displace means to take the place of.</li>
<li>If you drop a stone into a glass of water, the water level rises.</li></ul>
@displace@
<div class="imp"><p><b>Important:</b> Only the weight of the displaced fluid determines the buoyant force. The weight of the object doesn’t affect it.</p></div>
<div class="ex"><p><b>Ex:</b> An object displaces 250 mL of water. That water weighs about 2.5 N, so the buoyant force is <b>2.5 N</b>.</p></div>`],
['calc','Calculating buoyant force',`<ul><li>1 mL of water = 1 gram</li><li>1 mL of water = 1 cm<sup>3</sup></li></ul>
<div class="ex"><p><b>Ex:</b> A copper block weighs 1.5 N in air. When it is submerged in water, it displaces 16 mL.</p>
<p><b>1. What is the weight of the water displaced?</b></p><p>16 mL of water = 16 g. Divide by 1,000 to change it to kg, then multiply by g = 10 m/s<sup>2</sup>.</p><p>16 / 1,000 × 10 = <b>0.16 N</b></p>
<p><b>2. What is the buoyant force on the block?</b></p><p>It equals the weight of the water displaced, so F buoyant = <b>0.16 N</b></p>
<p><b>3. Will it float or sink?</b></p><p>1.5 N is greater than 0.16 N, so it will <b>sink</b>.</p></div>`],
['float','Sink, float, or buoyed up',`<p>Compare the object’s weight with the buoyant force.</p>
${tb(['Compare','What happens'],[['Weight is greater than the buoyant force','The object sinks'],['Weight is equal to the buoyant force','The object floats or is suspended'],['Buoyant force is greater than the weight','The object is buoyed up (pushed up)']])}
@float@
<ul><li>An object is buoyed up until the part underwater displaces an amount of water that equals the object’s whole weight.</li>
<li>If the duck dives underwater, it displaces more than 9 N of water. The buoyant force becomes greater than its weight, so it is pushed back up.</li></ul>
<h3>Sink or float from class</h3>
${tb(['Sink','Float'],[['Rock','Orange'],['Screw','Candle'],['Quarter coin','Plastic foam peanut'],['','Wooden cube'],['','Ship']])}`],
['fbd','Free body diagrams',`<p>An object in a fluid has two forces: the <b>buoyant force</b> pointing up and <b>gravity</b> (its weight) pointing down.</p>
@bfbd@
<ul><li><b>Floating:</b> draw the two arrows the same length.</li>
<li><b>Sinking:</b> draw the gravity arrow longer.</li>
<li><b>Buoyed up:</b> draw the buoyant force arrow longer.</li></ul>`],
['density','Density',`<p><b>Density</b> is the amount of mass per unit volume of a substance.</p>
${fr('D','M','V','D = M / V')}
<ul><li>The SI unit is <b>kg/m<sup>3</sup></b>. A smaller unit is <b>g/cm<sup>3</sup></b>.</li>
<li>For liquids you can use kg/L and g/mL. 1 mL = 1 cm<sup>3</sup>.</li></ul>
@triD@
<div class="ex"><p><b>Ex:</b> A rock has a mass of 10 g and a volume of 2 cm<sup>3</sup>.</p><p>D = M / V = 10 / 2 = <b>5 g/cm<sup>3</sup></b></p></div>
<div class="ex"><p><b>Ex:</b> What is the density of a 20 cm<sup>3</sup> object that has a mass of 25 g?</p><p>D = 25 / 20 = <b>1.25 g/cm<sup>3</sup></b></p></div>
<div class="ex"><p><b>Ex:</b> A 546 g fish displaces 420 mL of water. Its volume is 420 cm<sup>3</sup>.</p><p>D = 546 / 420 = <b>1.3 g/cm<sup>3</sup></b></p></div>
<div class="ex"><p><b>Ex:</b> A beaker holds 50 mL of a slimy green liquid with a mass of 163 g.</p><p>D = 163 / 50 = <b>3.26 g/mL</b></p></div>`],
['dfloat','Density, floating, and sinking',`${tb(['Compare the densities','What happens','Example'],[['Object is more dense than the fluid','Sinks','Rock in water'],['Object is less dense than the fluid','Floats','Duck on water'],['Object has the same density','Suspended','Fish in water']])}
<ul><li>The rock displaces 5 L of water, so its volume is 5,000 cm<sup>3</sup>. That much rock weighs more than the same volume of water, so it sinks.</li></ul>
<h3>Floating in air</h3>
<ul><li>Air is a fluid too, but most substances are more dense than air, so few things float in it.</li>
<li>An ice cube floats on water because it is less dense than water. It doesn’t float in air because it is more dense than air.</li>
<li><b>Helium</b> has one-seventh the density of air, so it floats in air. It is used in parade balloons.</li>
<li>Earth’s continents float on the melted mantle rock below them, because they are about 15% less dense.</li></ul>`],
['change','Changing density',`<p>You can make an object float by changing its density. D = M / V, so you change the mass or the volume.</p>
${tb(['Method','What changes','Example'],[['Change the shape','A hollow shape has more volume, so less density','Ship'],['Change the mass','More mass gives more density','Submarine'],['Change the volume','More volume gives less density','Fish with a swim bladder']])}
<ul><li>Your notebook puts it as two methods, because changing the shape changes the volume: change the volume or shape, and change the mass.</li></ul>`],
['ship','Ship model',`<p>Steel is almost 8 times denser than water, but steel ships still float. The secret is the <b>shape</b>.</p>
@ship@
<ul><li>A solid block of steel is more dense than water, so it sinks.</li>
<li>Ships are built with a hollow shape. The amount of steel is the same, but the volume is larger, so the <b>overall density</b> is less than the density of water.</li>
<li>Ships are built to displace more water than they need, so they don’t sink when people and cargo are loaded.</li></ul>
<div class="ex"><p><b>Ex:</b> A ball of clay sinks. If you press it into the shape of a bowl or canoe, it displaces more water, so the buoyant force is greater and it can float.</p></div>`],
['sub','Submarine model',`<p>A <b>submarine</b> is a special kind of ship that can travel both on the surface of the water and underwater. It can float, sink, and suspend in the water.</p>
<ul><li>Submarines have <b>ballast tanks</b> that can be opened to allow sea water to flow in.</li></ul>
@sub@
<ul><li><b>To dive:</b> water is added, so the mass increases but the volume stays the same. The density increases.</li>
<li><b>To rise:</b> compressed air blows the water out of the tanks. The mass and density decrease.</li>
<li>The crew controls the amount of water taken in. This controls how dense the submarine is and how deep it dives.</li></ul>`],
['fish','Fish and the swim bladder',`<ul><li>Most bony fishes have an organ called a <b>swim bladder</b>. It is filled with gases made in the fish’s blood.</li></ul>
@bladder@
<ul><li>An inflated swim bladder increases the fish’s volume, which decreases its overall density and keeps it from sinking.</li>
<li>The fish’s nervous system controls the amount of gas.</li>
<li>Some fish, like sharks, don’t have a swim bladder. They must swim constantly to keep from sinking.</li></ul>`]],
// From the book's review page and the notebook, with every answer worked out
qs:[
['What is buoyant force?','The upward force that a fluid exerts on an object','It keeps an object immersed in, suspended in, or floating on a fluid.'],
['How do differences in fluid pressure create buoyant force?','The pressure at the bottom of the object is greater than at the top','Pressure increases with depth. The sides cancel out, so there is a net upward force.'],
['State Archimedes’ principle.','The buoyant force on an object equals the weight of the fluid it displaces',''],
['What happens to the water level if a stone is dropped into a glass of water?','It increases','The stone displaces some of the water.'],
['An object displaces 250 mL of water. What is the buoyant force?','2.5 N','250 mL = 250 g = 0.25 kg. 0.25 × 10 = 2.5 N'],
['A copper block weighs 1.5 N and displaces 16 mL of water. What is the buoyant force? Will it float or sink?','0.16 N. It will sink.','16 / 1,000 × 10 = 0.16 N, which is less than its weight of 1.5 N.'],
['An object weighs 20 N. It displaces a volume of water that weighs 15 N. What is the buoyant force? Will it float or sink?','15 N. It will sink.','The weight (20 N) is greater than the buoyant force (15 N).'],
['A rock weighs 75 N and displaces 5 L of water. Does it float or sink?','It sinks','5 L of water weighs about 50 N, so the buoyant force is less than the weight.'],
['A duck weighs 9 N and floats on the surface. What is the buoyant force on it?','9 N','A floating object’s buoyant force equals its weight.'],
['What causes an object to buoy up?','The buoyant force is greater than the object’s weight',''],
['How do you draw the free body diagram of wood floating in water?','Buoyant force up and gravity down, with arrows of the same length','The forces are equal because it floats.'],
['How is the free body diagram of aluminum in water different?','The gravity arrow is longer than the buoyant force arrow','Aluminum sinks, so its weight is greater.'],
['What is density? What is its SI unit?','The amount of mass per unit volume, in kg/m³','A smaller unit is g/cm³.'],
['What is the density of a 20 cm³ object that has a mass of 25 g?','1.25 g/cm³','D = 25 / 20 = 1.25 g/cm³'],
['A 546 g fish displaces 420 mL of water. What is its density?','1.3 g/cm³','420 mL = 420 cm³. D = 546 / 420 = 1.3 g/cm³'],
['50 mL of a liquid has a mass of 163 g. What is its density?','3.26 g/mL','D = 163 / 50 = 3.26 g/mL'],
['What is the density of an object that has a mass of 184 g and a volume of 50 cm³?','3.68 g/cm³','D = 184 / 50 = 3.68 g/cm³'],
['How does an object’s density determine whether it sinks or floats in water?','More dense than water: it sinks. Less dense: it floats.','If the density is the same, it is suspended.'],
['Iron has a density of 7.9 g/cm³. Mercury is a liquid with a density of 13.5 g/cm³. Will iron float or sink in mercury?','It will float','Iron is less dense than mercury.'],
['Name a substance that is less dense than air.','Helium','It has one-seventh the density of air, so it floats in air.'],
['Your brother says that all heavy objects sink in water. Do you agree?','No','It depends on density, not weight. A steel ship is very heavy, but its overall density is less than water, so it floats.'],
['Name three methods that can change the overall density of an object.','Change its shape, mass, or volume',''],
['Which increases overall density: making iron hollow, a submarine filling its tanks with water, filling them with air, or a fish adding gas to its swim bladder?','A submarine filling its ballast tanks with water','Its mass increases but its volume stays the same. The other three decrease the density.'],
['How does a steel ship float if steel is denser than water?','Its hollow shape increases the volume','The overall density of the ship becomes less than the density of water.'],
['How do crew members control the density of a submarine?','They control the amount of water in the ballast tanks','More water means more mass and more density.'],
['What happens when a submarine rises?','Compressed air blows the water out of the ballast tanks','The mass and the density decrease.'],
['How does a swim bladder keep a fish from sinking?','It increases the fish’s volume, which decreases its density','Sharks don’t have one, so they must swim constantly.']]});
})();
