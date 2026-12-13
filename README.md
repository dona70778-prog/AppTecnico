# AppTecnico

**Italiano** · [English](README.en.md)

**Agenda, clienti e impianti. Tutto a portata di mano durante un intervento.**

AppTecnico è un’app Android per chi fa manutenzione e assistenza su caldaie e impianti. Apri l’agenda per vedere i prossimi appuntamenti, poi ritrova indirizzo, recapito, modello e matricola senza sfogliare la distinta cartacea.

**[Scarica l’APK per Android](https://github.com/dona70778-prog/AppTecnico/releases/latest)** · [Come installare e aggiornare](#installazione-e-aggiornamenti)

**[Apri AppTecnico web su iPhone](https://dona70778-prog.github.io/AppTecnico/iphone/)** · In Safari: **Condividi → Aggiungi alla schermata Home**.

Versione web di prova: agenda, schede clienti e impianti, ricerca e backup cifrato. Parte con un archivio vuoto, resta sul dispositivo e non si sincronizza con Android. Usa dati fittizi per il collaudo; non comprende scansione OCR o importazione dell'archivio Android.

## Dentro l’app

| Agenda compatta | Scheda impianto | Moduli tecnici |
| :---: | :---: | :---: |
| <img src="docs/schermate/agenda.png" width="220" alt="Agenda compatta con tre interventi dimostrativi e i relativi orari"> | <img src="docs/schermate/impianto.png" width="220" alt="Scheda impianto con modello e matricola in due righe separate"> | <img src="docs/schermate/moduli.png" width="220" alt="Menu con i sei moduli tecnici di AppTecnico"> |

*Schermate dimostrative di AppTecnico 1.4.26, con dati fittizi.*

## Cosa puoi fare

- **Consultare l’agenda e gli interventi.** L’agenda compatta mette in evidenza gli orari, così puoi vedere più appuntamenti senza scorrere.
- **Trovare un cliente o un impianto.** Cerca per nome, cognome o indirizzo. Puoi anche filtrare per marca, modello o matricola. Se nella scheda è presente un numero, puoi aprire il telefono da lì.
- **Importare clienti da una distinta cartacea.** Scatta una foto o sceglila dalla galleria. L’app prova a leggere i dati con il riconoscimento del testo (OCR). Prima di salvare, controlla e correggi i campi nell’anteprima, soprattutto indirizzi, recapiti e matricole. La foto non viene archiviata nella scheda cliente.
- **Importare schede già preparate.** In **Clienti → Scegli pacchetto di schede**, apri un JSON compatibile. Puoi selezionare insieme le nuove schede; l’anteprima segnala i possibili duplicati prima del salvataggio. I PDF delle schede vanno prima convertiti in un pacchetto compatibile. I backup `.sdf` di ClimaNET non si importano direttamente.

## Archivio e cambio telefono

L’archivio è salvato sul dispositivo e non si sincronizza automaticamente. Da **Clienti → Archivio sul dispositivo** puoi esportarlo in JSON. Sul nuovo telefono usa **Ripristina da file di backup**. Il ripristino sostituisce l’archivio presente: se il nuovo telefono contiene già schede, esporta prima una copia separata.

Il file di backup può contenere dati personali dei clienti. Conservalo in un posto protetto e non caricarlo in questo repository, nelle release o nelle segnalazioni pubbliche.

## Installazione e aggiornamenti

- **Prima installazione:** scarica il file `.apk` dalla [pagina dell’ultima release](https://github.com/dona70778-prog/AppTecnico/releases/latest) e aprilo sul telefono.
- **App già installata:** usa **Aggiorna** in alto a destra. In alternativa, apri l’APK della nuova versione e installalo sopra quello esistente, senza disinstallare l’app.

Per segnalare un problema, indica la versione di AppTecnico, il modello del telefono e i passaggi per ripeterlo. Usa esempi fittizi o oscura nomi, indirizzi e numeri di telefono negli screenshot.
