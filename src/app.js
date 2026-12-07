// ───── 채점 ─────
const shown = a => Array.isArray(a) ? a.join('\n') : String(a);
function normCode(s) {
  return String(s).replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[–—−]/g, '-').replace(/₩/g, '\\')
    .split(/\n/).map(l => l.replace(/\s+/g, '').replace(/;+$/, '')).filter(Boolean).join('\n');
}
function wordForms(s) {
  const t = String(s).replace(/[“”"'‘’()`.;:]/g, ' ').toLowerCase();
  const toks = t.split(/[\s,·/]+/).filter(Boolean);
  return { set: toks.slice().sort().join('|'), joined: toks.join('') };
}
function gradeTyped(input, it) {
  const answers = [it.a, ...it.alt];
  if (it.k === 'word') {
    const m = wordForms(input); if (!m.joined) return false;
    return answers.some(a => { const w = wordForms(shown(a)); return w.set === m.set || w.joined === m.joined; });
  }
  const mine = normCode(input); if (!mine) return false;
  return answers.some(a => {
    const n = normCode(shown(a));
    if (n === mine) return true;
    // 여러 줄 답을 한 줄에 몰아 쓴 경우
    return n.replace(/\n/g, '') === mine.replace(/\n/g, '');
  });
}

// ───── 저장 ─────
const KEY = 'c-final-9-14-v1';
let ST = load();
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.s) return Object.assign({ wrong: [], star: [], pref: {} }, s); } catch (e) {} return { s: {}, wrong: [], star: [], pref: {} }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
function record(it, ok) {
  const r = ST.s[it.id] || (ST.s[it.id] = { n: 0, ok: 0, st: 0 });
  r.n++; if (ok) { r.ok++; r.st++; } else r.st = 0;
  const w = ST.wrong.indexOf(it.id);
  if (!ok && w < 0) ST.wrong.push(it.id);
  if (ok && w >= 0 && r.st >= 2) ST.wrong.splice(w, 1);
  save();
}

// ───── 문제 목록 ─────
const CH = [['11', '11장 문자열'], ['13', '13장 구조체'], ['14', '14장 파일'], ['15', '15장 전처리기'], ['w13', '13주차 실습'], ['w14', '14주차 실습'], ['cpp', 'C++ 클래스']];
const CH_NAME = Object.fromEntries(CH);
const seen = {};
Q.forEach(it => { seen[it.c] = (seen[it.c] || 0) + 1; it.id = it.c + '-' + seen[it.c] + '-' + it.q.slice(0, 12); });
const BY = Object.fromEntries(Q.map(it => [it.id, it]));
const find = id => BY[id];

