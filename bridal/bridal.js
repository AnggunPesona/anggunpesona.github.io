/* ============================================================
   💍 BRIDAL CATALOGUE  (/bridal)
   Data: Site Content sheet → tabs "BridalCatalogue" + "BridalNotes".
   One sheet row = one colour of a style. Rows with the same Brand +
   Style become one card with colour swatches.
   Falls back to bridal-data.js if the tabs can't be read.
   ============================================================ */
const BR_CATALOGUE_TAB = 'BridalCatalogue';
const BR_NOTES_TAB     = 'BridalNotes';

/* Shoe colour → swatch + colour family (add new colours here) */
const BR_COLOURS = {
  'Ivory':['#FFFDF2','White & Ivory'], 'White':['#FFFFFF','White & Ivory'], 'Off White':['#FAF5EA','White & Ivory'],
  'Nude':['#E3BFA0','Nude & Brown'], 'Beige':['#D9C2A3','Nude & Brown'], 'Almond':['#C8A27F','Nude & Brown'], 'Espresso':['#4B3226','Nude & Brown'],
  'Milk Tea':['#C8A687','Nude & Brown'], 'Taupe':['#9C8A7E','Nude & Brown'], 'Light Brown':['#A97C57','Nude & Brown'], 'Tanskin':['#C99A74','Nude & Brown'], 'Skintone':['#E0B898','Nude & Brown'], 'Cream':['#F6EBD3','White & Ivory'],
  'Nude Pink':['#E8B7A9','Blush & Pink'], 'Dusty Pink':['#D8A1A6','Blush & Pink'], 'Pink':['#F2A4BB','Blush & Pink'], 'Blush':['#F9C5C5','Blush & Pink'],
  'Champagne':['#E9D7B5','Champagne & Rose Gold'], 'Rose Gold':['#E2AE98','Champagne & Rose Gold'], 'Gold':['#C9A96E','Champagne & Rose Gold'],
  'Silver':['#C9CCD1','Silver'], 'Grey':['#9A9A9A','Silver'],
  'Black':['#1C1C1C','Black'],
  'Lilac':['#C8B6E2','Colour Pop'], 'Olive':['#7A7A45','Colour Pop'], 'Maroon':['#6B0F1A','Colour Pop'], 'Orange':['#E8792E','Colour Pop'], 'Burgundy':['#800020','Colour Pop'],
};
const BR_FAMILIES = ['White & Ivory','Nude & Brown','Blush & Pink','Champagne & Rose Gold','Silver','Black','Colour Pop'];

