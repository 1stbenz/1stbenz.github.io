---
layout: post
title: "Öl-SDS: Tabelle der häufigsten Inhaltsstoffe und zugehörige CAS-Nr.-Nummern"
lang: de
date:   2024-05-24 10:00:00
categories: Auto
tags: [Fahrzeugwartung, Ölspezifikationen]
description: "Vergleichstabelle der häufigsten chemischen Bestandteile und CAS-Nummern aus Sicherheitsdatenblättern (SDS) für Motoröle, einschließlich Basisölen Gruppe I bis V (PAO, VHVI, GTL, Estere) sowie Kernzusatzstoffe wie Verschleißschutzmittel, Reiniger und Dispergiermittel. Erlernen Sie, die Zusammensetzung von Motoröl zu verstehen."
keywords: "Motoröl, SDS, CAS-Nummer, Basisöl, PAO, VHVI, GTL, Additive, ZDDP, Ester"
image: /images/engine-oil-sds.webp
faq:
  - question: "Was ist die SDS (Sicherheitsdatenblatt) von Motoröl?"
    answer: "Die SDS (Safety Data Sheet) ist das Sicherheitsdatenblatt eines chemischen Produkts. Darin werden die wesentlichen chemischen Bestandteile des Motoröls sowie die CAS-Nummern aufgeführt und es dient als wichtiges Referenzdokument für Fahrer und Fachkräfte, um den Grundstofftypen (wie PAO oder Hydrosplitöl) und das Additivverhältnis zu verstehen."
  - question: "Warum hat dieselbe Grundölklasse mehrere verschiedene CAS-Nummern?"
    answer: "Grundöle sind komplexe Kohlenwasserstoffgemische. Verschiedene Prozesse (wie Hydrierung, Isomerisierung), Kettenlänge und Viskosität führen zu unterschiedlichen chemischen Registrierungsnummern. Es ist wichtig anzumerken, dass allein die CAS-Nummer nicht 100 % zuverlässig zur Bestimmung der Grundölklasse verwendet werden kann; manchmal muss auch auf den Viskozitätsindex (VI) zurückgegriffen werden."
  - question: "Welche Funktion hat die in der Liste häufig vorkommende ZDDP?"
    answer: "ZDDP (Dialkylidithiophosphat-Zink) ist das wichtigste Schmiermittel- und oxidationshemmende Additiv im Motoröl. Es bildet auf den Metalloberflächen des Motors einen extrem dünnen Phosphor/Zink-Schutzfilm, der die direkte Berührung und Abnutzung von Motorteilen bei extremen Temperaturen und Drücken erheblich reduziert."
---

Viele Motorradfahrer sind bei der Auswahl von Motorölen neugierig, ob die auf dem Flaschenlabel genannte „vollsynthetische" Basis tatsächlich aus echtem PAO (Gruppe IV), Estern (Gruppe V) oder stark hydriertem VHVI (Gruppe III) besteht. Um den Geheimnisvollen Aspekt des Ölformels zu enthüllen, ist der objektivste und direkteste Weg das Sicherheitsdatenblatt (SDS / MSDS) dieses Öls aufzusuchen.

<figure>
  <img src="/images/sds_mobil_1_0w40_2026.webp" alt="Mobil 1 0W40 SDS">
  <figcaption align="center">SDS: Mobil 1 0W-40</figcaption>
</figure>

In den SDS-Dokumenten wird jede chemische Komponente mit einer eigenen, exklusiven CAS-Nummer (Chemical Abstracts Service Number) gekennzeichnet; dies ist wie die „Identitätskarte" der Chemikalie. Um Ihnen zu helfen, diese kryptischen Codes schnell zu entschlüsseln, fasst dieser Artikel eine Übersichtstabelle der häufigsten Basisöle (Gruppe I–V) und Kernadditive (wie ZDDP, Detergentien, Dispergatoren usw.) samt ihren CAS-Nummern zusammen.

