---
key: terms
lang: it
title: Termini d’uso
description: "Condizioni d’uso di MoneroP2P: swap senza custodia, exchange istantaneo con la garanzia MoneroP2P, P2P Fiat, commissioni e responsabilità."
updated: 2026-12-01
---

**In breve:** MoneroP2P offre tre servizi: atomic swap senza custodia, un exchange istantaneo con exchange partner tramite Trocador e il mercato P2P Fiat. Gli scambi istantanei hanno la **Garanzia MoneroP2P**: se non ricevi ciò che hai comprato e l’exchange non ti rimborsa, ti restituiamo ciò che hai inviato. Sei responsabile delle tue chiavi, dei tuoi indirizzi e del rispetto delle leggi del tuo paese. In caso di differenze, prevale la versione inglese.

## Il servizio

- **Atomic swap (USDT ↔ XMR).** Interfaccia web e software open source per scambiare con controparti indipendenti (maker). Non siamo parte dello scambio, non custodiamo fondi e non possiamo annullare transazioni.
- **Exchange istantaneo (cripto ↔ XMR).** Chiediamo quotazioni a exchange partner tramite Trocador e creiamo lo scambio per te. L’exchange scelto riceve il tuo deposito e invia le monete; per qualche minuto i fondi li tiene lui, non MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** Mercato tra persone per comprare e vendere XMR con denaro locale. Ogni ordine usa un escrow multisig Monero 2 su 3 con un arbitro gestito da MoneroP2P. Il pagamento in denaro avviene fuori dalla piattaforma. Non c’è un limite per ordine: ogni annuncio fissa il suo minimo e massimo. L’annuncio ufficiale di MoneroP2P in quel mercato usa l’exchange istantaneo.

## Stato dei test

Gli atomic swap funzionano con denaro reale su Arbitrum One (USDT) e Monero, con un massimo di 100 USDT per swap imposto dal contratto. Esiste anche una modalità di prova su reti di test (testnet); i token di prova non hanno valore. Il contratto è stato verificato con strumenti automatici (Halmos, Aderyn, Slither) ma non ha un audit esterno.

<a id="guarantee"></a>

## Garanzia MoneroP2P

**Cosa copre.** Gli scambi istantanei creati nell’exchange di monerop2p.app e nell’annuncio ufficiale di MoneroP2P su P2P Fiat.

**Quando si applica.** Se hai inviato il deposito come indicato dallo scambio, non hai ricevuto ciò che hai comprato e l’exchange non ti ha rimborsato, MoneroP2P ti restituisce ciò che hai inviato. Non c’è un importo massimo. Paghiamo nella stessa moneta inviata o nel suo equivalente in un’altra moneta concordata con te, a un tuo indirizzo.

**Come fare reclamo.**

1. Scrivici entro **30 giorni** dalla creazione dello scambio tramite il [supporto Telegram](https://t.me/MoneroP2PFiatBot?start=support) (comando /support).
2. Indica l’**ID dello scambio** e, se lo hai, l’hash del tuo deposito.
3. Prima gestiamo il caso con l’exchange e con Trocador. Se l’exchange non consegna né rimborsa, paghiamo noi.

**Cosa non copre.**

- Un indirizzo di destinazione o di rimborso sbagliato inserito da te.
- Depositi in un’altra moneta o rete, inviati dopo la scadenza o per un importo diverso, quando l’exchange non può restituirli per questo motivo.
- Fondi trattenuti mentre l’exchange ha aperta una propria verifica (per esempio di conformità). Aspettiamo che finisca; se poi non consegna né rimborsa, la garanzia si applica.
- Fondi di origine illecita, persone o indirizzi sanzionati o tentativi di abuso.
- Gli atomic swap e gli ordini P2P tra utenti, protetti dal loro contratto o dal loro escrow e appello, non da questa garanzia.

## Dati degli scambi istantanei

Gli exchange elencati su Trocador richiedono che, alla creazione di uno scambio, conserviamo il tuo indirizzo IP, la lingua e i dati del browser collegati all’ID dello scambio. I dettagli sono nell’[informativa sulla privacy](/it/privacy/).

## Le tue responsabilità

- Conservare il file di recupero e la sua password.
- Verificare gli indirizzi che inserisci.
- Agire entro le scadenze del contratto, dello scambio o dell’ordine.
- Rispettare le leggi del tuo paese, comprese quelle fiscali e valutarie.
- Non usare il servizio per attività illecite.

## Commissioni

- **Atomic swap:** il contratto applica una commissione percentuale su ogni swap completato, con un tetto dell’1 % fissato nel codice.
- **Exchange istantaneo:** la quotazione include già la commissione dell’exchange e un margine dell’1 % per MoneroP2P. L’importo che vedi è quello che ricevi (approssimativo con tasso variabile).
- Le reti applicano anche le proprie commissioni.

## Nessun’altra garanzia

Salvo la Garanzia MoneroP2P descritta sopra, il software è fornito "così com’è", senza garanzie di alcun tipo. Può contenere errori. I prezzi sono fissati da maker, inserzionisti o exchange e possono cambiare.

## Limitazione di responsabilità

Salvo la Garanzia MoneroP2P, e nei limiti consentiti dalla legge, non rispondiamo di perdite derivanti dall’uso del software, errori dell’utente, scadenze mancate, congelamento di fondi da parte dell’emittente di USDT, guasti di reti o nodi, né di atti di maker, inserzionisti o altri terzi.

## Restrizioni regionali

Possiamo bloccare l’accesso da alcuni paesi per motivi legali.

## Modifiche

Possiamo aggiornare questi termini. La data di "Ultimo aggiornamento" indica la versione in vigore. Una modifica non riduce mai la garanzia di uno scambio creato prima.

## Contatti

[Supporto Telegram](https://t.me/MoneroP2PFiatBot?start=support) o la [pagina contatti](/it/contact/).
