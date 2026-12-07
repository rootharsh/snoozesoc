/* SnoozeSOC — a parody. Nothing here collects or sends anything. */
(() => {
const $ = id => document.getElementById(id);
const $$ = s => document.querySelectorAll(s);
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n).padStart(2, '0');
const store = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch(e){} } };

/* ── toast ── */
const toastEl = document.createElement('div'); toastEl.id = 'toast'; toastEl.setAttribute('role','status'); document.body.appendChild(toastEl);
const toast = t => { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('on'), 3600); };
window.toast = toast;

/* ── nav ── */
const nav = document.querySelector('header.nav');
if (nav) addEventListener('scroll', () => nav.classList.toggle('sc', scrollY > 8), { passive: true });
const burger = $('burger'), links = document.querySelector('.links');
if (burger) burger.onclick = () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
const here = location.pathname.split('/').pop() || 'index.html';
$$('.links a').forEach(a => { if (a.getAttribute('href') === '/' + here || (here === 'index.html' && a.getAttribute('href') === '/')) a.classList.add('on'); });

/* ── reveal ── */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
const watch = () => $$('.rv:not(.in)').forEach((e, i) => { e.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(e); });
watch();

/* ── generic joke buttons ── */
$$('[data-toast]').forEach(b => b.addEventListener('click', e => { if (b.tagName === 'A') e.preventDefault(); toast(b.dataset.toast); }));

/* ── cookie banner: Accept, Accept, and a Decline that runs away ── */
if (!store.get('ss-cookie')) {
  const ck = document.createElement('div'); ck.className = 'ck'; ck.setAttribute('role','dialog'); ck.setAttribute('aria-label','Cookie notice');
  ck.innerHTML = '<b>We value your privacy 🍪</b><p>We use cookies to remember that you accepted cookies. That is the only thing we have ever successfully protected.</p><div class="row"><button class="btn pri sm" data-ok>Accept</button><button class="btn sec sm" data-ok>Accept</button><button class="btn sec sm" id="dec">Decline</button></div>';
  document.body.appendChild(ck);
  const done = msg => { store.set('ss-cookie','1'); ck.remove(); toast(msg); };
  ck.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => done('Saved. The answer was always "Accept".'));
  const dec = $('dec'); let dodge = 0;
  const run = e => { if (e) e.preventDefault(); dodge++;
    dec.style.transform = `translate(${(Math.random()*170-85)|0}px,${-((Math.random()*70+20)|0)}px) rotate(${(Math.random()*24-12)|0}deg)`;
    if (dodge === 3) toast('Declining is a premium feature.');
    if (dodge === 6) { dec.textContent = 'Accept'; dec.style.transform = ''; dec.onpointerenter = null; dec.onclick = () => done('Nice try. Accepted.'); toast('Fine. It says Accept now.'); } };
  dec.onpointerenter = e => { if (e.pointerType === 'mouse') run(); };
  dec.onclick = e => { if (dodge < 6) run(e); };
}

/* ── sales chat with "Snoozy" ── */
const cb = document.createElement('button'); cb.className = 'chat-btn'; cb.setAttribute('aria-label','Chat with sales');
cb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span class="nb">1</span>';
const ch = document.createElement('div'); ch.className = 'chat'; ch.setAttribute('role','dialog'); ch.setAttribute('aria-label','Sales chat');
ch.innerHTML = '<div class="chat-h"><span class="av">😴</span><div><b>Snoozy from Sales</b><span>Typically replies in 3–5 business weeks</span></div><button aria-label="Close chat">✕</button></div><div class="chat-b" id="chatb"></div><div class="quick" id="chatq"><button>Are you awake?</button><button>We got hacked!</button><button>Pricing?</button><button>Talk to a human</button></div><form class="chat-f" id="chatf"><input id="chati" placeholder="Type a message…" autocomplete="off" maxlength="160" aria-label="Message"><button>Send</button></form>';
document.body.append(cb, ch);
const chb = $('chatb');
const say = (t, who) => { const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = t; chb.appendChild(d); chb.scrollTop = chb.scrollHeight; return d; };
const R = [
  [/awake|there|hello|hi\b|hey/i, ['Define "awake".', 'Yes. No. Can you ask again in 20 minutes?']],
  [/hack|breach|attack|ransom|virus|leak|help/i, ['Oh no! Have you tried turning your company off and on again?', 'I have escalated this to our analyst. He has escalated it to his pillow.', 'Breach confirmed. Thank you for letting us know before the attackers did. That never happens.']],
  [/price|cost|pricing|plan|money|₹|\$/i, ['All our plans are ₹0. You get exactly what you pay for.', 'Our Coma plan is "call us". Please do not call us.']],
  [/human|person|agent|real/i, ['Connecting you to a human… The human is asleep. Connecting you back to me.', 'I am the human. Kidding. Nobody here is fully conscious.']],
  [/demo|meeting|call/i, ['Demo booked for 3:00 AM. Bring a pillow.']],
  [/job|career|hiring|work/i, ['We are hiring! Check /careers. Experience with sleeping is a must.']],
];
const SNORE = ['zzz…', 'Sorry, I dozed off. What were we talking about?', 'Great question. I will think about it in my sleep.', 'Have you tried our free scan? It also does nothing, but faster.', 'Let me check with the team. *sound of snoring*'];
let si = 0;
const reply = text => {
  const t = say('', 'bot'); t.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
  const hit = R.find(([re]) => re.test(text)); const pool = hit ? hit[1] : SNORE;
  setTimeout(() => { t.textContent = pool[(si++) % pool.length]; chb.scrollTop = chb.scrollHeight; }, 900 + Math.random() * 1200);
};
let opened = false;
cb.onclick = () => { const o = ch.classList.toggle('on'); cb.querySelector('.nb')?.remove();
  if (o && !opened) { opened = true; say('Hi 👋 I am Snoozy, your dedicated sales rep. I am awake for the next 40 seconds. How can I help?', 'bot'); } if (o) $('chati').focus(); };
