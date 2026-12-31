/* ============================================================
   ⚙️  CONFIG
   ============================================================ */
const CONFIG = {
  // ONE sheet runs the whole site: "Anggun Pesona Site Content".
  // Pre-Orders tab = every pre-order product; its "Page" column decides which
  // page(s) it shows on (Footwear, Bags, Apparels, Sport Series, Raya 2027).
  PREORDER_SHEET_ID:  '1pegGwEjddFshFg9MoV51r2PfLwa3Ls76YUv_vEUakLA',
  PREORDER_SHEET_GID: '153286806',    // Pre-Orders tab
  INSTOCK_SHEET_ID:   '1pegGwEjddFshFg9MoV51r2PfLwa3Ls76YUv_vEUakLA',
  INSTOCK_SHEET_GID:  '1119594097',   // In-Stock tab

  // Site Content sheet — powers the home "favourites" trio + all Reviews.
  // Paste the ID of your "Anggun Pesona — Site Content" Google Sheet below.
  // Leave blank to keep using the built-in defaults further down this file.
  CONTENT_SHEET_ID:   '1pegGwEjddFshFg9MoV51r2PfLwa3Ls76YUv_vEUakLA',
  FEATURED_TAB:       'Featured',
  REVIEWS_TAB:        'Reviews',
  BRIDAL_TAB:         'BridalReviews',
  SOURCED_TAB:        'Sourced',
  NEWS_TAB:           'News',
  NEWS_GID:           '1967713786',   // stable ID of the News tab (name-based fetch is unreliable)
  ARRIVALS_TAB:       'Arrivals',
  ARRIVAL_DAYS_GID:   '2027011',      // Arrival Times tab (Brand | Average days), filled by the tracker's script
  ARRIVALS_GID:       '2027010',      // stable ID of the Arrivals tab (name-based fetch is unreliable)

  WHATSAPP: '6737471323',
  WA_MSG_PREORDER: 'Hi Anggun Pesona! I\'d like to pre-order 🛍️',
  WA_MSG_INSTOCK:  'Hi Anggun Pesona! I\'d like to order an in-stock item ⚡',
  WA_MSG_BRIDAL:   'Hi Anggun Pesona! I\'d like to enquire about your Bridal Concierge services 💍',
  WA_MSG_GENERAL:  'Hi Anggun Pesona! I have an enquiry 👋',
  WA_MSG_NOTIFY:   'Hi! I\'d like to be notified when your own collection launches 🎉',

  INSTAGRAM: 'anggunpesona.co',
  CURRENCY:  'B$',
  DEMO_MODE: false,
};

const COLOUR_MAP = {
  'Black':'#1C1C1C','White':'#FFFFFF','Ivory':'#FFFFF0','Cream':'#FDF6E3','Nude':'#D2A679',
  'Beige':'#C8A882','Tan':'#B8894A','Brown':'#7B4B2A','Chocolate':'#5C3317','Pink':'#F2A4BB',
  'Blush':'#F9C5C5','Rose':'#D4758A','Dusty Rose':'#C08070','Red':'#CC2222','Burgundy':'#800020',
  'Maroon':'#6B0F1A','Navy':'#1B2A4A','Blue':'#3355AA','Green':'#3D7A5A','Sage':'#8FAF8A',
  'Gold':'#C9A96E','Silver':'#B0B0B0','Grey':'#888888','Camel':'#C19A6B',
};

const DEFAULT_CATEGORIES = ['Chic Finds', 'Flats', 'Heels', 'Sandals', 'Sneakers', 'Boots', 'Bags', 'Leopard Series', 'Tabi', 'Bag Finds'];

const DEMO_PREORDERS = [
  { category:'Flats', name:'Ribbed Ballet Flats', brand:'Studio Chic', price:'89', qty:'8', photo:'', photos:'', sizeChart:'', desc:'Minimalist ribbed ballet flats in ivory. The perfect elevated basic.', colors:'Ivory, Black, Nude', sizes:'Ivory:35,36,37,38,39|Black:36,37,38,39,40|Nude:35,36,37,38', popular:'x' },
  { category:'Heels', name:'Block Heel Mule', brand:'Elara Co.', price:'149', qty:'5', photo:'', photos:'', sizeChart:'', desc:'Structured block heel mule in nude beige. Office to dinner, effortlessly.', colors:'Nude, Black, Cream', sizes:'Nude:35,36,37,38,39|Black:36,37,38,39|Cream:35,36,37', popular:'x' },
  { category:'Sandals', name:'Woven Kitten Heel', brand:'Maeve Label', price:'119', qty:'10', photo:'', photos:'', sizeChart:'', desc:'Delicate woven kitten heel sandal in tan. Summer-ready chic.', colors:'Tan, Black, Brown', sizes:'36, 37, 38, 39, 40' },
  { category:'Heels', name:'Pointed Toe Pump', brand:'Studio Chic', price:'139', qty:'3', photo:'', photos:'', sizeChart:'', desc:'Classic pointed-toe pump in dusty rose. A timeless wardrobe staple.', colors:'Dusty Rose, Black, Nude', sizes:'35, 36, 37, 38, 39, 40', popular:'x' },
  { category:'Chic Finds', name:'Platform Loafer', brand:'Elara Co.', price:'159', qty:'12', photo:'', photos:'', sizeChart:'', desc:'Chunky platform loafer in chocolate brown. Bold, grounded, chic.', colors:'Chocolate, Black, Camel', sizes:'36, 37, 38, 39, 40, 41' },
  { category:'Sandals', name:'Strappy Sandal', brand:'Lumière', price:'129', qty:'7', photo:'', photos:'', sizeChart:'', desc:'Delicate strappy sandal with gold hardware. Made for golden hour.', colors:'Nude, Gold, Black', sizes:'35, 36, 37, 38, 39, 40' },
  { category:'Heels', name:'Slingback Kitten Heel', brand:'Maeve Label', price:'135', qty:'0', photo:'', photos:'', sizeChart:'', desc:'Elegant slingback in cream patent. Barely-there, completely chic.', colors:'Cream, Black', sizes:'Cream:36,37,38,39,40|Black:36,37,38,39,40' },
];

const DEMO_INSTOCKS = [
  { category:'Heels', name:'Asymmetric Sling Heel', brand:'Lumière', price:'179', photo:'', photos:'', sizeChart:'', desc:'Architectural asymmetric heel in cream suede. For the bold and beautiful.', colors:'Cream, Black', sizes:'Cream:36,37,38,39|Black:36,37,38,39,40' },
  { category:'Flats', name:'Velvet Mary Jane', brand:'Maeve Label', price:'99', photo:'', photos:'', sizeChart:'', desc:'Retro-inspired velvet Mary Jane in deep burgundy. Nostalgic and chic.', colors:'Burgundy, Black', sizes:'35, 36, 37, 38, 39' },
  { category:'Sandals', name:'Clear Strap Heeled Sandal', brand:'Studio Chic', price:'159', photo:'', photos:'', sizeChart:'', desc:'Barely-there clear strap sandal on a slim heel. Invisible, irresistible.', colors:'Nude, Silver', sizes:'35, 36, 37, 38, 39, 40' },
  { category:'Sneakers', name:'Slip-On Sneaker', brand:'AVRE', price:'89', photo:'', photos:'', sizeChart:'', desc:'Clean minimalist slip-on in white canvas. Casual, elevated.', colors:'White, Black', sizes:'36, 37, 38, 39, 40, 41' },
];

// REVIEW_SCREENSHOTS: Array of customer reviews with photos and optional captions.
// Format: [
//   { photo: 'Google Drive URL', caption: 'Optional caption text', product: 'Optional product name' },
//   { photos: 'URL1, URL2, URL3', caption: 'Multiple photos', product: 'Dr Cardin Drift Ballet' }
// ]
// The optional "product" field links a review to a specific shoe. When set, the
// review ALSO appears on that product's detail page (matched loosely, so small
// spelling/spacing differences still work). Leave it blank for general/service
// reviews — those land in the "Service & kind words" group.
//
// On the Reviews page, reviews are auto-sorted into three groups: Shoes, Bags,
// and Service. Blank product = Service; a product name containing "bag/tote/
// pouch/clutch" = Bags; everything else = Shoes. To force a group, add an
// optional "category" field (e.g. category: 'bags').
const REVIEW_SCREENSHOTS = [
  {photos: 'https://drive.google.com/file/d/1sByTAeX6INMrnq8TbJc2HZWt3Ul240DG/view?usp=drive_link, https://drive.google.com/file/d/1kCP6eui-s0GIvkhp_18r_oNPBpLSjXHv/view?usp=drive_link, https://drive.google.com/file/d/1BGybdGrzSFstnuTuJrH8Rd1D-NTikEwT/view?usp=drive_link,https://drive.google.com/file/d/1wsJ8ySasCV003gySHKf_yQldazG0BIys/view?usp=drive_link, https://drive.google.com/file/d/1_scTc1IS4WiVk18h_HglUGCcV45nMFNc/view?usp=drive_link, https://drive.google.com/file/d/1QDxxQA2dezaj8oW3v4YhRnTm5-aibSN9/view?usp=drive_link', caption: 'Kind words from our new and regular Angguns for our service experiences!!', product: ''},
  {photos: 'https://drive.google.com/file/d/1d6j2d06GaOyUxybBB6JU2rQnGoGttGDN/view?usp=drive_link, https://drive.google.com/file/d/1gQ-UYandm6lAALw7Q1MA-6iMUc155YB_/view?usp=drive_link, https://drive.google.com/file/d/1lOwXs43gNwQcsgRt1CrcAto9I6PzLnvL/view?usp=drive_link,https://drive.google.com/file/d/1-wCbng6yiBjGBoySu_stHEmI6CMLjtCz/view?usp=drive_link', caption:'Review on Flowerstrap Ballerina & Compliments to Anggun Pesona!', product: 'Flowerstrap Ballerina'},
  {photos: 'https://drive.google.com/file/d/1r_XNA_Z05vSU6zEZIsL9iQh8izCs1XQp/view?usp=drive_link, https://drive.google.com/file/d/1IxigyeXKvzumTaD4r007q8gWs-dPDlzl/view?usp=drive_link, https://drive.google.com/file/d/1BGAqESXPpNv4ouE4TN44pGHpNdfsJQCF/view?usp=drive_link, https://drive.google.com/file/d/1CZdtXB2e4OaAOdMVK7LLd8kwGvkQ8zLD/view?usp=drive_link', caption: 'Review on Dr Cardin Drift Ballet', product: 'Dr Cardin Drift Ballet'},
  {photos: 'https://drive.google.com/file/d/1yNjl1c8CSrrKtLEoxPucn7qMjy8sofEw/view?usp=drive_link, https://drive.google.com/file/d/1ZTrMYg7igotdQg7-ebtuui3HwqY1TLx_/view?usp=drive_link, https://drive.google.com/file/d/18nuMPd4N_UUaq8QLBGWhv33f23hlX_92/view?usp=drive_link, https://drive.google.com/file/d/1EbGJT50QFheCMkAaMNlin84ItTWKYLyd/view?usp=drive_link', caption: 'Review on Sport Ballerina and our service', product: 'Sport Ballerina'},
  {photo: 'https://drive.google.com/file/d/1xIuYX9qHsVLkJYNevBQXCwhFgVCmYzGl/view?usp=drive_link, https://drive.google.com/file/d/1ZmPUQ0_3mvg5bnP7FcGtGp4GjHDVWYNf/view?usp=drive_link', caption: 'Receiving defect item can happen and being transparent matters, we worked it out with our Anggun, always.'}
];

// BRIDAL_REVIEWS: Array of bridal customer reviews with photos and optional captions
// Format: [
//   { photo: 'Google Drive URL', caption: 'Optional caption text' },
//   { photos: 'URL1, URL2, URL3', caption: 'Multiple photos' }
// ]
const BRIDAL_REVIEWS = [
  {photos: 'https://drive.google.com/file/d/1m2Veyula4FxyxxLu4y9ufXIx-OfchDkP/view?usp=drive_link, https://drive.google.com/file/d/1FAaamm4l5R4T8xIY04lFW38I-An_Hnnj/view?usp=drive_link, https://drive.google.com/file/d/1bgXfxDRqVEoFYgthuButl563Q5-U49iz/view?usp=drive_link, https://drive.google.com/file/d/15p71RyViUK_xINkDoLV7L1IGus9JYbpt/view?usp=drive_link, https://drive.google.com/file/d/1qTICbBh2HIC8gNelI-mJpyf14hgJ8HqA/view?usp=drive_link', caption: 'Sourced bridal heels our first Anggun Bride-to-be during our Saigon Trip 2026'}
];

// SOURCED_PHOTOS: Array of sourced finds with optional captions
// Format: [
//   { url: 'Google Drive URL or direct image URL', caption: 'Optional caption' },
//   { url: 'URL2', caption: 'Another caption' }
// ]
const SOURCED_PHOTOS = [
  {url: 'https://drive.google.com/file/d/1uBJanc_FeFrPyQuygWI2Rsz3IBBbIthf/view?usp=sharing', caption: 'Mid June Batch'},
  {url: 'https://drive.google.com/file/d/1vf0ji53iZg2we4BD7B9HCjIvVeIcAJVK/view?usp=drive_link, https://drive.google.com/file/d/1s2Wa7-cep28jl0wJ-U1G2Lr6sIkH6gJr/view?usp=sharing, https://drive.google.com/file/d/1zNcQDW4Jev3FFjSWbbkWwnv51_wEdsrN/view?usp=sharing, https://drive.google.com/file/d/1O8u_kw4t--bPr1tGQNdPX1YqNGUtOcUe/view?usp=sharing, https://drive.google.com/file/d/1rVqIcvKJSbkvvqUsMRkLjgCPrm_DRxap/view?usp=sharing', caption: 'Machino sourced'},
  {url: 'https://drive.google.com/file/d/1pptnQX6PpK-x2konvb744d-Md5mlrWrD/view?usp=sharing', caption: '8th PO Batch 2026'},
  {url: 'https://drive.google.com/file/d/1XVmZTyUQck_bW40lzVjtqtqX60r6KpEx/view?usp=sharing', caption: '7th PO Batch 2026' },
  {url: 'https://drive.google.com/file/d/1SmU885pv1uRaxZHZpV90i33TRIgF_0VJ/view?usp=sharing', caption: '6th PO Batch 2026' },
  {url: 'https://drive.google.com/file/d/1BZL1h1Y_aPCl-9aFCZWlwM0c_HXB73fw/view?usp=drive_link', caption: 'Delayed Batch 5th PO 2026'},
  {url: 'https://drive.google.com/file/d/1QvLQdqmnhYo_dtGVm8x-xy1C5V-xaw4R/view?usp=drive_link', caption: '5th PO Batch 2026'},
  {url: 'https://drive.google.com/file/d/1kLTo4BlS3U1AUShdrze41-PQvombnrcN/view?usp=drive_link', caption: 'Delayed Batch 4th RAYA PO 2026'},
  {url:'https://drive.google.com/file/d/1Li4j1qbChNIJyPptz4SetkhnPkWOJShQ/view?usp=drive_link', caption: '4th RAYA PO Batch 2026'},
  {url:'https://drive.google.com/file/d/1cQggDVESv0i1Iobqetn-tF9zCnALb1k5/view?usp=drive_link', caption: '3rd RAYA PO Batch 2026'},
  {url: 'https://drive.google.com/file/d/1TFgUi5ahZzq7vjsw63YklRIX4x-Q3gxm/view?usp=drive_link', caption: '2nd RAYA PO Batch 2026'},
  {url: 'https://drive.google.com/file/d/1SUt77Uj5khyEDvzYcfj9G8RlqGZz3DCX/view?usp=drive_link', caption: '1st RAYA PO Batch 2026'}
];

