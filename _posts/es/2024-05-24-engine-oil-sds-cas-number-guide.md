---
layout: post
title: "Tabla de comparación de los componentes comunes y números CAS del aceite para motor (SDS)"
lang: es
date:   2024-05-24 10:00:00
categories: Auto
tags: [Mantenimiento de coche, Especificaciones de aceite]
description: "Tabla de referencia para identificar los componentes químicos comunes en las Hojas de Seguridad (SDS) y sus números CAS, cubriendo aceites base del Grupo I al V (PAO, VHVI, GTL, ésteres), así como aditivos clave como antiportadores, limpiadores y dispersantes. Esta guía te enseñará a interpretar la composición de los aceites para motor."
keywords: "Aceite de motor, SDS, Número CAS, Aceite base, PAO, VHVI, GTL, Aditivos, ZDDP, Ésteres"
image: /images/engine-oil-sds.webp
faq:
  - question: "¿Qué es la SDS (Hoja de datos de seguridad) del aceite?"
    answer: "La SDS (Safety Data Sheet, Hoja de datos de seguridad) es el documento que contiene información sobre los componentes químicos principales y los números CAS del producto químico. Es un recurso importante para jugadores y profesionales para comprender los tipos de base de aceite (como PAO o aceites hidrogenados) y las proporciones de aditivos."
  - question: "¿Por qué una misma clasificación de aceite base tiene varios diferentes números CAS?"
    answer: "Dado que los aceites base son mezclas complejas de compuestos orgánicos, procesos distintos como el craqueo hidrogenado o la isomerización, así como la longitud de las cadenas carbonadas y la viscosidad, corresponden a diferentes registros químicos. Cabe destacar que solo mirar un número CAS no permite determinar al 100% el grado del aceite base; en ocasiones es necesario evaluar también el índice de viscosidad (VI)."
  - question: "¿Cuál es la función del ZDDP común en las listas?"
    answer: "El ZDDP (dialquiliditiofosfato de zinc) es el aditivo antiabrase y antioxidante más importante del aceite. Forma una película protectora extremadamente fina rica en fósforo y zinc sobre las superficies metálicas del motor, reduciendo significativamente la fricción metal contra metal a temperaturas y presiones extremas."
---

Muchos motociclistas, al seleccionar el aceite de motor, suelen tener curiosidad sobre si la etiqueta «sintético completo» en la botella se refiere a un PAO real (Grupo IV), ésteres (Grupo V), o una base oil altamente hidrogenada VHVI (Grupo III). Para desvelar los misterios del formulación del aceite de motor, el método más objetivo y directo es consultar la Hoja de Datos de Seguridad (HDS / SDS) de ese producto específico.

<figure>
  <img src="/images/sds_mobil_1_0w40_2026.webp" alt="Mobil 1 0W40 HDS">
  <figcaption align="center">HDS: Mobil 1 0W-40</figcaption>
</figure>

En los documentos de la HDS, cada componente químico se identifica con un conjunto exclusivo de números CAS (número de registro de sustancia química), lo que funciona como su «DNI». Para ayudarte a descifrar rápidamente estos códigos, este artículo recopila una tabla de referencia con los números CAS de los aceites base más comunes (Grupo I a V) y los aditivos principales (como ZDDP, detergentes, dispersantes, etc.).

<div style="margin-bottom: 20px; padding: 15px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; color: #262626;">
  <label for="casSearchInput" style="font-weight: bold; margin-right: 10px;">Búsqueda rápida:</label>
  <input type="text" id="casSearchInput" placeholder="Introduce el número CAS (ej. 68037-01-4)" style="padding: 8px; width: 250px; border: 1px solid #ccc; border-radius: 4px;">
  <button onclick="searchCAS()" style="padding: 8px 15px; background-color: #04384c; color: white; border: none; border-radius: 4px; cursor: pointer;">Buscar</button>
  <span id="searchResultMsg" style="color: #dc3545; margin-left: 10px; font-weight: bold;"></span>
</div>

