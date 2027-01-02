// Section 3, written from the teacher's slides, the textbook (pages 52 to 55) and Salman's notebook.
(()=>{
const tb=(head,rows)=>`<div class="tbl"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const fm=t=>`<div class="formula" role="img" aria-label="${t}"><span>${t}</span></div>`;
Object.assign(SCI.find(s=>s.id==='s3'),{sym:'p',doc:'docs/Momentum.docx',
body:[
['what','What momentum is',`<ul><li><b>Momentum</b> is the quantity of motion of a moving body. It is measured as the product of its mass and velocity.</li>
<li>Mass (inertia) in action is momentum.</li>
<li>The symbol is <b>p</b>. The SI unit is <b>kg·m/s</b>. Smaller units like g·cm/s are units of momentum too.</li>
<li>Momentum is a property of <b>moving</b> objects. An object at rest still has inertia (mass), but its momentum is zero.</li>
<li>How easy or hard it is to change an object’s state of motion, or make it stop, is a measure of how much momentum it has.</li>
<li>Momentum can be transferred from one object to another.</li></ul>`],
['factors','Factors affecting momentum',`<p>Momentum depends on two things: <b>mass</b> and <b>velocity</b>. The more momentum an object has, the harder it is to stop it or change its direction.</p>
@factors@
<ul><li><b>Mass:</b> if a car and a truck have the same velocity, the truck has more mass, so it has more momentum. A larger force is needed to stop it.</li>
<li><b>Velocity:</b> if two cars have the same mass, the fast one has more momentum than the slow one.</li></ul>
<div class="ex"><p><b>Ex:</b> A bike and a truck are both moving at 15 m/s. The truck has a greater braking distance, because its mass is much higher, so it has more momentum.</p></div>
<div class="ex"><p><b>Ex:</b> In taekwondo, a person with less mass can still have a large momentum by kicking quickly.</p></div>`],
['calc','Calculating momentum',`${fm('p = m × v')}
<ul><li>p is the momentum in kg·m/s, m is the mass in kilograms, and v is the velocity in meters per second.</li></ul>
<div class="imp"><p><b>Important:</b> Always write the unit and the direction. Your teacher takes note when they are missing.</p></div>
<div class="ex"><p><b>Ex:</b> A 120 kg ostrich is running with a velocity of 16 m/s north. What is its momentum?</p><p>p = m × v = 120 × 16 = <b>1,920 kg·m/s north</b></p><p>The book prints 19,200 for this one. That is a mistake in the book.</p></div>
@pcalc@
<h3>More examples</h3>
${tb(['Object','p = m × v','Momentum'],[['60 kg halfback, 9 m/s east','60 × 9','540 kg·m/s east'],['1,000 kg car, 20 m/s north','1,000 × 20','20,000 kg·m/s north'],['40 kg freshman, 2 m/s south','40 × 2','80 kg·m/s south'],['6 kg bowling ball, 10 m/s toward the pins','6 × 10','60 kg·m/s toward the pins']])}
<div class="ex"><p><b>Ex:</b> An 85 kg man jogs at 2.6 m/s north. A 65 kg person skateboards at 3 m/s north. Who has more momentum?</p><p>Man: 85 × 2.6 = 221 kg·m/s north</p><p>Skateboarder: 65 × 3 = 195 kg·m/s north</p><p>The 85 kg man has more momentum.</p></div>`],
['vector','Momentum is a vector',`<ul><li>A <b>vector</b> quantity has a direction that should be given. A <b>scalar</b> quantity doesn’t need a direction.</li>
<li>Momentum is a vector. Its direction is always the same as the direction of the velocity.</li></ul>
${tb(['Scalar','Vector'],[['Time','Force'],['Mass','Acceleration of a car'],['Length of your table','Gravitational acceleration (g)'],['Speed','Your weight'],['Energy','Velocity'],['Temperature of the room','Momentum'],['Your science marks','']])}
<ul><li>In calculations, right and up are positive (+), while left and down are negative (−).</li></ul>
<div class="ex"><p><b>Ex:</b> A 1,000 kg car moves at 10 m/s east. Another 1,000 kg car moves at 10 m/s west. Their momentums are <b>not</b> the same, because they are moving in different directions.</p></div>`],
['dots','Dot diagrams',`<p>A ticker tape timer makes dots on a tape while an object moves.</p>
@dots@
<ul><li><b>Constant speed:</b> the dots are the same distance apart.</li>
<li><b>Accelerating:</b> the dots get further and further apart.</li>
<li><b>Lots of acceleration:</b> the spaces between the dots grow very quickly.</li></ul>`],
['motion','Distance and time graphs',`@motion@
${tb(['What the line looks like','What the object is doing'],[['Straight and going up','Constant speed'],['Flat','Stationary (not moving)'],['Curving up, getting steeper','Acceleration'],['Curving, getting flatter','Deceleration']])}`],
['graphs','Momentum graphs',`<p>The mass of the object stays the same, so the momentum does whatever the velocity does.</p>
@velmom@
<ul><li><b>Velocity goes up:</b> the momentum is increasing.</li><li><b>Velocity is flat:</b> the momentum is constant.</li><li><b>Velocity goes down:</b> the momentum is decreasing.</li></ul>
<h3>Plotting momentum and time</h3>
${tb(['Time (s)','0','1','2','3','4','5'],[['Momentum (kg·m/s)','0','400','800','1,200','1,600','2,000']])}
@pgraph@
<div class="imp"><p><b>Careful:</b> Read the axis first. A flat line means “not moving” on a distance graph, but it means “constant” on a velocity or momentum graph.</p></div>`],
['cargraph','The 1,000 kg car graph',`<p>This is the velocity graph of a 1,000 kg car from class. Use p = m × v to find the momentum at any time.</p>
@cargraph@
<ol><li><b>When is the momentum zero?</b> At 0 s and at 7 s.</li>
<li><b>When is the momentum greatest?</b> From 4 s to 5 s, at 6 m/s.</li>
<li><b>Where is the momentum constant?</b> From 4 s to 5 s. The line is flat from 8 s to 10 s too, so it is also constant there.</li>
<li><b>Is the momentum the same at the two marked points?</b> No, because the first point’s momentum is in one direction, while the other point’s momentum is in the opposite direction.</li></ol>`],
['collision','Collisions',`<ul><li>A <b>collision</b> is an interaction between two or more objects, in which forces are applied by the interacting objects, obeying all the laws of motion.</li>
<li>The forces on the two objects are equal and opposite.</li>
<li>When a moving object hits another object, some or all of its momentum is transferred. If only some is transferred, the rest stays with the first object.</li></ul>
<div class="ex"><p><b>Ex:</b> A golf club hitting a ball, two bumper cars, two people doing a chest bump, and a bat hitting a baseball.</p></div>
<p>There are two types of collisions: elastic and inelastic.</p>`],
['elastic','Elastic collisions',`<p>An <b>elastic collision</b> is when objects collide and bounce off.</p>
@elastic@
<ol><li>Momentum is conserved.</li><li>Momentum before the collision is equal to momentum after the collision.</li><li>The objects separate and move with their own (different) velocities.</li></ol>
<ul><li>Kinetic energy is conserved, because there is no lasting deformation or generation of heat.</li></ul>
<div class="ex"><p><b>Ex:</b> Billiard balls, a baseball hit by a bat, and a golf ball and club. The book also uses a bowling ball and pins, and bumper cars.</p></div>`],
['inelastic','Inelastic collisions',`<p>An <b>inelastic collision</b> is when objects stick together after the collision. The mass increases and the velocity decreases.</p>
@inelastic@
<ol><li>Momentum is conserved.</li><li>Momentum before the collision is equal to momentum after the collision.</li><li>The objects stick together and move with the same velocity.</li></ol>
<ul><li>Kinetic energy is not conserved, because there is a lasting deformation in the objects, and heat and sound are produced.</li>
<li>The mass of the combined objects is the two masses added together.</li>
<li>In a head-on collision, they move in the direction of the object that had the greater momentum.</li></ul>
<div class="ex"><p><b>Ex:</b> A dog catching a frisbee, players tangled together in a match, and a car and truck that hit, stick, and move together. The book also uses a teen jumping on a skateboard.</p></div>
<h3>Elastic and inelastic compared</h3>
${tb(['','Elastic','Inelastic'],[['After the collision','Bounce off','Stick together'],['Velocity after','Different velocities','Same velocity'],['Momentum','Conserved','Conserved'],['Kinetic energy','Conserved','Not conserved'],['Lasting deformation, heat, sound','No','Yes']])}`],
['conserve','Law of conservation of momentum',`<ul><li>The <b>law of conservation of momentum</b>: when objects collide, momentum can be transferred, but the total momentum doesn’t change.</li></ul>
${fm('Total before = Total after')}
<ul><li>Initial momentums of all the interacting objects = final momentums of all the interacting objects.</li>
<li>It is true for both types of collisions, and for explosions, as long as no other forces act on the objects.</li>
<li>The velocities of the objects change so that the total momentum stays the same.</li></ul>
<div class="ex"><p><b>Ex:</b> A 4 kg ball moving at 6 m/s hits a 2 kg ball at rest, and they stick together.</p><p>Before: 4 × 6 + 2 × 0 = 24 kg·m/s</p><p>After: the mass is 4 + 2 = 6 kg, and the momentum is still 24 kg·m/s</p><p>v = 24 / 6 = <b>4 m/s</b>, in the same direction</p></div>`],
['newton','Newton’s third law',`<ul><li><b>Newton’s third law:</b> for every action, there is an equal and opposite reaction.</li></ul>
@newton@
<ul><li>The <b>action force</b> is the cue ball pushing the red ball. It makes the red ball start moving.</li>
<li>The <b>reaction force</b> is the red ball pushing back on the cue ball. It makes the cue ball stop.</li>
<li>Because the two forces are equal and opposite, no momentum is gained or lost. This is why momentum is conserved.</li></ul>`],
['explosion','Collisions and explosions',`<p>In a collision, objects come together. In an explosion, objects that start together push apart, like a firework.</p>
@explosion@
${tb(['','Collision','Explosion'],[['Momentum (p)','Conserved for both types','Conserved'],['Kinetic energy (KE)','Conserved only for the elastic type','Not conserved']])}`],
['cart','Momentum cart activity',`<p>In class, we pushed a cart and added mass to it each time.</p>
${tb(['Mass in the cart','Distance on the floor','Result'],[['Small mass','60 cm','Greatest distance, because it is the lightest'],['First mass added','50-55 cm','Shorter distance'],['Second mass added','45 cm','Shortest distance, because it is the heaviest']])}
<ul><li>The same push gave the heavier cart less acceleration, so it covered a shorter distance.</li>
<li><b>Tail:</b> helped keep the cart stable and moving in a straight direction.</li>
<li><b>Wings:</b> helped balance and stabilize the cart. They also affected air resistance.</li></ul>`]],
// From the slides and the book's review page, with every answer worked out
qs:[
['What is momentum?','The product of the mass and velocity of an object','p = m × v. It is a property of moving objects.'],
['What two factors affect momentum?','Mass and velocity','More of either one means more momentum.'],
['True or false: momentum is a property of objects at rest.','False','An object at rest has a velocity of 0, so its momentum is 0.'],
['True or false: momentum is a vector quantity.','True','It has a direction, the same as the velocity.'],
['True or false: g·cm/s is not a unit of momentum.','False','It is mass times velocity, so it is a unit of momentum. The SI unit is kg·m/s.'],
['True or false: momentum can’t be transferred at all.','False','It can be transferred from one object to another, like in a collision.'],
['A 1,000 kg car moves at 10 m/s east. Another 1,000 kg car moves at 10 m/s west. Are the momentums the same?','No','They are moving in different directions, and momentum is a vector.'],
['Find the momentum of a 2.5 kg puppy running at 4.8 m/s south.','12 kg·m/s south','p = 2.5 × 4.8 = 12 kg·m/s south'],
['Find the momentum of a 6 kg bowling ball moving at 10 m/s toward the pins.','60 kg·m/s toward the pins','p = 6 × 10 = 60 kg·m/s'],
['An 85 kg man jogs at 2.6 m/s north and a 65 kg person skateboards at 3 m/s north. Who has more momentum?','The 85 kg man','85 × 2.6 = 221 kg·m/s and 65 × 3 = 195 kg·m/s, both north.'],
['Which has the smallest momentum: a loaded truck at highway speed, a track athlete running, a baby crawling, or a jet being towed?','The baby crawling','It has a small mass and a small velocity.'],
['A car and a train have the same velocity. Do they have the same momentum?','No','The train has much more mass, so it has more momentum.'],
['A bike and a truck are both moving at 15 m/s. Which has the greater braking distance?','The truck','It has more mass, so it has more momentum and is harder to stop.'],
['On a dot diagram, the dots get further and further apart. What is the object doing?','Accelerating','It covers more distance in the same time.'],
['What does a flat line mean on a distance and time graph?','The object is stationary','The distance isn’t changing.'],
['What does a flat line mean on a velocity and time graph?','The momentum is constant','The velocity and the mass both stay the same.'],
['The momentum goes 0, 400, 800, 1,200, 1,600, 2,000 kg·m/s, once every second. Is the object accelerating?','Yes','Its momentum goes up by 400 kg·m/s every second, so its velocity is going up.'],
['What causes the momentum of an object to change?','A force','A force can make a resting object move, or make a moving object stop.'],
['For the 1,000 kg car graph, what is the momentum when the velocity is 6 m/s? And at −3 m/s?','6,000 kg·m/s and −3,000 kg·m/s','The negative sign means it is moving in the opposite direction.'],
['What is a collision?','An interaction between two or more objects, in which they apply forces on each other','The forces are equal and opposite.'],
['What are two ways that objects may interact after a collision?','They can stick together or bounce off each other','Sticking together is inelastic. Bouncing off is elastic.'],
['Give 3 examples of an elastic collision.','Billiard balls, a baseball hit by a bat, a golf ball and club',''],
['Give 3 examples of an inelastic collision.','A dog and a frisbee, players tangled in a match, a car and truck that stick together',''],
['Why is kinetic energy not conserved in an inelastic collision?','There is a lasting deformation, and heat and sound are produced',''],
['What do elastic and inelastic collisions have in common?','Momentum is conserved in both',''],
['Explain the law of conservation of momentum.','When objects collide, the total momentum stays the same','Momentum can be transferred from one object to another, but none is gained or lost.'],
['A 4 kg ball moving at 6 m/s hits a 2 kg ball at rest and they stick together. How fast do they move after?','4 m/s','Before: 4 × 6 = 24 kg·m/s. After: 24 / (4 + 2) = 4 m/s in the same direction.'],
['How is Newton’s third law related to the law of conservation of momentum?','The action and reaction forces are equal and opposite, so no momentum is gained or lost',''],
['The golf ball flies forward with a huge velocity. Why does the club not go backwards?','The club has much more mass','The forces are equal and opposite, but the club has much more mass and was already moving forward, so the force only slows it down a little.'],
['When you catch a softball, your hand and glove move in the same direction as the ball. Why?','Some of the ball’s momentum is transferred to your hand and glove',''],
['How is an explosion different from a collision?','In an explosion, objects push apart and kinetic energy is not conserved','Momentum is conserved in both.']]});
})();