ch.querySelector('.chat-h button').onclick = () => ch.classList.remove('on');
$('chatq').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { say(e.target.textContent, 'me'); reply(e.target.textContent); } });
$('chatf').onsubmit = e => { e.preventDefault(); const v = $('chati').value.trim(); if (!v) return; $('chati').value = ''; say(v, 'me'); reply(v); };

/* ── fake scan modal (any [data-scan] button) ── */
const ov = document.createElement('div'); ov.className = 'ov';
ov.innerHTML = '<div class="md" role="dialog" aria-label="Scan"><h3 id="mt">Scanning your network…</h3><div class="pbar"><i id="pi"></i></div><div class="res m" id="rs"></div><button class="btn sec" id="mcl">Close</button></div>';
document.body.appendChild(ov);
const closeOv = () => ov.classList.remove('on');
ov.addEventListener('click', e => { if (e.target === ov) closeOv(); }); $('mcl').onclick = closeOv;
addEventListener('keydown', e => { if (e.key === 'Escape') { closeOv(); ch.classList.remove('on'); } });
const SCAN = ['Checking firewall… found a sticky note that says "pls no"', 'Checking passwords… "password123" ×14', 'Checking Wi-Fi… network named "FBI Surveillance Van 3"', 'Checking router… factory settings since 2017', 'Checking browser… 63 tabs open, 2 of them yours', 'Checking family WhatsApp group… 4,000 forwards, 0 facts'];
const scan = () => { ov.classList.add('on'); const r = $('rs'), p = $('pi'); r.innerHTML = ''; p.style.transition = 'none'; p.style.width = '0'; $('mt').textContent = 'Scanning your network…';
  requestAnimationFrame(() => requestAnimationFrame(() => { p.style.transition = 'width 5.4s linear'; p.style.width = '100%'; }));
  SCAN.forEach((t, i) => setTimeout(() => { const d = document.createElement('div'); d.textContent = '→ ' + t; r.appendChild(d); }, 600 + i * 800));
  setTimeout(() => { $('mt').textContent = 'Scan complete'; const d = document.createElement('div'); d.innerHTML = '<b>Result: you are fine.</b> We have no idea. Fix cost: ₹0.'; r.appendChild(d); }, 5900); };
$$('[data-scan]').forEach(b => b.addEventListener('click', scan));

