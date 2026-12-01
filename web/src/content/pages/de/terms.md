---
key: terms
lang: de
title: Nutzungsbedingungen
description: "Bedingungen für MoneroP2P: Swaps ohne Verwahrung, Sofort-Exchange mit MoneroP2P-Garantie, P2P Fiat, Gebühren und Pflichten."
updated: 2026-12-01
---

**Kurz:** MoneroP2P bietet drei Dienste: Atomic Swaps ohne Verwahrung, einen Sofort-Exchange mit Partner-Börsen über Trocador und den P2P-Fiat-Markt. Für Sofort-Tausche gilt die **MoneroP2P-Garantie**: Wenn du nicht erhältst, was du gekauft hast, und die Börse nicht erstattet, zahlen wir dir zurück, was du gesendet hast. Du bist für deine Schlüssel, deine Adressen und die Einhaltung der Gesetze deines Landes verantwortlich. Bei Abweichungen gilt die englische Fassung.

## Der Dienst

- **Atomic Swaps (USDT ↔ XMR).** Weboberfläche und Open-Source-Software zum Tausch mit unabhängigen Gegenparteien (Makern). Wir sind nicht Partei des Tauschs, verwahren keine Gelder und können keine Transaktionen rückgängig machen.
- **Sofort-Exchange (Krypto ↔ XMR).** Wir holen Angebote von Partner-Börsen über Trocador ein und legen den Tausch für dich an. Die gewählte Börse erhält deine Einzahlung und sendet die Coins; einige Minuten lang hält sie die Gelder, nicht MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** Markt von Person zu Person, um XMR mit lokalem Geld zu kaufen und zu verkaufen. Jede Order nutzt ein 2-von-3-Multisig-Treuhandkonto in Monero mit einem Schlichter, den MoneroP2P betreibt. Die Geldzahlung läuft außerhalb der Plattform. Es gibt keine Obergrenze pro Order: Jede Anzeige legt ihr Minimum und Maximum fest. Die offizielle Anzeige von MoneroP2P auf diesem Markt nutzt den Sofort-Exchange.

## Teststatus

Atomic Swaps laufen mit echtem Geld auf Arbitrum One (USDT) und Monero, mit höchstens 100 USDT pro Swap, vom Vertrag erzwungen. Es gibt auch einen Übungsmodus in Testnetzen (Testnet); Test-Token haben keinen Wert. Der Vertrag wurde mit automatischen Werkzeugen geprüft (Halmos, Aderyn, Slither), hat aber kein externes Audit.

<a id="guarantee"></a>

## MoneroP2P-Garantie

**Was sie abdeckt.** Sofort-Tausche, die im Exchange von monerop2p.app und über die offizielle MoneroP2P-Anzeige in P2P Fiat angelegt wurden.

**Wann sie gilt.** Wenn du die Einzahlung wie im Tausch angegeben gesendet hast, nicht erhalten hast, was du gekauft hast, und die Börse nicht erstattet hat, zahlt dir MoneroP2P zurück, was du gesendet hast. Es gibt keinen Höchstbetrag. Wir zahlen in derselben Coin oder im Gegenwert in einer mit dir vereinbarten Coin an eine Adresse von dir.

**So reichst du einen Anspruch ein.**

1. Schreib uns innerhalb von **30 Tagen** nach Anlage des Tauschs über den [Telegram-Support](https://t.me/MoneroP2PFiatBot?start=support) (Befehl /support).
2. Gib die **Tausch-ID** an und, falls vorhanden, den Hash deiner Einzahlung.
3. Zuerst klären wir den Fall mit der Börse und Trocador. Liefert oder erstattet die Börse nicht, zahlen wir.

**Was sie nicht abdeckt.**

- Eine falsche Ziel- oder Rückerstattungsadresse, die du eingegeben hast.
- Einzahlungen in einer anderen Coin oder einem anderen Netz, nach Ablauf oder in anderer Höhe, wenn die Börse sie deshalb nicht zurückgeben kann.
- Gelder, die zurückgehalten werden, solange die Börse eine eigene Prüfung offen hat (zum Beispiel Compliance). Wir warten das Ende ab; liefert oder erstattet sie danach nicht, gilt die Garantie.
- Gelder illegaler Herkunft, sanktionierte Personen oder Adressen oder Missbrauchsversuche.
- Atomic Swaps und P2P-Orders zwischen Nutzern; sie schützt ihr Vertrag bzw. ihr Treuhandkonto und die Beschwerde, nicht diese Garantie.

## Daten bei Sofort-Tauschen

Die bei Trocador gelisteten Börsen verlangen, dass wir beim Anlegen eines Tauschs deine IP-Adresse, Sprache und Browserdaten zusammen mit der Tausch-ID speichern. Details stehen in der [Datenschutzerklärung](/de/privacy/).

## Deine Pflichten

- Deine Wiederherstellungsdatei und ihr Passwort sicher aufbewahren.
- Die eingegebenen Adressen prüfen.
- Innerhalb der Fristen des Vertrags, des Tauschs oder der Order handeln.
- Die Gesetze deines Landes einhalten, einschließlich Steuer- und Devisenvorschriften.
- Den Dienst nicht für rechtswidrige Zwecke nutzen.

## Gebühren

- **Atomic Swaps:** Der Vertrag erhebt bei jedem abgeschlossenen Swap eine prozentuale Gebühr, im Code auf 1 % begrenzt.
- **Sofort-Exchange:** Das Angebot enthält bereits die Gebühr der Börse und eine Marge von 1 % für MoneroP2P. Der angezeigte Betrag ist der, den du erhältst (ungefähr bei variablem Kurs).
- Die Netze erheben zusätzlich eigene Gebühren.

## Keine weiteren Garantien

Abgesehen von der oben beschriebenen MoneroP2P-Garantie wird die Software „wie besehen“ und ohne jede Gewährleistung bereitgestellt. Sie kann Fehler enthalten. Preise setzen Maker, Inserenten oder Börsen fest und können sich ändern.

## Haftungsbeschränkung

Abgesehen von der MoneroP2P-Garantie und soweit gesetzlich zulässig haften wir nicht für Verluste aus der Nutzung der Software, Nutzerfehlern, versäumten Fristen, dem Einfrieren von Geldern durch den USDT-Emittenten, Ausfällen von Netzen oder Nodes oder Handlungen von Makern, Inserenten oder anderen Dritten.

## Regionale Beschränkungen

Wir können den Zugang aus bestimmten Ländern aus rechtlichen Gründen sperren.

## Änderungen

Wir können diese Bedingungen aktualisieren. Das Datum „Zuletzt aktualisiert“ zeigt die gültige Fassung. Eine Änderung verringert nie die Garantie eines zuvor angelegten Tauschs.

## Kontakt

[Telegram-Support](https://t.me/MoneroP2PFiatBot?start=support) oder die [Kontaktseite](/de/contact/).
