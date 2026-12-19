/* ===== กติกาตายตัว ===== */
const RULES = {
  startAge: 20, startMoney: 1000, startHealth: 80, maxHealth: 100,
  decayAge: 26, decay: 3,
  treatAge: 30, treatGap: 2, treatHeal: 20, treatBase: 1000,
  stockUnlock: 100000, cardCost: 20000, cardEvery: 3,
  limitMin: 10, limitMax: 50, hideChance: 0.25, newChance: 0.35, maxProducts: 12
};

/* ===== ชุดข้อมูลที่สุ่มเปลี่ยนได้ในแต่ละรอบ ===== */
const FOOD = ['ชาอู่หลง','ชาเขียวหลงจิ่ง','ไหมดิบจากเจียงหนาน','พู่กันขนแกะ','หมึกแท่งโบราณ','กระดาษข้าวสาน','ซีอิ๊วดำหมักปี','ถั่วเหลืองหมักเซี่ยงไฮ้','น้ำมันงาดำ','ขนมเปี๊ยะไส้ถั่วดำ','ซาลาเปาไส้หมูแดง','เห็ดหอมแห้งชั้นดี','ผ้าไหมซาติน','ถ้วยชาเคลือบลายคราม','พัดไม้ไผ่ปักลาย','โคมไฟกระดาษแดง'];
const NEW_ITEMS = ['ชุดกี่เพ้าตัดใหม่','กล่องชาไม้จันทน์สลัก','เครื่องเคลือบดินเผาลายดอกโบตั๋น','ตะเกียงไหมแดงปักทอง','ถุงหอมสมุนไพรจีน','ยาดมสมุนไพรเจ้าตำรับ','กาน้ำชาดินเผาอี้ซิง','ม้วนผ้าไหมปักมังกร','กระดานหมากล้อมไม้เซียง','พัดลายทิวเขา','ชุดน้ำชาเซรามิกลายเมฆ','ตุ๊กตาหยกประจำตระกูล'];
const STOCK_NAMES = ['จงหัวการค้า','ฮวงซุ่นพลังงาน','ฉางอันอสังหา','หยกทองเทคโนโลยี','ซานหยางการเงิน','มังกรทองอุตสาหกรรม','เฟิ่งหวงสื่อ','หลงเฉวียนอาหาร','ไท่ซานประกันภัย','เทียนจินขนส่ง'];
const ART = ['หยกโบราณ','รูปปั้นสัมฤทธิ์','เครื่องลายครามราชวงศ์หมิง','ตราประทับหยกขาว','ภาพเขียนพู่กันเก่า','เหรียญทองแดงโบราณ','ม้วนคัมภีร์ไม้ไผ่'];
const QTYS = [1, 5, 10, 50];
const MERCHANTS = {
  black: { name: 'พ่อค้าหลี่ซาน', sub: 'ตลาดมืด', robe: '#2b2b2b', hat: '#101010', trim: '#d4a22a',
    lines: ['ของดีของเก่า แท้หรือปลอมเถ้าแก่ต้องลองดวงดู', 'ของแท้ไม่ค่อยวางให้เห็นง่ายๆ นะ ซื้อไปแล้วถึงจะรู้', 'ได้ของแท้ราคาพุ่งสิบเท่า แต่ของปลอมก็ตกไปสิบเท่าเหมือนกัน'] },
  card: { name: 'จางหมิง', sub: 'ร้านการ์ดเสี่ยงโชค', robe: '#b3121a', hat: '#d4a22a', trim: '#fffaf0',
    lines: ['เสี่ยงหน่อยดีกว่า ได้ทองหรือได้ฝุ่น เถ้าแก่เลือกเอง', 'ค่าเปิดการ์ดแค่นี้ ยังไม่เท่าโชคที่รออยู่หรอก', 'ใบไม่ดีก็อย่าเพิ่งท้อ เดี๋ยวใบดีก็ตามมา'] }
};
let merchantLine = 0;
function merchantBlock(kind) {
  const m = MERCHANTS[kind];
  const svg = `<svg viewBox="0 0 84 84" width="84" height="84" aria-hidden="true">
    <rect width="84" height="84" rx="12" fill="#f3d27a"/>
    <path d="M8 84 Q10 58 42 56 Q74 58 76 84Z" fill="${m.robe}"/>
    <path d="M34 56 L42 68 L50 56Z" fill="${m.trim}"/>
    <circle cx="42" cy="38" r="16" fill="#f2c9a0"/>
    <path d="M25 33 Q42 14 59 33 Z" fill="${m.hat}"/>
    <rect x="22" y="31" width="40" height="5" rx="2" fill="${m.hat}"/>
    <path d="M34 39 q2.5 2 5 0 M45 39 q2.5 2 5 0" stroke="#3a1410" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M36 47 Q42 51 48 47" stroke="#8a2a1a" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
  return `<div class="merchant">${svg}<div><div class="nm">${m.name} · ${m.sub}</div><div class="bubble">${m.lines[merchantLine]}</div></div></div>`;
}

/* ===== เครื่องมือช่วย ===== */
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const chance = p => Math.random() < p;
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => Math.round(n).toLocaleString('en-US');
const baht = n => '฿' + fmt(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pctHtml = p => p == null ? '<span class="muted">—</span>' : p > 0 ? `<span class="up">+${p}%</span>` : p < 0 ? `<span class="down">${p}%</span>` : `<span class="muted">0%</span>`;

let S = null, modal = null, qtySel = 1, toastT = null;
const uid = () => 'i' + (S.uid++);

function mkProduct(name, price) {
  const floor = 150; // ราคาลงต่ำกว่า 150 บาทไม่ได้
  return { id: uid(), name, price, floor, prev: null, pct: null, avail: true, limit: 0, left: 0, isNew: false };
}

/* ===== เริ่มเกมใหม่ ===== */
function newGame() {
  S = {
    age: RULES.startAge, year: 1, money: RULES.startMoney, maxMoney: RULES.startMoney, health: RULES.startHealth,
    drift: rnd(-2, 4), lastNew: 0, newCount: 0,
    products: [], inv: {}, stocks: [], shares: {},
    stockUnlocked: false, stockOpen: false, nextStockYear: 0,
    blackOpen: false, nextBlackYear: rnd(1, 4), blackItems: [], artifacts: [],
    cardOpen: false, cardPhase: 'idle', deck: [], cardPick: null,
    treatCost: RULES.treatBase, treatPaid: false, freeTreat: false,
    log: [], uid: 1, over: false
  };
  shuffle(FOOD).slice(0, 5).forEach(n => S.products.push(mkProduct(n, rnd(100, 200))));
  S.stocks = shuffle(STOCK_NAMES).slice(0, 6).map(n => ({ id: uid(), name: n, price: rnd(200, 3000), pct: null }));
  setSupply(false);
  rollEvents();
  addLog(`เริ่มเกม อายุ ${S.age} ปี เงิน ${baht(S.money)}`);
  modal = null;
}

/* ===== จำนวนสินค้าที่วางขายในแต่ละปี ===== */
function setSupply(withHide) {
  let flags = S.products.map(() => !withHide || !chance(RULES.hideChance));
  if (!flags.some(Boolean)) flags[0] = true;
  const hidden = [];
  S.products.forEach((p, i) => {
    p.avail = flags[i];
    p.limit = p.avail ? rnd(RULES.limitMin, RULES.limitMax) : 0;
    p.left = p.limit;
    if (!p.avail) hidden.push(p.name);
  });
  if (withHide && hidden.length) addLog(`ปีนี้ไม่มีขาย: ${hidden.join(', ')}`);
}

function maybeNewProduct() {
  if (S.products.length >= RULES.maxProducts || !chance(RULES.newChance)) return;
  const names = NEW_ITEMS.filter(n => !S.products.some(p => p.name === n));
  if (!names.length) return;
  const maxP = Math.max(...S.products.map(p => p.price));
  // สินค้าใหม่ 3 อย่างแรกไม่ต่ำกว่า 300 บาท หลังจากนั้นแพงกว่าตัวก่อนอย่างน้อย 1.5 เท่า แต่ไม่เกิน 2 เท่าของสินค้าที่แพงที่สุด
  const count = S.newCount || 0;
  const want = Math.max(Math.round((S.lastNew || 0) * 1.5), count < 3 ? 300 : 0);
  const price = Math.max(1, Math.min(want, 2 * maxP));
  S.lastNew = price; S.newCount = count + 1;
  const p = mkProduct(pick(names), price);
  p.isNew = true; p.limit = rnd(RULES.limitMin, RULES.limitMax); p.left = p.limit;
  S.products.push(p);
  addLog(`มีสินค้าใหม่เข้าตลาด: ${p.name} ราคา ${baht(price)}`);
}

/* ===== เหตุการณ์พิเศษ ===== */
function rollEvents() {
  S.blackOpen = S.year >= S.nextBlackYear;
  if (S.blackOpen) {
    S.nextBlackYear = S.year + rnd(1, 4);
    S.blackItems = Array.from({ length: 3 }, () => ({ id: uid(), name: pick(ART), price: rnd(2, 20) * 1000, genuine: chance(0.5) }));
    addLog('ตลาดมืดเปิดแล้ว มีของหายากมาขาย');
  } else S.blackItems = [];
  S.stockOpen = S.stockUnlocked && S.year >= S.nextStockYear;
  if (S.stockOpen) { S.nextStockYear = S.year + rnd(1, 4); addLog('ตลาดหุ้นเปิดให้ซื้อขายแล้ว'); }
  S.cardOpen = S.year % RULES.cardEvery === 0;
  if (S.cardOpen) addLog('ร้านการ์ดเสี่ยงโชคเปิดแล้ว');
  S.cardPhase = 'idle'; S.deck = []; S.cardPick = null;
}

/* ===== ขึ้นปีใหม่ ===== */
function advanceYear() {
  if (!S || S.over) return;
  S.age++; S.year++; S.treatPaid = false;
  addLog(`ปีที่ ${S.year} อายุ ${S.age} ปี`);
  if (S.age >= RULES.decayAge) S.health -= RULES.decay;
  if (S.health <= 0) { S.health = 0; return gameOver('ค่าสุขภาพหมดลงเมื่อขึ้นปีใหม่'); }

  S.products.forEach(p => {
    const raw = (chance(0.5) ? 1 : -1) * rnd(51, 90);
    const calc = Math.round(p.price * (1 + raw / 100));
    // ราคาลงห้ามต่ำกว่าเพดานขั้นต่ำ (40 หรือ 100 ตามราคาเริ่มต้น)
    const next = raw < 0 ? Math.max(calc, Math.min(p.floor, p.price)) : calc;
    p.prev = p.price; p.price = Math.max(1, next);
    p.pct = Math.round((p.price - p.prev) / p.prev * 100); p.isNew = false;
  });
  S.stocks.forEach(s => {
    const pct = clamp(rnd(-30, 35) + S.drift, -50, 80);
    const old = s.price;
    s.price = Math.max(10, Math.round(s.price * (1 + pct / 100))); s.pct = pct;
    const held = S.shares[s.id] || 0;
    if (held > 0) {
      const d = held * (s.price - old);
      S.money += d;
      addLog(`หุ้น${s.name} ${d >= 0 ? 'กำไร' : 'ขาดทุน'} ${baht(Math.abs(d))} ปรับเข้าเงินสดอัตโนมัติ`);
    }
  });
  moneyChanged();
  if (S.money < 0) return gameOver('เงินไม่พอให้หักขาดทุนจากหุ้นเมื่อขึ้นปีใหม่');
  S.artifacts.forEach(a => { a.value = Math.max(1, Math.round(a.value * (1 + rnd(-5, 15) / 100))); });

  setSupply(true);
  maybeNewProduct();
  rollEvents();
  render();
}

/* ===== ซื้อขายสินค้า ===== */
function moneyChanged() {
  S.maxMoney = Math.max(S.maxMoney, S.money);
  if (!S.stockUnlocked && S.money >= RULES.stockUnlock) {
    S.stockUnlocked = true;
    addLog(`เงินถึง ${baht(RULES.stockUnlock)} ปลดล็อกตลาดหุ้นแล้ว`);
  }
}

function buyProduct(id) {
  const p = S.products.find(x => x.id === id); if (!p) return;
  if (!p.avail) return toast('ตลาดไม่มีขายสินค้านี้ในปีนี้', true);
  if (p.left <= 0) return toast('สต็อกปีนี้หมดแล้ว รอปีถัดไป', true);
  if (qtySel > p.left) return toast(`ซื้อได้อีกแค่ ${p.left} ชิ้น`, true);
  const cost = p.price * qtySel;
  if (S.money < cost) return insufficient();
  S.money -= cost; p.left -= qtySel; S.inv[p.id] = (S.inv[p.id] || 0) + qtySel;
  moneyChanged();
  addLog(`ซื้อ${p.name} ${qtySel} ชิ้น จ่าย ${baht(cost)}`);
  render();
}

function sellProduct(id) {
  const p = S.products.find(x => x.id === id); if (!p) return;
  if (!p.avail) return toast('ตลาดไม่รับซื้อสินค้านี้ในปีนี้', true);
  const have = S.inv[p.id] || 0;
  if (have <= 0) return toast('ไม่มีสินค้านี้ในคลัง', true);
  if (have < qtySel) return toast(`ในคลังมีแค่ ${have} ชิ้น`, true);
  const got = p.price * qtySel;
  S.money += got; S.inv[p.id] = have - qtySel;
  moneyChanged();
  addLog(`ขาย${p.name} ${qtySel} ชิ้น ได้เงิน ${baht(got)}`);
  render();
}

/* ===== หุ้น ===== */
function stockGuard() {
  if (!S.stockUnlocked) { toast('ตลาดหุ้นยังไม่ปลดล็อก (ต้องมีเงิน ' + baht(RULES.stockUnlock) + ')', true); return false; }
  if (!S.stockOpen) { toast('ตลาดหุ้นยังไม่เปิดในปีนี้', true); return false; }
  return true;
}
function buyStock(id) {
  const s = S.stocks.find(x => x.id === id); if (!s || !stockGuard()) return;
  const cost = s.price * qtySel;
  if (S.money < cost) return insufficient();
  S.money -= cost; S.shares[id] = (S.shares[id] || 0) + qtySel;
  moneyChanged();
  addLog(`ซื้อหุ้น${s.name} ${qtySel} หุ้น จ่าย ${baht(cost)}`);
  render();
}
function sellStock(id) {
  const s = S.stocks.find(x => x.id === id); if (!s || !stockGuard()) return;
  const have = S.shares[id] || 0;
  if (have < qtySel) return toast(`หุ้นในมือมีแค่ ${have} หุ้น`, true);
  const got = s.price * qtySel;
  S.money += got; S.shares[id] = have - qtySel;
  moneyChanged();
  addLog(`ขายหุ้น${s.name} ${qtySel} หุ้น ได้เงิน ${baht(got)}`);
  render();
}

/* ===== ตลาดมืด ===== */
function blackGuard() {
  if (!S.blackOpen) { toast('ตลาดมืดปิดอยู่ในปีนี้', true); return false; }
  return true;
}
function buyArt(id) {
  const it = S.blackItems.find(x => x.id === id); if (!it || !blackGuard()) return;
  if (S.money < it.price) return insufficient();
  S.money -= it.price;
  S.blackItems = S.blackItems.filter(x => x !== it);
  S.artifacts.push({ id: uid(), name: it.name, paid: it.price, genuine: it.genuine, value: it.genuine ? it.price * 10 : Math.max(1, Math.round(it.price / 10)) });
  moneyChanged();
  addLog(`ซื้อ${it.name} ราคา ${baht(it.price)} ผลคือ${it.genuine ? 'ของแท้' : 'ของปลอม'}`);
  render();
}
function sellArt(id) {
  const a = S.artifacts.find(x => x.id === id); if (!a || !blackGuard()) return;
  S.money += a.value; S.artifacts = S.artifacts.filter(x => x !== a);
  moneyChanged();
  addLog(`ขาย${a.name}ในตลาดมืด ได้เงิน ${baht(a.value)}`);
  render();
}

/* ===== รักษาสุขภาพ ===== */
const treatWindow = () => S.age >= RULES.treatAge && (S.age - RULES.treatAge) % RULES.treatGap === 0;
function treat() {
  if (!treatWindow()) return toast('รักษาสุขภาพได้ตอนอายุ 30, 32, 34 ปี', true);
  if (S.treatPaid) return toast('ปีนี้รักษาสุขภาพไปแล้ว', true);
  if (S.health >= RULES.maxHealth) return toast('สุขภาพเต็มแล้ว', true);
  const cost = S.freeTreat ? 0 : S.treatCost;
  if (S.money < cost) return insufficient();
  S.money -= cost;
  if (S.freeTreat) S.freeTreat = false;
  else S.treatCost = Math.round(S.treatCost * 1.3 / 10) * 10;
  S.health = Math.min(RULES.maxHealth, S.health + RULES.treatHeal);
  S.treatPaid = true;
  moneyChanged();
  addLog(`รักษาสุขภาพ ${cost ? 'จ่าย ' + baht(cost) : 'ฟรีด้วยสิทธิ์การ์ด'} สุขภาพ +${RULES.treatHeal}`);
  render();
}

/* ===== ร้านการ์ดเสี่ยงโชค ===== */
const CARD_LABEL = { cash: 'เงินสด 100,000 – 2,000,000 บาท', health: 'สุขภาพเพิ่ม 1 – 20 แต้ม', voucher: 'รักษาสุขภาพฟรี 1 ครั้ง', nothing: 'เสียเงินฟรี ไม่ได้อะไร', hurt: 'เสียสุขภาพเล็กน้อย' };
const CARD_GOOD = { cash: true, health: true, voucher: true, nothing: false, hurt: false };
function cardPay() {
  if (!S.cardOpen || S.cardPhase !== 'idle') return;
  if (S.money < RULES.cardCost) return insufficient();
  S.money -= RULES.cardCost;
  const goods = shuffle(['cash', 'health', 'voucher']).slice(0, 2);
  S.deck = shuffle([...goods, 'nothing', 'nothing', 'hurt']);
  S.cardPhase = 'picking';
  addLog(`จ่าย ${baht(RULES.cardCost)} เพื่อเปิดการ์ดเสี่ยงโชค`);
  render();
}
function cardPick(i) {
  if (S.cardPhase !== 'picking') return;
  const t = S.deck[i];
  let text;
  if (t === 'cash') { const amt = rnd(100, 2000) * 1000; S.money += amt; text = `ได้รับเงินสด ${baht(amt)}`; }
  else if (t === 'health') { const h = rnd(1, 20); const before = S.health; S.health = Math.min(RULES.maxHealth, S.health + h); text = `สุขภาพเพิ่ม +${S.health - before} แต้ม`; }
  else if (t === 'voucher') { S.freeTreat = true; text = 'ได้สิทธิ์รักษาสุขภาพฟรี 1 ครั้ง ในครั้งถัดไป'; }
  else if (t === 'nothing') text = 'เสียเงินไปฟรี ไม่ได้อะไรเลย';
  else { const h = rnd(2, 5); S.health = Math.max(0, S.health - h); text = `เสียค่าสุขภาพไป ${h} แต้ม`; }
  S.cardPhase = 'done'; S.cardPick = i; S.cardText = text;
  moneyChanged();
  addLog(`เปิดการ์ดเสี่ยงโชค: ${text}`);
  if (S.health <= 0) return gameOver('ค่าสุขภาพหมดลงจากการ์ดเสี่ยงโชค');
  render();
}

/* ===== จบเกม ===== */
function gameOver(reason) {
  S.over = true; S.reason = reason; modal = null;
  renderOver();
  show('over');
}

let curEl = null;
function popAt(el, text) {
  const r = el.getBoundingClientRect();
  const d = document.createElement('div');
  d.className = 'pop'; d.textContent = text;
  d.style.left = (r.left + r.width / 2) + 'px';
  d.style.top = Math.max(8, r.top - 10) + 'px';
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 1700);
}
function insufficient() {
  flashMoney();
  if (curEl && document.body.contains(curEl)) popAt(curEl, 'เงินไม่พอ!');
  else toast('เงินไม่พอ!', true);
}

/* ===== บันทึก / แจ้งเตือน ===== */
function addLog(t) { S.log.unshift({ y: S.year, t }); if (S.log.length > 60) S.log.length = 60; }
let toastTimer = null;
function toast(msg, err) {
  const t = $('#toast');
  t.textContent = msg; t.classList.toggle('err', !!err); t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ===== แสดงผล ===== */
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
}
const qtyHtml = () => QTYS.map(q => `<button class="btn-sm ${q === qtySel ? 'on' : ''}" data-act="qty" data-q="${q}">${q}</button>`).join('');

let moneyFlashT = null;
function flashMoney() {
  const m = $('#s-money'); m.classList.add('money-alert');
  clearTimeout(moneyFlashT); moneyFlashT = setTimeout(() => m.classList.remove('money-alert'), 2000);
}

function render() {
  if (!S || S.over) return;
  if ($('#game').classList.contains('active')) renderGame();
  renderModal();
}

function renderGame() {
  $('#s-age').textContent = S.age + ' ปี';
  $('#s-year').textContent = 'ปีที่ ' + S.year;
  $('#s-money').textContent = baht(S.money);
  $('#s-health').textContent = S.health + ' / ' + RULES.maxHealth;
  const hb = $('#s-hbar'); hb.style.width = S.health + '%'; hb.classList.toggle('low', S.health <= 30);

  const tw = treatWindow();
  const tb = $('#btn-treat');
  tb.textContent = !tw ? 'รักษาสุขภาพ (อายุ 30, 32, 34...)'
    : S.treatPaid ? 'รักษาสุขภาพแล้วในปีนี้'
    : S.health >= RULES.maxHealth ? 'สุขภาพเต็มแล้ว'
    : `รักษาสุขภาพ ${S.freeTreat ? 'ฟรี' : baht(S.treatCost)} (+${RULES.treatHeal})`;
  tb.disabled = !tw || S.treatPaid || S.health >= RULES.maxHealth;

  const ev = (id, open, title, sub, enabled) => {
    const el = $(id);
    el.className = 'ev' + (open ? ' open' : '');
    el.disabled = !enabled;
    el.innerHTML = `<b>${title}</b><small>${sub}</small>`;
  };
  ev('#ev-stock', S.stockOpen,
    S.stockOpen ? 'ตลาดหุ้นเปิดแล้ว' : 'ตลาดหุ้น',
    !S.stockUnlocked ? `ปลดล็อกเมื่อมีเงิน ${baht(RULES.stockUnlock)}` : S.stockOpen ? 'กดเพื่อซื้อขายหุ้นในปีนี้' : 'ยังไม่เปิดในปีนี้ · เปิดทุก 1–4 ปี',
    S.stockOpen);
  ev('#ev-black', S.blackOpen,
    S.blackOpen ? 'ตลาดมืดเปิดแล้ว' : 'ตลาดมืด',
    S.blackOpen ? 'ของหายากราคาแพง · กดเพื่อดู' : 'ยังไม่เปิดในปีนี้ · เปิดทุก 1–4 ปี',
    S.blackOpen);
  ev('#ev-card', S.cardOpen,
    S.cardOpen ? 'ร้านการ์ดเสี่ยงโชคเปิดแล้ว' : 'ร้านการ์ดเสี่ยงโชค',
    S.cardOpen ? `จ่าย ${baht(RULES.cardCost)} เปิดการ์ด 1 ใบ` : 'เปิดทุก 3 ปี (ปีที่ 3, 6, 9...)',
    S.cardOpen);

  $('#qty-main').innerHTML = 'จำนวนต่อครั้ง ' + qtyHtml();

  const vis = S.products.filter(p => p.avail);
  const hid = S.products.length - vis.length;
  $('#mkt-sub').textContent = `ราคาอัปเดตทุกปีใหม่ · เทียบกับปีที่แล้ว`;
  $('#mkt-body').innerHTML = vis.map(p => {
    const have = S.inv[p.id] || 0;
    const newTag = p.isNew ? '<span class="tag new">ใหม่</span>' : '';
    return `<tr>
      <td><span class="pname">${esc(p.name)}</span>${newTag}</td>
      <td class="num">${baht(p.price)}</td>
      <td class="num">${pctHtml(p.pct)}</td>
      <td class="num">${p.left > 0 ? fmt(p.left) + ' ชิ้น' : '<span class="muted">หมดแล้ว</span>'}</td>
      <td class="num"><button class="btn-sm btn-primary" data-act="buy" data-id="${p.id}" ${p.left <= 0 ? 'disabled' : ''}>ซื้อ ${qtySel}</button></td>
      <td class="num"><button class="btn-sm" data-act="sell" data-id="${p.id}" ${have <= 0 ? 'disabled' : ''}>ขาย ${qtySel}</button></td>
    </tr>`;
  }).join('') || '<tr><td colspan="6" class="muted">ไม่มีสินค้าวางขายในปีนี้</td></tr>';
  $('#mkt-note').textContent = hid > 0 ? `ปีนี้มีสินค้า ${hid} รายการที่ไม่วางขาย ซ่อนจากตลาดไว้แล้ว และยังเก็บไว้ในคลังได้` : '';

  // คลังสินค้า
  const held = S.products.filter(p => (S.inv[p.id] || 0) > 0);
  $('#inv').innerHTML = held.length ? held.map(p => {
    const q = S.inv[p.id];
    const st = p.avail ? '<span class="tag ok">ขายได้</span>' : '<span class="tag off">ตลาดไม่รับซื้อปีนี้</span>';
    return `<div class="inv-row"><div><b>${esc(p.name)}</b> ${st}<div class="meta">${fmt(q)} ชิ้น · ราคาล่าสุด ${baht(p.price)}</div></div><div class="val">${baht(q * p.price)}</div></div>`;
  }).join('') : '<div class="muted" style="font-size:14px">ยังไม่มีสินค้าในคลัง</div>';

  const shareRows = S.stocks.filter(s => (S.shares[s.id] || 0) > 0);
  $('#shares').innerHTML = shareRows.length ? shareRows.map(s => `<div class="inv-row"><div><b>${esc(s.name)}</b><div class="meta">${fmt(S.shares[s.id])} หุ้น · ราคาต่อหุ้น ${baht(s.price)}</div></div><div class="val">${baht(S.shares[s.id] * s.price)}</div></div>`).join('')
    : '<div class="muted" style="font-size:14px">ยังไม่มีหุ้นในมือ</div>';

  $('#arts').innerHTML = S.artifacts.length ? S.artifacts.map(a => `<div class="inv-row"><div><b>${esc(a.name)}</b><div class="meta">${a.genuine ? 'ของแท้' : 'ของปลอม'} · มูลค่าปัจจุบัน ${baht(a.value)}</div></div>${S.blackOpen ? `<button class="btn-sm" data-act="asell" data-id="${a.id}">ขาย</button>` : ''}</div>`).join('')
    : '<div class="muted" style="font-size:14px">ยังไม่มีของสะสม</div>';

  $('#log').innerHTML = S.log.slice(0, 40).map(l => `<div><span>ปี ${l.y}</span>${esc(l.t)}</div>`).join('');
}

function stockBody() {
  if (!S.stockUnlocked) return `<div class="status-line">ตลาดหุ้นจะเปิดเมื่อเถ้าแก่มีเงินสดถึง ${baht(RULES.stockUnlock)}</div>`;
  const st = S.stockOpen ? '<div class="status-line open">เปิดให้ซื้อขายในปีนี้ ราคาจะเปลี่ยนเมื่อขึ้นปีใหม่</div>' : '<div class="status-line">ตลาดหุ้นปิดในปีนี้ ดูราคาได้ ซื้อขายไม่ได้</div>';
  const rows = S.stocks.map(s => `<tr>
    <td><span class="pname">${esc(s.name)}</span></td>
    <td class="num">${baht(s.price)}</td>
    <td class="num">${pctHtml(s.pct)}</td>
    <td class="num">${fmt(S.shares[s.id] || 0)} หุ้น</td>
    <td class="num"><button class="btn-sm btn-primary" data-act="sbuy" data-id="${s.id}" ${S.stockOpen ? '' : 'disabled'}>ซื้อ ${qtySel}</button></td>
    <td class="num"><button class="btn-sm" data-act="ssell" data-id="${s.id}" ${S.stockOpen ? '' : 'disabled'}>ขาย ${qtySel}</button></td>
  </tr>`).join('');
  return `${st}<div class="qty" style="margin-bottom:10px">จำนวนต่อครั้ง ${qtyHtml()}</div>
    <div class="tbl-wrap"><table><thead><tr><th>หุ้น</th><th class="num">ราคาต่อหุ้น</th><th class="num">เทียบปีก่อน</th><th class="num">ถืออยู่</th><th></th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function blackBody() {
  const st = S.blackOpen ? '<div class="status-line open">ตลาดมืดเปิดแล้ว · ของแต่ละชิ้นมีเพียงชิ้นเดียว ไม่รู้ว่าแท้หรือปลอมจนกว่าจะซื้อ</div>' : '<div class="status-line">ตลาดมืดปิดอยู่ในปีนี้</div>';
  const items = S.blackItems.length ? S.blackItems.map(it => `<div class="inv-row"><div><b>${esc(it.name)}</b><div class="meta">ไม่ทราบว่าแท้หรือปลอม</div></div><div style="display:flex;gap:10px;align-items:center"><span class="val">${baht(it.price)}</span><button class="btn-sm btn-primary" data-act="bbuy" data-id="${it.id}" ${S.blackOpen ? '' : 'disabled'}>ซื้อ</button></div></div>`).join('')
    : '<div class="muted" style="font-size:14px">ไม่มีของวางขายในตอนนี้</div>';
  return `${st}<div class="section-title" style="margin-top:0">ของที่วางขาย</div>${items}`;
}

function cardBody() {
  if (!S.cardOpen) return '<div class="status-line">ร้านนี้ปิดอยู่ในปีนี้ เปิดทุก 3 ปี</div>';
  if (S.cardPhase === 'idle') return `<div class="status-line open">จ่าย ${baht(RULES.cardCost)} เพื่อเปิดการ์ด 1 ใบ จากทั้งหมด 5 ใบ · การ์ดดี 2 ใบ การ์ดไม่ดี 3 ใบ</div>
    <button class="btn-primary btn-big" data-act="cardpay">จ่าย ${baht(RULES.cardCost)} เพื่อเปิดการ์ด</button>`;
  const cards = S.deck.map((t, i) => {
    if (S.cardPhase === 'picking') return `<button class="pcard back" data-act="cardpick" data-id="${i}">?</button>`;
    const cls = (CARD_GOOD[t] ? 'good' : 'bad') + (S.cardPick === i ? ' chosen' : '');
    return `<div class="pcard ${cls}"><b>${CARD_GOOD[t] ? 'การ์ดดี' : 'การ์ดไม่ดี'}</b><small>${CARD_LABEL[t]}</small>${S.cardPick === i ? '<small>(ใบที่เถ้าแก่เลือก)</small>' : ''}</div>`;
  }).join('');
  const head = S.cardPhase === 'picking' ? '<div class="status-line open">เลือกเปิดการ์ด 1 ใบ</div>' : '';
  const result = S.cardPhase === 'done' ? `<div class="result"><b>ผลที่ได้:</b> ${esc(S.cardText)}</div>` : '';
  return `${head}<div class="cards">${cards}</div>${result}`;
}

function renderModal() {
  const ov = $('#overlay');
  if (!modal) { ov.classList.remove('show'); return; }
  let title = '', body = '';
  if (modal === 'stock') { title = 'ตลาดหุ้น'; body = stockBody(); }
  if (modal === 'black') { title = 'ตลาดมืด'; body = merchantBlock('black') + blackBody(); }
  if (modal === 'card') { title = 'ร้านการ์ดเสี่ยงโชค'; body = merchantBlock('card') + cardBody(); }
  const arts = modal === 'black' && S.artifacts.length
    ? `<div class="section-title">ของที่เถ้าแก่ถืออยู่</div>` + S.artifacts.map(a => `<div class="inv-row"><div><b>${esc(a.name)}</b><div class="meta">${a.genuine ? 'ของแท้' : 'ของปลอม'} · มูลค่า ${baht(a.value)}</div></div><button class="btn-sm" data-act="asell" data-id="${a.id}" ${S.blackOpen ? '' : 'disabled'}>ขาย</button></div>`).join('')
    : '';
  $('#modal').innerHTML = `<div class="modal-head"><h2>${title}</h2><button class="btn-sm" data-act="close">ปิด</button></div>
    <div class="qty" style="margin-bottom:6px">เงินสดของเถ้าแก่ ${baht(S.money)}</div>${body}${arts}`;
  ov.classList.add('show');
}

function renderOver() {
  const heir = [];
  S.products.filter(p => (S.inv[p.id] || 0) > 0).forEach(p => heir.push(`${esc(p.name)} ${fmt(S.inv[p.id])} ชิ้น (มูลค่า ${baht(S.inv[p.id] * p.price)})`));
  S.stocks.filter(s => (S.shares[s.id] || 0) > 0).forEach(s => heir.push(`หุ้น${esc(s.name)} ${fmt(S.shares[s.id])} หุ้น (มูลค่า ${baht(S.shares[s.id] * s.price)})`));
  S.artifacts.forEach(a => heir.push(`${esc(a.name)} ${a.genuine ? 'ของแท้' : 'ของปลอม'} (มูลค่า ${baht(a.value)})`));
  $('#o-title').textContent = `จบเกมที่อายุ ${S.age} ปี`;
  $('#o-reason').textContent = S.reason;
  $('#o-age').textContent = S.age + ' ปี';
  $('#o-peak').textContent = baht(S.maxMoney);
  $('#o-years').textContent = (S.year - 1) + ' ปี';
  $('#o-heir').innerHTML = heir.length ? `<ul>${heir.map(h => `<li>${h}</li>`).join('')}</ul>` : '<div class="muted">ไม่มีทรัพย์สินเหลือไว้ให้ลูกหลาน</div>';
}

/* ===== ปุ่มทั้งหมดทำงานผ่านจุดเดียว ===== */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && el.disabled) return;
  if (e.target.id === 'overlay') { modal = null; render(); return; }
  if (!el) return;
  curEl = el;
  const a = el.dataset.act, id = el.dataset.id;
  switch (a) {
    case 'start': newGame(); show('game'); render(); break;
    case 'next': advanceYear(); break;
    case 'treat': treat(); break;
    case 'qty': qtySel = Number(el.dataset.q); render(); break;
    case 'buy': buyProduct(id); break;
    case 'sell': sellProduct(id); break;
    case 'modal': modal = id; merchantLine = rnd(0, 2); render(); break;
    case 'close': modal = null; render(); break;
    case 'sbuy': buyStock(id); break;
    case 'ssell': sellStock(id); break;
    case 'bbuy': buyArt(id); break;
    case 'asell': sellArt(id); break;
    case 'cardpay': cardPay(); break;
    case 'cardpick': cardPick(Number(id)); break;
    case 'restart': newGame(); show('game'); render(); break;
  }
});