/* ── HOME: dashboard ── */
if ($('ecg')) {
  const frame = $('frame');
  if (!rm && matchMedia('(hover:hover)').matches) {
    frame.parentElement.addEventListener('pointermove', e => { const r = frame.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; frame.style.transform = `rotateY(${x*4}deg) rotateX(${-y*3}deg)`; });
    frame.parentElement.addEventListener('pointerleave', () => frame.style.transform = '');
  }
  let atk = false, aI;
  const ec = $('ecg'), ex = ec.getContext('2d'); let pts = [], blip = 0;
  const ers = () => { ec.width = ec.clientWidth * devicePixelRatio; ec.height = ec.clientHeight * devicePixelRatio; pts = Array(Math.max(10, Math.floor(ec.clientWidth / 4))).fill(0); };
  ers(); addEventListener('resize', ers);
  setInterval(() => {
    let v = (Math.random() - .5) * (atk ? 1.9 : .05);
    if (blip > 0) { v = [.5,.9,.3,-.4,0][5 - blip]; blip--; }
    else if (Math.random() < .018) { blip = 5; $('cm').textContent = 'wait… was that a bird?'; setTimeout(() => $('cm').textContent = 'flat = good', 2600); }
    pts.push(v); pts.shift(); const w = ec.width, h = ec.height, d = devicePixelRatio; ex.clearRect(0, 0, w, h);
    ex.strokeStyle = '#E7E5F2'; ex.lineWidth = 1; ex.beginPath(); ex.moveTo(0, h/2); ex.lineTo(w, h/2); ex.stroke();
    const g = ex.createLinearGradient(0, 0, w, 0); if (atk) { g.addColorStop(0,'#EF4444'); g.addColorStop(1,'#F59E0B'); } else { g.addColorStop(0,'#5B4CF5'); g.addColorStop(.5,'#8B5CF6'); g.addColorStop(1,'#EC4899'); }
    ex.strokeStyle = g; ex.lineWidth = 2.2 * d; ex.beginPath(); pts.forEach((p, i) => { const x = i * 4 * d, y = h/2 - p * h * .42; i ? ex.lineTo(x, y) : ex.moveTo(x, y); }); ex.stroke();
  }, 60);
  const L = ['Port scan detected. It was us.', 'Alert #4,021 closed with Ctrl+W', 'Firewall rule added: "be nice"', 'Login from 127.0.0.1. Suspicious.', 'Analyst status: staring at ceiling', 'Patch scheduled for "someday"', 'Malware found: final_FINAL_v3.pdf', 'Phishing email blocked. Replied "lol"', 'Backup verified (we think)', 'Coffee refill requested', 'SIEM says "warning". We say "noted".', 'Attacker logged in. We said hi.', 'Antivirus subscription expired in 2019'];
  const A = ['ALERT: unknown device on network', 'ALERT: 4,096 failed logins', 'ALERT: data leaving the server', 'Notifying analyst… no answer', 'Calling analyst… voicemail', 'Escalating to: the office cat', 'Firewall: "I cannot even"', 'Attacker: "hello? anyone?"', 'Attacker left a tip. 5 stars.'];
  const lg = $('log'); let li = 0;
  const add = () => { const d = document.createElement('div'), src = atk ? A : L; d.innerHTML = '<em>' + new Date().toLocaleTimeString('en-GB') + '</em>  ' + src[li++ % src.length]; lg.appendChild(d); while (lg.children.length > 7) lg.firstChild.remove(); };
  for (let i = 0; i < 4; i++) add(); setInterval(add, 2300);
  let c = 62, wl = 12;
  setInterval(() => { c = Math.max(3, Math.min(95, c + (Math.random() < .72 ? -1 : 4))); $('cf').textContent = c + '%'; $('cb').style.width = c + '%';
    wl = Math.max(1, Math.min(19, wl + (Math.random() < .55 ? -1 : 1))); $('wl').textContent = wl + '%'; $('wb').style.width = wl + '%'; }, 1400);
  const t0 = Date.now();
  const clocks = () => { $('clk').textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' }) + ' IST';
    const s = Math.floor((Date.now() - t0) / 1000); if ($('irt')) $('irt').textContent = pad(s/3600|0) + ':' + pad((s/60|0)%60) + ':' + pad(s%60);
    if ($('camt')) { const k = (47*60 + 12 + s) % 3600; $('camt').textContent = '03:' + pad(k/60|0) + ':' + pad(k%60) + ' AM'; } };
  clocks(); setInterval(clocks, 1000);
  let sn = 0; const MSG = ['Analyst says: "five more minutes."', 'Analyst is typing… then stopped.', 'Analyst is awake! (eyes still closed)', 'Analyst left a note: "back after lunch."', 'Analyst muted the alarm. Again.', 'Analyst asked you to "put it in an email".'];
  const wake = () => { sn++; $('wk').textContent = 'Times snoozed today: ' + sn; const s = $('st'); s.textContent = 'Awake?!'; s.style.color = 'var(--warn)'; toast(MSG[(sn - 1) % MSG.length]); setTimeout(() => { s.textContent = 'Zzz…'; s.style.color = ''; }, 2200); };
  $('wake').onclick = wake;
  $('atk').onclick = () => { if (atk) return; atk = true; document.body.classList.add('attack'); $('dt').textContent = '⚠ Under attack · analyst notified (asleep)'; aI = setInterval(add, 260);
    setTimeout(() => toast('Alarm sent to analyst. Reply received: "zzz".'), 900);
    setTimeout(() => { atk = false; clearInterval(aI); document.body.classList.remove('attack'); $('dt').textContent = 'All systems normal (probably)'; toast('Attack over. Threats blocked: still 0. Analyst slept through it.'); }, 7000); };
  const BUB = ["I'm up! I'm up!", 'I was resting my eyes', 'Is it Monday?', 'Who touched the firewall'];
  let bi = 0; const cam = $('cam');
  if (cam) cam.onclick = () => { $('bubt').textContent = BUB[bi++ % BUB.length]; cam.classList.add('jolt'); $('bub').style.opacity = 1; wake(); setTimeout(() => { cam.classList.remove('jolt'); $('bub').style.opacity = 0; }, 2200); };
  const REM = ['REM cycle 4', 'REM cycle 4 (deep)', 'dreaming about logs', 'REM cycle 5', 'mumbling "…firewall…"']; let ri = 0;
  if ($('rem')) setInterval(() => $('rem').textContent = REM[++ri % REM.length], 5000);
}