<div style="margin-bottom: 20px; padding: 15px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; color: #262626;">
  <label for="casSearchInput" style="font-weight: bold; margin-right: 10px;">Schnellsuche:</label>
  <input type="text" id="casSearchInput" placeholder="CAS-Nummer eingeben (z. B. 68037-01-4)" style="padding: 8px; width: 250px; border: 1px solid #ccc; border-radius: 4px;">
  <button onclick="searchCAS()" style="padding: 8px 15px; background-color: #04384c; color: white; border: none; border-radius: 4px; cursor: pointer;">Suchen</button>
  <span id="searchResultMsg" style="color: #dc3545; margin-left: 10px; font-weight: bold;"></span>
</div>

<script>
function searchCAS() {
    const input = document.getElementById("casSearchInput").value.trim().toLowerCase();
    const msg = document.getElementById("searchResultMsg");
    msg.innerText = "";

    if (input === "") {
        msg.innerText = "Bitte geben Sie eine CAS-Nummer ein!";
        return;
    }

    const table = document.querySelector("table");
    if (!table) return;

    const rows = table.getElementsByTagName("tr");
    let found = false;

    for (let i = 1; i < rows.length; i++) {
        rows[i].style.backgroundColor = "";
        rows[i].style.transition = "background-color 0.5s ease";

        const casCell = rows[i].getElementsByTagName("td")[1];
        if (casCell) {
            const casText = casCell.innerText || casCell.textContent;
            if (casText.toLowerCase().includes(input)) {
                rows[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
                rows[i].style.backgroundColor = "rgba(4, 56, 76, 0.15)"; 
                found = true;
                break;
            }
        }
    }

    if (!found) {
        msg.innerText = "CAS-Nummer nicht gefunden. Bitte Eingabeformat prüfen.";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    const inputField = document.getElementById("casSearchInput");
    if (inputField) {
        inputField.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                event.preventDefault();
                searchCAS();
            }
        });
    }
});
</script>