// REALLIFE_PHOTOS: "How it looks like" — our own real-life photos of a shoe
// order after we've sourced/received it. Shown on that shoe's PRE-ORDER detail
// page (matched by the "product" column, same loose matching as reviews).
// Format: [
//   { product: 'Flowerstrap Ballerina', photos: 'URL1, URL2, URL3', caption: 'Mid June batch' }
// ]
// Leave this empty — real entries come from the "RealLife" tab of the Content
// sheet (columns: product, photos, caption). Nothing shows until a product is tagged.
const REALLIFE_PHOTOS = [];

// DEFAULT_FEATURED: home page "favourites last batch" trio.
// Used only when CONTENT_SHEET_ID is blank OR the Featured tab is empty.
const DEFAULT_FEATURED = [
  {photo: 'https://lh3.googleusercontent.com/d/1tFEE8oN1Tfn-XxGIZWmV7kpGkBhPO1WD', caption: 'Clogs with Bow (B$38)'},
  {photo: 'https://lh3.googleusercontent.com/d/11MypY-y9POdsxTxA12hxCxC6Q3cyxtJ_', caption: 'Polkadot Ballerina (B$35)'},
  {photo: 'https://lh3.googleusercontent.com/d/1EKNs5-SPX0DJc0N7OU12OVupgfV6wTSo', caption: 'Dusto Casual Sneaker (B$38)'}
];

// DEFAULT_NEWS: home page "What's New" chips (+ ticker headlines).
// Used only when CONTENT_SHEET_ID is blank OR the News tab is empty.
// One entry = one chip. Newest first. Sheet columns: chip_text, headline, blurb, link, link_text
//   chip_text = short label shown on the chip (e.g. "Chic Finds dropped")
//   headline  = title shown when the chip is tapped + the line in the scrolling ticker
//   blurb     = short paragraph revealed in the panel when the chip is tapped
//   link      = where the panel button goes (e.g. /preorders) — optional
//   link_text = label on that button (e.g. "Browse Chic Finds") — optional
const DEFAULT_NEWS = [
  {chip_text: 'Chic Finds dropped', headline: 'New “Chic Finds” category just dropped', blurb: 'Our new curated edit of everyday elevated pairs is now live in pre-orders — go take a peek.', link: '/preorders', link_text: 'Browse Chic Finds'},
  {chip_text: 'New in-stocks',      headline: 'More in-stocks added this week',           blurb: 'Fresh ready-to-ship pieces just landed. Limited pairs, no restock — if you see it, grab it.', link: '/instocks', link_text: 'Shop in-stocks'},
  {chip_text: 'Bridal slots open',  headline: 'Bridal concierge slots open for August',   blurb: 'Booking bridal shoes for August? A few curation and custom-heel slots just opened up.', link: '/bridal', link_text: 'Book bridal'}
];

// Live content — starts as the built-in defaults, replaced by sheet rows when loaded.
let featuredData = DEFAULT_FEATURED;
let newsData     = [];   // stays empty (What's New hidden) until a real News tab is found
let newsItems    = [];   // filtered list currently on screen (used by the chip panel toggle)
let reviewsData  = REVIEW_SCREENSHOTS;
let bridalData   = BRIDAL_REVIEWS;
let sourcedData  = SOURCED_PHOTOS;
let reallifeData = REALLIFE_PHOTOS;
let reviewContentLoaded = false;   // true once the Reviews sheet has been fetched
let _reviewsLoadPromise = null;    // de-dupes concurrent loads

/* ============================================================
   STATE
   ============================================================ */
let poLoaded = false, isLoaded = false;
let poProducts = [], isProducts = [];
let prevPage = 'preorders';
/* Filter selections are arrays (multi-select). Empty array = no filter / "all". */
let currentPoFilter = [], currentPoBrand = [], currentPoSize = [], currentPoSort = 'default';
let currentIsFilter = [], currentIsBrand = [], currentIsSize = [];
let poCurrentPage = 1;
const PO_PER_PAGE = 24;

/* ============================================================
   PRODUCT URL ROUTING
   ============================================================ */
function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function getProductParam() {
  const params = new URLSearchParams(window.location.search);
  return params.get('product');
}

function getPageParam() {
  const params = new URLSearchParams(window.location.search);
  const p = parseInt(params.get('page'));
  return (p && p > 0) ? p : 1;
}

function setPageUrl(n) {
  const page = getCurrentPage();
  const basePath = page === 'preorders' ? poBasePath() : '/' + page;
  const url = n > 1 ? `${basePath}?page=${n}` : basePath;
  history.pushState({ page: n }, '', url);
}

function setProductUrl(product, source) {
  const slug = slugify(product.name);
  const basePath = source === 'preorders' ? poBasePath() : '/instocks';
  const newUrl = `${basePath}?product=${encodeURIComponent(slug)}`;
  history.pushState({ productSlug: slug, source: source }, '', newUrl);
}

function clearProductUrl() {
  const page = getCurrentPage();
  const basePath = page === 'home' ? '/' : (page === 'preorders' ? poBasePath() : '/' + page);
  const pageNum = page === 'preorders' ? poCurrentPage : 1;
  const url = (page === 'preorders' && pageNum > 1) ? `${basePath}?page=${pageNum}` : basePath;
  history.pushState({ catalog: true }, '', url);
}

function findProductBySlug(slug, source) {
  const products = source === 'preorders' ? poProducts : isProducts;
  const decodedSlug = decodeURIComponent(slug);
  for (let i = 0; i < products.length; i++) {
    if (slugify(products[i].name) === decodedSlug && !products[i].gone) return i;
  }
  // Only sold-out ones have this name: still open it, shown as sold out
  return products.findIndex(p => slugify(p.name) === decodedSlug);
}

/* Listen for browser back/forward */
window.addEventListener('popstate', function(e) {
  const page = getCurrentPage();
  if (page !== 'preorders' && page !== 'instocks') return;

  const slug = getProductParam();
  if (slug) {
    const idx = findProductBySlug(slug, page);
    if (idx >= 0) {
      renderDetail(idx, page);
      return;
    }
  }
  /* No product param — show catalog */
  hideDetail(true);
  /* Apply page number from URL (handles back/forward through paginated pages) */
  if (page === 'preorders') {
    poCurrentPage = getPageParam();
    renderPreorders();
  }
});

/* ============================================================
   ROUTER (hash-based SPA — pages live in /pages/<name>.html)
   ============================================================ */
const PAGE_TITLES = {
  home:      'Anggun Pesona — Curated Footwear',
  preorders: 'Pre-Orders · Anggun Pesona',
  instocks:  'Limited In-Stocks · Anggun Pesona',
  detail:    'Product · Anggun Pesona',
  bridal:    'Bridal Concierge · Anggun Pesona',
  shop:      'Coming Soon · Anggun Pesona',
  about:     'About · Anggun Pesona',
  reviews:   'Reviews & Finds · Anggun Pesona',
  arrivals:  'Recent Arrivals · Anggun Pesona',
};

/* ── Pre-order collections ───────────────────────────────────────────────────
   Every sub-page under the Pre-Orders menu reads the ONE "Pre-Orders" tab and
   shows the rows whose "Page" column names it.
   page = the word to type in the Page column. A row can name several pages,
          separated by commas (e.g. "Footwear, Sport Series"). A blank Page = Footwear.
   hideChips   = tags every item on that page shares, so no filter chip / card tag for them.
   open: false = page is closed: its menu link is hidden and visitors are sent to
                 /preorders. Flip to true (or delete the line) to launch it. */
const PO_COLLECTIONS = {
  '/preorders':    { label: 'Pre-Orders',   page: 'Footwear',     title: 'Pre-Orders · Anggun Pesona' },
  '/apparels':     { label: 'Apparels',     page: 'Apparels',     title: 'Apparels · Anggun Pesona' },
  '/bags':         { label: 'Bags',         page: 'Bags',         title: 'Bags · Anggun Pesona',
                     hideChips: ['Bag'] },
  '/sport-series': { label: 'Sport Series', page: 'Sport Series', title: 'Sport Series · Anggun Pesona' },
  '/raya-2027':    { label: 'Raya 2027',    page: 'Raya 2027',    title: 'Raya 2027 · Anggun Pesona',
                     open: false },
};
/* Pages a Pre-Orders row belongs to, from its "Page" column (blank = Footwear). */
function rowPages(r) {
  const v = (r['Page'] || r['page'] || '').trim();
  return (v ? v.split(',') : ['Footwear']).map(x => x.trim().toLowerCase()).filter(Boolean);
}
function currentPath() {
  return window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
}
function poBasePath()   { return PO_COLLECTIONS[currentPath()] ? currentPath() : '/preorders'; }
function poCollection() { return PO_COLLECTIONS[poBasePath()]; }
/* Categories shown as chips/tags for a product on the current page. */
function visibleCats(p) {
  const hide = (poCollection().hideChips || []).map(c => c.toLowerCase());
  return parseCats(p.category).filter(c => !hide.includes(c.toLowerCase()));
}
/* Hide menu links to closed collections; send visitors of a closed page to Pre-Orders. */
function applyClosedCollections() {
  Object.entries(PO_COLLECTIONS).forEach(([path, col]) => {
    if (col.open !== false) return;
    document.querySelectorAll(`.nav-links a[href="${path}"]`).forEach(a => {
      const li = a.closest('li'); (li || a).remove();
    });
  });
  const here = PO_COLLECTIONS[currentPath()];
  if (here && here.open === false) { window.location.replace('/preorders'); return true; }
  return false;
}
function pageTitleFor(page) {
  if (page === 'preorders') return poCollection().title;
  return PAGE_TITLES[page] || PAGE_TITLES.home;
}

/* Multi-page: detect current page from URL */
const PAGE_ROUTES = {
  '/': 'home',
  '/preorders': 'preorders',
  '/apparels': 'preorders',
  '/bags': 'preorders',
  '/sport-series': 'preorders',
  '/raya-2027': 'preorders',
  '/instocks': 'instocks',
  '/bridal': 'bridal',
  '/reviews': 'reviews',
  '/shop': 'shop',
  '/about': 'about',
  '/arrivals': 'arrivals',
};

function getCurrentPage() {
  let path = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
  return PAGE_ROUTES[path] || 'home';
}

function showPage(page) {
  /* In multi-page mode, this is used for detail toggling within a page */
  if (page === 'detail') {
    const detailEl = document.getElementById('page-detail');
    const catalogEl = document.querySelector('.page-catalog');
    if (detailEl) detailEl.style.display = 'block';
    if (catalogEl) catalogEl.style.display = 'none';
    const pageWrapper = detailEl?.closest('.page');
    if (pageWrapper) pageWrapper.classList.add('detail-active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  /* For non-detail, navigate to the actual page */
  const url = page === 'home' ? '/' : '/' + page;
  window.location.href = url;
}

function hideDetail(skipUrlUpdate) {
  const detailEl = document.getElementById('page-detail');
  const catalogEl = document.querySelector('.page-catalog');
  if (detailEl) detailEl.style.display = 'none';
  if (catalogEl) catalogEl.style.display = 'block';
  const pageWrapper = detailEl?.closest('.page');
  if (pageWrapper) pageWrapper.classList.remove('detail-active');
  if (!skipUrlUpdate) clearProductUrl();
  /* Restore page title */
  const page = getCurrentPage();
  document.title = pageTitleFor(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nav(page) {
  const url = page === 'home' ? '/' : '/' + page;
  window.location.href = url;
}

function initCurrentPage() {
  if (applyClosedCollections()) return;
  const page = getCurrentPage();
  document.title = pageTitleFor(page);

  /* Set active nav link */
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    const linkPage = PAGE_ROUTES[href] || '';
    const isActive = page === 'preorders'
      ? (href === poBasePath() || href === '/preorders')
      : linkPage === page;
    a.classList.toggle('active', isActive);
  });

  /* Page-specific init */
  const productSlug = getProductParam();

  if (page === 'preorders') {
    /* Restore pagination page from URL on load/refresh */
    if (!productSlug) poCurrentPage = getPageParam();
    if (!poLoaded) loadPreorders().then(() => {
      if (productSlug) openProductBySlug(productSlug, 'preorders');
    });
    else {
      renderPreorders();
      if (productSlug) openProductBySlug(productSlug, 'preorders');
    }
    // Load reviews in the background so "★ Reviewed" badges appear on cards.
    ensureReviewsLoaded(() => renderPreorders());
  }
  if (page === 'instocks') {
    if (!isLoaded) loadInstocks().then(() => {
      if (productSlug) openProductBySlug(productSlug, 'instocks');
    });
    else {
      renderInstocks();
      if (productSlug) openProductBySlug(productSlug, 'instocks');
    }
    // Load reviews in the background so "★ Reviewed" badges appear on cards.
    ensureReviewsLoaded(() => renderInstocks());
  }
  if (page === 'reviews')   { renderReviews(); Promise.all([loadReviewContent(), loadArrivals().catch(() => {})]).then(renderReviews); }
  if (page === 'bridal')    { applyContactLinks(); }
  if (page === 'about')     { applyContactLinks(); initBrandsList(); }
  if (page === 'home')      { applyContactLinks(); renderFeatured(); loadFeatured().then(renderFeatured); renderNews(); loadNews().then(renderNews); }
  if (page === 'arrivals')  { loadArrivals().then(renderArrivals); }
}

function openProductBySlug(slug, source) {
  const idx = findProductBySlug(slug, source);
  if (idx >= 0) renderDetail(idx, source);
}

function toggleNav() { document.getElementById('navLinks').classList.toggle('open'); }

/* ============================================================
   SHEETS + DRIVE
   ============================================================ */
/* Blank headings confuse the CSV reader (it can swallow the first product), so name them. */
function nameBlankHeadings(csv) {
  const end = csv.indexOf('\n');
  const head = end < 0 ? csv : csv.slice(0, end);
  let n = 0;
  return head.replace(/(^|,)""(?=,|\r|$)/g, (m, c) => `${c}"_blank${++n}"`) + (end < 0 ? '' : csv.slice(end));
}
async function fetchSheet(id, gid) {
  const url = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&gid=${gid}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} — check Sheet ID and sharing settings`);
  const csv = await res.text();
  if (csv.toLowerCase().includes('<!doctype html>')) throw new Error('Sheet is private — share as "Anyone with the link can view"');
  return new Promise((resolve, reject) => {
    Papa.parse(nameBlankHeadings(csv), { header: true, skipEmptyLines: true, transformHeader: h => h.trim(), complete: r => resolve(r.data), error: e => reject(e) });
  });
}

/* Fetch a tab by its NAME (friendlier than GID for non-technical editors). */
async function fetchSheetByName(id, sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} — check Sheet ID and sharing settings`);
  const csv = await res.text();
  if (csv.toLowerCase().includes('<!doctype html>')) throw new Error('Sheet is private — share as "Anyone with the link can view"');
  return new Promise((resolve, reject) => {
    Papa.parse(nameBlankHeadings(csv), { header: true, skipEmptyLines: true, transformHeader: h => h.trim(), complete: r => resolve(r.data), error: e => reject(e) });
  });
}

/* Load the home "favourites" trio from the Featured tab (falls back to defaults). */
async function loadFeatured() {
  if (!CONFIG.CONTENT_SHEET_ID) return;
  try {
    const rows = await fetchSheetByName(CONFIG.CONTENT_SHEET_ID, CONFIG.FEATURED_TAB);
    const clean = (rows || []).filter(r => (r.photo || r.photos || '').trim());
    if (clean.length) featuredData = clean;
  } catch (e) { console.warn('Featured content load failed — using defaults', e); }
}

