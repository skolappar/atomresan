/* app.js – Atomresan. Atommodellernas resa, kemi åk 7–9 (Lgr22 KE.7-9.2.2).
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.AR;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0,
  klar: false, ljud: true, samling: 0
};
let ACC = [];
let duckTimer = null;

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Åk 7–9: ingen Kotten-figur i appen ---------- */
function kotten() { return ''; }

/* ---------- canvas ---------- */
const farg = (namn, fallback) => getComputedStyle(document.documentElement)
  .getPropertyValue(namn).trim() || fallback;

let duk, ctx, scen;

function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function cirkel(x, y, r, fill, stroke, lw) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
}

/* En atommodell ritad i (cx,cy) med radien r. */
function modell(namn, cx, cy, r) {
  const ink = farg('--ink', '#2C2A26');
  const guld = farg('--guld', '#E8B94A');
  const karna = farg('--lera', '#B4552D');
  const gron = farg('--accent', '#2E7D4F');
  ctx.save();
  if (namn === 'dalton') {
    cirkel(cx, cy, r, '#C7A98A', '#8C6A4F', Math.max(2, r * 0.06));
    cirkel(cx - r * 0.3, cy - r * 0.32, r * 0.28, 'rgba(255,255,255,.28)');
  } else if (namn === 'thomson') {
    cirkel(cx, cy, r, '#BBDCD1', gron, Math.max(2, r * 0.06));
    const p = [[-0.55, -0.3], [-0.1, -0.62], [0.4, -0.35], [0.6, 0.15], [0.15, 0.45],
      [-0.35, 0.5], [-0.68, 0.12], [0.02, -0.02], [0.45, 0.62], [-0.15, 0.78]];
    p.forEach(function (q) { cirkel(cx + q[0] * r * 0.72, cy + q[1] * r * 0.72, r * 0.085, ink); });
  } else if (namn === 'rutherford') {
    // a tiny nucleus and electrons somewhere in the empty space around it – no shells (that is Bohr)
    ctx.setLineDash([r * 0.05, r * 0.09]);
    cirkel(cx, cy, r * 0.98, null, 'rgba(44,42,38,.18)', Math.max(1, r * 0.02));
    ctx.setLineDash([]);
    cirkel(cx, cy, r * 0.11, '#F1C9B4', karna, Math.max(1.5, r * 0.035));
    [[-0.04, 0.01], [0.04, -0.02], [0.005, 0.045]].forEach(function (q) {
      cirkel(cx + q[0] * r, cy + q[1] * r, r * 0.04, karna);
    });
    [[-0.62, -0.38], [0.5, -0.6], [0.72, 0.28], [-0.2, 0.74], [-0.78, 0.36]].forEach(function (q) {
      cirkel(cx + q[0] * r, cy + q[1] * r, r * 0.075, guld, '#C99A25', Math.max(1, r * 0.02));
    });
  } else {
    const ringar = namn === 'bohr3' ? 3 : 1;
    ctx.setLineDash([r * 0.16, r * 0.13]);
    ctx.strokeStyle = 'rgba(44,42,38,.42)'; ctx.lineWidth = Math.max(1.5, r * 0.035);
    for (let k = 1; k <= ringar; k += 1) {
      ctx.beginPath(); ctx.arc(cx, cy, r * (0.42 + 0.28 * k), 0, Math.PI * 2); ctx.stroke();
    }
    ctx.setLineDash([]);
    cirkel(cx, cy, r * 0.2, '#F1C9B4', karna, Math.max(1.5, r * 0.05));
    [[-0.07, 0.02], [0.08, -0.04], [0.01, 0.09]].forEach(function (q) {
      cirkel(cx + q[0] * r, cy + q[1] * r, r * 0.075, karna);
    });
    for (let k = 1; k <= ringar; k += 1) {
      const rr = r * (0.42 + 0.28 * k);
      const n = 1 + k;
      for (let j = 0; j < n; j += 1) {
        const a = (j / n) * Math.PI * 2 + k * 0.7;
        cirkel(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r * 0.075, guld, '#C99A25', Math.max(1, r * 0.02));
      }
    }
  }
  ctx.restore();
}

