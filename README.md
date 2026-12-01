# Canti Presepe 2026

Libretto digitale dei canti del Presepe Vivente 2026 della Parrocchia Salesiana San Paolo di Cagliari, parte del progetto Liturgia digitale.

**Versione 18 — 01/12/2026, ore 10:49 (ora italiana)**

## Accesso

[Apri il libretto](https://gfantola.github.io/Canti-Presepe-2026/)

## Funzionalità

- Dieci canti, ricerca per numero, titolo e testo, preferiti, modalità chiara/scura e dimensione del testo regolabile.
- Schede uniformi, espandibili toccandole; comandi audio e preferiti indipendenti.
- Lettore MP3 discreto, prioritario rispetto ai collegamenti YouTube, Spotify e Amazon Music, allineati a destra.
- Modalità di lettura senza distrazioni e navigazione tra i canti.
- Accordi opzionali, nascosti al primo utilizzo; trasposizione per semitoni e ripristino della tonalità solo quando gli accordi sono visibili.
- Comando Schermo acceso, con indicazione dello stato effettivo.
- Preferenze salvate localmente nel browser.
- Versione, data e ora dell'ultimo aggiornamento nel footer.

## Repertorio

| N. | Canto | MP3 | Accordi |
|---|---|---|---|
| 1 | Il Natale di Francesco | Sì | — |
| 2 | Santa Notte | Sì | La maggiore* |
| 3 | Venite Fedeli | Sì | Fa maggiore* |
| 4 | Magnificat (1) | — | — |
| 5 | Sarà Natale se | Sì | — |
| 6 | Tu scendi dalle stelle | Sì | Sol maggiore* |
| 7 | Magnificat RNS | Sì | — |
| 8 | Il Signor verrà – Jingle Bells | — | — |
| 9 | È Natale – Forza Venite Gente | Sì | — |
| 10 | Batti le ali | Sì | — |

\* Accompagnamenti semplificati da verificare durante le prove del coro; non costituiscono trascrizioni certificate delle registrazioni. La trasposizione modifica soltanto gli accordi visualizzati, non l'audio.

## Struttura e manutenzione

Applicazione statica HTML, CSS e JavaScript, pubblicata tramite GitHub Pages; non richiede database o server dedicati.

- `index.html`: interfaccia, repertorio, collegamenti, loghi incorporati e logica dell'applicazione.
- `README.md`: documentazione e cronologia delle versioni.
- File MP3: nella stessa cartella di `index.html`, con i nomi esatti indicati nel repertorio JavaScript.

Per modificare un canto, aggiornare la relativa voce dell'array `songs` in `index.html`. Il campo `text` contiene il testo; `links` contiene i riferimenti ai servizi musicali; `audio` contiene il nome del file MP3. Il campo facoltativo `harmony` contiene `key` (tonalità originale in notazione internazionale) e `rows` (cambi di accordo associati alle righe del testo, con posizione del carattere e simbolo dell'accordo). Se si modifica un testo con accordi, verificare anche gli indici delle righe e le posizioni dei cambi armonici. Gli accordi sono visualizzati in notazione italiana.

Per pubblicare un aggiornamento, sostituire `index.html` e `README.md` nel branch `main`, aggiungendo soltanto eventuali nuovi MP3. Conservare i file audio esistenti. Aggiornare versione, data e ora italiana sia nel footer sia nel README. Verificare la pubblicazione su GitHub Pages e il funzionamento su smartphone.

## Schermo acceso e funzionamento offline

La funzione Schermo acceso utilizza la Screen Wake Lock API. Richiede un browser compatibile e un contesto sicuro (HTTPS); può essere sospesa quando la pagina passa in secondo piano o per decisione del sistema operativo. L'applicazione tenta di riattivarla al ritorno in primo piano se la preferenza è attiva.

Il testo è incorporato nell'HTML e può essere consultato da una copia locale. La disponibilità offline dell'intero sito pubblicato e delle registrazioni non è garantita: gli MP3 devono essere accessibili localmente o tramite rete, mentre i servizi esterni richiedono Internet.

## Criteri di sviluppo

Grafica sobria, minimalista, coordinata con il libretto dei canti della Messa; priorità agli smartphone; loghi della parrocchia e di Don Bosco; identità dell'app con Natività blu e oro. Conservare le funzionalità già approvate e distinguere gli accompagnamenti sperimentali da quelli verificati.

## Cronologia

| Versioni | Modifiche principali |
|---|---|
| V1–V4 | Sviluppo iniziale e identità grafica |
| V5–V7 | Collegamenti musicali, correzione del canto 8 e primo MP3 |
| V8–V15 | Lettori discreti e integrazione progressiva di otto MP3 |
| V16 | Servizi musicali sulla stessa riga del lettore, allineati a destra |
| V17 | Schede uniformi, dicitura Solo testo, apertura estesa e footer di versione |
| V18 | Accordi opzionali per tre canti, trasposizione condizionata alla loro visualizzazione, preferenze e Screen Wake Lock |

## Verifiche ancora necessarie

- Controllare i cambi di accordo con i musicisti durante le prove.
- Verificare resa grafica, riproduzione audio e Wake Lock su smartphone dopo la pubblicazione.
- Integrare eventuali revisioni dei testi e ulteriori accordi quando disponibili.

## Diritti e crediti

Progetto a supporto del Presepe Vivente della Parrocchia Salesiana San Paolo. I diritti sui testi, sulle composizioni, sugli arrangiamenti, sulle registrazioni e sulle immagini appartengono ai rispettivi titolari. La pubblicazione è subordinata alle necessarie autorizzazioni.
