const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument({
  size: 'letter',
  margins: { top: 65, bottom: 65, left: 85, right: 85 }
});

doc.pipe(fs.createWriteStream('prayer.pdf'));

// Cross
doc.fontSize(26).fillColor('#999999').text('\u2020', { align: 'center' });
doc.moveDown(0.6);

// Title
doc.fontSize(16).fillColor('#444444').text('A PRAYER OF ASSEMBLY', { align: 'center', characterSpacing: 3 });
doc.moveDown(0.2);
doc.fontSize(9).fillColor('#999999').text('March 2, 2026', { align: 'center', characterSpacing: 1 });
doc.moveDown(1.6);

const fontSize = 11.2;
const lineGap = 5.5;
const parGap = 0.55;

function p(text) {
  doc.fontSize(fontSize).fillColor('#1a1a1a').font('Times-Roman').text(text, {
    align: 'left',
    lineGap: lineGap
  });
  doc.moveDown(parGap);
}

function pItalic(text) {
  doc.fontSize(fontSize).fillColor('#333333').font('Times-Italic').text(text, {
    align: 'left',
    lineGap: lineGap
  });
  doc.font('Times-Roman');
  doc.moveDown(parGap);
}

pItalic('God,');

p('The day doesn\u2019t start until I have acknowledged You, and accept all the times You were there for me.');

p('I choose You Lord, and that choice sets me free.');

p('I let go of all darkness in my life, in my past, and in my thoughts.');

p('Jesus, You are the source of light. Your testament has stood the test of time. Your death was not in vain.');

p('You chose love over hatred, truth over lies, creation over destruction, and served the people.');

p('Today I will correct what is negative, protect what is good, create positivity, and prevent what is bad.');


p('I can\u2019t do this alone. You are the infinite source of wisdom. You bring clarity to my life and energy to my day. You hold us up when we have nothing left.');

p('I have Faith in you Jesus that even when I stumble You will raise me up and I will take accountability.');

p('Grant me the wisdom to love and build for the people, for the kingdom shall be theirs. I am an instrument for Your plans, O Lord. Thank You Jesus for another day.');

// Amen
doc.moveDown(0.5);
doc.fontSize(14).fillColor('#333333').font('Times-Bold').text('Amen.', { align: 'center', characterSpacing: 3 });
doc.font('Times-Roman');

// Footer
const bottomY = doc.page.height - doc.page.margins.bottom - 10;
doc.fontSize(8).fillColor('#bbbbbb').text(
  'A prayer born from tested belief \u2014 assembled March 2, 2026',
  doc.page.margins.left,
  bottomY,
  { align: 'center', width: doc.page.width - doc.page.margins.left - doc.page.margins.right }
);

doc.end();
console.log('prayer.pdf created');
