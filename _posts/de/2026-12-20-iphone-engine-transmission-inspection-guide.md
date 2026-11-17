---
layout: post
title: "Motor und Getriebe mit iPhone und KI testen: Praxis-Guide am Beispiel eines Dreizylinder-DKG"
lang: de
date: 2026-12-20 18:52:05
categories: Auto
tags: [Kfz-Wissen, Getriebeprüfung, Gebrauchtwagencheck, Sensoranalyse]
description: "Sie machen eine Probefahrt mit einem Gebrauchtwagen oder vermuten Getriebeschlupf bzw. Ruckeln und haben nur ein iPhone dabei? Dieser Leitfaden zeigt, wie Sie Fahrsensordaten per iPhone aufzeichnen und von einer KI Motorleerlauf, Anfahrruckeln und Schaltvorgänge auswerten lassen – inklusive wichtiger Tipps für Fahrer und Smartphone."
keywords: "iPhone Getriebetest, KI Fahrzeugcheck, Dreizylinder Doppelkupplungsgetriebe, Kupplungsrupfen, Kupplungsschlupf, Gebrauchtwagen Probefahrt, Sensoranalyse"
image: /images/iphone-imu-upshift-crosscheck.webp
faq:
  - question: "Muss ich selbst Code schreiben, um das Frequenzspektrum zu berechnen?"
    answer: "Nein. Geben Sie einfach die vom iPhone exportierte JSON- oder CSV-Datei zusammen mit Ihren Notizen zu den Straßenverhältnissen an eine KI und bitten Sie sie um Zeitsynchronisation, Vibrationsanalyse und Diagramme."
  - question: "Welche Grenzen hat eine Prüfung mit dem iPhone?"
    answer: "Bei dieser Messung lag die reale Abtastrate des Beschleunigungssensors bei rund 100 Hz. Wie hoch die Motordrehzahl verfolgt werden kann, hängt von Abtastrate, Zylinderzahl und Vibrationsquelle ab. Restlebensdauer der Kupplung, thermisches Fading oder Ölverlust lassen sich per Smartphone ebenfalls nicht beurteilen."
  - question: "Warum sollte man zuerst Daten im Leerlauf an der Ampel aufzeichnen?"
    answer: "Bei laufendem Motor und stehendem Fahrzeug stören kaum Fahrbahnunebenheiten. Das eignet sich ideal, um die Schwerkraftrichtung zu bestimmen und Leerlaufvibrationen zu prüfen. Bei deutlicher Resonanz sollte eine Werkstatt nachsehen – verschlissene Motorlager lassen sich allein per Handy nicht sicher bestätigen."
  - question: "Wann gilt ein Anfahrruckeln als auffällig?"
    answer: "Ein kurzer Ruck beim Überfahren eines Schlaglochs oder beim Anhalten ist nicht zwingend ein Defekt. Treten jedoch beim sanften Anfahren auf ebener Straße oder beim langsamen Kriechen wiederholt anhaltende Längsvibrationen auf, lohnt sich eine Überprüfung."
  - question: "Wie erkennt man mit dem Smartphone Anzeichen für möglichen Kupplungsschlupf?"
    answer: "Synchronisieren Sie zuerst GPS-Geschwindigkeit und Vibrationsdaten und prüfen Sie, ob die Hauptfrequenz nach dem Hochschalten nahe an der Referenzlinie des nächsten Gangs liegt. Weicht sie dauerhaft ab und wirkt der Vortrieb träge, empfiehlt sich ein Werkstattcheck. Ein einzelner Ausreißer reicht für eine Diagnose nicht aus."
---

Gebrauchtwagen-Probefahrt ohne Diagnosegerät zur Hand? Befestigen Sie Ihr **iPhone** sicher, zeichnen Sie per App 5 bis 10 Minuten lang Sensordaten auf und lassen Sie eine **KI die Daten auswerten und visualisieren** – so erhalten Sie eine erste Einschätzung zu Motor und Getriebe.

Diese Methode lässt sich auf verschiedene Zylinderzahlen und Getriebetypen übertragen, wobei die Interpretation leicht variiert. Im Folgenden zeigen wir das Vorgehen an einem **Dreizylinder-Kompaktwagen mit Doppelkupplungsgetriebe (DKG / DCT)**.

---

## Was das iPhone messen kann – und was nicht

Das Smartphone hilft, auffällige Muster für eine gezielte Nachprüfung zu entdecken, ersetzt aber keine Werkstattuntersuchung.

- ✅ **Beobachtbare Phänomene**:
  - **Motorleerlauf**: Ob die dominierende Vibrationsfrequenz im Stand stabil bleibt und ob deutliche Resonanzen auftreten.
  - **Anfahr- und Langsamfahrruckeln**: Vergleich von Längs- und Vertikalvibrationen mit der Fahrbahn, um wiederkehrendes Ruckeln zu erkennen.
  - **Anzeichen von möglichem Schlupf**: Abgleich von Geschwindigkeit und Hauptfrequenz, um zu prüfen, ob Messpunkte nach dem Hochschalten dauerhaft von der Referenzlinie abweichen.
