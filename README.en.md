# AppTecnico

[Italiano](README.md) · **English**

**Schedule, customers, and equipment details. All at hand on a service call.**

AppTecnico is an Android app for technicians who service and maintain boilers and heating systems. See your upcoming appointments, then look up the customer’s address, phone number, equipment model, and serial number without sorting through paper job sheets.

**[Download the Android APK](https://github.com/dona70778-prog/AppTecnico/releases/latest)** · [Installation and updates](#installation-and-updates)

**[Open AppTecnico web on iPhone](https://dona70778-prog.github.io/AppTecnico/iphone/)** · In Safari: **Share → Add to Home Screen**.

Web trial: schedule, customer and equipment records, search, and encrypted backups. It starts with an empty archive, stores it on the device, and does not sync with Android. Use mock data for testing; OCR and Android archive import are not included.

## A look inside the app

| Compact schedule | Equipment record | Service modules |
| :---: | :---: | :---: |
| <img src="docs/schermate/agenda.png" width="220" alt="Compact schedule showing three sample appointments and their start times"> | <img src="docs/schermate/impianto.png" width="220" alt="Equipment record with the model and serial number on separate rows"> | <img src="docs/schermate/moduli.png" width="220" alt="Menu showing the six AppTecnico service modules"> |

*AppTecnico 1.4.26 screenshots, with sample data. The interface shown is in Italian.*

## What you can do

- **Check your schedule and service visits.** The compact layout highlights start times so you can see more appointments without scrolling.
- **Look up a customer or a piece of equipment.** Search by first name, last name, or address, or filter by brand, model, or serial number. If the record includes a phone number, you can open the dialer from there.
- **Import customers from a paper job sheet.** Take a photo or pick one from the gallery. The app uses optical character recognition (OCR) to read the sheet. Review and correct the preview before saving, especially addresses, contact details, and serial numbers. The photo is not stored in the customer record.
- **Import prepared customer records.** Go to **Clienti → Scegli pacchetto di schede** (Customers → Choose a records package) and open a compatible JSON file. You can select new records together and review potential duplicates before saving. PDF records must first be converted to a compatible package. ClimaNET `.sdf` backups cannot be imported directly.

## Backups and switching phones

Your records are stored on your device and do not sync automatically. To export a JSON backup, go to **Clienti → Archivio sul dispositivo** (Customers → On-device archive). On the new phone, select **Ripristina da file di backup** (Restore from backup file). Restoring replaces the existing archive, so export a separate copy first if the new phone already holds records.

Backups may contain personal customer information. Keep them somewhere secure and don't upload them to this repository, its releases, or public issue reports.

## Installation and updates

- **First-time installation:** download the `.apk` file from the [latest release](https://github.com/dona70778-prog/AppTecnico/releases/latest) and open it on your phone.
- **Already installed:** tap **Aggiorna** (Update) in the top-right corner. You can also download the new APK and install it over the current version without uninstalling the app.

When reporting a problem, include the AppTecnico version, your phone model, and the steps to reproduce it. Use sample data or hide names, addresses, and phone numbers in screenshots.
