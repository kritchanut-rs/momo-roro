(() => {
'use strict';
/* ===== ตั้งค่า: แก้ชื่อไฟล์ให้ตรงกับไฟล์เสียงของคุณ ===== */
const FILES = {
  menu: 'sound/menu.mp3',           // เพลง Main Menu + Lobby (วนลูป)
  click: 'sound/click.mp3',         // กดปุ่ม / กดตอบคำถาม
  start: 'sound/start.mp3',         // เริ่มเกม
  join: 'sound/join.mp3',           // มีคนเข้าห้อง (Host ได้ยินทุกครั้งที่มีผู้เล่นใหม่ / ผู้เล่นได้ยินตอนตัวเองเข้าห้อง)
  correct: 'sound/correct.mp3',     // ตอบถูก
  wrong: 'sound/wrong.mp3',         // ตอบผิด
  countdown: 'sound/countdown.mp3', // 5 วินาทีสุดท้าย
  rank3: 'sound/rank3.mp3',         // ประกาศอันดับ 3
  rank2: 'sound/rank2.mp3',         // ประกาศอันดับ 2
  rank1: 'sound/rank1.mp3'          // ประกาศอันดับ 1
};
// 'once' = เล่นไฟล์เดียวตอนเหลือ 5 วินาที | 'tick' = เล่นทุกวินาทีตอนเหลือ 5,4,3,2,1
const COUNTDOWN_MODE = 'once';
const JOIN_ALL = false; // true = ผู้เล่นทุกเครื่องได้ยินเสียงเมื่อมีคนอื่นเข้าห้องด้วย (ห้องใหญ่อาจดังรัว)
const MUSIC_VOL = 0.2, SFX_VOL = 0.9;

const $ = s => document.querySelector(s);
const A = {};
Object.entries(FILES).forEach(([k, f]) => {
  const a = new Audio(); a.preload = 'auto'; a.src = f; a.volume = k === 'menu' ? MUSIC_VOL : SFX_VOL; A[k] = a;
});
A.menu.loop = true;

let prevN = -1;
const isHostView = () => { const b = $('#startbtn'); return !!b && !b.hidden; };
let muted = localStorage.getItem('hhMute') === '1', unlocked = false, cur = null, prev = null;
const safe = p => p && p.catch && p.catch(() => {});
const play = k => { if (muted || !A[k]) return; try { A[k].currentTime = 0; safe(A[k].play()); } catch (e) {} };
const stop = k => { try { A[k].pause(); A[k].currentTime = 0; } catch (e) {} };

/* ---- เพลง Menu / Lobby ---- */
const MENU_SCREENS = ['s-menu', 's-create', 's-join', 's-lobby'];
function syncMusic() {
  if (muted || !unlocked || !MENU_SCREENS.includes(cur)) { A.menu.pause(); return; }
  if (A.menu.paused) safe(A.menu.play());
}

/* ---- เบราว์เซอร์ห้ามเล่นเสียงเองจนกว่าผู้ใช้จะแตะหน้าจอ ---- */
function unlock() {
  if (unlocked) return;
  unlocked = true;
  Object.keys(A).forEach(k => {
    if (k === 'menu' || k === 'click') return;
    const a = A[k]; a.muted = true;
    const p = a.play();
    if (p && p.then) p.then(() => { a.pause(); a.currentTime = 0; a.muted = false; }).catch(() => { a.muted = false; });
    else a.muted = false;
  });
  syncMusic();
}
['pointerdown', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, unlock, { passive: true }));

/* ---- เปลี่ยนหน้าจอ: เริ่มเกม / หยุดเพลง ---- */
function onScreen() {
  const on = $('.screen.on'), id = on && on.id;
  if (!id || id === cur) return;
  prev = cur; cur = id;
  stop('countdown');
  if (id === 's-lobby') { prevN = -1; if (!isHostView()) play('join'); }
  const inGame = id === 's-q' || id === 's-em';
  if (inGame) {
    stop('menu');
    if (prev === 's-lobby' || prev === 's-menu') play('start');
  }
  syncMusic();
}
const so = new MutationObserver(onScreen);
document.querySelectorAll('.screen').forEach(s => so.observe(s, { attributes: true, attributeFilter: ['class'] }));
onScreen();

/* ---- มีผู้เล่นใหม่เข้า Lobby ---- */
const pl = $('#pl');
if (pl) new MutationObserver(() => {
  if (cur !== 's-lobby') return;
  const n = pl.children.length;
  if (prevN >= 0 && n > prevN && (isHostView() || JOIN_ALL)) play('join');
  prevN = n;
}).observe(pl, { childList: true, subtree: true });

/* ---- เสียงคลิก ---- */
document.addEventListener('click', e => {
  const b = e.target.closest('button:not(:disabled), [data-a]');
  if (b && b.id !== 'snd') play('click');
}, true);

/* ---- ถูก/ผิด + นับถอยหลัง ---- */
let revealed = false, cdDone = false, lastLeft = 99, suspenseNode = null;
const qo = new MutationObserver(() => {
  const sec = $('#s-q.on') || $('#s-em.on'); if (!sec) return;
  const suspense = sec.querySelector('.hh-suspense');
  if (suspense) {
    if (!suspenseNode) {
      suspenseNode = suspense; stop('countdown');
      if (!muted) { try { A.countdown.currentTime = 2 + Math.max(0, 3 - (parseInt(suspense.querySelector('#hh-count')?.textContent, 10) || 3)); safe(A.countdown.play()); } catch (e) {} }
    }
    return;
  }
  if (suspenseNode) { suspenseNode = null; stop('countdown'); }
  const ex = sec.querySelector('.expl');
  if (ex) {
    stop('countdown');
    if (!revealed) {
      revealed = true;
      if (ex.classList.contains('good')) play('correct');
      else if (ex.classList.contains('miss')) play('wrong');
    }
    return;
  }
  revealed = false;
  const t = sec.querySelector('#tm'), left = t ? parseInt(t.textContent, 10) : NaN;
  if (isNaN(left)) return;
  if (left > 5) { cdDone = false; lastLeft = 99; }
  else if (left > 0 && left !== lastLeft) {
    lastLeft = left;
    if (COUNTDOWN_MODE === 'tick') play('countdown');
    else if (!cdDone) { cdDone = true; play('countdown'); }
  }
});
['#s-q', '#s-em'].forEach(s => { const el = $(s); if (el) qo.observe(el, { childList: true, subtree: true, characterData: true }); });

/* ---- ประกาศอันดับ 3 -> 2 -> 1 ---- */
const pod = $('#pod');
if (pod) new MutationObserver(ms => ms.forEach(m => {
  const el = m.target;
  if (el.dataset && el.dataset.k !== undefined && (m.oldValue || '').includes('hid') && !el.classList.contains('hid')) play('rank' + (+el.dataset.k + 1));
})).observe(pod, { attributes: true, attributeOldValue: true, attributeFilter: ['class'], subtree: true });

/* ---- ปุ่มเปิด/ปิดเสียง ---- */
const btn = document.createElement('button');
btn.id = 'snd'; btn.type = 'button'; btn.setAttribute('aria-label', 'เปิดหรือปิดเสียง');
Object.assign(btn.style, { position: 'fixed', right: '12px', bottom: '12px', zIndex: 30, width: '44px', height: '44px', padding: 0, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', background: 'rgba(10,18,34,.85)', color: '#fff', fontSize: '20px', lineHeight: 1, cursor: 'pointer' });
const icon = () => { btn.textContent = muted ? '🔇' : '🔊'; };
icon();
btn.addEventListener('click', () => {
  muted = !muted; localStorage.setItem('hhMute', muted ? '1' : '0'); icon();
  if (muted) Object.values(A).forEach(a => a.pause()); else { unlock(); syncMusic(); }
});
document.body.appendChild(btn);
})();
