# AppTecnico

AppTecnico è un’app Android per tecnici che fanno manutenzione e assistenza su caldaie e impianti. Riunisce in un solo posto l’agenda degli appuntamenti, le schede dei clienti e i dati degli impianti, così puoi ritrovare indirizzo, recapito, modello e matricola senza rileggere ogni volta la distinta cartacea.

[Scarica l’APK dall’ultima release](https://github.com/dona70778-prog/AppTecnico/releases/latest)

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
