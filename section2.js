// Section 2, written from the textbook (pages 12 to 29) and Salman's notebook.
(()=>{
const tb=(head,rows)=>`<div class="tbl"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const fr=(l,n,d,t)=>`<div class="formula" role="img" aria-label="${t}"><span>${l}</span><span>=</span><span class="frac"><span>${n}</span><span>${d}</span></span></div>`;
const fm=t=>`<div class="formula" role="img" aria-label="${t}"><span>${t}</span></div>`;
Object.assign(SCI.find(s=>s.id==='s2'),{sym:'Ω',doc:'docs/Electric-Current-and-Electrical-Energy.docx',
body:[
['units','Symbols and units',tb(['Quantity','Symbol','Unit'],[['Electric current','I','Amperes (A)'],['Voltage','V','Volts (V)'],['Resistance','R','Ohms (Ω)'],['Electric power','P','Watts (W)'],['Electric charge','Q','Coulombs (C)'],['Electrical energy','E','Kilowatt-hours (kWh)']])],
['current','Electric current',`<p>Electrical energy is the energy of electric charges. Most things that use it need charges to flow through wires.</p>
<ul><li><b>Electric current</b> is the rate at which charges pass a point. It tells you how fast charge is flowing through a circuit.</li>
<li>The higher the current is, the more charges pass the point every second.</li>
<li>The unit is the <b>ampere (A)</b>, or amp for short. The symbol is <b>I</b>.</li></ul>
@current@
${fr('I','Q','t','I = Q / t')}
<ul><li>I is the current in amperes, Q is the amount of charge in coulombs, and t is the time in seconds.</li></ul>
@triQ@
<div class="ex"><p><b>Ex:</b> 0.5 C of charge passes a point in 2 seconds.</p><p>I = Q / t = 0.5 / 2 = <b>0.25 A</b></p></div>
<div class="ex"><p><b>Ex:</b> 30.5 C of charge passes in 1 hour. Change the time to seconds first: 1 hour = 3600 seconds.</p><p>I = 30.5 / 3600 = <b>0.00847 A</b>, or 8.47 × 10<sup>−3</sup> A</p></div>
<h3>Why a light turns on right away</h3>
<ul><li>When you flip a switch, an electric field is set up in the wire at the speed of light.</li>
<li>The field makes all the free electrons in the wire start moving at the same time, so the bulb lights right away.</li>
<li>Each electron is actually slow. One electron can take more than an hour to move 1 m.</li></ul>`],
['acdc','AC and DC',`<ul><li>In <b>direct current (DC)</b>, the charges always flow in the same direction. Batteries give DC.</li>
<li>In <b>alternating current (AC)</b>, the charges keep switching direction. The outlets in your home give AC.</li></ul>
@acdc@
<ul><li>In the United States, AC changes direction 120 times each second, which is 60 cycles each second.</li>
<li>Both kinds can give you electrical energy.</li></ul>`],
['voltage','Voltage',`<ul><li><b>Voltage</b> is the potential difference between two points in a circuit.</li>
<li>The unit is the <b>volt (V)</b>. The symbol is also <b>V</b>.</li>
<li>Think of a bike on a hill. The difference in height makes the bike roll down. Voltage is the “hill” that makes charges move.</li>
<li>Voltage also tells you how much work it takes to move a charge between two points. The higher the voltage is, the more energy each charge releases.</li>
<li>Charges flow in a wire as long as there is a voltage between two points on it.</li>
<li><b>The greater the voltage, the greater the current.</b></li></ul>
<h3>Examples of voltages</h3>
${tb(['Object','Voltage'],[['Small battery','1.5 V'],['Portable radio','3 V'],['Car battery','12 V, because starting a car needs a large current'],['Outlet in the United States','120 V'],['Electric eel','more than 600 V']])}`],
['resistance','Resistance',`<ul><li><b>Resistance</b> is the opposition to the flow of electric charge. It is how much a material tries to stop electricity passing through it.</li>
<li>The unit is the <b>ohm (Ω)</b>. The symbol is <b>R</b>.</li>
<li>You can think of it as “electrical friction”. All wires and components resist current.</li>
<li><b>If the voltage stays the same, the current goes down as the resistance goes up.</b></li></ul>
${tb(['Resistance','Current (class results)'],[['100 Ω','4.4 A'],['200 Ω','2.2 A'],['300 Ω','1.5 A'],['400 Ω','1.2 A'],['500 Ω','0.9 A'],['600 Ω','0.8 A'],['1000 Ω','0.5 A']])}
<h3>Factors affecting resistance</h3>
@resist@
<ul><li><b>Material:</b> good conductors like copper have low resistance, so they are used for wires. Iron has higher resistance. Insulators have so much resistance that charges can’t flow in them.</li>
<li><b>Thickness:</b> a thick wire has less resistance than a thin wire. It is like a wide pipe full of gravel, which has more spaces for water to get through.</li>
<li><b>Length:</b> a short wire has less resistance than a long wire. In a short pipe, the water has less gravel to get around.</li>
<li><b>Temperature:</b> the resistance of metals usually goes up as they get hotter. The atoms vibrate faster and get in the way of the charges.</li></ul>
<h3>High resistance can be useful</h3>
<ul><li>The filament in a light bulb has high resistance, so it heats up and gives off light.</li>
<li>Examples from class are hot plates, electric radiators, and electric irons.</li></ul>
<h3>Superconductors</h3>
<ul><li>Some materials drop to 0 Ω when they are cooled to a very low temperature. They are called <b>superconductors</b>.</li>
<li>They waste very little energy, but cooling them takes a lot of energy.</li><li>They also repel magnets, so a magnet can float above one.</li></ul>`],
['sources','Electrical energy sources',`<p><b>Law of conservation of energy:</b> energy can’t be created or destroyed, but it can change from one form to another.</p>
${tb(['Source','Changes this energy into electrical energy'],[['Generator','Mechanical energy'],['Cell','Chemical or radiant energy'],['Thermocouple','Thermal energy'],['Photocell','Light energy']])}`],
['cells','Cells',`<ul><li><b>A cell</b> is a device that makes an electric current by changing chemical or radiant energy into electrical energy.</li><li>A battery is made of one or more cells.</li></ul>
<h3>Parts of a cell</h3>
<ul><li><b>Electrolyte:</b> a mixture of chemicals that lets charges flow.</li>
<li><b>Electrodes:</b> a pair of conductors where charges enter or leave the cell.</li></ul>
@cell@
<ul><li>Chemical changes between the electrolyte and the electrodes change chemical energy into electrical energy.</li></ul>
<h3>Kinds of cells</h3>
<ul><li><b>Wet cells</b> have a liquid electrolyte. A car battery is made of several wet cells that use sulfuric acid.</li>
<li><b>Dry cells</b> have a solid or paste electrolyte. They are used in flashlights and small radios.</li></ul>
<div class="ex"><b>Ex:</b> You can make a wet cell by pushing a zinc strip and a copper strip into a lemon. The juice is the electrolyte, and it can run a small clock.</div>`],
['thermocouples','Thermocouples',`<ul><li><b>A thermocouple</b> changes thermal energy into electrical energy.</li>
<li>It is a loop made from wires of two different metals. One part of the loop is heated and another part is cooled.</li></ul>
@thermo@
<ul><li>The greater the temperature difference, the greater the current is.</li>
<li>Thermocouples don’t make much energy, but they are good for checking the temperature of car engines, furnaces, and ovens.</li></ul>`],
['photocells','Photocells',`<ul><li><b>A photocell</b> changes light energy into electrical energy.</li><li>Most photocells contain silicon atoms. Light gives their electrons enough energy to move between atoms, and then through a wire.</li></ul>
@photo@
<ul><li>A solar panel is made of several photocells. They are used on calculators, buildings, cars, and satellites.</li></ul>`],
['ohm','Ohm’s law',`<ul><li>Georg Ohm found that voltage divided by current stays the same for each material. This number is the resistance.</li></ul>
${fm('V = I × R')}
@triV@
<div class="ex"><p><b>Ex:</b> What is the voltage if the current is 2 A and the resistance is 12 Ω?</p><p>V = I × R = 2 × 12 = <b>24 V</b></p></div>
<h3>Our circuit lab</h3>
${tb(['Electric cells','Current','Brightness'],[['1 cell (9 V)','0.9 A','Dull'],['2 cells (18 V)','1.8 A','Average'],['3 cells (27 V)','2.7 A','Brightest']])}
<ul><li>When we added cells, the voltage went up, so the current went up too.</li>
<li>V / I is the same each time: 9 / 0.9 = 18 / 1.8 = 27 / 2.7 = 10 Ω.</li></ul>
<h3>Graphing Ohm’s law</h3>
@ohm@
<ul><li><b>Current and voltage:</b> the graph is a straight line through 0. More voltage means more current.</li>
<li><b>Current and resistance:</b> the graph is a curve that goes down. More resistance means less current. In the book’s graph, current × resistance is 16 V at every point.</li></ul>`],
['power','Electric power',`<ul><li><b>Electric power</b> is the rate at which electrical energy is changed into other forms of energy.</li><li>The unit is the <b>watt (W)</b>. The symbol is <b>P</b>.</li></ul>
${fm('P = V × I')}
<ul><li>One kilowatt (kW) is 1,000 W. It is used for large amounts of power, like heating a house.</li>
<li>A 120 W bulb is brighter than a 60 W bulb because it changes more electrical energy into light.</li></ul>
<div class="ex"><p><b>Ex:</b> A small TV uses 0.42 A at 120 V.</p><p>P = V × I = 120 × 0.42 = <b>50.4 W</b>, or 0.0504 kW</p></div>`],
['energy','Measuring electrical energy',`${fm('E = P × t')}
<ul><li>E is the electrical energy, P is the power in kilowatts, and t is the time in hours. The answer is in <b>kilowatt-hours (kWh)</b>.</li>
<li>Electric companies use meters to find how many kWh a home used.</li></ul>
<div class="ex"><p><b>Ex:</b> The same TV is on for 3 hours.</p><p>E = P × t = 0.0504 × 3 = <b>0.1512 kWh</b></p></div>
<div class="imp"><b>Important:</b> Change watts to kilowatts before you multiply. Divide by 1,000.</div>
<h3>How to save energy</h3>
<ul><li>Use a fan so the air conditioner runs less.</li><li>Use devices with lower power ratings.</li><li>Turn off lights you aren’t using.</li></ul>`],
['circuits','Electric circuits',`<p><b>An electric circuit</b> is a complete, closed path that charges flow through. It starts and ends in the same place.</p>
<h3>The three parts</h3>
<ul><li><b>Energy source:</b> a battery, photocell, thermocouple, or generator.</li>
<li><b>Wires:</b> connect the other parts. They are made of conductors with low resistance, like copper.</li>
<li><b>Load:</b> changes electrical energy into other forms, like light, heat, or movement. Light bulbs, TVs, and motors are loads.</li></ul>
<h3>Switches</h3>
<ul><li>A switch opens and closes a circuit. It must be closed for charges to flow.</li></ul>
@switchm@`],
['symbols','Circuit diagram symbols',`@symbols@`],
['types','Series and parallel circuits',`@circuits@
<div class="two"><div><h3>Series circuit</h3><ul><li>All the parts are in a single loop, so there is only one path.</li><li>The current is the same in every part.</li><li>Adding bulbs raises the resistance and lowers the current, so all the bulbs get dimmer.</li><li>If one bulb burns out, they all go off.</li><li>Useful for burglar alarms. Any break stops the current, which sets off the alarm.</li></ul></div>
<div><h3>Parallel circuit</h3><ul><li>The loads are side by side on separate branches, so there is more than one path.</li><li>The voltage is the same across every load, but the current can be different.</li><li>Every bulb is at full brightness, however many you add.</li><li>If one bulb burns out, the others stay on.</li><li>Used to wire homes and buildings.</li></ul></div></div>`],
['safety','Circuit safety',`<h3>How circuits fail</h3>
<ul><li><b>Short circuit:</b> broken wires or water let charges skip a load. The resistance drops, so the current goes up. The wires can get hot enough to start a fire.</li>
<li><b>Overload:</b> too many loads are on one circuit, so the current gets too high.</li></ul>
<h3>Safety devices</h3>
@fuse@
<ul><li><b>A fuse</b> has a thin strip of metal. If the current is too high, the strip melts and breaks the circuit. Then you have to replace it. Fuses have ratings like 1 A, 2 A, and 10 A.</li>
<li><b>A circuit breaker</b> is a switch that opens by itself if the current is too high. A metal strip warms up and bends. You can switch it back on after the problem is fixed.</li>
<li><b>A GFCI</b> is like a small circuit breaker in an outlet. It opens if the current on the two sides is even slightly different. You find them in kitchens and bathrooms.</li></ul>
<h3>Safety tips</h3>
<ul><li>Check that the insulation on cords isn’t worn.</li><li>Don’t plug too many devices into one circuit.</li><li>Don’t use electrical devices with wet hands or while standing in water.</li><li>Never put anything except a plug into an outlet.</li></ul>`]],
// From the book's review pages and class examples, with every answer worked out
qs:[
['What is the rate at which charges pass a point called? What is its unit?','Electric current, in amperes (A)',''],
['What is another term for potential difference?','Voltage','It is measured in volts (V).'],
['0.5 C of charge passes a point in 2 seconds. What is the current?','0.25 A','I = Q / t = 0.5 / 2 = 0.25 A'],
['30.5 C of charge passes in 1 hour. What is the current?','0.00847 A','1 hour = 3600 s. I = 30.5 / 3600 = 0.00847 A'],
['Compare alternating current with direct current.','DC flows one way. AC keeps switching direction.','Batteries give DC. Home outlets give AC.'],
['Name the four factors that affect resistance.','Material, thickness, length, and temperature',''],
['Which has the lowest resistance: a long, thin, hot iron wire or a short, thick, cool copper wire?','The short, thick, cool copper wire','Copper is a better conductor, and short, thick, and cool all mean less resistance.'],
['Two copper wires have the same thickness and temperature. Wire A is short and wire B is long. Which has the lower resistance?','Wire A','Charges have less material to get through in a shorter wire.'],
['A 1.5 V cell and a 12 V car battery are each connected to the same resistance. How do the currents compare?','The car battery’s current is 8 times greater','I = V / R. With the same R, 12 / 1.5 = 8.'],
['How does increasing the resistance affect the current?','The current goes down','This is when the voltage stays the same.'],
['Name the parts of a cell and explain how they make a current.','An electrolyte and two electrodes','Chemical reactions leave extra electrons on one electrode and pull electrons off the other. When a wire connects them, electrons flow.'],
['How do the names “photocell” and “thermocouple” tell you what energy they use?','Photo means light, and thermo means heat',''],
['Why do some calculators with photocells also have batteries?','So they still work when there isn’t enough light','Photocells only make electrical energy while light shines on them.'],
['Find the voltage if the current is 0.2 A and the resistance is 2 Ω.','0.4 V','V = I × R = 0.2 × 2 = 0.4 V'],
['An object has a resistance of 4 Ω and a current of 9 A. What is the voltage?','36 V','V = 9 × 4 = 36 V'],
['What voltage makes a current of 0.5 A in a 20 Ω object?','10 V','V = 0.5 × 20 = 10 V'],
['What voltage makes a current of 3 A in a resistance of 9 Ω?','27 V','V = 3 × 9 = 27 V'],
['Circuit A has twice the resistance of circuit B. The voltage is the same. Which has the higher current?','Circuit B','Less resistance means more current. B has twice the current of A.'],
['Why can raising the voltage have the same effect on current as lowering the resistance?','Both make the current go up','I = V / R. A bigger V or a smaller R both give a bigger I.'],
['A computer monitor uses 1.2 A at 120 V. What is its power?','144 W','P = V × I = 120 × 1.2 = 144 W'],
['A light bulb uses 0.5 A at 120 V. What is its power?','60 W','P = 120 × 0.5 = 60 W'],
['How much energy does a 100 W bulb use in 24 hours?','2.4 kWh','100 W = 0.1 kW. E = P × t = 0.1 × 24 = 2.4 kWh'],
['How much energy does a 40 W bulb use in 12 hours?','0.48 kWh','40 W = 0.04 kW. E = 0.04 × 12 = 0.48 kWh'],
['Write an equation for electrical energy using current, resistance, and time.','E = I × I × R × t','E = P × t and P = V × I. Put I × R in place of V.'],
['Name the three parts of a circuit. Which one changes electrical energy into another form?','Energy source, wires, and load','The load changes the energy.'],
['What happens to the other bulbs if one burns out in a series circuit? In a parallel circuit?','Series: they all go off. Parallel: they stay on.','Series has one path. Parallel has a separate branch for each bulb.'],
['You turn on a heater and all the lights in the room go out. Why?','The circuit was overloaded','The current got too high, so the fuse melted or the circuit breaker opened.'],
['How do fuses and circuit breakers prevent electrical fires?','They break the circuit when the current is too high','Charges stop flowing, so the wires don’t overheat.'],
['Will a fuse work if it is connected in parallel with the device it should protect?','No','If the fuse melts, charges can still flow through the other branch, so the device isn’t protected.']]});
})();