<script>
function searchCAS() {
    const input = document.getElementById("casSearchInput").value.trim().toLowerCase();
    const msg = document.getElementById("searchResultMsg");
    msg.innerText = "";

    if (input === "") {
        msg.innerText = "¡Por favor, introduce un número CAS!";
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
        msg.innerText = "Número CAS no encontrado. Verifica el formato.";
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

| Categoría | <span style="display: inline-block; width:110px">Número CAS</span> | Nombre químico / Descripción |
| :--- | :--- | :--- |
| **Grupo IV<br>(Sintético PAO)** | 68037-01-4 | 1-Deceno, homopolímero, hidrogenado |
| | 68649-12-7 | Tetrámero de 1-deceno mezclado con trímero de 1-deceno, hidrogenado |
| | 68649-11-6 | 1-Deceno, dímero, hidrogenado |
| | 163149-29-9<br>*(y 8002-05-9)* | 1-Deceno, homopolímero, hidrogenado; polímero de octeno, deceno y dodeceno, hidrogenado; polímero olefínico C8, C12 |
| | 151006-63-2 | 1-Dodeceno, homopolímero, hidrogenado |
| | 151006-62-1 | 1-Dodeceno, trímero, hidrogenado |
| | 151006-60-9 | 1-Dodeceno, polímero con 1-deceno, hidrogenado |
| | 163149-28-8 | 1-Deceno, polímero con 1-octeno y 1-dodeceno, hidrogenado |
| **Grupo III<br>(GTL Gas-to-Liquid)** | 848301-69-9 | Destilados (Fischer-Tropsch), pesados, C18–50, ramificados, cíclicos y lineales |
| | 1262661-88-0 | Destilados (Fischer-Tropsch), pesados, C18–50, ramificados y lineales |
| **Grupo III<br>(VHVI Hidrocraqueo)** | 64741-89-5 | Aceites base parafínicos altamente hidrotratados |
| | 64742-54-7 | Aceites base parafínicos pesados altamente hidrotratados |
| | 64742-55-8 | Aceites base parafínicos ligeros altamente hidrotratados |
| | 64742-70-7 | Aceites parafínicos (petróleo), pesados desparafinados catalíticamente |
| | 72623-87-1 | Hidrocarburos parafínicos severamente hidrotratados (aceite) |
| | 72623-85-9 | Aceites lubricantes (petróleo), C20–50, a base de aceite neutro hidrotratado, alta viscosidad |
| | 72623-86-0 | A base de aceite neutro hidrotratado |
| | 178603-64-0 | Gasóleos (petróleo), vacío, hidrocraqueados, hidroisomerizados, hidrogenados, C15–30, **alto índice de viscosidad** |
| | 178603-65-1 | Gasóleos (petróleo), vacío, hidrocraqueados, hidroisomerizados, hidrogenados, C20–40, **alto índice de viscosidad** |
| | 178603-66-2 | Gasóleos (petróleo), vacío, hidrocraqueados, hidroisomerizados, hidrogenados, C25–55, **alto índice de viscosidad** |
| **Grupo I / II<br>(Aceites Minerales)** | 64741-50-0 | Destilados (petróleo), parafínicos ligeros |
| | 64741-50-5 | Destilados (petróleo), parafínicos ligeros |
| | 64741-52-2 | Destilados (petróleo), nafténicos ligeros |
| | 64742-65-0 | Destilados (petróleo), parafínicos pesados desparafinados con disolvente |
| | 64742-58-1 | Aceites lubricantes (petróleo), usados hidrotratados |
| | 64742-56-9 | Destilados (petróleo), parafínicos ligeros desparafinados con disolvente |
| | 64742-62-7 | Aceites residuales (petróleo), desparafinados con disolvente (Bright Stock) |
| **Grupo V<br>(Ésteres / Otros)** | 27178-16-1 | Adipato de diisodecilo |
| | 16958-92-2 | Aceites base sintéticos de éster |
| | 28472-97-1 | Azelato de diisodecilo (aceite base diéster) |
| | 9003-13-8 | Polialquilenglicol (PAG) |
| **Aditivos Antidesgaste<br>(ZDTP / ZDDP)** | 68649-42-3 | Dialquilditiofosfato de zinc (ZDTP) |
| | 84605-29-8 | Ácido fosforoditioico, ésteres mixtos de O,O-bis(1,3-dimetilbutilo e iso-Pr), sales de zinc |
| | 93819-94-4 | Bis(ditiofosfato) de zinc y bis[O-(6-metilheptilo)] bis[O-(sec-butilo)] |
| **Modificadores de Fricción<br>(MoDTC / MoDTP)** | 68958-92-7 | Ditiofosfato de molibdeno |
| | 68958-92-9 | Fosforoditioato de di(2-etilhexilo) de molibdeno |
| | 947-946-9<br>*(N.º CE)* | Trióxido de molibdeno, productos de reacción con hidrogenoditiofosfato de bis[O,O-bis(2-etilhexilo)] |
| **Antioxidantes** | 36878-20-3 | Bis(nonilfenil)amina |
| | 128-39-2 | 2,6-di-terc-butilfenol |
| | 1190625-94-5 | Alquilfenol C14-16-18 |
| **Detergentes** | 61789-86-4 | Sulfonato de calcio de petróleo |
| | 68783-96-0 | Ácidos sulfónicos, petróleo, sales de calcio, sobrebasificados |
| | 115733-09-0 | Sulfuro de fenato de alquilo de cadena larga de calcio |
| **Dispersantes** | Sin CAS | Succinimida de poliamina de poliolefina, poliol |
| | 296-404-1<br>*(N.º CE)* | Ésteres de ácido fosfórico |
| | 84605-20-9 | Poliisobutileno succinimida (PIBSI) |
| **Mejoradores de Viscosidad<br>(VM)** | 25038-36-2 | Copolímero de olefinas (OCP) |
| | 127883-08-3 | Arilpoliolefina, copolímero de etileno/propileno |
| **Depresores del Punto de Fluidez<br>(PPD)** | Sin CAS | Éster de polimetilmetacrilato |
| **Antiespumante** | 63148-62-9 | Polidimetilsiloxano (aceite de silicona) |

## Referencias
* [Estudiamos la composición del aceite - PAO Grupo IV, GTL, Hidrocracking - VHVI Grupo III, aceite mineral Grupo I; Grupos II, ésteres y otros. Oil-Club.ru](https://www.oil-club.ru/forum/topic/2120-izuchaem-sostav-masla-pao-group-iv-gtl-gidrokreking-vhvi-group-iii-mineralnoe-maslo-group-i-ili-ii-estery-itd/page/31/)