/* Wedding theme colour → shoe colours that pair well (Anggun's styling picks — edit freely) */
const BR_THEMES = [
  { name:'Classic White',       dots:['#FFFFFF','#F3EBDD','#C9CCD1'], pairs:['Ivory','White','Off White','Cream','Silver','Champagne'] },
  { name:'Sage & Emerald',      dots:['#A9BFA2','#2E6B4F','#F3EBDD'], pairs:['Ivory','Off White','Nude','Champagne','Olive'] },
  { name:'Blush & Dusty Rose',  dots:['#F4C9C9','#D8A1A6','#FFFDF2'], pairs:['Nude Pink','Dusty Pink','Rose Gold','Ivory','Nude'] },
  { name:'Maroon & Burgundy',   dots:['#6B0F1A','#9C2A3A','#E9D7B5'], pairs:['Champagne','Nude','Ivory','Maroon','Black'] },
  { name:'Navy & Royal Blue',   dots:['#1B2A4A','#3355AA','#C9CCD1'], pairs:['Silver','Ivory','White','Nude'] },
  { name:'Lilac & Lavender',    dots:['#C8B6E2','#9E86C8','#FFFFFF'], pairs:['Lilac','Silver','Ivory','White'] },
  { name:'Gold & Champagne',    dots:['#C9A96E','#E9D7B5','#FFFDF2'], pairs:['Champagne','Rose Gold','Ivory','Nude','Beige'] },
  { name:'Black & Monochrome',  dots:['#1C1C1C','#FFFFFF','#9A9A9A'], pairs:['Black','Silver','White'] },
  { name:'Earthy & Mocha',      dots:['#4B3226','#C8A27F','#D9C2A3'], pairs:['Espresso','Almond','Beige','Milk Tea','Light Brown','Taupe','Nude'] },
  { name:'Bold & Bright',       dots:['#E8792E','#F2C14E','#6B0F1A'], pairs:['Orange','Maroon','Olive','Nude'] },
];
const BR_LOOKS = ['Clean & Classic','Satin','Lace & Florals','Crystals & Sparkle','Pearls & Beads','Bows & Brooches','Sheer & Mesh','Open Toe'];
const BR_SILS  = ['Pumps','Mary Janes','Slingbacks','Ankle Straps','Sandals','Mules','Flats','Heels'];
const BR_HEELS = [
  { k:'Flat',          test:h => h !== null && h < 2 },
  { k:'Low · up to 5 cm', test:h => h !== null && h >= 2 && h <= 5.2 },
  { k:'Mid · 5.5–6.5 cm', test:h => h !== null && h > 5.2 && h <= 6.6 },
  { k:'High · 7 cm+',   test:h => h !== null && h > 6.6 },
];
const BR_BUDGETS = [
  { k:'Under B$40', test:p => p < 40 },
  { k:'B$40–60',    test:p => p >= 40 && p <= 60 },
  { k:'B$61–90',    test:p => p > 60 && p <= 90 },
  { k:'B$91+',      test:p => p > 90 },
];
const BR_SIZES = ['35','36','37','38','39','40','41','42'];
/* Full size run per brand: a size in the run that is missing from a colour's Sizes cell shows crossed out.
   Sheet: Sizes = what is in stock for THAT colour, or "Sold out" when nothing is left. */
const BR_RUNS = {
  'My Ballerine': BR_SIZES, 'Rico Rinaldi': BR_SIZES,
  'Machino': ['35','36','37','38','39','40','41'],
  'Happy2u': ['36','37','38','39','40','41'],
  'Wanzar': ['35','36','37','38','39','40'],
};

let brStyles = [], brNotes = [];
const brF = { q:'', theme:'', fam:[], look:[], sil:[], heel:[], budget:[], brand:[], size:'', wide:false, sort:'featured' };