/* Load the home "What's New" news column from the News tab (falls back to defaults). */
async function loadNews() {
  if (!CONFIG.CONTENT_SHEET_ID) return;
  try {
    // Fetch the News tab by its stable GID, NOT by name. Google Sheets' gviz "sheet="
    // name parameter is unreliable and can silently return the FIRST tab (Featured)
    // instead of News — which is why the ticker was showing nothing. The GID always
    // resolves to the correct tab. (GID stays fixed even if the tab is renamed.)
    const rows = CONFIG.NEWS_GID
      ? await fetchSheet(CONFIG.CONTENT_SHEET_ID, CONFIG.NEWS_GID)
      : await fetchSheetByName(CONFIG.CONTENT_SHEET_ID, CONFIG.NEWS_TAB);

    // Accept either the rich columns (chip_text/headline) or the simple photo+caption format.
    const clean = (rows || []).filter(r => (r.chip_text || r.headline || r.caption || '').trim());

    // Newest first: sheet is edited top-to-bottom, so reverse to show latest rows first.
    newsData = clean.length ? clean.slice().reverse() : [];
  } catch (e) { console.warn('News content load failed — using defaults', e); }
}

/* Load Reviews / Bridal / Sourced tabs (each falls back to defaults on failure). */
async function loadReviewContent() {
  if (!CONFIG.CONTENT_SHEET_ID) return;
  const grab = async (tab) => {
    const rows = await fetchSheetByName(CONFIG.CONTENT_SHEET_ID, tab);
    return (rows || []).filter(r => (r.photos || r.photo || r.url || '').trim());
  };
  // Real-life photos come from the Arrivals tab (no separate RealLife tab any more).
  const [rev, bri, sou] = await Promise.allSettled([
    grab(CONFIG.REVIEWS_TAB), grab(CONFIG.BRIDAL_TAB), grab(CONFIG.SOURCED_TAB)
  ]);
  if (rev.status === 'fulfilled' && rev.value.length) reviewsData = rev.value;
  if (bri.status === 'fulfilled' && bri.value.length) bridalData  = bri.value;
  if (sou.status === 'fulfilled' && sou.value.length) sourcedData = sou.value;
  // Arrivals tab rows (with a photo) also appear in "Recently sourced", newest batch
  // first, so each batch only needs to be typed in once.
  try {
    const arr = window.ARRIVALS_PREVIEW_ROWS || (CONFIG.ARRIVALS_GID
      ? await fetchSheet(CONFIG.CONTENT_SHEET_ID, CONFIG.ARRIVALS_GID)
      : await fetchSheetByName(CONFIG.CONTENT_SHEET_ID, CONFIG.ARRIVALS_TAB));
    // One "Recently sourced" card per batch (same style as the Sourced tab): all of
    // that batch's photos together, captioned with the batch name.
    const batches = [];
    (arr || []).forEach((r, i) => {
      const photos = (r.photo || r.photos || '').trim();
      if (!photos) return;
      // One card per batch name (monthly batches); rows without a name group by date.
      const key = ((r.batch || '').trim() || (r.arrived || '').trim()).toLowerCase();
      let g = batches.find(x => x.key === key);
      if (!g) { g = { key, batch: (r.batch || 'Latest batch').trim(), arrived: r.arrived, order: i, photos: [], covers: [], asked: [] }; batches.push(g); }
      else if (arrivalTime(r.arrived) > arrivalTime(g.arrived)) g.arrived = r.arrived;
      // A row with a photo but no product is a group photo of the batch: it leads the card.
      if (!(r.product || '').trim()) g.covers.push({ photos, t: arrivalTime(r.arrived) }); else {
        g.photos.push(photos);
        // Upon-request finds have no product page, so their photos follow the group photos here.
        if (/upon request/i.test(r.caption || '') || /^whats?app$/i.test((r.link || '').trim())) g.asked.push(photos);
      }
    });
    batches.sort((a, b) => (arrivalTime(b.arrived) - arrivalTime(a.arrived)) || (a.order - b.order));
    // If a batch has group photo(s), show those plus its upon-request finds; otherwise its single-pair photos.
    const fromArrivals = batches.map(g => {
      g.covers.sort((a, b) => b.t - a.t);   // the newest group photo is the month's cover
      const year = (String(g.arrived || '').match(/\b20\d\d\b/) || [])[0];
      const caption = year && !g.batch.includes(year) ? `${g.batch} ${year}` : g.batch;
      return { photos: (g.covers.length ? g.covers.map(c => c.photos).concat(g.asked) : g.photos).join(', '), caption };
    });
    if (fromArrivals.length) sourcedData = fromArrivals.concat(sourcedData);
    // Each arrived pair with a photo also counts as a real-life photo of that product,
    // so it shows on its pre-order card and in the "in real life" section.
    const rl = (arr || []).filter(r => (r.product || '').trim() && (r.photo || r.photos || '').trim())
      .map(r => ({ product: r.product.trim(), photos: r.photo || r.photos, caption: (r.batch || '').trim() }));
    if (rl.length) reallifeData = rl.concat(reallifeData === REALLIFE_PHOTOS ? [] : reallifeData);
  } catch (e) { console.warn('Arrivals → Recently sourced load failed', e); }
  if (rev.status === 'rejected') console.warn('Reviews load failed — using defaults', rev.reason);
  reviewContentLoaded = true;
}

/* Fetch the Reviews sheet at most once, then run cb. Used by product detail
   pages so tagged reviews show there too (the Reviews page loads it directly). */
function ensureReviewsLoaded(cb) {
  if (reviewContentLoaded) { if (cb) cb(); return; }
  if (!_reviewsLoadPromise) _reviewsLoadPromise = loadReviewContent().catch(() => {});
  _reviewsLoadPromise.then(() => { if (cb) cb(); });
}

/* ============================================================
   RECENTLY ARRIVED — home page batch strip
   Fed by the "Arrivals" tab of the Content sheet. Columns:
     batch    = batch label, e.g. "December Batch"
     arrived  = date it landed, e.g. "15 Dec 2026"
     product  = product name as written in the catalogue sheet
     photo    = optional Drive link(s) of the arrived pair (falls back to the catalogue photo)
     caption  = optional short note, e.g. "Sold out in 2 days!"
     link     = optional — override where "Pre-order" goes
   Each card links to the product's pre-order page, and shows an
   "In stock" button automatically when the same product has a
   pair left in the In-Stock sheet (rows marked BOOKED / SOLD are skipped).
   ============================================================ */
const ARRIVALS_MAX_BATCHES = 3;   // newest batches shown on the Recent Arrivals page
const ARRIVALS_MAX_ITEMS = 30;  // cards per batch
let arrivalsData = [];
let arrivalPo = [];   // [{name, path, photo}] from the pre-order tabs
let arrivalIs = [];   // [{name, sizes, photo}] in-stock pairs still available

/* Average days from the customer's order to arrival in Brunei.
   Rows: Brand | Average days. The row "All" is every brand together.
   The sheet only ever holds brands and averages, never orders or customers. */
let arrivalDaysPromise = null;
function loadArrivalDays() {
  if (!arrivalDaysPromise) arrivalDaysPromise = (async () => {
    try {
      const rows = window.ARRIVAL_DAYS_PREVIEW_ROWS || (CONFIG.ARRIVAL_DAYS_GID
        ? await fetchSheet(CONFIG.CONTENT_SHEET_ID, CONFIG.ARRIVAL_DAYS_GID) : []);
      return rows.map(r => ({ brand: (r['Brand'] || '').trim(), days: Math.round(parseFloat(r['Average days'])) }))
        .filter(r => r.brand && r.days > 0);
    } catch (e) { console.warn('Arrival days load failed', e); return []; }
  })();
  return arrivalDaysPromise;
}

/* One line under the price on pre-order products: the brand's average, or all brands together. */
async function renderProductDays(p) {
  const rows = await loadArrivalDays();
  const el = document.getElementById('detail-days');
  if (!el || window._currentDetailProduct !== p) return;
  const own = p.brand && rows.find(r => normStr(r.brand) === normStr(p.brand));
  const hit = own || rows.find(r => normStr(r.brand) === 'all');
  if (!hit) return;
  el.innerHTML = `Arrives in Brunei in <strong>about ${hit.days} days</strong><small></small>`;
  el.querySelector('small').textContent = own ? `average of our past ${own.brand} orders. shipping can sometimes take longer.` : 'average of all our past pre-orders. shipping can sometimes take longer.';
  el.style.display = '';
}

/* The small panel at the top of the Recent Arrivals page. */
async function renderArrivalDays() {
  const box = document.getElementById('arrival-days');
  if (!box) return;
  const rows = await loadArrivalDays();
  const all = rows.find(r => normStr(r.brand) === 'all');
  if (!all) return;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const brands = rows.filter(r => r !== all).sort((a, b) => a.days - b.days || a.brand.localeCompare(b.brand));
  box.innerHTML = `<p class="ad-main"><span>On average, pre-orders arrive in Brunei in</span> <strong>${all.days} days</strong></p>
    ${brands.length ? `<ul class="ad-brands">${brands.map((r, i) => `<li${i >= 4 ? ' class="ad-more"' : ''}><span>${esc(r.brand)}</span><b>${r.days} days</b></li>`).join('')}</ul>` : ''}
    ${brands.length > 4 ? `<button type="button" class="ad-toggle" aria-expanded="false">See all ${brands.length} brands</button>` : ''}
    <p class="ad-note">this is an average, not a guaranteed date. shipping can take longer at busy times, and you can <a href="/track">follow your order here</a> anytime.</p>`;
  const btn = box.querySelector('.ad-toggle');
  if (btn) btn.onclick = () => {
    const open = box.classList.toggle('ad-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Show fewer' : `See all ${brands.length} brands`;
  };
  box.style.display = '';
}

async function loadArrivals() {
  if (window.ARRIVALS_PREVIEW_ROWS) { arrivalsData = window.ARRIVALS_PREVIEW_ROWS.filter(r => (r.product || '').trim()); }
  else if (CONFIG.CONTENT_SHEET_ID) {
    try {
      const rows = CONFIG.ARRIVALS_GID
        ? await fetchSheet(CONFIG.CONTENT_SHEET_ID, CONFIG.ARRIVALS_GID)
        : await fetchSheetByName(CONFIG.CONTENT_SHEET_ID, CONFIG.ARRIVALS_TAB);
      arrivalsData = (rows || []).filter(r => (r.product || '').trim());
    } catch (e) { console.warn('Arrivals load failed', e); arrivalsData = []; }
  }
  if (!arrivalsData.length) return;

  // Look up the catalogues so each card can link to its pre-order / in-stock page.
  const firstPhoto = r => (r['Photo URL'] || r['Photos'] || '').split(',')[0].trim();
  const nameOf = r => (r['Product Name'] || r['name'] || '').trim();
  // One Pre-Orders tab; each product links to the first page its Page column names.
  arrivalPo = [];
  try {
    const poRows = await fetchSheet(CONFIG.PREORDER_SHEET_ID, CONFIG.PREORDER_SHEET_GID);
    const pathFor = r => {
      const pages = rowPages(r);
      const hit = Object.entries(PO_COLLECTIONS).find(([, c]) => c.open !== false && pages.includes(c.page.toLowerCase()));
      return hit ? hit[0] : '/preorders';
    };
    poRows.forEach(r => { const n = nameOf(r); if (n) arrivalPo.push({ name: n, path: pathFor(r), photo: firstPhoto(r) }); });
  } catch (e) { console.warn('Arrivals: pre-order lookup failed', e); }
  try {
    const rows = await fetchSheet(CONFIG.INSTOCK_SHEET_ID, CONFIG.INSTOCK_SHEET_GID);
    arrivalIs = rows.map(r => {
      const stock = applySold(r['Colors'], (r['Sizes'] || '').trim(), r['Sold (auto)']);
      return { name: nameOf(r), sizes: stock.left, photo: firstPhoto(r), gone: stock.gone };
    }).filter(p => p.name && !p.gone && !/\b(booked|sold)\b/i.test(p.name));
  } catch (e) { console.warn('Arrivals: in-stock lookup failed', e); arrivalIs = []; }
}

/* Find a catalogue product for an arrival row: exact name first, then loose contains. */
function arrivalMatch(list, product) {
  const tag = normStr(product);
  if (tag.length < 3) return null;
  return list.find(p => normStr(p.name) === tag)
      || list.find(p => { const n = normStr(p.name); return n.length >= 3 && (n.includes(tag) || tag.includes(n)); })
      || null;
}

/* "Brown: 35 | Cream: 38" or "38, 39" → "35, 38" style short size text. */
function arrivalSizes(raw) {
  if (!raw) return '';
  const sizes = raw.split('|').map(s => s.includes(':') ? s.split(':')[1] : s)
    .join(',').split(',').map(s => s.trim()).filter(Boolean);
  const uniq = [...new Set(sizes)];
  if (!uniq.length) return '';
  return (uniq.length > 3 ? uniq.slice(0, 3).join(', ') + '…' : uniq.join(', '));
}

/* Make a date like "15 Dec 2026" / "2026-12-15" / "15/12/2026" sortable (0 if unknown). */
function arrivalTime(s) {
  s = String(s || '').trim().replace(/(\d)(st|nd|rd|th)\b/i, '$1');   // "25th december" -> "25 december"
  let m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/);   // day-first
  if (m) return new Date(+(m[3].length === 2 ? '20' + m[3] : m[3]), +m[2] - 1, +m[1]).getTime();
  const t = Date.parse(s);
  if (!isNaN(t)) return t;
  const t2 = Date.parse(s + ' ' + new Date().getFullYear());   // "15 Dec" without a year
  return isNaN(t2) ? 0 : t2;
}

