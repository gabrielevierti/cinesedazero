# Cinese da Zero

Corso interattivo di cinese mandarino per chi parla italiano, da zero al livello HSK 1. Si segue una mappa in stile metropolitana: ogni lezione è una fermata, e le quattro linee hanno i colori dei quattro toni.

Sito: <https://gabrielevierti.github.io/cinesedazero/>

## Cosa c'è dentro

- **Linea 0, fondamenta** (6 fermate): come funziona il cinese, i quattro toni, consonanti e vocali del pinyin viste da un italiano, i toni che cambiano, i caratteri e l'ordine dei tratti.
- **4 linee da 6 lezioni** (24 fermate): dialogo, parole nuove, grammatica a confronto con l'italiano, caratteri, esercizi. In fondo a ogni linea una verifica, più una verifica finale.
- **Ripasso** a ripetizione dilazionata, **scrittura** dei caratteri tratto per tratto, **dizionario** del corso, allenatore di toni, numeri, convertitore di pinyin.
- Tutto il livello 1 del Syllabus HSK pubblicato nel novembre 2025: 300 parole e 246 caratteri da riconoscere, in 971 frasi.

Il sito è statico: niente account, niente cookie, niente statistiche, nessuna richiesta ad altri siti (font e libreria sono nella repo). I progressi restano nel browser; dalla pagina *Altro* si esportano e si ripristinano con un codice.

## Pubblicazione

Il sito è la cartella `docs/`, pubblicata con GitHub Pages dal ramo `main` (su github.com: **Settings › Pages**, *Deploy from a branch*, ramo **main**, cartella **/docs**). Non c'è niente da compilare: ogni push su `main` aggiorna il sito in un minuto o due.

Nel sito i percorsi sono relativi e il collegamento a GitHub si ricava dall'indirizzo, quindi cambiare nome alla repo non rompe niente: restano da aggiornare il link in cima a questo file e `BASE` in `strumenti/anteprima.js`. Con un dominio tuo, scrivi l'indirizzo della repo nella costante `REPO` in cima a `docs/assets/app.js`.

## Com'è fatta la repo

```
docs/                    il sito pubblicato
  index.html             la pagina (una sola: si naviga con #mappa, #l1, #ripasso…)
  assets/app.js          tutta l'applicazione, JavaScript senza dipendenze
  assets/stile.css       lo stile
  assets/font/           Overpass e il font del pinyin, con le loro licenze
  assets/vendor/         Hanzi Writer, per le animazioni dei tratti
  assets/icone/          icone del sito
  data/*.json            struttura del corso, lezioni, lessico, caratteri, tratti: li scrive build.js, non si toccano a mano
  manifest.webmanifest   per aggiungere il corso alla schermata Home
content/                 i contenuti, da qui si lavora
  corso.js               la struttura: i livelli e, per ognuno, le sue linee
  lexicon.js             le parole (con la lezione in cui entrano) e le schede dei caratteri
  linea1.js … linea4.js  le 24 lezioni
  fondamenta.html        le 6 fermate della Linea 0
ref/                     gli elenchi ufficiali HSK usati come riferimento
build.js                 controlla i contenuti e genera docs/data/
strumenti/anteprima.js   server locale per provare il sito
licenze/                 licenze delle parti di terzi che non hanno già il testo accanto
```

## Lavorare sui contenuti