const pref = Object.assign({ ch: 'all', kind: 'all', mode: 'type', set: 'all', shuffle: true, view: 'note', note: '11' }, ST.pref);
function pool() {
  let p;
  if (pref.set === 'wrong') p = ST.wrong.map(find).filter(Boolean);
  else if (pref.set === 'star') p = ST.star.map(find).filter(Boolean);
  else p = Q.slice();
  if (pref.ch !== 'all') p = p.filter(it => it.c === pref.ch);
  if (pref.kind === 'code') p = p.filter(it => it.k === 'code' || it.k === 'word');
  else if (pref.kind !== 'all') p = p.filter(it => it.k === pref.kind);
  return p;
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

let S = null;
function newRound() {
  let list = pool().map(it => it.id);
  if (pref.set === 'exam') list = shuffle(list).slice(0, 25);
  return pref.shuffle || pref.set === 'exam' ? shuffle(list) : list;
}
function start() {
  ST.pref = pref; save();
  const list = newRound();
  S = { list, i: 0, round: 1, right: 0, cur: null, phase: 'ask', typed: '', choice: null, ok: null };
  if (list.length) loadCur();
  render();
}
function modeFor(it) {
  if (pref.mode === 'choice') return 'choice';
  if (pref.mode === 'card') return it.k === 'mc' ? 'choice' : 'card';
  if (it.k === 'mc') return 'choice';
  if (it.k === 'say') return 'card';
  return 'type';
}
function loadCur() {
  S.cur = find(S.list[S.i]);
  S.phase = 'ask'; S.typed = ''; S.ok = null; S.choice = null;
  S.opts = modeFor(S.cur) === 'choice' ? choicesFor(S.cur) : null;
}
function next() {
  S.i++;
  if (S.i >= S.list.length) {
    if (pref.set === 'exam') { S.cur = null; S.finished = true; render(); return; }
    const l = newRound(); if (!l.length) { S.cur = null; render(); return; }
    S.list = l; S.i = 0; S.round++;
  }
  loadCur(); render();
}
function choicesFor(it) {
  let wrong = [];
  if (it.opts) wrong = it.opts.slice(0, 3);
  else {
    const right = shown(it.a);
    const kinds = it.k === 'say' ? ['say'] : ['code', 'word'];
    const same = Q.filter(x => x !== it && kinds.includes(x.k) && x.c === it.c && x.g === it.g && shown(x.a) !== right);
    const near = Q.filter(x => x !== it && kinds.includes(x.k) && x.c === it.c && x.g !== it.g && shown(x.a) !== right);
    const far = Q.filter(x => x !== it && kinds.includes(x.k) && x.c !== it.c && shown(x.a) !== right);
    const seenA = new Set([right]);
    for (const x of shuffle(same).concat(shuffle(near), shuffle(far))) { const s = shown(x.a); if (!seenA.has(s)) { seenA.add(s); wrong.push(s); } if (wrong.length >= 3) break; }
  }
  return shuffle([{ t: shown(it.a), ok: true }, ...wrong.map(t => ({ t, ok: false }))]);
}

// ───── 화면 ─────
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function seg(key, items, cls = '') {
  return `<div class="seg ${cls}">` + items.map(([v, label, sub]) => `<button type="button" data-k="${key}" data-v="${v}" class="${pref[key] === v ? 'on' : ''}">${label}${sub !== undefined ? `<small>${sub}</small>` : ''}</button>`).join('') + '</div>';
}
function renderTabs() {
  $('#tabs').innerHTML = seg('view', [['note', '정리 (강의)'], ['quiz', '문제 풀기']], 'tabs');
  $('#tabs').querySelectorAll('button').forEach(b => b.onclick = () => { pref.view = b.dataset.v; ST.pref = pref; save(); route(); window.scrollTo(0, 0); });
}
function renderSide() {
  const cnt = ch => Q.filter(x => ch === 'all' || x.c === ch).length;
  $('#side').innerHTML =
    `<div class="label">범위</div>` + seg('ch', [['all', '전체', cnt('all')], ...CH.map(([v, n]) => [v, n.replace(/ .*/, ''), cnt(v)])], 'grid4') +
    `<div class="label">문제</div>` + seg('set', [['all', '전부'], ['exam', '실전 25'], ['wrong', '오답', ST.wrong.length], ['star', '찜', ST.star.length]]) +
    `<div class="label">종류</div>` + seg('kind', [['all', '전부'], ['code', '빈칸 · 결과'], ['mc', '4지선다'], ['say', '설명']]) +
    `<div class="label">푸는 방식</div>` + seg('mode', [['type', '직접 쓰기'], ['card', '카드'], ['choice', '전부 보기']]) +
    `<label class="chk"><input type="checkbox" id="shuf" ${pref.shuffle ? 'checked' : ''}> 순서 섞기</label>` +
    `<div class="stats"><div><b>${Object.values(ST.s).reduce((a, r) => a + r.n, 0)}</b><span>누적 풀이</span></div><div><b>${acc()}</b><span>정답률</span></div><div><b>${ST.wrong.length}</b><span>복습할 오답</span></div></div>` +
    `<button type="button" class="link" id="reset">기록 초기화</button>`;
  $('#side').querySelectorAll('.seg button').forEach(b => b.onclick = () => { pref[b.dataset.k] = b.dataset.v; start(); });
  $('#shuf').onchange = e => { pref.shuffle = e.target.checked; start(); };
  $('#reset').onclick = () => { if (confirm('누적 기록 · 오답 · 찜을 모두 지울까?')) { ST = { s: {}, wrong: [], star: [], pref }; save(); start(); } };
}
function acc() { let n = 0, ok = 0; for (const r of Object.values(ST.s)) { n += r.n; ok += r.ok; } return n ? Math.round(ok / n * 100) + '%' : '—'; }

function renderNotes() {
  const n = NOTES.find(x => x.c === pref.note) || NOTES[0];
  $('#noteNav').innerHTML = NOTES.map(x => `<button type="button" data-c="${x.c}" class="${x.c === n.c ? 'on' : ''}">${esc(CH_NAME[x.c])}<small>${Q.filter(q => q.c === x.c).length}문제</small></button>`).join('');
  $('#noteNav').querySelectorAll('button').forEach(b => b.onclick = () => { pref.note = b.dataset.c; ST.pref = pref; save(); renderNotes(); $('#note').scrollIntoView({ block: 'start' }); });
  const i = NOTES.indexOf(n);
  $('#note').innerHTML = `<h2>${esc(n.title)}</h2>${n.body}<div class="noteFoot">` +
    `<button type="button" class="primary" id="goQuiz">이 단원 문제 풀기 →</button>` +
    (i < NOTES.length - 1 ? `<button type="button" class="ghost" id="nextNote">다음 단원: ${esc(CH_NAME[NOTES[i + 1].c])}</button>` : '') + `</div>`;
  $('#goQuiz').onclick = () => { pref.view = 'quiz'; pref.ch = n.c; pref.set = 'all'; route(); window.scrollTo(0, 0); };
  const nn = $('#nextNote'); if (nn) nn.onclick = () => { pref.note = NOTES[i + 1].c; ST.pref = pref; save(); renderNotes(); window.scrollTo(0, 0); };
}

function render() {
  renderSide();
  const box = $('#quiz');
  if (!S || !S.cur) {
    if (S && S.finished) {
      box.innerHTML = `<div class="empty"><h2>실전 25문제 끝 — ${S.right} / ${S.list.length}</h2><p>틀린 건 오답에 쌓였어.</p><div class="row" style="justify-content:center"><button class="primary" id="again" type="button">다시 25문제</button></div></div>`;
      $('#again').onclick = start; return;
    }
    box.innerHTML = `<div class="empty"><h2>${pref.set === 'wrong' ? '복습할 오답이 없어' : pref.set === 'star' ? '찜한 문제가 없어' : '문제가 없어'}</h2><p>범위나 문제 설정을 바꿔 봐.</p></div>`;
    return;
  }
  const it = S.cur; const mode = modeFor(it);
  const starred = ST.star.includes(it.id);
  const total = S.list.length;
  const kindPill = { code: '<span class="pill gen">빈칸 · 결과</span>', word: '<span class="pill gen">낱말</span>', say: '<span class="pill say">설명</span>', mc: '<span class="pill soft">4지선다</span>' }[it.k];
  let h = `<div class="meta"><span class="pill">${esc(CH_NAME[it.c])}</span><span class="pill soft">${esc(it.g)}</span>${kindPill}${it.src ? `<span class="pill src">실습 ${esc(it.src)}</span>` : ''}<span class="grow"></span><span class="count">${S.round > 1 ? S.round + '바퀴 · ' : ''}${S.i + 1} / ${total}</span></div>`;
  h += `<div class="bar"><i style="width:${(S.i / total * 100).toFixed(1)}%"></i></div>`;
  const lines = it.q.split('\n'); const head = lines[0]; const code = lines.slice(1).join('\n');
  h += `<h2 class="q">${esc(head)}</h2>`;
  if (code.trim()) h += `<pre class="ctx">${esc(code)}</pre>`;
  if (it.ctx) h += `<pre class="ctx">${esc(it.ctx)}</pre>`;

  if (mode === 'type') {
    const multi = Array.isArray(it.a) || shown(it.a).includes('\n');
    if (S.phase === 'ask') {
      h += multi ? `<textarea id="inp" rows="${Math.min(7, shown(it.a).split('\n').length + 1)}" placeholder="줄마다 하나씩 · Ctrl+Enter 채점" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>`
        : `<input id="inp" type="text" placeholder="여기에 쓰고 Enter (띄어쓰기 · 끝 ; 는 안 봄)" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off">`;
      h += `<div class="row"><button class="ghost" id="giveup" type="button">모르겠어</button><button class="primary" id="submit" type="button">채점</button></div>`;
    } else {
      h += `<pre class="mine ${S.ok ? 'ok' : 'no'}">${esc(S.typed || '(안 씀)')}</pre>`;
      h += fb(it, S.ok);
      if (!S.ok && S.typed) h += `<button class="tiny" id="override" type="button">맞게 쓴 거야 (정답으로 바꾸기)</button>`;
    }
  } else if (mode === 'card') {
    if (S.phase === 'ask') h += `<div class="row"><span class="grow hint">머릿속으로 답하고 넘겨 봐</span><button class="primary" id="reveal" type="button">답 보기</button></div>`;
    else if (S.ok === null) h += `<pre class="answer">${esc(shown(it.a))}</pre>${it.ex ? `<p class="ex">${esc(it.ex)}</p>` : ''}<div class="row"><button class="bad" id="markNo" type="button">✗ 몰랐어</button><button class="good" id="markOk" type="button">✓ 알았어</button></div>`;
    else h += fb(it, S.ok);
  } else {
    h += `<div class="opts ${it.k === 'say' || it.k === 'mc' ? 'say' : ''}">` + S.opts.map((o, i) => {
      let cls = '';
      if (S.phase === 'done') { if (o.ok) cls = 'right'; else if (S.choice === i) cls = 'wrongpick'; }
      return `<button type="button" class="opt ${cls}" data-i="${i}" ${S.phase === 'done' ? 'disabled' : ''}><span class="n">${i + 1}</span><span class="t">${esc(o.t)}</span></button>`;
    }).join('') + `</div>`;
    if (S.phase === 'done') h += fb(it, S.ok, true);
  }

  h += `<div class="foot"><button class="star ${starred ? 'on' : ''}" id="star" type="button">${starred ? '★ 찜함' : '☆ 찜'}</button><span class="grow"></span>${S.phase === 'done' ? '<button class="primary" id="next" type="button">다음 →</button>' : '<button class="ghost" id="skip" type="button">건너뛰기</button>'}</div>`;
  box.innerHTML = h;

  const inp = $('#inp');
  if (inp) {
    if (matchMedia('(pointer:fine)').matches) inp.focus();
    if (inp.tagName === 'TEXTAREA') inp.onkeydown = e => { if (e.key === 'Enter' && e.ctrlKey) { e.preventDefault(); submit(); } };
    else inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
  }
  const on = (id, f) => { const el = $('#' + id); if (el) el.onclick = f; };
  on('submit', submit);
  on('giveup', () => { S.typed = ''; finish(false); });
  on('override', () => { const r = ST.s[it.id]; if (r) { r.ok++; r.st = Math.max(1, r.st + 1); } const w = ST.wrong.indexOf(it.id); if (w >= 0) ST.wrong.splice(w, 1); S.right++; save(); S.ok = true; render(); });
  on('reveal', () => { S.phase = 'show'; render(); });
  on('markOk', () => finish(true));
  on('markNo', () => finish(false));
  on('next', next);
  on('skip', next);
  on('star', () => { const k = ST.star.indexOf(it.id); if (k >= 0) ST.star.splice(k, 1); else ST.star.push(it.id); save(); render(); });
  box.querySelectorAll('.opt').forEach(b => b.onclick = () => { S.choice = +b.dataset.i; finish(S.opts[S.choice].ok); });
  const nb = $('#next'); if (nb && !inp && matchMedia('(pointer:fine)').matches) nb.focus();
}
function fb(it, ok, isChoice) {
  return `<div class="fb ${ok ? 'ok' : 'no'}"><strong>${ok ? '정답' : '틀림'}</strong>${!isChoice || !ok ? `<pre class="ans">${esc(shown(it.a))}</pre>` : ''}${it.alt.length ? `<p class="alt">이것도 정답: ${esc(it.alt.map(shown).join('  /  '))}</p>` : ''}${it.ex ? `<p>${esc(it.ex)}</p>` : ''}</div>`;
}
function submit() { const v = $('#inp').value; S.typed = v; finish(gradeTyped(v, S.cur)); }
function finish(ok) { S.ok = ok; S.phase = 'done'; if (ok) S.right++; record(S.cur, ok); render(); }

document.addEventListener('keydown', e => {
  if (pref.view !== 'quiz' || !S || !S.cur) return;
  const tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'textarea') return;
  if (S.phase === 'done' && (e.key === 'Enter' || e.key === 'ArrowRight')) { e.preventDefault(); next(); return; }
  if (S.phase === 'ask' && $('#reveal') && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); S.phase = 'show'; render(); return; }
  if (S.phase === 'show' && S.ok === null) { if (e.key === 'o' || e.key === '1') finish(true); if (e.key === 'x' || e.key === '2') finish(false); return; }
  if (S.phase === 'ask' && S.opts && /^[1-4]$/.test(e.key)) { const i = +e.key - 1; if (S.opts[i]) { S.choice = i; finish(S.opts[i].ok); } }
});

function route() {
  renderTabs();
  const q = pref.view === 'quiz';
  $('#quizView').hidden = !q; $('#noteView').hidden = q;
  if (q) start(); else renderNotes();
}
$('#total').textContent = Q.length;
route();