function ritaKatod(w, h) {
  const ink = farg('--ink', '#2C2A26');
  const guld = farg('--guld', '#E8B94A');
  const gron = farg('--accent', '#2E7D4F');
  const cx = w / 2, cy = h / 2, s = Math.min(w, h) / 10;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(cx - s * 3.4, cy - s * 1.05, s * 6.8, s * 2.1, s * 0.9);
  ctx.fillStyle = 'rgba(190,220,232,.35)'; ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.1); ctx.stroke();
  ctx.fillStyle = ink;
  ctx.beginPath(); ctx.roundRect(cx - s * 2.9, cy - s * 0.7, s * 0.3, s * 1.4, s * 0.1); ctx.fill();
  ctx.beginPath(); ctx.roundRect(cx + s * 2.6, cy - s * 0.7, s * 0.3, s * 1.4, s * 0.1); ctx.fill();
  ctx.strokeStyle = gron; ctx.lineWidth = Math.max(2, s * 0.2); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - s * 2.5, cy);
  for (let x = -2.5; x < 2.5; x += 0.25) ctx.lineTo(cx + x * s, cy + Math.sin(x * 3) * s * 0.16);
  ctx.stroke();
  for (let j = 0; j < 6; j += 1) {
    const a = -0.9 + j * 0.36;
    cirkel(cx + s * 2.6 + Math.cos(a) * s * 0.55, cy + Math.sin(a) * s * 0.55, s * 0.09, guld);
  }
  ctx.fillStyle = ink; ctx.font = '700 ' + Math.round(s * 0.8) + 'px system-ui,sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('−', cx - s * 2.75, cy - s * 1.5);
  ctx.fillText('+', cx + s * 2.75, cy - s * 1.5);
  ctx.restore();
}

function ritaFolie(w, h) {
  const guld = farg('--guld', '#E8B94A');
  const karna = farg('--lera', '#B4552D');
  const cx = w / 2, cy = h / 2, s = Math.min(w, h) / 10;
  ctx.save();
  ctx.fillStyle = guld;
  ctx.beginPath(); ctx.roundRect(cx + s * 0.6, cy - s * 3.1, s * 0.34, s * 6.2, s * 0.12); ctx.fill();
  ctx.strokeStyle = '#C99A25'; ctx.lineWidth = Math.max(1.5, s * 0.06); ctx.stroke();
  ctx.strokeStyle = karna; ctx.lineWidth = Math.max(2, s * 0.09); ctx.lineCap = 'round';
  const inkom = [-0.5, 0, 0.4];
  inkom.forEach(function (p, idx) {
    const y = cy + p * s * 0.9;
    ctx.beginPath(); ctx.moveTo(cx - s * 4.2, y); ctx.lineTo(cx + s * 0.5, y); ctx.stroke();
    cirkel(cx - s * 4.2, y, s * 0.12, karna);
    if (idx === 1) {
      ctx.beginPath(); ctx.moveTo(cx + s * 0.6, cy);
      ctx.quadraticCurveTo(cx + s * 1.7, cy - s * 0.3, cx - s * 0.3, cy - s * 2.0); ctx.stroke();
      cirkel(cx - s * 0.3, cy - s * 2.0, s * 0.12, karna);
    } else {
      ctx.beginPath(); ctx.moveTo(cx + s * 0.94, y); ctx.lineTo(cx + s * 4.2, y); ctx.stroke();
      cirkel(cx + s * 4.2, y, s * 0.12, karna);
    }
  });
  ctx.restore();
}

function ritaSpektrum(w, h) {
  const ink = farg('--ink', '#2C2A26');
  const cx = w / 2, cy = h / 2, s = Math.min(w, h) / 10;
  ctx.save();
  ctx.strokeStyle = '#CBBFA6'; ctx.lineWidth = Math.max(2, s * 0.14);
  ctx.beginPath(); ctx.moveTo(cx - s * 4, cy - s * 0.2); ctx.lineTo(cx - s * 1.5, cy - s * 0.2); ctx.stroke();
  ctx.fillStyle = 'rgba(210,226,232,.65)';
  ctx.beginPath(); ctx.moveTo(cx - s * 1.5, cy - s * 1.2); ctx.lineTo(cx - s * 0.2, cy + s * 1.2);
  ctx.lineTo(cx - s * 2.8, cy + s * 1.2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.5, s * 0.06); ctx.stroke();
  ctx.fillStyle = '#26241F';
  ctx.beginPath(); ctx.roundRect(cx + s * 0.4, cy - s * 1.9, s * 2.1, s * 3.8, s * 0.14); ctx.fill();
  const linjer = [
    { y: -1.0, f: '#E0503A', b: 0.1 }, { y: -0.25, f: '#3FB3C9', b: 0.09 },
    { y: 0.35, f: '#6E7BE0', b: 0.08 }, { y: 0.95, f: '#9A62C9', b: 0.07 }
  ];
  linjer.forEach(function (l) {
    ctx.fillStyle = l.f;
    ctx.fillRect(cx + s * 0.8, cy + l.y * s - s * l.b / 2, s * 1.35, s * l.b);
  });
  ctx.restore();
}