function renderArrivals() {
  renderArrivalDays();
  const sec  = document.getElementById('arrivals');
  const wrap = document.getElementById('arrivals-batches');
  if (!sec || !wrap) return;
  const empty = document.getElementById('arrivals-empty');
  if (!arrivalsData.length) { wrap.innerHTML = ''; if (empty) empty.style.display = 'block'; return; }
  if (empty) empty.style.display = 'none';

  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Group rows into batches, keeping first-seen order, then newest date first.
  const groups = [];
  arrivalsData.forEach((r, i) => {
    // Group by batch name (one batch per month); the header shows its latest arrival date.
    const key = ((r.batch || '').trim() || (r.arrived || '').trim()).toLowerCase();
    let g = groups.find(x => x.key === key);
    if (!g) { g = { key, batch: (r.batch || 'Latest batch').trim(), arrived: (r.arrived || '').trim(), order: i, items: [] }; groups.push(g); }
    else if (arrivalTime(r.arrived) > arrivalTime(g.arrived)) g.arrived = (r.arrived || '').trim();
    g.items.push(r);
  });
  groups.sort((a, b) => (arrivalTime(b.arrived) - arrivalTime(a.arrived)) || (a.order - b.order));

  wrap.innerHTML = groups.slice(0, ARRIVALS_MAX_BATCHES).map((g, gi) => {
    // Newest arrival date first inside each month (sheet order kept for the same date).
    const cards = g.items.slice().sort((a, b) => arrivalTime(b.arrived) - arrivalTime(a.arrived)).slice(0, ARRIVALS_MAX_ITEMS).map(r => {
      const po = arrivalMatch(arrivalPo, r.product);
      // instock column: another in-stock product name (e.g. same style, other colours), or "no" to hide.
      const isKey = (r.instock || '').trim();
      const is = /^(no|none|-)$/i.test(isKey) ? null : arrivalMatch(arrivalIs, isKey || r.product);
      const name = (po && po.name) || (is && !isKey && is.name) || r.product.trim();
      // Upon-request finds (not in the catalogue, or link = "whatsapp") have no price on the
      // site, so the button opens a WhatsApp chat about that pair instead.
      const linkVal = (r.link || '').trim();
      const viaWa = /^whats?app$/i.test(linkVal) || (!linkVal && !po);
      const waMsg = `Hi Anggun Pesona! I'm interested in the ${name}${g.batch ? ' from your ' + g.batch : ''} 💕`;
      const poHref = viaWa ? `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(waMsg)}`
        : (linkVal || `${po.path}?product=${encodeURIComponent(slugify(po.name))}`);
      const isHref = is ? `/instocks?product=${encodeURIComponent(slugify(is.name))}` : '';
      // Real-life photo(s) from the sheet; falls back to the catalogue photo if left blank.
      let photos = (r.photo || r.photos || '').split(',').map(x => driveUrl(x.trim())).filter(Boolean);
      if (!photos.length) { const f = driveUrl((po && po.photo) || (is && is.photo) || ''); if (f) photos = [f]; }
      const photosJson = JSON.stringify(photos).replace(/'/g, '&apos;').replace(/"/g, '&quot;');
      const sizes = is ? arrivalSizes(is.sizes) : '';
      return `<div class="arr-card">
        <div class="arr-photo"${photos.length ? ` onclick="openCarouselFromBadge('${photosJson}', 0)" role="button" aria-label="View photos of ${esc(name)}"` : ''}>
          <span class="arr-ph">👠</span>
          ${photos.length ? `<span class="wm-box"><img src="${esc(photos[0])}" alt="${esc(name)}" loading="lazy" onerror="this.parentNode.remove()"></span>` : ''}
          ${photos.length > 1 ? `<span class="arr-count">1/${photos.length}</span>` : ''}
          ${is ? `<span class="arr-stock">${isKey ? 'Other colours' : 'In stock' + (sizes ? ' · ' + esc(sizes) : '')}</span>` : ''}
        </div>
        <div class="arr-body">
          <h4 class="arr-name">${esc(name)}</h4>
          ${r.caption ? `<p class="arr-cap">${esc(r.caption)}</p>` : ''}
          <div class="arr-ctas">
            ${viaWa
              ? `<a class="arr-btn arr-btn-wa" href="${esc(poHref)}" target="_blank" rel="noopener">Pre-order via WhatsApp</a>`
              : `<a class="arr-btn arr-btn-po" href="${esc(poHref)}">Pre-order</a>`}
            ${is ? `<a class="arr-btn arr-btn-is" href="${esc(isHref)}">Shop in-stock</a>` : ''}
          </div>
        </div>
      </div>`;
    }).join('');
    return `<div class="arr-batch">
      <div class="arr-batch-head">
        <h3 class="arr-batch-name">${esc(g.batch)}</h3>
        ${gi === 0 ? '<span class="arr-justin">just<br>in!</span>' : ''}
      </div>
      <div class="arr-grid">${cards}</div>
    </div>`;
  }).join('');
  sec.style.display = '';
}

/* Render the home "favourites" trio. */
function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const items = (featuredData && featuredData.length) ? featuredData : DEFAULT_FEATURED;
  grid.innerHTML = items.map(it => {
    const first = (it.photo || it.photos || '').split(',')[0].trim();
    const src = driveUrl(first);
    const cap = (it.caption || '').replace(/</g, '&lt;');
    return `<div class="gallery-card">
      <div class="gallery-img-ph">
        ${src ? `<span class="wm-box" style="width:100%;height:100%;"><img src="${src}" alt="${cap.replace(/"/g, '&quot;')}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="reviewImgFail(this)"></span>` : ''}
      </div>
      <p class="caption">${cap}</p>
    </div>`;
  }).join('');
}

/* Render the home "What's New" hero chips + the scrolling ticker bar. */
function renderNews() {
  const esc = s => String(s || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const items = (newsData || []).filter(n => (n.headline || n.caption || n.chip_text || '').trim());
  const wrap   = document.getElementById('hero-news');
  const chips  = document.getElementById('hero-news-chips');
  const ticker = document.getElementById('news-ticker');

  // Hide both blocks entirely when there's no news.
  if (!items.length) {
    if (wrap)   wrap.style.display   = 'none';
    if (ticker) ticker.style.display = 'none';
    return;
  }

  newsItems = items;   // remember for toggleNewsPanel()

  if (chips) {
    // Only rows that have chip_text become chips. A row with a headline but a
    // BLANK chip_text is "ticker-only" — it's skipped here but still scrolls in
    // the ticker below. (Index i is kept aligned with newsItems for the panel.)
    const chipHTML = items.map((n, i) => {
      const label = (n.chip_text || '').trim();
      if (!label) return '';   // no chip_text = ticker-only, no chip
      const cls = 'nc' + ((i % 3) + 1);   // cycle 3 soft colour variants
      return `<button type="button" class="hero-chip ${cls}" aria-expanded="false" onclick="toggleNewsPanel(this, ${i})"><span class="chip-dot"></span>${esc(label)}<span class="chip-caret">⌄</span></button>`;
    }).join('');
    chips.innerHTML = chipHTML;
    // Hide the whole "What's New" chip block if no row has chip_text.
    if (wrap) wrap.style.display = chipHTML ? '' : 'none';
    // Reset any open panel on re-render (and restore the "tap a tag" hint).
    const panel = document.getElementById('hero-news-panel');
    if (panel) panel.classList.remove('open');
    const hint = document.getElementById('hero-news-hint');
    if (hint) hint.style.display = '';
  }

  if (ticker) {
    ticker.style.display = '';
    // Duplicate the headline set so the marquee loops seamlessly.
    const heads = items.map(n => `<span>✦ ${esc((n.headline || n.caption || n.chip_text || '').trim())}</span>`).join('');
    ticker.innerHTML = `<div class="ticker-track">${heads}${heads}</div>`;
  }
}

/* Expand/collapse the "What's New" info panel under the chips. */
function toggleNewsPanel(btn, i) {
  const panel = document.getElementById('hero-news-panel');
  const chips = document.getElementById('hero-news-chips');
  const hint  = document.getElementById('hero-news-hint');
  if (!panel || !chips) return;
  const item = newsItems[i] || {};
  const wasActive = btn.classList.contains('active');

  // Clear all chips, then re-activate this one (unless we're closing it).
  chips.querySelectorAll('.hero-chip').forEach(c => { c.classList.remove('active'); c.setAttribute('aria-expanded', 'false'); });

  if (wasActive) { panel.classList.remove('open'); if (hint) hint.style.display = ''; return; }

  // A panel is opening — retire the "tap a tag" nudge.
  if (hint) hint.style.display = 'none';

  panel.querySelector('.np-title').textContent = (item.headline || item.caption || item.chip_text || '').trim();

  // Optional photo (from a "photo" column of Google Drive links).
  const imgEl = panel.querySelector('.np-img');
  const photo = driveUrl((item.photo || item.photos || '').split(',')[0].trim());
  if (photo) {
    imgEl.src = photo;
    imgEl.style.display = '';
    imgEl.onerror = () => { imgEl.style.display = 'none'; };
  } else {
    imgEl.style.display = 'none';
  }

  const blurbEl = panel.querySelector('.np-blurb');
  const blurb = (item.blurb || '').trim();
  blurbEl.textContent = blurb;
  blurbEl.style.display = blurb ? '' : 'none';

  const linkEl = panel.querySelector('.np-link');
  const link = (item.link || '').trim();
  if (link) {
    linkEl.setAttribute('href', link);
    linkEl.textContent = (item.link_text || 'View more').trim() + ' →';
    linkEl.style.display = '';
  } else {
    linkEl.style.display = 'none';
  }

  btn.classList.add('active');
  btn.setAttribute('aria-expanded', 'true');
  panel.classList.add('open');
}

function driveUrl(raw) {
  if (!raw || !raw.trim()) return '';
  const m = raw.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return m ? `https://lh3.googleusercontent.com/d/${m[1]}` : raw.trim();
}

function imgOrPlaceholder(url, emoji = '👠') {
  const src = driveUrl(url);
  if (src) return `<div class="wm-box"><img class="product-image" src="${src}" alt="Product" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="product-img-placeholder" style="display:none">${emoji}</div></div>`;
  return `<div class="product-img-placeholder">${emoji}</div>`;
}

function fmtPrice(p) {
  if (!p) return '—';
  return (String(p).startsWith('B$') || String(p).startsWith('RM')) ? p : CONFIG.CURRENCY + p;
}

/* Parse comma-separated categories into trimmed array */
function parseCats(raw) {
  if (!raw) return ['Other'];
  return raw.split(',').map(c => c.trim()).filter(Boolean);
}

/* Check if product matches the selected categories.
   filters is an array; empty = match all; otherwise OR (product in ANY selected cat). */
function matchesCat(product, filters) {
  if (!filters || !filters.length) return true;
  const cats = parseCats(product.category);
  return filters.some(f => cats.includes(f));
}

/* Is this product flagged as "popular"? Accepts x, yes, y, true, ✓, 1 (any case). */
function isPopular(product) {
  const v = String(product && product.popular != null ? product.popular : '').trim().toLowerCase();
  return ['x', 'yes', 'y', 'true', '✓', '1'].includes(v);
}

/* Get all unique sizes available for a product
   Handles both "35,36,37" and "Color1:35,36|Color2:37,38" formats */
function getProductSizes(product) {
  if (!product || !product.sizes) return [];
  const variants = parseSizeVariants(product.sizes);
  const all = new Set();
  // "*" is the full size run (used to show sold-out sizes), so skip it in filters
  Object.entries(variants.map).forEach(([colour, arr]) => {
    if (variants.isVariant && colour === '*') return;
    arr.forEach(s => all.add(s));
  });
  return [...all];
}

/* Check if a product has ANY of the selected sizes available.
   sizes is an array; empty = match all. */
function matchesSize(product, sizes) {
  if (!sizes || !sizes.length) return true;
  const ps = getProductSizes(product);
  return sizes.some(s => ps.includes(s));
}

/* ---- Multi-select filter helpers (shared by pre-orders + in-stocks) ---- */
function toggleVal(arr, v) {
  const i = arr.indexOf(v);
  if (i >= 0) arr.splice(i, 1); else arr.push(v);
  return arr;
}
function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}
/* Build the HTML for one row of filter chips */
function buildChips(values, selected, toggleFn) {
  return values.map(v =>
    `<button type="button" class="fchip${selected.includes(v) ? ' on' : ''}" ` +
    `data-v="${escAttr(v)}" onclick="${toggleFn}(this.dataset.v)">${v}</button>`
  ).join('');
}
function openFilterSheet(ns) {
  const sheet = document.getElementById(ns === 'po' ? 'poFilterSheet' : 'isFilterSheet');
  const back  = document.getElementById(ns === 'po' ? 'poSheetBackdrop' : 'isSheetBackdrop');
  if (sheet) sheet.classList.add('open');
  if (back)  back.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeFilterSheet(ns) {
  const sheet = document.getElementById(ns === 'po' ? 'poFilterSheet' : 'isFilterSheet');
  const back  = document.getElementById(ns === 'po' ? 'poSheetBackdrop' : 'isSheetBackdrop');
  if (sheet) sheet.classList.remove('open');
  if (back)  back.classList.remove('open');
  document.body.style.overflow = '';
}
function clearFilters(ns) {
  if (ns === 'po') {
    currentPoFilter = []; currentPoBrand = []; currentPoSize = [];
    poCurrentPage = 1; renderPreorders();
  } else {
    currentIsFilter = []; currentIsBrand = []; currentIsSize = [];
    renderInstocks();
  }
}
/* Update the little count badge on the Filters button */
function updateFilterCount(ns) {
  const groups = ns === 'po'
    ? [currentPoFilter, currentPoBrand, currentPoSize]
    : [currentIsFilter, currentIsBrand, currentIsSize];
  const n = groups.reduce((acc, arr) => acc + arr.length, 0);
  const badge = document.getElementById(ns === 'po' ? 'poFilterCount' : 'isFilterCount');
  if (!badge) return;
  badge.textContent = n;
  badge.style.display = n > 0 ? '' : 'none';
}

/* Sort sizes numerically when possible (EU sizes like 35, 36, 37.5) */
function sortSizes(sizes) {
  return [...sizes].sort((a, b) => {
    const na = parseFloat(a), nb = parseFloat(b);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return String(a).localeCompare(String(b));
  });
}

/* ============================================================
   PRE-ORDERS
   ============================================================ */
async function loadPreorders() {
  poLoaded = true;
  const $load  = document.getElementById('po-loading');
  const $grid  = document.getElementById('po-grid');
  const $empty = document.getElementById('po-empty');
  const $demo  = document.getElementById('po-demo-notice');
  const $setup = document.getElementById('po-setup-notice');

  $load.style.display = 'block'; $grid.innerHTML = ''; $empty.style.display = 'none';

  if (!CONFIG.PREORDER_SHEET_ID || CONFIG.DEMO_MODE) {
    $demo.style.display = 'block';
    $setup.style.display = CONFIG.PREORDER_SHEET_ID ? 'none' : 'block';
    poProducts = DEMO_PREORDERS;
  } else {
    $demo.style.display = 'none'; $setup.style.display = 'none';
    try {
      const col = poCollection();
      const allRows = await fetchSheet(CONFIG.PREORDER_SHEET_ID, CONFIG.PREORDER_SHEET_GID);
      const want = col.page.toLowerCase();
      const rows = allRows.filter(r => rowPages(r).includes(want));
      poProducts = rows.filter(r => (r['Product Name'] || r['name'] || '').trim()).map(r => ({
        category: r['Category'] || r['category'] || 'Other',
        name: r['Product Name'] || r['name'] || '',
        brand: r['Brand'] || r['brand'] || '',
        price: r['Price (BND)'] || r['Price'] || r['price'] || '',
        qty: r['Quantity'] || r['qty'] || '',
        photo: r['Photo URL'] || r['photo'] || '',
        photos: r['Photos'] || r['photos'] || '',
        desc: r['Description'] || r['desc'] || '',
        colors: r['Colors'] || r['colors'] || '',
        sizes: r['Sizes'] || r['sizes'] || '',
        sizeChart: r['Size Chart'] || r['sizeChart'] || '',
        popular: r['Popular'] || r['popular'] || '',
      }));
    } catch(e) {
      poProducts = DEMO_PREORDERS;
      $demo.style.display = 'block';
      $demo.innerHTML = `⚠️ <strong>Could not load sheet:</strong> ${e.message}. Showing demo data.`;
      console.error('Pre-order fetch error:', e);
    }
  }
  $load.style.display = 'none';
  currentPoFilter = []; currentPoBrand = []; currentPoSize = [];
  renderPreorders();
}

/* Build compact page number list with ellipsis, e.g. 1 2 ... 5 6 */
function buildPageNumbers(current, total) {
  if (total <= 7) return Array.from({length: total}, (_, i) => i + 1);
  const pages = [];
  pages.push(1);
  if (current > 3) pages.push('...');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i);
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
}

function togglePoFilter(v) { toggleVal(currentPoFilter, v); poCurrentPage = 1; history.replaceState({}, '', poBasePath()); renderPreorders(); }
function togglePoBrand(v)  { toggleVal(currentPoBrand, v);  poCurrentPage = 1; history.replaceState({}, '', poBasePath()); renderPreorders(); }
function togglePoSize(v)   { toggleVal(currentPoSize, v);   poCurrentPage = 1; history.replaceState({}, '', poBasePath()); renderPreorders(); }
function setPoSort(s)   { currentPoSort   = s; poCurrentPage = 1; history.replaceState({}, '', poBasePath()); renderPreorders(); }

