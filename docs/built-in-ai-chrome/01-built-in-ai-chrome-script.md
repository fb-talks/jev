# 01 · Built-in AI in Chrome — script del talk

> **Cos'è questo file.** Il **copione** del talk: per ogni sezione cosa si dice (🎙️), cosa si vede (🖥️), quale animazione parte (🎬) e le note di montaggio (✂️), in ordine di slide. Le slide sono in [`slides/`](./slides/).

Questo file è anche la fonte delle **note dello speaker**: ogni slide (tasto N o bottone "Notes") mostra la sezione che contiene il suo link 🎬, quindi le note si modificano solo qui.

Legenda:
- 🎙️ **VOCE**: il parlato (in camera o fuori campo)
- 🖥️ **SCHERMO**: cosa si vede
- ✂️ note di montaggio

---

## 1. Apertura

### 00 · Copertina

🎬 **ANIMAZIONE**: [`slides/00-copertina.html`](./slides/00-copertina.html). A sinistra il titolo su due righe, "Built-in AI / in Chrome", lo speaker (Fabio Biondi) e il pulsante **Start**, che passa alla slide successiva. A destra l'essenza del talk: in una finestra del browser si scrive una chiamata alla Summarizer API, il modello (Gemini Nano) lavora dentro il browser e scrive il riassunto; sotto, "on-device · no server · works offline". Dura 10 s.

🎙️ **VOCE**:
> Slide da mostrare prima di iniziare il talk.

### 01 · Speaker

🎬 **ANIMAZIONE**: [`slides/01-speaker.html`](./slides/01-speaker.html). La foto in un cerchio rosa disegnato a mano, "Hi, I'm" con una freccia, il nome scritto a mano, poi Google Developer Expert · Freelance e le competenze (Web & AI, Speaker, Developer, Instructor). Dura 10 s.

🎙️ **VOCE**:
> Da scrivere.

---

## 2. Cos'è la built-in AI

