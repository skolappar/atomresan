# Atomresan

Atomresan is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://atomresan.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/atomresan

> Atommodellernas historia i bild: Dalton, Thomson, Rutherford och Bohr – kemi åk 7–9.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Atommodellernas historia i bild: Dalton, Thomson, Rutherford och Bohr – kemi åk 7–9.

![Atomresan](public/kort.png)

**Spela:** https://atomresan.skolappar.org · **På Skolappar:** [skolappar.org/app/atomresan](https://www.skolappar.org/app/atomresan) · öppen källkod (MIT)

## Om appen

Atomresan är en bildbaserad resa genom atommodellernas historia för kemi åk 7–9. Varje uppgift visar en ritad bild: en odelbar kula, en positiv massa med elektroner, en liten kärna med mest tomt rum, elektroner i skal, ett katodstrålerör, ett guldfolieexperiment, vätgasens spektrallinjer eller en våg. Eleven väljer mellan tre svar och får en kort förklaring efter varje svar. Tre nivåer med fem uppgifter i varje: känn igen modellen, koppla experimentet till upptäckten, och förklara varför modellen byttes ut. Faktat bygger på Dalton 1808, Thomsons elektron 1897 och plumpuddingmodell 1904, Rutherfords guldfolieexperiment 1911, Bohrs skalmodell 1913 och Chadwicks neutron 1932 (Nobelprize.org, NE). Varje fråga och förklaring läses upp med förinspelad röst (omni) och står också skriven, så appen fungerar med ljudet avstängt. Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.

## Läroplanen

Atomresan följer Lgr22 och tränar det här centrala innehållet:

- **Kemi, åk 7–9 – Kemin i naturen, i samhället och i människokroppen:** Materiens uppbyggnad, kretslopp och oförstörbarhet visualiserat med hjälp av partikelmodeller. Grundämnen, molekyl- och jonföreningar samt hur ämnen omvandlas genom kemiska reaktioner. Atomer, elektroner och kärnpartiklar. (KE.7-9.1.1)
- **Kemi, åk 7–9 – Systematiska undersökningar och granskning av information:** Sambandet mellan kemiska undersökningar och utvecklingen av begrepp och förklaringsmodeller. De kemiska förklaringsmodellernas historiska framväxt, användbarhet och föränderlighet. (KE.7-9.2.2)

## Om Skolappar

Atomresan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Atomresan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
