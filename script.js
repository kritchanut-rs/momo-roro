(() => {
'use strict';
const $ = s => document.querySelector(s);
const LIMIT = 20, PER = 5;
const STAGE = ['PHASE 01 · HERO TRAINING', 'PHASE 02 · FIELD MISSION', 'PHASE 03 · FINAL BATTLE'];

// [คำถาม, ตัวเลือก, index คำตอบที่ถูก, คำอธิบาย]
const Q = [
// ด่าน 1
['ฮีโมฟีเลียเกิดจากสาเหตุใด?',
 ['ติดเชื้อไวรัสจากผู้ป่วยคนอื่น', 'ร่างกายขาดหรือมีปัจจัยการแข็งตัวของเลือดบกพร่อง', 'เกล็ดเลือดมีสีผิดปกติ', 'ขาดวิตามินซีรุนแรง'], 1,
 'เกิดจากความผิดปกติทางพันธุกรรม ทำให้สร้างปัจจัยการแข็งตัวของเลือด (clotting factor) ได้น้อยหรือบกพร่อง เลือดจึงออกง่ายและหยุดยาก โรคนี้ไม่ใช่โรคติดต่อ'],
['ข้อใดเป็นอาการที่พบได้บ่อยในผู้ป่วยฮีโมฟีเลีย?',
 ['ผมร่วงเป็นกระจุก', 'เลือดออกในข้อ เช่น เข่า ข้อศอก ทำให้ปวดบวม', 'ไข้สูงเป็นรอบ ๆ', 'ผิวและตาเหลือง'], 1,
 'อาการสำคัญคือเลือดออกง่ายและหยุดยาก เช่น ฟกช้ำง่าย เลือดกำเดาไหลนาน เลือดออกหลังถอนฟันหรือผ่าตัด และเลือดออกในข้อหรือกล้ามเนื้อ'],
['ยีนที่ก่อให้เกิดฮีโมฟีเลียส่วนใหญ่ ถ่ายทอดแบบใด?',
 ['อยู่บนโครโมโซม Y แบบยีนเด่น', 'อยู่บนโครโมโซมร่างกายคู่ที่ 21 แบบยีนเด่น', 'อยู่บนโครโมโซม X แบบยีนด้อย', 'ถ่ายทอดผ่านไมโทคอนเดรียจากพ่อ'], 2,
 'ยีนอยู่บนโครโมโซม X แบบยีนด้อย (X-linked recessive) จึงพบในเพศชายมากกว่า ส่วนเพศหญิงมักเป็นพาหะ'],
['แม่เป็นพาหะ พ่อปกติ ลูกชายแต่ละคนมีโอกาสเป็นฮีโมฟีเลียกี่เปอร์เซ็นต์?',
 ['0%', '25%', '100%', '50%'], 3,
 'ลูกชายได้รับโครโมโซม X จากแม่ 1 ใน 2 แบบ จึงมีโอกาส 50% ส่วนลูกสาวมีโอกาส 50% ที่จะเป็นพาหะ'],
['ข้อใดถูกต้องเกี่ยวกับฮีโมฟีเลีย A และ B?',
 ['A ขาดปัจจัย VIII และ B ขาดปัจจัย IX', 'A ขาดปัจจัย IX และ B ขาดปัจจัย VIII', 'A ติดต่อได้ B ติดต่อไม่ได้', 'ทั้งสองชนิดขาดวิตามินเค'], 0,
 'ฮีโมฟีเลีย A ขาดปัจจัย VIII (พบบ่อยกว่า) ฮีโมฟีเลีย B ขาดปัจจัย IX ทั้งสองชนิดเป็นพันธุกรรมและไม่ติดต่อ'],
// ด่าน 2
['เด็กที่เป็นฮีโมฟีเลียล้มเป็นแผลถลอกที่แขน เลือดซึมไม่หยุด ควรทำอย่างไรก่อน?',
 ['เปิดผ้าดูแผลทุก 30 วินาที', 'ใช้ผ้าสะอาดกดแผลแน่นต่อเนื่อง และยกแขนสูง', 'ทายาหม่องที่แผล', 'ใช้เชือกรัดแขนให้แน่นที่สุด'], 1,
 'กดแผลต่อเนื่องอย่างน้อย 10 นาทีโดยไม่เปิดดู หากเลือดไม่หยุด แผลลึก หรือกว้าง ให้รีบไปโรงพยาบาลและแจ้งว่าเป็นฮีโมฟีเลีย'],
['ผู้ป่วยฮีโมฟีเลียมีเลือดกำเดาไหล ควรทำอย่างไร?',
 ['เงยหน้าไปด้านหลัง', 'นอนราบแล้วเอาทิชชูยัดลึก ๆ', 'นั่งโน้มตัวไปข้างหน้า แล้วบีบปีกจมูกส่วนอ่อนไว้', 'สั่งน้ำมูกแรง ๆ ให้เลือดออกหมด'], 2,
 'นั่งโน้มตัวไปข้างหน้าเพื่อไม่ให้เลือดไหลลงคอ และบีบปีกจมูกต่อเนื่อง ถ้าไม่หยุดภายใน 10–15 นาที ให้ไปพบแพทย์'],
['หลังเล่นกีฬา เพื่อนที่เป็นฮีโมฟีเลียมีเข่าบวม ปวด อุ่น สงสัยเลือดออกในข้อ ควรทำอย่างไร?',
 ['ฝืนเล่นต่อให้หายปวด', 'นวดเข่าแรง ๆ', 'กินแอสไพรินแก้ปวด', 'หยุดใช้ข้อ ประคบเย็นผ่านผ้า พันกระชับ ยกสูง และติดต่อแพทย์ทันที'], 3,
 'เลือดออกในข้อ (เลือดออกภายใน) ต้องพักข้อและรีบติดต่อแพทย์เพื่อรับการรักษาตามแผน ห้ามใช้แอสไพรินหรือยากลุ่ม NSAIDs เพราะทำให้เลือดออกง่ายขึ้น'],
['ผู้ป่วยฮีโมฟีเลียศีรษะกระแทกแรง แต่ยังรู้สึกตัวดี ไม่มีแผล ควรทำอย่างไร?',
 ['ไปโรงพยาบาลทันที แม้ยังไม่มีอาการ', 'รอดูอาการที่บ้าน 3 วัน', 'นอนพักโดยไม่ต้องบอกใคร', 'กินแอสไพรินป้องกันปวดหัว'], 0,
 'ศีรษะกระแทกอาจมีเลือดออกในสมองซึ่งแสดงอาการช้า จึงต้องพบแพทย์ทันที และแจ้งว่าเป็นฮีโมฟีเลีย'],
['กดแผลให้เพื่อนที่เป็นฮีโมฟีเลียนาน 15 นาที เลือดยังไม่หยุด ควรทำอย่างไร?',
 ['รอให้เลือดหยุดเอง', 'พาไปโรงพยาบาลทันที หรือโทร 1669 ขณะกดแผลต่อ', 'ให้กินยาที่เพื่อนแนะนำ', 'ปล่อยแผลเปิดให้ลมโกรก'], 1,
 'เลือดไม่หยุดหลังกดแผลต่อเนื่องเป็นสัญญาณต้องรักษาโดยแพทย์ ผู้ป่วยอาจต้องได้รับปัจจัยการแข็งตัวของเลือดทดแทน'],
// ด่าน 3
['การรักษาหลักของฮีโมฟีเลียคือข้อใด?',
 ['กินวิตามินเคทุกวัน', 'ให้ปัจจัยการแข็งตัวของเลือดที่ขาดทดแทน ตามแผนของแพทย์', 'ให้ยาปฏิชีวนะ', 'ปลูกถ่ายเกล็ดเลือดทุกสัปดาห์'], 1,
 'ให้ปัจจัยการแข็งตัวของเลือดทดแทนเมื่อมีเลือดออก หรือให้เป็นประจำเพื่อป้องกัน (prophylaxis) ปัจจุบันมียากลุ่มอื่นด้วย ทั้งหมดต้องอยู่ในการดูแลของแพทย์'],
['อะไรช่วยป้องกันภาวะข้อเสื่อมจากเลือดออกในข้อซ้ำ ๆ ได้ดีที่สุด?',
 ['รอให้ปวดมากก่อนค่อยรักษา', 'ไม่ขยับข้อเลยตลอดชีวิต', 'ใช้ยาแอสไพรินเป็นประจำ', 'รับการรักษาป้องกันสม่ำเสมอตามแพทย์ และรักษาเร็วเมื่อมีเลือดออก'], 3,
 'เลือดออกในข้อซ้ำ ๆ ทำให้ข้อเสื่อมและผิดรูป การรักษาเร็วและสม่ำเสมอ พร้อมกายภาพบำบัดช่วยลดความเสียหายได้'],
['กิจกรรมใดเหมาะกับผู้ป่วยฮีโมฟีเลียมากที่สุด?',
 ['รักบี้', 'ว่ายน้ำ', 'มวย', 'ฟุตบอลแบบปะทะ'], 1,
 'กีฬาแรงกระแทกต่ำ เช่น ว่ายน้ำ ช่วยเสริมกล้ามเนื้อรอบข้อ ควรปรึกษาแพทย์หรือนักกายภาพก่อนเลือกกีฬา และเลี่ยงกีฬาปะทะ'],
['ก่อนถอนฟันหรือผ่าตัด ผู้ป่วยฮีโมฟีเลียควรทำอย่างไร?',
 ['ไม่ต้องบอกใคร เพราะเป็นเรื่องส่วนตัว', 'หยุดยาที่ใช้อยู่เองหนึ่งสัปดาห์', 'แจ้งทันตแพทย์/ศัลยแพทย์ และประสานแพทย์ผู้ดูแลเพื่อเตรียมการรักษาก่อน', 'รอให้เลือดออกแล้วค่อยบอก'], 2,
 'หัตถการเหล่านี้เสี่ยงเลือดออกมาก ต้องวางแผนร่วมกับแพทย์โรคเลือด และห้ามหยุดหรือปรับยาเองโดยไม่ปรึกษาแพทย์'],
['ข้อใดเป็นความเข้าใจที่ถูกต้องเกี่ยวกับการใช้ชีวิตกับฮีโมฟีเลีย?',
 ['ติดต่อได้จากการใช้ของร่วมกัน', 'หายขาดได้ด้วยยาบำรุงเลือด', 'ผู้ป่วยเรียนและทำงานได้ เมื่อได้รับการรักษาและดูแลที่เหมาะสม', 'ผู้ชายเท่านั้นที่อาจเป็นพาหะ'], 2,
 'ฮีโมฟีเลียไม่ติดต่อ เพื่อนและครอบครัวไม่ต้องรังเกียจ ผู้ป่วยใช้ชีวิตได้ใกล้เคียงปกติเมื่อได้รับการรักษาและดูแลต่อเนื่อง']
];

const $$ = s => [...document.querySelectorAll(s)];
let db, uid = 'demo', demo = false, off = 0, room, role, meta, players = {}, mine = {}, myScore = 0;
let revealKey = '', revealLine = '', lastLines = {}, historyReady = false;
let allAnswers = {}, statsRef, suspenseTimer, pendingAnswer = false, confidencePending = false;
let tick, busy, onP, pRef, aRef, mRef, ready, myName = '';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const now = () => Date.now() + off;
const ts = () => demo ? Date.now() : firebase.database.ServerValue.TIMESTAMP;
const isHost = () => role === 'host' || demo;
const canPlay = () => role === 'player' || demo;
const qid = i => Math.floor(i / PER) === 1 ? 's-em' : 's-q';

function show(id) { document.body.classList.remove('hh-fullscreen'); $$('.screen').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0); }
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 4000); }
function load(on) { $('#loading').hidden = !on; }
function fail(e) {
  load(0); console.error(e);
  const c = e && (e.code || e.message || '');
  toast(/PERMISSION_DENIED/.test(c) ? 'ไม่มีสิทธิ์เข้าถึงข้อมูล ตรวจสอบ Rules ของ Firebase ใน README'
    : /operation-not-allowed/.test(c) ? 'ยังไม่ได้เปิด Anonymous Sign-in ใน Firebase Authentication'
    : 'เชื่อมต่อไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง');
}

