/* Matbordet – data och ALL text appen SÄGER, inklusive ihopsatta meningar.
   generate.py läser denna fil med node och plockar ut exakt samma strängar som
   appen kommer att tala, så varje mening får en mp3-fil. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var NK = [
    { k: 'kolhydrater', vis: 'Kolhydrater', farg: '#E8B94A' },
    { k: 'proteiner', vis: 'Proteiner', farg: '#2E7D4F' },
    { k: 'fetter', vis: 'Fetter', farg: '#B4552D' }
  ];
  function nk(kk) {
    for (var i = 0; i < NK.length; i += 1) if (NK[i].k === kk) return NK[i];
    return NK[0];
  }

  /* ------------------------------------------------------------------
     NIVÅ 1 – maten: vilket näringsslag finns mest av?
     Faktatabel (verify.cjs har samma som handskrivent facit):
     Potatis  ~17 kolh / 2 prot / 0 fett · Havregryn 57,6 / 13,3 / 7
     Kycklingbröst ~0 / 23 / 1,5 · Torsk 0 / 17,8 / 0,7 · Smör 0,6 / 0,6 / 81
     ------------------------------------------------------------------ */
  var niva1 = {
    nr: 1, namn: 'Nivå 1', typ: 'mat',
    intro: 'Nivå 1. Vilket näringsslag finns mest av i maten?',
    fragaText: 'Vilket näringsslag finns mest av i maten?',
    fel1: 'Inte den. Det näringsslag som det finns mest av i maten vinner.',
    uppgifter: [
      { mat: 'potatis', rit: 'potatis', svar: 'kolhydrater',
        bra: 'Rätt! Det finns mest kolhydrater i potatis.',
        fel2: 'Det finns mest kolhydrater i potatis.' },
      { mat: 'havregryn', rit: 'havregryn', svar: 'kolhydrater',
        bra: 'Rätt! Det finns mest kolhydrater i havregryn.',
        fel2: 'Det finns mest kolhydrater i havregryn.' },
      { mat: 'kycklingbröstet', rit: 'kyckling', svar: 'proteiner',
        bra: 'Rätt! Det finns mest protein i kycklingbröstet.',
        fel2: 'Det finns mest protein i kycklingbröstet.' },
      { mat: 'torsken', rit: 'torsk', svar: 'proteiner',
        bra: 'Rätt! Det finns mest protein i torsken.',
        fel2: 'Det finns mest protein i torsken.' },
      { mat: 'smöret', rit: 'smor', svar: 'fetter',
        bra: 'Rätt! Det finns mest fett i smöret.',
        fel2: 'Det finns mest fett i smöret.' }
    ]
  };
  niva1.fraga = function (u) { return 'Vilket näringsslag finns mest av i ' + u.mat + '?'; };
  niva1.bra = function (u) { return u.bra; };
  niva1.fel2 = function (u) { return u.fel2; };

  /* ------------------------------------------------------------------
     NIVÅ 2 – funktionen: vad används näringsslaget till?
     ------------------------------------------------------------------ */
  var niva2 = {
    nr: 2, namn: 'Nivå 2', typ: 'funktion',
    intro: 'Nivå 2. Vad används näringsslaget till i kroppen?',
    fragaText: 'Vad används näringsslaget till i kroppen?',
    fel1: 'Inte den. Tänk på vad kroppen gör med det.',
    uppgifter: [
      { q: 'Vad ger kroppen snabb energi när den rör sig?', bil: 'blixt', svar: 'kolhydrater',
        bra: 'Rätt! Kolhydrater är kroppens snabbaste energi.',
        fel2: 'Kroppens snabbaste energi kommer från kolhydrater.' },
      { q: 'Vad är byggmaterialet i muskler och hud?', bil: 'tegel', svar: 'proteiner',
        bra: 'Rätt! Proteiner är byggmaterialet.',
        fel2: 'Proteiner är byggmaterialet i muskler och hud.' },
      { q: 'Vilket näringsslag är kroppens energiförråd?', bil: 'tunna', svar: 'fetter',
        bra: 'Rätt! Fett är kroppens energiförråd.',
        fel2: 'Fett är kroppens energiförråd.' },
      { q: 'Vilket näringsslag ger mest energi i varje gram?', bil: 'matare', svar: 'fetter',
        bra: 'Rätt! Fett ger mest energi i varje gram.',
        fel2: 'Fett ger mest energi i varje gram.' },
      { q: 'Hjärnan drivs av sockerarter. Var kommer de ifrån?', bil: 'hjarla', svar: 'kolhydrater',
        bra: 'Rätt! Sockerarter är kolhydrater.',
        fel2: 'Sockerarter är kolhydrater.' }
    ]
  };
  niva2.fraga = function (u) { return u.q; };
  niva2.bra = function (u) { return u.bra; };
  niva2.fel2 = function (u) { return u.fel2; };

  /* ------------------------------------------------------------------
     NIVÅ 3 – situationen: se på bilden, vad behöver kroppen nu?
     ------------------------------------------------------------------ */
  var niva3 = {
    nr: 3, namn: 'Nivå 3', typ: 'situation',
    intro: 'Nivå 3. Se på bilden och välj vad kroppen behöver.',
    fragaText: 'Se på bilden och välj vad kroppen behöver.',
    fel1: 'Inte den. Läs frågan en gång till och se på bilden.',
    uppgifter: [
      { q: 'Det är kallt ute i skogen. Vad behöver kroppen för att hålla värmen?', bil: 'snoflinga', svar: 'fetter',
        bra: 'Rätt! Fettet under huden håller kroppen varm.',
        fel2: 'Fettet under huden håller kroppen varm.' },
      { q: 'Kotten har tränat styrka. Vad ska bygga upp musklerna nu?', bil: 'hantel', svar: 'proteiner',
        bra: 'Rätt! Proteiner bygger musklerna.',
        fel2: 'Proteiner bygger musklerna.' },
      { q: 'Huden på händerna har nötts och måste byggas ny. Vad behövs?', bil: 'plaster', svar: 'proteiner',
        bra: 'Rätt! Huden byggs av proteiner.',
        fel2: 'Huden byggs av proteiner.' },
      { q: 'Kroppen är nästan tom inför loppet. Vad ger snabb energi?', bil: 'batteri', svar: 'kolhydrater',
        bra: 'Rätt! Kolhydrater ger snabb energi.',
        fel2: 'Kolhydrater ger snabb energi.' },
      { q: 'Kroppen ska lagra energi som ska räcka länge. Vad sparas?', bil: 'lada', svar: 'fetter',
        bra: 'Rätt! Fett lagras som kroppens energiförråd.',
        fel2: 'Fett lagras som kroppens energiförråd.' }
    ]
  };
  niva3.fraga = function (u) { return u.q; };
  niva3.bra = function (u) { return u.bra; };
  niva3.fel2 = function (u) { return u.fel2; };

  var nivaer = [niva1, niva2, niva3];

  /* Tre brickor = de tre näringsslagen, en av dem rätt, ordningen blandas per uppgift */
  function alternativ(u) {
    return NK.map(function (n) {
      return { t: n.vis, k: n.k, farg: n.farg, ratt: n.k === u.svar };
    });
  }

  var FRASER = {
    start: 'Välkommen! Se på maten och hitta rätt näringsslag.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan kroppens tre näringsslag!',
    saknasLjud: 'Ljudet är av. Du kan fortsätta tyst.'
  };

  G.BL = {
    NK: NK, nk: nk, nivaer: nivaer,
    fraga: function (u, nv) { return nv.fraga(u); },
    bra: function (u, nv) { return nv.bra(u); },
    fel1: function (nv) { return nv.fel1; },
    fel2: function (u, nv) { return nv.fel2(u); },
    alternativ: alternativ, FRASER: FRASER, FIGURER: 5
  };
})();