/* Extract a numeric price for sorting. Strips currency prefixes (B$, RM) and
   any non-numeric characters. Returns NaN when no number is present. */
function priceValue(p) {
  const raw = String(p == null ? '' : p).replace(/[^0-9.]/g, '');
  const n = parseFloat(raw);
  return isNaN(n) ? NaN : n;
}

/* Sort a product list in place according to the current sort option.
   Items without a valid price are pushed to the end for price sorts. */
function sortProducts(list, sortKey) {
  if (sortKey === 'price-asc' || sortKey === 'price-desc') {
    const dir = sortKey === 'price-asc' ? 1 : -1;
    return list.sort((a, b) => {
      const pa = priceValue(a.price), pb = priceValue(b.price);
      const aNaN = isNaN(pa), bNaN = isNaN(pb);
      if (aNaN && bNaN) return 0;
      if (aNaN) return 1;
      if (bNaN) return -1;
      return (pa - pb) * dir;
    });
  }
  if (sortKey === 'name-asc') {
    return list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  }
  if (sortKey === 'popular') {
    /* Popular items float to the top; everything else keeps its original order. */
    return list.sort((a, b) => (isPopular(b) ? 1 : 0) - (isPopular(a) ? 1 : 0));
  }
  if (sortKey === 'reviewed') {
    /* Products with customer review photos float to the top. */
    return list.sort((a, b) => (productHasReviews(b) ? 1 : 0) - (productHasReviews(a) ? 1 : 0));
  }
  if (sortKey === 'sourced') {
    /* Products we have our own real-life ("sourced") photos for float to the top. */
    return list.sort((a, b) => (hasProductRealLife(b) ? 1 : 0) - (hasProductRealLife(a) ? 1 : 0));
  }
  return list;
}
function goPoPage(n) { poCurrentPage = n; setPageUrl(n); renderPreorders(); window.scrollTo({ top: document.querySelector('.products-section')?.offsetTop - 80 || 0, behavior: 'smooth' }); }

/* True when we have our own real-life ("sourced") photos tagged for this product. */
function hasProductRealLife(p) {
  return !!(p && p.name) && getRealLifeForProduct(p.name).some(r => getPhotoList(r).length);
}

/* ── Curated views ────────────────────────────────────────────────────────────
   The three curated options in the Sort dropdown NARROW the grid to the pairs
   that qualify, instead of only floating them to the top. Picking "Customer
   Reviews" and still being shown the whole catalogue underneath was confusing.
   Keyed by the same value as the <option> in preorders/index.html. */
const CURATED_SORTS = {
  popular:  { test: isPopular,          icon: '\u2b50', label: "hand-picked by Anggun" },
  reviewed: { test: productHasReviews,  icon: '\u2605', label: "with customer reviews" },
  sourced:  { test: hasProductRealLife, icon: '\ud83d\udcf8', label: "we've sourced before" }
};

/* One-tap button under the search bar: only the products we've already sourced.
   Same view as "Seen In Real Life" in the Sort dropdown, just easier to notice. */
function renderSourcedChip() {
  const bar = document.getElementById('poFilterBar');
  if (!bar) return;
  let btn = document.getElementById('poSourcedChip');
  const n = poProducts.filter(hasProductRealLife).length;
  if (!n) { if (btn) btn.remove(); return; }
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'poSourcedChip'; btn.className = 'sourced-chip';
    btn.onclick = () => setPoSort(currentPoSort === 'sourced' ? 'default' : 'sourced');
    bar.insertAdjacentElement('afterend', btn);
  }
  const on = currentPoSort === 'sourced';
  btn.classList.toggle('on', on);
  btn.setAttribute('aria-pressed', on);
  btn.textContent = on ? 'Show all products' : `See the ${n === 1 ? 'one' : n} we've sourced before`;
}

/* Small line above the grid explaining a curated view + a way back out. */
function renderPoCuratedNote(curated, n) {
  const $n = document.getElementById('po-curated-note');
  if (!$n) return;
  /* The sourced view has its own button (renderSourcedChip) to go back. */
  if (!curated || curated === CURATED_SORTS.sourced) { $n.style.display = 'none'; $n.innerHTML = ''; return; }
  $n.innerHTML =
    `<span class="curated-note-txt">${curated.icon} Showing ${n} ${n === 1 ? 'pair' : 'pairs'} ${curated.label}</span>` +
    `<button type="button" class="curated-note-clear" onclick="setPoSort('default')">Show all \u2192</button>`;
  $n.style.display = 'flex';
}

/* Build the "Anggun's Picks & Just Sourced" highlight strip that sits above the
   grid. Shows products flagged Popular OR that have real-life photos. Hidden
   while a search/filter is active so it never fights the filtered view. */
function renderPoHighlights() {
  const $wrap  = document.getElementById('po-highlights');
  const $track = document.getElementById('po-highlights-track');
  if (!$wrap || !$track) return;

  /* If the customer is searching or filtering, step out of the way. */
  const searchEl = document.getElementById('poSearchInput');
  const searching = !!(searchEl && searchEl.value.trim());
  const filtering = currentPoFilter.length || currentPoBrand.length || currentPoSize.length;
  /* A curated view (Most Popular / Customer Reviews / Seen In Real Life) already
     shows exactly these pairs in the grid, so the strip would be a duplicate. */
  const curatedView = !!CURATED_SORTS[currentPoSort];
  if (searching || filtering || curatedView) { $wrap.style.display = 'none'; return; }

  /* Picks only. Reviewed and real-life ("sourced") products are surfaced through
     the Sort dropdown instead, so this strip stays a clean curated shelf. */
  const items = poProducts.filter(isPopular);

  if (!items.length) { $wrap.style.display = 'none'; return; }

  $track.innerHTML = items.map(p => {
    const origIndex = poProducts.indexOf(p);
    const price = fmtPrice(p.price);
    const cat = visibleCats(p)[0] || '';
    const firstPhoto = (p.photos || p.photo || '').split(',')[0];
    return `
    <div class="po-hl-card" onclick="openProduct(${origIndex}, 'preorders')">
      <div class="po-hl-img">${imgOrPlaceholder(firstPhoto)}</div>
      <div class="po-hl-info">
        ${cat ? `<div class="po-hl-cat">${cat}</div>` : ''}
        <div class="po-hl-name">${p.name}</div>
        <div class="po-hl-price">${price}</div>
      </div>
    </div>`;
  }).join('');
  $wrap.style.display = 'block';
}