// ---------- เริ่มต้น / Firebase ----------
function init() {
  const c = window.FIREBASE_CONFIG;
  if (!window.firebase || !c || /YOUR_/.test(c.apiKey + c.databaseURL)) {
    demo = true; $('#demo-badge').hidden = false; $('#demo').hidden = false; return Promise.resolve();
  }
  firebase.initializeApp(c);
  db = firebase.database();
  db.ref('.info/serverTimeOffset').on('value', s => off = s.val() || 0);
  return firebase.auth().signInAnonymously().then(u => { uid = u.user.uid; });
}

function save() { localStorage.setItem('hh', JSON.stringify({ room, role, name: myName })); }
function leave() {
  resetExtra(); revT.forEach(clearTimeout);
  clearInterval(tick); clearTimeout(suspenseTimer); if(statsRef) statsRef.off(); statsRef=null; allAnswers={}; pendingAnswer=false; confidencePending=false; [pRef, aRef, mRef].forEach(r => r && r.off());
  pRef = aRef = mRef = null; onP = null; room = role = meta = null; players = {}; mine = {}; myScore = 0;
  if (!demo) localStorage.removeItem('hh');
  demo = !window.firebase || !window.FIREBASE_CONFIG || /YOUR_/.test(window.FIREBASE_CONFIG.apiKey);
  uid = demo ? 'demo' : (originalUid||uid); $('#demo-badge').hidden=!demo; show('s-menu');
}
function enter(code, r) {
  room = code; role = r; mine = {}; historyReady = r === 'host'; revealKey = ''; save();
  if (r === 'player') {
    db.ref(`rooms/${room}/answers`).once('value').then(s => {
      if (room !== code) return;
      s.forEach(q => { const a = q.child(uid).val(); if (a) mine[q.key] = {c:a.c,pts:a.p,t:a.t,confidence:a.confidence}; });
      historyReady = true; if (meta && ['question','reveal'].includes(meta.state)) mark();
    }).catch(fail);
  }
  mRef = db.ref(`rooms/${room}/meta`);
  mRef.on('value', s => render(s.val()), fail);
  attachPlayers(); attachExtra(code);
  statsRef=db.ref(`rooms/${code}/answers`);
  statsRef.on('value', snap=>{ if(room!==code)return; allAnswers=snap.val()||{}; if(role==='player'){for(const [j,group] of Object.entries(allAnswers)){const a=group[uid];if(a)mine[j]={c:a.c,pts:a.p,t:a.t,confidence:a.confidence};}} if(meta?.state==='reveal')mark(); if(['board','final'].includes(meta?.state))onP?.(); },fail);
}
function attachPlayers() {
  if (demo || pRef) return;
  pRef = db.ref(`rooms/${room}/players`);
  pRef.on('value', s => { const old=players; players = s.val() || {}; entrance(old,players); if(meta?.state==='reveal')mark(); else if(['lobby','board','final'].includes(meta?.state))onP?.(); }, fail);
}