function ritaVag(w, h) {
  const ink = farg('--ink', '#2C2A26');
  const gron = farg('--accent', '#2E7D4F');
  const cx = w / 2, cy = h / 2, s = Math.min(w, h) / 10;
  ctx.save();
  ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.12); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy + s * 2.6); ctx.lineTo(cx, cy - s * 1.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - s * 2.9, cy - s * 1.7); ctx.lineTo(cx + s * 2.9, cy - s * 1.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - s * 1.1, cy + s * 2.6); ctx.lineTo(cx + s * 1.1, cy + s * 2.6); ctx.stroke();
  [-1, 1].forEach(function (sgn, idx) {
    const px = cx + sgn * s * 2.3;
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.5, s * 0.07);
    ctx.beginPath(); ctx.moveTo(px, cy - s * 1.7); ctx.lineTo(px, cy - s * 0.75); ctx.stroke();
    ctx.beginPath(); ctx.arc(px, cy - s * 0.75, s * 0.95, 0, Math.PI); ctx.stroke();
    if (idx === 0) modell('dalton', px, cy - s * 1.05, s * 0.62);
    else {
      cirkel(px, cy - s * 0.8, s * 0.34, '#C7A98A', '#8C6A4F', Math.max(1.5, s * 0.06));
      cirkel(px + s * 0.8, cy - s * 0.72, s * 0.16, gron);
    }
  });
  ctx.restore();
}

