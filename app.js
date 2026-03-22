// ═══════════════════════════════════════
//  DIL DROP — app.js
//  WhatsApp: 9028582201
// ═══════════════════════════════════════

const WA = '919028582201';

// ── DATA ──────────────────────────────
const CARDS = [
  { id:'c1', name:'Birthday Bliss Card', emoji:'🎂', bg:'#FFF0F5', price:49, cat:'birthday', tagCls:'tag-birthday', tagLbl:'Birthday', desc:'Pink confetti design with Marathi birthday calligraphy. QR code on the back.' },
  { id:'c2', name:'Sorry From the Heart', emoji:'🕊', bg:'#F0F8FF', price:49, cat:'sorry', tagCls:'tag-sorry', tagLbl:'Sorry', desc:'Soft white and dove-grey design. "Maaf Karo" in gentle Marathi calligraphy.' },
  { id:'c3', name:'Wedding Celebration Card', emoji:'💍', bg:'#FFFBF0', price:59, cat:'wedding', tagCls:'tag-wedding', tagLbl:'Wedding', desc:'Gold and maroon design. Couple names in traditional Marathi calligraphy.' },
  { id:'c4', name:'Dhanyawad Thank You Card', emoji:'🙏', bg:'#F0FFF8', price:49, cat:'thankyou', tagCls:'tag-thankyou', tagLbl:'Thank You', desc:'Warm sunflower design with "Dhanyawad" in beautiful Marathi script.' },
  { id:'c5', name:'Miss You Moon Card', emoji:'🌙', bg:'#F5F0FF', price:49, cat:'missyou', tagCls:'tag-missyou', tagLbl:'Miss You', desc:'Deep blue moonlight design. "Tumchi aathvan yete" in soft calligraphy.' },
  { id:'c6', name:'Get Well Sunshine Card', emoji:'🌻', bg:'#FFFFF0', price:49, cat:'birthday', tagCls:'tag-birthday', tagLbl:'Get Well', desc:'Warm yellow sunflower. "Lavkar bara vha" in gentle Marathi calligraphy.' },
  { id:'c7', name:'Sweet Sixteen Card', emoji:'🎉', bg:'#FFF5F0', price:59, cat:'birthday', tagCls:'tag-birthday', tagLbl:'Birthday', desc:'Vibrant celebration design with festive Marathi birthday message.' },
  { id:'c8', name:'Engagement Wishes Card', emoji:'💕', bg:'#FFF8FF', price:59, cat:'wedding', tagCls:'tag-wedding', tagLbl:'Engagement', desc:'Elegant pink and gold. Couple names beautifully arranged in Marathi.' },
];

const GIFTS = [
  { id:'g1', name:'Mini Block Puzzle', emoji:'🧱', bg:'#FFF0F5', price:25, tagCls:'tag-gift', tagLbl:'DIY Gift', desc:'9-piece wooden puzzle in heart, star, or flower shape. Occasion-themed.' },
  { id:'g2', name:'Clay Mini Kit', emoji:'🪆', bg:'#FFF5F0', price:30, tagCls:'tag-gift', tagLbl:'DIY Gift', desc:'Air-dry clay pack with a mold — receiver makes their own mini figure.' },
  { id:'g3', name:'Tiny Watercolor Painting', emoji:'🎨', bg:'#F0FFF8', price:40, tagCls:'tag-gift', tagLbl:'Handmade', desc:'Postcard-size hand-painted artwork. Created per order with occasion theme.' },
  { id:'g4', name:'Handmade Bookmark', emoji:'🔖', bg:'#F5F0FF', price:12, tagCls:'tag-gift', tagLbl:'Handmade', desc:'Pressed flower or hand-painted bookmark. Loved by students and readers.' },
  { id:'g5', name:'Mini Scented Candle', emoji:'🕯', bg:'#FFFBF0', price:30, tagCls:'tag-gift', tagLbl:'Aromatic', desc:'Small beeswax or paraffin candle — rose or jasmine scent. Beautiful.' },
  { id:'g6', name:'Seed Paper Card', emoji:'🌱', bg:'#F0FFF5', price:25, tagCls:'tag-gift', tagLbl:'Plantable', desc:'The card itself is plantable — receiver plants it and flowers grow.' },
  { id:'g7', name:'Dried Flower Petals Potli', emoji:'🌸', bg:'#FFF0F5', price:15, tagCls:'tag-gift', tagLbl:'Natural', desc:'Rose, marigold, or lavender in a small muslin potli. Smells beautiful.' },
  { id:'g8', name:'Chocolate Box (2 pcs)', emoji:'🍫', bg:'#FFF5F0', price:20, tagCls:'tag-gift', tagLbl:'Sweet', desc:'2 Dairy Milk or local mithai, beautifully tissue-paper wrapped.' },
];

