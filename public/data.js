/* Atomresan – data och ALL text appen säger (kemi åk 7–9).
   KE.7-9.2.2 (förklaringsmodellernas historiska framväxt, användbarhet och
   föränderlighet) och KE.7-9.1.1 (atomer, elektroner och kärnpartiklar).
   Faktatabell (verify.cjs har samma som handskrivet facit):
     Dalton 1808      odelbara kulor, olika vikt för olika grundämnen
     Thomson 1897     elektronen i katodstrålerör; 1904 plumpuddingmodellen
     Rutherford 1911  guldfolie + alfa-partiklar → liten tung positiv kärna
     Bohr 1913        elektroner i bestämda skal; förklarade vätgasens linjer
     Chadwick 1932    neutronen, den andra kärnpartikeln */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var MODELL = {
    dalton: { vis: 'Daltons modell', farg: '#8C6A4F' },
    thomson: { vis: 'Thomsons modell', farg: '#2E7D6B' },
    rutherford: { vis: 'Rutherfords modell', farg: '#B4552D' },
    bohr: { vis: 'Bohrs modell', farg: '#3B6FA8' }
  };
  function modell(k) { return MODELL[k] || MODELL.dalton; }

  /* Nivå 1 – känn igen modellen på bilden */
  var niva1 = {
    nr: 1, namn: 'Nivå 1',
    intro: 'Nivå 1. Titta på bilden och välj vilken atommodell det är.',
    fragaText: 'Vilken atommodell visar bilden?',
    fel1: 'Inte den. Titta på var elektronerna sitter i bilden.',
    uppgifter: [
      { rit: 'kula', svar: 'dalton', kort: ['dalton', 'thomson', 'rutherford'],
        bra: 'Rätt! En massiv, odelbar kula. Så beskrev John Dalton atomen 1808.',
        fel2: 'Det är Daltons modell: atomen är en liten odelbar kula.' },
      { rit: 'pudding', svar: 'thomson', kort: ['thomson', 'bohr', 'dalton'],
        bra: 'Rätt! Små negativa elektroner inbäddade i en positiv massa – Thomsons plumpuddingmodell från 1904.',
        fel2: 'Det är Thomsons modell: elektronerna sitter utspridda i en positiv massa, som russin i en pudding.' },
      { rit: 'karna', svar: 'rutherford', kort: ['rutherford', 'dalton', 'bohr'],
        bra: 'Rätt! En liten tung kärna och nästan bara tomt rum runt omkring – Rutherfords modell från 1911.',
        fel2: 'Det är Rutherfords modell: en liten kärna i mitten och mest tomt rum runtom.' },
      { rit: 'skal', svar: 'bohr', kort: ['bohr', 'thomson', 'rutherford'],
        bra: 'Rätt! Elektronerna går i bestämda skal runt kärnan – Bohrs modell från 1913.',
        fel2: 'Det är Bohrs modell: elektronerna finns i bestämda skal, som ringar runt kärnan.' },
      { rit: 'skal3', svar: 'bohr', kort: ['bohr', 'dalton', 'thomson'],
        bra: 'Rätt! Flera skal runt kärnan. Bohrs modell satte elektronerna i skal med bestämd energi.',
        fel2: 'Det är Bohrs modell: ringarna är elektronernas skal.' }
    ]
  };
  niva1.fraga = function () { return niva1.fragaText; };
  niva1.bra = function (u) { return u.bra; };
  niva1.fel2 = function (u) { return u.fel2; };

  /* Nivå 2 – vilket experiment gav upptäckten? */
  var niva2 = {
    nr: 2, namn: 'Nivå 2',
    intro: 'Nivå 2. Se på experimentet och välj vad det visade.',
    fragaText: 'Vad visade experimentet?',
    fel1: 'Inte det. Titta på vad som händer i bilden.',
    uppgifter: [
      { rit: 'katod', svar: 'elektron', kort: ['elektron', 'karna', 'skal'],
        bra: 'Rätt! Strålen i röret bestod av små negativa partiklar – elektronen var upptäckt, 1897.',
        fel2: 'Katodstråleröret visade att atomen innehåller små negativa partiklar: elektroner.' },
      { rit: 'folie', svar: 'karna', kort: ['karna', 'elektron', 'skal'],
        bra: 'Rätt! Några partiklar studsade tillbaka, så det måste finnas en liten tung kärna.',
        fel2: 'Guldfolieexperimentet visade att atomen har en liten, tung och positiv kärna.' },
      { rit: 'spektrum', svar: 'skal', kort: ['skal', 'karna', 'elektron'],
        bra: 'Rätt! Vätgasens ljus gav bara vissa färger – elektronerna har bestämda energier i skal.',
        fel2: 'Ljuset från vätgas gav bara vissa färger. Det visade att elektronerna sitter i skal med bestämd energi.' },
      { rit: 'vag', svar: 'vikt', kort: ['vikt', 'karna', 'skal'],
        bra: 'Rätt! Olika grundämnen vägde olika mycket per atom – varje grundämne har sin egen atom.',
        fel2: 'Vågen visade att olika grundämnen har atomer med olika vikt.' },
      { rit: 'folie', svar: 'tomt', kort: ['tomt', 'elektron', 'vikt'],
        bra: 'Rätt! Nästan alla partiklar gick rakt igenom – atomen är till största delen tom.',
        fel2: 'Att nästan alla partiklar gick rakt igenom betyder att atomen mest är tomt rum.' }
    ]
  };
  niva2.fraga = function () { return niva2.fragaText; };
  niva2.bra = function (u) { return u.bra; };
  niva2.fel2 = function (u) { return u.fel2; };

  /* Nivå 3 – varför ändrades modellen? */
  var niva3 = {
    nr: 3, namn: 'Nivå 3',
    intro: 'Nivå 3. Modellen byttes ut. Välj varför.',
    fragaText: 'Varför byttes modellen ut?',
    fel1: 'Inte det. Jämför de två modellerna i bilden.',
    uppgifter: [
      { rit: 'byte1', svar: 'elektronen', kort: ['elektronen', 'neutronen', 'karnan'],
        bra: 'Rätt! Elektronen upptäcktes 1897, så kulan kunde inte längre vara odelbar.',
        fel2: 'Elektronen hade upptäckts. Då kunde atomen inte längre vara en odelbar kula.' },
      { rit: 'byte2', svar: 'studsade', kort: ['studsade', 'vikt3', 'farg'],
        bra: 'Rätt! Partiklar som studsade tillbaka visade en liten, tung kärna i mitten.',
        fel2: 'Partiklarna som studsade tillbaka visade att det finns en liten, tung kärna.' },
      { rit: 'byte3', svar: 'linjer', kort: ['linjer', 'karnan', 'storlek'],
        bra: 'Rätt! Vätgasens spektrallinjer visade att elektronerna bara har vissa energier.',
        fel2: 'Vätgasens spektrallinjer visade att elektronerna bara finns i vissa skal.' },
      { rit: 'byte4', svar: 'neutronen', kort: ['neutronen', 'elektronen', 'ljuset'],
        bra: 'Rätt! Neutronen upptäcktes 1932 och blev den andra kärnpartikeln.',
        fel2: 'Neutronen upptäcktes 1932 och lades till i kärnan.' },
      { rit: 'byte5', svar: 'nya', kort: ['nya', 'gissning', 'alltid'],
        bra: 'Rätt! En modell är en förklaring som gäller tills nya rön visar mer.',
        fel2: 'En modell byts ut när nya undersökningar visar att en bättre förklaring finns.' }
    ]
  };
  niva3.fraga = function () { return niva3.fragaText; };
  niva3.bra = function (u) { return u.bra; };
  niva3.fel2 = function (u) { return u.fel2; };

  var nivaer = [niva1, niva2, niva3];

  var TEXT = {
    dalton: 'Daltons modell', thomson: 'Thomsons modell',
    rutherford: 'Rutherfords modell', bohr: 'Bohrs modell',
    elektron: 'Att atomen har små negativa partiklar',
    karna: 'Att atomen har en liten tung kärna',
    skal: 'Att elektronerna har bestämda energier',
    vikt: 'Att grundämnen har olika tunga atomer',
    tomt: 'Att atomen mest är tomt rum',
    elektronen: 'Elektronen hade upptäckts',
    neutronen: 'Neutronen hade upptäckts',
    karnan: 'Kärnan hade delats',
    studsade: 'Partiklar studsade tillbaka',
    vikt3: 'Atomerna vägde för mycket',
    farg: 'Atomerna hade olika färg',
    linjer: 'Vätgasens spektrallinjer',
    storlek: 'Atomerna var för stora',
    ljuset: 'Ljuset var för starkt',
    nya: 'Nya rön visade mer',
    gissning: 'Modellen var bara en gissning',
    alltid: 'Modellen gäller för alltid'
  };

  function alternativ(u) {
    return u.kort.map(function (k) {
      return { t: TEXT[k], k: k, farg: (MODELL[k] && MODELL[k].farg) || '#8C6A4F', ratt: k === u.svar };
    });
  }

  var FRASER = {
    start: 'Välkommen! Följ med på atomresan: från en odelbar kula till elektroner i skal.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan atommodellernas resa!',
    saknasLjud: 'Ljudet är av. Du kan fortsätta tyst.'
  };

  G.AR = {
    MODELL: MODELL, modell: modell, nivaer: nivaer,
    fraga: function (u, nv) { return nv.fraga(u); },
    bra: function (u, nv) { return nv.bra(u); },
    fel1: function (nv) { return nv.fel1; },
    fel2: function (u, nv) { return nv.fel2(u); },
    alternativ: alternativ, FRASER: FRASER, FIGURER: 5
  };
})();