function renderPreorders() {
  const filter      = currentPoFilter;
  const brandFilter = currentPoBrand;
  const sizeFilter  = currentPoSize;
  const $grid       = document.getElementById('po-grid');
  const $empty      = document.getElementById('po-empty');
  const $catChips   = document.getElementById('poCatChips');
  const $brandChips = document.getElementById('poBrandChips');
  const $brandRow   = document.getElementById('poBrandRow');
  const $sizeChips  = document.getElementById('poSizeChips');
  const $sizeRow    = document.getElementById('poSizeRow');
  // SPA partial may have been swapped out while async load was in flight.
  if (!$grid || !$catChips) return;

  /* A collection with nothing in it yet (e.g. Raya 2027 before launch) shows
     only its empty-state message — no search box or filters to play with. */
  const hasItems = poProducts.length > 0;
  ['poSearchWrap', 'poFilterBar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = hasItems ? '' : 'none';
  });

  /* Show the curated sort options only when at least one item qualifies, so the
     dropdown never offers a choice that would change nothing. */
  const setSortOpt = (val, ok) => {
    const $o = document.querySelector('#sortSelectPO option[value="' + val + '"]');
    if ($o) $o.style.display = ok ? '' : 'none';
    /* If the hidden option was the active sort, fall back to Featured. */
    if (!ok && currentPoSort === val) currentPoSort = 'default';
  };
  setSortOpt('popular',  poProducts.some(isPopular));
  setSortOpt('reviewed', poProducts.some(productHasReviews));
  setSortOpt('sourced',  poProducts.some(hasProductRealLife));
  renderSourcedChip();

  const sheetCats   = [...new Set(poProducts.flatMap(p => visibleCats(p)))];
  const orderedCats = [...sheetCats].sort((a, b) => a.localeCompare(b));
  $catChips.innerHTML = buildChips(orderedCats, filter, 'togglePoFilter');

  const brands = [...new Set(poProducts.map(p => p.brand).filter(Boolean))].sort();
  if (brands.length > 1) {
    $brandRow.style.display = 'block';
    $brandChips.innerHTML = buildChips(brands, brandFilter, 'togglePoBrand');
  } else {
    $brandRow.style.display = 'none';
  }

  /* Populate size chips from all products' sizes */
  const allSizes = sortSizes([...new Set(poProducts.flatMap(p => getProductSizes(p)))]);
  if ($sizeRow && $sizeChips) {
    if (allSizes.length > 0) {
      $sizeRow.style.display = 'block';
      $sizeChips.innerHTML = buildChips(allSizes, sizeFilter, 'togglePoSize');
    } else {
      $sizeRow.style.display = 'none';
    }
  }

  updateFilterCount('po');

  /* Refresh the picks/sourced highlight strip above the grid. */
  renderPoHighlights();

  /* Search filter */
  const searchEl = document.getElementById('poSearchInput');
  const searchTerm = searchEl ? searchEl.value.trim().toLowerCase() : '';

  let list = poProducts.filter(p =>
    matchesCat(p, filter) &&
    (brandFilter.length === 0 || brandFilter.includes(p.brand)) &&
    matchesSize(p, sizeFilter) &&
    (!searchTerm || p.name.toLowerCase().includes(searchTerm) || (p.brand || '').toLowerCase().includes(searchTerm) || (p.category || '').toLowerCase().includes(searchTerm))
  );

  /* Curated views narrow the grid rather than just re-ordering it. */
  const curated = CURATED_SORTS[currentPoSort];
  if (curated) list = list.filter(curated.test);
  renderPoCuratedNote(curated, list.length);

  if (!list.length) { $grid.innerHTML = ''; $empty.style.display = 'block'; document.getElementById('po-pagination') && (document.getElementById('po-pagination').innerHTML = ''); return; }
  $empty.style.display = 'none';

  /* Sort (applied after filtering, before pagination) */
  const $sortSel = document.getElementById('sortSelectPO');
  if ($sortSel && $sortSel.value !== currentPoSort) $sortSel.value = currentPoSort;
  sortProducts(list, currentPoSort);

  /* Pagination */
  const totalPages = Math.ceil(list.length / PO_PER_PAGE);
  if (poCurrentPage > totalPages) poCurrentPage = totalPages;
  const startIdx = (poCurrentPage - 1) * PO_PER_PAGE;
  const pageItems = list.slice(startIdx, startIdx + PO_PER_PAGE);

  $grid.innerHTML = pageItems.map((p, i) => {
    const origIndex = poProducts.indexOf(p);
    const qty = parseInt(p.qty) || 0;
    const qc = qty <= 0 ? 'qty-none' : qty <= 3 ? 'qty-low' : 'qty-ok';
    const qt = qty <= 0 ? 'Sold Out' : qty <= 3 ? `Only ${qty} left` : `${qty} available`;
    const price = fmtPrice(p.price);
    const firstPhoto = (p.photos || p.photo || '').split(',')[0];
    /* At most ONE badge per card, and never one the current view already implies
       (every card in the Most Popular view is a pick — saying so six times is noise). */
    const inset      = realLifeInsetHtml(p);
    const isPick     = isPopular(p) && currentPoSort !== 'popular';
    /* One sticker per card: when the "we sourced it" photo is there, the pick is only a
       small note beside the price, and the sourced view leaves it out completely. */
    const showPick   = isPick && !inset;
    const pickNote   = isPick && inset && currentPoSort !== 'sourced';
    const showReview = productHasReviews(p) && !isPick && currentPoSort !== 'reviewed';
    return `
    <div class="product-card${showPick ? ' popular-pick' : ''}" onclick="openProduct(${origIndex}, 'preorders')">
      ${showPick ? `<span class="popular-badge">Anggun's Pick</span>` : ''}
      ${showReview ? '<span class="review-badge">★ Reviewed</span>' : ''}
      ${imgOrPlaceholder(firstPhoto)}
      ${inset}
      <div class="product-info">
        <div>${visibleCats(p).map(c => `<span class="tag tag-cat">${c}</span>`).join('')}</div>
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <span class="product-price">${price}</span>
          ${pickNote ? `<span class="pick-note">Anggun's pick</span>` : ''}
        </div>
        <div class="product-cta">
          <button class="btn-details" onclick="event.stopPropagation();openProduct(${origIndex},'preorders')">View Details →</button>
        </div>
      </div>
    </div>`;
  }).join('');

  /* Render pagination controls */
  const $pag = document.getElementById('po-pagination');
  if ($pag) {
    if (totalPages <= 1) { $pag.innerHTML = ''; }
    else {
      let html = `<button class="page-btn" onclick="goPoPage(${poCurrentPage - 1})" ${poCurrentPage === 1 ? 'disabled' : ''}>‹</button>`;
      const pages = buildPageNumbers(poCurrentPage, totalPages);
      pages.forEach(pg => {
        if (pg === '...') html += `<span class="page-ellipsis">…</span>`;
        else html += `<button class="page-btn${pg === poCurrentPage ? ' active' : ''}" onclick="goPoPage(${pg})">${pg}</button>`;
      });
      html += `<button class="page-btn" onclick="goPoPage(${poCurrentPage + 1})" ${poCurrentPage === totalPages ? 'disabled' : ''}>›</button>`;
      $pag.innerHTML = html;
    }
  }
}

/* ============================================================
   IN-STOCKS
   ============================================================ */
/* Takes sold pairs out of a product. "sold" is the "Sold (auto)" column, filled in by the
   2027 tracker when a sale is logged, e.g. "Brown: 35 | Silver: 37" ("Olive:" = no sizes).
   Sold sizes stay visible but crossed out; gone = nothing left, so the card is hidden. */
function applySold(colors, sizes, sold) {
  sizes = sizes || '';
  const same = { sizes, left: sizes, soldColours: [], gone: false };
  if (!(sold || '').trim()) return same;
  const key = s => String(s || '').trim().toLowerCase();
  const list = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);
  const soldMap = {};
  sold.split('|').forEach(part => {
    const [c, z] = part.split(':');
    if (key(c)) soldMap[key(c)] = list(z).map(key);
  });
  const v = parseSizeVariants(sizes);
  const colourList = v.isVariant ? Object.keys(v.map).filter(c => c !== '*') : list(colors);
  const names = colourList.length ? colourList : ['Any'];
  const hasSizes = v.isVariant || v.map['*'].length > 0;
  const soldColours = [], leftMap = {};
  names.forEach(c => {
    const all = v.isVariant ? v.map[c] : v.map['*'];
    const s = soldMap[key(c)];
    leftMap[c] = s ? all.filter(z => !s.includes(key(z))) : all;
    if (hasSizes ? !leftMap[c].length : !!s) soldColours.push(c);
  });
  const text = o => Object.entries(o).map(([c, z]) => `${c}: ${z.join(', ')}`).join(' | ');
  return {
    sizes: hasSizes ? text({ '*': variantFullSizes(v), ...leftMap }) : sizes,
    left:  hasSizes ? text(leftMap) : sizes,
    soldColours,
    gone: soldColours.length === names.length,
  };
}

async function loadInstocks() {
  isLoaded = true;
  const $load  = document.getElementById('is-loading');
  const $grid  = document.getElementById('is-grid');
  const $empty = document.getElementById('is-empty');
  const $demo  = document.getElementById('is-demo-notice');

  $load.style.display = 'block'; $grid.innerHTML = ''; $empty.style.display = 'none';

  if (!CONFIG.INSTOCK_SHEET_ID || CONFIG.DEMO_MODE) {
    $demo.style.display = 'block'; isProducts = DEMO_INSTOCKS;
  } else {
    $demo.style.display = 'none';
    try {
      const rows = await fetchSheet(CONFIG.INSTOCK_SHEET_ID, CONFIG.INSTOCK_SHEET_GID);
      isProducts = rows.map(r => ({
        category: r['Category'] || r['category'] || 'Other',
        name: r['Product Name'] || '',
        brand: r['Brand'] || '',
        price: r['Price (BND)'] || r['Price'] || '',
        photo: r['Photo URL'] || '',
        photos: r['Photos'] || '',
        desc: r['Description'] || '',
        colors: r['Colors'] || '',
        sizes: r['Sizes'] || '',
        sizeChart: r['Size Chart'] || '',
        sold: r['Sold (auto)'] || '',
      })).map(p => {
        const stock = applySold(p.colors, p.sizes, p.sold);
        return { ...p, sizes: stock.sizes, soldColours: stock.soldColours, gone: stock.gone };
      });
    } catch(e) {
      isProducts = DEMO_INSTOCKS;
      $demo.style.display = 'block';
      $demo.innerHTML = `⚠️ <strong>Could not load sheet:</strong> ${e.message}. Showing demo data.`;
      console.error('In-stock fetch error:', e);
    }
  }
  $load.style.display = 'none';
  currentIsFilter = []; currentIsBrand = []; currentIsSize = [];
  renderInstocks();
}

function toggleIsFilter(v) { toggleVal(currentIsFilter, v); renderInstocks(); }
function toggleIsBrand(v)  { toggleVal(currentIsBrand, v);  renderInstocks(); }
function toggleIsSize(v)   { toggleVal(currentIsSize, v);   renderInstocks(); }

function renderInstocks() {
  const filter      = currentIsFilter;
  const brandFilter = currentIsBrand;
  const sizeFilter  = currentIsSize;
  const $filterBar  = document.getElementById('isFilterBar');
  const $catRow     = document.getElementById('isCatRow');
  const $brandRow   = document.getElementById('isBrandRow');
  const $sizeRow    = document.getElementById('isSizeRow');
  const $catChips   = document.getElementById('isCatChips');
  const $brandChips = document.getElementById('isBrandChips');
  const $sizeChips  = document.getElementById('isSizeChips');
  const $grid       = document.getElementById('is-grid');
  const $empty      = document.getElementById('is-empty');
  if (!$grid || !$filterBar) return; // partial was swapped out
  const available = isProducts.filter(p => !p.gone);   // fully sold items come off the page

  if (!available.length) {
    $grid.innerHTML = ''; $empty.style.display = 'block';
    $filterBar.style.display = 'none';
    return;
  }
  $empty.style.display = 'none';

  const cats = [...new Set(available.flatMap(p => parseCats(p.category)))];
  const orderedCats = [...cats].sort((a, b) => a.localeCompare(b));
  if (orderedCats.length > 1) {
    $filterBar.style.display = 'flex';
    $catRow.style.display = 'block';
    $catChips.innerHTML = buildChips(orderedCats, filter, 'toggleIsFilter');
  } else {
    $catRow.style.display = 'none';
  }

  const brands = [...new Set(available.map(p => p.brand).filter(Boolean))].sort();
  if (brands.length > 1) {
    $filterBar.style.display = 'flex';
    $brandRow.style.display = 'block';
    $brandChips.innerHTML = buildChips(brands, brandFilter, 'toggleIsBrand');
  } else {
    $brandRow.style.display = 'none';
  }

  /* Populate size chips from all products' sizes */
  const allSizes = sortSizes([...new Set(available.flatMap(p => getProductSizes(p)))]);
  if ($sizeRow && $sizeChips) {
    if (allSizes.length > 0) {
      $filterBar.style.display = 'flex';
      $sizeRow.style.display = 'block';
      $sizeChips.innerHTML = buildChips(allSizes, sizeFilter, 'toggleIsSize');
    } else {
      $sizeRow.style.display = 'none';
    }
  }

  updateFilterCount('is');

  const list = available.filter(p =>
    matchesCat(p, filter) &&
    (brandFilter.length === 0 || brandFilter.includes(p.brand)) &&
    matchesSize(p, sizeFilter)
  );
  if (!list.length) { $grid.innerHTML = ''; $empty.style.display = 'block'; return; }

  $grid.innerHTML = list.map((p, i) => {
    const origIndex = isProducts.indexOf(p);
    const firstPhoto = (p.photos || p.photo || '').split(',')[0];
    return `
    <div class="product-card${isPopular(p) ? ' popular-pick' : ''}" onclick="openProduct(${origIndex}, 'instocks')">
      ${isPopular(p) ? `<span class="popular-badge">Anggun's Pick</span>` : ''}
      ${(!isPopular(p) && productHasReviews(p)) ? '<span class="review-badge">★ Reviewed</span>' : ''}
      ${imgOrPlaceholder(firstPhoto, '⚡')}
      <div class="product-info">
        ${parseCats(p.category).map(c => `<span class="tag tag-cat">${c}</span>`).join('')}
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <span class="product-price">${fmtPrice(p.price)}</span>
        </div>
        <div class="product-cta">
          <button class="btn-details" onclick="event.stopPropagation();openProduct(${origIndex},'instocks')">View Details →</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ============================================================
   PRODUCT DETAIL
   ============================================================ */
function openProduct(index, source) {
  const products = source === 'preorders' ? poProducts : isProducts;
  const p = products[index];
  if (p) setProductUrl(p, source);
  renderDetail(index, source);
}

function renderDetail(index, source) {
  const p = source === 'preorders' ? poProducts[index] : isProducts[index];
  if (!p) { return; }
  prevPage = source;

  /* Update page title for shareability */
  document.title = `${p.name} · Anggun Pesona`;

  document.querySelector('.detail-back').textContent =
    `← Back to ${source === 'preorders' ? poCollection().label : 'In-Stocks'}`;

  const $imgPanel  = document.getElementById('detail-image-panel');
  const $infoPanel = document.getElementById('detail-info-panel');

  const photoRaw   = (p.photos && p.photos.trim()) ? p.photos : (p.photo || '');
  const photoList  = photoRaw.split(',').map(u => driveUrl(u.trim())).filter(Boolean);
  const mainSrc    = photoList[0] || '';
  const hasMultiple = photoList.length > 1;
  const arrowsHtml = hasMultiple
    ? `<button class="detail-arrow detail-arrow-left" onclick="event.stopPropagation();detailImgPrev()">‹</button>
       <button class="detail-arrow detail-arrow-right" onclick="event.stopPropagation();detailImgNext()">›</button>
       <div class="detail-counter">${1} / ${photoList.length}</div>`
    : '';
  const dotsHtml = hasMultiple
    ? `<div class="detail-dots">${photoList.map((_, i) => `<span class="detail-dot${i===0?' active':''}" onclick="event.stopPropagation();detailImgGoTo(${i})"></span>`).join('')}</div>`
    : '';
  const thumbsHtml = hasMultiple
    ? `<div class="detail-thumbs">${photoList.map((src, i) =>
        `<img class="detail-thumb${i===0?' active':''}" src="${src}" alt="Photo ${i+1}" onclick="event.stopPropagation();detailImgGoTo(${i})" onerror="reviewImgFail(this)">`
      ).join('')}</div>`
    : '';
  window._detailPhotos = photoList;
  window._detailPhotoIdx = 0;
  $imgPanel.innerHTML = mainSrc
    ? `<div class="detail-image-viewer" onclick="openCarousel(window._detailPhotos, window._detailPhotoIdx)">
         <img id="detail-main-img" class="detail-image" src="${mainSrc}" alt="${p.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
         <div class="detail-img-placeholder" style="display:none">👠</div>
         ${arrowsHtml}
       </div>${dotsHtml}${thumbsHtml}`
    : `<div class="detail-img-placeholder">👠</div>`;
  // Add touch swipe to detail image viewer
  setupDetailSwipe();

  const isPreorder = source === 'preorders';
  const qty = parseInt(p.qty) || (isPreorder ? 0 : 1);
  const qc = qty <= 0 ? 'qty-none' : qty <= 3 ? 'qty-low' : 'qty-ok';
  const qt = qty <= 0 ? 'Sold Out' : qty <= 3 ? `Only ${qty} left` : `${qty} available`;
  const price = fmtPrice(p.price);
  const wa = `https://wa.me/${CONFIG.WHATSAPP}`;
  const ig = `https://instagram.com/${CONFIG.INSTAGRAM}`;
  window._waCtx = { isPreorder, name: p.name, price, wa, gone: p.gone };
  const ctaLabel = p.gone ? 'Sold out · Ask us on WhatsApp' : isPreorder ? 'Pre-order via WhatsApp' : 'Order via WhatsApp';

  const sizeVariants = parseSizeVariants(p.sizes);
  const colourList = (p.colors || '').split(',').map(c => c.trim()).filter(Boolean);
  // A colour listed in the Sizes cell with no sizes after it is sold out
  const colourSoldOut = c => (p.soldColours || []).includes(c) || sizeVariants.isVariant && sizeVariants.map[c] && !sizeVariants.map[c].length;
  const coloursHtml = colourList.length ? `
    <div class="detail-section-label">Available Colours</div>
    <div class="colour-swatches" id="colour-swatches">
      ${colourList.map(c => colourSoldOut(c)
        ? `<button class="colour-pill sold-out" disabled title="Sold out">${c}</button>`
        : `<button class="colour-pill" onclick="selectColour(this,'${c}')">${c}</button>`).join('')}
    </div>` : '';

  window._currentSizeVariants = sizeVariants;
  let initialSizes;
  if (sizeVariants.isVariant) {
    initialSizes = variantFullSizes(sizeVariants);
  } else {
    initialSizes = sizeVariants.map['*'];
  }
  const hasSizeChart = p.sizeChart && p.sizeChart.trim();
  const sizeChartBlock = hasSizeChart
    ? `<button class="size-chart-toggle" onclick="toggleSizeChart()">📏 View size chart</button>
       <div class="size-chart-table" id="sizeChartTable"><img src="${driveUrl(p.sizeChart)}" class="size-chart-img" alt="Size chart"></div>`
    : `<p class="size-chart-note">Not sure about your size? Contact us — we'll help you find the right fit.</p>`;
  const sizesHtml = initialSizes.length ? `
    <div class="detail-section-label">Available Sizes (EU)${sizeVariants.isVariant ? ' — select a colour to see what\'s left' : ''}</div>
    <div class="size-row" id="size-row">
      ${initialSizes.map(s => sizeBtnHtml(s, sizeVariants.isVariant && !getProductSizes(p).includes(s))).join('')}
    </div>
    ${sizeChartBlock}` : '';

  const tagsHtml = [
    p.category ? `<span class="tag tag-cat">${p.category}</span>` : '',
  ].filter(Boolean).join('');

  const descLabel = 'Description';

  $infoPanel.innerHTML = `
    <div class="detail-tags">${tagsHtml}</div>
    <div class="detail-brand">${p.brand}</div>
    <h1 class="detail-name">${p.name}</h1>
    <div class="detail-price">${price}</div>
    ${isPreorder && !p.gone ? '<p class="detail-days" id="detail-days" style="display:none"></p>' : ''}
    <div class="detail-section-label" style="margin-bottom:0.5rem;">${descLabel}</div>
    <p class="detail-desc">${p.desc || 'No description available.'}</p>
    ${coloursHtml}
    ${sizesHtml}
    <div class="detail-cta">
      <div class="cta-row">
        <a id="wa-cta-btn" href="${wa}" target="_blank" class="btn btn-whatsapp">${ctaLabel}</a>
        <a href="${ig}" target="_blank" class="btn btn-instagram">DM on Instagram</a>
      </div>
      <p class="detail-cta-note">${p.gone ? 'this one is sold out. message us and we\'ll help you find something similar!' : isPreorder ? 'select your preferred colour and size above, then tap to order — we\'ll confirm availability!' : 'select your preferred colour and size above, then tap to order — we\'ll assist you from there!'}</p>
    </div>`;

  showPage('detail');
  buildWaLink();
  window._currentDetailProduct = p;
  renderProductDays(p);
  renderProductRealLife(p);
  renderProductReviews(p);
  // Product pages don't fetch the Content sheet on load — do it lazily the first
  // time a detail page is opened, then re-render the real-life + reviews sections.
  ensureReviewsLoaded(() => {
    if (window._currentDetailProduct === p) { renderProductRealLife(p); renderProductReviews(p); }
  });
}

/* Detail image navigation */
function detailImgGoTo(idx) {
  const photos = window._detailPhotos;
  if (!photos || idx < 0 || idx >= photos.length) return;
  window._detailPhotoIdx = idx;
  const main = document.getElementById('detail-main-img');
  if (main) main.src = photos[idx];
  const counter = document.querySelector('.detail-counter');
  if (counter) counter.textContent = `${idx + 1} / ${photos.length}`;
  document.querySelectorAll('.detail-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  document.querySelectorAll('.detail-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
}
function detailImgNext() {
  const photos = window._detailPhotos;
  if (!photos) return;
  const next = (window._detailPhotoIdx + 1) % photos.length;
  detailImgGoTo(next);
}
function detailImgPrev() {
  const photos = window._detailPhotos;
  if (!photos) return;
  const prev = (window._detailPhotoIdx - 1 + photos.length) % photos.length;
  detailImgGoTo(prev);
}
function setupDetailSwipe() {
  const viewer = document.querySelector('.detail-image-viewer');
  if (!viewer) return;
  let startX = 0;
  viewer.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX; }, { passive: true });
  viewer.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) detailImgNext(); else detailImgPrev();
      e.preventDefault();
    }
  });
}

