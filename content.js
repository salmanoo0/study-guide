const S={"1-1":28,"1-5":21,"1-6":19,"1-7":31,"1-8":22,"2-3":17,"2-4":15};
const W=s=>`<b>${s}</b>`;
const C=[
{id:1,name:"Chapter 1: Foundations for algebra",sub:"S1 Quiz 1 and S1 Test 1",lessons:[
{id:"l11",n:"1.1",t:"Variables and expressions",slides:"1-1",
notes:[
"<b>Less than flips the order, less doesn't.</b> 58 less than n is n − 58, but 58 less n is 58 − n.",
"<b>Difference and quotient keep the order.</b> The quotient of 6 and x is 6/x, not x/6.",
"<b>Sum, difference, product, quotient</b> mean +, −, ×, ÷.",
"<b>“The sum of…” inside a bigger phrase needs brackets.</b> Twice the sum of x and 8 is 2(x + 8), not 2x + 8.",
"<b>Expression or equation:</b> only an equation has an equals sign.",
"<b>Numerical or algebraic:</b> an algebraic expression has a variable.",
"<b>Pattern rules:</b> (amount per item × n) + starting amount, like 3.5n + 24 for the house of cards.",
{fix:"Slide 24 gives the rule as 4n + 70, but 70 is the total height with 10 levels already. The cards are 4 × 10 = 40 in, so the table is 30 and the rule is <b>4n + 30</b>. The final answer of 74 in is still right."}],
qs:[
["Write an expression: 5 less than the product of 3 and x","3x − 5","Product means ×, so 3x. “5 less than” goes on the end: − 5."],
["Write an expression: the quotient of 10 and the sum of x and 2","10 / (x + 2)","The sum is one group, so it needs brackets."],
["Write 4(n − 6) in words","Four times the difference of n and 6",""],
["A taxi costs 2 BD to start plus 0.5 BD per km. Write a rule for the cost C of n km.","C = 0.5n + 2","0.5 repeats every km; 2 is paid once."],
["A card house has 6 levels, each card is 5 in tall, and the top is 58 in from the floor. Write the rule for the height H with n levels.","H = 5n + 28","Cards: 6 × 5 = 30 in. Table: 58 − 30 = 28 in."]]},
{id:"l12",n:"1.2",t:"Order of operations",slides:null,
notes:[
"<b>Order:</b> brackets → powers → × and ÷ → + and −.",
"<b>× and ÷ are one step,</b> done left to right. So are + and −. PEMDAS looks like M comes before D, but it doesn't.",
"<b>A power only touches what it's attached to.</b> 2x² means square x first, then double it.",
"<b>Work out the bracket before the power.</b> (5 − 1)² = 4² = 16, not 25 + 1.",
"<b>(−3)² = 9 but −3² = −9.</b> Without brackets, the power doesn't include the minus.",
{warn:"In 3 + 32 ÷ 4, the ÷ goes first even though the + comes first in the line. The answer is 11, not 35/4."}],
qs:[
["3 + 2(5 − 1)² ÷ 4","11","= 3 + 2(4)² ÷ 4 = 3 + 2 × 16 ÷ 4 = 3 + 32 ÷ 4 = 3 + 8 = 11"],
["24 − 12 ÷ 2 × 3","6","Left to right: 12 ÷ 2 = 6, then 6 × 3 = 18, then 24 − 18 = 6."],
["Find 2x² − y when x = 3 and y = 4","14","2(3)² − 4 = 2 × 9 − 4 = 18 − 4 = 14"],
["Work out (−3)² and −3²","9 and −9",""],
["5 + 3(6 − 2)² ÷ 8","11","= 5 + 3(16) ÷ 8 = 5 + 48 ÷ 8 = 5 + 6 = 11"]]},
{id:"l13",n:"1.3",t:"Real numbers and the number line",lock:true},
{id:"l15",n:"1.5",t:"Adding and subtracting real numbers",slides:"1-5",
notes:[
"<b>Same signs:</b> add the numbers and keep the sign. −2 + (−5) = −7",
"<b>Different signs:</b> subtract, then take the sign of the bigger one. −7 + 5 = −2",
"<b>Subtracting:</b> change it to adding the opposite. 8.2 − (−2.1) = 8.2 + 2.1 = 10.3",
"<b>Additive inverse:</b> a number and its opposite always add to 0, like 6 and −6.",
"<b>Word problems:</b> going down is negative and going up is positive. The change is end − start.",
{warn:"When you substitute a negative, put it in brackets. If m = −4, then −m = −(−4) = 4. “Two negatives make a positive” is for × and ÷, not for adding: −3 + (−4) = −7."}],
qs:[
["−7 − (−3)","−4","= −7 + 3 = −4"],
["Find −t + q − d when t = 3, q = −2, d = 2.5","−7.5","= −3 + (−2) − 2.5 = −7.5"],
["At 4 AM it was −9 °F. At noon it was 9 °F. What was the change?","+18 °F","End − start: 9 − (−9) = 18"],
["1.5 − 8.5","−7",""]]},
{id:"l16",n:"1.6",t:"Multiplying and dividing real numbers",slides:"1-6",
notes:[
"<b>Signs for × and ÷:</b> same signs give a positive, different signs give a negative.",
"<b>Powers:</b> (−3)⁴ = 81 but −3⁴ = −81. Inside brackets, an even power gives a positive and an odd power keeps the negative: (−5)³ = −125.",
"<b>Reciprocal</b> (multiplicative inverse): flip the fraction and keep the sign. The reciprocal of −2/3 is −3/2.",
"<b>Dividing fractions:</b> keep, change, flip. 3/4 ÷ (−5/2) = 3/4 × (−2/5) = −3/10",
"<b>Mixed numbers:</b> turn them into improper fractions first. 2½ = 5/2",
"<b>Dividing by 0</b> is undefined.",
{fix:"Slide 14 asks for the <b>change</b> in your balance and says $72. Money is leaving the account, so the change is <b>−$72</b> each time."}],
qs:[
["−6 × (−4) ÷ 3","8","Same signs: +24, then 24 ÷ 3 = 8."],
["(−5)³","−125","(−5)(−5) = 25, then 25 × (−5) = −125"],
["−5²","−25","No brackets, so square the 5 and keep the minus."],
["3/4 ÷ (−5/2)","−3/10","3/4 × (−2/5) = −6/20 = −3/10"],
["A skydiver's height changes by −3600 ft in 4 minutes. What's the average change per minute?","−900 ft per minute","−3600 ÷ 4 = −900"]]},
{id:"l17",n:"1.7",t:"The distributive property",slides:"1-7",
notes:[
"<b>Distribute:</b> multiply the outside number by everything in the bracket. 3(x + 8) = 3x + 24",
"<b>Negative outside:</b> every sign in the bracket flips. −(2y − 3x) = −2y + 3x",
"<b>Splitting a fraction:</b> divide each part on top by the bottom. (7x + 2)/5 = 7x/5 + 2/5",
"<b>Mental math:</b> 8 × 4.95 = 8(5 − 0.05) = 40 − 0.4 = 39.6",
"<b>Like terms:</b> same letters with the same powers. 7a and −3a are; xy² and x²y aren't.",
"<b>Vocab</b> in 6a² − 5ab + 3b − 12: the terms are 6a², −5ab, 3b and −12; the coefficients are 6, −5 and 3; the constant is −12.",
"<b>Simplified</b> means no brackets and no like terms left.",
{warn:"A fraction line means divide, not multiply. And a number and an x-term never combine: 5/4 + ½x is the final answer."}],
qs:[
["−3(2x − 5)","−6x + 15","−3 × −5 = +15"],
["12(3 − ⅙t)","36 − 2t","12 × 3 = 36 and 12 × ⅙ = 2. Stop there."],
["−(4x − 12)","−4x + 12",""],
["Split and simplify (15 + 6x) / 12","5/4 + ½x","15/12 = 5/4 and 6x/12 = x/2. They aren't like terms."],
["Split and simplify (4 − 2x) / 8","½ − ¼x",""],
["4(x − 2) + 3x − 5","7x − 13","4x − 8 + 3x − 5 = 7x − 13"],
["−4p + 5p(3p − 2)","15p² − 14p","15p² − 10p − 4p"]]},
{id:"l18",n:"1.8–1.9",t:"Equations, patterns and graphs",slides:"1-8",
notes:[
"<b>Pattern → equation:</b> find how much it goes up each step, multiply that by n, then fix the start. 6, 10, 14, 18 → q = 4d + 2. Always check it with step 1.",
"<b>True, false or open:</b> with no variable, work out both sides. With a variable, it's open.",
"<b>Checking a solution:</b> put the number in and see if the left side equals the right side.",
"<b>Ordered pairs</b> are (x, y), x first. For y = 4x, (5, 20) works but (20, 5) doesn't.",
"<b>Word problems:</b> try real numbers first, then swap in the letter. Always write the equation.",
"<b>Graphs:</b> label both axes, use an even scale, and give it a title."],
qs:[
["Is x = 3 a solution of 2x + 5 = 11?","Yes","2(3) + 5 = 11 ✓"],
["Write an equation: minutes 1, 2, 3, 4 → people 16, 25, 34, 43","p = 9m + 7","Up 9 each minute; 9 × 1 = 9, need 16, so + 7."],
["Is (−3, −9) a solution of y = 3x?","Yes","3 × (−3) = −9 ✓"],
["A court's length is 14 times its wall height. A model is 49 cm long. Find the model's wall height.","49 = 14h, so h = 3.5 cm",""],
["You read 1.5 pages for every page your friend reads. Relate your pages p to your friend's pages n.","p = 1.5n",""],
["True, false or open? 3a − 2b = 4","Open","It has variables."],
["True, false or open? 91 ÷ (−7) − 5 = 35 ÷ 7 + 3","False","Left: −13 − 5 = −18. Right: 5 + 3 = 8."]]}]},
{id:2,name:"Chapter 2: Solving equations",sub:"S1 Test 2 and S1 Quiz 3",lessons:[
{id:"l23",n:"2.2–2.3",t:"Solving multi-step equations",slides:"2-3",
notes:[
"<b>Steps in order:</b> distribute → combine like terms on each side → undo + and − → undo × and ÷ → check.",
"<b>Fractions:</b> multiply every term by the lowest common denominator. 3x/4 − x/3 = 10 → ×12 → 9x − 4x = 120 → x = 24",
"<b>Or keep the fractions:</b> to undo × (−2/9), multiply both sides by its flip, −9/2.",
"<b>Decimals:</b> multiply everything by 10 or 100, or just solve with them.",
"<b>Bracket shortcut:</b> 18 = 3(2x − 6) → divide both sides by 3 first.",
"<b>Word problems:</b> pick a letter, write the equation, solve, answer in words with units.",
{warn:"When clearing fractions, every term gets multiplied, including whole numbers and the other side."}],
qs:[
["3x − 7 = 11","x = 6","3x = 18"],
["−8(2x − 1) = 36","x = −1.75","−16x + 8 = 36 → −16x = 28"],
["−(2/9)x − 4 = 7/18","x = −79/4 = −19.75","−(2/9)x = 79/18 → x = 79/18 × (−9/2)"],
["3x/4 − x/3 = 10","x = 24","× 12: 9x − 4x = 120 → 5x = 120"]]},
{id:"l24",n:"2.4",t:"Variables on both sides",slides:"2-4",
notes:[
"<b>Move all the x-terms to one side first,</b> then the numbers to the other. 5x + 2 = 2x + 14 → 3x = 12 → x = 4",
"<b>Brackets:</b> distribute both sides first.",
"<b>If x disappears and it's true</b> (like −6 = −6): an identity with infinitely many solutions.",
"<b>If x disappears and it's false</b> (like −4 = 5): no solution.",
"<b>Word problems:</b> write each option as an expression and set them equal.",
{warn:"Combine like terms on each side before moving anything."}],
qs:[
["7k + 2 = 4k − 10","k = −4","3k = −12"],
["How many solutions: 3(4b − 2) = −6 + 12b","Infinitely many","12b − 6 = 12b − 6"],
["How many solutions: 9m − 4 = −3m + 5 + 12m","None","9m − 4 = 9m + 5 → −4 = 5, false"],
["Printer A: $0.10 per card + $15. Printer B: $0.15 per card + $10. When do they cost the same?","100 cards","0.10n + 15 = 0.15n + 10 → 5 = 0.05n"]]},
{id:"l25",n:"2.5",t:"Literal equations and formulas",lock:true},
{id:"l26",n:"2.6–2.7",t:"Ratios, rates, conversions and proportions",lock:true}]},
{id:3,name:"Chapter 3: Inequalities and sets",sub:"S1 Test 3, Quiz 4 and Test 4",lessons:[
{id:"l31",n:"3.1, 3.4",t:"Inequalities and multi-step inequalities",lock:true},
{id:"l36",n:"3.6–3.7",t:"Compound and absolute value inequalities",lock:true},
{id:"l35",n:"3.5, 3.8",t:"Sets and Venn diagrams",lock:true}]},
{id:4,name:"Chapter 4: Functions",sub:"Classwork and homework",lessons:[
{id:"l41",n:"4.1–4.3, 4.6",t:"Functions",lock:true}]}];

const M=[
["Product means ×, sum means +.","1.1"],
["Work out the bracket before the power, then square the result.","1.2, 1.6"],
["× and ÷ go before + and −, even when the + comes first in the line.","1.2, 1.8"],
["× and ÷ go left to right, not × first. Same for + and −.","1.2"],
["Check the sign before you answer. Minus signs got dropped on −900, −2/9 and −4 = 5.","1.6, 2.3, 2.4"],
["Powers multiply repeatedly: (−5)³ = (−5)(−5)(−5) = −125.","1.6"],
["A fraction line means divide, not multiply.","1.7"],
["After distributing, stop. Don't divide again.","1.7"],
["Only combine like terms. A number and an x-term stay separate.","1.7"],
["To simplify a fraction, divide the top and bottom by the same number. Never add the bottoms.","1.7"],
["Write the equation in word problems, not just the answer.","1.8"],
["Keep fractions as fractions. To divide by one, multiply by its flip.","2.3"],
["Combine like terms on each side before moving anything.","2.4"]];

const all=C.flatMap(c=>c.lessons.map(l=>({...l,ch:c})));
const done=all.filter(l=>!l.lock);