Serve [Node.js](https://nodejs.org) 18 o più recente.

```
npm install          # una volta sola
npm run build        # dopo ogni modifica in content/
npm run anteprima    # poi apri http://localhost:8080/cinesedazero/
```

Per cambiare solo l'aspetto o il comportamento (`docs/index.html`, `docs/assets/`) non serve il build: basta l'anteprima. Lo stile parte dal telefono; da 900 px compare il menu laterale e da 1100 px c'è il layout orizzontale (in `stile.css`, il blocco «Layout orizzontale»): mappa a tabellone con le linee affiancate, cartello della fermata fermo a sinistra, dialoghi e grammatica su due colonne, domanda e risposte fianco a fianco negli esercizi. La pagina aperta dal disco con un doppio clic non funziona, perché non può leggere i file in `data/`.

### Come si scrive il cinese

Il cinese si scrive a parole separate da spazi, e il pinyin lo mette il build: quello delle 300 parole viene dall'elenco ufficiale, quello delle frasi si compone da lì, compresi i cambi di tono di 不 e 一.

| Scrivi | Ottieni |
| --- | --- |
| `我 是 意大利+人。` | `+` unisce più parole in una sola: *Wǒ shì Yìdàlìrén.* |
| `星期+三`, `第+三` | *xīngqīsān*, *dì-sān* |
| `二十五`, `二〇二六` | i numeri si leggono da soli |
| `人民币{rénmínbì}` | pinyin scritto a mano, per una parola fuori dal lessico (`_` vale uno spazio) |
| `我 [是] 学生。` | negli esercizi di completamento, la parola da trovare |
| `[[你 好]]` | cinese dentro un testo italiano (grammatica, note, fondamenta) |
| `{{tratto 人 2}}` | solo in `fondamenta.html`: il disegno del secondo tratto di 人 |

La punteggiatura cinese si attacca alla parola che la precede. Una parola nuova si aggiunge in `lexicon.js` con la lezione in cui entra; un carattere nuovo vuole anche la sua scheda in `chars`.

### Aggiungere un livello

Il sito non sa quanti livelli ci sono: legge `docs/data/corso.json`, che il build scrive a partire da `content/corso.js`. Per il livello 2, e allo stesso modo per i successivi:

1. Metti in `ref/` l'elenco ufficiale delle parole (`hsk2.json`, stesso formato di `hsk1.json`) e, se vuoi il confronto, quello dei caratteri (`chars2.txt`).
2. Crea `content/hsk2/lexicon.js` come `content/lexicon.js`: `words` con le parole del livello e la lezione in cui entrano, `extra`, e `chars` con le schede dei soli caratteri nuovi.
3. Crea un file per ogni linea (`content/hsk2/linea5.js`, …) con le sue lezioni. Lezioni e linee si numerano di seguito per tutto il corso: il livello 2 comincia dalla lezione 25 e dalla linea 5. Ogni linea può avere quante lezioni vuoi.
4. Aggiungi il livello in `content/corso.js`, copiando la voce del livello 1 e cambiando nome e percorsi.
5. `npm run build`.

Nel sito compaiono da soli: le schede dei livelli sulla mappa, le linee nuove (i quattro colori dei toni si ripetono), una verifica per linea e una verifica finale per livello, le parole nel dizionario e nel ripasso. I tratti dei caratteri vanno in un file per livello (`tratti.json`, `tratti-2.json`, …), caricato solo quando serve. I progressi già salvati restano validi.

Due cose da sapere. Le frasi di un livello possono usare tutte le parole dei livelli precedenti, e una parola non può stare in due livelli: il build lo controlla. Tutte le lezioni stanno ancora in un solo file (`lezioni.json`, circa 280 KB per livello): con molti livelli converrà dividerlo e caricarlo a pezzi.

### Cosa controlla il build

Se uno di questi controlli fallisce, il build si ferma senza toccare `docs/data/` e dice dove guardare:

- tutte le parole dell'elenco ufficiale di ogni livello sono assegnate a una lezione di quel livello, una volta sola;
- ogni parola usata in una frase esiste nel lessico;
- una frase usa solo parole già introdotte fino a quella lezione;
- ogni parola nuova compare almeno una volta nella sua lezione;
- pinyin e caratteri di ogni parola si allineano sillaba per sillaba;
- le letture sono confrontate con un dizionario indipendente (pinyin-pro): le differenze escono come avvisi.

I due avvisi su 谁 (*shéi*) e 了 (*le*) sono attesi: il corso usa la lettura dell'elenco ufficiale.

## Stato del progetto

- I testi sono stati scritti con l'aiuto di un modello di intelligenza artificiale e passano i controlli automatici qui sopra, ma **non sono ancora stati riletti da un madrelingua**. Le segnalazioni sono benvenute: apri una issue.
- L'audio è la sintesi vocale del dispositivo, non una registrazione. Dove manca una voce cinese il corso funziona lo stesso, senza audio, e spiega come aggiungerla.
- I progressi stanno nel `localStorage` del browser. Safari cancella i dati dei siti che non si aprono per una settimana: per questo la pagina *Altro* consiglia di aggiungere il corso alla schermata Home o di tenere da parte il codice dei progressi.
- Il corso è indipendente: non è affiliato agli enti che organizzano l'esame HSK.

## Crediti e licenze

Il codice (`docs/index.html`, `docs/assets/app.js`, `docs/assets/stile.css`, `build.js`, `strumenti/`) è di Gabriele Vierti, con licenza MIT: vedi [`LICENSE`](LICENSE).

I testi del corso (`content/` e i file che ne derivano in `docs/data/`) sono di Gabriele Vierti, con licenza Creative Commons BY-NC-SA 4.0: vedi [`LICENSE-CONTENUTI`](LICENSE-CONTENUTI).

Le parti di terzi tengono la loro licenza:

| Parte | Dove | Licenza |
| --- | --- | --- |
| Tratti dei caratteri, dal progetto [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) (copyright 1999 Arphic Technology, 2016 Shaunak Kishore), presi dal pacchetto `hanzi-writer-data` | `docs/data/tratti.json` e gli otto tratti di base dentro `docs/data/fondamenta.json` | Arphic Public License: `licenze/ARPHIC-PUBLIC-LICENSE.txt`, e nel sito alla pagina dei crediti |
| [Hanzi Writer](https://chanind.github.io/hanzi-writer) 3.7.3 di David Chanin | `docs/assets/vendor/` | MIT, testo accanto al file |
| Font [Overpass](https://github.com/RedHatOfficial/Overpass), ridotto | `docs/assets/font/overpass.woff2` | SIL Open Font License 1.1, testo accanto al file |
| Font CdZ Pinyin, versione ridotta e rinominata di [Andika](https://software.sil.org/andika/) di SIL International | `docs/assets/font/pinyin-*.woff2` | SIL Open Font License 1.1, testo accanto al file; i dettagli in `docs/assets/font/LEGGIMI.txt` |
| Elenchi di parole e caratteri del Syllabus HSK, dalla copia aperta [ofou/hsk](https://github.com/ofou/hsk) | `ref/` | MIT: `licenze/MIT-ofou-hsk.txt` |

Per il solo build, non distribuiti con il sito: [pinyin-pro](https://github.com/zh-lx/pinyin-pro) (MIT) e [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data).
