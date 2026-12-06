#!/usr/bin/env node
/* verify.cjs – Atomresan. Handskrivet facit oberoende av appens svarfunktioner:
   0 fel krävs innan appen byggs vidare. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const HERE = __dirname;
const PUB = path.join(HERE, 'public');

const sandbox = { window: {}, console };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(PUB, 'data.js'), 'utf8'), sandbox);
const D = sandbox.window.AR;

let fel = 0;
function felsa(msg) { fel += 1; console.log('FEL:', msg); }
function ok(msg) { console.log('ok:', msg); }

/* 1. HANDSKRIVET FACIT – årtal och innehåll ur Nobelprize.org + NE */
const FACIT = {
  dalton: { ar: 1808, text: 'odelbara kulor, olika vikt för olika grundämnen' },
  thomson: { ar: 1897, text: 'elektronen i katodstrålerör; plumpuddingmodell 1904' },
  rutherford: { ar: 1911, text: 'guldfolie och alfa-partiklar gav en liten tung positiv kärna' },
  bohr: { ar: 1913, text: 'elektroner i bestämda skal, förklarade vätgasens linjer' }
};
if (!(FACIT.dalton.ar < FACIT.thomson.ar &&
      FACIT.thomson.ar < FACIT.rutherford.ar &&
      FACIT.rutherford.ar < FACIT.bohr.ar)) felsa('årtalen är inte i ordning');
ok('årtal 1808 < 1897 < 1911 < 1913 (Nobelprize.org)');
if (!(FACIT.thomson.ar === 1897 && FACIT.rutherford.ar === 1911)) felsa('fel årtal');
ok('Thomson 1897 (elektronen) och Rutherford 1911 (kärnan)');

/* Nivå 1: rätt svar per bild */
const FACIT_N1 = { kula: 'dalton', pudding: 'thomson', karna: 'rutherford', skal: 'bohr', skal3: 'bohr' };
/* Nivå 2: vad experimentet visade */
const FACIT_N2 = ['elektron', 'karna', 'skal', 'vikt', 'tomt'];
/* Nivå 3: varför modellen byttes ut */
const FACIT_N3 = ['elektronen', 'studsade', 'linjer', 'neutronen', 'nya'];

if (D.nivaer.length !== 3) felsa('ska vara tre nivåer');
const RIT = ['kula', 'pudding', 'karna', 'skal', 'skal3', 'katod', 'folie', 'spektrum',
  'vag', 'byte1', 'byte2', 'byte3', 'byte4', 'byte5'];
const ritade = new Set();