- ❌ **Allein per Handy kaum sicher zu beurteilen**:
  - **Schaltverhalten bei hohen Drehzahlen und thermisches Fading**: Die Abtastrate begrenzt den erfassbaren Frequenzbereich, und eine kurze Probefahrt bildet Probleme bei voll durchgewärmtem Antrieb oft nicht ab.

> **Unterschiede je nach Getriebetyp**:
> - **DKG / DCT (Doppelkupplung) & ASG / AMT (automatisiertes Schaltgetriebe)**: Feste Gangübersetzungen ermöglichen den Vergleich der Hauptfrequenz vor und nach dem Schaltvorgang, um verdächtigen Schlupf aufzuspüren.
> - **Klassische Wandlerautomatik (AT)**: Bei niedrigem Tempo tritt normaler Wandlerschlupf auf. Solange unklar ist, ob die Wandlerüberbrückungskupplung geschlossen ist, sollten Referenzlinien nicht allein als Schlupfbeweis gewertet werden.
> - **CVT (stufenloses Getriebe)**: Da sich die Übersetzung stufenlos ändert, greifen feste Gang-Referenzlinien nicht – Leerlauf- und Anfahrvibrationen lassen sich dennoch gut auswerten.

---

## Vorbereitung vor der Fahrt: Was Fahrer und iPhone beachten müssen

Damit die KI Fahrbahnstöße sauber von Fahrzeugvibrationen trennen kann, kommt es auf **feste Montage und Notizen zu besonderen Fahrsituationen** an.

### 1. Vier Punkte am iPhone
- **App & Abtastrate**: Laden Sie eine Sensor-Logging-App und aktivieren Sie unbedingt den **Roh-Beschleunigungssensor (auf 100 Hz eingestellt), das Gyroskop und die GPS-Geschwindigkeit**.
- **Standort & Empfang**: Erlauben Sie der App den „Genauen Standort“ und warten Sie vor dem Losfahren auf ein stabiles GPS-Signal. Bei metallbedampften Wärmeschutzscheiben hilft oft eine Position näher am Seitenfenster.
- **Flach fixieren, nicht berühren**: Befestigen Sie das iPhone auf einer festen, ebenen Fläche neben dem Wählhebel – vermeiden Sie Getränkehalter, den Schoß oder wackelige Halterungen. Bewegen Sie das Handy während der Aufnahme nicht, sonst erkennt die KI die Fahrzeuglängsachse nur schwer.
- **Stromsparmodus aus**: Deaktivieren Sie den „Stromsparmodus“, damit iOS die Abtastrate nicht drosselt oder die Aufzeichnung abbricht.

### 2. Zwei Punkte für den Fahrer
- **Sicherheit geht vor**: Starten Sie die Aufnahme vor dem Losfahren und stoppen Sie sie erst nach dem sicheren Abstellen. Bedienen Sie das Handy während der Fahrt nicht selbst, sondern überlassen Sie das dem Beifahrer.
- **Besondere Ereignisse notieren**: Wann ungefähr haben Sie ein Schlagloch oder eine Tempo-Schwelle überfahren, bis zum Stillstand gebremst oder eingeparkt? Geben Sie diese Zeiten der KI mit, um Fehlinterpretationen zu vermeiden.

### 3. Vier Pflichtmanöver auf der Probefahrt
Bauen Sie – sofern Verkehr und Tempolimit es zulassen – folgende Manöver ein:
1. **20–30 Sekunden Leerlauf an einer roten Ampel**: Liefert der KI eine ruhige Schwerkraft- und Leerlauf-Referenz.
2. **Mehrfaches sanftes Anfahren und Kriechen (5–15 km/h) auf ebener Strecke**: Zeigt, ob sich ein Ruckeln wiederholt.
3. **Gleichmäßiges Beschleunigen auf 60–70 km/h**: Lässt das Getriebe sauber hochschalten und erfasst Schaltvorgänge bei konstanter Fahrt oder leichter Last.
4. **Rückwärtsfahren auf einem ebenen, freien Platz**: Komplett anhalten, Rückwärtsgang einlegen, Umgebung prüfen und langsam zurücksetzen – achten Sie auf harte Einlegeschläge oder anhaltendes Ruckeln beim Rückwärtsfahren.

---

## Nach der KI-Auswertung zählen vor allem diese 3 Ergebnisse

Übergeben Sie die exportierte Datei (JSON / CSV) samt Streckennotizen an die KI und lassen Sie Zeitachsen abgleichen, filtern und plotten. Für Hersteller-Referenzlinien geben Sie zusätzlich **Gangübersetzungen, Achsübersetzung und Reifengröße der Antriebsachse** an.

### 1. Leerlauf an der Ampel: Ist die Frequenz stabil?
Im Leerlauf bleiben Hauptfrequenz und Oberschwingungen normalerweise stabil; ihre Lage hängt von Zylinderzahl und Leerlaufdrehzahl (z. B. 700–900 U/min) ab. Schwankt die Hauptfrequenz stark oder zeigt sich ein deutliches tieffrequentes Brummen, sollten Leerlaufregelung und Motorlager geprüft werden.

