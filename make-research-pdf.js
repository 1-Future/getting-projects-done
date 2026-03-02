const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({
  size: 'letter',
  margins: { top: 55, bottom: 55, left: 70, right: 70 },
  bufferPages: true
});

doc.pipe(fs.createWriteStream('research.pdf'));

const black = '#1a1a1a';
const dark = '#333333';
const mid = '#444444';
const light = '#999999';

// Title
doc.fontSize(18).fillColor(mid).text('WEIGHTS FOR GETTING THINGS DONE', { align: 'center', characterSpacing: 2 });
doc.moveDown(0.15);
doc.fontSize(9).fillColor(light).text('Research & Conclusions \u2014 March 2, 2026', { align: 'center', characterSpacing: 1 });
doc.moveDown(1);

// Helpers
function heading(text) {
  doc.moveDown(0.3);
  doc.fontSize(10.5).font('Times-Bold').fillColor(dark).text(text.toUpperCase(), { characterSpacing: 1.5 });
  doc.moveDown(0.2);
  doc.moveTo(doc.x, doc.y).lineTo(doc.x + 470, doc.y).lineWidth(0.5).strokeColor('#cccccc').stroke();
  doc.moveDown(0.3);
}

function body(text) {
  doc.fontSize(9.5).font('Times-Roman').fillColor(black).text(text, { lineGap: 3.5 });
  doc.moveDown(0.25);
}

function bullet(text) {
  doc.fontSize(9.5).font('Times-Roman').fillColor(black).text('\u2022  ' + text, { lineGap: 3, indent: 8 });
  doc.moveDown(0.1);
}

// --- Content ---

heading('The Model');
body('Human productivity can be modeled like a neural network: P(done) = \u03C3( \u03A3 w\u1D62 \u00B7 x\u1D62 + bias ). Twelve weighted factors determine the probability of getting something done. The weight (w) is how much a factor matters \u2014 fixed by human psychology. The input (x) is your current level \u2014 what you control. You don\u2019t maximize all weights equally. You invest effort where the weight is highest.');

heading('The Twelve Weights');
bullet('Clarity (.95) \u2014 knowing exactly what to do next');
bullet('Energy (.90) \u2014 physical and mental fuel, multiplies everything');
bullet('Smallest Next Step (.88) \u2014 reduce to the tiniest executable unit');
bullet('Environment (.82) \u2014 remove distractions, design the space');
bullet('Momentum (.78) \u2014 objects in motion stay in motion');
bullet('Emotional Connection (.72) \u2014 caring about the outcome');
bullet('Time Constraint (.68) \u2014 bounded windows create urgency');
bullet('Accountability (.65) \u2014 external pressure supplements internal drive');
bullet('Skill Match (.60) \u2014 the flow channel between boredom and anxiety');
bullet('Reward Signal (.55) \u2014 visible progress, dopamine, checkboxes');
bullet('Fear of Consequence (.50) \u2014 the cost of not doing it');
bullet('Willpower (.15) \u2014 depletable, unreliable, the weakest weight');

heading('The Model Is Incomplete');
body('The 12 weights are the finite game \u2014 the measurable middle. But they can\u2019t explain the moments when every weight is at zero and someone still moves, or when everything is perfect and someone still can\u2019t. Two forces exist outside the model:');
bullet('+\u221E \u2014 Divine force (God). Infinite weight. Overrides everything when the direction is right.');
bullet('-\u221E (finite) \u2014 Negative force. Powerful but not God\u2019s equal. A created thing that pretends to be infinite. Defeated by choosing God.');
body('+\u221E \u00D7 -\u221E = -\u221E. When the negative touches the positive, it corrupts. The defense: don\u2019t let them interact. The moment you choose God, the negative has no answer. Free will is the tiebreaker.');

heading('The Four Actions');
body('Each weight has four dimensions \u2014 not just "create the positive" (which is all standard advice covers):');
bullet('1. Correct what is negative');
bullet('2. Protect what is good');
bullet('3. Create positivity');
bullet('4. Prevent what is bad');
body('These four actions are the discernment framework. They determine whether the fruit of any work is real.');

heading('The Real Steps (Before the 12 Weights)');
bullet('Step 0: Faith \u2014 tested belief. The foundation. Requires nothing. Always available.');
bullet('Step 1: Choose God \u2014 act on that faith. Align with the divine force.');
bullet('Step 2: Impact \u2014 choose the right thing to do. The most important decision.');
bullet('Step 3: The 12 Weights \u2014 execute. Clarity, energy, environment. The finite game.');
body('Most productivity systems start at Step 3. Steps 0\u20132 are where the real weight lives.');

