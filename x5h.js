// Prints pictures straight to the X5h Bluetooth printer from Chrome on a computer, without the Tiny Print app.
// Printer commands: public "cat printer" notes (CC0) by NaitLee, Cat-Printer and kitty-printer.
const X5h = (() => {
  const WIDTH = 384, BLOCK = 40, AHEAD = 3; // dots across; rows between two checks; most blocks the printer may hold
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let device, tx, answers = 0, flags = 0;
  const check = bytes => { let c = 0; for (const b of bytes) { c ^= b; for (let i = 0; i < 8; i++) c = c & 128 ? (c << 1 ^ 7) & 255 : c << 1; } return c; };
  const cmd = (code, data) => [0x51, 0x78, code, 0, data.length & 255, data.length >> 8, ...data, check(data), 0xff];
  const ask = () => cmd(0xa3, [0]); // the printer answers this only once everything before it is printed
  const START = [ask(), [0x51, 0x78, 0xbc, 0, 1, 2, 1, 0x2d, 0xff], cmd(0xa4, [0x32]), cmd(0xbd, [32]), cmd(0xaf, [24000 & 255, 24000 >> 8]),
    cmd(0xbe, [1]), cmd(0xa9, [0]), cmd(0xa6, [0xaa, 0x55, 0x17, 0x38, 0x44, 0x5f, 0x5f, 0x5f, 0x44, 0x38, 0x2c])];
  const END = [cmd(0xa6, [0xaa, 0x55, 0x17, 0, 0, 0, 0, 0, 0, 0, 0x17]), cmd(0xbd, [8]), cmd(0xa1, [100, 0]), ask()];
  const trouble = () => flags & 1 ? 'The printer is out of paper.' : flags & 2 ? 'The printer cover is open.' : flags & 4 ? 'The printer is too hot. Let it rest for a minute.' : flags & 8 ? 'The printer battery is low.' : '';

  async function connect() {
    if (!device) {
      device = await navigator.bluetooth.requestDevice({ filters: [{ namePrefix: 'X5h' }, { services: [0xaf30] }], optionalServices: [0xae30] });
      device.addEventListener('gattserverdisconnected', () => { tx = null; });
    }
    if (tx && device.gatt.connected) return;
    const service = await (await device.gatt.connect()).getPrimaryService(0xae30), rx = await service.getCharacteristic(0xae02);
    rx.addEventListener('characteristicvaluechanged', e => {
      const v = e.target.value, d = new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
      for (let i = 0; i + 8 <= d.length && d[i] === 0x51 && d[i + 1] === 0x78; i += 8 + d[i + 4] + d[i + 5] * 256) {
        if (d[i + 2] === 0xa3 || d[i + 2] === 0xae) flags = d[i + 6];
        if (d[i + 2] === 0xa3) answers++;
      }
    });
    await rx.startNotifications();
    tx = await service.getCharacteristic(0xae01);
  }
  // One picture as printer rows, black or white only.
  function rowsOf(canvas) {
    const h = Math.round(canvas.height * WIDTH / canvas.width), c = document.createElement('canvas');
    c.width = WIDTH; c.height = h;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, WIDTH, h); x.imageSmoothingQuality = 'high'; x.drawImage(canvas, 0, 0, WIDTH, h);
    const d = x.getImageData(0, 0, WIDTH, h).data, rows = [];
    for (let y = 0; y < h; y++) {
      const row = new Array(48).fill(0);
      for (let i = 0; i < WIDTH; i++) { const p = (y * WIDTH + i) * 4; if (d[p] * .3 + d[p + 1] * .59 + d[p + 2] * .11 < 170) row[i >> 3] |= 1 << (i & 7); }
      rows.push(row);
    }
    return rows;
  }
  const blank = n => Array.from({ length: n }, () => new Array(48).fill(0));
  const cut = [...blank(40), ...Array.from({ length: 2 }, () => new Array(48).fill(0x0f)), ...blank(40)]; // dashed line to tear along

  async function send(packets) { // at most 180 bytes at a time, never splitting a command
    let now = [];
    const go = async () => {
      for (let t = 0; flags & 16 && t < 150; t++) await sleep(100); // the printer asked for a pause
      if (!tx) throw new Error('The printer disconnected.');
      await tx.writeValueWithoutResponse(Uint8Array.from(now)); await sleep(X5h.gap); now = [];
    };
    for (const p of packets) { if (now.length + p.length > 180) await go(); now.push(...p); }
    if (now.length) await go();
  }
  // Prints all the pictures in one go. tell(number of the receipt being printed) is called along the way.
  async function print(canvases, tell = () => {}) {
    await connect();
    const rows = [], ends = [];
    canvases.forEach((c, i) => { if (i) rows.push(...cut); rows.push(...rowsOf(c)); ends.push(rows.length); });
    answers = 0; flags = 0;
    let asked = 0;
    const until = async need => {
      for (let t = 0; answers < need; t++) {
        if (!tx) throw new Error('The printer disconnected.');
        if (t > X5h.patience) { if (trouble()) throw new Error(trouble()); if (!answers) throw new Error('The printer is not answering.'); asked -= need - answers; return; }
        await sleep(10);
      }
      if (flags & 7) throw new Error(trouble());
    };
    await send(START); asked++;
    for (let y = 0; y < rows.length; y += BLOCK) {
      await until(asked - AHEAD + 1);
      await send([...rows.slice(y, y + BLOCK).map(r => cmd(0xa2, r)), ask()]); asked++;
      tell(ends.findIndex(e => y < e) + 1);
    }
    await send(END); asked++;
    await until(asked);
  }
  return { print, gap: 20, patience: 800 };
})();
