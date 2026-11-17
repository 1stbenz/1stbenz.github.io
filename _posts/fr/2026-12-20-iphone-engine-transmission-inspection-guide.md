---
layout: post
title: "Tester l'état du moteur et de la boîte avec un iPhone et l'IA : guide pratique sur un 3-cylindres DCT"
lang: fr
date: 2026-12-20 18:52:05
categories: Auto
tags: [Connaissances Auto, Diagnostic Boîte, Inspection Occasion, Analyse Capteurs]
description: "Vous essayez une voiture d'occasion ou suspectez un patinage ou des broutages de boîte avec seulement un iPhone ? Découvrez comment enregistrer les capteurs en roulant, confier l'analyse à l'IA (ralenti, démarrage, passages de rapports) et les précautions essentielles avant de partir."
keywords: "iPhone test boîte vitesses, IA diagnostic voiture, 3 cylindres double embrayage DCT, broutage embrayage, patinage embrayage, essai voiture occasion, analyse capteurs IMU"
image: /images/iphone-imu-upshift-crosscheck.webp
faq:
  - question: "Faut-il écrire son propre code pour calculer le spectre fréquentiel ?"
    answer: "Non. Transmettez simplement le fichier JSON ou CSV exporté de l'iPhone avec vos notes sur l'état de la route à une IA, et demandez-lui de recaler les temps, d'analyser les vibrations et de tracer les graphiques."
  - question: "Quelles sont les limites d'un contrôle à l'iPhone ?"
    answer: "Lors de cet essai, la fréquence d'échantillonnage mesurée de l'accéléromètre était d'environ 100 Hz. Le régime moteur maximal observable dépend de cette fréquence, du nombre de cylindres et de la source vibratoire. Un téléphone ne peut pas non plus évaluer l'usure restante de l'embrayage, le fading thermique ou les fuites d'huile."
  - question: "Pourquoi enregistrer d'abord les données au ralenti à un feu rouge ?"
    answer: "Moteur tournant et véhicule à l'arrêt, les irrégularités de la chaussée n'interfèrent presque pas, ce qui est idéal pour estimer la direction de la gravité et observer les vibrations au ralenti. En cas de résonance marquée, faites contrôler en atelier : un smartphone seul ne confirme pas des supports moteur usés."
  - question: "Quel type de vibration au démarrage est considéré comme anormal ?"
    answer: "Un léger à-coup sur un nid-de-poule ou à l'arrêt complet n'est pas forcément une panne. En revanche, si des secousses longitudinales répétées et continues apparaissent lors de démarrages doux sur sol plat ou en rampage lent, un contrôle s'impose."
  - question: "Comment repérer des signes de patinage suspect avec un smartphone ?"
    answer: "Recalez d'abord la vitesse GPS avec les données de vibration, puis vérifiez si la fréquence dominante après un passage au rapport supérieur suit la ligne de référence du rapport suivant. Si elle s'en écarte durablement avec une sensation de manque de reprise, consultez un mécanicien. Un seul point isolé ne suffit pas à diagnostiquer un patinage."
---

Vous essayez une voiture d'occasion sans valise de diagnostic ? Fixez solidement votre **iPhone**, enregistrez 5 à 10 minutes de données de capteurs avec une application, puis laissez l'**IA analyser et tracer les courbes** pour obtenir un premier bilan du moteur et de la boîte de vitesses.

Cette méthode s'applique à différents nombres de cylindres et types de boîtes, avec une lecture légèrement adaptée. Voici une démonstration sur une **citadine trois cylindres à boîte double embrayage (DCT)**.

---

## Ce que l'iPhone peut mesurer… et ce qu'il ne peut pas

Le smartphone aide à repérer des anomalies à faire vérifier, mais ne remplace jamais un contrôle en atelier.

- ✅ **Phénomènes observables** :
  - **Ralenti moteur** : stabilité de la fréquence dominante à l'arrêt et présence éventuelle d'une résonance marquée.
  - **Broutage au démarrage et à basse vitesse** : comparaison des vibrations longitudinales et verticales avec l'état de la route pour voir si les secousses se répètent.
  - **Signes de patinage suspect** : croisement entre vitesse et fréquence dominante pour vérifier si les points après passage au rapport supérieur s'écartent durablement de la ligne de référence.
