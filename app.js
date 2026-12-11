(() => {
  'use strict';

  // ---- Settings you can change ----
  const CONFIG = {
    taxRate: 0.05,        // 5% sample tax. Set to 0 to hide tax.
    taxLabel: 'GST',
    storageKey: 'tabletap.cart.v1'
  };

  // Opening hours by weekday (0 = Sunday), as [open, close] in 24h "HH:MM".
  const HOURS = [
    ['11:00', '22:30'], ['11:00', '23:00'], ['11:00', '23:00'], ['11:00', '23:00'],
    ['11:00', '23:00'], ['11:00', '23:30'], ['11:00', '23:30']
  ];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const CATS = ['Starters', 'Burgers', 'Pizza', 'Main Course', 'Desserts', 'Drinks'];

  // To use real photos, add  img: 'images/dish.jpg'  to any item.
  const MENU = [
    { id: 'paneer-bites', cat: 'Starters', name: 'Crispy Paneer Bites', price: 249, c: ['#e8a33d', '#c4572f'], desc: 'Golden paneer cubes with mint chutney and pickled onions.' },
    { id: 'loaded-nachos', cat: 'Starters', name: 'Loaded Nachos', price: 289, c: ['#d9803a', '#7a9a3c'], desc: 'Corn chips, jalapeños, beans, salsa and melted cheese.' },
    { id: 'garlic-focaccia', cat: 'Starters', name: 'Garlic Herb Focaccia', price: 199, c: ['#e2b25a', '#6f8f3a'], desc: 'Warm rosemary focaccia with whipped garlic butter.' },
    { id: 'smash-burger', cat: 'Burgers', name: 'Classic Smash Burger', price: 329, pop: 1, c: ['#f2b84b', '#6b3a22'], desc: 'Double smashed patty, cheddar, pickles and house sauce.' },
    { id: 'chicken-crunch', cat: 'Burgers', name: 'Spicy Chicken Crunch', price: 349, c: ['#e0572b', '#d99a45'], desc: 'Crisp chicken thigh, chilli mayo and slaw on a toasted bun.' },
    { id: 'mushroom-swiss', cat: 'Burgers', name: 'Mushroom Swiss Burger', price: 319, c: ['#f2d38a', '#8a6a4a'], desc: 'Roasted mushroom patty with Swiss cheese and caramelised onion.' },
    { id: 'margherita', cat: 'Pizza', name: 'Wood-fired Margherita', price: 399, pop: 1, c: ['#d8452b', '#f6efe0'], desc: 'San Marzano tomato, fresh mozzarella and basil.' },
    { id: 'pepperoni', cat: 'Pizza', name: 'Smoked Pepperoni', price: 499, c: ['#d8452b', '#9c2a1c'], desc: 'Spiced pepperoni, mozzarella and a drizzle of chilli honey.' },
    { id: 'farmhouse', cat: 'Pizza', name: 'Farmhouse Veg', price: 449, c: ['#e0623a', '#6f9a3c'], desc: 'Peppers, olives, sweetcorn, onion and mushrooms.' },
    { id: 'butter-chicken', cat: 'Main Course', name: 'Butter Chicken with Naan', price: 429, pop: 1, c: ['#d9672b', '#f0d9a8'], desc: 'Slow-cooked tomato and butter gravy with warm garlic naan.' },
    { id: 'mushroom-pasta', cat: 'Main Course', name: 'Creamy Mushroom Pasta', price: 379, c: ['#efd9a6', '#a98562'], desc: 'Penne in a garlic cream sauce with thyme and parmesan.' },
    { id: 'lemon-chicken', cat: 'Main Course', name: 'Grilled Lemon Herb Chicken', price: 459, c: ['#d79a4e', '#9ab04a'], desc: 'Charred chicken breast, roasted potatoes and seasonal greens.' },
    { id: 'lava-cake', cat: 'Desserts', name: 'Molten Chocolate Cake', price: 229, pop: 1, c: ['#5a3320', '#8a5232'], desc: 'Warm chocolate cake with a molten centre and vanilla cream.' },
    { id: 'tiramisu', cat: 'Desserts', name: 'Classic Tiramisu', price: 249, c: ['#c9a06b', '#4a2e1e'], desc: 'Espresso-soaked sponge layered with mascarpone and cocoa.' },
    { id: 'caramel-brownie', cat: 'Desserts', name: 'Salted Caramel Brownie', price: 199, c: ['#6b3e26', '#d9953c'], desc: 'Fudgy brownie, salted caramel and a scoop of ice cream.' },
    { id: 'lime-soda', cat: 'Drinks', name: 'Fresh Lime Soda', price: 99, c: ['#cfe28a', '#5f9a3a'], desc: 'Fresh lime, mint and soda. Sweet, salted or mixed.' },
    { id: 'cold-coffee', cat: 'Drinks', name: 'Cold Coffee', price: 149, c: ['#b98a62', '#4a2e1e'], desc: 'Slow-brewed coffee blended with milk and ice.' },
    { id: 'mango-lassi', cat: 'Drinks', name: 'Mango Lassi', price: 129, c: ['#f3b83a', '#d9803a'], desc: 'Thick yoghurt blended with ripe mango and cardamom.' },
    { id: 'kahwa', cat: 'Drinks', name: 'Saffron Kahwa', price: 119, c: ['#e6b34a', '#b9502c'], desc: 'Green tea simmered with saffron, cardamom and almonds.' }
  ];

  // ---- Generated illustrations (used when an item has no photo) ----
  const TINT = { Starters: '#f4e3c8', Burgers: '#f3dcc6', Pizza: '#f2dfc2', 'Main Course': '#efe2c9', Desserts: '#f1dcd0', Drinks: '#ecebd0' };
  const ART = {
    Starters: (a, b) => '<circle cx="200" cy="155" r="112" fill="#fff"/><circle cx="200" cy="155" r="88" fill="#f1e2cc"/>' +
      [[158, 130, 22], [218, 122, 20], [248, 168, 22], [190, 196, 20], [146, 178, 20], [202, 158, 16]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? a : b}"/>`).join('') + '<circle cx="226" cy="198" r="9" fill="#5f7a3a"/>',
    Burgers: (a, b) => `<ellipse cx="200" cy="252" rx="140" ry="16" fill="#fff"/><path d="M92 146a108 84 0 0 1 216 0z" fill="#d9954a"/><g fill="#f6e3bd"><ellipse cx="160" cy="104" rx="7" ry="3.5"/><ellipse cx="205" cy="92" rx="7" ry="3.5"/><ellipse cx="245" cy="112" rx="7" ry="3.5"/></g><rect x="86" y="146" width="228" height="16" rx="8" fill="#6aa04a"/><rect x="92" y="160" width="216" height="14" rx="6" fill="${a}"/><rect x="88" y="172" width="224" height="30" rx="14" fill="${b}"/><path d="M92 204h216a22 22 0 0 1-22 30H114a22 22 0 0 1-22-30z" fill="#d9954a"/>`,
    Pizza: (a, b) => `<circle cx="200" cy="155" r="124" fill="#fff"/><circle cx="200" cy="155" r="108" fill="#e0a95c"/><circle cx="200" cy="155" r="94" fill="${a}"/>` +
      [0, 60, 120].map(d => `<line x1="200" y1="61" x2="200" y2="249" stroke="#e0a95c" stroke-width="3" transform="rotate(${d} 200 155)"/>`).join('') +
      [[165, 120], [232, 125], [250, 172], [200, 205], [150, 178], [200, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${b}"/>`).join(''),
    'Main Course': (a, b) => `<circle cx="200" cy="155" r="120" fill="#fff"/><circle cx="200" cy="155" r="96" fill="#f6ead7"/><ellipse cx="185" cy="160" rx="62" ry="44" fill="${a}"/><ellipse cx="228" cy="140" rx="38" ry="30" fill="${b}"/><g fill="#5f7a3a"><circle cx="150" cy="120" r="8"/><circle cx="165" cy="112" r="6"/><circle cx="238" cy="196" r="7"/></g>`,
    Desserts: (a, b) => `<ellipse cx="200" cy="244" rx="140" ry="18" fill="#fff"/><path d="M110 230L200 80l90 150z" fill="${a}"/><path d="M128 200h144l-14 24H142z" fill="${b}"/><path d="M155 160h90l-12 24H167z" fill="#fff3dc"/><circle cx="200" cy="74" r="12" fill="#b3202a"/>`,
    Drinks: (a, b) => `<path d="M130 70h140l-18 170a14 14 0 0 1-14 12h-76a14 14 0 0 1-14-12z" fill="#fff" stroke="#e8d6bd" stroke-width="4"/><path d="M138 120h124l-12 112a10 10 0 0 1-10 8h-80a10 10 0 0 1-10-8z" fill="${a}"/><rect x="214" y="30" width="10" height="130" rx="5" fill="${b}" transform="rotate(14 219 95)"/><circle cx="270" cy="82" r="26" fill="#f2c94c"/><circle cx="270" cy="82" r="18" fill="#f8e08e"/>`
  };
  const art = m => m.img
    ? `<img class="art" src="${m.img}" alt="${esc(m.name)}" loading="lazy">`
    : `<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(m.name)}"><rect width="400" height="300" fill="${TINT[m.cat]}"/>${ART[m.cat](m.c[0], m.c[1])}</svg>`;

  // ---- Helpers ----
  const $ = s => document.querySelector(s);
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  const inr = n => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const inr0 = n => '₹' + n.toLocaleString('en-IN');
  const find = id => MENU.find(m => m.id === id);

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg;
    $('#toasts').appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  // ---- Cart state (saved in localStorage) ----
  let cart = loadCart();
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CONFIG.storageKey)) || {};
      const out = {};
      Object.keys(raw).forEach(id => { const q = Math.floor(raw[id]); if (find(id) && q > 0) out[id] = Math.min(q, 20); });
      return out;
    } catch { return {}; }
  }
  function saveCart() { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart)); } catch { /* storage unavailable */ } }
  const lines = () => MENU.filter(m => cart[m.id]).map(m => ({ ...m, qty: cart[m.id] }));
  function totals() {
    const subtotal = lines().reduce((s, l) => s + l.price * l.qty, 0);
    const tax = Math.round(subtotal * CONFIG.taxRate * 100) / 100;
    return { subtotal, tax, total: Math.round((subtotal + tax) * 100) / 100, items: lines().reduce((s, l) => s + l.qty, 0) };
  }
  function totalsHTML(t) {
    return `<div class="tot"><span>Subtotal</span><span>${inr(t.subtotal)}</span></div>` +
      (CONFIG.taxRate ? `<div class="tot"><span>${esc(CONFIG.taxLabel)} (${+(CONFIG.taxRate * 100).toFixed(2)}%)</span><span>${inr(t.tax)}</span></div>` : '') +
      `<div class="tot final"><span>Total</span><span>${inr(t.total)}</span></div>`;
  }

  // ---- Menu rendering ----
  const f = { q: '', cat: 'All' };
  const card = m => `<article class="card"><div class="ph">${art(m)}</div><div class="card-b">
    ${m.pop ? '<span class="tag">Popular</span>' : ''}<h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p>
    <div class="card-f"><span class="price">${inr0(m.price)}</span><button class="add" data-a="add" data-id="${m.id}" aria-label="Add ${esc(m.name)} to cart">Add</button></div></div></article>`;

  function renderMenu() {
    const q = f.q.trim().toLowerCase();
    const items = MENU.filter(m => (f.cat === 'All' || m.cat === f.cat) && (!q || (m.name + ' ' + m.desc + ' ' + m.cat).toLowerCase().includes(q)));
    $('#resultTxt').textContent = items.length ? `${items.length} dish${items.length === 1 ? '' : 'es'}` : '';
    $('#chips').innerHTML = ['All', ...CATS].map(c => `<button class="chip" data-a="cat" data-cat="${c}" aria-pressed="${c === f.cat}">${c}</button>`).join('');
    if (!items.length) {
      $('#menuOut').innerHTML = '<div class="empty"><h3>No dishes found</h3><p>Try a different search or category.</p><button class="btn" data-a="reset">Show full menu</button></div>';
      return;
    }
    $('#menuOut').innerHTML = CATS.map(c => {
      const g = items.filter(m => m.cat === c);
      return g.length ? `<h3 class="cat-h">${c}</h3><div class="grid">${g.map(card).join('')}</div>` : '';
    }).join('');
  }

  // ---- Cart rendering ----
  function renderCart() {
    const t = totals(), ls = lines();
    $('#count').textContent = t.items;
    $('.cart-btn').setAttribute('aria-label', `Open cart, ${t.items} item${t.items === 1 ? '' : 's'}`);
    if (!ls.length) {
      $('#cartBody').innerHTML = '<div class="empty"><h3>Your cart is empty</h3><p>Add a dish from the menu to get started.</p><button class="btn" data-a="browse">Browse the menu</button></div>';
      $('#cartFoot').innerHTML = '';
      return;
    }
    $('#cartBody').innerHTML = ls.map(l => `<div class="line"><div><b>${esc(l.name)}</b><div class="qty">
      <button data-a="dec" data-id="${l.id}" aria-label="Decrease quantity of ${esc(l.name)}">−</button><span aria-live="polite">${l.qty}</span>
      <button data-a="inc" data-id="${l.id}" aria-label="Increase quantity of ${esc(l.name)}">+</button>
      <button class="rm" data-a="rm" data-id="${l.id}" aria-label="Remove ${esc(l.name)}">Remove</button></div></div>
      <b>${inr(l.price * l.qty)}</b></div>`).join('');
    $('#cartFoot').innerHTML = totalsHTML(t) +
      '<div class="foot-acts"><button class="btn primary" data-a="checkout">Go to checkout</button><button class="linkbtn" data-a="clear">Clear cart</button></div>';
  }

  function change(id, d) {
    const q = (cart[id] || 0) + d;
    if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 20);
    saveCart(); renderCart();
  }

  // ---- Checkout ----
  function openCheckout() {
    const t = totals();
    if (!t.items) return;
    $('#cart').close();
    $('#coTitle').textContent = 'Checkout';
    $('#coBody').innerHTML = `<div class="notice"><b>Demo only.</b> This order is not sent to a restaurant. Please do not enter any payment details; none are collected.</div>
      <form id="coForm" novalidate>
        <div class="field"><label for="cName">Name</label><input id="cName" type="text" autocomplete="name" maxlength="60"><p class="err" id="eName"></p></div>
        <div class="field"><label for="cPhone">Phone number</label><input id="cPhone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10-digit mobile number" maxlength="16"><p class="err" id="ePhone"></p></div>
        <fieldset><legend>How would you like to get your order?</legend><div class="opts">
          <label class="opt"><input type="radio" name="mode" value="Pickup" checked> Pickup</label>
          <label class="opt"><input type="radio" name="mode" value="Delivery"> Delivery</label></div></fieldset>
        <div class="field" id="addrBox" hidden><label for="cAddr">Delivery address (sample)</label><textarea id="cAddr" rows="2" maxlength="160" placeholder="Any sample address"></textarea><p class="err" id="eAddr"></p></div>
        <div class="sum">${lines().map(l => `<div class="tot"><span>${l.qty} × ${esc(l.name)}</span><span>${inr(l.price * l.qty)}</span></div>`).join('')}${totalsHTML(t)}</div>
        <button class="btn primary" style="width:100%" type="submit">Place demo order</button>
      </form>`;
    $('#co').showModal();
    $('#cName').focus();
  }

  function submitOrder(e) {
    e.preventDefault();
    const name = $('#cName').value.trim();
    const phone = $('#cPhone').value.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '');
    const mode = document.querySelector('input[name=mode]:checked').value;
    const addr = $('#cAddr').value.trim();
    const errs = {
      eName: name.length < 2 ? 'Enter your name.' : '',
      ePhone: /^[6-9]\d{9}$/.test(phone) ? '' : 'Enter a valid 10-digit mobile number.',
      eAddr: mode === 'Delivery' && addr.length < 3 ? 'Enter a delivery address.' : ''
    };
    Object.keys(errs).forEach(k => { $('#' + k).textContent = errs[k]; });
    const first = Object.keys(errs).find(k => errs[k]);
    if (first) { $('#' + { eName: 'cName', ePhone: 'cPhone', eAddr: 'cAddr' }[first]).focus(); return; }

    const t = totals(), ls = lines();
    const no = 'TT-' + String(Math.floor(100000 + Math.random() * 900000));
    cart = {}; saveCart(); renderCart();
    $('#coTitle').textContent = 'Order confirmed';
    $('#coBody').innerHTML = `<div class="ok"><div class="tick" aria-hidden="true">✓</div>
      <p>Thanks, ${esc(name)}. Your demo order is confirmed.</p><div class="ordno">${no}</div>
      <p>${mode === 'Pickup' ? 'Pickup' : 'Delivery'} order · ready in about 25 minutes (simulated)</p>
      <div class="sum">${ls.map(l => `<div class="tot"><span>${l.qty} × ${esc(l.name)}</span><span>${inr(l.price * l.qty)}</span></div>`).join('')}${totalsHTML(t)}</div>
      <div class="notice">This was a demonstration. Nothing was sent to a restaurant and no payment was taken.</div>
      <div class="foot-acts"><button class="btn primary" data-a="another">Start another order</button></div></div>`;
    $('#coBody').querySelector('[data-a=another]').focus();
  }

  // ---- Hours ----
  const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const label = s => { const [h, m] = s.split(':').map(Number); return ((h + 11) % 12 + 1) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' am' : ' pm'); };
  function renderHours() {
    const now = new Date(), d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    $('#hours').innerHTML = DAYS.map((n, i) => `<li class="${i === d ? 'today' : ''}"><span>${n}</span><span>${label(HOURS[i][0])} – ${label(HOURS[i][1])}</span></li>`).join('');
    const open = mins >= toMin(HOURS[d][0]) && mins < toMin(HOURS[d][1]);
    $('#openPill').textContent = open ? 'Open now' : 'Closed';
    $('#openPill').classList.toggle('closed', !open);
    $('#openTxt').textContent = open ? `until ${label(HOURS[d][1])} today` : `opens ${label(HOURS[d][0])} (online ordering stays available for the demo)`;
  }

  // ---- Events ----
  document.addEventListener('click', e => {
    const dlg = e.target.tagName === 'DIALOG' ? e.target : null;
    if (dlg) return dlg.close(); // click on backdrop
    const el = e.target.closest('[data-a]');
    if (!el) return;
    const id = el.dataset.id, a = el.dataset.a;
    if (a === 'add') { change(id, 1); toast(`Added ${find(id).name}`); }
    else if (a === 'inc') change(id, 1);
    else if (a === 'dec') change(id, -1);
    else if (a === 'rm') { change(id, -cart[id]); toast('Item removed'); }
    else if (a === 'open-cart') { renderCart(); $('#cart').showModal(); }
    else if (a === 'close') el.closest('dialog').close();
    else if (a === 'browse') { $('#cart').close(); location.hash = '#menu'; }
    else if (a === 'checkout') openCheckout();
    else if (a === 'cat') { f.cat = el.dataset.cat; renderMenu(); }
    else if (a === 'reset') { f.q = ''; f.cat = 'All'; $('#q').value = ''; renderMenu(); }
    else if (a === 'clear') {
      if (el.dataset.sure) { cart = {}; saveCart(); renderCart(); toast('Cart cleared'); }
      else { el.dataset.sure = '1'; el.textContent = 'Click again to clear the cart'; setTimeout(() => { if (el.isConnected) { delete el.dataset.sure; el.textContent = 'Clear cart'; } }, 3000); }
    }
    else if (a === 'another') { $('#co').close(); f.q = ''; f.cat = 'All'; $('#q').value = ''; renderMenu(); location.hash = '#menu'; toast('Ready for a new order'); }
  });
  $('#q').addEventListener('input', e => { f.q = e.target.value; renderMenu(); });
  document.addEventListener('submit', e => { if (e.target.id === 'coForm') submitOrder(e); });
  document.addEventListener('change', e => {
    if (e.target.name === 'mode') $('#addrBox').hidden = e.target.value !== 'Delivery';
  });
  window.addEventListener('storage', e => { if (e.key === CONFIG.storageKey) { cart = loadCart(); renderCart(); } });

  // ---- Init ----
  $('#heroArt').innerHTML = ['margherita', 'smash-burger', 'lava-cake'].map(id => `<div>${art(find(id))}</div>`).join('');
  $('#popGrid').innerHTML = MENU.filter(m => m.pop).map(card).join('');
  renderMenu(); renderCart(); renderHours();
})();