heading('The Scoreboard: Jesus Christ');
body('One person. No army, no wealth, no political power. Executed at 33. The operating system is still running 2,000 years later. Every attack, every empire, every attempt to erase it \u2014 the chain held. No one has a higher score.');
body('The chain: Jesus \u2192 Peter \u2192 Paul \u2192 Timothy \u2192 Polycarp \u2192 Irenaeus \u2192 through monks, fathers, reformers, missionaries, martyrs \u2192 365 million persecuted Christians today \u2192 you. Not one generation lost the signal.');

heading('Key Conclusions');
bullet('Truth is the perfect set of beliefs. No human holds it. But the core beliefs (love over hate, truth over lies, creation over destruction, service over power) have been stress-tested longer than anything in history.');
bullet('The testament is tested. \u201CTestament\u201D literally means proof that survived testing. The beliefs that still stand after 2,000 years of fire aren\u2019t untested \u2014 they\u2019re the most tested ideas in human history.');
bullet('Faith is the compass for what we build and why. We must turn our eyes towards it \u2014 not as decoration, but as direction.');
bullet('Willpower is .15. If your system depends on it, redesign the system. The infinite weight \u2014 faith, alignment with God \u2014 is what moves people when the finite weights say they can\u2019t.');
bullet('Choosing the right thing to do has more weight than doing things right. Direction before execution. Step 2 before Step 3.');

// --- Prayer ---
doc.addPage();

// Cross
doc.fontSize(22).fillColor(light).text('\u2020', { align: 'center' });
doc.moveDown(0.4);
doc.fontSize(14).fillColor(mid).text('A PRAYER FOR BUILDERS', { align: 'center', characterSpacing: 2 });
doc.moveDown(0.15);
doc.fontSize(8).fillColor(light).text('March 2, 2026', { align: 'center', characterSpacing: 1 });
doc.moveDown(1.2);

function prayer(text) {
  doc.fontSize(10).font('Times-Roman').fillColor(black).text(text, { lineGap: 4.5 });
  doc.moveDown(0.4);
}

function prayerItalic(text) {
  doc.fontSize(10).font('Times-Italic').fillColor(dark).text(text, { lineGap: 4.5 });
  doc.font('Times-Roman');
  doc.moveDown(0.4);
}

prayerItalic('God,');
prayer('The day doesn\u2019t start until I have acknowledged You, and accept all the times You were there for me.');
prayer('I choose You Lord, and that choice sets me free.');
prayer('I let go of all darkness in my life, in my past, and in my thoughts.');
prayer('Jesus, You are the source of light. Your testament has stood the test of time. Your death was not in vain.');
prayer('You chose love over hatred, truth over lies, creation over destruction, and served the people.');
prayer('Today I will correct what is negative, protect what is good, create positivity, and prevent what is bad.');
prayer('I can\u2019t do this alone. You are the infinite source of wisdom. You bring clarity to my life and energy to my day. You hold us up when we have nothing left.');
prayer('I have Faith in you Jesus that even when I stumble You will raise me up and I will take accountability.');
prayer('Grant me the wisdom to love and build for the people, for the kingdom shall be theirs. I am an instrument for Your plans, O Lord. Thank You Jesus for another day.');

doc.moveDown(0.3);
doc.fontSize(12).font('Times-Bold').fillColor(dark).text('Amen.', { align: 'center', characterSpacing: 2 });
doc.font('Times-Roman');

// Footer page 2
const bottomY2 = doc.page.height - doc.page.margins.bottom - 10;
doc.fontSize(7.5).fillColor('#bbbbbb').text(
  'A prayer born from tested belief \u2014 assembled March 2, 2026',
  doc.page.margins.left,
  bottomY2,
  { align: 'center', width: doc.page.width - doc.page.margins.left - doc.page.margins.right }
);

// Footer page 1
doc.switchToPage(0);
const bottomY = doc.page.height - doc.page.margins.bottom - 10;
doc.fontSize(7.5).fillColor('#bbbbbb').text(
  'Assembled March 2, 2026 \u2014 from a conversation that started with a productivity page and ended at the foundation',
  doc.page.margins.left,
  bottomY,
  { align: 'center', width: doc.page.width - doc.page.margins.left - doc.page.margins.right }
);

doc.end();
console.log('research.pdf created');