- ❌ **Difficile à confirmer au téléphone seul** :
  - **Passages à haut régime et perte d'efficacité à chaud** : la fréquence d'échantillonnage limite les fréquences mesurables, et un court essai ne reproduit pas toujours les défauts apparaissant uniquement moteur et boîte bien chauds.

> **Différences selon le type de boîte** :
> - **DCT (double embrayage) / BVR – AMT (robotisée simple embrayage)** : les rapports fixes permettent de comparer le saut de fréquence avant et après changement de vitesse pour déceler un patinage suspect.
> - **BVA classique (automatique à convertisseur de couple)** : un glissement hydraulique normal existe à basse vitesse. Sans savoir si le convertisseur est ponté (lock-up), ne jugez pas un patinage uniquement d'après les lignes de référence.
> - **CVT (variation continue)** : la démultiplication variant en continu, les lignes de rapports fixes ne s'appliquent pas, mais vous pouvez toujours observer les vibrations au ralenti et au démarrage.

---

## Préparation avant l'essai : le rôle du conducteur et de l'iPhone

Pour que l'IA distingue les défauts de la chaussée des vibrations mécaniques, tout repose sur **la fixation du téléphone et la prise de notes routières**.

### 1. Quatre réglages sur l'iPhone
- **Application et fréquence d'échantillonnage** : téléchargez une app d'enregistrement de capteurs et activez impérativement **l'accéléromètre brut (réglé à 100 Hz), le gyroscope et la vitesse GPS**.
- **Localisation et signal** : autorisez la « Position exacte » et vérifiez le verrouillage GPS avant de démarrer. Si un vitrage athermique affaiblit la réception, rapprochez le téléphone d'une vitre latérale.
- **À plat, fixé et intouché** : fixez le téléphone sur une surface plane et rigide près du sélecteur de vitesses — évitez porte-gobelets, genoux ou supports suspendus mobiles. Ne le déplacez pas pendant l'enregistrement, sinon l'IA peinera à identifier l'axe avant/arrière du véhicule.
- **Veille et économie d'énergie** : désactivez le « Mode économie d'énergie » afin qu'iOS ne bride pas la fréquence d'échantillonnage et n'interrompe pas la capture.

### 2. Deux réflexes pour le conducteur
- **Sécurité d'abord** : lancez l'enregistrement avant de partir et arrêtez-le une fois stationné. Si une manipulation s'impose en roulant, confiez-la au passager.
- **Noter les événements de route** : à quel moment environ avez-vous franchi un nid-de-poule, un ralentisseur, freiné jusqu'à l'arrêt ou reculé pour vous garer ? Signalez-le à l'IA pour éviter de fausses alertes.

### 3. Quatre manœuvres indispensables pendant l'essai
Lorsque la circulation et les limitations le permettent, réalisez ces quatre séquences :
1. **Ralenti à un feu rouge pendant 20–30 secondes** : fournit à l'IA une référence stable de gravité et de ralenti.
2. **Plusieurs démarrages doux et rampage à basse vitesse (5–15 km/h) sur sol plat** : permet de voir si des broutages se répètent.
3. **Accélération fluide jusqu'à 60–70 km/h** : laisse la boîte monter les rapports et capture des passages à vitesse stabilisée ou faible charge.
4. **Marche arrière sur une aire plane et dégagée** : arrêtez-vous complètement, engagez la marche arrière, vérifiez les alentours et reculez lentement en surveillant tout à-coup d'engagement ou broutage continu.

---

## Après analyse par l'IA, concentrez-vous sur ces 3 résultats

Transmettez le fichier exporté (JSON / CSV) et vos notes à l'IA pour qu'elle recale les temps, filtre et trace les graphiques. Pour afficher les courbes théoriques constructeur, ajoutez **les rapports de boîte, le rapport de pont et la dimension des pneus de l'essieu moteur**.

### 1. Ralenti au feu rouge : la fréquence est-elle stable ?
Au ralenti, la fréquence dominante et ses harmoniques restent normalement stables, selon le nombre de cylindres et le régime de ralenti (par ex. 700–900 tr/min). Si la fréquence dominante fluctue fortement ou s'accompagne d'un bourdonnement grave, faites contrôler le ralenti et les supports moteur.