/* ---------- helpers ---------- */
const brEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brList = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);
const brNum = s => { const n = parseFloat(String(s ?? '').replace(/[^0-9.]/g, '')); return isNaN(n) ? null : n; };
const brSwatch = c => (BR_COLOURS[c] || ['#ddd'])[0];
const brFamily = c => (BR_COLOURS[c] || [null, 'Colour Pop'])[1];
function brPhoto(u, w) {
  let url = (typeof driveUrl === 'function') ? driveUrl(u) : (u || '');
  if (/\/cdn\/shop\/files\//.test(url)) url = url.replace(/([?&])width=\d+/, '$1').replace(/[?&]$/, '') + (url.includes('?') ? '&' : '?') + 'width=' + (w || 720);
  return url;
}
const brThumb = u => /width=\d+/.test(u) ? u.replace(/width=\d+/, 'width=200') : u;

function brGroup(rows) {
  const map = new Map();
  rows.forEach(r => {
    const style = (r['Style'] || '').trim(); if (!style) return;
    const brand = (r['Brand'] || '').trim();
    const key = brand + '|' + style;
    if (!map.has(key)) map.set(key, {
      key, brand, style, slug: slugify(brand + ' ' + style),
      sil: (r['Silhouette'] || 'Heels').trim(),
      heelCm: brNum(r['Heel (cm)']), heel: r['Heel'] || '', toe: r['Toe'] || '', upper: r['Upper'] || '',
      looks: brList(r['Look']), fit: (r['Fit'] || 'Normal').trim(),
      fitNote: r['Fit Note'] || '', variants: [],
    });
    const s = map.get(key);
    const photos = brList(r['Photo URL']).map(u => brPhoto(u));
    const sizes = /sold\s*out/i.test(r['Sizes'] || '') ? [] : (brList(r['Sizes']).length ? brList(r['Sizes']) : (BR_RUNS[brand] || BR_SIZES).slice());
    s.variants.push({ sizes, colour: (r['Colour'] || '').trim(), price: brNum(r['Price (BND)']), photos, photo: photos[0] || '', tag: (r['Tag'] || '').trim() });
  });
  return [...map.values()].map((s, i) => {
    s.order = i;
    s.sizes = [...new Set(s.variants.flatMap(v => v.sizes))].sort((a, b) => parseFloat(a) - parseFloat(b));   // in stock in any colour
    s.run = [...new Set([...(BR_RUNS[s.brand] || []), ...s.sizes])].sort((a, b) => parseFloat(a) - parseFloat(b));
    const prices = s.variants.map(v => v.price).filter(p => p !== null);
    s.minPrice = prices.length ? Math.min(...prices) : null;
    s.tags = [...new Set(s.variants.map(v => v.tag).filter(Boolean))];
    return s;
  });
}

/* ---------- load ---------- */
async function loadBridal() {
  let rows = null, notes = null;
  if (CONFIG.CONTENT_SHEET_ID && !CONFIG.DEMO_MODE) {
    try {
      const r = await fetchSheetByName(CONFIG.CONTENT_SHEET_ID, BR_CATALOGUE_TAB);
      // gviz returns the FIRST tab when a name doesn't exist — only trust it if it has our columns
      if (r.length && 'Style' in r[0] && 'Colour' in r[0]) rows = r;
    } catch (e) { console.warn('Bridal catalogue tab not loaded:', e); }
    try {
      const n = await fetchSheetByName(CONFIG.CONTENT_SHEET_ID, BR_NOTES_TAB);
      if (n.length && 'Note' in n[0] && 'Title' in n[0]) notes = n;
    } catch (e) { console.warn('Bridal notes tab not loaded:', e); }
  }
  brStyles = brGroup(rows || BRIDAL_FALLBACK);
  brNotes  = (notes || BRIDAL_NOTES_FALLBACK).filter(n => (n['Note'] || '').trim());
  document.getElementById('br-loading').style.display = 'none';
  renderBrFilters(); renderBridal();
}

/* ---------- in-stock bridal strip ---------- */
async function loadBridalInstocks() {
  const $wrap = document.getElementById('br-instock'), $track = document.getElementById('br-instock-track');
  if (!$wrap || !CONFIG.INSTOCK_SHEET_ID || CONFIG.DEMO_MODE) return;
  try {
    const rows = await fetchSheet(CONFIG.INSTOCK_SHEET_ID, CONFIG.INSTOCK_SHEET_GID);
    const items = rows.filter(r => /bridal/i.test(r['Category'] || '') && (r['Product Name'] || '').trim());
    if (!items.length) return;
    const BR_STRIP_MIN = 3;   // show the big "Ready now" strip only once there are this many bridal pairs in stock
    if (items.length < BR_STRIP_MIN) {
      const $pill = document.getElementById('br-instock-pill');
      const names = items.map(r => r['Product Name'].trim());
      const href = items.length === 1 ? `/instocks?product=${encodeURIComponent(slugify(names[0]))}` : '/instocks';
      $pill.innerHTML = `<a href="${href}">✦ Need it sooner? <b>${items.length === 1 ? brEsc(names[0]) + (brList(items[0]['Sizes']).length ? ' (EU ' + brEsc(brList(items[0]['Sizes']).join(', ')) + ')' : '') : items.length + ' bridal pairs'}</b> ${items.length === 1 ? 'is' : 'are'} ready in stock now →</a>`;
      $pill.style.display = '';
      return;
    }
    $track.innerHTML = items.map(r => {
      const name = r['Product Name'].trim();
      const photo = driveUrl(brList(r['Photo URL'])[0] || '');
      const sizes = brList(r['Sizes']);
      return `<a class="br-is-card" href="/instocks?product=${encodeURIComponent(slugify(name))}">
        <div class="br-is-img">${photo ? `<img src="${brEsc(photo)}" alt="" loading="lazy" onerror="this.replaceWith('👠')">` : '👠'}</div>
        <div class="br-is-body">
          <div class="br-is-brand">${brEsc(r['Brand'] || '')}</div>
          <div class="br-is-name">${brEsc(name)}</div>
          <div class="br-is-meta">${r['Colors'] ? brEsc(r['Colors']) + ' · ' : ''}${sizes.length ? 'EU ' + brEsc(sizes.join(', ')) : ''}</div>
          <div class="br-is-price">${r['Price (BND)'] ? CONFIG.CURRENCY + brEsc(r['Price (BND)']) : ''} <span>Ready now →</span></div>
        </div></a>`;
    }).join('');
    document.getElementById('br-instock-count').textContent = items.length === 1 ? '1 pair' : items.length + ' pairs';
    $wrap.style.display = 'block';
  } catch (e) { console.warn('In-stock bridal not loaded:', e); }
}

/* ---------- tips (BridalNotes tab) ----------
   Each tip shows only on the pairs it is about, inside the pair's pop-up.
   "Show On" column: words to look for in the pair's style, material, look, width or heel
   (e.g. "satin, suede" · "pumps" · "high heel" · "standard width"). Blank = every pair, "none" = hidden.
   Tips with a Brand are sizing tips: they show only if the pair has no Fit Note of its own. */
function brTipsFor(s) {
  const about = [s.sil, s.upper, s.looks.join(' '), /wide/i.test(s.fit) ? 'wide fit' : 'standard width',
    s.heelCm !== null && s.heelCm > 6 ? 'high heel' : ''].join(' ').toLowerCase();
  return brNotes.filter(n => {
    const brand = (n['Brand'] || '').trim(), on = brList((n['Show On'] || '').toLowerCase());
    if (brand && (brand !== s.brand || s.fitNote)) return false;
    return !on.length || on.some(w => about.includes(w));
  });
}
function brTipsHtml(s) {
  const tips = brTipsFor(s); if (!tips.length) return '';
  return `<div class="br-m-label">Good to know for this pair</div>
      <div class="br-tips">${tips.map(n => `<details class="br-tip">
        <summary><span class="br-note-ic">${brEsc(n['Icon'] || '✦')}</span>${brEsc(n['Title'] || '')}</summary>
        <p>${brEsc(n['Note'])}</p>
      </details>`).join('')}</div>`;
}

/* ---------- filters ---------- */
function brToggle(group, v) {
  if (group === 'theme') brF.theme = brF.theme === v ? '' : v;
  else if (group === 'size') brF.size = brF.size === v ? '' : v;
  else { const a = brF[group], i = a.indexOf(v); i >= 0 ? a.splice(i, 1) : a.push(v); }
  renderBrFilters(); renderBridal();
}
function brSetWide(on) { brF.wide = on; renderBrFilters(); renderBridal(); }
function brSetSort(v) { brF.sort = v; renderBridal(); }
/* search box: every word must appear in the brand, style name, look, upper, toe, heel or colour */
function brSetSearch(v) {
  brF.q = (v || '').trim().toLowerCase();
  const $x = document.getElementById('br-search-x'); if ($x) $x.style.display = brF.q ? '' : 'none';
  renderBridal();
}
function brClearSearch() { const $i = document.getElementById('br-search'); if ($i) { $i.value = ''; $i.focus(); } brSetSearch(''); }
function brClear() {
  Object.assign(brF, { q:'', theme:'', fam:[], look:[], sil:[], heel:[], budget:[], brand:[], size:'', wide:false });
  const $i = document.getElementById('br-search'); if ($i) $i.value = '';
  const $x = document.getElementById('br-search-x'); if ($x) $x.style.display = 'none';
  renderBrFilters(); renderBridal();
}
function brChips(group, values, sel, labelFn) {
  return values.map(v => `<button type="button" class="fchip${sel.includes(v) ? ' on' : ''}" data-g="${group}" data-v="${brEsc(v)}" onclick="brToggle(this.dataset.g,this.dataset.v)">${labelFn ? labelFn(v) : brEsc(v)}</button>`).join('');
}
function renderBrFilters() {
  const present = new Set(brStyles.flatMap(s => s.variants.map(v => brFamily(v.colour))));
  const looks = BR_LOOKS.filter(l => brStyles.some(s => s.looks.includes(l)));
  const sils = BR_SILS.filter(x => brStyles.some(s => s.sil === x));
  const brands = [...new Set(brStyles.map(s => s.brand))];
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  set('br-theme-chips', BR_THEMES.map(t => `<button type="button" class="br-theme${brF.theme === t.name ? ' on' : ''}" data-v="${brEsc(t.name)}" onclick="brToggle('theme',this.dataset.v)">
      <span class="br-dots">${t.dots.map(d => `<i style="background:${d}"></i>`).join('')}</span>${brEsc(t.name)}</button>`).join(''));
  const th = BR_THEMES.find(t => t.name === brF.theme);
  const $hint = document.getElementById('br-theme-hint');
  if ($hint) $hint.innerHTML = th ? `✦ For a <b>${brEsc(th.name)}</b> wedding we'd pair: ${th.pairs.map(c => `<span class="br-pair"><i style="background:${brSwatch(c)}"></i>${brEsc(c)}</span>`).join('')}` : 'Tap your wedding colours and we\'ll show the shoe shades that pair best.';

  set('br-fam-chips', brChips('fam', BR_FAMILIES.filter(f => present.has(f)), brF.fam, f => {
    const sw = Object.entries(BR_COLOURS).find(([, v]) => v[1] === f);
    return `<i class="br-sw" style="background:${sw ? sw[1][0] : '#ddd'}"></i>${brEsc(f)}`;
  }));
  set('br-look-chips', brChips('look', looks, brF.look));
  set('br-sil-chips', brChips('sil', sils, brF.sil));
  set('br-heel-chips', brChips('heel', BR_HEELS.map(h => h.k).filter(k => brStyles.some(s => BR_HEELS.find(h => h.k === k).test(s.heelCm))), brF.heel));
  set('br-budget-chips', brChips('budget', BR_BUDGETS.map(b => b.k).filter(k => brStyles.some(s => s.variants.some(v => v.price !== null && BR_BUDGETS.find(b => b.k === k).test(v.price)))), brF.budget));
  set('br-size-chips', brChips('size', BR_SIZES, brF.size ? [brF.size] : []));
  set('br-brand-chips', brChips('brand', brands, brF.brand));
  const $brandRow = document.getElementById('br-brand-row'); if ($brandRow) $brandRow.style.display = brands.length > 1 ? '' : 'none';
  const $wide = document.getElementById('br-wide'); if ($wide) $wide.checked = brF.wide;
  const $wideRow = document.getElementById('br-wide-row'); if ($wideRow) $wideRow.style.display = brStyles.some(s => /wide/i.test(s.fit)) ? '' : 'none';

  const n = (brF.theme ? 1 : 0) + brF.fam.length + brF.look.length + brF.sil.length + brF.heel.length + brF.budget.length + brF.brand.length + (brF.size ? 1 : 0) + (brF.wide ? 1 : 0);
  const $c = document.getElementById('br-filter-count'); if ($c) { $c.textContent = n; $c.style.display = n ? '' : 'none'; }
  const $clr = document.getElementById('br-clear'); if ($clr) $clr.style.display = n ? '' : 'none';
}

/* which colours of a style survive the colour-type filters */
function brMatchingVariants(s) {
  const th = BR_THEMES.find(t => t.name === brF.theme);
  const rank = v => th ? th.pairs.indexOf(v.colour) : 0;
  const terms = brF.q ? brF.q.split(/\s+/) : [];
  const base = terms.length ? [s.brand, s.style, s.sil, s.heel, s.toe, s.upper, s.looks.join(' '), s.fit].join(' ').toLowerCase() : '';
  return s.variants.slice().sort((a, b) => rank(a) - rank(b)).filter(v =>
    (!terms.length || terms.every(t => (base + ' ' + v.colour.toLowerCase() + ' ' + brFamily(v.colour).toLowerCase()).includes(t))) &&
    (!th || th.pairs.includes(v.colour)) &&
    (!brF.fam.length || brF.fam.includes(brFamily(v.colour))) &&
    (!brF.size || v.sizes.includes(brF.size)) &&
    (!brF.budget.length || (v.price !== null && brF.budget.some(k => BR_BUDGETS.find(b => b.k === k).test(v.price)))));
}
function brFiltered() {
  let list = brStyles.filter(s =>
    brMatchingVariants(s).length &&
    (!brF.look.length || brF.look.some(l => s.looks.includes(l))) &&
    (!brF.sil.length || brF.sil.includes(s.sil)) &&
    (!brF.heel.length || brF.heel.some(k => BR_HEELS.find(h => h.k === k).test(s.heelCm))) &&
    (!brF.brand.length || brF.brand.includes(s.brand)) &&
    (!brF.size || s.sizes.includes(brF.size)) &&
    (!brF.wide || /wide/i.test(s.fit)));
  const P = s => { const p = brMatchingVariants(s).map(v => v.price).filter(x => x !== null); return p.length ? Math.min(...p) : 9999; };
  if (brF.sort === 'price-asc')  list = list.slice().sort((a, b) => P(a) - P(b));
  if (brF.sort === 'price-desc') list = list.slice().sort((a, b) => P(b) - P(a));
  if (brF.sort === 'heel-asc')   list = list.slice().sort((a, b) => (a.heelCm ?? 99) - (b.heelCm ?? 99));
  return list;
}

/* ---------- grid ---------- */
function renderBridal() {
  const list = brFiltered();
  const $g = document.getElementById('br-grid'), $e = document.getElementById('br-empty'), $r = document.getElementById('br-result');
  $r.innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'style' : 'styles'}${list.length !== brStyles.length ? ` of ${brStyles.length}` : ''} · all in EU 35–42 unless noted`;
  $e.style.display = list.length ? 'none' : 'block';
  $g.innerHTML = list.map(s => {
    const vs = brMatchingVariants(s), v = vs.find(x => x.sizes.length) || vs[0];
    const prices = vs.map(x => x.price).filter(x => x !== null);
    const min = prices.length ? Math.min(...prices) : null, max = prices.length ? Math.max(...prices) : null;
    const nTips = brTipsFor(s).length;
    const tag = s.tags.find(t => !/sale/i.test(t)) || (vs.some(x => /sale/i.test(x.tag)) ? 'Sale' : '');
    return `<article class="br-card${s.sizes.length ? '' : ' br-soldout'}" onclick="openBrModal('${s.slug}','${brEsc(v.colour)}')" tabindex="0" onkeydown="if(event.key==='Enter')this.click()">
      ${tag ? `<span class="br-tag${/sale/i.test(tag) ? ' sale' : ''}">${brEsc(tag)}</span>` : ''}
      <div class="br-img"><img src="${brEsc(v.photo)}" alt="${brEsc(s.style + ' in ' + v.colour)}" loading="lazy" onerror="this.parentNode.classList.add('noimg')">${v.photos[1] ? `<img class="br-img-alt" src="${brEsc(v.photos[1])}" alt="" loading="lazy" onerror="this.remove()">` : ''}${v.photos.length > 1 ? `<span class="br-photo-count">📷 ${v.photos.length}</span>` : ''}</div>
      <div class="br-body">
        <div class="br-brand">${brEsc(s.brand)} · ${brEsc(s.sil)}</div>
        <div class="br-name">${brEsc(s.style)}</div>
        <div class="br-swatches">${s.variants.map(x => `<i title="${brEsc(x.colour)}" class="${vs.includes(x) ? '' : 'dim'}" style="background:${brSwatch(x.colour)}"></i>`).join('')}<span>${s.variants.length > 1 ? s.variants.length + ' colours' : brEsc(s.variants[0].colour)}</span></div>
        <div class="br-meta">${s.heelCm !== null ? `👠 ${brEsc(s.heel || s.heelCm + ' cm')}` : ''}${/wide/i.test(s.fit) ? ' · Wide fit' : ''}</div>
        ${s.fitNote ? `<div class="br-fit">📏 ${brEsc(s.fitNote.split('—')[0].trim())}</div>` : ''}
        <div class="br-price">${min !== null ? CONFIG.CURRENCY + min + (max !== min ? '–' + max : '') : 'Ask us'}${s.sizes.length ? '' : ' <span class="br-so">Sold out for now</span>'}${nTips ? `<span class="br-tipcount">💡 ${nTips} ${nTips === 1 ? 'tip' : 'tips'}</span>` : ''}</div>
      </div></article>`;
  }).join('');
}

/* ---------- quick view ---------- */
let brCur = null, brCurV = null, brImg = 0;
function openBrModal(slug, colour) {
  brCur = brStyles.find(s => s.slug === slug); if (!brCur) return;
  brCurV = brCur.variants.find(v => v.colour === colour) || brCur.variants[0];
  brImg = 0;
  renderBrModal();
  document.getElementById('br-modal').classList.add('open');
  document.getElementById('br-modal-back').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeBrModal() {
  document.getElementById('br-modal').classList.remove('open');
  document.getElementById('br-modal-back').classList.remove('open');
  document.body.style.overflow = '';
}
function brPickColour(c) { brCurV = brCur.variants.find(v => v.colour === c) || brCurV; brImg = 0; renderBrModal(); }
function brShowImg(i) {
  const n = brCurV.photos.length; if (!n) return;
  brImg = (i + n) % n;
  const main = document.getElementById('br-m-main'); if (main) main.src = brCurV.photos[brImg];
  document.querySelectorAll('.br-m-thumbs button').forEach((b, k) => b.classList.toggle('on', k === brImg));
  const c = document.getElementById('br-m-counter'); if (c) c.textContent = `${brImg + 1} / ${n}`;
}
let brTouchX = null;
function brTouchStart(e) { brTouchX = e.touches[0].clientX; }
function brTouchEnd(e) { if (brTouchX === null) return; const dx = e.changedTouches[0].clientX - brTouchX; if (Math.abs(dx) > 40) brShowImg(brImg + (dx < 0 ? 1 : -1)); brTouchX = null; }
function renderBrModal() {
  const s = brCur, v = brCurV;
  const sizeSel = document.getElementById('br-m-size'); const keepSize = sizeSel ? sizeSel.value : '';
  const rows = [['Style', s.sil], ['Heel', s.heel], ['Toe', s.toe], ['Upper', s.upper], ['Fit', /wide/i.test(s.fit) ? 'Wide fit' : 'Standard width']].filter(r => r[1]);
  document.getElementById('br-modal-body').innerHTML = `
    <div class="br-m-gallery">
      <div class="br-m-img" ontouchstart="brTouchStart(event)" ontouchend="brTouchEnd(event)">
        <img id="br-m-main" src="${brEsc(v.photos[brImg] || v.photo)}" alt="${brEsc(s.style + ' in ' + v.colour)}" onerror="this.parentNode.classList.add('noimg')">
        ${v.photos.length > 1 ? `<button type="button" class="br-m-arrow prev" onclick="brShowImg(brImg-1)" aria-label="Previous photo">‹</button><button type="button" class="br-m-arrow next" onclick="brShowImg(brImg+1)" aria-label="Next photo">›</button><span class="br-m-counter" id="br-m-counter">${brImg + 1} / ${v.photos.length}</span>` : ''}
      </div>
      ${v.photos.length > 1 ? `<div class="br-m-thumbs">${v.photos.map((u, k) => `<button type="button" class="${k === brImg ? 'on' : ''}" onclick="brShowImg(${k})" aria-label="Photo ${k + 1}"><img src="${brEsc(brThumb(u))}" alt="" loading="lazy" onerror="this.parentNode.remove()"></button>`).join('')}</div>` : ''}
    </div>
    <div class="br-m-info">
      <div class="br-brand">${brEsc(s.brand)}</div>
      <h2>${brEsc(s.style)}</h2>
      <div class="br-m-price">${v.price !== null ? CONFIG.CURRENCY + v.price : 'Ask us for the price'}${/sale/i.test(v.tag) ? ' <span class="br-tag sale inline">Sale</span>' : ''}</div>
      ${/sale/i.test(v.tag) ? '<div class="br-m-small">Brand sale price — may change once the sale ends.</div>' : ''}
      <div class="br-m-label">Colour · <b>${brEsc(v.colour)}</b></div>
      <div class="br-m-swatches">${s.variants.map(x => `<button type="button" class="${x === v ? 'on' : ''}${x.sizes.length ? '' : ' so'}" title="${brEsc(x.colour)}${x.sizes.length ? '' : ' (sold out)'}" data-c="${brEsc(x.colour)}" onclick="brPickColour(this.dataset.c)"><i style="background:${brSwatch(x.colour)}"></i>${brEsc(x.colour)}</button>`).join('')}</div>
      <table class="br-m-specs">${rows.map(r => `<tr><th>${r[0]}</th><td>${brEsc(r[1])}</td></tr>`).join('')}
        <tr><th>Sizes (EU)</th><td class="br-szs">${s.run.map(z => v.sizes.includes(z) ? `<span>${brEsc(z)}</span>` : `<s title="Sold out at the brand" aria-label="${brEsc(z)} sold out">${brEsc(z)}</s>`).join('')}${v.sizes.length ? '' : `<em>${brEsc(v.colour)} is sold out for now</em>`}</td></tr></table>
      ${s.fitNote ? `<div class="br-m-fit"><b>📏 Sizing:</b> ${brEsc(s.fitNote)}<br><span>Tell us your usual size and foot length (cm) and we'll double-check for you.</span></div>` : ''}
      ${brTipsHtml(s)}
      <label class="br-m-label" for="br-m-size">Your size (EU)</label>
      <select id="br-m-size" class="filter-select"><option value="">Not sure yet — help me</option>${v.sizes.map(z => `<option${z === (keepSize || brF.size) ? ' selected' : ''}>${z}</option>`).join('')}</select>
      <a class="btn btn-whatsapp br-m-cta" href="#" onclick="return brEnquire()">💍 Enquire on WhatsApp</a>
      <div class="br-m-small">Pre-order · ETA about 2–3 weeks · availability confirmed when you order</div>
    </div>`;
}
function brEnquire() {
  const s = brCur, v = brCurV, size = document.getElementById('br-m-size').value;
  const msg = `Hi Anggun Pesona! 💍 I'm a bride-to-be and I'm interested in the ${s.brand} ${s.style} in ${v.colour}` +
    (size ? `, size ${size}.` : `. Could you help me with sizing?`) + (brF.theme ? ` My wedding colours: ${brF.theme}.` : '');
  window.open(`https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  return false;
}

/* mobile filter drawer */
function brOpenFilters()  { document.getElementById('br-filters').classList.add('open'); document.getElementById('br-filter-back').classList.add('open'); document.body.style.overflow = 'hidden'; }
function brCloseFilters() { document.getElementById('br-filters').classList.remove('open'); document.getElementById('br-filter-back').classList.remove('open'); document.body.style.overflow = ''; }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeBrModal(); brCloseFilters(); }
  if (document.getElementById('br-modal')?.classList.contains('open')) { if (e.key === 'ArrowRight') brShowImg(brImg + 1); if (e.key === 'ArrowLeft') brShowImg(brImg - 1); }
});

function brCustomLink() {
  const el = document.getElementById('br-custom-wa'); if (!el) return;
  const msg = "Hi Anggun Pesona! 💍 I'm interested in Customized Bridal Heels and would like to book a consultation. My wedding date is: ";
  el.href = `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
document.addEventListener('DOMContentLoaded', () => { loadBridal(); loadBridalInstocks(); brCustomLink(); });
