/* Anggun Pesona receipt: draws a receipt as a picture, for the Track page and the /receipts page. */
const RECEIPT_URL = 'https://script.google.com/macros/s/AKfycbxn_9T9pIL3OUu2GHmMIIRX8ZrlY5rixYi3Ew5ddNaKkZeSxhOSG7DMyRNaph4fOqgw3w/exec'; // the receipts web app

async function receiptAsk(body) {
  const res = await fetch(RECEIPT_URL, { method: 'POST', body: JSON.stringify(body) });
  if (!res.ok) throw new Error('Could not connect');
  return res.json();
}

let receiptArt; // fonts and pictures, fetched once, only when a receipt is opened
function loadReceiptArt() {
  if (receiptArt) return receiptArt;
  const picture = name => new Promise((done, fail) => {
    const i = new Image(); i.onload = () => done(i); i.onerror = () => fail(new Error('Could not load the receipt design'));
    i.src = '/receipt-art/' + name;
  });
  const fonts = new Promise(done => {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.onload = link.onerror = done;
    link.href = 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=DM+Sans:wght@500;700&display=swap';
    document.head.appendChild(link);
  }).then(() => Promise.all(['40px "Pinyon Script"', '500 20px "DM Sans"', '700 20px "DM Sans"'].map(f => document.fonts.load(f)))).catch(() => {});
  receiptArt = Promise.all([picture('logo_wine.png'), picture('logo_black.png'), picture('seal.png'), picture('paper.jpg'), picture('winepaper.jpg'), fonts])
    .then(([logo, logoBlack, seal, paper, wine]) => ({ logo, logoBlack, seal, paper, wine }));
  receiptArt.catch(() => { receiptArt = null; });
  return receiptArt;
}

