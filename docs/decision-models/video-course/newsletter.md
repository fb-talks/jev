# Newsletter: lancio del video corso "Decision Models: Jev e Gemini Decision"

> Tutto ciò che è tra `[parentesi quadre]` è da completare o confermare.
> Fonti: la landing (https://www.learnbydo.ing/courses/ai/decision-models), [`landing-page.md`](./landing-page.md) e il copione [`../01-intro-jev-video-script.md`](../01-intro-jev-video-script.md).

---

## Oggetto (alternative)
1. Un LLM scrive. Un decision model... decide!
2. Chiedi all'AI un numero, non un tema
3. Da 40 a 200 volte più veloce di un LLM: il mio nuovo corso
4. 100.000 commenti moderati con circa 1 dollaro

**Anteprima:** Jev e Gemini Decision: mandi un testo e delle domande, ricevi probabilità da mettere in un `if`. Nuovo video corso.

---

## Testo

Ciao!

Nella casella del supporto arriva questo messaggio:

> "Where is my order?"

Cosa vuole il cliente? Se lo chiedi a un LLM, ti risponde con un paragrafo: "Il cliente sembra chiedere informazioni sullo stato del suo ordine...". La risposta vera è lì in mezzo, e tocca a te tirarla fuori: imporre un formato, fare il parsing, validarlo. Intanto aspetti che finisca di scrivere, e paghi ogni parola.

Un **decision model** ti risponde così:

```
intent: "order_status" (0.99)
```

Una delle opzioni che hai scritto tu, con la sua probabilità. In circa tre decimi di secondo, con **zero token in output**. E il tuo codice la usa subito: risponde con un template e il link per seguire l'ordine, senza scomodare un LLM.

**Un LLM scrive. Un decision model... decide!**

### Il nuovo video corso
È online **Decision Models: Jev e Gemini Decision**, il mio nuovo video corso su LearnByDo.ing.

I decision model sono una nuova categoria di modelli di AI: **classificatori che non devi addestrare**. Gli mandi i tuoi dati e le tue domande, con le opzioni che decidi tu a ogni richiesta, e ti restituiscono una probabilità per ogni risposta possibile.

Sono perfetti per le decisioni piccole e ripetute che oggi affidiamo a un LLM:
- questo commento è offensivo?
- questo ticket va al supporto o alle vendite?
- in questa email c'è un ordine?

### Perché ne vale la pena
- **Veloci**: da 40 a 200 volte più veloci di un LLM, secondo i produttori. Nelle mie demo, circa tre decimi di secondo per una richiesta semplice
- **Economici**: paghi solo l'input, l'output è gratis. Moderare 100.000 commenti con Jev costa circa 1,26 $ a listino
- **Controllabili**: la decisione resta nel tuo codice. Sopra una soglia agisci in automatico, nel mezzo chiedi conferma a una persona, sotto passi la mano a un LLM. E se cambi la soglia, non devi richiamare il modello

### Cosa impari
- Riconoscere **quando ti serve un decision model** e quando un LLM
- Scrivere domande che funzionano, con i tre tipi **`noul`, `choice` e `score`**
- Leggere probabilità e confidence, e capire **quando fidarti** della risposta
- **Combinare decision model e LLM** in quattro modi: controllare, scegliere, proteggere, smistare
- **Misurare i risultati** sui tuoi dati: accuratezza, tempi e costi a confronto
- **Come funziona** dietro le quinte, senza formule: perché riconosce un insulto che nessuno gli ha insegnato, e perché a volte sbaglia

### Le demo
Nel corso non mi fermo alla teoria: metto Jev al lavoro insieme a Gemini, in TypeScript.
- **Gemini riscrive, Jev verifica**: un commento scortese diventa educato, e un numero ti dice se la riscrittura ha funzionato
- **La guardia davanti all'LLM**: un'email con istruzioni nascoste per l'AI viene bloccata prima di arrivare a Gemini. Zero token spesi
- **Lo smart router**: in una casella di supporto le richieste semplici ricevono un template, solo le altre arrivano all'LLM
- **Jev contro Gemini**: gli stessi dati ai due modelli, per vedere chi è più veloce e quanto sono d'accordo

E come bonus: i decision model che **guardano le immagini**, per trovare un oggetto in una foto.

Ti dico anche i limiti, perché ci sono: sbagliano con l'ironia e i testi ambigui, i benchmark migliori li pubblicano i produttori e non sostituiscono un LLM. **Lo affiancano.**

Quello che impari vale anche oltre Jev: **Gemini Decision 1** e **Liquid d1** usano gli stessi tre tipi di domanda.

**7 video · 1 ora · basta conoscere JavaScript o TypeScript, nessuna esperienza di machine learning**

👉 **[Guarda il corso](https://www.learnbydo.ing/courses/ai/decision-models)**

Il corso è incluso nella membership di LearnByDo.ing, insieme a tutti gli altri corsi e libri. `[Offerta o prezzo di lancio, se c'è]`

La prossima volta che chiedi qualcosa all'AI, fatti rispondere con un numero.

A presto,
Fabio

---

## Da confermare prima dell'invio
- **Prezzo**: la pagina dice "solo per i membri". Qui non ho messo cifre perché i prezzi della landing non erano chiari (piano trimestrale "€ 4900", piano annuale barrato "€ 12900" e "€ 199"). Aggiungi l'offerta se ce n'è una.
- **Bonus immagini**: è nel programma della landing ma non tra le 7 lezioni. Toglilo se non è nel corso.
- **Numeri**: i 40-200× sono dichiarati da TypeSafe, i tre decimi di secondo vengono dalle tue demo, gli 1,26 $ sono a listino Jev. Ricontrollali se mandi la newsletter più avanti.
- **Firma**: il talk è di Zelda Ailine Luconi e Fabio Biondi, ma la landing nomina solo Fabio. Cambia la firma se il corso è di entrambi.