async function createRoom() {
  load(1);
  try {
    await ready; let c;
    for (let k = 0; k < 5; k++) {
      c = String(Math.floor(100000 + Math.random() * 900000));
      if (!(await db.ref(`rooms/${c}/meta`).once('value')).exists()) break;
    }
    await db.ref(`rooms/${c}/meta`).set({ host: uid, state: 'lobby', qi: 0, qStart: 0 });
    load(0); enter(c, 'host');
  } catch (e) { fail(e); }
}
async function joinRoom() {
  const c = $('#jc').value.replace(/\D/g, ''), n = $('#jn').value.trim().slice(0, 16);
  if (c.length !== 6) return toast('กรอกรหัสห้อง 6 หลัก');
  if (!n) return toast('กรอกชื่อผู้เล่นก่อน');
  load(1);
  try {
    await ready;
    const ms = await db.ref(`rooms/${c}/meta`).once('value');
    if (!ms.exists()) { load(0); return toast('ไม่พบห้องนี้ ตรวจสอบรหัสอีกครั้ง'); }
    const ps = await db.ref(`rooms/${c}/players/${uid}`).once('value');
    if (ms.val().state !== 'lobby' && !ps.exists()) { load(0); return toast('เกมเริ่มไปแล้ว เข้าห้องใหม่ไม่ได้'); }
    myScore = ps.exists() ? ps.val().score || 0 : 0; myName = n;
    if(!ps.exists()) await db.ref(`rooms/${c}/players/${uid}`).set({ name: n, score: 0 });
    load(0); enter(c, 'player');
  } catch (e) { fail(e); }
}
async function rejoin() {
  const sv = JSON.parse(localStorage.getItem('hh') || 'null'); if (!sv) return;
  load(1);
  try {
    await ready;
    const ms = await db.ref(`rooms/${sv.room}/meta`).once('value');
    if (!ms.exists()) { load(0); localStorage.removeItem('hh'); $('#rj').hidden = true; return toast('ห้องนี้ปิดไปแล้ว'); }
    if (sv.role === 'host') { load(0); return ms.val().host === uid ? enter(sv.room, 'host') : toast('ไม่ใช่ Host ของห้องนี้'); }
    $('#jc').value = sv.room; $('#jn').value = sv.name || ''; load(0); joinRoom();
  } catch (e) { fail(e); }
}

// ---------- การควบคุมเกม ----------
function act(p) {
  if (p.state === 'final' && isHost()) p.awards = assignTitles();
  if (demo) { if (p.qStart) p.qStart = Date.now(); Object.assign(meta, p); render(meta); }
  else db.ref(`rooms/${room}/meta`).update(p).catch(fail);
}
let originalUid;
const A = {
  menu: leave,
  'go-create': () => demo ? toast('ยังไม่ได้ตั้งค่า Firebase ลองโหมดทดลองแทน') : show('s-create'),
  'go-join': () => demo ? toast('ยังไม่ได้ตั้งค่า Firebase ลองโหมดทดลองแทน') : show('s-join'),
  create: createRoom, join: joinRoom, rejoin,
  demo() {
    resetExtra(); originalUid=uid; demo=true; $('#demo-badge').hidden=false;
    historyReady = true; revealKey = ''; room = 'DEMO'; role = 'player'; uid = 'demo'; myScore = 0; mine = {}; myName = 'ผู้ทดลอง';
    players = { demo: { name: myName, score: 0 } }; allAnswers={};
    meta = { host: 'demo', state: 'pre', qi: 0, qStart: 0 }; render(meta);
  },
  start() { act({ state: 'pre', qi: 0 }); },
  reveal() { requestReveal(); },
  end() { if (confirm('จบเกมและแสดงผลสุดท้ายเลยหรือไม่?')) act({ state: 'final' }); },
  next() {
    const i = meta.qi;
    if (meta.state === 'board') return act({ state: 'intro', qi: i + 1 });
    if (i === Q.length - 1) return act({ state: 'final' });
    if ((i + 1) % PER === 0) return act({ state: 'board' });
    act(i===13?{state:'intro',qi:14}:{ state: 'question', qi: i + 1, qStart: ts() });
  }
};
document.addEventListener('click', e => {
  const cf=e.target.closest('[data-conf]'); if(cf)return setConfidence(cf.dataset.conf);
  const o = e.target.closest('.opt'); if (o) return answer(+o.dataset.i);
  const b = e.target.closest('[data-a]'); if (b && A[b.dataset.a]) A[b.dataset.a]();
});

function render(m) {
  if (!m) { toast('ห้องนี้ถูกปิดแล้ว'); return leave(); }
  meta = m; clearInterval(socialTimer); clearTimeout(suspenseTimer); clearInterval(tick); busy = 0; if (aRef) { aRef.off(); aRef = null; }
  if (m.state === 'lobby') return showLobby();
  if (['pre','intro','encounter','post','ending'].includes(m.state)) return extraScreen(m);
  if (m.state === 'suspense') { showSuspense(m); return; }
  if (m.state === 'question' || m.state === 'reveal') return showQ(m);
  if (m.state === 'board') return showBoard();
  showFinal();
}