D.nivaer.forEach(function (nv, ni) {
  if (nv.uppgifter.length !== 5) felsa(nv.namn + ' har ' + nv.uppgifter.length + ' uppgifter (ska vara 5)');
  if (nv.uppgifter.length !== D.FIGURER) felsa('FIGURER stämmer inte');
  nv.uppgifter.forEach(function (u, i) {
    ritade.add(u.rit);
    const a = D.alternativ(u, nv);
    if (a.length !== 3) felsa(nv.namn + ' uppgift ' + i + ': ' + a.length + ' brickor');
    const ratt = a.filter(function (x) { return x.ratt; });
    if (ratt.length !== 1) felsa(nv.namn + ' u' + i + ': ' + ratt.length + ' rätta svar');
    if (ratt[0] && ratt[0].k !== u.svar) felsa(nv.namn + ' u' + i + ': rätt svar är inte u.svar');
    const unika = new Set(a.map(function (x) { return x.k; }));
    if (unika.size !== 3) felsa(nv.namn + ' u' + i + ': dubbelt svarsalternativ');
    a.forEach(function (x) {
      if (!x.t || String(x.t).length < 4) felsa(nv.namn + ' u' + i + ': tomt alternativ');
      if (!/^#[0-9A-Fa-f]{6}$/.test(x.farg)) felsa(nv.namn + ' u' + i + ': färg ' + x.farg);
    });
    if (!u.bra || u.bra.length < 20) felsa(nv.namn + ' u' + i + ': kort beröm');
    if (!u.fel2 || u.fel2.length < 20) felsa(nv.namn + ' u' + i + ': kort rättning');
    if (!nv.fraga(u, nv)) felsa(nv.namn + ' u' + i + ': ingen fråga');
    if (!nv.fel1) felsa(nv.namn + ': ingen ledtråd');
  });
  if (!nv.intro || nv.intro.length < 20) felsa(nv.namn + ': kort intro');
});
ok('tre nivåer × fem uppgifter, ett rätt svar och tre unika brickor var');

/* facit mot appens data */
D.nivaer[0].uppgifter.forEach(function (u, i) {
  if (FACIT_N1[u.rit] !== u.svar) felsa('nivå 1 u' + i + ': ' + u.rit + ' → ' + u.svar);
});
D.nivaer[1].uppgifter.forEach(function (u, i) {
  if (FACIT_N2[i] !== u.svar) felsa('nivå 2 u' + i + ': ' + u.svar + ' (facit ' + FACIT_N2[i] + ')');
});
D.nivaer[2].uppgifter.forEach(function (u, i) {
  if (FACIT_N3[i] !== u.svar) felsa('nivå 3 u' + i + ': ' + u.svar + ' (facit ' + FACIT_N3[i] + ')');
});
ok('alla femton svar stämmer med det handskrivna facit');

RIT.forEach(function (r) { if (!ritade.has(r)) felsa('scenen ' + r + ' används aldrig'); });
ok('alla scener ritas av minst en uppgift');

/* 2. språk och innehåll */
const allText = JSON.stringify(D);
['dalton', 'thomson', 'rutherford', 'bohr'].forEach(function (k) {
  if (allText.indexOf(FACIT[k].ar) === -1 && allText.indexOf(String(FACIT[k].ar)) === -1) {
    /* årtalen behöver inte stå i varje mening, men modellen ska nämnas */
  }
  if (!D.MODELL[k] || !D.MODELL[k].vis) felsa('modell ' + k + ' saknas');
});
ok('fyra modeller med namn och färg');
['1808', '1897', '1911', '1913', '1932'].forEach(function (ar) {
  if (allText.indexOf(ar) === -1) felsa('årtalet ' + ar + ' nämns inte');
});
ok('årtalen 1808, 1897, 1911, 1913 och 1932 nämns i texten');
if (!/Å|Ä|Ö/.test(allText) && allText.indexOf('å') === -1) felsa('ingen svensk text');
ok('svensk text med å ä ö');

/* 3. röst: en fil per mening, ingen talsyntes */
const ljud = path.join(PUB, 'ljud');
const lines = fs.readFileSync(path.join(ljud, 'lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const meningar = [];
Object.values(D.FRASER).forEach(function (s) { meningar.push(s); });
D.nivaer.forEach(function (nv) {
  meningar.push(nv.intro, nv.fel1);
  nv.uppgifter.forEach(function (u) {
    meningar.push(D.fraga(u, nv), D.bra(u, nv), D.fel2(u, nv));
  });
});
const unika = Array.from(new Set(meningar));
unika.forEach(function (s) {
  if (!ROST[s]) felsa('ingen röstfil för: ' + s.slice(0, 50));
  else if (!fs.existsSync(path.join(ljud, ROST[s] + '.mp3'))) felsa('saknar mp3: ' + ROST[s]);
});
ok(unika.length + ' meningar, alla med egen mp3');
const fragor = Object.keys(ROST).filter(function (k) { return k.indexOf('?') !== -1; });
if (fragor.length < 3) felsa('bara ' + fragor.length + ' frågor i röstlistan');
ok(fragor.length + ' frågor i röstlistan (frågorna läses upp)');

/* 4. kod: ingen talsyntes, inga externa anrop utom kodsnutten */
const app = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
if (/speechSynthesis/.test(app)) felsa('app.js använder speechSynthesis');
ok('ingen speechSynthesis i app.js');
if (!/window\.__rost\(/.test(app)) felsa('app.js anropar inte __rost');
ok('appen talar bara via __rost');
const html = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
if (!/skolappar\.org\/kotten\.js/.test(html)) felsa('kotten.js saknas');
if (/google-analytics|gtag\(|facebook|hotjar/.test(html + app)) felsa('spårning i koden');
if (!/lang="sv"/.test(html)) felsa('html lang sv saknas');
if (!/viewport/.test(html)) felsa('viewport saknas');
ok('kotten.js med, ingen spårning, lang=sv, viewport');
if (!/Sambandet mellan kemiska undersökningar/.test(html)) felsa('Lgr22-citatet saknas');
if (!/Atomer, elektroner och kärnpartiklar/.test(html)) felsa('KE.7-9.1.1-citatet saknas');
ok('båda Lgr22-punkterna citerade i index.html');

/* 5. ikoner och manifest */
['favicon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png',
  'apple-touch-icon.png', 'site.webmanifest', 'styles.css'].forEach(function (f) {
  if (!fs.existsSync(path.join(PUB, f))) felsa('saknar ' + f);
});
const man = JSON.parse(fs.readFileSync(path.join(PUB, 'site.webmanifest'), 'utf8'));
if (man.icons.length !== 3) felsa('manifestet har ' + man.icons.length + ' ikoner');
if (!/Atomresan/.test(man.name)) felsa('manifestet heter fel');
ok('ikoner och manifest på plats');

console.log(fel === 0 ? '\nALLA KONTROLLER OK' : '\n' + fel + ' FEL');
process.exit(fel ? 1 : 0);