/* ── HOME: ROI calculator ── */
if ($('roi-emp')) {
  const fmt = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const calc = () => { const e = +$('roi-emp').value, d = +$('roi-data').value, h = +$('roi-hope').value;
    $('roi-emp-v').textContent = e.toLocaleString('en-IN'); $('roi-data-v').textContent = fmt(d * 100000); $('roi-hope-v').textContent = h + '%';
    $('roi-loss').textContent = fmt(d * 100000);
    $('roi-time').textContent = (e * 3 + 214) + ' days';
    $('roi-pass').textContent = (e * 4).toLocaleString('en-IN');
    $('roi-msg').textContent = h > 80 ? 'Your optimism has been noted and will also be breached.' : h < 20 ? 'A realist. You are going to love it here.' : 'With SnoozeSOC, you can expect to lose all of it, but calmly.'; };
  ['roi-emp','roi-data','roi-hope'].forEach(id => $(id).addEventListener('input', calc)); calc();
}

/* ── HOME: pricing toggle + plan buttons ── */
if ($('bill')) {
  $('bill').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#bill button').forEach(x => x.classList.toggle('on', x === b));
    const yr = b.dataset.b === 'yr'; $$('.plan .note').forEach(n => n.textContent = yr ? 'Billed ₹0 yearly. You save ₹0.' : 'Billed ₹0 monthly. Cancel anytime, we won\'t notice.'); });
  const PL = { nap: 'Welcome to Nap. You are now exactly as safe as before.', siesta: 'Siesta activated. Our analyst rolled over in his sleep. That means yes.', coma: 'Calling sales… the number you have dialled is asleep.' };
  $$('[data-plan]').forEach(b => b.onclick = () => toast(PL[b.dataset.plan]));
}

/* ── STATUS page ── */
if ($('comps')) {
  const COMPS = [
    ['Threat detection', 'zz', 'Asleep', [.55,.25,.15,.05]],
    ['Analyst', 'zz', 'REM cycle 4', [.7,.15,.1,.05]],
    ['Firewall', 'bad', 'Taking a mental health day', [.2,.2,.5,.1]],
    ['Alerting & notifications', 'warn', 'Notifications muted', [.3,.4,.2,.1]],
    ['Coffee machine', 'ok', 'Operational', [.02,.03,.05,.9]],
    ['Customer data', 'bad', 'Located in several countries', [.1,.2,.6,.1]],
    ['This status page', 'ok', 'Operational (allegedly)', [0,.05,.05,.9]],
  ];
  const cls = ['zz','warn','bad','ok'];
  const box = $('comps');
  COMPS.forEach(([name, st, label, w]) => {
    const bars = Array.from({ length: 90 }, () => { let r = Math.random(), k = 0; while (r > w[k] && k < 3) { r -= w[k]; k++; } return '<i class="' + cls[k] + '" title="' + ['Asleep','Degraded vibes','Outage','Up (lucky)'][k] + '"></i>'; }).join('');
    const up = (w[3] * 100).toFixed(2);
    const d = document.createElement('div'); d.className = 'ci';
    d.innerHTML = '<div class="ci-top"><b>' + name + '</b><span class="pillst ' + st + '">' + label + '</span></div><div class="ub">' + bars + '</div><div class="ub-l"><span>90 days ago</span><span>' + up + '% uptime</span><span>Today</span></div>';
    box.appendChild(d);
  });
  const sub = $('sub'); if (sub) sub.onsubmit = e => { e.preventDefault(); sub.reset(); toast('Subscribed. We will email you when we wake up.'); };
}