// forPrint: plain black, 768 px wide = the 48mm a 58mm printer prints. Otherwise: the wine postcard with the wax seal.
async function drawReceipt(r, d, forPrint) {
  const art = await loadReceiptArt();
  const W = 372, ink = forPrint ? '#000' : '#5E1A1F', sans = '"DM Sans", Arial, sans-serif', script = '"Pinyon Script", cursive';
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w * 2); c.height = Math.round(h * 2); const x = c.getContext('2d'); x.scale(2, 2); return [c, x]; };
  const [body, x] = canvas(W + 12, 1000 + r.items.length * 220); // everything is written here first, to learn its height
  x.translate(6, 10); x.fillStyle = x.strokeStyle = ink; x.lineJoin = 'round';
  let y = 0;
  const font = (size, weight = 500, family = sans) => { x.font = `${weight} ${size}px ${family}`; };
  const width = str => x.measureText(str).width;
  const wrap = (str, room) => {
    const lines = [''];
    String(str).split(/\s+/).forEach(word => {
      while (width(word) > room) { // one very long word
        let n = word.length; while (n > 1 && width(word.slice(0, n)) > room) n--;
        lines.push(word.slice(0, n)); word = word.slice(n);
      }
      const last = lines[lines.length - 1], next = last ? last + ' ' + word : word;
      if (width(next) <= room) lines[lines.length - 1] = next; else lines.push(word);
    });
    return lines.filter(Boolean);
  };
  const pair = (left, right, bold) => {
    font(17.5); x.textAlign = 'left'; y += 29; x.fillText(left, 0, y);
    const room = W - width(left) - 16;
    font(17.5, bold ? 700 : 500); x.textAlign = 'right';
    wrap(right, room).forEach((line, i) => { if (i) y += 23; x.fillText(line, W, y); });
  };
  const rule = dashed => {
    y += 21; x.save(); x.globalAlpha = forPrint ? 1 : 0.7; x.lineWidth = 1.5; if (dashed) x.setLineDash([4, 3]);
    x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); x.restore(); y += 5;
  };
  const middle = str => { font(15); x.textAlign = 'center'; wrap(str, W).forEach(line => { y += 23; x.fillText(line, W / 2, y); }); };
  const heart = (cx, cy, k) => {
    x.beginPath(); x.moveTo(cx, cy + 7 * k);
    x.bezierCurveTo(cx - 14 * k, cy - 3 * k, cx - 7 * k, cy - 12 * k, cx, cy - 4 * k);
    x.bezierCurveTo(cx + 7 * k, cy - 12 * k, cx + 14 * k, cy - 3 * k, cx, cy + 7 * k); x.fill();
  };
  const money = n => 'B$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  const logo = forPrint ? art.logoBlack : art.logo, logoW = forPrint ? 190 : 170, logoH = logoW * logo.height / logo.width;
  x.drawImage(logo, forPrint ? (W - logoW) / 2 : 0, 0, logoW, logoH);
  y = logoH + 24; font(14); x.textAlign = 'left';
  const word = 'RECEIPT', gap = forPrint ? 4.5 : 2.5;
  let at = forPrint ? (W - [...word].reduce((n, ch) => n + width(ch) + gap, -gap)) / 2 : 1;
  [...word].forEach(ch => { x.fillText(ch, at, y); at += width(ch) + gap; });
  if (!forPrint) {
    x.save(); x.shadowColor = '#0006'; x.shadowBlur = 8; x.shadowOffsetY = 5;
    x.drawImage(art.seal, W - 106, -6, 112, 112 * art.seal.height / art.seal.width); x.restore();
    const dear = 'Dear ' + (r.name || 'anggun') + ',';
    font(60, 400, script); const size = Math.min(60, 60 * (W - 12) / width(dear));
    font(size, 400, script); x.textAlign = 'left'; y += 70; x.fillText(dear, 4, y); y += 10;
  }
  rule();
  pair('Receipt no.', r.receipt, true);
  pair('Date', r.issued, true);
  if (forPrint && r.orderNo) pair('Order no.', r.orderNo, true);
  if (forPrint && r.customer) pair('Anggun\u2019s name', r.customer, true);
  else if (forPrint) { // no name in the order sheet: a line to write it on
    pair('Anggun\u2019s name', ''); const from = width('Anggun\u2019s name') + 16; x.lineWidth = 1.5; x.beginPath(); x.moveTo(from, y + 2); x.lineTo(W, y + 2); x.stroke();
  }
  if (forPrint && r.refs && r.refs.length) pair('Payment ref', r.refs.join(', '), true);
  rule();
  r.items.forEach((i, n) => {
    if (n) y += 8;
    font(17.5); x.textAlign = 'right'; y += 29; x.fillText(money(i.price), W, y);
    const room = W - width(money(i.price)) - 18;
    x.textAlign = 'left'; font(17.5, 700);
    wrap(i.name, room).forEach((line, k) => { if (k) y += 23; x.fillText(line, 0, y); });
    font(15); if (i.detail) wrap(i.detail, room).forEach(line => { y += 22; x.fillText(line, 0, y); });
  });
  rule(true);
  pair('Total', money(r.total));
  pair('Paid' + (forPrint && r.method ? ' (' + r.method + ')' : ''), money(r.paid));
  const owing = r.balance > 0;
  y += 17; x.lineWidth = 1.8; x.beginPath(); x.roundRect(1, y, W - 2, 48, 7); x.stroke(); font(20, 700);
  if (owing) {
    x.textAlign = 'left'; x.fillText('Balance to pay', 14, y + 31); x.textAlign = 'right'; x.fillText(money(r.balance), W - 14, y + 31);
  } else { x.textAlign = 'center'; x.fillText('Fully paid', W / 2, y + 31); }
  y += 48;
  if (owing && forPrint) { // tick by hand if the balance is paid before pick-up
    x.lineWidth = 2; x.strokeRect(1, y + 11, 21, 21); font(17.5); x.textAlign = 'left'; x.fillText('Balance paid', 32, y + 28); y += 32;
  }
  const thanks = d['Thank-you line'];
  if (thanks) {
    font(28, 400, script);
    const size = Math.max(20, Math.min(28, 28 * (W - 30) / width(thanks)));
    font(size, 400, script); const lines = wrap(thanks, W - 28); y += 14; x.lineWidth = 0.5;
    lines.forEach((line, i) => {
      const last = i === lines.length - 1, w = width(line), from = (W - w - (last ? 24 : 0)) / 2;
      x.textAlign = 'left'; y += 30; x.fillText(line, from, y); if (forPrint) x.strokeText(line, from, y);
      if (last) heart(from + w + 15, y - 6, 0.95);
    });
    y += 6;
  }
  if (d.WhatsApp) middle('WhatsApp ' + d.WhatsApp);
  if (d.Instagram) middle(d.Instagram);
  if (d['Registration no.']) middle('Reg. no. ' + d['Registration no.']);
  y += 8;

  if (forPrint) {
    const [out, o] = canvas(W + 12, y + 40);
    o.fillStyle = '#fff'; o.fillRect(0, 0, W + 12, y + 40); o.drawImage(body, 0, 4, body.width / 2, body.height / 2);
    return out;
  }
  // Postcard: cream background, wine stamp with bitten edges, flower paper, then the writing
  const pw = W + 56, ph = y + 58, sw = pw + 92, sh = ph + 96, m = 30;
  const [out, o] = canvas(sw + m * 2, sh + m * 2);
  o.fillStyle = '#F6F3EC'; o.fillRect(0, 0, sw + m * 2, sh + m * 2); o.translate(m, m);
  const fill = (img, w, h) => { // the texture repeats upside down on long receipts, so the flowers never stretch
    const step = w * img.height / img.width;
    for (let i = 0; i * step < h; i++) { o.save(); if (i % 2) { o.translate(0, (i + 1) * step); o.scale(1, -1); } else o.translate(0, i * step); o.drawImage(img, 0, 0, w, step + 0.5); o.restore(); }
  };
  o.save(); o.beginPath(); o.rect(0, 0, sw, sh);
  const nx = 8, ny = Math.round(sh / 66), bite = (cx, cy) => { o.moveTo(cx + 18, cy); o.arc(cx, cy, 18, 0, Math.PI * 2); };
  o.clip(); fill(art.wine, sw, sh); o.restore();
  o.fillStyle = '#F6F3EC'; o.beginPath();
  for (let i = 0; i < nx; i++) { bite((i + 0.5) * sw / nx, 0); bite((i + 0.5) * sw / nx, sh); }
  for (let i = 0; i < ny; i++) { bite(0, (i + 0.5) * sh / ny); bite(sw, (i + 0.5) * sh / ny); }
  o.fill();
  o.save(); o.translate(46, 48); o.beginPath(); o.roundRect(0, 0, pw, ph, 10); o.clip(); fill(art.paper, pw, ph); o.restore();
  o.drawImage(body, 46 + 28 - 6, 48 + 16, body.width / 2, body.height / 2);
  return out;
}

const receiptFile = (canvas, name) => new Promise(done => canvas.toBlob(b => done(new File([b], name + '.png', { type: 'image/png' })), 'image/png'));
const onPhone = () => /iPhone|iPad|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent));

// Opens the phone's share sheet (save, print, WhatsApp). On a computer it downloads instead.
async function shareReceipts(files) {
  if (onPhone() && navigator.canShare && navigator.canShare({ files })) {
    try { await navigator.share({ files }); } catch (e) { if (e.name !== 'AbortError') throw e; }
    return;
  }
  files.forEach((f, i) => setTimeout(() => saveFile(f, f.name), i * 300));
}
function saveFile(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