function buildWaLink() {
  const ctx = window._waCtx;
  if (!ctx) return;
  const colour = document.querySelector('.colour-pill.selected')?.textContent?.trim() || '';
  const size   = document.querySelector('.size-btn.selected')?.textContent?.trim() || '';
  const lines = [ctx.isPreorder
    ? `Hi Anggun Pesona! I'd like to pre-order 🛍️`
    : ctx.gone ? `Hi Anggun Pesona! I saw this is sold out. Will you have it again?`
    : `Hi Anggun Pesona! I'd like to order ⚡`,
    ``,
    `Product: ${ctx.name}`];
  if (ctx.price && ctx.price !== '—') lines.push(`Price: ${ctx.price}`);
  if (colour) lines.push(`Colour: ${colour}`);
  if (size)   lines.push(`Size: EU ${size}`);
  const btn = document.getElementById('wa-cta-btn');
  if (btn) btn.href = `${ctx.wa}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function parseSizeVariants(sizesStr) {
  if (!sizesStr) return { isVariant: false, map: { '*': [] } };
  if (sizesStr.includes(':')) {
    const map = {};
    sizesStr.split('|').forEach(part => {
      const idx = part.indexOf(':');
      if (idx === -1) return;
      const colour = part.slice(0, idx).trim();
      const sizes  = part.slice(idx + 1).split(',').map(s => s.trim()).filter(Boolean);
      if (colour) map[colour] = sizes;
    });
    return { isVariant: true, map };
  }
  return { isVariant: false, map: { '*': sizesStr.split(',').map(s => s.trim()).filter(Boolean) } };
}

function switchPhoto(url, el) {
  const main = document.getElementById('detail-main-img');
  if (main) main.src = url;
  document.querySelectorAll('.detail-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

/* Every size the product comes in. Uses the "*" entry when the sheet has one,
   e.g. "*: XS, S, M | Cocoa: XS, S | Black: M", otherwise all sizes listed. */
function variantFullSizes(variants) {
  if (variants.map['*']) return variants.map['*'];
  const all = new Set();
  Object.values(variants.map).forEach(arr => arr.forEach(s => all.add(s)));
  return [...all];
}
function sizeBtnHtml(s, soldOut) {
  return soldOut
    ? `<button class="size-btn sold-out" disabled title="Sold out">${s}</button>`
    : `<button class="size-btn" onclick="selectSize(this,'${s}')">${s}</button>`;
}

function selectColour(el, colour) {
  document.querySelectorAll('.colour-pill').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
  const variantData = window._currentSizeVariants;
  if (variantData && variantData.isVariant) {
    const full = variantFullSizes(variantData);
    const left = variantData.map[colour] || full;
    const picked = document.querySelector('.size-btn.selected')?.textContent?.trim() || '';
    const sizeRow = document.getElementById('size-row');
    if (sizeRow) {
      sizeRow.innerHTML = full.map(s => sizeBtnHtml(s, !left.includes(s))).join('');
      // Keep the size already picked, unless it is sold out in this colour
      sizeRow.querySelectorAll('.size-btn:not(.sold-out)').forEach(b => {
        if (b.textContent.trim() === picked) b.classList.add('selected');
      });
    }
  }
  buildWaLink();
}

function selectSize(el, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  buildWaLink();
}

function toggleSizeChart() {
  document.getElementById('sizeChartTable').classList.toggle('open');
}

/* ============================================================
   REVIEWS
   ============================================================ */
function getPhotoList(item) {
  const raw = (item.photos && item.photos.trim()) ? item.photos : (item.photo || '');
  return raw.split(',').map(u => driveUrl(u.trim())).filter(Boolean);
}

/* ------------------------------------------------------------------
   Review ↔ product matching (forgiving)
   A review is linked to a product via the "product" column in the
   Reviews sheet. Matching is deliberately loose so small differences
   don't break it: case-insensitive, punctuation-insensitive, and a
   "contains" test in BOTH directions — so a tag of "Drift Ballet"
   still matches the product "Dr Cardin Drift Ballet", and vice versa.
   ------------------------------------------------------------------ */
function normStr(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}
// All catalogue product names (normalised), used to keep a shared name fragment
// from leaking a badge onto a longer product. Both arrays may not be populated
// yet depending on which page loaded — that's fine, we just match on what we know.
function knownProductNames() {
  return [...(poProducts || []), ...(isProducts || [])]
    .map(p => normStr(p && p.name))
    .filter(n => n.length >= 3);
}
function reviewMatchesProduct(review, productName) {
  const tag  = normStr(review && review.product);
  const name = normStr(productName);
  // Require a real tag of at least 3 chars so a stray letter can't match everything.
  if (tag.length < 3 || name.length < 3) return false;

  // Exact match always wins.
  if (tag === name) return true;

  // Otherwise fall back to forgiving "contains" matching (so a tag of
  // "Drift Ballet" still links to "Dr Cardin Drift Ballet"). BUT if the review's
  // tag is itself the exact name of a DIFFERENT product, don't let it leak — this
  // stops "Sport Ballerina" from badging "Vanessa Suede Sport Ballerina".
  const tagIsAnotherProduct = knownProductNames().some(n => n === tag && n !== name);
  if (tagIsAnotherProduct) return false;

  return name.includes(tag) || tag.includes(name);
}
function getReviewsForProduct(productName) {
  return (reviewsData || []).filter(r => reviewMatchesProduct(r, productName));
}
function productHasReviews(p) {
  return !!(p && p.name) && getReviewsForProduct(p.name).some(r => getPhotoList(r).length);
}
// Same loose product matching, but for our own "real life" (sourced) photos.
function getRealLifeForProduct(productName) {
  return (reallifeData || []).filter(r => reviewMatchesProduct(r, productName));
}
/* Small taped polaroid on a pre-order card showing our real-life photo of that pair. */
function realLifeInsetHtml(p) {
  if (!p || !p.name) return '';
  const photos = getRealLifeForProduct(p.name).flatMap(getPhotoList);
  if (!photos.length) return '';
  const photosJson = JSON.stringify(photos).replace(/'/g, '&apos;').replace(/"/g, '&quot;');
  return `<span class="rl-inset" role="button" aria-label="See our real photos" onclick="event.stopPropagation();openCarouselFromBadge('${photosJson}', 0)">
    <span class="wm-box"><img src="${photos[0]}" alt="Real-life photo" loading="lazy" onerror="this.closest('.rl-inset').remove()"></span>
    <span class="rl-label">we sourced it</span>
  </span>`;
}

/* Build one review "polaroid" card from a review/bridal item.
   Returns '' when the item has no usable photos. Shared by the Reviews
   page groups AND the product-detail reviews section. */
function buildReviewCard(item, altLabel) {
  const photos = getPhotoList(item);
  if (!photos.length) return '';
  const photosJson = JSON.stringify(photos).replace(/'/g, "&apos;").replace(/"/g, "&quot;");
  let photosHtml = '';
  if (photos.length > 1) {
    const moreCnt = photos.length - 4;
    const moreBadge = moreCnt > 0
      ? `<div class="review-photos-more-badge" onclick="event.stopPropagation();openCarouselFromBadge('${photosJson}', 4)" style="cursor:pointer;">+${moreCnt} more</div>`
      : '';
    photosHtml = `<div class="review-photos-container">
      <div class="review-photos-grid review-photos-grid-wrapper" data-count="${photos.length}">
        ${photos.map((src, i) => `<span class="wm-box"><img src="${src}" alt="Photo ${i+1}" onclick="event.stopPropagation();openCarouselFromBadge('${photosJson}', ${i})" style="cursor:pointer;" onerror="reviewImgFail(this)"></span>`).join('')}
        ${moreBadge}
      </div>
    </div>`;
  } else {
    photosHtml = `<div class="review-photos-container">
      <div class="review-photos-grid review-photos-grid-wrapper" data-count="1">
        <span class="wm-box" style="width:100%;height:100%;"><img src="${photos[0]}" alt="${altLabel || 'Customer review'}" onclick="event.stopPropagation();openCarouselFromBadge('${photosJson}', 0)" style="cursor:pointer;width:100%;height:100%;object-fit:cover;display:block;" onerror="reviewImgFail(this)"></span>
      </div>
    </div>`;
  }
  return `<div class="review-card" onclick="event.stopPropagation()">
    ${photosHtml}
    ${item.caption ? `<div class="review-caption">${item.caption}</div>` : ''}
  </div>`;
}

/* Reviews page polaroid: always the same size, with the first two pictures of the row
   (in the Reviews sheet: product photo FIRST, chat screenshot SECOND). The rest open on tap. */
function buildTidyReview(item) {
  const photos = getPhotoList(item);
  if (!photos.length) return '';
  const isService = reviewCategory(item) === 'service';
  const cell = (src, i) => `<button type="button" class="tr-cell${i || isService ? ' tr-chat' : ''}" onclick="openCarouselFromBadge('${photosAttr(photos)}', ${i})" aria-label="${i || isService ? 'Read the review' : 'View photos'}"><span class="wm-box"><img src="${escAttr(src)}" alt="" loading="lazy" onerror="reviewImgFail(this)"></span>${i === 1 && photos.length > 2 ? `<span class="tr-more">+${photos.length - 2}</span>` : ''}</button>`;
  return `<div class="review-card">
    <div class="tr-pair">${photos.slice(0, 2).map(cell).join('')}</div>
    ${reviewWords(item) || (item.caption ? `<div class="review-caption">${item.caption}</div>` : '')}
  </div>`;
}

/* Reviews page wording for a product review: its name and a Pre-order link.
   Products not in the pre-order catalogue get a WhatsApp link instead. */
function reviewWords(item) {
  const tag = (item.product || '').trim();
  if (!tag) return '';
  const name = (item.caption || tag).replace(/^review( on)?\s+/i, '').replace(/(!| by our| and our).*$/i, '').trim();
  const po = normStr(tag).length >= 6 ? arrivalMatch(arrivalPo, tag) : null;
  const href = po ? `${po.path}?product=${encodeURIComponent(slugify(po.name))}`
    : `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(`Hi Anggun Pesona! I saw a review of the ${name} on your website 💕`)}`;
  return `<div class="review-words"><span class="rw-name">${escAttr(name)}</span><a class="rw-link" href="${escAttr(href)}">${po ? 'Pre-order' : 'Ask on WhatsApp'}</a></div>`;
}

/* Inject the "reviews for this pair" section on a product detail page.
   Hidden entirely (nothing rendered) when the product has no tagged reviews. */
function renderProductReviews(p) {
  const body = document.querySelector('#page-detail .detail-body');
  if (!body) return;
  const existing = document.getElementById('detail-reviews-section');
  if (existing) existing.remove();
  if (!p || !p.name) return;

  const matches = getReviewsForProduct(p.name);
  if (!matches.length) return;

  const cards = matches.map(item => buildReviewCard(item, 'Customer review')).filter(Boolean).join('');
  if (!cards) return;

  const n = matches.length;
  const safeName = String(p.name).replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const sec = document.createElement('div');
  sec.id = 'detail-reviews-section';
  sec.className = 'product-reviews';
  sec.innerHTML = `
    <div class="product-reviews-inner">
      <div class="pr-head">
        <div class="pr-head-txt">
          <span class="pr-eyebrow">Real reviews</span>
          <h3 class="pr-title">What our <em>angguns</em> say</h3>
        </div>
        <div class="pr-meta">${n} ${n === 1 ? 'review' : 'reviews'} · <a href="/reviews" class="pr-more-link">See all reviews →</a></div>
      </div>
      <div class="reviews-grid">${cards}</div>
    </div>`;
  body.appendChild(sec);
}

/* Inject the "How it looks like" section — our own real-life photos of a shoe
   we've sourced for our angguns. Pre-order pages only. Hidden entirely when the
   product has no tagged real-life photos. */
function renderProductRealLife(p) {
  const body = document.querySelector('#page-detail .detail-body');
  if (!body) return;
  const existing = document.getElementById('detail-reallife-section');
  if (existing) existing.remove();
  // Pre-orders only.
  if (!PO_COLLECTIONS[currentPath()]) return;
  if (!p || !p.name) return;

  const matches = getRealLifeForProduct(p.name);
  if (!matches.length) return;

  const cards = matches.map(item => buildReviewCard(item, 'Real-life photo')).filter(Boolean).join('');
  if (!cards) return;

  const safeName = String(p.name).replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const sec = document.createElement('div');
  sec.id = 'detail-reallife-section';
  sec.className = 'product-reviews product-reallife';
  sec.innerHTML = `
    <div class="product-reviews-inner">
      <div class="pr-head">
        <div class="pr-head-txt">
          <span class="pr-eyebrow">How it looks like</span>
          <h3 class="pr-title">The <em>${safeName}</em> in real life</h3>
        </div>
        <div class="pr-meta">the actual pairs we’ve sourced for our angguns</div>
      </div>
      <div class="reviews-grid">${cards}</div>
    </div>`;
  body.appendChild(sec);
}

// When a review photo fails to load, hide it. If a card ends up with no visible
// photos, hide the whole card so its decorative "tape" strip doesn't float alone.
function reviewImgFail(img) {
  img.style.display = 'none';
  const card = img.closest('.review-card');
  if (!card) return;
  const anyLeft = [...card.querySelectorAll('.review-photos-grid img')]
    .some(i => i.style.display !== 'none');
  if (!anyLeft) card.style.display = 'none';
}

// Sort one review into 'shoes', 'bags', or 'service'.
// An optional "category" field on the review wins; otherwise we guess from
// the product name (blank product = service, name mentions a bag = bags).
function reviewCategory(item) {
  const explicit = (item.category || '').trim().toLowerCase();
  if (explicit) {
    if (/serv|kind|word/.test(explicit)) return 'service';
    if (/bag|tote|pouch|clutch|purse|backpack/.test(explicit)) return 'bags';
    return 'shoes';
  }
  const prod = (item.product || '').trim().toLowerCase();
  if (!prod) return 'service';
  if (/bag|tote|pouch|clutch|purse|backpack|handbag/.test(prod)) return 'bags';
  return 'shoes';
}

function showReviewGroup(tab, key) {
  tab.parentElement.querySelectorAll('.tr-tab').forEach(t => t.setAttribute('aria-pressed', t === tab));
  document.querySelectorAll('#reviews-groups .review-group').forEach(g => { g.hidden = g.dataset.group !== key; });
}

function renderReviews() {
  const $rFilter = document.getElementById('reviews-filter');
  const $rGroups = document.getElementById('reviews-groups');
  const $rEmpty  = document.getElementById('reviews-empty');
  const $bGrid   = document.getElementById('bridal-reviews-grid');
  const $bEmpty  = document.getElementById('bridal-reviews-empty');
  const $sGrid   = document.getElementById('sourced-grid');
  const $sEmpty  = document.getElementById('sourced-empty');
  if (!$rGroups || !$bGrid || !$sGrid) return; // not on reviews page

  // The filter bar is retired — reviews are now grouped into three simple
  // categories, so a chip filter would just duplicate the group headings.
  if ($rFilter) { $rFilter.innerHTML = ''; $rFilter.style.display = 'none'; }

  // Render regular reviews — sorted into three fixed categories.
  const usable = (reviewsData || []).filter(it => getPhotoList(it).length);
  if (usable.length) {
    $rEmpty.style.display = 'none';

    // Three buckets, shown in this order. Each review is sorted by
    // reviewCategory() — blank product = service, "bag/tote/…" = bags,
    // everything else = shoes.
    const CATS = [{ key: 'shoes' }, { key: 'bags' }, { key: 'service' }];
    const buckets = { shoes: [], bags: [], service: [] };
    usable.forEach(item => buckets[reviewCategory(item)].push(item));

    // Only render categories that actually have reviews. Show the heading
    // only when more than one category is present (a lone group needs none).
    const present = CATS.filter(c => buckets[c.key].length);
    const multi = present.length > 1;
    // One tab per group, one row of polaroids at a time ("See all" opens the rest).
    const short = { shoes: 'Shoes', bags: 'Bags', service: 'Service' };
    $rGroups.innerHTML = (multi ? `<div class="tr-tabs">${present.map((c, i) =>
      `<button type="button" class="tr-tab" aria-pressed="${!i}" onclick="showReviewGroup(this, '${c.key}')">${short[c.key]}</button>`).join('')}</div>` : '')
      + present.map((c, i) => {
        const cards = buckets[c.key].map(buildTidyReview).filter(Boolean);
        return `<div class="review-group" data-group="${c.key}"${i ? ' hidden' : ''}>
          <div class="reviews-grid tidy">${cards.join('')}</div>
          ${cards.length > 3 ? `<button type="button" class="month-more tr-all" onclick="this.previousElementSibling.classList.add('show-all');this.remove()">See all ${cards.length}</button>` : ''}
        </div>`;
      }).join('');
  } else {
    $rGroups.innerHTML = '';
    $rEmpty.style.display = 'block';
  }

  // Render bridal reviews
  if (bridalData.length) {
    $bEmpty.style.display = 'none';
    $bGrid.innerHTML = bridalData.map(item => buildReviewCard(item, 'Bridal review')).filter(Boolean).join('');
  } else {
    $bGrid.innerHTML = '';
    $bEmpty.style.display = 'block';
  }

  // Render sourced photos, month by month: one cover photo per batch, all the same size.
  // Cards that aren't a month (Sekkeis's ask): kept in the Sourced tab, not shown here.
  const notMonth = /machino|sport series/i;
  const ordered = (sourcedData || []).map(it => ({
    caption: (it.caption || '').trim(),
    photos: (it.url || it.photos || it.photo || '').split(',').map(u => driveUrl(u.trim())).filter(Boolean)
  })).filter(it => it.photos.length && !notMonth.test(it.caption));
  $sEmpty.style.display = ordered.length ? 'none' : 'block';
  $sGrid.innerHTML = ordered.map(it => {
    const n = it.photos.length;
    return `<button type="button" class="month-card" onclick="openCarouselFromBadge('${photosAttr(it.photos)}', 0)">
      <span class="month-photo"><span class="wm-box"><img src="${escAttr(it.photos[0])}" alt="${escAttr(it.caption)}" loading="lazy" onerror="reviewImgFail(this)"></span>${n > 1 ? `<span class="arr-count">1/${n}</span>` : ''}</span>
      <span class="month-name">${escAttr(it.caption)}</span>
    </button>`;
  }).join('');
  const $more = document.getElementById('sourced-more');
  if ($more) {
    $more.style.display = ordered.length > 4 ? '' : 'none';
    $more.onclick = () => {
      const open = $sGrid.classList.toggle('show-all');
      $more.setAttribute('aria-expanded', open);
      $more.textContent = open ? 'Show fewer' : 'See older batches';
    };
  }
}

/* A photo list, safe to put inside onclick="openCarouselFromBadge('…')". */
function photosAttr(photos) {
  return JSON.stringify(photos).replace(/&/g, '&amp;').replace(/'/g, '&#92;&#39;').replace(/"/g, '&quot;');
}

function switchReviewPhoto(thumb, mainId, src) {
  document.getElementById(mainId).src = src;
  thumb.closest('.review-thumbs').querySelectorAll('.review-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   PHOTO CAROUSEL
   ============================================================ */
let carouselState = {
  photos: [],
  currentIndex: 0,
  touchStart: 0,
  touchEnd: 0
};

function openCarousel(photos, startIndex = 0) {
  if (!photos || photos.length === 0) return;
  carouselState.photos = photos;
  carouselState.currentIndex = Math.max(0, Math.min(startIndex, photos.length - 1));
  const modal = document.getElementById('carousel-modal');
  modal.classList.add('open');
  // Default: assume product photos (supplier shots on pre-orders stay clean).
  // openCarouselFromBadge re-adds 'wm-content' for our review/real-life photos.
  modal.classList.remove('wm-content');
  document.body.style.overflow = 'hidden';
  initCarouselZoom();
  updateCarousel();
}

function openCarouselFromBadge(photosJson, startIndex) {
  try {
    const photos = JSON.parse(photosJson);
    openCarousel(photos, startIndex);
    // These are our own review / real-life photos, so mark the enlarged
    // viewer as watermarkable even on pre-order pages (body.wm-off).
    document.getElementById('carousel-modal').classList.add('wm-content');
  } catch (e) {
    console.error('Failed to parse photos:', e);
  }
}

function closeCarousel() {
  carouselState.photos = [];
  resetCarouselZoom();
  const modal = document.getElementById('carousel-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function carouselNext() {
  if (carouselState.currentIndex < carouselState.photos.length - 1) {
    carouselState.currentIndex++;
    updateCarousel();
  }
}

function carouselPrev() {
  if (carouselState.currentIndex > 0) {
    carouselState.currentIndex--;
    updateCarousel();
  }
}

function updateCarousel() {
  resetCarouselZoom();
  const photo = carouselState.photos[carouselState.currentIndex];
  document.getElementById('carousel-img').src = photo;
  document.getElementById('carousel-counter-text').textContent =
    `${carouselState.currentIndex + 1} / ${carouselState.photos.length}`;

  // Update nav button states
  document.querySelector('.carousel-prev').classList.toggle('disabled', carouselState.currentIndex === 0);
  document.querySelector('.carousel-next').classList.toggle('disabled', carouselState.currentIndex === carouselState.photos.length - 1);
}

/* ---------- Zoom inside the carousel ----------
   So customers can read small size charts on catalogue photos.
   Phones: pinch to zoom, drag to move around, double-tap to zoom in/out.
   Computers: click to zoom in/out, drag to move, mouse wheel to zoom.
   When NOT zoomed, a sideways swipe still changes photo as before.
   Only the photo is scaled; the watermark (on .carousel-viewer::after)
   stays put. */
const CZ_MAX = 5;          // furthest zoom
const CZ_TAP_ZOOM = 2.5;   // zoom level for a click / double-tap
let cz = { s: 1, x: 0, y: 0 };
let czInit = false;

function czEls() {
  const viewer = document.querySelector('#carousel-modal .carousel-viewer');
  return { viewer, img: viewer && viewer.querySelector('.carousel-img') };
}

function czApply(animate) {
  const { viewer, img } = czEls();
  if (!img) return;
  img.style.transition = animate ? 'transform 0.25s ease' : 'none';
  img.style.transform = cz.s === 1 ? '' : `translate(${cz.x}px, ${cz.y}px) scale(${cz.s})`;
  viewer.classList.toggle('zoomed', cz.s > 1);
}

function resetCarouselZoom() {
  cz = { s: 1, x: 0, y: 0 };
  czApply(false);
}

// Keep the zoomed photo from being dragged off-screen.
function czClamp() {
  const { viewer, img } = czEls();
  const maxX = Math.max(0, (img.offsetWidth * cz.s - viewer.clientWidth) / 2);
  const maxY = Math.max(0, (img.offsetHeight * cz.s - viewer.clientHeight) / 2);
  cz.x = Math.min(maxX, Math.max(-maxX, cz.x));
  cz.y = Math.min(maxY, Math.max(-maxY, cz.y));
}

// Zoom to level `s`, keeping the screen point (px, py) still.
function czZoomAt(s, px, py, animate) {
  const { viewer, img } = czEls();
  s = Math.min(CZ_MAX, Math.max(1, s));
  const r = viewer.getBoundingClientRect();
  const cx = r.left + img.offsetLeft + img.offsetWidth / 2;
  const cy = r.top + img.offsetTop + img.offsetHeight / 2;
  const k = s / cz.s;
  cz.x = (px - cx) - ((px - cx) - cz.x) * k;
  cz.y = (py - cy) - ((py - cy) - cz.y) * k;
  cz.s = s;
  if (s === 1) { cz.x = 0; cz.y = 0; }
  czClamp();
  czApply(animate);
}

function czToggleAt(px, py) {
  if (cz.s > 1) czZoomAt(1, px, py, true);
  else czZoomAt(CZ_TAP_ZOOM, px, py, true);
}

function initCarouselZoom() {
  if (czInit) return;
  const { viewer } = czEls();
  if (!viewer) return;
  czInit = true;

  /* --- Touch (phones & tablets) --- */
  let t = null;        // current gesture
  let lastTap = 0;
  let lastTouch = 0;   // phones also fire fake mouse clicks after a tap; ignore those
  const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  const mid = (a, b) => ({ x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 });

  viewer.addEventListener('touchstart', e => {
    lastTouch = Date.now();
    if (e.touches.length === 2) {
      const m = mid(e.touches[0], e.touches[1]);
      t = { mode: 'pinch', d: dist(e.touches[0], e.touches[1]), s: cz.s, mx: m.x, my: m.y, moved: true };
    } else if (e.touches.length === 1) {
      const p = e.touches[0];
      t = { mode: cz.s > 1 ? 'pan' : 'swipe', sx: p.clientX, sy: p.clientY,
            ox: cz.x, oy: cz.y, moved: false };
    }
  }, { passive: true });

  viewer.addEventListener('touchmove', e => {
    if (!t) return;
    e.preventDefault();
    if (t.mode === 'pinch' && e.touches.length === 2) {
      const m = mid(e.touches[0], e.touches[1]);
      // Pan with the fingers' midpoint, then zoom around it.
      cz.x += m.x - t.mx; cz.y += m.y - t.my;
      t.mx = m.x; t.my = m.y;
      czZoomAt(t.s * dist(e.touches[0], e.touches[1]) / t.d, m.x, m.y, false);
    } else if (e.touches.length === 1) {
      const p = e.touches[0];
      if (Math.abs(p.clientX - t.sx) > 8 || Math.abs(p.clientY - t.sy) > 8) t.moved = true;
      if (t.mode === 'pan') {
        cz.x = t.ox + (p.clientX - t.sx);
        cz.y = t.oy + (p.clientY - t.sy);
        czClamp();
        czApply(false);
      }
    }
  }, { passive: false });

  viewer.addEventListener('touchend', e => {
    lastTouch = Date.now();
    if (!t) return;
    if (t.mode === 'pinch') {
      if (e.touches.length === 1) {
        // One finger lifted: carry on panning with the other.
        const p = e.touches[0];
        t = { mode: cz.s > 1 ? 'pan' : 'none', sx: p.clientX, sy: p.clientY, ox: cz.x, oy: cz.y, moved: true };
        return;
      }
      if (cz.s < 1.05) resetCarouselZoom();
      t = null;
      return;
    }
    if (e.touches.length) return;
    const p = e.changedTouches[0];
    if (!t.moved) {
      const now = Date.now();
      if (now - lastTap < 300) {        // double-tap
        czToggleAt(p.clientX, p.clientY);
        lastTap = 0;
      } else {
        lastTap = now;
      }
    } else if (t.mode === 'swipe') {
      const dx = t.sx - p.clientX;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.sy - p.clientY)) {
        dx > 0 ? carouselNext() : carouselPrev();
      }
    }
    t = null;
  });

  /* --- Mouse (computers) --- */
  let m = null;
  viewer.addEventListener('mousedown', e => {
    if (e.button !== 0 || Date.now() - lastTouch < 800) return;
    e.preventDefault();
    m = { sx: e.clientX, sy: e.clientY, ox: cz.x, oy: cz.y, moved: false };
  });
  window.addEventListener('mousemove', e => {
    if (!m) return;
    if (Math.abs(e.clientX - m.sx) > 4 || Math.abs(e.clientY - m.sy) > 4) m.moved = true;
    if (m.moved && cz.s > 1) {
      viewer.classList.add('dragging');
      cz.x = m.ox + (e.clientX - m.sx);
      cz.y = m.oy + (e.clientY - m.sy);
      czClamp();
      czApply(false);
    }
  });
  window.addEventListener('mouseup', e => {
    if (!m) return;
    viewer.classList.remove('dragging');
    if (!m.moved) czToggleAt(e.clientX, e.clientY);
    m = null;
  });
  viewer.addEventListener('wheel', e => {
    e.preventDefault();
    czZoomAt(cz.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY, false);
  }, { passive: false });

  // Re-fit if the window is resized/rotated while zoomed.
  window.addEventListener('resize', () => { if (cz.s > 1) { czClamp(); czApply(false); } });
}

// Update keyboard listener to handle carousel
document.addEventListener('keydown', e => {
  const modal = document.getElementById('carousel-modal');
  if (modal.classList.contains('open')) {
    if (e.key === 'Escape') closeCarousel();
    if (e.key === 'ArrowLeft') carouselPrev();
    if (e.key === 'ArrowRight') carouselNext();
  } else {
    if (e.key === 'Escape') closeLightbox();
  }
});

/* ============================================================
   CONTACT LINKS
   ============================================================ */
function applyContactLinks() {
  const wa = `https://wa.me/${CONFIG.WHATSAPP}`;
  const ig = `https://instagram.com/${CONFIG.INSTAGRAM}`;
  const map = {
    'bridal-wa':           `${wa}?text=${encodeURIComponent(CONFIG.WA_MSG_BRIDAL)}`,
    'bridal-ig':           ig,
    'bridal-wa-catalogue': `${wa}?text=${encodeURIComponent('Hi Anggun Pesona! I\'d love to see a sample bridal catalogue 📖')}`,
    'about-wa':            `${wa}?text=${encodeURIComponent(CONFIG.WA_MSG_GENERAL)}`,
    'about-ig':            ig,
    'footer-wa':           `${wa}?text=${encodeURIComponent(CONFIG.WA_MSG_GENERAL)}`,
    'footer-ig':           ig,
    'rnd-ig':              ig,
  };
  for (const [id, href] of Object.entries(map)) { const el = document.getElementById(id); if (el) el.href = href; }
}