// ---------- Lobby ----------
function showLobby() {
  show('s-lobby'); $('#lc').textContent = room;
  const h = isHost(), box = $('#qrbox'), url = location.href.split(/[?#]/)[0] + '?room=' + room;
  box.hidden = $('#lu').hidden = $('#startbtn').hidden = !h; $('#wait').hidden = h;
  if (h) {
    box.innerHTML = '';
    if (window.QRCode) new QRCode(box, { text: url, width: 176, height: 176, colorDark: '#1b3a6b' });
    $('#lu').textContent = url;
  }
  onP = () => {
    const l = Object.values(players);
    $('#pc').textContent = l.length; $('#startbtn').disabled = !l.length;
    $('#pl').innerHTML = l.map(p => `<li>${esc(p.name)}</li>`).join('');
  };
  attachPlayers(); onP();
}

// ---------- คำถาม / Emergency Mission ----------
function hostBar(m) {
  if (!isHost()) return '';
  const i = m.qi, last = i === Q.length - 1, end = (i + 1) % PER === 0;
  const stop = '<button class="btn ghost" data-a="end">จบเกม</button>';
  return m.state === 'question'
    ? `<span>ตอบแล้ว <b id="ac">0</b>/${Object.keys(players).length}</span><button class="btn" data-a="reveal">เฉลยเลย</button>${stop}`
    : `<button class="btn" data-a="next">${last ? 'ดูผลสุดท้าย' : end ? 'ดูอันดับ' : 'ข้อต่อไป ▶'}</button>${stop}`;
}
function showQ(m) {
  const i = m.qi, q = Q[i], id = qid(i), em = id === 's-em';
  $('#' + id).innerHTML =
    `<div class="top"><span>${STAGE[Math.floor(i / PER)]}</span><span>ข้อ ${i + 1}/${Q.length}</span><b class="timer" id="tm">${LIMIT}</b></div>
     ${i>=10?bossPanel(i,m.state==='reveal'):`<svg class="mascot"><use href="#${em ? 'plt' : 'rbc'}"/></svg>`}
     ${em ? '<div class="alert">🚑 สถานการณ์ฉุกเฉิน</div>' : ''}
     <h2>${q[0]}</h2>
     <div class="opts">${q[1].map((o, k) => `<button class="opt" data-i="${k}">${o}</button>`).join('')}</div>
     <div class="fb"></div><div class="host">${hostBar(m)}</div>`;
  show(id);
  if (canPlay() && mine[i] === undefined && !demo) {
    mine[i] = null;
    db.ref(`rooms/${room}/answers/${i}/${uid}`).once('value').then(s => { if (s.exists()) { mine[i] = { c: s.val().c, pts: s.val().p, t:s.val().t, confidence:s.val().confidence }; if (meta?.qi === i && ['question','reveal'].includes(meta.state)) mark(); } });
  }
  mark();
  if (m.state === 'question') {
    const sec = $('#' + id);
    tick = setInterval(() => {
      const left = Math.min(LIMIT, Math.max(0, Math.ceil(LIMIT - (now() - meta.qStart) / 1000))), t = sec.querySelector('#tm');
      if (t) t.textContent = left;
      if (left === 0 && isHost() && !busy) { requestReveal(); }
    }, 250);
    if (isHost() && !demo) {
      aRef = db.ref(`rooms/${room}/answers/${i}`);
      aRef.on('value', s => {
        const n = s.numChildren(), a = $('#' + qid(i) + ' #ac'); if (a) a.textContent = n;
        if (meta.state === 'question' && n > 0 && n >= Object.keys(players).length && !busy) { /* wait for confidence window or timer */ }
      });
    }
  }
}
function mark() {
  const m = meta, i = m.qi, q = Q[i], el = $('#' + qid(i)), rev = m.state === 'reveal', c = mine[i];
  el.querySelectorAll('.opt').forEach((b, k) => {
    b.classList.toggle('sel', !!c && c.c === k && !rev);
    b.classList.toggle('ok', rev && k === q[2]);
    b.classList.toggle('bad', rev && !!c && c.c === k && k !== q[2]);
    b.disabled = rev || !!c || !canPlay() || !historyReady;
  });
  const fb = el.querySelector('.fb'), right = c && c.c === q[2];
  if (rev) {
    const type = !canPlay() ? 'host' : !historyReady ? 'loading' : !c ? 'timeout' : right ? 'correct' : 'wrong';
    const key = `${room}:${i}:${type}`;
    if (fb.dataset.key !== key) {
      fb.dataset.key = key;
      const lines = {correct:['ถูกต้องแล้วนะคร้าบบบ!','เก่งเกินนน!','ตัวตึงมาเอง!','ของแทร่!','เอาเรื่องอยู่นะ!','รู้จริงนี่หว่า!','ทำถึงเกิ๊นนน!','ตอบไวจัด!','สุดจัดดด!','แจ่มเลยเพื่อน!'],wrong:['อาจจะยังน้าาา!','เกือบละ แต่ยัง!','ยังไม่ใช่คุณน้าาา!','เอาใหม่เพื่อนนน!','ข้อนี้พักก่อนนน!','ไม่เป็นไร ข้อต่อไป!','เฉียดไปนิดเดียว!','ใจเย็น ๆ เพื่อน!','กลับมาตั้งหลัก!','ยังมีโอกาส!'],timeout:['หมดเวลาแล้วเพื่อนนน!','จะกดกี่โมงงง!','ไม่ทันแล้ววว!','เวลาหมดแล้วคุณน้า!','ข้อต่อไปเอาใหม่!','ช้าไปนิดดด!','หมดรอบแล้ว!','ตั้งหลักข้อหน้า!','เวลาไม่รอแล้ว!','รอบหน้าทันแน่!']};
      const pool = (lines[type] || []).filter(x => x !== lastLines[type]);
      const line = pool.length ? pool[Math.floor(Math.random()*pool.length)] : '';
      lastLines[type] = line;
      const label = {host:'ANSWER REVEAL',loading:'LOADING RESULT',correct:'CORRECT',wrong:'WRONG',timeout:"TIME’S UP"}[type];
      let streak=0,best=0,run=0;
      for(let j=0;j<=i;j++){run=mine[j]?.c===Q[j][2]?run+1:0;best=Math.max(best,run);} streak=run;
      const milestones={3:'เริ่มเอาเรื่อง',5:'ตัวตึงประจำห้อง',10:'ใครจะหยุดพี่ได้',15:'THE GOAT'};
      const comeback=right && i>=3 && [i-1,i-2,i-3].every(j=>mine[j] && mine[j].c!==Q[j][2]);
      const extras=canPlay() && historyReady ? `<div class="hh-streak">STREAK ${streak} · BEST ${best}${milestones[streak]?' · '+milestones[streak]:''}${comeback?' · COMEBACK':''}${right && c.t>=LIMIT-1?' · PHOTO FINISH':''}</div>`:'';
      fb.innerHTML = `<div class="expl hh-reveal ${type} ${type==='correct'?'good':type==='wrong'?'miss':''}"><div class="hh-status">${label}</div><b>${line}</b>${canPlay() && historyReady?`<div class="hh-points">+${c?.pts||0} POINTS</div>`:''}<div class="hh-answer">คำตอบที่ถูกต้อง: ${esc(q[1][q[2]])}</div><p>${esc(q[3])}</p>${extras}</div>`;
    }
    renderCoreStats(el,i,c);
    if (c) el.querySelector('.mascot').classList.add(right ? 'happy' : 'sad');
  } else { fb.dataset.key = ''; fb.innerHTML = c ? 'ส่งคำตอบแล้ว… รอเฉลย' + (!c.confidence ? '<div class="hh-confidence"><small>มั่นใจแค่ไหน? (ไม่บังคับ)</small><button data-conf="sure">😎 ถูกชัวร์ ไม่ต้องสืบ</button><button data-conf="unsure">🤔 มีลังเลนิดนึง</button><button data-conf="guess">💀 มั่วล้วน ๆ ครับจารย์</button></div>' : '<small> · บันทึกความมั่นใจแล้ว</small>') : ''; }
  if(i>=10) refreshBoss(el,i,rev);
  decorateQuestion(el,m,c);
}
function answer(i) {
  const m = meta; if (pendingAnswer || !historyReady || !canPlay() || m.state !== 'question' || mine[m.qi]) return;
  const el = (now() - m.qStart) / 1000;
  if (el >= LIMIT || el < 0) return toast('หมดเวลาแล้ว');
  const ok = i === Q[m.qi][2], p = ok ? 100 + Math.round(50 * Math.max(0, 1 - el / LIMIT)) : 0;
  mine[m.qi] = { c: i, pts: p, t: el }; mark();
  const qi=m.qi, code=room;
  if (demo) { myScore += p; players.demo.score = myScore; allAnswers[qi]={demo:{c:i,p,t:el}}; mark(); return; }
  pendingAnswer=true;
  db.ref(`rooms/${code}/answers/${qi}/${uid}`).transaction(cur=>cur===null?{c:i,p,t:Math.round(el*1000)/1000}:undefined, (e,committed,snap)=>{
    if(room!==code)return; pendingAnswer=false;
    if(e){delete mine[qi];if(meta?.qi===qi&&['question','reveal'].includes(meta.state))mark();return fail(e);}
    const v=snap?.val();if(v)mine[qi]={c:v.c,pts:v.p,t:v.t,confidence:v.confidence};
    if(meta?.qi===qi&&['question','reveal'].includes(meta.state))mark();
  },false);
}


function requestReveal(){if(!isHost()||meta?.state!=='question'||busy)return;busy=1;act((meta.qi+1)%5===0?{state:'suspense',revealAt:now()+3000}:{state:'reveal'});}
function showSuspense(m){const id=qid(m.qi);$('#'+id).innerHTML=(m.qi>=10?bossPanel(m.qi,false):'')+'<div class="hh-suspense"><div>ANSWER LOCKED</div><strong id="hh-count">3</strong><small>กำลังเปิดเผยคำตอบ</small></div>';show(id);const update=()=>{if(meta?.state!=='suspense')return;const left=Math.max(0,Math.ceil((m.revealAt-now())/1000));$('#hh-count').textContent=left||'…';if(!left&&isHost()){act({state:'reveal'});return;}suspenseTimer=setTimeout(update,150);};update();}
async function setConfidence(value){const i=meta?.qi, code=room;if(!['sure','unsure','guess'].includes(value)||meta?.state!=='question'||!mine[i]||mine[i].confidence||pendingAnswer||confidencePending||now()-meta.qStart>=LIMIT*1000)return;confidencePending=true;try{if(demo){allAnswers[i].demo.confidence=value;}else{await db.ref(`rooms/${code}/answers/${i}/${uid}/confidence`).set(value);}if(room===code&&mine[i]){mine[i].confidence=value;if(meta?.qi===i&&['question','reveal'].includes(meta.state))mark();}}catch(e){fail(e);}finally{confidencePending=false;}}
function renderCoreStats(el,i,c){let box=el.querySelector('.hh-core-stats');if(!box){box=document.createElement('div');box.className='hh-core-stats';el.querySelector('.fb').append(box);}const group=allAnswers[i]||{}, correct=Object.entries(group).filter(([id,a])=>a.c===Q[i][2]);const fastest=correct.slice().sort((a,b)=>a[1].t-b[1].t||a[0].localeCompare(b[0]))[0];const cur=rankingThrough(i), prev=rankingThrough(i-1);const idx=cur.findIndex(p=>p.id===uid), old=prev.findIndex(p=>p.id===uid);const events=[];if(isHost()&&fastest)events.push('⚡ SPEED DEMON · '+(players[fastest[0]]?.name||'?')+' · '+Number(fastest[1].t).toFixed(2)+'s');if(correct.length===1)events.push('THE CHOSEN ONE · '+(players[correct[0][0]]?.name||'?'));if(cur.length&&correct.length===cur.length)events.push('PERFECT CLASS');if(i>0&&cur[0]?.id!==prev[0]?.id&&cur[0]&&prev[0])events.push('PLOT TWIST · ผู้นำเปลี่ยนคน');if(canPlay()&&idx>=0){events.push('RANK #'+(old+1)+' → #'+(idx+1));if(old>idx)events.push('แซงแบบไม่เปิดไฟเลี้ยว!');if(idx>0){const rival=cur[idx-1];events.push('RIVAL · '+rival.name+' · ห่าง '+(rival.score-cur[idx].score)+' คะแนน');}if(c?.confidence==='sure'&&c.c!==Q[i][2])events.push('CAUGHT IN 4K · ไหนบอกถูกชัวร์!');if(c?.confidence==='guess'&&c.c===Q[i][2])events.push('LUCKY SHOT · มั่วแต่ถูกเฉยยย!');if(i>=2&&[i-2,i-1,i].every(j=>mine[j]?.confidence==='guess'&&mine[j].c===Q[j][2]))events.push('PLOT ARMOR');}box.innerHTML=events.map(x=>'<div>'+esc(x)+'</div>').join('');}

// ---------- Leaderboard / Final ----------
function rankingThrough(i){return Object.entries(players).map(([id,p])=>({id,name:p.name||'?',score:Object.entries(allAnswers).reduce((sum,[j,g])=>sum+(+j<=i && g[id]?.c===Q[+j]?.[2] ? Math.max(0,Math.min(150,Number(g[id].p)||0)):0),0)})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));}
const sorted=()=>rankingThrough(meta?.qi??Q.length-1);
const rows = (l, n) => l.slice(0, n).map((p, i) => `<li class="${p.id === uid ? 'me' : ''}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i><span>${esc(p.name)}</span><b>${p.score}</b></li>`).join('');
const rank = l => { const r = l.findIndex(p => p.id === uid); return r < 0 || !canPlay() ? '' : `อันดับของคุณ: ${r + 1}/${l.length} · ${l[r].score} คะแนน`; };

function showBoard() {
  show('s-board');
  const st = Math.floor(meta.qi / PER) + 1;
  $('#bt').textContent = `อันดับหลังจบด่านที่ ${st}`;
  $('#bh').innerHTML = isHost() ? `<button class="btn" data-a="next">เริ่มด่านถัดไป ▶</button><button class="btn ghost" data-a="end">จบเกม</button>` : '';
  onP = () => { const l = sorted(); $('#lb').innerHTML = rows(l, 10); $('#myrank').textContent = rank(l); };
  attachPlayers(); onP();
}
let revT = [];
function showFinal() {
  show('s-final'); clearInterval(tick); revT.forEach(clearTimeout); revT = [];
  const pod = $('#pod'), cls = ['p1', 'p2', 'p3'], medal = ['🥇', '🥈', '🥉'];
  let built = false, done = false;
  pod.className = 'pod'; pod.innerHTML = ''; $('#fl').innerHTML = ''; $('#fme').textContent = '';
  onP = () => {
    const l = sorted(); if (!l.length) return;
    const n = Math.min(3, l.length);
    if (!built) {
      built = true;
      pod.innerHTML = [1, 0, 2].filter(k => k < n).map(k => `<div class="${cls[k]} hid" data-k="${k}"></div>`).join('');
      const order = [2, 1, 0].filter(k => k < n);
      order.forEach((k, i) => {
        const delay = 1200 + i * 2000 + (i === order.length - 1 ? 800 : 0);
        revT.push(setTimeout(() => {
          const el = pod.querySelector(`[data-k="${k}"]`); if (el) el.classList.remove('hid');
          if (k === 0) pod.classList.add('glow');
          if (i === order.length - 1) revT.push(setTimeout(() => { done = true; onP && onP(); }, 900));
        }, delay));
      });
    }
    pod.querySelectorAll('[data-k]').forEach(el => { const k = +el.dataset.k; el.innerHTML = `${medal[k]}<br>${esc(l[k].name)}<small>${l[k].score} คะแนน</small>`; });
    finalExtras(); if (done) { $('#fl').innerHTML = rows(l, 10); $('#fme').textContent = rank(l); }
  };
  attachPlayers(); onP();
  finalExtras();
}

// Extended features: local presentation, per-player social records.
let pollPending=null;
let extra={}, extraRef, socialTimer, entranceTimer, entranceQueue=[], entranceSeen=false, lastTalk=0, endTimers=[];
const banter=['ไหวป่าววะเพื่อนนน!','คิดออกป่าววะ?','เมิงมั่วรึเปล่าเนี่ยยย!','มั่นใจป่าววว?','เอาดี ๆ ดิ๊!','อย่าล่กดิ๊!','ไหนใครบอกว่าง่าย?','อาการออกแล้วนะ!','มั่วก็เนียนหน่อยยย!','ตัวตึงห้องนี้ไปไหนหมด?','จะรอดมั้ยเนี่ยยย!','อย่าให้เสียทรง!'];
const direct=['ตามให้ทันนะจ๊ะ!','ไหวป่าววะ!','อย่าเพิ่งเสียทรง!','ข้อนี้มั่วรึเปล่าา!','เจอกันอันดับหน้านะ!','จะรอดมั้ยเนี่ยยย!'];
const rates=['🔥 ทำถึงจัด','😎 เอาเรื่องอยู่นะ','👍 ใช้ได้เลย','😐 เฉย ๆ อะ','💀 อาจจะยังน้าาา'];
function resetExtra(){pollPending=null;extraRef?.off();extraRef=null;extra={};clearInterval(socialTimer);clearTimeout(entranceTimer);endTimers.forEach(clearTimeout);endTimers=[];entranceQueue=[];entranceSeen=false;lastTalk=0;}
function attachExtra(code){extraRef=db.ref(`rooms/${code}/extra`);extraRef.on('value',snap=>{if(room!==code)return;extra=snap.val()||{};if(meta?.state==='question')refreshSocial();if(meta?.state==='final')finalExtras();if(['pre','post'].includes(meta?.state))refreshPoll();},fail);}
async function putExtra(key,value){if(demo){let obj=extra;const parts=key.split('/');for(const k of parts.slice(0,-1))obj=obj[k]??={};obj[parts.at(-1)]=value;return;}await db.ref(`rooms/${room}/extra/${key}`).set(value);}
function entrance(old,cur){if(!isHost()||meta?.state!=='lobby')return;if(!entranceSeen){entranceSeen=true;return;}entranceQueue.push(...Object.keys(cur).filter(k=>!old[k]).map(k=>cur[k].name));if(!entranceQueue.length)return;clearTimeout(entranceTimer);entranceTimer=setTimeout(()=>{if(meta?.state!=='lobby')return;let el=$('#hh-entrance');if(!el){el=document.createElement('div');el.id='hh-entrance';el.className='hh-panel hh-pop';$('#s-lobby').prepend(el);}const names=entranceQueue.splice(0);el.textContent=names.length>1?`REINFORCEMENTS ARRIVED · +${names.length} HEROES`:`HERO DETECTED · ${names[0]} · ตัวตึงเข้าประจำการ!`;el.hidden=false;entranceTimer=setTimeout(()=>el.hidden=true,2000);},300);}
function metrics(id,through=meta?.qi??14){let correct=0,answered=0,best=0,run=0,wrong=0,comeback=0,fast=0,guess=0,sureWrong=0,guessRun=0,guessBest=0,last=0,lastCorrect=0,final=0,times=[];for(let i=0;i<=Math.min(through,14);i++){const a=allAnswers[i]?.[id];if(a){answered++;if(a.t>=19)last++;}if(a?.c===Q[i][2]){correct++;run++;best=Math.max(best,run);if(wrong>=3)comeback++;wrong=0;times.push(a.t);if(a.t<=3)fast++;if(a.t>=19)lastCorrect++;if(i>=10)final++;if(a.confidence==='guess'){guess++;guessRun++;guessBest=Math.max(guessBest,guessRun);}else guessRun=0;}else{run=0;wrong=a?wrong+1:0;guessRun=0;if(a?.confidence==='sure')sureWrong++;}}return {correct,answered,best,run,comeback,fast,guess,sureWrong,guessBest,last,lastCorrect,final,avg:times.length?times.reduce((a,b)=>a+b,0)/times.length:Infinity};}
function hero(n){return n>=13?'LEGENDARY HERO':n>=10?'ELITE HERO':n>=6?'GUARDIAN':n>=3?'PROTECTOR':'RECRUIT';}
function achievements(m){return [m.best>=3&&'ON FIRE',m.fast&&'LIGHTNING HERO',m.comeback&&'NEVER GIVE UP',m.correct>=10&&'KNOWLEDGE MASTER',m.correct===15&&'PERFECT HERO'].filter(Boolean);}
function shield(){const n=Object.keys(players).length;return n?100*Object.keys(players).reduce((sum,id)=>sum+metrics(id,9).correct,0)/(10*n):0;}
function boss(through=meta?.qi??14){const n=Object.keys(players).length,target=Math.max(1,Math.ceil(5*n*(.8-.002*shield()))),c=Object.keys(players).reduce((sum,id)=>sum+metrics(id,through).final,0);return {target,c,hp:Math.max(0,Math.ceil(1000*(1-c/target)))};}
function panel(title,body){return `<div class="hh-panel"><h3>${title}</h3>${body}</div>`;}
function meter(n){return `<div class="hh-meter"><i style="width:${Math.max(0,Math.min(100,n))}%"></i></div>`;}
function mission(i){if(i<10)return panel('🛡 KNOWLEDGE SHIELD',meter(shield())+`${shield().toFixed(1)}% CHARGED`);const b=boss(i),prev=boss(i-1);return panel('THE MISINFORMATION',`<svg class="hh-boss" viewBox="0 0 160 90"><path d="M25 15L60 28 80 8 100 28 135 15 120 75 80 88 40 75Z" fill="#55283e" stroke="#ff667e"/><path d="M45 40L72 48 55 55ZM115 40L88 48 105 55Z" fill="#ff667e"/></svg>${meter(b.hp/10)}${b.hp} / 1000 HP · DAMAGE ${Math.max(0,prev.hp-b.hp)}`);}
function analytics(i){const g=allAnswers[i]||{},n=Object.keys(players).length,counts=[0,1,2,3].map(k=>Object.values(g).filter(a=>a.c===k).length);return panel('CLASS ANALYTICS',counts.map((c,k)=>`${'ABCD'[k]} · ${c} (${n?Math.round(c/n*100):0}%)${meter(n?c/n*100:0)}`).join('')+`ถูก ${counts[Q[i][2]]} · ผิด ${Object.keys(g).length-counts[Q[i][2]]} · หมดเวลา ${Math.max(0,n-Object.keys(g).length)}`);}
function decorateQuestion(el,m,c){let box=el.querySelector('.hh-extra');if(!box){box=document.createElement('div');box.className='hh-extra';el.append(box);}if(m.state==='reveal'){clearInterval(socialTimer);const a=metrics(uid,m.qi),prev=metrics(uid,m.qi-1);box.innerHTML=(canPlay()?panel(hero(a.correct),`${hero(a.correct)!==hero(prev.correct)?'LEVEL UP! · ':''}${esc(achievements(a).filter(x=>!achievements(prev).includes(x)).join(' · '))}`):'')+(isHost()?(m.qi<10?mission(m.qi):'')+analytics(m.qi):'');}else if(canPlay()&&c){if(!box.querySelector('#hh-social')){box.innerHTML=panel('ส่งคำตอบแล้ว',`<div id="hh-banter"></div><div id="hh-progress"></div><div id="hh-social"><select id="hh-target">${Object.entries(players).filter(([id])=>id!==uid).map(([id,p])=>`<option value="${esc(id)}">${esc(p.name)}</option>`).join('')}</select><select id="hh-message">${direct.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select><button data-a="talk">ส่งข้อความ</button><button data-a="aura">+100 AURA</button><label><input type="checkbox" id="hh-optout" ${localStorage.getItem('hhNoTalk')==='1'?'checked':''}> ปิดรับข้อความ</label><div id="hh-inbox"></div></div>`);$('#hh-optout').onchange=e=>{localStorage.setItem('hhNoTalk',e.target.checked?'1':'0');refreshSocial();};clearInterval(socialTimer);const cycle=()=>{const b=$('#hh-banter');if(b)b.textContent=banter[Math.floor(Math.random()*banter.length)];refreshSocial();};cycle();socialTimer=setInterval(cycle,3500);}}else box.innerHTML='';}
function refreshSocial(){if(meta?.state!=='question'||!mine[meta.qi])return;const p=$('#hh-progress'),b=$('#hh-inbox');if(p)p.textContent=`ตอบแล้ว ${Object.keys(allAnswers[meta.qi]||{}).length}/${Object.keys(players).length}`;if(b){const messages=Object.entries(extra.talk?.[meta.qi]||{}).flatMap(([sender,slots])=>Object.values(slots).filter(v=>v.to===uid).map(v=>`${players[sender]?.name||'?'}: ${direct[v.message]||''}`));b.textContent=localStorage.getItem('hhNoTalk')==='1'?'':messages.join(' · ');b.textContent+=` · AURA ${auraTotal(uid)}`;}}
function auraTotal(id){return Object.values(extra.aura||{}).flatMap(x=>Object.values(x)).filter(x=>x.to===id).length*100;}
let sending=false;
A.talk=async()=>{const to=$('#hh-target')?.value,i=meta.qi;if(sending||!to||to===uid||!mine[i]||pendingAnswer||now()-lastTalk<5000)return;const slots=extra.talk?.[i]?.[uid]||{},k=[0,1,2].find(k=>!slots[k]);if(k===undefined)return toast('ครบ 3 ข้อความแล้ว');sending=true;try{await putExtra(`talk/${i}/${uid}/${k}`,{to,message:+$('#hh-message').value,at:ts()});lastTalk=now();toast('ส่งแล้ว');}catch(e){fail(e);}finally{sending=false;}};
A.aura=async()=>{const to=$('#hh-target')?.value,k=[0,1,2,3,4].find(k=>!extra.aura?.[uid]?.[k]);if(sending||!to||to===uid||k===undefined)return;sending=true;try{await putExtra(`aura/${uid}/${k}`,{to});toast('+100 AURA ส่งแล้ว');}catch(e){fail(e);}finally{sending=false;}};
function titles(){const ids=Object.keys(players),out=Object.fromEntries(ids.map(id=>[id,[]])),ms=Object.fromEntries(ids.map(id=>[id,metrics(id)]));const award=(name,fn,min=1)=>{const v=ids.map(id=>[id,fn(id,ms[id])]).filter(x=>Number.isFinite(x[1])&&x[1]>=min);const max=Math.max(...v.map(x=>x[1]));v.filter(x=>x[1]===max).forEach(([id])=>out[id].push(name));};const pos=(id,i)=>rankingThrough(i).findIndex(x=>x.id===id);award('THE GOAT',id=>rankingThrough(meta.qi).find(x=>x.id===id)?.score||0);award('LIGHTNING REFLEX',(id,m)=>20-m.avg,0);award('UNSTOPPABLE',(id,m)=>m.best);award('MASTERMIND',(id,m)=>m.correct);award('LAST STAND',id=>pos(id,9)-pos(id,meta.qi));award('ICE IN VEINS',(id,m)=>m.lastCorrect);award('COMEBACK KING',id=>Math.max(...Array.from({length:meta.qi+1},(_,i)=>pos(id,i)-pos(id,meta.qi))));award('ดวงล้วน ๆ',(id,m)=>m.guess);award('มั่นเกินเรื่อง',(id,m)=>m.sureWrong);award('ทำเป็นนิ่งง สุขุมนุ่มลึกหรออ',(id,m)=>m.correct>=12?m.avg:0);award('แซงไม่เปิดไฟเลี้ยว',id=>Math.max(0,...Array.from({length:meta.qi},(_,i)=>pos(id,i)-pos(id,i+1))));award('ขวัญใจมหาชน',id=>auraTotal(id));award('จะกดกี่โมงงง',(id,m)=>m.last);for(const id of ids){const m=ms[id];for(const [ok,name] of [[m.correct===15,'PERFECT AIM'],[m.final===5,'BOSS SLAYER'],[m.guessBest>=3,'ระบบสุ่มมีใจ'],[m.comeback,'เกือบหลับแต่กลับมาได้'],[m.best>=10,'ของแทร่'],[m.answered===15,'ใจมันได้']])if(ok)out[id].push(name);}return out;}
function assignTitles(){const candidates=titles(),ranked=rankingThrough(meta.qi);return Object.fromEntries(ranked.map((p,i)=>{const list=(candidates[p.id]||[]).filter(x=>x!=='THE GOAT');return [p.id,i===0?'THE GOAT':list.length?list[Math.floor(Math.random()*list.length)]:'RECRUIT'];}));}
function assignedTitle(id){return meta?.awards?.[id]||'RECRUIT';}
function bossArt(hp,damage=0,result=false){const dead=hp===0;return `<svg class="hh-enemy ${dead?'dead':result?'retreat':''} ${damage?'hit':''}" viewBox="0 0 360 200" role="img" aria-label="THE MISINFORMATION"><g class="hh-target" fill="none" stroke="#ff5368"><circle cx="180" cy="100" r="92" stroke-dasharray="12 8" opacity=".4"/><circle cx="180" cy="100" r="72" stroke-dasharray="3 8" opacity=".5"/></g>${dead?Array.from({length:24},(_,i)=>`<path class="hh-shard" style="--dx:${Math.cos(i*2.4)*90}px;--dy:${Math.sin(i*2.4)*70}px" d="M${180+Math.cos(i*2.4)*30} ${100+Math.sin(i*2.4)*30} l8 -5 l-3 13Z" fill="#f45b73"/>`).join(''):`<g class="hh-enemy-body"><path d="M108 86 L72 28 L131 52 L153 20 L180 38 L207 20 L229 52 L288 28 L252 86 L263 130 L220 171 L180 188 L140 171 L97 130Z" fill="#382232" stroke="#b54b61" stroke-width="2"/><path d="M108 86 L150 66 L180 84 L210 66 L252 86 L227 126 L180 145 L133 126Z" fill="#100e19" stroke="#754052"/><path class="hh-eyes" d="M122 92 L166 104 L145 118 L128 108Z M238 92 L194 104 L215 118 L232 108Z" fill="#ff3b53" stroke="#ffa0ab" stroke-width="2"/><path d="M150 145 L180 156 L210 145 L198 174 L180 183 L162 174Z" fill="#502035" stroke="#9b3c50"/><g fill="none" stroke="#ff9aab" stroke-width="2">${hp<=750?'<path d="M153 20 L166 49 L151 70 L173 91"/>':''}${hp<=500?'<path d="M252 86 L225 99 L235 130 L210 145 L218 170"/>':''}${hp<=250?'<path d="M97 130 L135 140 L150 124 L180 145 L165 174"/>':''}</g></g><g class="hh-lock" fill="none" stroke="#ff5368" stroke-width="2"><path d="M90 40 H65 V65 M270 40 H295 V65 M65 135 V160 H90 M295 135 V160 H270"/><circle cx="180" cy="100" r="46" stroke-dasharray="12 8"/><path d="M180 43 V70 M180 130 V157 M123 100 H150 M210 100 H237"/></g>`}${damage?`<g class="hh-strike"><path d="M15 185L180 100M345 185L180 100" stroke="#8cecff" stroke-width="5"/><text x="180" y="24" text-anchor="middle" fill="#ffdf8a" font-size="22" font-weight="bold">−${damage} HP</text></g>`:''}</svg>`;}
function bossPanel(i,reveal){const prev=boss(i-1),b=reveal?boss(i):prev,damage=reveal?Math.max(0,prev.hp-b.hp):0;return `<div class="hh-liveboss" data-boss-key="${i}:${reveal}:${b.hp}:${damage}"><small>HOSTILE ENTITY / ${b.hp?'TARGET LOCKED':'BOSS DEFEATED'}</small>${bossArt(b.hp,damage)}<h3>THE MISINFORMATION</h3><div class="hh-boss-label"><span>BOSS HP</span><b>${b.hp} / 1,000</b></div><div class="hh-boss-meter"><i style="width:${b.hp/10}%"></i></div><small>${b.hp===0?'BOSS DEFEATED':b.hp<=250?'CRITICAL DAMAGE':'TARGET LOCKED'}${damage?' · DAMAGE −'+damage:''}</small></div>`;}
function refreshBoss(el,i,reveal){const old=el.querySelector('.hh-liveboss');if(!old)return;const prev=boss(i-1),b=reveal?boss(i):prev,damage=reveal?Math.max(0,prev.hp-b.hp):0;if(old.dataset.bossKey!==`${i}:${reveal}:${b.hp}:${damage}`)old.outerHTML=bossPanel(i,reveal);}
function extraScreen(m){show('s-extra');const el=$('#s-extra');if(m.state==='encounter'){document.body.classList.add('hh-fullscreen');el.innerHTML=`<div class="hh-cinematic hh-phase battle hh-encounter"><div class="hh-phase-inner"><span class="hh-warning">⚠ HOSTILE ENTITY DETECTED</span>${bossPanel(10,false)}<p>ร่วมกันตอบคำถามให้ถูกต้องเพื่อโจมตีบอส</p>${isHost()?'<button class="btn hh-fight" data-a="launch">เริ่มการต่อสู้</button>':'<p>รอ Host เริ่มการต่อสู้</p>'}</div></div>`;return;}if(m.state==='intro'){document.body.classList.add('hh-fullscreen');const phase=m.qi===0?['01','HERO TRAINING','QUESTIONS 01–05','training']:m.qi===5?['02','FIELD MISSION','QUESTIONS 06–10','field']:m.qi===10?['03','FINAL BATTLE','LOCK IN · 5 QUESTIONS REMAINING','battle']:['03','FINAL QUESTION','QUESTION 15','battle'];el.innerHTML=`<div class="hh-cinematic hh-phase ${phase[3]}"><div class="hh-phase-inner"><span class="hh-phase-kicker">HEMO HERO / PHASE ${phase[0]}</span><svg class="hh-phase-shield" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-dasharray="3 7" opacity=".5"/><path d="M60 12 98 28 94 70Q88 94 60 108Q32 94 26 70L22 28Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2"/><path d="M60 36V76M40 56H80" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg><h1>${phase[1]}</h1><p class="hh-phase-sub">${phase[2]}</p>${isHost()?'<button class="btn" data-a="launch">เริ่มคำถาม</button>':'<p class="hh-phase-wait">รอ Host เริ่มคำถาม</p>'}</div></div>`;return;}if(m.state==='ending'){ending(el);return;}el.innerHTML=panel('KNOWLEDGE GLOW UP','คุณมั่นใจในความรู้เกี่ยวกับโรคฮีโมฟีเลียมากแค่ไหน?'+(canPlay()?`<div>${[1,2,3,4,5].map(n=>`<button data-poll="${n}">${n}</button>`).join('')}</div>`:'')+'<p id="hh-poll"></p>')+(isHost()?`<button class="btn" data-a="${m.state==='pre'?'intro':'finish'}">ดำเนินการต่อ</button>`:'');refreshPoll();}
function refreshPoll(){const el=$('#hh-poll');if(!el||!['pre','post'].includes(meta?.state))return;const data=extra[meta.state]||{},v=Object.values(data),selected=data[uid],saved=canPlay()&&selected!==undefined,pending=pollPending?.room===room&&pollPending?.key===meta.state;for(const b of document.querySelectorAll('#s-extra [data-poll]')){const active=saved&&Number(b.dataset.poll)===selected;b.classList.toggle('hh-poll-selected',active);b.classList.toggle('hh-poll-muted',saved&&!active);b.setAttribute('aria-pressed',String(active));b.disabled=saved||pending;}el.classList.toggle('hh-poll-saved',saved);el.setAttribute('aria-live','polite');el.textContent=saved?`✓ บันทึกคำตอบแล้ว · ระดับ ${selected}/5`:pending?'กำลังบันทึกคำตอบ…':`${v.length} คนตอบแล้ว`;if(isHost()&&meta.state==='post'){const ids=Object.keys(extra.pre||{}).filter(id=>extra.post?.[id]!==undefined);const avg=k=>ids.length?(ids.reduce((a,id)=>a+extra[k][id],0)/ids.length).toFixed(2):'—';el.textContent+=` · ผู้ตอบทั้งสองครั้ง ${ids.length} คน · ก่อน ${avg('pre')}/5 → หลัง ${avg('post')}/5 (ความมั่นใจที่ประเมินเอง)`;}}
A.intro=()=>act({state:'intro',qi:0});A.launch=()=>meta.state==='intro'&&meta.qi===10?act({state:'encounter'}):act({state:'question',qStart:ts()});A.post=()=>act({state:'post'});A.finish=()=>act({state:'ending'});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-poll],[data-rate]');if(!b||!canPlay())return;const isPoll=b.hasAttribute('data-poll'),key=isPoll?meta.state:'rate',value=+(b.dataset.poll??b.dataset.rate);if(extra[key]?.[uid]!==undefined)return;if(!isPoll){try{await putExtra(`${key}/${uid}`,value);finalExtras();}catch(err){fail(err);}return;}if(!['pre','post'].includes(key)||pollPending||!Number.isInteger(value)||value<1||value>5)return;const request={room,key,uid};pollPending=request;refreshPoll();try{await putExtra(`${key}/${uid}`,value);if(room===request.room&&uid===request.uid){(extra[key]??={})[uid]=value;}}catch(err){fail(err);}finally{if(pollPending===request)pollPending=null;if(room===request.room&&meta?.state===key)refreshPoll();}});
function finalExtras(){let el=$('#hh-final-extra');if(!el)return;const m=metrics(uid),t=titles(),b=boss(),n=Object.keys(players).length,correct=Object.keys(players).reduce((a,id)=>a+metrics(id).correct,0);const selected=assignedTitle(uid);const completed=meta.qi===14;el.innerHTML=panel(completed?(b.hp===0?'BOSS DEFEATED':'BOSS SURVIVED'):'BATTLE ENDED EARLY',`${bossArt(b.hp,0,true)}<p>${b.hp}/1000 HP · DAMAGE ${((1000-b.hp)/10).toFixed(1)}%</p>`)+panel('CLASS WRAPPED',`${n} HEROES · ${correct} CORRECT · ${n?(100*correct/(n*(meta.qi+1))).toFixed(1):0}% ACCURACY`)+ (canPlay()?panel(hero(m.correct),`${m.correct}/15 · BEST STREAK ${m.best}<p>${esc(achievements(m).join(' · '))}</p><div class="hh-award"><small>TITLE UNLOCKED</small><strong>${esc(selected)}</strong></div><button data-a="story">สร้าง IG Story PNG</button><canvas id="hh-story" width="1080" height="1920" hidden></canvas><a id="hh-download" hidden download="HEMO-HERO.png">บันทึก PNG</a>`)+panel('เกมนี้ทำถึงป่าววะ?',extra.rate?.[uid]!==undefined?'โหวตแล้ว':rates.map((x,i)=>`<button data-rate="${i}">${x}</button>`).join('')):'')+(isHost()?panel('RATE THE GAME',rates.map((x,i)=>`${x} · ${Object.values(extra.rate||{}).filter(v=>v===i).length}`).join('<br>'))+'<button class="btn" data-a="post">Knowledge Glow Up / ฉากจบ</button>':'');}
A.story=async()=>{const canvas=$('#hh-story'),link=$('#hh-download');if(!canvas)return;await document.fonts?.ready;const c=canvas.getContext('2d'),m=metrics(uid),r=rankingThrough(meta.qi),p=r.find(x=>x.id===uid);c.fillStyle='#081527';c.fillRect(0,0,1080,1920);c.strokeStyle='#d9b46a';c.lineWidth=6;c.strokeRect(55,55,970,1810);c.textAlign='center';const lines=[['HEMO HERO',100],['OFFICIAL MISSION REPORT',44],[hero(m.correct),60],[`#${r.indexOf(p)+1}`,180],[p?.name||myName,80],[`${p?.score||0} POINTS`,80],[`${m.correct}/15 CORRECT`,64],[`${(m.correct/15*100).toFixed(1)}% ACCURACY`,54],[`${m.best} BEST STREAK`,54],[assignedTitle(uid),50],['MISSION COMPLETE',64],['ม.6/5',48],['โรงเรียนดอนเมืองทหารอากาศบำรุง',40]];lines.forEach(([text,size],i)=>{c.font=`bold ${size}px Kanit, sans-serif`;c.fillStyle=i===3||i===0?'#eac77e':'#e6f1ff';c.fillText(text,540,180+i*125,940);});canvas.hidden=false;link.href=canvas.toDataURL('image/png');link.hidden=false;};
function ending(el){endTimers.forEach(clearTimeout);el.innerHTML='<div class="hh-end"><div id="hh-end-content"><svg viewBox="0 0 100 100" width="140"><path d="M50 5L90 20V55Q90 80 50 97Q10 80 10 55V20Z" fill="#163d35" stroke="#57df9b"/><path d="M28 50L44 65 73 32" fill="none" stroke="#57df9b" stroke-width="8"/></svg><h1>MISSION COMPLETE</h1><h2>HEMO HERO</h2></div></div>';const content=$('#hh-end-content');endTimers=[setTimeout(()=>content.classList.add('fade'),3500),setTimeout(()=>{content.innerHTML='<h1>HEMO HERO</h1><h3>DEVELOPED BY</h3><p>นางสาว ธัญญลักษณ์ คำสวน — เลขที่ 14</p><p>นาย กรรชัย สามกรจงศิริ — เลขที่ 16</p><p>นาย ธีรภัทร พิบูลย์ — เลขที่ 27</p><p>นาย กฤชณัท ป่าทองเย็น — เลขที่ 29</p><p>ผลงานนักเรียน ม.6/5</p><p>โรงเรียนดอนเมืองทหารอากาศบำรุง</p>';content.classList.remove('fade');},5600),setTimeout(()=>content.classList.add('fade'),10500),setTimeout(()=>{el.innerHTML='<div class="hh-black"></div>';},12000)];}

// ---------- เริ่มทำงาน ----------
const pr = new URLSearchParams(location.search).get('room');
if (pr) { $('#jc').value = pr.replace(/\D/g, '').slice(0, 6); show('s-join'); }
load(1);
ready = init().then(() => {
  load(0); $('#demo').hidden=false;
  const sv = JSON.parse(localStorage.getItem('hh') || 'null');
  if (sv && !demo) { const b = $('#rj'); b.hidden = false; b.textContent = `กลับเข้าห้อง ${sv.room}`; }
}).catch(e => { fail(e); });
})();
