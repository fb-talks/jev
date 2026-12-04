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

Fonte: [Built-in AI, overview](https://developer.chrome.com/docs/ai/built-in/overview) (letta a novembre 2026, aggiornata dalla pagina il 26 maggio 2026). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 02 · Cos'è

🎬 **ANIMAZIONE**: [`slides/02-cos-e.html`](./slides/02-cos-e.html). A step: la frase "AI-powered tasks that run inside the browser" e il percorso di una richiesta in quattro passi, dalla pagina alle API di Chrome, al modello locale, all'hardware del dispositivo, poi la risposta torna alla pagina.

🎙️ **VOCE**:
> Partiamo dall'idea. Chrome sta costruendo delle API della piattaforma web pensate per lavorare con modelli di AI che stanno **dentro il browser**.
> Significa che la nostra pagina può fare un riassunto, una traduzione o una correzione del testo senza che noi dobbiamo pubblicare, gestire o ospitare un modello.

⏸ 1.5s
> Il percorso è questo: la pagina chiama un'API, per esempio il Summarizer. Chrome passa la richiesta a un modello locale, che gira sull'hardware del dispositivo: GPU, NPU, oppure la CPU se non c'è altro. E la risposta torna alla pagina.

⏸ 3.0s
> Il browser si occupa di scaricare i modelli, aggiornarli e tenere conto di cosa può fare il dispositivo. Spazio su disco, memoria, costi dei server: non sono più un problema nostro.

### 02a · Modelli esperti e modello di base

🎬 **ANIMAZIONE**: [`slides/02a-modelli.html`](./slides/02a-modelli.html). A step: a sinistra i modelli esperti (Translator, Language Detector), a destra Gemini Nano, il modello di base condiviso da tutte le altre API (Summarizer, Writer, Rewriter, Proofreader, Prompt).

🎙️ **VOCE**:
> Dietro queste API non c'è un modello solo. Ci sono due tipi di modello.

⏸ 1.5s
> I **modelli esperti** sono piccoli e fanno una cosa sola. Il Translator usa un modello addestrato per tradurre, più dei pacchetti di lingua che Chrome scarica quando servono. Il Language Detector usa un modello minuscolo che sa solo riconoscere la lingua di un testo. Non sono modelli a cui puoi scrivere un prompt.

⏸ 3.0s
> Tutte le altre API usano invece lo stesso modello: **Gemini Nano**, un modello linguistico generativo che gira sul dispositivo. Summarizer, Writer, Rewriter, Proofreader e Prompt API: sotto c'è sempre lui. Per scaricarlo servono almeno 22 GB liberi e una GPU o una CPU abbastanza potenti.

⏸ 4.5s
> Il modello non lo scegliamo noi: lo decide l'API che chiamiamo. E vale per tutte: solo desktop e portatili, per ora niente Android e niente iOS.

✂️ Fonte: la pagina get-started dice "The Translator and Language Detector APIs use expert models. All other APIs use a language model". Che quel modello sia Gemini Nano lo dicono la pagina della Prompt API e i requisiti del Summarizer. Su mobile: Translator e Language Detector "don't work on mobile devices"; le API sul modello di base non sono "yet supported" su Android, iOS e ChromeOS non Chromebook Plus.

### 02a2 · Gemini Nano: un modello, due modi di usarlo

🎬 **ANIMAZIONE**: [`slides/02a2-gemini-nano.html`](./slides/02a2-gemini-nano.html). A step: in alto "Same model underneath: Gemini Nano", a sinistra le API per compito (Summarizer, Writer, Rewriter, Proofreader) con un esempio di codice, a destra la Prompt API con il suo codice.

🎙️ **VOCE**:
> Quindi Summarizer, Writer e Prompt API usano lo stesso modello. Allora che differenza c'è? Cambia quanto lavoro fa Chrome al posto nostro.

⏸ 1.5s
> Le **API per compito** sono uno strumento già pronto. Il Summarizer sa solo riassumere: scegliamo il tipo e la lunghezza tra opzioni fisse e le passiamo il testo, senza scrivere nessun prompt. Testo in ingresso, testo in uscita.

⏸ 3.0s
> La **Prompt API** invece ci dà il modello stesso. Il prompt lo scriviamo noi, quindi può fare qualsiasi compito. Accetta anche immagini e audio, e risponde con del testo, che può essere anche un JSON che rispetta uno schema.

⏸ 4.5s
> La regola pratica: se c'è un'API per il nostro compito, usiamo quella. Se non c'è, Prompt API.

### 02b · Perché lato client

🎬 **ANIMAZIONE**: [`slides/02b-vantaggi.html`](./slides/02b-vantaggi.html). A step: i quattro vantaggi dell'AI sul dispositivo (privacy, latenza, costi e accesso, offline).

🎙️ **VOCE**:
> Perché far girare l'AI sul dispositivo? La documentazione dà quattro motivi.

⏸ 1.5s
> **Privacy**: i dati sensibili vengono elaborati in locale, quindi possono restare sul dispositivo, anche in un'app con cifratura end-to-end.

⏸ 3.0s
> **Latenza**: niente andata e ritorno verso un server, l'esperienza è più reattiva e in alcuni casi il risultato è quasi istantaneo.

⏸ 4.5s
> **Costi e accesso**: una parte del lavoro la fa il dispositivo, quindi meno costi di inferenza e funzioni di AI per più utenti.

⏸ 6.0s
> **Offline**: le funzioni continuano a lavorare anche senza connessione, o con una connessione che va e viene.

### 02c · AI ibrida

🎬 **ANIMAZIONE**: [`slides/02c-ibrido.html`](./slides/02c-ibrido.html). A step: dispositivo e server a confronto, i tre motivi per un approccio ibrido e Firebase AI Logic.

🎙️ **VOCE**:
> Questo non vuol dire che il server sparisce. Il server resta la scelta migliore per i modelli grandi, e funziona su più piattaforme e dispositivi.

⏸ 1.5s
> Per questo la documentazione suggerisce un approccio **ibrido**, per tre motivi.
> **Complessità**: le richieste semplici sul dispositivo, quelle complesse sul server.

⏸ 3.0s
> **Resilienza**: il server come scelta predefinita, il dispositivo quando la connessione cade.

⏸ 4.5s
> **Fallback**: non tutti i dispositivi ce la fanno. Alcuni modelli possono non essere disponibili, e i dispositivi più vecchi possono non avere i requisiti.

⏸ 6.0s
> Una soluzione già pronta è **Firebase AI Logic**: usa il modello locale quando può, e il cloud altrimenti.

✂️ La pagina (maggio 2026) dice ancora che la Prompt API è disponibile solo nelle estensioni di Chrome, e per questo consiglia l'ibrido con Firebase AI Logic. Non è più vero: verificato a novembre 2026 su Chrome 158, senza flag (in `chrome://flags` non ci sono più flag "Gemini Nano"), `LanguageModel` c'è su una normale pagina web e risponde "available". Firebase AI Logic resta valido come esempio di approccio ibrido.

### 02d · Le API

🎬 **ANIMAZIONE**: [`slides/02d-api.html`](./slides/02d-api.html). A step: le API divise per uso (capire, scrivere, uso generico), i tre stadi (Chrome stable, origin trial, Early Preview Program) e la standardizzazione al W3C.

🎙️ **VOCE**:
> Le API sono pensate per compito, e si dividono bene in due famiglie.

⏸ 1.5s
> Quelle per **capire** i contenuti: riassumere, tradurre, classificare, riconoscere la lingua. Summarizer, Translator e Language Detector. E in arrivo, in Dev Trial, la **Decisions API**: classifica un testo con le opzioni che le diamo noi, e la vediamo alla fine.

⏸ 3.0s
> Quelle per **scrivere**: aiuto alla scrittura, correzione, grammatica, riformulazione. Writer, Rewriter e Proofreader.

⏸ 4.5s
> E poi c'è la **Prompt API**, la più generica: i nostri prompt al modello linguistico, con testo, immagini e audio.

⏸ 6.0s
> Ogni API è in uno di tre stadi: stabile in Chrome, in origin trial, oppure disponibile solo a chi partecipa all'Early Preview Program.

⏸ 7.5s
> E non è una cosa solo di Chrome: Translator, Language Detector e Summarizer sono stati adottati dal gruppo di lavoro WebML del W3C, e Mozilla e WebKit sono stati invitati a esprimersi.

✂️ Lo stato di ogni singola API non è nella pagina di overview: va preso dalla lista delle API built-in prima di registrare.

---

## 3. Per iniziare

Fonte: [Get started with built-in AI](https://developer.chrome.com/docs/ai/get-started) (letta a novembre 2026). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 03 · Requisiti

🎬 **ANIMAZIONE**: [`slides/03-requisiti.html`](./slides/03-requisiti.html). A step: sistema operativo, spazio su disco, GPU o CPU e rete richiesti dalle API sul modello di base, le lingue supportate e dove non funziona.

🎙️ **VOCE**:
> Prima di scrivere codice, vediamo cosa serve. Questi requisiti valgono per le API che usano il modello di base: Prompt, Summarizer, Writer, Rewriter e Proofreader.

⏸ 1.5s
> Il sistema operativo: Windows 10 o 11, macOS 13 o successivi, Linux, oppure ChromeOS ma solo sui Chromebook Plus.

⏸ 3.0s
> Lo spazio: almeno **22 GB liberi** sul disco dove sta il profilo di Chrome. Il modello è molto più piccolo, ma se lo spazio libero scende sotto i 10 GB il modello viene rimosso, e scaricato di nuovo quando torna lo spazio.

⏸ 4.5s
> L'hardware: una GPU con **più di 4 GB di VRAM**, oppure una CPU con almeno 16 GB di RAM e 4 core. Per l'audio nella Prompt API serve la GPU.

⏸ 6.0s
> La rete: serve una connessione illimitata, ma solo per il primo download. Quando usiamo il modello, nessun dato viene mandato a Google.

⏸ 7.5s
> Le lingue: da Chrome 149 inglese, spagnolo, giapponese, tedesco e francese, sia in ingresso sia in uscita.

⏸ 9.0s
> Niente Android e niente iOS. Translator e Language Detector, invece, funzionano su Chrome desktop.

### 03a · Il modello è pronto?

🎬 **ANIMAZIONE**: [`slides/03a-download.html`](./slides/03a-download.html). A step: a sinistra la chiamata `LanguageModel.availability()` con le opzioni, a destra i quattro valori che può restituire.

🧪 **DEMO**: [`/built-in-ai/demo1`](http://localhost:3100/built-in-ai/demo1): availability() per Summarizer e Prompt API, con i quattro stati. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Il modello non è nel browser fin dall'inizio: si scarica **la prima volta** che un utente usa l'API.

⏸ 1.5s
> Per questo, prima di tutto, chiediamo se è disponibile con `availability()`.
> Alcune API vogliono sapere in anticipo cosa useremo. Nell'esempio, la Prompt API: testo in inglese e giapponese più un'immagine in ingresso, testo in inglese in uscita.
> `expectedInputs` descrive cosa **daremo** al modello: un elenco di tipi, testo, immagine o audio, e per il testo le lingue, con i codici come "en" o "ja".
> `expectedOutputs` descrive cosa ci aspettiamo **in risposta**: testo, e in quale lingua.
> La risposta di `availability()` vale per quella combinazione: se una lingua o un tipo non è supportato, otteniamo "unavailable". E le stesse opzioni le passiamo poi a `create()`.
> Il risultato è uno di quattro valori.

⏸ 3.0s
> **unavailable**: il dispositivo non lo supporta, o non supporta le opzioni che abbiamo chiesto. Magari non ha abbastanza potenza o spazio.

⏸ 4.5s
> **downloadable**: serve un download. E in questo caso, per avviarlo, può servire che l'utente abbia interagito con la pagina.

⏸ 6.0s
> **downloading**: il download è in corso, bisogna aspettare che finisca.

⏸ 7.5s
> **available**: tutto pronto, possiamo creare la sessione subito.


✂️ Se ricarico la pagina durante il download, il download **non riparte**: lo gestisce Chrome, non la pagina, e lo stato resta "downloading". Riparte da 0 solo la barra: ogni nuova `create()` ha il suo `monitor`, e i suoi eventi `downloadprogress` vanno sempre da 0 a 1 e misurano solo la parte che manca (la pagina non può sapere quanto del modello c'era già). Lo stato reale è in `chrome://on-device-internals`. Da dire anche a voce: "se ricarico, il download continua: è il browser a gestirlo, non la mia app". Demo: `/built-in-ai/demo2`.

### 03b · Attivazione dell'utente

🎬 **ANIMAZIONE**: [`slides/03b-attivazione.html`](./slides/03b-attivazione.html). A step: il controllo `navigator.userActivation.isActive` prima di `create()`, e l'esempio del pulsante "Summarize".

🧪 **DEMO**: [`/built-in-ai/demo2`](http://localhost:3100/built-in-ai/demo2): userActivation dal vivo e create() al click, con la barra del download. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Se lo stato è downloadable o downloading, c'è una regola: l'utente deve **interagire con la pagina** prima che `create()` possa partire.

⏸ 1.5s
> Lo controlliamo con `navigator.userActivation.isActive`.

⏸ 3.0s
> Nella pratica: un pulsante "Riassumi" che, quando viene cliccato, chiama `Summarizer.create()`. Oppure la creazione parte quando l'utente preme un tasto.

⏸ 4.5s
> Il senso è semplice: nessun download da diversi gigabyte parte senza che l'utente abbia fatto qualcosa.

### 03c · Strumenti e problemi

🎬 **ANIMAZIONE**: [`slides/03c-debug.html`](./slides/03c-debug.html). A step: i quattro passi quando l'API non funziona su localhost, e gli strumenti da tenere a portata di mano.

🎙️ **VOCE**:
> E se su localhost non funziona? La guida dà quattro passi.

⏸ 1.5s
> Riavviare Chrome. Aprire `chrome://on-device-internals`. Nella scheda **Broker State**, controllare se ci sono errori. E nella console di DevTools lanciare `LanguageModel.availability()`: deve rispondere "available". Se serve, aspettiamo e riproviamo: il download potrebbe essere ancora in corso.

⏸ 3.0s
> Tre strumenti da tenere a portata di mano. `chrome://on-device-internals`, che ci dice lo stato del modello e anche la sua dimensione esatta. **Web AI Studio**, un'estensione per DevTools che tiene traccia dei modelli, ispeziona le API e controlla se l'hardware è adatto. E il **People + AI Guidebook** di Google, che la documentazione consiglia di leggere prima di costruire qualcosa con l'AI generativa.

✂️ Link: [Web AI Studio](https://web-ai.studio/extension) · [People + AI Guidebook](https://pair.withgoogle.com/guidebook/) (dalla pagina Get started).

---

## 4. Le API, una per una

Fonte: [Built-in AI APIs](https://developer.chrome.com/docs/ai/built-in-apis) (letta a novembre 2026; la pagina dice "aggiornata il 12 settembre 2025", ma la tabella cita già Chrome 148). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 04 · Lo stato delle API

🎬 **ANIMAZIONE**: [`slides/04-stato-api.html`](./slides/04-stato-api.html). A step: la tabella delle sette API più la Decisions API (Dev Trial), cosa fanno e in che stato sono sul web e nelle estensioni; Summarizer evidenziato, perché è la prossima.

🎙️ **VOCE**:
> Prima di entrare nelle singole API, vediamo a che punto sono.

⏸ 1.5s
> Translator, Language Detector e Summarizer sono stabili da Chrome 138, sia nelle pagine web sia nelle estensioni.

⏸ 3.0s
> Writer, Rewriter e Proofreader sono ancora in **developer trial**.

⏸ 4.5s
> La Prompt API è stabile nelle estensioni da Chrome 138 e sul web da Chrome 148. I parametri di sampling, invece, sono in origin trial sul web.

⏸ 6.0s
> E c'è una novità che nella documentazione di Chrome non trovate ancora: la **Decisions API**, `DecisionModel`. È una proposta del team Built-in AI di Chrome, in Dev Trial dietro il flag `decisions-api`.
> Non genera testo: le diamo delle domande con le opzioni possibili, e per ognuna ci risponde con una delle nostre opzioni, la confidenza e le probabilità. In un solo passaggio.

⏸ 7.5s
> Due cose utili. Se usate TypeScript, i tipi di tutte queste API sono nel pacchetto `@types/dom-chromium-ai`. E l'Early Preview Program serve solo per le API sperimentali: per quelle stabili e per gli origin trial non bisogna iscriversi.

⏸ 9.0s
> Partiamo da una delle API stabili: il **Summarizer**.

✂️ La pagina non è coerente sulla Prompt API: il testo dice "stabile da Chrome 138, solo per le estensioni", la tabella dice Chrome 148 per il web. Ha ragione la tabella: verificato a novembre 2026 su Chrome 158 senza flag, `LanguageModel` è disponibile su una pagina web. Per il Proofreader il testo dice "origin trial" e la tabella "Developer trial": ancora da verificare.

✂️ La Decisions API non è nella pagina Built-in AI APIs: fonti l'[explainer](https://github.com/explainers-by-googlers/decisions-api) ("early design sketch… not approved to ship in Chrome") e la [pagina di Web AI Studio](https://web-ai.studio/docs/decisions), con il [playground](https://web-ai.studio/playgrounds/decisions). Flag `chrome://flags/#decisions-api`; senza flag, l'estensione Web AI Studio la aggiunge a ogni pagina con un suo modello. Lo stato nelle estensioni non è indicato. Non verificato su Chrome 158: da provare con la demo 16 prima di registrare.

🧪 **DEMO**: [`/built-in-ai/demo16`](http://localhost:3100/built-in-ai/demo16): un messaggio di supporto, tre domande (team, urgenza, dati sensibili) e le probabilità di ogni risposta. Da `npm run dev`, con il flag `decisions-api` o l'estensione Web AI Studio.

---

## 5. Summarizer API

Fonti: [Summarizer API](https://developer.chrome.com/docs/ai/summarizer-api) (aggiornata il 30 luglio 2025) e [Scale summarization](https://developer.chrome.com/docs/ai/scale-summarization) (aggiornata il 28 maggio 2025). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 05 · Il Summarizer in un'immagine

🎬 **ANIMAZIONE**: [`slides/05-summarizer-intro.html`](./slides/05-summarizer-intro.html). Si apre con la schermata del titolo ("Built-in AI APIs · N / 6", il nome dell'API in grande); al primo → il diagramma: "A very long text in, a short summary out". A sinistra un documento lunghissimo che scorre (pagina 1 → 30), entra nel Summarizer, dentro il browser, ed esce come tre punti chiave; chiude "Thirty pages → three key points, on the device". Le 30 pagine sono un esempio, non una misura. Dura 14 s.

🎙️ **VOCE**:
> Prima API, e forse la più immediata da capire: il **Summarizer**.

⏸ 1.5s
> Immaginiamo un testo lunghissimo: un articolo, un documento, una conversazione di centinaia di messaggi. Trenta pagine che nessuno ha il tempo di leggere.

⏸ 5.6s
> Lo passiamo al Summarizer, che gira dentro il browser, sul modello di Chrome. Il testo non va su nessun server.

⏸ 7.6s
> E ci torna un riassunto: per esempio i tre punti chiave. Trenta pagine, tre righe, sul dispositivo.

### 05 · Summarizer API

🎬 **ANIMAZIONE**: [`slides/05-summarizer.html`](./slides/05-summarizer.html). A step: cosa fa, i casi d'uso, i browser che la supportano e i quattro tipi di riassunto.

🎙️ **VOCE**:
> Il Summarizer fa una cosa sola: prende un testo lungo, un articolo, un documento o una conversazione, e ne restituisce un riassunto.

⏸ 1.5s
> Gli usi che suggerisce la documentazione: i punti chiave di un articolo o di una chat, un titolo per un articolo, un riassunto breve di un testo lungo, o il teaser di un libro partendo da una recensione.

⏸ 3.0s
> È stabile da Chrome 138, e c'è anche in Edge 138. Firefox e Safari, per ora, no.
> Usa il modello di base, quindi valgono i requisiti che abbiamo visto: solo desktop, con abbastanza spazio, memoria e GPU.

⏸ 4.5s
> E può produrre quattro tipi di riassunto: key-points, tldr, teaser e headline. Li vediamo tra poco.

### 05a · Controllo, download, creazione

🎬 **ANIMAZIONE**: [`slides/05a-create.html`](./slides/05a-create.html). A step: il codice completo, dal controllo `'Summarizer' in self` a `create()` con il progresso del download, e i tre passi a destra.

🧪 **DEMO**: [`/built-in-ai/demo3`](http://localhost:3100/built-in-ai/demo3): i passi uno dopo l'altro, con il download e un primo riassunto. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Ecco il codice per partire, in tre passi.

⏸ 1.5s
> Primo: l'API c'è? Basta controllare `'Summarizer' in self`.
> Perché non basta `availability()`? Perché sono due domande diverse. Qui chiediamo se il browser **conosce** l'API: in Firefox, in Safari o in un Chrome vecchio `Summarizer` non esiste, e chiamare `Summarizer.availability()` lancerebbe un errore, invece di rispondere "unavailable". `availability()` risponde solo se l'API c'è, e ci dice se il modello è utilizzabile su questo dispositivo.

⏸ 3.0s
> Secondo: il modello è pronto? `Summarizer.availability()` ci dice se non è disponibile, se va scaricato, se si sta scaricando o se è pronto. Se è "unavailable", ci fermiamo.

⏸ 4.5s
> Terzo: creiamo il summarizer con `create()`. Se il modello va scaricato, il download parte qui, e per questo controlliamo prima `navigator.userActivation.isActive`: serve un gesto dell'utente.

⏸ 6.0s
> Con l'opzione `monitor` ascoltiamo l'evento `downloadprogress`: `e.loaded` va da 0 a 1, e lo usiamo per mostrare all'utente a che punto è il download.

✂️ Il codice in slide unisce i frammenti della pagina (feature detection, availability, user activation, monitor) in un unico blocco.

### 05b · Le opzioni di create()

🎬 **ANIMAZIONE**: [`slides/05b-opzioni.html`](./slides/05b-opzioni.html). A step: una chiamata a `create()` con tutte le opzioni, e a destra la tabella dei valori, con il default in rosa.

🧪 **DEMO**: [`/built-in-ai/demo4`](http://localhost:3100/built-in-ai/demo4): type, length, format, preference e sharedContext sullo stesso testo. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> `create()` accetta alcune opzioni che decidono come sarà il riassunto.

⏸ 1.5s
> `sharedContext` è un testo che aiuta tutti i riassunti di questo summarizer, per esempio "questo è un articolo scientifico".

⏸ 3.0s
> `type` è il tipo di riassunto: key-points, che è il default, tldr, teaser o headline.

⏸ 4.5s
> `format` è markdown, il default, oppure testo semplice.

⏸ 6.0s
> `length` è short, il default, medium o long. Cosa significhi dipende dal tipo, e lo vediamo nella prossima slide.

⏸ 7.5s
> E `preference`: auto, che bilancia, speed, che punta sulla velocità ma può essere meno preciso, o capability, che punta sulla qualità ma può essere più lento.

⏸ 9.0s
> Una cosa importante: le opzioni non si cambiano dopo la creazione. Se ne serve un'altra, si crea un nuovo summarizer.

### 05c · Tipi e lunghezze

🎬 **ANIMAZIONE**: [`slides/05c-tipi.html`](./slides/05c-tipi.html). A step: la tabella della documentazione, i quattro tipi per tre lunghezze.

🧪 **DEMO**: [`/built-in-ai/demo4`](http://localhost:3100/built-in-ai/demo4): la stessa demo della 05b: cambiando type e length si vede il massimo atteso. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Ecco cosa significano tipo e lunghezza insieme.

⏸ 1.5s
> **tldr** è un riassunto breve e diretto, per chi ha fretta: una, tre o cinque frasi.

⏸ 3.0s
> **teaser** punta sulle parti più interessanti, per invogliare a leggere: anche qui una, tre o cinque frasi.

⏸ 4.5s
> **key-points**, il default, estrae i punti più importanti come elenco puntato: tre, cinque o sette punti.

⏸ 6.0s
> **headline** è il punto principale in una frase sola, come il titolo di un articolo: dodici, diciassette o ventidue parole.

⏸ 7.5s
> Sono valori massimi: a volte il risultato è più corto.

### 05d · summarize() e summarizeStreaming()

🎬 **ANIMAZIONE**: [`slides/05d-summarize.html`](./slides/05d-summarize.html). A step: a sinistra `summarize()`, che restituisce tutto il riassunto, a destra `summarizeStreaming()` con il ciclo `for await`; sotto il consiglio sull'input.

🧪 **DEMO**: [`/built-in-ai/demo5`](http://localhost:3100/built-in-ai/demo5): summarize() e summarizeStreaming() fianco a fianco, con i tempi. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Per ottenere il riassunto ci sono due modi.

⏸ 1.5s
> `summarize()` restituisce tutto il riassunto quando è pronto. Il primo argomento è il testo, il secondo un oggetto con un `context`: un'informazione in più per questa singola chiamata, per esempio "per un pubblico tecnico".

⏸ 3.0s
> `summarizeStreaming()` invece restituisce uno stream: con un `for await` riceviamo il testo pezzo per pezzo, mentre viene scritto. È quello che vogliamo in un'interfaccia, per non far aspettare l'utente.

⏸ 4.5s
> Un consiglio della documentazione: puliamo l'input. Usiamo `innerText`, che contiene solo il testo visibile, e non l'HTML con tutto il markup.
> E ricordiamo la differenza: `context` vale per una chiamata, `sharedContext` per tutto il summarizer.

✂️ L'esempio della pagina usa `innerHTML`, mentre il suo consiglio è `innerText`: in slide c'è `innerText`. Il metodo si chiama `summarizeStreaming()`.

### 05e · Le lingue

🎬 **ANIMAZIONE**: [`slides/05e-lingue.html`](./slides/05e-lingue.html). A step: `create()` con le opzioni sulle lingue (l'esempio del giornale multilingue) e le cinque lingue supportate.

🧪 **DEMO**: [`/built-in-ai/demo6`](http://localhost:3100/built-in-ai/demo6): lingue in ingresso e in uscita, italiano compreso per vedere il rifiuto. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Il Summarizer oggi supporta cinque lingue: inglese, giapponese, spagnolo, tedesco e francese. Altre sono in sviluppo.

⏸ 1.5s
> Conviene dichiarare le lingue quando lo creiamo. `expectedInputLanguages` sono le lingue dei testi in ingresso, `outputLanguage` la lingua del riassunto, `expectedContextLanguages` la lingua del contesto.

⏸ 3.0s
> Nell'esempio della documentazione: un giornale multilingue, articoli in inglese, giapponese e spagnolo, e i lettori vogliono il riassunto in spagnolo.

⏸ 4.5s
> Il vantaggio è che il browser rifiuta subito le combinazioni non supportate, invece di darci un risultato sbagliato.

✂️ L'italiano non è tra le lingue supportate.

### 05f · Dove funziona

🎬 **ANIMAZIONE**: [`slides/05f-dove.html`](./slides/05f-dove.html). A step: finestre principali e iframe dello stesso origin, iframe di altri origin con `allow="summarizer"`, niente Web Worker, e il playground.

🎙️ **VOCE**:
> Dove possiamo usarlo? Di default nelle finestre principali e negli iframe dello stesso origin.

⏸ 1.5s
> Per un iframe di un altro origin bisogna permetterlo in modo esplicito, con l'attributo `allow="summarizer"` sull'iframe.

⏸ 3.0s
> Nei Web Worker, per ora, non è disponibile: controllare la Permissions Policy per ogni worker è troppo complesso.

⏸ 4.5s
> E per provarlo senza scrivere codice c'è il **Summarizer API Playground** su chrome.dev.

### 05g · Testi troppo lunghi

🎬 **ANIMAZIONE**: [`slides/05g-testi-lunghi.html`](./slides/05g-testi-lunghi.html). A step: il problema della finestra di contesto e la tecnica del "riassunto dei riassunti" in quattro passi, con l'esempio della RFC.

🎙️ **VOCE**:
> E se il testo è troppo lungo? Un modello sul dispositivo legge alcune migliaia di token alla volta; un modello sul server arriva a un milione. Un documento lungo non ci sta in una volta sola.
> La soluzione che propone Chrome è il **riassunto dei riassunti**.

⏸ 1.5s
> Uno: dividiamo il testo in pezzi, possibilmente dove cambia argomento, mai a metà di una frase. Nell'esempio, pezzi da 3000 caratteri, circa 750 token, con un po' di sovrapposizione tra un pezzo e l'altro, così ognuno conserva un po' del contesto precedente.

⏸ 3.0s
> Due: riassumiamo ogni pezzo, con tipo tldr, lunghezza long e testo semplice.

⏸ 4.5s
> Tre: uniamo i riassunti, uno dopo l'altro.

⏸ 6.0s
> Quattro: se il risultato è ancora più lungo di 3000 caratteri, lo riassumiamo di nuovo, finché non resta un riassunto solo.

⏸ 7.5s
> Nell'esempio della pagina, una RFC di oltre 110 mila caratteri diventa un riassunto di 309.

⏸ 9.0s
> Per dividere il testo la pagina usa il Recursive Text Splitter di LangChain.js. Oggi la dimensione dei pezzi conviene calcolarla con `inputQuota` e `measureInputUsage()`, che ci dicono quanti token possiamo usare.

✂️ La pagina non contiene codice: il sorgente completo è nel repo GoogleChromeLabs/web-ai-demos, cartella `summary-of-summaries`.

### 05h · Il prezzo

🎬 **ANIMAZIONE**: [`slides/05h-costi.html`](./slides/05h-costi.html). A step: i tre compromessi della tecnica (precisione, tempo, numero di chiamate), la demo e il codice.

🎙️ **VOCE**:
> Questa tecnica ha un prezzo, e la documentazione lo dice chiaramente.

⏸ 1.5s
> **Precisione**: ogni giro riassume un riassunto, quindi ci si allontana dal testo originale, e il risultato può diventare troppo superficiale per essere utile.

⏸ 3.0s
> **Tempo**: ogni riassunto richiede tempo, e un testo grande può richiedere diversi minuti.

⏸ 4.5s
> **Chiamate**: non sappiamo in anticipo quante volte girerà il summarizer.

⏸ 6.0s
> Se volete vederla in azione, c'è la demo "summary of summaries" su chrome.dev, e il codice è su GitHub, nel repo web-ai-demos di Google Chrome Labs.

---

## 6. Translator API

Fonte: [Translator API](https://developer.chrome.com/docs/ai/translator-api) (aggiornata il 20 maggio 2025). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 06 · Il Translator in un'immagine

🎬 **ANIMAZIONE**: [`slides/06-translator-intro.html`](./slides/06-translator-intro.html). Si apre con la schermata del titolo ("Built-in AI APIs · N / 6", il nome dell'API in grande); al primo → il diagramma: "Any language in, yours out". Un messaggio di supporto in giapponese entra nel Translator (ja → it, pacchetto lingua) ed esce in italiano; chiude "Two languages, one chat, no server". La traduzione è un esempio, non una misura. Dura 12 s.

🎙️ **VOCE**:
> Seconda API: il **Translator**.

⏸ 1.5s
> Un cliente ci scrive in giapponese: l'app si blocca quando carica le foto.

⏸ 4.5s
> Il Translator, dentro il browser, lavora sulla coppia giapponese → italiano, e se serve scarica il pacchetto della lingua.

⏸ 6.6s
> E l'operatore legge in italiano. Il messaggio non è mai uscito dal computer.

### 06 · Translator API

🎬 **ANIMAZIONE**: [`slides/06-translator.html`](./slides/06-translator.html). A step: cosa fa, il modello esperto con i pacchetti lingua, dove funziona e le 39 lingue della documentazione (italiano evidenziato).

🎙️ **VOCE**:
> Seconda API: il **Translator**. Traduce un testo da una lingua all'altra, sul dispositivo: un messaggio non deve uscire dal computer per essere tradotto. Pensiamo a una chat di supporto: il cliente scrive nella sua lingua, l'operatore legge nella sua.

⏸ 1.5s
> Qui non c'è il modello linguistico di base, ma un **modello esperto**, addestrato solo per tradurre. Le lingue arrivano come **pacchetti**, una specie di dizionario per lingua, scaricati quando servono.

⏸ 3.0s
> È stabile da Chrome 138, c'è anche in Edge, ma solo su desktop: non funziona sui dispositivi mobili. Firefox e Safari, per ora, no.

⏸ 4.5s
> Le lingue sono 39, e questa volta c'è anche l'**italiano**. La lista è specifica di Chrome e può cambiare.

### 06a · Coppia, creazione, traduzione

🎬 **ANIMAZIONE**: [`slides/06a-translator-codice.html`](./slides/06a-translator-codice.html). A step: il codice dalla feature detection a `translate()`, e a destra codici BCP 47, privacy delle coppie e attivazione dell'utente.

🧪 **DEMO**: [`/built-in-ai/demo7`](http://localhost:3100/built-in-ai/demo7): scegli la coppia di lingue, `availability()`, il download del pacchetto, `translate()` e `translateStreaming()`. Da `npm run dev`; per partire senza modello, `npm run chrome:zero`.

🎙️ **VOCE**:
> Lo schema è lo stesso del Summarizer, con una differenza: si lavora per **coppia di lingue**. Lingua di partenza e lingua di arrivo, con i codici BCP 47: "en", "fr", "it".

⏸ 1.5s
> `Translator.availability()` ci dice se quella coppia è pronta. `create()` crea il traduttore, scaricando il pacchetto se serve, e con `monitor` seguiamo il download. Poi `translate()`, e il testo arriva tradotto.

⏸ 3.0s
> Un dettaglio sulla privacy. I pacchetti lingua stanno nel browser e valgono per tutti i siti. Se `availability()` dicesse la verità, una pagina potrebbe provare tutte le coppie e scoprire quali lingue avete già installato: arabo, ebraico, ucraino… e da lì dedurre qualcosa su di voi.
> Per questo ogni coppia risponde "downloadable", finché **quel sito** non crea un traduttore per quella coppia. Anche se il pacchetto c'è già.

⏸ 4.5s
> E come per il Summarizer, il download parte solo dopo un gesto dell'utente.

### 06b · Testi lunghi, uno alla volta

🎬 **ANIMAZIONE**: [`slides/06b-translator-stream.html`](./slides/06b-translator-stream.html). A step: `translateStreaming()`, poi la coda delle traduzioni (una in corso, le altre in attesa) e il consiglio di dividere i testi lunghi.

🎙️ **VOCE**:
> Per i testi lunghi c'è `translateStreaming()`: con un `for await` riceviamo la traduzione mentre viene scritta.

⏸ 1.5s
> Attenzione però: le traduzioni sono **in sequenza**, anche in streaming. Il modello ne fa una alla volta e le altre aspettano in fila. Se mandiamo un testo lunghissimo, ogni altra traduzione della pagina resta ferma finché non ha finito.

⏸ 3.0s
> Per questo conviene dividere i testi lunghi in pezzi e mostrare all'utente che stiamo lavorando.

### 06c · Dove funziona

🎬 **ANIMAZIONE**: [`slides/06c-translator-dove.html`](./slides/06c-translator-dove.html). A step: finestre principali, iframe di altri origin con `allow="translator"`, niente Web Worker, e il playground.

🎙️ **VOCE**:
> Per il resto, stesse regole del Summarizer: funziona nella pagina e negli iframe dello stesso origin.

⏸ 1.5s
> Negli iframe di altri origin solo se lo permettiamo, con `allow="translator"`.

⏸ 3.0s
> E niente Web Worker, per ora.

⏸ 4.5s
> Per provarlo c'è il playground di Translator e Language Detector su chrome.dev.

---

## 7. Language Detector API

Fonte: [Language Detector API](https://developer.chrome.com/docs/ai/language-detection) (aggiornata il 20 maggio 2025). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 07 · Il Language Detector in un'immagine

🎬 **ANIMAZIONE**: [`slides/07-language-detector-intro.html`](./slides/07-language-detector-intro.html). Si apre con la schermata del titolo ("Built-in AI APIs · N / 6", il nome dell'API in grande); al primo → il diagramma: "A text in, its language out". "Hallo und herzlich willkommen!" entra nel Language Detector ed esce come lista ordinata: de 0.9994, en 0.0004, nl 0.0001 (l'esempio della pagina di Chrome); chiude "Before translating: which language is it?". Dura 12 s.

🎙️ **VOCE**:
> Terza API, la più piccola: il **Language Detector**.

⏸ 1.5s
> Gli diamo un testo, per esempio "Hallo und herzlich willkommen!".

⏸ 4.5s
> Un modello esperto, piccolissimo, lo analizza dentro il browser.

⏸ 6.6s
> E ci restituisce una lista di lingue, dalla più probabile: tedesco, quasi al cento per cento. Poi inglese e olandese, vicini a zero.

### 07 · Language Detector API

🎬 **ANIMAZIONE**: [`slides/07-language-detector.html`](./slides/07-language-detector.html). A step: cosa fa, i casi d'uso e il modello, piccolissimo.

🎙️ **VOCE**:
> Terza API, la più piccola: il **Language Detector**. Gli diamo un testo e ci dice in che lingua è, con una lista di lingue in ordine, ognuna con la sua probabilità.

⏸ 1.5s
> Di solito serve prima di qualcos'altro. Prima di tradurre, per sapere la lingua di partenza. Per caricare il modello giusto per una lingua. Per etichettare i contenuti, come fa un social network. O per adattare l'interfaccia, per esempio su un sito belga, francese o olandese.

⏸ 3.0s
> Il modello è addestrato solo per riconoscere le lingue ed è **molto piccolo**. Anzi, potrebbe essere già sul vostro computer, perché lo usano anche altre funzioni di Chrome. Anche questo: Chrome 138, solo desktop.

### 07a · detect()

🎬 **ANIMAZIONE**: [`slides/07a-detect.html`](./slides/07a-detect.html). A step: `create()` e `detect()`, il risultato della documentazione ("de" 0.9994) e l'avviso sui testi corti.

🧪 **DEMO**: [`/built-in-ai/demo8`](http://localhost:3100/built-in-ai/demo8): scrivi un testo o scegli un esempio, le prime cinque lingue con la confidenza e una soglia regolabile. Da `npm run dev`.

🎙️ **VOCE**:
> L'uso è semplicissimo: `create()`, poi `detect()` con il testo.

⏸ 1.5s
> Il risultato è una lista, in ordine dalla lingua più probabile alla meno probabile. Per "Hallo und herzlich willkommen!" la prima è il tedesco, con 0.9994; poi inglese e olandese, con valori vicini a zero.

⏸ 3.0s
> Il problema sono i **testi corti**. Una parola sola, o una frase brevissima, non bastano per essere sicuri. La documentazione dice: guardate la confidenza, e sotto una soglia rispondete "non lo so".

✂️ Nella demo 8, "Gift" è il caso perfetto: esiste in inglese e in tedesco, e il detector dà inglese 0.57 e tedesco 0.15 (Chrome 158, novembre 2026). Con la soglia a 0.70 la risposta è "unknown".

### 07b · Riconosci, poi traduci

🎬 **ANIMAZIONE**: [`slides/07b-insieme.html`](./slides/07b-insieme.html). A step: le due API insieme, la lingua riconosciuta diventa la `sourceLanguage` del traduttore, con la soglia.

🧪 **DEMO**: [`/built-in-ai/demo9`](http://localhost:3100/built-in-ai/demo9): una casella di supporto in sette lingue, tradotta in italiano; "Thanks" resta sotto la soglia. Da `npm run dev`.

🎙️ **VOCE**:
> E adesso mettiamole insieme.

⏸ 1.5s
> Riconosciamo la lingua, controlliamo che il detector sia abbastanza sicuro, e la lingua trovata diventa la lingua di partenza del traduttore.

⏸ 3.0s
> Il risultato: una chat di supporto in qualsiasi lingua, tradotta in italiano, con due modelli esperti e **nessun server**.

✂️ Il codice della slide è nostro: le due pagine dicono solo di riconoscere la lingua prima di tradurre.

✂️ Da mostrare nella demo 9: un click vale come gesto dell'utente solo per pochi secondi. Se dopo il click la pagina crea i traduttori uno alla volta, a un certo punto Chrome rifiuta il download di un nuovo pacchetto lingua (`NotAllowedError`). Per questo la demo riconosce tutte le lingue subito, fa partire tutti i traduttori insieme, e per un pacchetto rifiutato mostra un pulsante "Download": un nuovo click, un nuovo gesto. Nella prova di novembre 2026 giapponese e portoghese hanno chiesto il click, le altre lingue no. "Thanks" esce come inglese 0.64, sotto la soglia.

---

## 8. Writer e Rewriter API

Fonti: [Writer API](https://developer.chrome.com/docs/ai/writer-api) e [Rewriter API](https://developer.chrome.com/docs/ai/rewriter-api) (pubblicate il 22 ottobre 2025). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 08 · Writer e Rewriter in un'immagine

🎬 **ANIMAZIONE**: [`slides/08-writer-intro.html`](./slides/08-writer-intro.html). Si apre con la schermata del titolo ("Built-in AI APIs · N / 6", il nome dell'API in grande); al primo → il diagramma: "New text, or your text, revised". Sopra, il compito del Writer (l'email alla banca) diventa un'email; sotto, il messaggio scortese del Rewriter diventa formale (i testi delle slide 08 e 08a, Chrome 158); chiude "Writer creates, Rewriter revises". Dura 12 s.

🎙️ **VOCE**:
> Due API che vanno insieme: **Writer** e **Rewriter**.

⏸ 1.5s
> Al Writer diamo un compito: "un'email alla mia banca per attivare i bonifici". Al Rewriter un testo che c'è già, scritto di fretta.

⏸ 4.5s
> Lavorano tutti e due sul modello di base, dentro il browser.

⏸ 6.6s
> Il Writer scrive un testo nuovo, il Rewriter riscrive il nostro: più formale, più corto o più lungo, ma con lo stesso contenuto.

### 08 · Writer API

🎬 **ANIMAZIONE**: [`slides/08-writer.html`](./slides/08-writer.html). A step: cosa fa, `create()` con tono, formato e lunghezza, `write()` con il contesto, e il risultato su Chrome 158.

🧪 **DEMO**: [`/built-in-ai/demo10`](http://localhost:3100/built-in-ai/demo10): un compito e i fatti come contesto, con tono, formato e lunghezza, scritto in streaming. Da `npm run dev`.

🎙️ **VOCE**:
> Il **Writer** scrive un testo nuovo a partire da un compito: una recensione, un post, un'email, o una richiesta di supporto scritta meglio.

⏸ 1.5s
> Gli diamo il compito, "una richiesta alla mia banca per attivare i bonifici", e il contesto, "sono cliente da tanti anni". E scegliamo tono, formato e lunghezza: formale, neutro o informale; markdown o testo semplice; corto, medio o lungo.

⏸ 3.0s
> Il risultato è una vera email, pronta da rivedere e inviare.

### 08a · Rewriter API

🎬 **ANIMAZIONE**: [`slides/08a-rewriter.html`](./slides/08a-rewriter.html). A step: cosa fa, `create()` con le opzioni, `rewrite()` con il contesto, e un prima/dopo su Chrome 158.

🧪 **DEMO**: [`/built-in-ai/demo11`](http://localhost:3100/built-in-ai/demo11): un messaggio scortese riscritto con opzioni diverse, i risultati uno sopra l'altro. Da `npm run dev`.

🎙️ **VOCE**:
> Il **Rewriter** invece parte da un testo che c'è già e lo riscrive: più formale o più informale, più corto o più lungo, o semplicemente ripulito.

⏸ 1.5s
> Pensiamo a un messaggio di supporto scritto di fretta: "hey, l'app continua a crashare quando carico le foto, sistemate asap!!".

⏸ 3.0s
> Con tono "more-formal" diventa un messaggio educato e chiaro, che dice la stessa cosa.
> La documentazione suggerisce anche di usarlo per togliere il linguaggio tossico dalle recensioni, mantenendo il contenuto.

### 08b · Stato, streaming e stop

🎬 **ANIMAZIONE**: [`slides/08b-writer-stato.html`](./slides/08b-writer-stato.html). A step: lo stato secondo le pagine (developer trial, origin trial, flag), quello che abbiamo trovato su Chrome 158, streaming, `AbortController`, `destroy()` e iframe.

🎙️ **VOCE**:
> Una cosa importante sullo stato. Le pagine dicono che Writer e Rewriter sono in "developer trial": per usarli in locale bisognerebbe attivare i flag, e in produzione c'è un origin trial da Chrome 137 a 148.

⏸ 1.5s
> E su Chrome 158, a novembre 2026, è ancora così: in un profilo pulito `Writer` e `Rewriter` non ci sono. Bisogna attivare i flag, o iscrivere il sito all'origin trial. Per questo controllate sempre con `'Writer' in self`, e prevedete un'alternativa. È il controllo che abbiamo visto con il Summarizer: qui serve ancora di più, perché senza flag `Writer.availability()` non risponde "unavailable", lancia un errore.

⏸ 3.0s
> Per il resto, lo schema è quello che conosciamo: la versione in streaming, `writeStreaming()` e `rewriteStreaming()`, un `AbortController` per fermare e `destroy()` per liberare la memoria. E negli iframe serve `allow="writer"` o `allow="rewriter"`.

✂️ Verificato su Chrome 158 (novembre 2026): in un profilo pulito (`npm run chrome:zero`) Writer, Rewriter e Proofreader non ci sono; servono `chrome://flags/#writer-api`, `#rewriter-api`, `#proofreader-api` su Enabled. Nel Chrome principale invece funzionavano: o per un flag attivato in passato, o per una sperimentazione di Chrome (field trial) che le accende per una parte degli utenti, con il flag su "Default". In ogni caso non sono garantite per tutti. Da verificare nel profilo pulito anche la Prompt API, che secondo la pagina è stabile sul web da Chrome 148.

---

## 9. Proofreader API

Fonte: [Proofreader API](https://developer.chrome.com/docs/ai/proofreader-api) (pubblicata il 12 settembre 2025). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 09 · Il Proofreader in un'immagine

🎬 **ANIMAZIONE**: [`slides/09-proofreader-intro.html`](./slides/09-proofreader-intro.html). Si apre con la schermata del titolo ("Built-in AI APIs · N / 6", il nome dell'API in grande); al primo → il diagramma: "Errors fixed before Send". "I seen him… two loafs of bread" (l'esempio della pagina) entra con gli errori sottolineati ed esce corretto, con "corrections: 2"; chiude "Grammar, spelling, punctuation: on the device". Dura 12 s.

🎙️ **VOCE**:
> Ultima API per la scrittura: il **Proofreader**.

⏸ 1.5s
> L'utente scrive un messaggio, con un paio di errori: "I seen him", "two loafs".

⏸ 4.5s
> Prima che prema "invia", il Proofreader lo controlla, dentro il browser.

⏸ 6.6s
> E ci restituisce il testo corretto, "I saw him", "two loaves", e dove si trova ogni errore, per evidenziarlo.

### 09 · Proofreader API

🎬 **ANIMAZIONE**: [`slides/09-proofreader.html`](./slides/09-proofreader.html). A step: le tre funzioni (correzione, etichette, spiegazione), i casi d'uso e lo stato.

🎙️ **VOCE**:
> Ultima API: il **Proofreader**. Corregge grammatica, ortografia e punteggiatura, prima che l'utente prema "invia": un messaggio in un forum, un commento, un'email, o degli appunti mentre li scriviamo.

⏸ 1.5s
> L'idea prevede tre funzioni: la correzione, un'etichetta con il tipo di errore, e una spiegazione. Per ora però le etichette e le spiegazioni non sono supportate: abbiamo la correzione.

⏸ 3.0s
> Anche qui siamo in developer trial: per provarlo in locale si attiva il flag `proofreader-api`, in produzione c'è l'origin trial. Al primo uso scarica un suo modello, a parte.

### 09a · proofread() e le correzioni

🎬 **ANIMAZIONE**: [`slides/09a-proofread.html`](./slides/09a-proofread.html). A step: `create()` e `proofread()`, il risultato (`correctedInput` e `corrections`) e gli errori evidenziati.

🧪 **DEMO**: [`/built-in-ai/demo12`](http://localhost:3100/built-in-ai/demo12): un testo con errori, evidenziati nel testo, e la versione corretta. Da `npm run dev`; la prima volta scarica il modello del Proofreader.

🎙️ **VOCE**:
> Il codice è semplice: creiamo il proofreader dicendo la lingua, e chiamiamo `proofread()` con il testo.

⏸ 1.5s
> Il risultato ha due parti. `correctedInput` è il testo tutto corretto, pronto per sostituire quello dell'utente. E `corrections` è l'elenco degli errori, ognuno con la posizione di inizio e di fine.

⏸ 3.0s
> Con quelle posizioni evidenziamo gli errori nell'interfaccia, come fa un correttore ortografico. Nell'esempio: "I seen him" diventa "I saw him", e "two loafs" diventa "two loaves".

✂️ Su Chrome 158 ogni correzione ha anche il campo `correction`, con il testo giusto, che la pagina non cita: per esempio "tomorow" → "tomorrow". Nella demo 12 lo si vede passando il mouse sugli errori. Il primo uso ha scaricato il modello del Proofreader (in circa 20 secondi nella prova).

---

## 10. Prompt API

Fonte: [Prompt API](https://developer.chrome.com/docs/ai/prompt-api) (aggiornata il 21 ottobre 2026). Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti). Valori misurati su Chrome 158, novembre 2026.

### 10 · La Prompt API in un'immagine

🎬 **ANIMAZIONE**: [`slides/10-prompt-intro.html`](./slides/10-prompt-intro.html). Si apre con la schermata del titolo ("Built-in AI APIs · N / 6", il nome dell'API in grande); al primo → il diagramma: "Your prompt, your task". Una foto e una domanda ("What breed is this dog?") vanno a Gemini Nano; esce "Black Labrador Retriever" (la risposta della demo 15 su Chrome 158) e, sotto, la stessa risposta in JSON (esempio); chiude "Everything else: your own prompts, in the browser". Dura 12 s.

🎙️ **VOCE**:
> E poi c'è la più generica: la **Prompt API**.

⏸ 1.5s
> Qui il compito lo decidiamo noi: un prompt, con del testo e anche un'immagine. "Che razza di cane è?"

⏸ 4.5s
> Va direttamente a Gemini Nano, dentro il browser.

⏸ 6.6s
> E ci risponde: un Labrador nero. In testo, oppure in JSON, se gli diamo uno schema.

### 10 · Prompt API

🎬 **ANIMAZIONE**: [`slides/10-prompt.html`](./slides/10-prompt.html). A step: le altre API fanno un lavoro solo, la Prompt API tutto il resto; i casi d'uso della pagina, lo stato (web Chrome 148, estensioni 138) e la finestra di contesto.

🎙️ **VOCE**:
> Fin qui abbiamo visto API costruite per un compito preciso: riassumere, tradurre, riconoscere la lingua, scrivere, riscrivere, correggere. Ognuna fa **un lavoro solo**. La **Prompt API** è per tutto il resto: i nostri prompt, direttamente a Gemini Nano, nel browser.

⏸ 1.5s
> Serve quando nessuna API specifica fa al caso nostro: una ricerca intelligente nel contenuto della pagina, un feed di notizie classificato per argomento, dei filtri personalizzati. Nelle estensioni, per esempio, creare eventi di calendario o estrarre contatti da una pagina.

⏸ 3.0s
> È stabile sul web da Chrome 148, e nelle estensioni da prima, da Chrome 138. Accetta testo, immagini e audio in ingresso, e restituisce testo.

⏸ 4.5s
> Un numero da tenere a mente: la finestra di contesto. Su Chrome 158 la sessione ci dice 9.216 token. Non è tantissimo: è un modello piccolo, pensato per compiti mirati.

### 10a · Una sessione

🎬 **ANIMAZIONE**: [`slides/10a-prompt-sessione.html`](./slides/10a-prompt-sessione.html). A step: `create()` con il system prompt e `samplingMode`, poi `prompt()` e `promptStreaming()`.

🧪 **DEMO**: [`/built-in-ai/demo13`](http://localhost:3100/built-in-ai/demo13): una chat con un system prompt e un samplingMode, le risposte in streaming e la finestra di contesto che si riempie. Da `npm run dev`.

🎙️ **VOCE**:
> Con la Prompt API lavoriamo con una **sessione**. La creiamo con `LanguageModel.create()`, e con `initialPrompts` le diamo un messaggio di sistema: chi è, come deve rispondere.

⏸ 1.5s
> Sul web scegliamo anche quanto deve essere creativo, con `samplingMode`: da "most-predictable" a "most-creative", e "balanced" in mezzo. I vecchi parametri `topK` e `temperature` restano solo nelle estensioni.

⏸ 3.0s
> Poi `prompt()` per avere tutta la risposta, o `promptStreaming()` per riceverla mentre viene scritta. Una domanda semplice come "qual è la capitale d'Italia?" torna in circa 150 millisecondi.
> E la sessione ha memoria: i messaggi successivi conoscono quelli precedenti.

✂️ Nella demo 13 il system prompt "pirata" rende bene l'idea: stessa domanda, risposta da pirata. Il contatore sotto la chat mostra quanti token della finestra sono usati.

### 10b · Output strutturato

🎬 **ANIMAZIONE**: [`slides/10b-prompt-json.html`](./slides/10b-prompt-json.html). A step: uno schema JSON come `responseConstraint` e la risposta, sempre JSON valido.

🧪 **DEMO**: [`/built-in-ai/demo14`](http://localhost:3100/built-in-ai/demo14): cinque recensioni classificate in JSON (prodotto, sentimento, stelle, problema) con uno schema. Da `npm run dev`.

🎙️ **VOCE**:
> Questa è la funzione che preferisco. Con `responseConstraint` passiamo uno **schema JSON**, e il modello è obbligato a rispondere con un JSON che lo rispetta.

⏸ 1.5s
> Niente più "rispondimi in JSON, per favore" e poi un parsing che fallisce: `JSON.parse` funziona sempre, e i valori sono solo quelli permessi dallo schema.

⏸ 3.0s
> Nell'esempio chiediamo se una recensione parla di ceramica e con che tono, e la risposta è un oggetto: pottery true, sentiment negative.

⏸ 4.5s
> Una nota: lo schema viene mandato al modello, quindi consuma token. Con `omitResponseConstraintInput` possiamo non mandarlo, ma allora il formato va descritto nel prompt.

✂️ Nella demo 14 ogni recensione usa `clone()` della sessione: riparte dal system prompt, senza le recensioni precedenti nel contesto. Tempi su Chrome 158: da 0,7 a 1,4 secondi per recensione.

### 10c · Immagini e audio

🎬 **ANIMAZIONE**: [`slides/10c-prompt-immagini.html`](./slides/10c-prompt-immagini.html). A step: `expectedInputs` con le immagini, il messaggio con testo e immagine, i tipi accettati e `append()`.

🧪 **DEMO**: [`/built-in-ai/demo15`](http://localhost:3100/built-in-ai/demo15): una foto e una domanda; anche una foto caricata da voi. Da `npm run dev`.

🎙️ **VOCE**:
> La Prompt API è **multimodale**. Quando creiamo la sessione diciamo che ci aspettiamo anche immagini, e poi nel messaggio mettiamo un pezzo di testo e un'immagine.

⏸ 1.5s
> L'immagine può essere quasi qualsiasi cosa: un elemento img, un canvas, un Blob, un frame video. L'audio funziona allo stesso modo, ma serve una GPU.

⏸ 3.0s
> E con `append()` possiamo aggiungere contenuti alla sessione senza fare ancora una domanda: utile per preparare un'immagine prima di interrogare il modello.

✂️ Nella demo 15, con la foto del cane e "What breed is this dog?", su Chrome 158 la risposta è "Black Labrador Retriever", con le motivazioni, in circa 3,8 secondi. L'immagine non lascia il computer.

### 10d · La sessione e il contesto

🎬 **ANIMAZIONE**: [`slides/10d-prompt-contesto.html`](./slides/10d-prompt-contesto.html). A step: `contextUsage` e `contextWindow`, `contextoverflow`, `clone()`, `destroy()`, `AbortController`, iframe e worker.

🎙️ **VOCE**:
> La sessione ha una memoria limitata. `contextUsage` ci dice quanti token abbiamo usato, `contextWindow` quanti ne abbiamo in tutto.

⏸ 1.5s
> Quando si riempie, scatta l'evento `contextoverflow`: le coppie domanda-risposta più vecchie vengono tolte, il system prompt resta. Se una singola richiesta è troppo grande, arriva un `QuotaExceededError`.

⏸ 3.0s
> Creare una sessione è lento, quindi conviene riusarla. Con `clone()` ne facciamo una copia, con la sua storia, senza pagare di nuovo la creazione.

⏸ 4.5s
> Per fermare una risposta usiamo un `AbortController`, e con `destroy()` liberiamo la memoria.

⏸ 6.0s
> Come per le altre API: negli iframe di altri origin serve `allow="language-model"`, e nei Web Worker non c'è.

---

## 11. Decisions API

Fonti: l'[explainer](https://github.com/explainers-by-googlers/decisions-api) del team Built-in AI di Chrome ("an early design sketch… It has not been approved to ship in Chrome") e la [pagina di Web AI Studio](https://web-ai.studio/docs/decisions), con il [playground](https://web-ai.studio/playgrounds/decisions). Non è nella documentazione di Chrome. Slide a step: ogni `⏸` nella voce è uno stop (→ per andare avanti).

### 11 · La Decisions API in un'immagine

🎬 **ANIMAZIONE**: [`slides/11-decisions-intro.html`](./slides/11-decisions-intro.html). Si apre con la schermata del titolo ("Built-in AI APIs · 7 / 7", il nome dell'API in grande); al primo → il diagramma: un messaggio di supporto, con tre domande, entra in `DecisionModel` ed esce come tre valori, ognuno con la sua confidenza (category bug, urgency 4, contains_secrets false; valori di esempio, non misurati); chiude "No paragraph to parse: a value your code can use". Dura 12 s.

🎙️ **VOCE**:
> Settima e ultima, la più nuova: la **Decisions API**.

⏸ 1.5s
> Un messaggio di supporto: "urgente, il database in produzione è giù e i clienti non riescono ad accedere". E tre domande: a quale team va, quanto è urgente, se contiene dati sensibili.

⏸ 4.5s
> Lo diamo a `DecisionModel`, dentro il browser. Non scrive testo: valuta tutte le domande insieme, in un solo passaggio.

⏸ 6.6s
> E risponde con dei valori: team bug, urgenza 4, nessun dato sensibile. Ognuno con la sua confidenza. Niente paragrafo da interpretare: un valore che il nostro codice usa subito.

### 11a · Tre tipi di domanda

🎬 **ANIMAZIONE**: [`slides/11a-decisions-cosa.html`](./slides/11a-decisions-cosa.html). A step: "A choice, not a paragraph", i tre tipi di domanda (boolean, choice, score) con un esempio ciascuno, poi lo stato (Dev trial, flag, estensione Web AI Studio, "not approved to ship").

🎙️ **VOCE**:
> L'idea è diversa da tutte le altre API. Non chiediamo un testo: facciamo delle domande con le risposte possibili, e il modello sceglie, con una probabilità per ogni opzione.

⏸ 1.5s
> Tre tipi di domanda. **boolean**: sì o no. Questo messaggio contiene una password o una chiave API?

⏸ 3.0s
> **choice**: una tra le opzioni che diamo noi, ognuna con una descrizione. A quale team mando questo ticket?

⏸ 4.5s
> **score**: un punteggio su una scala, per esempio l'urgenza da 1 a 4. Oltre all'opzione più probabile ci dà anche il punteggio atteso.

⏸ 6.0s
> Lo stato, però: è una proposta del team Built-in AI di Chrome, un explainer "non ancora approvato" per Chrome. Si prova attivando il flag `decisions-api`, oppure con l'estensione Web AI Studio, che la aggiunge a ogni pagina con un suo modello.

✂️ L'explainer e la pagina di Web AI Studio non coincidono su due dettagli del risultato: `probabilities` come oggetto `{ label: p }` o come lista `[{ label, probability }]`, e `score` o `expectedScore`. La demo 16 li accetta tutti e due.

### 11b · Lo schema e decide()

🎬 **ANIMAZIONE**: [`slides/11b-decisions-codice.html`](./slides/11b-decisions-codice.html). A step: lo schema con una domanda `choice`, poi `availability()`, `create()` e `decide()`, il risultato con le probabilità (valori di esempio) e la regola della soglia; in basso il link alla demo 16.

🧪 **DEMO**: [`/built-in-ai/demo16`](http://localhost:3100/built-in-ai/demo16): un messaggio di supporto, tre domande (team, urgenza, dati sensibili) e le probabilità di ogni risposta. Da `npm run dev`, con il flag `decisions-api` o l'estensione Web AI Studio.

🎙️ **VOCE**:
> Il codice. Uno schema con le domande: per ognuna un id, il tipo, il prompt, e le opzioni con una descrizione.

⏸ 1.5s
> Poi lo schema che ormai conosciamo: `availability()`, `create()` dopo un gesto dell'utente, e `decide()` con il testo.

⏸ 3.0s
> Il risultato ha una chiave per ogni domanda: l'opzione scelta, la confidenza, e le probabilità di tutte le opzioni.

⏸ 4.5s
> Ed è qui che diventa utile: la confidenza la usiamo noi. Sopra una soglia, il codice agisce da solo; sotto, mostriamo le opzioni all'utente e decide lui. È quello che vediamo nella demo 16.

---

## 99. Chiusura

### 99 · Chiusura

🎬 **ANIMAZIONE**: [`slides/99-chiusura.html`](./slides/99-chiusura.html). "Thank you!" scritto a mano, "Questions?" sotto, poi foto, nome e ruolo dello speaker e il titolo del talk. Dura 8 s.

🎙️ **VOCE**:
> Da scrivere.