// ── STATE ─────────────────────────────
let likes = JSON.parse(localStorage.getItem('dd_likes') || '[]');
let cart  = JSON.parse(localStorage.getItem('dd_cart')  || '[]');
let currentFilter = 'all';
let selectedTier  = { price: '', name: '' };

// ── CURSOR ────────────────────────────
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top  = e.clientY + 'px';
});
document.addEventListener('mouseover', e => {
  const hover = e.target.closest('a,button,.occ-chip,.feature-card,.product-card,.tier-card,.qr-feat,.cart-item,.occ-chip,.fbtn');
  if (hover) {
    cursor.style.transform = 'translate(-50%,-50%) scale(1.6)';
    cursor.style.background = 'rgba(192,57,107,.1)';
  } else {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = 'transparent';
  }
});

// ── NAVBAR ────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── PAGE NAVIGATION ───────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const pg = document.getElementById('page-' + name);
  if (pg) pg.classList.add('active');

  // Update nav active
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => {
    const oc = l.getAttribute('onclick') || '';
    if (oc.includes("'" + name + "'")) l.classList.add('active');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('navLinks').classList.remove('open');

  // Page-specific init
  if (name === 'cards')   renderCards(currentFilter);
  if (name === 'gifts')   renderGifts();
  if (name === 'likes')   renderLikes();
  if (name === 'cart')    renderCart();

  setTimeout(initReveal, 150);
}

// ── SCROLL REVEAL ─────────────────────
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.1 });

function initReveal() {
  document.querySelectorAll('.rv:not(.vis)').forEach(el => ro.observe(el));
}
window.addEventListener('load', () => {
  initReveal();
  renderCards('all');
  renderGifts();
  updateBadges();
  startFloatingHearts();
  startNameRotation();
});

// ── FLOATING HEARTS ───────────────────
function startFloatingHearts() {
  const hc = document.getElementById('floatingHearts');
  if (!hc) return;
  const emojis = ['💕','💗','💝','💖','🌸','✨','💫'];
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'heart-p';
    h.textContent = emojis[~~(Math.random() * emojis.length)];
    h.style.cssText = `left:${Math.random()*100}%;top:-20px;font-size:${.8+Math.random()*.8}rem;animation-duration:${5+Math.random()*6}s;animation-delay:${Math.random()*2}s`;
    hc.appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }, 1500);
}

// ── PHONE NAME ROTATION ───────────────
function startNameRotation() {
  const names = [
    'Happy Birthday<br/><em>Priya ✨</em>',
    'I Miss You<br/><em>Rohan 💙</em>',
    'So Sorry<br/><em>Aisha 🕊</em>',
    'Thank You<br/><em>Rahul 🙏</em>',
    'You Are Amazing<br/><em>Sneha 🌸</em>',
  ];
  let i = 0;
  setInterval(() => {
    const el = document.getElementById('screenName');
    if (!el) return;
    i = (i + 1) % names.length;
    el.style.opacity = '0';
    setTimeout(() => { el.innerHTML = names[i]; el.style.opacity = '1'; }, 300);
    el.style.transition = 'opacity .3s';
  }, 3000);
}

// ── BUILD PRODUCT CARD HTML ───────────
function buildCard(item, type) {
  const isLiked  = likes.includes(item.id);
  const inCart   = cart.find(c => c.id === item.id);
  return `
  <div class="product-card rv" id="card-${item.id}">
    <div class="product-img" style="background:${item.bg}">
      <span style="font-size:4rem">${item.emoji}</span>
      <button class="like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${item.id}','${type}')" title="${isLiked ? 'Unlike' : 'Like'}">
        ${isLiked ? '❤️' : '🤍'}
      </button>
    </div>
    <div class="product-body">
      <span class="product-tag ${item.tagCls}">${item.tagLbl}</span>
      <div class="product-name">${item.name}</div>
      <div class="product-desc">${item.desc}</div>
      <div class="product-price">₹${item.price}</div>
      <div class="product-actions">
        <button class="btn-add-cart" onclick="addToCart('${item.id}','${type}')">${inCart ? '✓ Added' : '🛒 Add to Cart'}</button>
        <button class="btn-buy-now" onclick="showPage('buy')">Buy Now</button>
      </div>
    </div>
  </div>`;
}