function ritaByte(w, h, par) {
  const cx = w / 2, cy = h / 2, s = Math.min(w, h) / 10;
  ctx.save();
  const r = Math.min(s * 1.5, w * 0.13);
  if (par.length === 2) {
    const xs = [cx - s * 2.9, cx + s * 2.9];
    modell(par[0], xs[0], cy, r);
    modell(par[1], xs[1], cy, r);
    ctx.strokeStyle = 'rgba(44,42,38,.4)'; ctx.lineWidth = Math.max(2, s * 0.1); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(xs[0] + r + s * 0.25, cy); ctx.lineTo(xs[1] - r - s * 0.3, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(xs[1] - r - s * 0.3, cy);
    ctx.lineTo(xs[1] - r - s * 0.7, cy - s * 0.3);
    ctx.moveTo(xs[1] - r - s * 0.3, cy);
    ctx.lineTo(xs[1] - r - s * 0.7, cy + s * 0.3); ctx.stroke();
  } else {
    const steg = (w * 0.74) / 3;
    par.forEach(function (k, idx) {
      const x = cx - w * 0.37 + steg * (idx + 0.5);
      modell(k, x, cy, r * 0.8);
      if (idx < par.length - 1) {
        ctx.strokeStyle = 'rgba(44,42,38,.4)'; ctx.lineWidth = Math.max(2, s * 0.08);
        ctx.beginPath(); ctx.moveTo(x + r * 0.95, cy); ctx.lineTo(x + steg - r * 0.95, cy); ctx.stroke();
      }
    });
  }
  ctx.restore();
}

function rita(w, h) {
  const papper = farg('--papper', '#FBF7EF');
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = papper;
  ctx.fillRect(0, 0, w, h);
  const u = uppgift();
  if (!u) return;

  /* ett vitt uppgiftskort med en guldplupp, samma språk som systerapparna */
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = farg('--kant', '#E3D9C7'); ctx.lineWidth = 3;
  const lw = Math.min(w * 0.94, 620), lh = Math.min(h * 0.94, 400);
  const x0 = Math.round((w - lw) / 2), y0 = Math.round((h - lh) / 2);
  ctx.beginPath(); ctx.roundRect(x0, y0, lw, lh, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = farg('--guld', '#E8B94A');
  ctx.beginPath(); ctx.arc(x0 + 16, y0 + 16, 7, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.beginPath(); ctx.roundRect(x0, y0, lw, lh, 20); ctx.clip();
  ctx.translate(x0, y0);
  switch (u.rit) {
    case 'kula': modell('dalton', lw / 2, lh / 2, Math.min(lw, lh) * 0.33); break;
    case 'pudding': modell('thomson', lw / 2, lh / 2, Math.min(lw, lh) * 0.33); break;
    case 'karna': modell('rutherford', lw / 2, lh / 2, Math.min(lw, lh) * 0.36); break;
    case 'skal': modell('bohr', lw / 2, lh / 2, Math.min(lw, lh) * 0.34); break;
    case 'skal3': modell('bohr3', lw / 2, lh / 2, Math.min(lw, lh) * 0.38); break;
    case 'katod': ritaKatod(lw, lh); break;
    case 'folie': ritaFolie(lw, lh); break;
    case 'spektrum': ritaSpektrum(lw, lh); break;
    case 'vag': ritaVag(lw, lh); break;
    case 'byte1': ritaByte(lw, lh, ['dalton', 'thomson']); break;
    case 'byte2': ritaByte(lw, lh, ['thomson', 'rutherford']); break;
    case 'byte3': ritaByte(lw, lh, ['rutherford', 'bohr3']); break;
    case 'byte4': ritaByte(lw, lh, ['bohr', 'bohr3']); break;
    case 'byte5': ritaByte(lw, lh, ['dalton', 'thomson', 'bohr3']); break;
    default: break;
  }
  ctx.restore();
}

/* ---------- uppgiftsflöde ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function blanda(alts) {
  const a = alts.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  if (a[0] && a[0].ratt && a[1] && !a[1].ratt) a.push(a.shift());
  return a;
}

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function byggSvar() {
  const wrap = $('#svar');
  wrap.innerHTML = '';
  ACC = blanda(D.alternativ(uppgift()));
  ACC.forEach(function (alt, idx) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svarKnapp';
    b.style.borderTopColor = alt.farg;
    b.textContent = alt.t;
    b.setAttribute('aria-label', 'Svar ' + alt.t);
    b.dataset.idx = String(idx);
    b.addEventListener('click', function () { svara(idx); });
    wrap.appendChild(b);
  });
}

function startaBild(tyst) {
  S.klar = false;
  S.fel = 0;
  clearTimeout(duckTimer);
  duckTimer = null;
  const u = uppgift();
  $('#fragText').textContent = D.fraga(u, niva());
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#kotte').innerHTML = '';
  visaPrickar();
  byggSvar();
  layout();
  if (!tyst) tala(D.fraga(u, niva()));
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function svara(idx) {
  if (S.klar) return;
  const alt = ACC[idx];
  const btn = $('#svar').children[idx];
  if (alt.ratt) {
    S.klar = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      S.samling += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    const txt = D.bra(uppgift(), niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = 'ratt';
    btn.classList.add('ratt');
    tala(txt);
    skicka('round_done', Math.round((S.samling / (D.nivaer.length * D.FIGURER)) * 100));
    visaPrickar();
    stegaVidare(1600);
    return;
  }
  S.fel += 1;
  if (btn) { btn.classList.add('felval'); btn.disabled = true; }
  if (S.fel === 1) {
    const txt = D.fel1(niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = '';
    tala(txt);
    return;
  }
  S.klar = true;
  const txt = D.fel2(uppgift(), niva());
  $('#svarText').textContent = txt;
  $('#svarText').className = '';
  tala(txt);
  skicka('hint');
  ACC.forEach(function (a, i2) {
    const b = $('#svar').children[i2];
    if (!b) return;
    b.disabled = true;
    if (a.ratt) b.classList.add('pulse');
  });
  stegaVidare(2100);
}

function stegaVidare(extra) {
  duckTimer = setTimeout(function () {
    if ($('#spel').hidden || !S.klar) return;
    S.i += 1;
    if (S.i >= niva().uppgifter.length) return klartNiva();
    startaBild();
  }, extra);
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    (D.nivaer.length * D.FIGURER) + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = '';
  $('#startkotte').innerHTML = '';

  $('#spela').addEventListener('click', starta);

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length, true);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      S.samling = 0;
      startaNiva(0, true);
    } else {
      startaNiva(n2, true);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    if (ev.key >= '1' && ev.key <= '3') {
      const b = $('#svar').children[Number(ev.key) - 1];
      if (b && !b.disabled) b.click();
      ev.preventDefault();
    }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, niva: niva,
    uppgift: uppgift, svara: svara, ACC: function () { return ACC; },
    kotten: kotten, D: D
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