![Vibrationsspektrum und Hauptfrequenz über 22 Sekunden im Stand](/images/iphone-imu-idle-spectrum.webp)
*▲ Der blaue Peak oben zeigt, dass die stärkste Vibration dieses Fahrzeugs im Stand bei etwa 22,5 Hz liegt. Die grüne Linie darunter schwankt leicht zwischen 22,2 und 23,0 Hz. Achten Sie bei einem anderen Fahrzeug darauf, ob die grüne Linie ruhig verläuft – nicht auf exakt denselben Zahlenwert.*

### 2. Anfahrruckeln: Längs- vs. Vertikalvibrationen mit der Strecke abgleichen
Bitten Sie die KI, Längs- und Vertikalvibrationen jeweils auf **6–18 Hz** zu filtern und im selben Maßstab darzustellen. Prüfen Sie zuerst, ob beide Kurven gleichzeitig ausschlagen, und vergleichen Sie dann mit Ihren Streckennotizen.

![Übersicht der Anfahrbeschleunigungen und Langsamfahr-Vibrationskurven](/images/iphone-imu-launch-waveforms.webp)
*▲ Rot zeigt Längsvibrationen, Grau Vertikalvibrationen (gemeinsame linke Achse). Blau ist die Längsbeschleunigung, grün gestrichelt die Geschwindigkeit (rechte Achse). In Abschnitt 3 um etwa 212 s schlagen Rot und Grau gemeinsam stark aus – hier lohnt der Blick zurück, ob die Fahrbahn uneben war.*

- **Kurzer Stoß**: Dehnungsfugen, Temposchwellen oder das Anhalten verursachen oft einen kurzen Impuls. Ein einzelner Ausschlag belegt noch keinen Defekt.
- **Prüfenswert**: Treten beim sanften Anfahren auf glatter Straße oder beim Kriechen wiederholt **anhaltende Längsvibrationen bei kaum vorhandener Vertikalbewegung** auf, sollten Kupplung oder Aktuator geprüft werden.

**Auch beim Rückwärtsfahren funktioniert dieser Abgleich.** Suchen Sie zuerst das Rückwärts-Zeitfenster heraus und prüfen Sie, ob eine Vibration nur kurz auftritt oder bis zum Stillstand anhält.

![Geschätzte Geschwindigkeit und Längs-/Vertikalvibrationen beim Einparken](/images/iphone-imu-parking-reverse.webp)
*▲ Der schattierte Bereich zwischen ca. 539 und 547 s markiert das geschätzte Rückwärtsfahren. Die grün gestrichelte Linie zeigt die aus der Beschleunigung geschätzte Geschwindigkeit (negative Werte = Rückwärtsfahrt). Vergleichen Sie die rote Längsvibrationskurve mit Ihrem Fahreindruck.*

### 3. Schlupf beim Schalten? Geschwindigkeit und Vibrationsfrequenz abgleichen
Lassen Sie die KI zuerst GPS-Geschwindigkeit und Beschleunigungsdaten zeitsynchronisieren. In diesem Test wurde ein Versatz von rund **0,5 Sekunden** korrigiert; bei anderen Smartphones oder Apps kann die Verzögerung abweichen. Prüfen Sie danach die Gang-Referenzlinien anhand von Werksübersetzung und Reifengröße.

![Verteilung von Geschwindigkeit und Vibrationsfrequenz mit geschätzten Ganglinien](/images/iphone-imu-gear-map.webp)
*▲ Betrachten Sie zunächst das linke Diagramm. Jeder Punkt steht für Geschwindigkeit und Hauptfrequenz eines Zeitfensters, die gestrichelten Linien sind aus den Messdaten geschätzte Gang-Referenzlinien. Entlang derselben Schrägen steigt mit höherem Tempo auch die Hauptfrequenz.*

![Wechsel der Hauptfrequenz vor und nach dem Hochschalten bei ähnlichem Tempo](/images/iphone-imu-upshift-crosscheck.webp)
*▲ Beide schattierten Bereiche liegen bei rund 59 km/h; der Median der Hauptfrequenz sinkt von 30,67 Hz auf 24,47 Hz. Nach Korrektur des minimalen Tempo-Unterschieds ergibt sich ein Messverhältnis von 0,7981 – nur rund 0,81 % Abweichung vom theoretischen Verhältnis 0,8046 zwischen 5. und 6. Gang.*

- **Einordnung**: Bei etwa 135 s liegt ein Punkt deutlich zu hoch, doch alle folgenden Messpunkte verlaufen eng an der Referenzlinie des 6. Gangs. In diesem Abschnitt zeigen sich **keine eindeutigen Anzeichen für anhaltenden Schlupf**; unter anderen Fahrbedingungen lässt sich Schlupf damit jedoch nicht ausschließen.

---

> **⚠️ Hinweis**: Diese Methode erkennt nur bestimmte Auffälligkeiten und dient als Anhaltspunkt für eine weitere Prüfung. Auch ein unauffälliges Messbild garantiert keinen völlig mängelfreien Zustand – achten Sie bei der Probefahrt stets selbst auf Geräusche, Vibrationen und Schaltrucke.
