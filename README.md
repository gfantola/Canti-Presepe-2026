# Canti Presepe 2026

Libretto digitale dei canti del Presepe Vivente 2026 della Parrocchia Salesiana San Paolo di Cagliari, parte del progetto Liturgia digitale.

**Versione 46 della web app · 13/12/2026**

- [Apri il libretto](https://gfantola.github.io/Canti-Presepe-2026/)
- [Scarica il PDF da stampare](https://gfantola.github.io/Canti-Presepe-2026/Canti_Presepe_2026_da_stampare.pdf?v=43)

- [Leggi il copione](https://gfantola.github.io/Canti-Presepe-2026/copione.html)

## Come si usa

- **Libretto PDF da stampare** e **Apri PDF** aprono un’anteprima all’interno della web app. **Chiudi PDF** torna alla pagina di partenza; **Scarica PDF** salva il file originale.
- **Copione** apre la trascrizione del Presepe Vivente, con indice dei sette quadri, personaggi, didascalie, battute e un PDF separato da quello dei canti. Dal menu **Evidenzia un personaggio** le sue battute risaltano senza nascondere le altre; la scelta si conserva solo nel browser.

- Tocca il titolo di un canto per aprire il testo. Puoi cercare per numero, titolo o parole, salvare i preferiti, cambiare tema e ingrandire il testo.
- Negli otto canti con registrazione, **Ascolta MP3** apre il lettore. Il pulsante rosso **Karaoke** è sulla stessa riga, al posto delle icone di YouTube, Spotify e Amazon Music. Non servono account su quei servizi.
- Nel karaoke la registrazione fa da voce guida. Il testo si colora secondo le sillabe cantate, mantenendo le parole intere. La riga successiva resta in anteprima e i passaggi tra righe sono sfumati.
- La **corona rossa** si svuota negli ultimi **2,2 secondi** prima di una nuova entrata, non a ogni cambio di riga. I pulsanti sotto il lettore consentono di provare strofe, ritornelli o altri passaggi, a seconda del canto.
- In **Schermo intero** il lettore e i comandi spariscono: rimangono il testo e la corona agli attacchi. Tocca il testo o premi Esc per tornare ai comandi.
- Il **PDF** è in A4 verticale: un foglio di copertina e indice, seguito da due fogli di testi, fronte-retro, con due colonne per facciata. Stampa selezionando **ribalta sul lato lungo**. Per ristampare solo i canti, scegli le pagine 3–6.

## Repertorio

| N. | Canto | MP3 | Karaoke | Accordi |
|---|---|---|---|---|
| 1 | Il Natale di Francesco | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/il-natale-di-francesco.html) | — |
| 2 | Santa Notte | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/santa-notte.html) | La maggiore* |
| 3 | Venite Fedeli | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/venite-fedeli.html) | Fa maggiore* |
| 4 | Magnificat (1) | — | — | — |
| 5 | Sarà Natale se | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/sara-natale-se.html) | — |
| 6 | Tu scendi dalle stelle | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/tu-scendi-dalle-stelle.html) | Sol maggiore* |
| 7 | Magnificat – RNS | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/magnificat-rns.html?v=39) | — |
| 8 | Il Signor verrà – Jingle Bells | — | — | — |
| 9 | È Natale – Forza Venite Gente | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/e-natale.html) | — |
| 10 | Batti le ali | Sì | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/batti-le-ali.html) | — |
| 11 | Laudato sii, Signore mio | Melodia strumentale | [Apri](https://gfantola.github.io/Canti-Presepe-2026/karaoke/laudato-sii.html?v=38) | — |

\* Accompagnamenti semplificati da verificare durante le prove; non sono trascrizioni delle registrazioni. La trasposizione modifica soltanto gli accordi a schermo, non l’audio.

**Magnificat (1)** e **Il Signor verrà – Jingle Bells** restano consultabili come testo: non hanno un MP3 nel libretto. Il **Magnificat RNS** è un canto distinto e ha il suo karaoke.

## Struttura e manutenzione

Applicazione statica HTML, CSS e JavaScript pubblicata via GitHub Pages dal branch `main`.

- `index.html`: repertorio (`songs`), collegamenti ai karaoke (`karaokePages`), modalità di lettura, accordi e preferenze. I riferimenti storici ai servizi esterni rimangono nei dati `songs.links`, ma non vengono mostrati nelle schede con karaoke.
- `karaoke/`: una pagina HTML e un file di tempi per ogni registrazione; i karaoke condividono `karaoke.js` e `karaoke.css`.
- I file **MP3** sono nella cartella principale. Conservare i nomi esatti, anche maiuscole, spazi e accenti: sia le schede sia il karaoke usano quelle registrazioni.
- `Canti_Presepe_2026_da_stampare.pdf`: libretto per la stampa.

Se cambia il testo, controllare sia i tempi del karaoke sia gli eventuali riferimenti agli accordi (`harmony.rows`). Nel karaoke aggiornare separatamente i tempi se cambia la registrazione. Dopo una modifica, aggiornare la versione nel footer e qui, e verificare su GitHub Pages testo, audio e pulsanti dei canti interessati.

Il testo incorporato si può consultare anche da una copia locale. Il sito online e gli MP3 non sono garantiti offline. L’opzione **Schermo acceso** usa la Screen Wake Lock API dove supportata; il dispositivo può sospenderla quando la pagina passa in secondo piano.

## Cronologia

| Versioni | Modifiche principali |
|---|---|
| V1–V18 | Libretto digitale, otto MP3, ricerca e preferiti, accordi opzionali, trasposizione e opzione Schermo acceso |
| V19–V21 | Correzione del testo di *Venite Fedeli* e PDF A4 fronte-retro a tre colonne, con i loghi |
| V22–V23 | Primi karaoke: *Venite Fedeli* e *Il Natale di Francesco* |
| V24 | Pulsante rosso **Karaoke** accanto all’MP3, al posto delle icone dei servizi esterni |
| V25–V26 | *Magnificat RNS* e *Santa Notte*; corona circolare per gli attacchi su tutti i karaoke pubblicati |
| V27–V30 | Aggiunti *Sarà Natale se*, *Tu scendi dalle stelle*, *È Natale* e *Batti le ali*: karaoke per tutti gli otto canti con MP3 |

## Diritti e crediti

Progetto a supporto del Presepe Vivente della Parrocchia Salesiana San Paolo. I diritti sui testi, sulle composizioni, sugli arrangiamenti, sulle registrazioni e sulle immagini appartengono ai rispettivi titolari. La pubblicazione è subordinata alle necessarie autorizzazioni.

### Versione 31

Solo per **Tu scendi dalle stelle**, il karaoke permette di scegliere **Con voce** (audio originale) o **Base con guida** (accompagnamento senza cantato con melodia strumentale). Il cambio traccia riporta il brano all’inizio e non avvia la riproduzione. Sillabe, conto alla rovescia, prove di attacco e schermo intero sono identici per entrambe le tracce. Il pulsante **Ascolta MP3** e gli altri canti non cambiano.

### Versione 32

L’ultima riga del libretto contiene **Controlla aggiornamenti**. La versione installata è confrontata con `version.json` senza cache: una versione nuova si apre con un URL non memorizzato. L’opzione non cancella preferenze o preferiti e richiede una connessione.

Per rendere rilevabili i prossimi rilasci, incrementare insieme il numero a piè di pagina, l’attributo `data-version` e `version.json` nello stesso commit di pubblicazione.

### Versione 33

Dalla cima del libretto si può anche trascinare verso il basso e rilasciare per controllare gli aggiornamenti. Il gesto non si attiva mentre si scorre il testo più in basso. Il pulsante in fondo resta disponibile.

### Versione 34

Tutti e otto i karaoke offrono **Con voce**, con la registrazione originale, e **Base con guida**, con l’accompagnamento e la melodia strumentale. Sillabe, corona degli attacchi, schermo intero e pulsante **Ascolta MP3** restano invariati. In *Tu scendi dalle stelle* è stato rifinito il sostegno delle note lunghe della guida. I due canti senza MP3 restano disponibili come testo.

### Versione 35

In **È Natale** la melodia strumentale della **Base con guida** è più presente (+3 dB sulla guida), senza cambiare attacchi, tonalità o sillabe. Gli altri karaoke e la traccia **Con voce** non cambiano.

### Versione 36

Nelle due strofe di **Il Natale di Francesco** gli attacchi della guida strumentale sono allineati ai tempi delle sillabe già pubblicati. Il testo, la traccia **Con voce**, il ritornello e il ponte non sono stati rielaborati.

### Versione 37

Aggiunto il canto n. 11, **Laudato sii, Signore mio**, con il ritornello e le sette strofe trascritte dal foglio fornito. Aggiornato anche il PDF A4 fronte-retro, sempre a tre colonne per facciata. Nessun cambiamento ai karaoke esistenti.

### Versione 38

Il canto n. 11, **Laudato sii, Signore mio** (*Il canto della creazione*, Giosy Cento), ha il proprio karaoke: sette strofe, ritornello dopo ognuna, sillabe sincronizzate, indicatore d’attacco e accesso diretto alle strofe. Due MP3 strumentali con lo stesso tempo: **Melodia in evidenza** e **Base con guida**. Nuovo accompagnamento per il libretto, con la melodia controllata sul [riferimento MIDI della Parrocchia Santa Cecilia](https://www.parrocchie.it/bari/santacecilia/midi/canti_i.htm). La [registrazione originale](https://music.amazon.it/tracks/B00LR5JBIE) è linkata, non copiata. Il PDF non cambia.

### Versione 39

PDF reimpaginato con copertina, indice, due fogli di testo fronte-retro, interlinea maggiore e una riga vuota tra le strofe. Uniformata la grafia «Salvatore» nel libretto, nella stampa e nel karaoke del Magnificat RNS, senza modificare audio o tempi.

### Versione 40

PDF interamente in A4 verticale: copertina e indice, seguiti da due fogli fronte-retro con testi in due colonne. Mantenute l’interlinea ampia e la riga vuota tra le strofe. Per la stampa fronte-retro si ribalta sul lato lungo. Testi, MP3 e karaoke invariati.

### Versione 41

Rimossa la seconda occorrenza della strofa iniziale di *Tu scendi dalle stelle* dal libretto online e dal PDF. Allineati gli accordi al testo rimasto. Audio, karaoke e formato A4 verticale invariati.

### Versione 42

Riunito l’intero canto *È Natale – Forza Venite Gente* nella pagina 3 dei testi, senza cambiare le parole né il formato verticale.

### v43 · 12/12/2026

Nuova copertina ad acquerello nel PDF scaricabile. Indice e quattro pagine dei canti invariati rispetto alla v42; tutto in A4 verticale.

### v44 · 13/12/2026

- Aggiunta la sezione **Copione** («Segni del suo Amore»), leggibile da smartphone e disponibile anche in PDF. Repertorio, karaoke e PDF dei canti invariati.

### v45 · 13/12/2026

- Copione con palette, intestazione e schede del libretto dei canti. Evidenziazione locale per personaggio, con dimensione del testo e tema regolabili. I PDF restano invariati.

### v46 · 13/12/2026

- Rimosso Frate Bernardo dall’elenco del copione digitale e dal relativo PDF; battute, quadri e libretto dei canti invariati.
- Aggiunta anteprima interna per entrambi i PDF, con chiusura sempre visibile. Rigenerare le pagine con `python scripts/anteprime-pdf.py` (PyMuPDF e Pillow) quando si aggiorna un PDF.