// ── RENDER CARDS ─────────────────────
function renderCards(filter) {
  currentFilter = filter;
  const grid = document.getElementById('cardsGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? CARDS : CARDS.filter(c => c.cat === filter);
  grid.innerHTML = filtered.map(c => buildCard(c, 'card')).join('');
  setTimeout(initReveal, 100);
}

// ── RENDER GIFTS ──────────────────────
function renderGifts() {
  const grid = document.getElementById('giftsGrid');
  if (!grid) return;
  grid.innerHTML = GIFTS.map(g => buildCard(g, 'gift')).join('');
  setTimeout(initReveal, 100);
}

// ── FILTER CARDS ──────────────────────
function filterCards(filter, btn) {
  document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCards(filter);
}

// ── LIKES ─────────────────────────────
function toggleLike(id, type) {
  const idx = likes.indexOf(id);
  if (idx === -1) {
    likes.push(id);
  } else {
    likes.splice(idx, 1);
  }
  localStorage.setItem('dd_likes', JSON.stringify(likes));
  updateBadges();

  // Update button in current view
  const btn = document.querySelector(`#card-${id} .like-btn`);
  if (btn) {
    btn.classList.toggle('liked', likes.includes(id));
    btn.textContent = likes.includes(id) ? '❤️' : '🤍';
  }

  // Re-render likes page if visible
  if (document.getElementById('page-likes').classList.contains('active')) {
    renderLikes();
  }
}

function renderLikes() {
  const grid  = document.getElementById('likesGrid');
  const empty = document.getElementById('likesEmpty');
  if (!grid) return;
  const allItems = [...CARDS, ...GIFTS];
  const likedItems = allItems.filter(it => likes.includes(it.id));
  if (likedItems.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
  } else {
    empty.style.display = 'none';
    grid.innerHTML = likedItems.map(it => {
      const type = CARDS.find(c => c.id === it.id) ? 'card' : 'gift';
      return buildCard(it, type);
    }).join('');
    setTimeout(initReveal, 100);
  }
}

// ── CART ──────────────────────────────
function addToCart(id, type) {
  const allItems = [...CARDS, ...GIFTS];
  const item = allItems.find(it => it.id === id);
  if (!item) return;

  if (!cart.find(c => c.id === id)) {
    cart.push({ ...item, type });
    localStorage.setItem('dd_cart', JSON.stringify(cart));
    updateBadges();

    // Update button text
    const btn = document.querySelector(`#card-${id} .btn-add-cart`);
    if (btn) { btn.textContent = '✓ Added'; }

    // Flash feedback
    const card = document.getElementById('card-' + id);
    if (card) {
      card.style.boxShadow = '0 0 0 3px #C0396B';
      setTimeout(() => { card.style.boxShadow = ''; }, 800);
    }
  }

  // Re-render cart if visible
  if (document.getElementById('page-cart').classList.contains('active')) {
    renderCart();
  }
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  localStorage.setItem('dd_cart', JSON.stringify(cart));
  updateBadges();
  renderCart();

  // Update add-to-cart button if card is visible
  const btn = document.querySelector(`#card-${id} .btn-add-cart`);
  if (btn) btn.textContent = '🛒 Add to Cart';
}

function clearCart() {
  cart.forEach(item => {
    const btn = document.querySelector(`#card-${item.id} .btn-add-cart`);
    if (btn) btn.textContent = '🛒 Add to Cart';
  });
  cart = [];
  localStorage.setItem('dd_cart', JSON.stringify(cart));
  updateBadges();
  renderCart();
}

function renderCart() {
  const itemsEl   = document.getElementById('cartItems');
  const emptyEl   = document.getElementById('cartEmpty');
  const summaryEl = document.getElementById('cartSummary');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.style.display = 'block';
    summaryEl.style.display = 'none';
  } else {
    emptyEl.style.display = 'none';
    summaryEl.style.display = 'block';
    const total = cart.reduce((s, c) => s + c.price, 0);
    document.getElementById('cartSubtotal').textContent = '₹' + total;
    document.getElementById('cartTotal').textContent    = '₹' + total;

    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="ci-emoji" style="background:${item.bg}">${item.emoji}</div>
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-desc">${item.tagLbl}</div>
          <div class="ci-price">₹${item.price}</div>
        </div>
        <button class="ci-remove" onclick="removeFromCart('${item.id}')" title="Remove">🗑</button>
      </div>`).join('');
  }
}

// ── BADGES ────────────────────────────
function updateBadges() {
  document.getElementById('likesBadge').textContent = likes.length;
  document.getElementById('cartBadge').textContent  = cart.length;
}

// ── TIER SELECTION ────────────────────
function selectTier(price, name, el) {
  selectedTier = { price, name };
  document.querySelectorAll('.tier-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  // Sync dropdown
  const sel = document.getElementById('tierSelect');
  if (sel) sel.value = price;
  // Show price summary
  showPriceSummary(price);
}

function syncTierSelect() {
  const val = document.getElementById('tierSelect').value;
  if (!val) return;
  const tierNames = { '149':'Chhota Dil', '249':'Dil Se Box', '399':'Yaadein Box' };
  selectedTier = { price: val, name: tierNames[val] };
  // Highlight tier card
  document.querySelectorAll('.tier-card').forEach(c => {
    const p = c.querySelector('.tier-price').textContent.replace('₹','');
    c.classList.toggle('selected', p === val);
  });
  showPriceSummary(val);
}

function showPriceSummary(price) {
  const box = document.getElementById('priceSummary');
  if (!price) { box.style.display = 'none'; return; }
  box.style.display = 'block';
  document.getElementById('psPrice').textContent = '₹' + price;
  document.getElementById('psTotal').textContent = '₹' + price;
}

// ── CHAR COUNTER ──────────────────────
const msgEl = document.getElementById('msgText');
if (msgEl) {
  msgEl.addEventListener('input', () => {
    const l = msgEl.value.length;
    const el = document.getElementById('charCount');
    if (el) { el.textContent = l + ' / 300'; el.style.color = l > 280 ? '#FF7BAC' : 'rgba(255,255,255,.3)'; }
  });
}

// ── PHONE VALIDATION ──────────────────
const phEl = document.getElementById('phone');
if (phEl) {
  phEl.addEventListener('input', () => {
    phEl.value = phEl.value.replace(/\D/g, '');
    phEl.style.borderColor = phEl.value.length === 10 ? '#6EE9A0' : '';
  });
}

// ── SUBMIT ORDER ──────────────────────
function submitBuy(e) {
  e.preventDefault();
  const sender   = document.getElementById('sName').value.trim();
  const receiver = document.getElementById('rName').value.trim();
  const occasion = document.getElementById('occasion').value;
  const tier     = document.getElementById('tierSelect').value;
  const msg      = document.getElementById('msgText').value.trim();
  const address  = document.getElementById('address').value.trim();
  const phone    = document.getElementById('phone').value.trim();
  const lang     = document.querySelector('input[name="lang"]:checked')?.value || 'Marathi';
  const date     = document.getElementById('delivDate').value;
  const gift     = document.getElementById('giftPref').value;

  if (!sender || !receiver || !occasion || !tier || !msg || !address || !phone) {
    alert('Please fill all required fields marked with *'); return;
  }
  if (phone.length !== 10) { alert('Please enter a valid 10-digit WhatsApp number'); return; }

  const tierNames = { '149':'Chhota Dil (₹149)', '249':'Dil Se Box (₹249)', '399':'Yaadein Box (₹399)' };

  // Include cart items in message if any
  let cartTxt = '';
  if (cart.length > 0) {
    cartTxt = '\n\n*Cart items:*\n' + cart.map(c => `- ${c.name} (₹${c.price})`).join('\n');
  }

  const waMsg = `🌸 *New Dil Drop Order!*\n\n*From:* ${sender}\n*For:* ${receiver}\n*Occasion:* ${occasion}\n*Box:* ${tierNames[tier]}\n*Language:* ${lang}\n*Gift choice:* ${gift}\n*Delivery date:* ${date || 'ASAP'}\n*Address:* ${address}${cartTxt}\n\n*Card message:*\n"${msg}"\n\nPlease confirm and share UPI payment details. 💝`;

  document.getElementById('modalName').textContent  = sender;
  document.getElementById('modalPhone').textContent = phone;
  document.getElementById('modalWALink').href = `https://wa.me/${WA}?text=${encodeURIComponent(waMsg)}`;
  document.getElementById('successModal').classList.add('show');
  launchConfetti();
}

function closeModal() {
  document.getElementById('successModal').classList.remove('show');
  document.getElementById('buyForm').reset();
  document.getElementById('priceSummary').style.display = 'none';
  document.querySelectorAll('.tier-card').forEach(c => c.classList.remove('selected'));
  selectedTier = { price: '', name: '' };
}

// ── CONFETTI ──────────────────────────
function launchConfetti() {
  const colors = ['#C0396B','#FF7BAC','#F4C0D1','#2D1B2E','#FFD700'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('div');
    c.style.cssText = `position:fixed;width:${4+Math.random()*8}px;height:${4+Math.random()*8}px;background:${colors[~~(Math.random()*5)]};border-radius:${Math.random()>.5?'50%':'2px'};left:${Math.random()*100}vw;top:-10px;z-index:99999;pointer-events:none;animation:heart-fall ${2+Math.random()*2}s ease-in forwards;animation-delay:${Math.random()*.5}s`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}

console.log('%c💝 Dil Drop — Drop a Heart. Deliver a Feeling.', 'color:#C0396B;font-size:14px;font-weight:bold');
console.log('%cWA: 9028582201', 'color:#FF7BAC;font-size:11px');