| Kategorie | <span style="display: inline-block; width:110px">CAS-Nummer</span> | Chemische Bezeichnung / Beschreibung |
| :--- | :--- | :--- |
| **Gruppe IV<br>(PAO-Synthetiköl)** | 68037-01-4 | 1-Decen, Homopolymer, hydriert |
| | 68649-12-7 | 1-Decen-Tetramer, gemischt mit 1-Decen-Trimer, hydriert |
| | 68649-11-6 | 1-Decen, Dimer, hydriert |
| | 163149-29-9<br>*(und 8002-05-9)* | 1-Decen, Homopolymer, hydriert; Polymer aus Octen, Decen und Dodecen, hydriert; C8-, C12-Olefinpolymer |
| | 151006-63-2 | 1-Dodecen, Homopolymer, hydriert |
| | 151006-62-1 | 1-Dodecen, Trimer, hydriert |
| | 151006-60-9 | 1-Dodecen, Polymer mit 1-Decen, hydriert |
| | 163149-28-8 | 1-Decen, Polymer mit 1-Octen und 1-Dodecen, hydriert |
| **Gruppe III<br>(GTL Gas-to-Liquid)** | 848301-69-9 | Destillate (Fischer-Tropsch), schwer, C18–50, verzweigt, cyclisch und linear |
| | 1262661-88-0 | Destillate (Fischer-Tropsch), schwer, C18–50, verzweigt und linear |
| **Gruppe III<br>(VHVI Hydrocracking)** | 64741-89-5 | Stark wasserstoffbehandelte paraffinische Basisöle |
| | 64742-54-7 | Stark wasserstoffbehandelte schwere paraffinische Basisöle |
| | 64742-55-8 | Stark wasserstoffbehandelte leichte paraffinische Basisöle |
| | 64742-70-7 | Paraffinöle (Erdöl), katalytisch entwachst, schwer |
| | 72623-87-1 | Stark wasserstoffbehandelte paraffinische Kohlenwasserstoffe (Öl) |
| | 72623-85-9 | Schmieröle (Erdöl), C20–50, wasserstoffbehandelt, neutralölbasiert, hochviskos |
| | 72623-86-0 | Wasserstoffbehandelt, neutralölbasiert |
| | 178603-64-0 | Gasöle (Erdöl), Vakuum-, hydrogespalten, hydroisomerisiert, hydriert, C15–30, **hoher Viskositätsindex** |
| | 178603-65-1 | Gasöle (Erdöl), Vakuum-, hydrogespalten, hydroisomerisiert, hydriert, C20–40, **hoher Viskositätsindex** |
| | 178603-66-2 | Gasöle (Erdöl), Vakuum-, hydrogespalten, hydroisomerisiert, hydriert, C25–55, **hoher Viskositätsindex** |
| **Gruppe I / II<br>(Mineralöle)** | 64741-50-0 | Destillate (Erdöl), leicht, paraffinisch |
| | 64741-50-5 | Destillate (Erdöl), leicht, paraffinisch |
| | 64741-52-2 | Destillate (Erdöl), leicht, naphthenisch |
| | 64742-65-0 | Destillate (Erdöl), lösungsmittelentwachst, schwer, paraffinisch |
| | 64742-58-1 | Schmieröle (Erdöl), wasserstoffbehandelt, gebraucht |
| | 64742-56-9 | Destillate (Erdöl), lösungsmittelentwachst, leicht, paraffinisch |
| | 64742-62-7 | Rückstandsöle (Erdöl), lösungsmittelentwachst (Bright Stock) |
| **Gruppe V<br>(Ester / Sonstige)** | 27178-16-1 | Diisodecyladipat |
| | 16958-92-2 | Synthetische Ester-Basisöle |
| | 28472-97-1 | Diisodecylazelat (Diester-Basisöl) |
| | 9003-13-8 | Polyalkylenglykol (PAG) |
| **Verschleißschutzadditive<br>(ZDTP / ZDDP)** | 68649-42-3 | Zinkdialkyldithiophosphat (ZDTP) |
| | 84605-29-8 | Phosphordithiosäure, gemischte O,O-Bis(1,3-dimethylbutyl- und iso-Pr)-ester, Zinksalze |
| | 93819-94-4 | Zink-bis[O-(6-methylheptyl)]-bis[O-(sec-butyl)]-bis(dithiophosphat) |
| **Reibungsmodifikatoren<br>(MoDTC / MoDTP)** | 68958-92-7 | Molybdändithiophosphat |
| | 68958-92-9 | Molybdän-di(2-ethylhexyl)phosphorodithioat |
| | 947-946-9<br>*(EG-Nummer)* | Molybdäntrioxid, Reaktionsprodukte mit Bis[O,O-bis(2-ethylhexyl)]hydrogendithiophosphat |
| **Antioxidantien** | 36878-20-3 | Bis(nonylphenyl)amin |
| | 128-39-2 | 2,6-Di-tert-butylphenol |
| | 1190625-94-5 | C14-16-18-Alkylphenol |
| **Detergentien** | 61789-86-4 | Calciumpetroleumsulfonat |
| | 68783-96-0 | Sulfonsäuren, Erdöl-, Calciumsalze, überbasisch |
| | 115733-09-0 | Langkettiges Calcium-Alkylphenat-Sulfid |
| **Dispergatoren** | Ohne CAS | Polyolefinpolyaminsuccinimid, Polyol |
| | 296-404-1<br>*(EG-Nummer)* | Phosphorsäureester |
| | 84605-20-9 | Polyisobutylensuccinimid (PIBSI) |
| **Viskositätsindex-Verbesserer<br>(VM)** | 25038-36-2 | Olefincopolymer (OCP) |
| | 127883-08-3 | Arylpolyolefin, Ethylen/Propylen-Copolymer |
| **Stockpunkterniedriger<br>(PPD)** | Ohne CAS | Polymethylmethacrylatester |
| **Entschäumer** | 63148-62-9 | Polydimethylsiloxan (Silikonöl) |

## Referenzmaterialien
* [Lernen Sie die Zusammensetzung von Motoröl kennen – PAO Gruppe IV, GTL, Hydrocracking – VHVI Gruppe III, Mineralöle Gruppe I; Gruppe II, Ester usw. Oil-Club.ru](https://www.oil-club.ru/forum/topic/2120-izuchaem-sostav-masla-pao-group-iv-gtl-gidrokreking-vhvi-group-iii-mineralnoe-maslo-group-i-ili-ii-estery-itd/page/31/)