![Spectre vibratoire et fréquence dominante sur 22 secondes à l'arrêt](/images/iphone-imu-idle-spectrum.webp)
*▲ Le pic bleu ci-dessus montre que la vibration la plus marquée à l'arrêt sur ce véhicule se situe vers 22,5 Hz. La courbe verte en dessous varie légèrement entre 22,2 et 23,0 Hz. Sur une autre voiture, vérifiez surtout la stabilité de la ligne verte plutôt que la valeur exacte.*

### 2. Broutage au démarrage : croiser vibrations longitudinales, verticales et état de la route
Demandez à l'IA de filtrer les vibrations longitudinales et verticales entre **6 et 18 Hz** et de les tracer à la même échelle. Regardez d'abord si les deux courbes montent ensemble, puis comparez avec vos notes de route.

![Vue d'ensemble des démarrages et formes d'onde vibratoires à basse vitesse](/images/iphone-imu-launch-waveforms.webp)
*▲ La courbe rouge représente les vibrations longitudinales et la grise les vibrations verticales (axe gauche). La courbe bleue est l'accélération longitudinale et la verte pointillée la vitesse (axe droit). Par exemple, dans le segment 3 vers 212 s, rouge et gris montent nettement ensemble : vérifiez si la chaussée était dégradée à cet instant.*

- **À-coup bref** : joints de dilatation, ralentisseurs ou arrêt complet peuvent provoquer une secousse passagère. Un pic isolé ne prouve pas une panne.
- **À faire contrôler** : si des démarrages doux sur sol plat ou un rampage lent déclenchent de façon répétée **des secousses longitudinales continues avec très peu de mouvement vertical**, faites vérifier l'embrayage ou son actionneur.

**La marche arrière s'analyse de la même façon.** Repérez d'abord la plage de recul, puis observez si la vibration est ponctuelle ou dure jusqu'à l'arrêt.

![Vitesse estimée et spectre longitudinal/vertical lors d'un stationnement en marche arrière](/images/iphone-imu-parking-reverse.webp)
*▲ La zone grisée vers 539–547 s correspond à la manœuvre estimée en marche arrière. La courbe verte pointillée est la vitesse estimée par l'accéléromètre (valeurs négatives = recul). Comparez la courbe rouge longitudinale à votre ressenti réel.*

### 3. Patinage lors des passages de rapports ? Croiser vitesse et fréquence
Faites d'abord recaler la vitesse GPS avec les données d'accélération par l'IA. Ici, un décalage d'environ **0,5 seconde** a été corrigé ; la latence peut varier selon le téléphone ou l'application. Vérifiez ensuite les lignes de référence avec les rapports d'origine et la taille des pneus.

![Distribution vitesse/fréquence et lignes de référence estimées par rapport](/images/iphone-imu-gear-map.webp)
*▲ Regardez d'abord le graphique de gauche. Chaque point représente la vitesse et la fréquence dominante sur une fenêtre de temps, et les pointillés sont les lignes de référence estimées à partir des mesures. En suivant une même diagonale vers la droite, plus la vitesse augmente, plus la fréquence monte.*

![Bascule de fréquence dominante avant et après passage au rapport supérieur à vitesse proche](/images/iphone-imu-upshift-crosscheck.webp)
*▲ Les deux zones grisées se situent autour de 59 km/h, et la fréquence dominante médiane passe de 30,67 Hz à 24,47 Hz. Après correction du léger écart de vitesse, le ratio mesuré est de 0,7981, soit environ 0,81 % d'écart par rapport au ratio théorique de 5e en 6e (0,8046).*

- **Comment interpréter** : un point isolé apparaît nettement haut vers 135 s, mais tous les points suivants suivent de près la ligne de référence de 6e. Cette séquence ne montre **aucun signe évident de patinage prolongé**, sans pouvoir exclure un patinage dans d'autres conditions d'utilisation.

---

> **⚠️ Attention** : Cette méthode ne détecte qu'une partie des anomalies et sert uniquement de base pour un contrôle approfondi. L'absence d'anomalie dans les données ne garantit pas un véhicule irréprochable : restez attentif aux bruits, vibrations et à-coups pendant l'essai.
