# Atomresan – koncept och testplan

## Mål (en sak)
Eleven ska kunna koppla en atommodell till den undersökning som gav upphov till den, och
förklara varför modellen byttes ut. Det är kärnan i KE.7-9.2.2 – förklaringsmodellernas
historiska framväxt, användbarhet och föränderlighet.

## Målgrupp
Kemi åk 7–9. Appen kräver läsning (åk 7–9-nivå), men varje fråga läses också upp med
förinspelad röst så att eleven kan lyssna i stället för att läsa.

## Kärnmekanik (touch först)
Tre nivåer, fem uppgifter i varje. En bild i taget, tre svarsbrickor under. Ett tryck = ett svar.
Rätt svar lyser grönt, en stjärna delas ut om eleven svarade rätt på första försöket. Fel svar
kostar inget: en ledtråd kommer, och efter två försök lyser rätt svar upp och resan fortsätter.
Ingen timer, inga liv, inget game over.

- Nivå 1 – känn igen modellen på bilden (kula, pudding, kärna, skal).
- Nivå 2 – vad visade experimentet (katodstrålerör, guldfolie, vätgasspektrum, våg).
- Nivå 3 – varför byttes modellen ut (elektronen, kärnan, spektrallinjerna, neutronen, nya rön).

## 5-minuterssession
15 uppgifter à ca 15 sekunder plus korta förklaringar = 4–6 minuter. Efter varje nivå en
resultatruta med antal stjärnor och en knapp vidare. Efter sista nivån börjar resan om.

## Belöning barnet kan berätta om
"Jag fick 13 av 15 stjärnor och jag vet varför Rutherfords modell ersatte Thomsons: partiklarna
studsade tillbaka." Stjärnorna räknas per nivå och totalt.

## Vad eleven lär
- Att en atommodell är en förklaring byggd på verkliga experiment, inte en bild av sanningen.
- Vem som föreslog vad och när: Dalton 1808, Thomson 1897/1904, Rutherford 1911, Bohr 1913,
  Chadwick 1932.
- Att modeller byts ut när nya rön ger en bättre förklaring – modellers föränderlighet.

## Lgr22 (ordagrant ur Skolverket)
- KE.7-9.2.2: "Sambandet mellan kemiska undersökningar och utvecklingen av begrepp och
  förklaringsmodeller. De kemiska förklaringsmodellernas historiska framväxt, användbarhet och
  föränderlighet."
- KE.7-9.1.1: "Atomer, elektroner och kärnpartiklar."

## Varför det funkar på iPad
En bild, tre stora brickor, ett tryck. Ingen scroll, ingen textmassa i spelvyn, inget som
kräver två fingrar. Ljudet kan stängas av och då står allt som sägs också skrivet.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: alla brickor ≥ 72 px höga vid 1024×768 och 390×844, ett tryck per svar.
2. Allt ryms: scrollHeight − innerHeight = 0 och scrollWidth − innerWidth = 0 vid 1024×768,
   768×1024, 390×844 och 1440×900, mätt efter att startskärmen stängts.
3. Svensk text i elevens nivå: å ä ö, "du", inga engelska ord i spelvyn.
4. Återkoppling + nytt försök: fel svar ger ledtråd, andra felet visar rätt svar, inget låser sig.
5. Ingen inloggning, ingen reklam, inga länkar ut, ingen spårning utöver kodsnutten.
6. Korrekt faktа: alla femton svar kontrolleras mot ett handskrivet facit i verify.cjs
   (Nobelprize.org och NE).
7. Röst: varje mening appen säger har egen mp3 (omni); grep speechSynthesis i app.js = 0.
8. Kortbild: 1200×900, ett spelmoment, ingen pålagd text.
9. check_app: inga underkända kontroller.

## Avgränsning
Ingen Kotten-figur i appen: Kotten hör till lågstadiet och en 14-åring möter hellre en ren
vetenskaplig bild. Kotten-kodsnutten finns ändå med enligt katalogens krav.