Fonte: [Built-in AI, overview](https://developer.chrome.com/docs/ai/built-in/overview) (letta a novembre 2026, aggiornata dalla pagina il 26 maggio 2026). Slide statiche, senza animazione.

### 02 · Cos'è

🎬 **ANIMAZIONE**: [`slides/02-cos-e.html`](./slides/02-cos-e.html). Slide statica: la frase "AI-powered tasks that run inside the browser" e il percorso di una richiesta in quattro passi, dalla pagina alle API di Chrome, al modello locale, all'hardware del dispositivo, poi la risposta torna alla pagina.

🎙️ **VOCE**:
> Partiamo dall'idea. Chrome sta costruendo delle API della piattaforma web pensate per lavorare con modelli di AI che stanno **dentro il browser**.
> Significa che la nostra pagina può fare un riassunto, una traduzione o una correzione del testo senza che noi dobbiamo pubblicare, gestire o ospitare un modello.
> Il percorso è questo: la pagina chiama un'API, per esempio il Summarizer. Chrome passa la richiesta a un modello locale, che gira sull'hardware del dispositivo: GPU, NPU, oppure la CPU se non c'è altro. E la risposta torna alla pagina.
> Il browser si occupa di scaricare i modelli, aggiornarli e tenere conto di cosa può fare il dispositivo. Spazio su disco, memoria, costi dei server: non sono più un problema nostro.

### 02a · Modelli esperti e modello di base

🎬 **ANIMAZIONE**: [`slides/02a-modelli.html`](./slides/02a-modelli.html). Slide statica: a sinistra i modelli esperti (Translator, Language Detector), a destra il modello linguistico di base (Summarizer, Writer, Rewriter, Proofreader, Prompt).

🎙️ **VOCE**:
> Dietro queste API ci sono due tipi di modello.
> I **modelli esperti** fanno una cosa sola, e per questo la fanno bene: più prestazioni, più qualità, e requisiti hardware bassi. È il caso del Translator e del Language Detector.
> Poi c'è un **modello linguistico di base**, un modello di AI generativa pensato per girare in locale su desktop e portatili. Lo usano Summarizer, Writer, Rewriter e Proofreader, che prendono testo e restituiscono testo, e la Prompt API, che è anche multimodale.
> Il punto importante: il modello non lo scegliamo noi. Ogni API usa quello più adatto al compito.

✂️ La pagina parla di modelli "expert" e "foundation" e cita il fine tuning: migliora un compito senza scaricare un nuovo modello per ogni compito.

### 02b · Perché lato client

🎬 **ANIMAZIONE**: [`slides/02b-vantaggi.html`](./slides/02b-vantaggi.html). Slide statica: i quattro vantaggi dell'AI sul dispositivo (privacy, latenza, costi e accesso, offline).

🎙️ **VOCE**:
> Perché far girare l'AI sul dispositivo? La documentazione dà quattro motivi.
> **Privacy**: i dati sensibili vengono elaborati in locale, quindi possono restare sul dispositivo, anche in un'app con cifratura end-to-end.
> **Latenza**: niente andata e ritorno verso un server, l'esperienza è più reattiva e in alcuni casi il risultato è quasi istantaneo.
> **Costi e accesso**: una parte del lavoro la fa il dispositivo, quindi meno costi di inferenza e funzioni di AI per più utenti.
> **Offline**: le funzioni continuano a lavorare anche senza connessione, o con una connessione che va e viene.

### 02c · AI ibrida

🎬 **ANIMAZIONE**: [`slides/02c-ibrido.html`](./slides/02c-ibrido.html). Slide statica: dispositivo e server a confronto, i tre motivi per un approccio ibrido e Firebase AI Logic.

🎙️ **VOCE**:
> Questo non vuol dire che il server sparisce. Il server resta la scelta migliore per i modelli grandi, e funziona su più piattaforme e dispositivi.
> Per questo la documentazione suggerisce un approccio **ibrido**, per tre motivi.
> **Complessità**: le richieste semplici sul dispositivo, quelle complesse sul server.
> **Resilienza**: il server come scelta predefinita, il dispositivo quando la connessione cade.
> **Fallback**: non tutti i dispositivi ce la fanno. Alcuni modelli possono non essere disponibili, e i dispositivi più vecchi possono non avere i requisiti.
> Una soluzione già pronta è **Firebase AI Logic**: usa il modello locale quando può, e il cloud altrimenti.

✂️ La pagina (maggio 2026) dice ancora che la Prompt API è disponibile solo nelle estensioni di Chrome, e per questo consiglia l'ibrido con Firebase AI Logic. Non è più vero: verificato a novembre 2026 su Chrome 158, senza flag (in `chrome://flags` non ci sono più flag "Gemini Nano"), `LanguageModel` c'è su una normale pagina web e risponde "available". Firebase AI Logic resta valido come esempio di approccio ibrido.

### 02d · Le API

🎬 **ANIMAZIONE**: [`slides/02d-api.html`](./slides/02d-api.html). Slide statica: le API divise per uso (capire, scrivere, uso generico), i tre stadi (Chrome stable, origin trial, Early Preview Program) e la standardizzazione al W3C.

🎙️ **VOCE**:
> Le API sono pensate per compito, e si dividono bene in due famiglie.
> Quelle per **capire** i contenuti: riassumere, tradurre, classificare, riconoscere la lingua. Summarizer, Translator e Language Detector.
> Quelle per **scrivere**: aiuto alla scrittura, correzione, grammatica, riformulazione. Writer, Rewriter e Proofreader.
> E poi c'è la **Prompt API**, la più generica: i nostri prompt al modello linguistico, con testo, immagini e audio.
> Ogni API è in uno di tre stadi: stabile in Chrome, in origin trial, oppure disponibile solo a chi partecipa all'Early Preview Program.
> E non è una cosa solo di Chrome: Translator, Language Detector e Summarizer sono stati adottati dal gruppo di lavoro WebML del W3C, e Mozilla e WebKit sono stati invitati a esprimersi.

✂️ Lo stato di ogni singola API non è nella pagina di overview: va preso dalla lista delle API built-in prima di registrare.

---

## 3. Per iniziare

Fonte: [Get started with built-in AI](https://developer.chrome.com/docs/ai/get-started) (letta a novembre 2026). Slide statiche, senza animazione.

### 03 · Requisiti

🎬 **ANIMAZIONE**: [`slides/03-requisiti.html`](./slides/03-requisiti.html). Slide statica: sistema operativo, spazio su disco, GPU o CPU e rete richiesti dalle API sul modello di base, le lingue supportate e dove non funziona.

🎙️ **VOCE**:
> Prima di scrivere codice, vediamo cosa serve. Questi requisiti valgono per le API che usano il modello di base: Prompt, Summarizer, Writer, Rewriter e Proofreader.
> Il sistema operativo: Windows 10 o 11, macOS 13 o successivi, Linux, oppure ChromeOS ma solo sui Chromebook Plus.
> Lo spazio: almeno **22 GB liberi** sul disco dove sta il profilo di Chrome. Il modello è molto più piccolo, ma se lo spazio libero scende sotto i 10 GB il modello viene rimosso, e scaricato di nuovo quando torna lo spazio.
> L'hardware: una GPU con **più di 4 GB di VRAM**, oppure una CPU con almeno 16 GB di RAM e 4 core. Per l'audio nella Prompt API serve la GPU.
> La rete: serve una connessione illimitata, ma solo per il primo download. Quando usiamo il modello, nessun dato viene mandato a Google.
> Le lingue: da Chrome 149 inglese, spagnolo, giapponese, tedesco e francese, sia in ingresso sia in uscita.
> Niente Android e niente iOS. Translator e Language Detector, invece, funzionano su Chrome desktop.

### 03a · Il modello è pronto?

🎬 **ANIMAZIONE**: [`slides/03a-download.html`](./slides/03a-download.html). Slide statica: a sinistra la chiamata `LanguageModel.availability()` con le opzioni, a destra i quattro valori che può restituire.

🧪 **DEMO**: [`/built-in-ai/demo1`](http://localhost:3100/built-in-ai/demo1): availability() per Summarizer e Prompt API, con i quattro stati. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Il modello non è nel browser fin dall'inizio: si scarica **la prima volta** che un utente usa l'API.
> Per questo, prima di tutto, chiediamo se è disponibile con `availability()`. Risponde con uno di quattro valori.
> **unavailable**: il dispositivo non lo supporta, o non supporta le opzioni che abbiamo chiesto. Magari non ha abbastanza potenza o spazio.
> **downloadable**: serve un download. E in questo caso, per avviarlo, può servire che l'utente abbia interagito con la pagina.
> **downloading**: il download è in corso, bisogna aspettare che finisca.
> **available**: tutto pronto, possiamo creare la sessione subito.
> Alcune API vogliono sapere in anticipo cosa useremo. Nell'esempio, la Prompt API: testo in inglese e giapponese più un'immagine in ingresso, testo in inglese in uscita.

✂️ Se ricarico la pagina durante il download, il download **non riparte**: lo gestisce Chrome, non la pagina, e lo stato resta "downloading". Riparte da 0 solo la barra: ogni nuova `create()` ha il suo `monitor`, e i suoi eventi `downloadprogress` vanno sempre da 0 a 1 e misurano solo la parte che manca (la pagina non può sapere quanto del modello c'era già). Lo stato reale è in `chrome://on-device-internals`. Da dire anche a voce: "se ricarico, il download continua: è il browser a gestirlo, non la mia app". Demo: `/built-in-ai/demo2`.

### 03b · Attivazione dell'utente

🎬 **ANIMAZIONE**: [`slides/03b-attivazione.html`](./slides/03b-attivazione.html). Slide statica: il controllo `navigator.userActivation.isActive` prima di `create()`, e l'esempio del pulsante "Summarize".

🧪 **DEMO**: [`/built-in-ai/demo2`](http://localhost:3100/built-in-ai/demo2): userActivation dal vivo e create() al click, con la barra del download. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Se lo stato è downloadable o downloading, c'è una regola: l'utente deve **interagire con la pagina** prima che `create()` possa partire.
> Lo controlliamo con `navigator.userActivation.isActive`.
> Nella pratica: un pulsante "Riassumi" che, quando viene cliccato, chiama `Summarizer.create()`. Oppure la creazione parte quando l'utente preme un tasto.
> Il senso è semplice: nessun download da diversi gigabyte parte senza che l'utente abbia fatto qualcosa.

### 03c · Strumenti e problemi

🎬 **ANIMAZIONE**: [`slides/03c-debug.html`](./slides/03c-debug.html). Slide statica: i quattro passi quando l'API non funziona su localhost, e gli strumenti da tenere a portata di mano.

🎙️ **VOCE**:
> E se su localhost non funziona? La guida dà quattro passi.
> Riavviare Chrome. Aprire `chrome://on-device-internals`. Nella scheda **Broker State**, controllare se ci sono errori. E nella console di DevTools lanciare `LanguageModel.availability()`: deve rispondere "available". Se serve, aspettiamo e riproviamo: il download potrebbe essere ancora in corso.
> Tre strumenti da tenere a portata di mano. `chrome://on-device-internals`, che ci dice lo stato del modello e anche la sua dimensione esatta. **Web AI Studio**, un'estensione per DevTools che tiene traccia dei modelli, ispeziona le API e controlla se l'hardware è adatto. E il **People + AI Guidebook** di Google, che la documentazione consiglia di leggere prima di costruire qualcosa con l'AI generativa.

---

## 4. Le API, una per una

Fonte: [Built-in AI APIs](https://developer.chrome.com/docs/ai/built-in-apis) (letta a novembre 2026; la pagina dice "aggiornata il 12 settembre 2025", ma la tabella cita già Chrome 148). Slide statica.

### 04 · Lo stato delle API

🎬 **ANIMAZIONE**: [`slides/04-stato-api.html`](./slides/04-stato-api.html). Slide statica: la tabella delle sette API, cosa fanno e in che stato sono sul web e nelle estensioni; Summarizer evidenziato, perché è la prossima.

🎙️ **VOCE**:
> Prima di entrare nelle singole API, vediamo a che punto sono.
> Translator, Language Detector e Summarizer sono stabili da Chrome 138, sia nelle pagine web sia nelle estensioni.
> Writer, Rewriter e Proofreader sono ancora in **developer trial**.
> La Prompt API è stabile nelle estensioni da Chrome 138 e sul web da Chrome 148. I parametri di sampling, invece, sono in origin trial sul web.
> Due cose utili. Se usate TypeScript, i tipi di tutte queste API sono nel pacchetto `@types/dom-chromium-ai`. E l'Early Preview Program serve solo per le API sperimentali: per quelle stabili e per gli origin trial non bisogna iscriversi.
> Partiamo da una delle API stabili: il **Summarizer**.

✂️ La pagina non è coerente sulla Prompt API: il testo dice "stabile da Chrome 138, solo per le estensioni", la tabella dice Chrome 148 per il web. Ha ragione la tabella: verificato a novembre 2026 su Chrome 158 senza flag, `LanguageModel` è disponibile su una pagina web. Per il Proofreader il testo dice "origin trial" e la tabella "Developer trial": ancora da verificare.

---

## 5. Summarizer API

Fonti: [Summarizer API](https://developer.chrome.com/docs/ai/summarizer-api) (aggiornata il 30 luglio 2025) e [Scale summarization](https://developer.chrome.com/docs/ai/scale-summarization) (aggiornata il 28 maggio 2025). Slide statiche.

### 05 · Summarizer API

🎬 **ANIMAZIONE**: [`slides/05-summarizer.html`](./slides/05-summarizer.html). Slide statica: cosa fa, i casi d'uso, i browser che la supportano e i quattro tipi di riassunto.

🎙️ **VOCE**:
> Il Summarizer fa una cosa sola: prende un testo lungo, un articolo, un documento o una conversazione, e ne restituisce un riassunto.
> Gli usi che suggerisce la documentazione: i punti chiave di un articolo o di una chat, un titolo per un articolo, un riassunto breve di un testo lungo, o il teaser di un libro partendo da una recensione.
> È stabile da Chrome 138, e c'è anche in Edge 138. Firefox e Safari, per ora, no.
> Usa il modello di base, quindi valgono i requisiti che abbiamo visto: solo desktop, con abbastanza spazio, memoria e GPU.
> E può produrre quattro tipi di riassunto: key-points, tldr, teaser e headline. Li vediamo tra poco.

### 05a · Controllo, download, creazione

🎬 **ANIMAZIONE**: [`slides/05a-create.html`](./slides/05a-create.html). Slide statica: il codice completo, dal controllo `'Summarizer' in self` a `create()` con il progresso del download, e i tre passi a destra.

🧪 **DEMO**: [`/built-in-ai/demo3`](http://localhost:3100/built-in-ai/demo3): i passi uno dopo l'altro, con il download e un primo riassunto. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Ecco il codice per partire, in tre passi.
> Primo: l'API c'è? Basta controllare `'Summarizer' in self`.
> Secondo: il modello è pronto? `Summarizer.availability()` ci dice se non è disponibile, se va scaricato, se si sta scaricando o se è pronto. Se è "unavailable", ci fermiamo.
> Terzo: creiamo il summarizer con `create()`. Se il modello va scaricato, il download parte qui, e per questo controlliamo prima `navigator.userActivation.isActive`: serve un gesto dell'utente.
> Con l'opzione `monitor` ascoltiamo l'evento `downloadprogress`: `e.loaded` va da 0 a 1, e lo usiamo per mostrare all'utente a che punto è il download.

✂️ Il codice in slide unisce i frammenti della pagina (feature detection, availability, user activation, monitor) in un unico blocco.

### 05b · Le opzioni di create()

🎬 **ANIMAZIONE**: [`slides/05b-opzioni.html`](./slides/05b-opzioni.html). Slide statica: una chiamata a `create()` con tutte le opzioni, e a destra la tabella dei valori, con il default in rosa.

🧪 **DEMO**: [`/built-in-ai/demo4`](http://localhost:3100/built-in-ai/demo4): type, length, format, preference e sharedContext sullo stesso testo. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> `create()` accetta alcune opzioni che decidono come sarà il riassunto.
> `sharedContext` è un testo che aiuta tutti i riassunti di questo summarizer, per esempio "questo è un articolo scientifico".
> `type` è il tipo di riassunto: key-points, che è il default, tldr, teaser o headline.
> `format` è markdown, il default, oppure testo semplice.
> `length` è short, il default, medium o long. Cosa significhi dipende dal tipo, e lo vediamo nella prossima slide.
> E `preference`: auto, che bilancia, speed, che punta sulla velocità ma può essere meno preciso, o capability, che punta sulla qualità ma può essere più lento.
> Una cosa importante: le opzioni non si cambiano dopo la creazione. Se ne serve un'altra, si crea un nuovo summarizer.

### 05c · Tipi e lunghezze

🎬 **ANIMAZIONE**: [`slides/05c-tipi.html`](./slides/05c-tipi.html). Slide statica: la tabella della documentazione, i quattro tipi per tre lunghezze.

🧪 **DEMO**: [`/built-in-ai/demo4`](http://localhost:3100/built-in-ai/demo4): la stessa demo della 05b: cambiando type e length si vede il massimo atteso. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Ecco cosa significano tipo e lunghezza insieme.
> **tldr** è un riassunto breve e diretto, per chi ha fretta: una, tre o cinque frasi.
> **teaser** punta sulle parti più interessanti, per invogliare a leggere: anche qui una, tre o cinque frasi.
> **key-points**, il default, estrae i punti più importanti come elenco puntato: tre, cinque o sette punti.
> **headline** è il punto principale in una frase sola, come il titolo di un articolo: dodici, diciassette o ventidue parole.
> Sono valori massimi: a volte il risultato è più corto.

### 05d · summarize() e summarizeStreaming()

🎬 **ANIMAZIONE**: [`slides/05d-summarize.html`](./slides/05d-summarize.html). Slide statica: a sinistra `summarize()`, che restituisce tutto il riassunto, a destra `summarizeStreaming()` con il ciclo `for await`; sotto il consiglio sull'input.

🧪 **DEMO**: [`/built-in-ai/demo5`](http://localhost:3100/built-in-ai/demo5): summarize() e summarizeStreaming() fianco a fianco, con i tempi. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Per ottenere il riassunto ci sono due modi.
> `summarize()` restituisce tutto il riassunto quando è pronto. Il primo argomento è il testo, il secondo un oggetto con un `context`: un'informazione in più per questa singola chiamata, per esempio "per un pubblico tecnico".
> `summarizeStreaming()` invece restituisce uno stream: con un `for await` riceviamo il testo pezzo per pezzo, mentre viene scritto. È quello che vogliamo in un'interfaccia, per non far aspettare l'utente.
> Un consiglio della documentazione: puliamo l'input. Usiamo `innerText`, che contiene solo il testo visibile, e non l'HTML con tutto il markup.
> E ricordiamo la differenza: `context` vale per una chiamata, `sharedContext` per tutto il summarizer.

✂️ L'esempio della pagina usa `innerHTML`, mentre il suo consiglio è `innerText`: in slide c'è `innerText`. Il metodo si chiama `summarizeStreaming()`.

### 05e · Le lingue

🎬 **ANIMAZIONE**: [`slides/05e-lingue.html`](./slides/05e-lingue.html). Slide statica: `create()` con le opzioni sulle lingue (l'esempio del giornale multilingue) e le cinque lingue supportate.

🧪 **DEMO**: [`/built-in-ai/demo6`](http://localhost:3100/built-in-ai/demo6): lingue in ingresso e in uscita, italiano compreso per vedere il rifiuto. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Il Summarizer oggi supporta cinque lingue: inglese, giapponese, spagnolo, tedesco e francese. Altre sono in sviluppo.
> Conviene dichiarare le lingue quando lo creiamo. `expectedInputLanguages` sono le lingue dei testi in ingresso, `outputLanguage` la lingua del riassunto, `expectedContextLanguages` la lingua del contesto.
> Nell'esempio della documentazione: un giornale multilingue, articoli in inglese, giapponese e spagnolo, e i lettori vogliono il riassunto in spagnolo.
> Il vantaggio è che il browser rifiuta subito le combinazioni non supportate, invece di darci un risultato sbagliato.

✂️ L'italiano non è tra le lingue supportate.

### 05f · Dove funziona

🎬 **ANIMAZIONE**: [`slides/05f-dove.html`](./slides/05f-dove.html). Slide statica: finestre principali e iframe dello stesso origin, iframe di altri origin con `allow="summarizer"`, niente Web Worker, e il playground.

🎙️ **VOCE**:
> Dove possiamo usarlo? Di default nelle finestre principali e negli iframe dello stesso origin.
> Per un iframe di un altro origin bisogna permetterlo in modo esplicito, con l'attributo `allow="summarizer"` sull'iframe.
> Nei Web Worker, per ora, non è disponibile: controllare la Permissions Policy per ogni worker è troppo complesso.
> E per provarlo senza scrivere codice c'è il **Summarizer API Playground** su chrome.dev.

### 05g · Testi troppo lunghi

🎬 **ANIMAZIONE**: [`slides/05g-testi-lunghi.html`](./slides/05g-testi-lunghi.html). Slide statica: il problema della finestra di contesto e la tecnica del "riassunto dei riassunti" in quattro passi, con l'esempio della RFC.

🎙️ **VOCE**:
> E se il testo è troppo lungo? Un modello sul dispositivo legge alcune migliaia di token alla volta; un modello sul server arriva a un milione. Un documento lungo non ci sta in una volta sola.
> La soluzione che propone Chrome è il **riassunto dei riassunti**.
> Uno: dividiamo il testo in pezzi, possibilmente dove cambia argomento, mai a metà di una frase. Nell'esempio, pezzi da 3000 caratteri, circa 750 token, con un po' di sovrapposizione tra un pezzo e l'altro, così ognuno conserva un po' del contesto precedente.
> Due: riassumiamo ogni pezzo, con tipo tldr, lunghezza long e testo semplice.
> Tre: uniamo i riassunti, uno dopo l'altro.
> Quattro: se il risultato è ancora più lungo di 3000 caratteri, lo riassumiamo di nuovo, finché non resta un riassunto solo.
> Nell'esempio della pagina, una RFC di oltre 110 mila caratteri diventa un riassunto di 309.
> Per dividere il testo la pagina usa il Recursive Text Splitter di LangChain.js. Oggi la dimensione dei pezzi conviene calcolarla con `inputQuota` e `measureInputUsage()`, che ci dicono quanti token possiamo usare.

✂️ La pagina non contiene codice: il sorgente completo è nel repo GoogleChromeLabs/web-ai-demos, cartella `summary-of-summaries`.

### 05h · Il prezzo

🎬 **ANIMAZIONE**: [`slides/05h-costi.html`](./slides/05h-costi.html). Slide statica: i tre compromessi della tecnica (precisione, tempo, numero di chiamate), la demo e il codice.

🎙️ **VOCE**:
> Questa tecnica ha un prezzo, e la documentazione lo dice chiaramente.
> **Precisione**: ogni giro riassume un riassunto, quindi ci si allontana dal testo originale, e il risultato può diventare troppo superficiale per essere utile.
> **Tempo**: ogni riassunto richiede tempo, e un testo grande può richiedere diversi minuti.
> **Chiamate**: non sappiamo in anticipo quante volte girerà il summarizer.
> Se volete vederla in azione, c'è la demo "summary of summaries" su chrome.dev, e il codice è su GitHub, nel repo web-ai-demos di Google Chrome Labs.

---

## 6. Translator API

Fonte: [Translator API](https://developer.chrome.com/docs/ai/translator-api) (aggiornata il 20 maggio 2025). Slide statiche.

### 06 · Translator API

🎬 **ANIMAZIONE**: [`slides/06-translator.html`](./slides/06-translator.html). Slide statica: cosa fa, il modello esperto con i pacchetti lingua, dove funziona e le 39 lingue della documentazione (italiano evidenziato).

🎙️ **VOCE**:
> Seconda API: il **Translator**. Traduce un testo da una lingua all'altra, sul dispositivo: un messaggio non deve uscire dal computer per essere tradotto. Pensiamo a una chat di supporto: il cliente scrive nella sua lingua, l'operatore legge nella sua.
> Qui non c'è il modello linguistico di base, ma un **modello esperto**, addestrato solo per tradurre. Le lingue arrivano come **pacchetti**, una specie di dizionario per lingua, scaricati quando servono.
> È stabile da Chrome 138, c'è anche in Edge, ma solo su desktop: non funziona sui dispositivi mobili. Firefox e Safari, per ora, no.
> Le lingue sono 39, e questa volta c'è anche l'**italiano**. La lista è specifica di Chrome e può cambiare.

### 06a · Coppia, creazione, traduzione

🎬 **ANIMAZIONE**: [`slides/06a-translator-codice.html`](./slides/06a-translator-codice.html). Slide statica: il codice dalla feature detection a `translate()`, e a destra codici BCP 47, privacy delle coppie e attivazione dell'utente.

🧪 **DEMO**: [`/built-in-ai/demo7`](http://localhost:3100/built-in-ai/demo7): scegli la coppia di lingue, `availability()`, il download del pacchetto, `translate()` e `translateStreaming()`. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Lo schema è lo stesso del Summarizer, con una differenza: si lavora per **coppia di lingue**. Lingua di partenza e lingua di arrivo, con i codici BCP 47: "en", "fr", "it".
> `Translator.availability()` ci dice se quella coppia è pronta. `create()` crea il traduttore, scaricando il pacchetto se serve, e con `monitor` seguiamo il download. Poi `translate()`, e il testo arriva tradotto.
> Un dettaglio interessante sulla privacy: ogni coppia risponde "downloadable" finché un sito non crea un traduttore per quella coppia. Così una pagina non può scoprire quali lingue avete già sul computer, che direbbe qualcosa su di voi.
> E come per il Summarizer, il download parte solo dopo un gesto dell'utente.

### 06b · Testi lunghi, uno alla volta

🎬 **ANIMAZIONE**: [`slides/06b-translator-stream.html`](./slides/06b-translator-stream.html). Slide statica: `translateStreaming()`, le traduzioni in sequenza, gli iframe con `allow="translator"`, niente Web Worker, e il playground.

🎙️ **VOCE**:
> Per i testi lunghi c'è `translateStreaming()`: con un `for await` riceviamo la traduzione mentre viene scritta.
> Attenzione a una cosa: le traduzioni sono **in sequenza**. Una traduzione aspetta che finiscano quelle prima. Per un testo lungo conviene dividerlo in pezzi e mostrare all'utente che stiamo lavorando.
> Per il resto, stesse regole del Summarizer: iframe di altri origin solo con `allow="translator"`, niente Web Worker.
> E per provarlo c'è il playground di Translator e Language Detector su chrome.dev.

---

## 7. Language Detector API

Fonte: [Language Detector API](https://developer.chrome.com/docs/ai/language-detection) (aggiornata il 20 maggio 2025). Slide statiche.

### 07 · Language Detector API

🎬 **ANIMAZIONE**: [`slides/07-language-detector.html`](./slides/07-language-detector.html). Slide statica: cosa fa, i casi d'uso e il modello, piccolissimo.

🎙️ **VOCE**:
> Terza API, la più piccola: il **Language Detector**. Gli diamo un testo e ci dice in che lingua è, con una lista di lingue in ordine, ognuna con la sua probabilità.
> Di solito serve prima di qualcos'altro. Prima di tradurre, per sapere la lingua di partenza. Per caricare il modello giusto per una lingua. Per etichettare i contenuti, come fa un social network. O per adattare l'interfaccia, per esempio su un sito belga, francese o olandese.
> Il modello è addestrato solo per riconoscere le lingue ed è **molto piccolo**. Anzi, potrebbe essere già sul vostro computer, perché lo usano anche altre funzioni di Chrome. Anche questo: Chrome 138, solo desktop.

### 07a · detect()

🎬 **ANIMAZIONE**: [`slides/07a-detect.html`](./slides/07a-detect.html). Slide statica: `create()` e `detect()`, il risultato della documentazione ("de" 0.9994) e l'avviso sui testi corti.

🧪 **DEMO**: [`/built-in-ai/demo8`](http://localhost:3100/built-in-ai/demo8): scrivi un testo o scegli un esempio, le prime cinque lingue con la confidenza e una soglia regolabile. Da `npm run dev`.

🎙️ **VOCE**:
> L'uso è semplicissimo: `create()`, poi `detect()` con il testo.
> Il risultato è una lista, in ordine dalla lingua più probabile alla meno probabile. Per "Hallo und herzlich willkommen!" la prima è il tedesco, con 0.9994; poi inglese e olandese, con valori vicini a zero.
> Il problema sono i **testi corti**. Una parola sola, o una frase brevissima, non bastano per essere sicuri. La documentazione dice: guardate la confidenza, e sotto una soglia rispondete "non lo so".

✂️ Nella demo 8, "Gift" è il caso perfetto: esiste in inglese e in tedesco, e il detector dà inglese 0.57 e tedesco 0.15 (Chrome 158, novembre 2026). Con la soglia a 0.70 la risposta è "unknown".

### 07b · Riconosci, poi traduci

🎬 **ANIMAZIONE**: [`slides/07b-insieme.html`](./slides/07b-insieme.html). Slide statica: le due API insieme, la lingua riconosciuta diventa la `sourceLanguage` del traduttore, con la soglia.

🧪 **DEMO**: [`/built-in-ai/demo9`](http://localhost:3100/built-in-ai/demo9): una casella di supporto in sette lingue, tradotta in italiano; "Thanks" resta sotto la soglia. Da `npm run dev`.

🎙️ **VOCE**:
> E adesso mettiamole insieme. Riconosciamo la lingua, controlliamo che il detector sia abbastanza sicuro, e la lingua trovata diventa la lingua di partenza del traduttore.
> Il risultato: una chat di supporto in qualsiasi lingua, tradotta in italiano, con due modelli esperti e **nessun server**.

✂️ Il codice della slide è nostro: le due pagine dicono solo di riconoscere la lingua prima di tradurre.

✂️ Da mostrare nella demo 9: un click vale come gesto dell'utente solo per pochi secondi. Se dopo il click la pagina crea i traduttori uno alla volta, a un certo punto Chrome rifiuta il download di un nuovo pacchetto lingua (`NotAllowedError`). Per questo la demo riconosce tutte le lingue subito, fa partire tutti i traduttori insieme, e per un pacchetto rifiutato mostra un pulsante "Download": un nuovo click, un nuovo gesto. Nella prova di novembre 2026 giapponese e portoghese hanno chiesto il click, le altre lingue no. "Thanks" esce come inglese 0.64, sotto la soglia.

---

## 8. Writer e Rewriter API

Fonti: [Writer API](https://developer.chrome.com/docs/ai/writer-api) e [Rewriter API](https://developer.chrome.com/docs/ai/rewriter-api) (pubblicate il 22 ottobre 2025). Slide statiche.

### 08 · Writer API

🎬 **ANIMAZIONE**: [`slides/08-writer.html`](./slides/08-writer.html). Slide statica: cosa fa, `create()` con tono, formato e lunghezza, `write()` con il contesto, e il risultato su Chrome 158.

🧪 **DEMO**: [`/built-in-ai/demo10`](http://localhost:3100/built-in-ai/demo10): un compito e i fatti come contesto, con tono, formato e lunghezza, scritto in streaming. Da `npm run dev`.

🎙️ **VOCE**:
> Il **Writer** scrive un testo nuovo a partire da un compito: una recensione, un post, un'email, o una richiesta di supporto scritta meglio.
> Gli diamo il compito, "una richiesta alla mia banca per attivare i bonifici", e il contesto, "sono cliente da tanti anni". E scegliamo tono, formato e lunghezza: formale, neutro o informale; markdown o testo semplice; corto, medio o lungo.
> Il risultato è una vera email, pronta da rivedere e inviare.

### 08a · Rewriter API

🎬 **ANIMAZIONE**: [`slides/08a-rewriter.html`](./slides/08a-rewriter.html). Slide statica: cosa fa, `create()` con le opzioni, `rewrite()` con il contesto, e un prima/dopo su Chrome 158.

🧪 **DEMO**: [`/built-in-ai/demo11`](http://localhost:3100/built-in-ai/demo11): un messaggio scortese riscritto con opzioni diverse, i risultati uno sopra l'altro. Da `npm run dev`.

🎙️ **VOCE**:
> Il **Rewriter** invece parte da un testo che c'è già e lo riscrive: più formale o più informale, più corto o più lungo, o semplicemente ripulito.
> Pensiamo a un messaggio di supporto scritto di fretta: "hey, l'app continua a crashare quando carico le foto, sistemate asap!!". Con tono "more-formal" diventa un messaggio educato e chiaro, che dice la stessa cosa.
> La documentazione suggerisce anche di usarlo per togliere il linguaggio tossico dalle recensioni, mantenendo il contenuto.

### 08b · Stato, streaming e stop

🎬 **ANIMAZIONE**: [`slides/08b-writer-stato.html`](./slides/08b-writer-stato.html). Slide statica: lo stato secondo le pagine (developer trial, origin trial, flag), quello che abbiamo trovato su Chrome 158, streaming, `AbortController`, `destroy()` e iframe.

🎙️ **VOCE**:
> Una cosa importante sullo stato. Le pagine dicono che Writer e Rewriter sono in "developer trial": per usarli in locale bisognerebbe attivare i flag, e in produzione c'è un origin trial da Chrome 137 a 148.
> E su Chrome 158, a novembre 2026, è ancora così: in un profilo pulito `Writer` e `Rewriter` non ci sono. Bisogna attivare i flag, o iscrivere il sito all'origin trial. Per questo controllate sempre con `'Writer' in self`, e prevedete un'alternativa.
> Per il resto, lo schema è quello che conosciamo: la versione in streaming, `writeStreaming()` e `rewriteStreaming()`, un `AbortController` per fermare e `destroy()` per liberare la memoria. E negli iframe serve `allow="writer"` o `allow="rewriter"`.

✂️ Verificato su Chrome 158 (novembre 2026): in un profilo pulito (`npm run chrome:zero`) Writer, Rewriter e Proofreader non ci sono; servono `chrome://flags/#writer-api`, `#rewriter-api`, `#proofreader-api` su Enabled. Nel Chrome principale invece funzionavano: o per un flag attivato in passato, o per una sperimentazione di Chrome (field trial) che le accende per una parte degli utenti, con il flag su "Default". In ogni caso non sono garantite per tutti. Da verificare nel profilo pulito anche la Prompt API, che secondo la pagina è stabile sul web da Chrome 148.

---

## 9. Proofreader API

Fonte: [Proofreader API](https://developer.chrome.com/docs/ai/proofreader-api) (pubblicata il 12 settembre 2025). Slide statiche.

### 09 · Proofreader API

🎬 **ANIMAZIONE**: [`slides/09-proofreader.html`](./slides/09-proofreader.html). Slide statica: le tre funzioni (correzione, etichette, spiegazione), i casi d'uso e lo stato.

🎙️ **VOCE**:
> Ultima API: il **Proofreader**. Corregge grammatica, ortografia e punteggiatura, prima che l'utente prema "invia": un messaggio in un forum, un commento, un'email, o degli appunti mentre li scriviamo.
> L'idea prevede tre funzioni: la correzione, un'etichetta con il tipo di errore, e una spiegazione. Per ora però le etichette e le spiegazioni non sono supportate: abbiamo la correzione.
> Anche qui siamo in developer trial: per provarlo in locale si attiva il flag `proofreader-api`, in produzione c'è l'origin trial. Al primo uso scarica un suo modello, a parte.

### 09a · proofread() e le correzioni

🎬 **ANIMAZIONE**: [`slides/09a-proofread.html`](./slides/09a-proofread.html). Slide statica: `create()` e `proofread()`, il risultato (`correctedInput` e `corrections`) e gli errori evidenziati.

🧪 **DEMO**: [`/built-in-ai/demo12`](http://localhost:3100/built-in-ai/demo12): un testo con errori, evidenziati nel testo, e la versione corretta. Da `npm run dev`; la prima volta scarica il modello del Proofreader.

🎙️ **VOCE**:
> Il codice è semplice: creiamo il proofreader dicendo la lingua, e chiamiamo `proofread()` con il testo.
> Il risultato ha due parti. `correctedInput` è il testo tutto corretto, pronto per sostituire quello dell'utente. E `corrections` è l'elenco degli errori, ognuno con la posizione di inizio e di fine.
> Con quelle posizioni evidenziamo gli errori nell'interfaccia, come fa un correttore ortografico. Nell'esempio: "I seen him" diventa "I saw him", e "two loafs" diventa "two loaves".

✂️ Su Chrome 158 ogni correzione ha anche il campo `correction`, con il testo giusto, che la pagina non cita: per esempio "tomorow" → "tomorrow". Nella demo 12 lo si vede passando il mouse sugli errori. Il primo uso ha scaricato il modello del Proofreader (in circa 20 secondi nella prova).

---

## 10. Prompt API

Fonte: [Prompt API](https://developer.chrome.com/docs/ai/prompt-api) (aggiornata il 21 ottobre 2026). Slide statiche. Valori misurati su Chrome 158, novembre 2026.

### 10 · Prompt API

🎬 **ANIMAZIONE**: [`slides/10-prompt.html`](./slides/10-prompt.html). Slide statica: le altre API fanno un lavoro solo, la Prompt API tutto il resto; i casi d'uso della pagina, lo stato (web Chrome 148, estensioni 138) e la finestra di contesto.

🎙️ **VOCE**:
> Fin qui abbiamo visto API costruite per un compito preciso: riassumere, tradurre, riconoscere la lingua, scrivere, riscrivere, correggere. Ognuna fa **un lavoro solo**. La **Prompt API** è per tutto il resto: i nostri prompt, direttamente a Gemini Nano, nel browser.
> Serve quando nessuna API specifica fa al caso nostro: una ricerca intelligente nel contenuto della pagina, un feed di notizie classificato per argomento, dei filtri personalizzati. Nelle estensioni, per esempio, creare eventi di calendario o estrarre contatti da una pagina.
> È stabile sul web da Chrome 148, e nelle estensioni da prima, da Chrome 138. Accetta testo, immagini e audio in ingresso, e restituisce testo.
> Un numero da tenere a mente: la finestra di contesto. Su Chrome 158 la sessione ci dice 9.216 token. Non è tantissimo: è un modello piccolo, pensato per compiti mirati.

### 10a · Una sessione

🎬 **ANIMAZIONE**: [`slides/10a-prompt-sessione.html`](./slides/10a-prompt-sessione.html). Slide statica: `create()` con il system prompt e `samplingMode`, poi `prompt()` e `promptStreaming()`.

🧪 **DEMO**: [`/built-in-ai/demo13`](http://localhost:3100/built-in-ai/demo13): una chat con un system prompt e un samplingMode, le risposte in streaming e la finestra di contesto che si riempie. Da `npm run dev`.

🎙️ **VOCE**:
> Con la Prompt API lavoriamo con una **sessione**. La creiamo con `LanguageModel.create()`, e con `initialPrompts` le diamo un messaggio di sistema: chi è, come deve rispondere.
> Sul web scegliamo anche quanto deve essere creativo, con `samplingMode`: da "most-predictable" a "most-creative", e "balanced" in mezzo. I vecchi parametri `topK` e `temperature` restano solo nelle estensioni.
> Poi `prompt()` per avere tutta la risposta, o `promptStreaming()` per riceverla mentre viene scritta. Una domanda semplice come "qual è la capitale d'Italia?" torna in circa 150 millisecondi.
> E la sessione ha memoria: i messaggi successivi conoscono quelli precedenti.

✂️ Nella demo 13 il system prompt "pirata" rende bene l'idea: stessa domanda, risposta da pirata. Il contatore sotto la chat mostra quanti token della finestra sono usati.

### 10b · Output strutturato

🎬 **ANIMAZIONE**: [`slides/10b-prompt-json.html`](./slides/10b-prompt-json.html). Slide statica: uno schema JSON come `responseConstraint` e la risposta, sempre JSON valido.

🧪 **DEMO**: [`/built-in-ai/demo14`](http://localhost:3100/built-in-ai/demo14): cinque recensioni classificate in JSON (prodotto, sentimento, stelle, problema) con uno schema. Da `npm run dev`.

🎙️ **VOCE**:
> Questa è la funzione che preferisco. Con `responseConstraint` passiamo uno **schema JSON**, e il modello è obbligato a rispondere con un JSON che lo rispetta.
> Niente più "rispondimi in JSON, per favore" e poi un parsing che fallisce: `JSON.parse` funziona sempre, e i valori sono solo quelli permessi dallo schema.
> Nell'esempio chiediamo se una recensione parla di ceramica e con che tono, e la risposta è un oggetto: pottery true, sentiment negative.
> Una nota: lo schema viene mandato al modello, quindi consuma token. Con `omitResponseConstraintInput` possiamo non mandarlo, ma allora il formato va descritto nel prompt.

✂️ Nella demo 14 ogni recensione usa `clone()` della sessione: riparte dal system prompt, senza le recensioni precedenti nel contesto. Tempi su Chrome 158: da 0,7 a 1,4 secondi per recensione.

### 10c · Immagini e audio

🎬 **ANIMAZIONE**: [`slides/10c-prompt-immagini.html`](./slides/10c-prompt-immagini.html). Slide statica: `expectedInputs` con le immagini, il messaggio con testo e immagine, i tipi accettati e `append()`.

🧪 **DEMO**: [`/built-in-ai/demo15`](http://localhost:3100/built-in-ai/demo15): una foto e una domanda; anche una foto caricata da voi. Da `npm run dev`.

🎙️ **VOCE**:
> La Prompt API è **multimodale**. Quando creiamo la sessione diciamo che ci aspettiamo anche immagini, e poi nel messaggio mettiamo un pezzo di testo e un'immagine.
> L'immagine può essere quasi qualsiasi cosa: un elemento img, un canvas, un Blob, un frame video. L'audio funziona allo stesso modo, ma serve una GPU.
> E con `append()` possiamo aggiungere contenuti alla sessione senza fare ancora una domanda: utile per preparare un'immagine prima di interrogare il modello.

✂️ Nella demo 15, con la foto del cane e "What breed is this dog?", su Chrome 158 la risposta è "Black Labrador Retriever", con le motivazioni, in circa 3,8 secondi. L'immagine non lascia il computer.

### 10d · La sessione e il contesto

🎬 **ANIMAZIONE**: [`slides/10d-prompt-contesto.html`](./slides/10d-prompt-contesto.html). Slide statica: `contextUsage` e `contextWindow`, `contextoverflow`, `clone()`, `destroy()`, `AbortController`, iframe e worker.

🎙️ **VOCE**:
> La sessione ha una memoria limitata. `contextUsage` ci dice quanti token abbiamo usato, `contextWindow` quanti ne abbiamo in tutto.
> Quando si riempie, scatta l'evento `contextoverflow`: le coppie domanda-risposta più vecchie vengono tolte, il system prompt resta. Se una singola richiesta è troppo grande, arriva un `QuotaExceededError`.
> Creare una sessione è lento, quindi conviene riusarla. Con `clone()` ne facciamo una copia, con la sua storia, senza pagare di nuovo la creazione.
> Per fermare una risposta usiamo un `AbortController`, e con `destroy()` liberiamo la memoria.
> Come per le altre API: negli iframe di altri origin serve `allow="language-model"`, e nei Web Worker non c'è.

---

## 99. Chiusura

### 99 · Chiusura

🎬 **ANIMAZIONE**: [`slides/99-chiusura.html`](./slides/99-chiusura.html). "Thank you!" scritto a mano, "Questions?" sotto, poi foto, nome e ruolo dello speaker e il titolo del talk. Dura 8 s.

🎙️ **VOCE**:
> Da scrivere.