/* ── CAREERS page ── */
$$('[data-apply]').forEach(b => b.onclick = () => {
  const A = ['Application received. We will get back to you never.', 'Thanks! Your CV has been placed under the analyst\'s pillow.', 'Applied! Our hiring manager is reviewing it in his dreams.', 'Received. Interview scheduled for 3:00 AM. Do not be late, we will be.'];
  toast(A[(Math.random() * A.length) | 0]);
});

/* ── BLOG ── */
if ($('posts')) {
  const P = window.POSTS || [];
  const list = $('posts'), reader = $('reader'), listWrap = $('listwrap');
  P.forEach((p, i) => {
    const b = document.createElement('button'); b.className = 'post rv' + (i === 0 ? ' feat' : ''); b.type = 'button';
    b.innerHTML = '<div class="cover" style="background:' + p.bg + '"><span>' + p.emoji + '</span></div><div class="pb"><span class="tg">' + p.tag + '</span><h3>' + p.title + '</h3><p>' + p.desc + '</p><div class="by">' + p.author + ' · ' + p.date + ' · ' + p.read + '</div></div>';
    b.onclick = () => { location.hash = p.slug; };
    list.appendChild(b);
  });
  watch();
  const show = () => {
    const p = P.find(x => x.slug === location.hash.slice(1));
    if (!p) { reader.hidden = true; listWrap.hidden = false; document.title = 'Blog | SnoozeSOC'; return; }
    reader.innerHTML = '<div class="reader"><button class="back" id="bk">← All posts</button><h1>' + p.title + '</h1><div class="meta">' + p.author + ' · ' + p.date + ' · ' + p.read + '</div><div class="cover" style="background:' + p.bg + '">' + p.emoji + '</div>' + p.body + '<div class="lesson"><b>The real lesson (no joke)</b><p>' + p.lesson + '</p></div></div>';
    reader.hidden = false; listWrap.hidden = true; document.title = p.title + ' | SnoozeSOC'; scrollTo(0, 0);
    $('bk').onclick = () => { history.pushState('', '', location.pathname); show(); };
  };
  addEventListener('hashchange', show); show();
}

/* ── LOGIN: password roaster (runs only in your browser, nothing is sent) ── */
if ($('pw')) {
  const pw = $('pw'), bar = $('mbar'), ro = $('roast');
  const roast = v => {
    if (!v) return [0, '#e5e3f0', 'Type something. We promise we will not store it. We cannot store anything.'];
    const lower = v.toLowerCase();
    if (/password|passw0rd/.test(lower)) return [8, '#EF4444', 'Using "password" as your password. Bold. Our kind of customer.'];
    if (/^(123|1234|12345|123456|1234567|12345678|123456789|qwerty|admin|letmein|iloveyou)/.test(lower)) return [10, '#EF4444', 'This is in every hacker\'s top 10. You\'re basically famous.'];
    if (/^\d+$/.test(v)) return [18, '#EF4444', 'Only numbers? Is this your birthday? It is, isn\'t it.'];
    if (v.length < 6) return [14, '#EF4444', 'My grandma\'s diary lock is stronger than this.'];
    if (v.length < 10) return [38, '#F59E0B', 'Getting there. A hacker would need almost a whole lunch break.'];
    let s = 0; if (/[a-z]/.test(v)) s++; if (/[A-Z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v)) s++;
    if (v.length >= 16 && s >= 3) return [100, '#10B981', 'Actually strong. Too strong. You are overqualified for SnoozeSOC.'];
    if (s >= 3) return [72, '#8B5CF6', 'Not bad! Now please don\'t reuse it anywhere, unlike everyone else.'];
    return [52, '#F59E0B', 'Long, but simple. Add symbols, or better: use a long passphrase.'];
  };
  pw.addEventListener('input', () => { const [w, c, t] = roast(pw.value); bar.style.width = w + '%'; bar.style.background = c; ro.textContent = t; });
  const LF = ['Login failed: our servers are asleep. Please try again tomorrow.', '2FA code sent to the analyst. He is asleep. Please wait 6–8 hours.', 'Incorrect password. Also correct password. We don\'t check.', 'Session expired. It was very tired.'];
  let lf = 0;
  $('login').onsubmit = e => { e.preventDefault(); const b = $('lbtn'); b.disabled = true; b.textContent = 'Signing in…';
    setTimeout(() => { b.disabled = false; b.textContent = 'Sign in'; pw.value = ''; pw.dispatchEvent(new Event('input')); toast(LF[lf++ % LF.length]); }, 1600); };
}
})();