/* ============================================================
   NOTIFY SIGNUPS
   ============================================================ */
function handleNotify() {
  const email = document.getElementById('notifyEmail').value.trim();
  const $msg  = document.getElementById('notifyMsg');
  if (!email.includes('@')) { $msg.textContent = 'please enter a valid email address'; $msg.style.display='block'; return; }
  window.open(`https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(CONFIG.WA_MSG_NOTIFY + ' My email: ' + email)}`, '_blank');
  $msg.textContent = '✨ redirecting to whatsapp — see you soon!'; $msg.style.display='block';
  document.getElementById('notifyEmail').value = '';
}

function handleShopNotify() {
  const email = document.getElementById('shopEmail').value.trim();
  const $msg  = document.getElementById('shopMsg');
  if (!email.includes('@')) { $msg.textContent = 'please enter a valid email address'; $msg.style.display='block'; return; }
  window.open(`https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(CONFIG.WA_MSG_NOTIFY + ' My email: ' + email)}`, '_blank');
  $msg.textContent = '✨ redirecting to whatsapp — talk soon!'; $msg.style.display='block';
  document.getElementById('shopEmail').value = '';
}

/* ============================================================
   ABOUT — BRANDS LIST
   ============================================================ */
const DEFAULT_BRANDS = ['Dr Cardin','KEEP HOUSE','My Ballerine','Milliot & Co','Happy2U','Nazifi Nasri','Brik','Machino','Christy Ng','Atikota','Fayt','Cekhas','Berlynn','Hello Daisy Club'];

function initBrandsList() {
  const $list = document.getElementById('brandPillList');
  if (!$list) return;
  if (!DEFAULT_BRANDS.length) {
    $list.innerHTML = '<span style="font-family:\'Caveat\',cursive;font-size:1.1rem;color:var(--text-light);">brands coming soon</span>';
    return;
  }
  $list.innerHTML = DEFAULT_BRANDS.map(b => `<span class="brand-pill">${b}</span>`).join('');
}

/* ============================================================
   SCROLL + INIT
   ============================================================ */
window.addEventListener('scroll', () => {
  document.getElementById('scrollTop').classList.toggle('vis', window.scrollY > 400);
});
document.addEventListener('DOMContentLoaded', () => {
  initCurrentPage();
});

/* ============================================================
   PHOTO PROTECTION — deters casual saving of images.
   NOTE: a determined person can still capture images (screenshots,
   dev tools). This stops right-click "Save Image As" and drag-saving,
   and every photo also carries a visible watermark (see styles.css).
   ============================================================ */
// Pre-order catalogue photos come from suppliers (not our own shots),
// so they are left unwatermarked. This flag turns the watermark off
// for all pre-order pages (grid, detail, carousel & lightbox).
// Uses PAGE_ROUTES, so every pre-order page (/preorders, /bags,
// /apparels, /sport-series, /raya-2027 …) is covered automatically.
if (getCurrentPage() === 'preorders') {
  document.body.classList.add('wm-off');
}
document.addEventListener('contextmenu', e => {
  if (e.target.closest('img, .wm-box, .detail-image-viewer, .carousel-viewer, .lightbox, .product-img-placeholder')) {
    e.preventDefault();
  }
});
document.addEventListener('dragstart', e => {
  if (e.target.tagName === 'IMG') e.preventDefault();
});
