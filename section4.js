// Section 4, written from the teacher's slides, the textbook (pages 66 to 71) and Salman's notebook.
(()=>{
const tb=(head,rows)=>`<div class="tbl"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const fr=(l,n,d,t)=>`<div class="formula" role="img" aria-label="${t}"><span>${l}</span><span>=</span><span class="frac"><span>${n}</span><span>${d}</span></span></div>`;
const fm=t=>`<div class="formula" role="img" aria-label="${t}"><span>${t}</span></div>`;
Object.assign(SCI.find(s=>s.id==='s4'),{sym:'Pa',doc:'docs/Fluids-and-Pressure.docx',
body:[
['fbd','Forces and free body diagrams',`<ul><li>A <b>force</b> is a push or a pull. It can make a resting object move, make a moving object stop, or accelerate an object by changing its speed or direction.</li>
<li>The unit of force is the <b>newton (N)</b>.</li>
<li>Newton’s second law: <b>F = m × a</b>. So 1 N = 1 kg·m/s<sup>2</sup>.</li>
<li><b>Free body diagrams (FBD)</b> show the relative magnitude and direction of all the forces acting on an object in a given situation. They are a special example of vector diagrams.</li></ul>
@fbd@
<ul><li>Draw the object as a box, then draw an arrow for each force.</li>
<li>The length of the arrow shows the <b>magnitude</b> (size) of the force. The arrowhead shows the <b>direction</b>.</li>
<li>Up and right are positive (+). Down and left are negative (−).</li>
<li>If the forces cancel out, <b>Fnet = 0</b> and the forces are balanced.</li></ul>
${tb(['Force','What it is'],[['F gravity (Fg)','Gravity pulling down'],['F normal (FN)','A surface pushing up, like a chair or the ground'],['F applied (Fapp)','A push or a pull on the object'],['F air','Air pushing against the motion']])}`],
['fluids','Fluids and their properties',`<ul><li>A <b>fluid</b> is any material that can flow and that takes the shape of its container. Fluids include <b>liquids and gases</b>.</li>
<li>Fluids can flow because their particles move easily past each other.</li>
<li>All fluids have properties like mass and density.</li>
<li>All fluids exert pressure, and they exert it <b>equally in all directions</b>.</li></ul>
<div class="ex"><p><b>Ex:</b> Air, water, oil, honey, and gases.</p></div>`],
['exert','How fluids exert pressure',`<p>All fluids exert pressure because their particles <b>collide</b> with each other and with the walls of the container.</p>
@tire@
<div class="ex"><p><b>Ex:</b> When you blow a soap bubble, you blow in one direction, but the bubble becomes a sphere. This is because the air inside it exerts pressure evenly in all directions.</p></div>`],
['pressure','Pressure and its units',`<p><b>Pressure</b> is the amount of force exerted on a given area.</p>
${fr('P','F','A','P = F / A')}
<ul><li>P is the pressure in pascals, F is the force in newtons, and A is the area in m<sup>2</sup>.</li>
<li>The SI unit is the <b>pascal (Pa)</b>. 1 Pa = 1 N/m<sup>2</sup>.</li>
<li>1 kPa = 1,000 Pa. Another unit is psi, which is pounds per square inch.</li></ul>
<h3>Factors that affect pressure</h3>
<ul><li><b>Force:</b> direct relation. More force means more pressure.</li>
<li><b>Area:</b> inverse relation. More area means less pressure.</li></ul>`],
['calc','Calculating pressure',`@triF@
<div class="ex"><p><b>Ex:</b> What is the pressure of a book with an area of 0.2 m<sup>2</sup> and a weight of 10 N?</p><p>P = F / A = 10 / 0.2 = <b>50 Pa</b></p></div>
<div class="ex"><p><b>Ex:</b> Find the pressure of a 3,000 N crate that has an area of 2 m<sup>2</sup>.</p><p>P = F / A = 3,000 / 2 = <b>1,500 Pa</b></p></div>
<div class="ex"><p><b>Ex:</b> Find the weight of a rock that has an area of 10 m<sup>2</sup> and exerts a pressure of 250 Pa.</p><p>F = P × A = 250 × 10 = <b>2,500 N</b></p></div>
<div class="ex"><p><b>Ex:</b> A gymnast weighs 500 N. She balances on one foot, exerting a pressure of 31,250 Pa. What is the area of that foot?</p><p>A = F / P = 500 / 31,250 = <b>0.016 m<sup>2</sup></b></p></div>
<div class="imp"><p><b>Hint:</b> Weight is a force. If the question gives you a weight in newtons, that is F.</p></div>`],
['using','Pressure in real life',`<p>You can get a greater pressure in two ways: use more force, or use a smaller area.</p>
@area@
<ul><li><b>Standing:</b> on two feet, your weight is spread over both feet. On one foot, all of your weight is on that foot, so the pressure is greater.</li>
<li><b>Snow shoe:</b> it has a large area, so the pressure is small and you don’t sink in the snow. A stiletto would sink.</li>
<li><b>Sharp knife:</b> it cuts a watermelon better than a ruler, because it has a very small area.</li>
<li><b>Nail, drill, and the pointed tool of the Al Jasra artisan:</b> the tip has a tiny area, so even a small force makes a great pressure.</li></ul>`],
['syringe','Connected syringes activity',`<p>Two connected syringes, one small and one big, are pushed at the same time.</p>
@syringe@
<ul><li>The bigger syringe was harder to push, because it has a greater area, so it needs more force.</li>
<li>With the same pressure, an object with less area is easier to push than an object with more area. This follows F = P × A.</li></ul>`],
['atmos','Atmospheric pressure',`<ul><li>The <b>atmosphere</b> is the layer of nitrogen, oxygen, and other gases that surrounds Earth. Gravity holds it in place.</li>
<li>It is 78% nitrogen (N<sub>2</sub>), 21% oxygen (O<sub>2</sub>), and 0.9% argon.</li>
<li><b>Atmospheric pressure</b> is the pressure caused by the weight of the atmosphere. It is exerted on everything on Earth, including you.</li>
<li>Air has mass, density, and weight, so it can apply a force on objects.</li></ul>
<div class="imp"><p><b>Remember:</b> At sea level, atmospheric pressure is <b>101,300 Pa</b>, which is 1 atm or about 101 kPa.</p></div>
<ul><li>This means 101,300 N acts on every 1 m<sup>2</sup>, or about 10 N on every 1 cm<sup>2</sup>.</li></ul>`],
['crush','Why we aren’t crushed',`<p>There is also pressure <b>inside</b> our bodies. The blood vessels, capillaries, and the air in our lungs are filled with fluids that push out and balance the pressure from outside.</p>
@squash@
<h3>Pressure changes and your body</h3>
<ul><li>If you go higher or lower in the atmosphere, the fluids in your body have to adjust to keep the pressure equal.</li>
<li>Your ears “pop” in a plane taking off, or in a car going down a steep mountain, because of pressure changes in pockets of air behind your eardrums.</li></ul>
<h3>Pressures from class</h3>
${tb(['Where','Pressure (Pa)'],[['Ears','0'],['Eyes','1,333 to 2,000'],['Heart','17,000'],['Lungs','−98 to 300'],['Blood vessels','10,000'],['Car tire','210,000 to 240,000'],['Bicycle tire','103,400 to 827,400'],['Airplane tire','1,034,000 to 2,068,000']])}`],
['height','Atmospheric pressure and height',`<p>The further down through the atmosphere you go, the greater the pressure is. There is more air above you, and gravity pulls it down.</p>
@heights@
<ul><li>The atmosphere stretches about 150 km above Earth, but about 80% of its gases are within 10 km of the surface.</li>
<li>At the top, the pressure is almost 0 Pa, because the gas particles are far apart and rarely collide.</li>
<li>Near the ground the air has a high density. Higher up it has a low density.</li>
<li>Airplane cabins must be pressurized for passenger safety.</li></ul>`],
['altgraph','Altitude and pressure graph',`<p>Altitude goes on the x axis and pressure goes on the y axis. Then draw a best fit curve.</p>
${tb(['Altitude (km)','Pressure (kPa)'],[['0','100'],['5','50'],['10','25'],['15','15'],['20','10'],['25','5'],['30','2'],['35','1']])}
@altgraph@
<ul><li>As the altitude increases, the pressure decreases.</li><li>The graph is a curve, not a straight line. The pressure drops quickly at first, then more slowly.</li></ul>`],
['water','Water pressure and depth',`<ul><li><b>Water pressure</b> is the force created by the weight of water. Water is a fluid, so it exerts pressure like the atmosphere does.</li>
<li>The deeper a diver goes, the greater the pressure is, because there is more water above the diver pushing down.</li></ul>
@depths@
${fm('Total = Atmospheric + Water')}
<ul><li>The atmosphere presses down on the water too, so the total pressure on a diver is the atmospheric pressure plus the water pressure.</li>
<li>At 10 m deep, the pressure is 201 kPa, which is almost twice the pressure at the surface.</li></ul>`],
['hpg','Water pressure formula',`${fm('P = h × ρ × g')}
<ul><li><b>h</b> is the height of the water above in meters (m).</li><li><b>ρ</b> (rho) is the density in kg/m<sup>3</sup>.</li><li><b>g</b> is the gravitational acceleration in m/s<sup>2</sup>.</li></ul>
<div class="ex"><p><b>Ex:</b> Find the water pressure 10 m deep. The density of water is 1,000 kg/m<sup>3</sup>. Use g = 10 m/s<sup>2</sup>.</p><p>P = h × ρ × g = 10 × 1,000 × 10 = <b>100,000 Pa</b></p><p>Total pressure = 101,300 + 100,000 = 201,300 Pa, which is about 201 kPa</p></div>`],
['amount','What water pressure depends on',`<ul><li>Water pressure does <b>not</b> depend on the total amount of water. It depends on how much water is above you (the water column).</li></ul>
@pond@
<h3>Density makes a difference</h3>
<ul><li><b>Density</b> is the amount of matter in a given volume.</li>
<li>Water is about 1,000 times denser than air. The density of air is 1.2 kg/m<sup>3</sup>.</li>
<li>The same volume of water has more mass and weighs more than air, so water exerts more pressure than air.</li></ul>
<div class="ex"><p><b>Ex:</b> If you climb a 10 m tree, you don’t notice the pressure change. If you dive 10 m underwater, the pressure on you almost doubles.</p></div>`],
['tank','Water tanks and dams',`@tank@
<ul><li>As we go deeper in the tank, the weight of the water above increases, so the water jets out a greater distance.</li></ul>
@dam@
<ul><li>The wall of a dam is thicker at the bottom, because there is more water pressure at the deeper end. The thicker wall avoids cracks.</li></ul>`],
['flow','How fluids flow',`<p>Fluids flow from areas of <b>high pressure</b> to areas of <b>low pressure</b>.</p>
<h3>Drinking through a straw</h3>
@straw@
<h3>Breathing</h3>
@breath@
<ul><li>When you inhale, the air brings in oxygen. When you exhale, the air carries carbon dioxide out of the lungs.</li></ul>
<h3>More examples</h3>
<ul><li><b>Opening a Pepsi can:</b> the pressure inside is higher than outside, so the gas rushes out.</li>
<li><b>Toothpaste:</b> squeezing the tube makes the pressure inside higher, so the toothpaste flows out.</li>
<li><b>Tornadoes:</b> the air pressure inside is very low, so air rushes in from outside, like a giant vacuum cleaner. Objects get pushed into it, and the strong winds can damage trees and buildings that aren’t even in its path.</li></ul>`]],
// From the slides, the book's review page and the notebook, with every answer worked out
qs:[
['What is a free body diagram?','A diagram that shows the relative magnitude and direction of all the forces acting on an object',''],
['What forces act on a race car at rest?','Gravity pulling down and the normal force pushing up','They are equal, so Fnet = 0.'],
['A box is pulled up by two forces of 200 N. Gravity pulls it down with 400 N. What is the net force?','0 N','200 + 200 − 400 = 0, so the forces are balanced.'],
['A car accelerates to the right. What forces do you draw?','Normal force up, gravity down, the force of the ground on the car to the right, and air to the left','The arrow to the right is longer, because the car is accelerating that way.'],
['What is a fluid? Give 3 examples.','Any material that can flow and takes the shape of its container','Air, water, oil, honey, and gases.'],
['Which is true: fluids rarely take the shape of their container, fluids include liquids and gases, or fluids flow from low to high pressure?','Fluids include liquids and gases','Fluids take the shape of their container, and they flow from high to low pressure.'],
['How do fluids exert pressure on a container?','Their particles collide with each other and with the walls of the container',''],
['Why does a soap bubble become round when you blow in only one direction?','Fluids exert pressure evenly in all directions',''],
['What is the SI unit of pressure? What is it equal to?','The pascal (Pa)','1 Pa = 1 N/m².'],
['What happens to the pressure if the force increases? If the area increases?','More force: more pressure. More area: less pressure.','Force is a direct relation and area is an inverse relation.'],
['Find the pressure of a 3,000 N crate that has an area of 2 m².','1,500 Pa','P = F / A = 3,000 / 2 = 1,500 Pa'],
['Find the weight of a rock that has an area of 10 m² and exerts a pressure of 250 Pa.','2,500 N','F = P × A = 250 × 10 = 2,500 N'],
['A 500 N gymnast balances on one foot with a pressure of 31,250 Pa. What is the area of that foot?','0.016 m²','A = F / P = 500 / 31,250 = 0.016 m²'],
['The water in a glass weighs 2.4 N. The bottom of the glass has an area of 0.012 m². What is the pressure on the bottom?','200 Pa','P = F / A = 2.4 / 0.012 = 200 Pa'],
['To cut a watermelon, which is better: a ruler or a sharp knife? Why?','A sharp knife','Its area is very small, so the pressure is greater with the same force.'],
['Which is better for walking on snow: a snow shoe or a stiletto? Why?','A snow shoe','It has a large area, so the pressure is small and you don’t sink.'],
['Why is the tool of the Al Jasra artisan pointed?','The tip has a tiny area, so a small force makes a great pressure',''],
['Two connected syringes are pushed at the same time. Which is harder to push?','The bigger one','It has a greater area. F = P × A, so it needs more force.'],
['What is atmospheric pressure? How much is it at sea level?','The pressure caused by the weight of the atmosphere. It is 101,300 Pa.','This is 1 atm, or about 101 kPa.'],
['Name two gases in the atmosphere.','Nitrogen and oxygen','78% nitrogen and 21% oxygen.'],
['Why are you not crushed by atmospheric pressure?','The fluids inside your body push out and balance it',''],
['Why does atmospheric pressure decrease as you go higher?','There is less air above you','There is less weight pushing down, and the gas particles are further apart.'],
['You are above Earth’s atmosphere. How much is the pressure on you?','Almost 0 Pa','There is almost no air above you.'],
['Why do airplanes need to be pressurized?','The atmospheric pressure is very low at that height','It is only about 20 kPa at 12,000 m, so it isn’t safe for passengers.'],
['Look at the altitude graph data. What is the pressure at 10 km?','25 kPa','The pressure is 100 kPa at 0 km, 50 kPa at 5 km, and 25 kPa at 10 km.'],
['Why does water pressure increase with depth?','There is more water above, so more weight pushes down',''],
['You swim 3 m deep in a pond, then 3 m deep in the ocean. Where is the pressure greater?','It is the same','Water pressure depends on the depth, not on the total amount of water.'],
['Find the water pressure 5 m deep. Use ρ = 1,000 kg/m³ and g = 10 m/s².','50,000 Pa','P = h × ρ × g = 5 × 1,000 × 10 = 50,000 Pa'],
['Why does water exert more pressure than air?','Water is denser than air','The same volume of water has more mass and weighs more.'],
['Equal volumes of mercury (13.5 g/mL) and water (1.0 g/mL) are in identical containers. Which exerts more pressure on the bottom?','The mercury','It is 13.5 times denser, so it weighs more on the same area.'],
['Why is the wall of a dam thicker at the bottom?','The water pressure is greater at the bottom','The thicker wall avoids cracks.'],
['How do you drink through a straw?','You lower the pressure inside the straw, and the atmospheric pressure pushes the drink up','Fluids flow from high to low pressure.'],
['Explain what happens when you inhale.','The space in your chest increases, the pressure in your lungs drops, and air flows in','The air flows from high pressure outside to low pressure inside.'],
['Give three examples of fluids flowing from high to low pressure.','Drinking through a straw, breathing, and opening a soda can','Squeezing toothpaste and tornadoes are examples too.']]});
})();
