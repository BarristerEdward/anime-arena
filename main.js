/* ============ ANIME ARENA: main.js ============ */

/* ---------- Toast: shown for features not built yet ---------- */
const toast = document.getElementById('toast');
let toastTimer;
function say(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
document.querySelectorAll('[data-soon]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    say(el.dataset.soon + ' will be available in a later build step.');
  });
});

/* ---------- Mobile menu ---------- */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') nav.classList.remove('open');
});

/* ---------- Countdown to midnight (visitor's local time) ---------- */
const clock = document.getElementById('clock');
function tick() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const s = Math.floor((midnight - now) / 1000);
  const pad = n => String(n).padStart(2, '0');
  clock.textContent =
    pad(Math.floor(s / 3600)) + ':' + pad(Math.floor((s % 3600) / 60)) + ':' + pad(s % 60);
}
tick();
setInterval(tick, 1000);

/* ---------- Vote preview (browser only, nothing is saved) ---------- */
const baseVotes = [670, 570];
let hasVoted = false;
const sides = document.querySelectorAll('.side');
sides.forEach(button => {
  button.addEventListener('click', () => {
    if (hasVoted) return;
    hasVoted = true;
    const picked = Number(button.dataset.i);
    const votes = [...baseVotes];
    votes[picked]++;
    const total = votes[0] + votes[1];
    sides.forEach(s => (s.disabled = true));
    button.classList.add('picked');
    [0, 1].forEach(i => {
      const pct = Math.round((votes[i] / total) * 100);
      document.getElementById('p' + i).textContent = pct + '%';
      document.getElementById('m' + i).style.width = pct + '%';
    });
    document.getElementById('total').textContent = total.toLocaleString() + ' votes';
    document.getElementById('hint').textContent = 'Preview only. This vote was not saved.';
  });
});

/* ---------- Leaderboard tabs (sample data) ---------- */
const boards = [
  [['Member 1', 340], ['Member 2', 285], ['Member 3', 210], ['Member 4', 180], ['Member 5', 150]],
  [['Member 6', 420], ['Member 7', 365], ['Member 8', 300], ['Member 9', 255], ['Member 10', 190]],
  [['Member 11', 240], ['Member 12', 215], ['Member 13', 190], ['Member 14', 160], ['Member 15', 120]]
];
const rows = document.getElementById('rows');
function drawBoard(index) {
  rows.innerHTML = boards[index]
    .map((r, i) => `<tr><td class="rank">${i + 1}</td><td>${r[0]}</td><td>${r[1]}</td></tr>`)
    .join('');
}
drawBoard(0);
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
    drawBoard(Number(tab.dataset.t));
  });
});
