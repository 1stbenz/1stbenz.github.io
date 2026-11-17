---
layout: post
title: "Outil d'Analyse des Données Temps Réel 1Hz BM6/BM200"
lang: fr
date: 2026-04-12 10:00:00
categories: Auto
tags: [Batterie Automobile, Moniteur de Batterie, Outils DIY]
description: "Convertissez les paquets hexadécimaux des journaux BM6 en données de tension et de température par seconde, avec segmentation automatique en graphiques distincts, superposition discrète de la température, lissage, plein écran, indicateurs de trajet et export CSV."
keywords: "BM6, Moniteur de Batterie, Données Temps Réel, Relevé de Tension, Relevé de Température, Analyse de Log, Décodage Hexadécimal, Export CSV, Batterie LiFePO4"
image: /images/bm6-cranking-preview.webp
faq:
  - question: "En quoi cet outil diffère-t-il de l'analyseur de démarrage ?"
    answer: "L'outil de démarrage traite l'échantillonnage rapide à 100 Hz lors du lancement moteur (cranking.add). Celui-ci est dédié aux trames temps réel à 1 Hz (paquets d15507), idéal pour suivre la tension de l'alternateur et la température sur de longs trajets."
  - question: "Comment l'outil extrait-il les bonnes données dans le fichier journal ?"
    answer: "Il recherche automatiquement les trames débutant par `d15507`, définies comme données temps réel dans le protocole BM6. Tant que le fichier contient les réceptions Bluetooth (receive), il est décodé."
  - question: "Est-il possible de télécharger les données traitées ?"
    answer: "Oui. Vous pouvez exporter l'ensemble des données en un seul CSV ou télécharger chaque segment séparément vers Excel ou vos outils d'analyse."
  - question: "Pourquoi les données sont-elles découpées en plusieurs graphiques ?"
    answer: "Lors d'un arrêt ou d'une coupure Bluetooth de plus de 60 secondes, tout afficher sur un seul axe crée de grands vides. L'outil découpe automatiquement chaque session en un graphique double axe (tension principale et température en teinte légère), avec lissage, indicateurs et mode plein écran."
  - question: "Y a-t-il des risques pour la vie privée lors du téléversement ?"
    answer: "Aucun risque. L'outil fonctionne à 100 % côté client (JavaScript) dans votre navigateur ; aucune donnée n'est envoyée vers un serveur."
---

<div id="bm6-realtime-container" style="max-width: 950px; margin: 20px auto; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #ffffff; color: #333333; padding: 25px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e5e7eb; position: relative;">

    <style>
        #bm6-realtime-container .action-row {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
        }
        #bm6-realtime-container .btn-primary {
            background: #04384c;
            color: #ffffff;
            border: none;
            padding: 11px 22px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            font-size: 14.5px;
            transition: opacity 0.2s ease;
        }
        #bm6-realtime-container .btn-primary:hover {
            opacity: 0.92;
        }
        #bm6-realtime-container .btn-success {
            background: #16a34a;
            color: #ffffff;
            border: none;
            padding: 11px 20px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            font-size: 14.5px;
            transition: opacity 0.2s ease;
            display: none;
        }
        #bm6-realtime-container .btn-success:hover {
            opacity: 0.92;
        }
        #bm6-realtime-container .charts-wrapper {
            display: flex;
            flex-direction: column;
            gap: 22px;
        }
        #bm6-realtime-container .segment-card {
            background: #ffffff;
            padding: 18px;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
            box-sizing: border-box;
            box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }
        #bm6-realtime-container .segment-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 14px;
            padding-bottom: 10px;
            border-bottom: 1px solid #f1f5f9;
        }
        #bm6-realtime-container .segment-title {
            color: #04384c;
            font-size: 16px;
            font-weight: 800;
        }
        #bm6-realtime-container .segment-subtitle {
            color: #64748b;
            font-size: 13px;
            font-weight: 500;
            margin-left: 8px;
        }
        #bm6-realtime-container .segment-actions {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }
        #bm6-realtime-container .btn-mini {
            background: #f8fafc;
            color: #04384c;
            border: 1px solid #cbd5e1;
            padding: 5px 11px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12.5px;
            font-weight: 600;
            transition: background 0.15s ease;
        }
        #bm6-realtime-container .btn-mini:hover {
            background: #e2e8f0;
        }
        #bm6-realtime-container .select-mini {
            background: #f8fafc;
            color: #04384c;
            border: 1px solid #cbd5e1;
            padding: 4px 8px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12.5px;
            font-weight: 600;
        }
        #bm6-realtime-container .select-mini:hover {
            border-color: #94a3b8;
        }
        #bm6-realtime-container .stats-grid {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 10px;
            margin-bottom: 16px;
        }
        #bm6-realtime-container .stat-card {
            padding: 10px 8px;
            border-radius: 9px;
            text-align: center;
        }
        #bm6-realtime-container .stat-label {
            font-size: 11.5px;
            font-weight: 600;
            margin-bottom: 3px;
        }
        #bm6-realtime-container .stat-value {
            font-size: 16.5px;
            font-weight: 800;
            line-height: 1.25;
            white-space: nowrap;
        }
        #bm6-realtime-container .stat-unit {
            font-size: 11px;
            font-weight: 600;
        }
        #bm6-realtime-container .stat-sub {
            font-size: 10.5px;
            color: #64748b;
            margin-top: 3px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        #bm6-realtime-container .chart-box {
            height: 330px;
            width: 100%;
            position: relative;
        }
        #bm6-realtime-container .chart-hint {
            margin-top: 8px;
            font-size: 11.5px;
            color: #94a3b8;
            text-align: right;
        }
        #bm6-realtime-container .segment-card.is-fullscreen {
            position: fixed;
            inset: 0;
            z-index: 99999;
            width: 100vw;
            height: 100vh;
            margin: 0;
            border-radius: 0;
            border: none;
            padding: 18px 24px;
            background: #ffffff;
            display: flex;
            flex-direction: column;
            overflow: auto;
            box-sizing: border-box;
        }
        #bm6-realtime-container .segment-card.is-fullscreen .chart-box {
            flex: 1 1 auto;
            height: auto;
            min-height: 420px;
        }
        @media (max-width: 820px) {
            #bm6-realtime-container .stats-grid {
                grid-template-columns: repeat(3, 1fr);
            }
        }
        @media (max-width: 480px) {
            #bm6-realtime-container .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    </style>

    <h2 id="ui-title" style="text-align: center; color: #04384c !important; margin-bottom: 22px; margin-top: 5px; font-weight: 800; font-size: 22px; background: none; border: none;">Outil d'Analyse des Données Temps Réel BM6</h2>

    <div
        style="background: rgba(4, 56, 76, 0.05); padding: 15px 20px; border-radius: 10px; margin-bottom: 20px; border-left: 5px solid #04384c; font-size: 14.5px; line-height: 1.6; color: #475569;">
        <strong id="ui-desc-title" style="color: #04384c;">Segmentation auto 1 Hz, graphiques double axe et export CSV</strong><br>
        <span id="ui-desc-body">Cet outil détecte automatiquement les <b style="color:#04384c;">paquets d15507</b>, sépare les pauses de plus de 60 secondes en graphiques distincts, superpose la température en teinte légère et calcule durée de trajet et valeurs extrêmes.</span>
    </div>

    <div
        style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 18px 20px; border-radius: 10px; margin-bottom: 22px; display: flex; flex-direction: column; align-items: center; gap: 12px;">
        <div class="action-row">
            <button id="uploadTrigger" class="btn-primary">📁 Téléverser un Fichier Log (.txt / .log)</button>
            <button id="downloadAllBtn" class="btn-success">📥 Tout exporter (CSV)</button>
        </div>
        <input type="file" id="logFileInput" accept=".txt,.log" style="display:none">
        <div id="status-text" style="color: #64748b; font-size: 14px; font-weight: bold; text-align: center;">Veuillez sélectionner un fichier contenant des trames temps réel</div>
    </div>

    <div id="chartsWrapper" class="charts-wrapper"></div>

</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns"></script>
<script src="https://cdn.jsdelivr.net/npm/hammerjs"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-zoom"></script>
<script src="/js/bm6-chart-utils.js"></script>

<script>
(function() {
    const GAP_THRESHOLD_SEC = 60;
    const I18N = {"downloadAll":"📥 Tout exporter (CSV)","downloadSingle":"📥 Télécharger le Fichier CSV","parsing":"Analyse de","parseFail":"❌ Aucune donnée valide trouvée. Vérifiez que le journal contient des paquets d15507.","segLabel":"Segment","smoothTitle":"Moyenne mobile centrée (n'affecte pas les indicateurs ni le CSV)","smoothOpts":["Données brutes","Lissage léger (5s)","Lissage moyen (15s)","Lissage fort (30s)","Tendance (60s)"],"fsOpen":"⛶ Plein écran","fsClose":"✕ Quitter plein écran","resetZoom":"🔄 Réinitialiser zoom","downloadSeg":"📥 CSV du segment","statDuration":"Durée trajet","statMaxV":"Tension max","statMinV":"Tension min","statAvgV":"Tension moy.","statTempRange":"Température","statCount":"Points valides","statCountUnit":"pts","statSampleSub":"Échant. 1 Hz","chartHint":"💡 Molette pour zoomer, glisser pour déplacer ; cliquer sur la légende pour masquer une courbe","vLabel":"Tension (V)","tLabel":"Température (°C)","tipV":"Tension","tipT":"Temp.","durFmt":{"h":"h ","m":"min ","s":"s"},"saveChart":"📷 Enregistrer capture","chartTitlePrefix":"Journal en temps réel BM6","chartNotFound":"Graphique introuvable.","saveFailed":"Échec de l'enregistrement de la capture : ","sharedTrip":"Trajet partagé","shareTitle":"Encoder ce segment en lien partageable","shareBtn":"🔗 Lien de partage","shareGenerating":"⏳ Génération...","shareCopied":"✅ Lien copié","sharePrompt":"Veuillez copier le lien de partage ci-dessous :","shareFailed":"Échec de la génération du lien de partage : ","decompressUnsupported":"Votre navigateur ne prend pas en charge la décompression de ce lien. Veuillez utiliser un navigateur plus récent.","invalidShareFormat":"Format de lien de partage invalide","unsupportedShareVer":"Version de données partagées non prise en charge","shareLoading":"⏳ Chargement du graphique depuis le lien partagé...","shareDecodeFail":"❌ Impossible de décoder le lien partagé : "};
    const fmtParseSuccess = (total, segs, dur) => `✅ <b style="color:#16a34a;">${total}</b> mesures extraites, réparties en <b style="color:#04384c;">${segs}</b> graphique(s) (Durée totale : ${dur}).`;
    const fmtStartSub = (t) => `Dès ${t}`;
    const fmtDelta = (d) => `Amplitude Δ ${d} V`;
    const fmtShareCopiedPts = (pts) => `✅ Copié (${pts} pts)`;
    const fmtShareSampleNote = (pts) => ` (long trajet sous-échantillonné à <b style="color:#04384c;">${pts}</b> pts)`;
    const fmtShareLoaded = (count, dur, sampleNote) => `🔗 Graphique chargé depuis le lien ! <b style="color:#16a34a;">${count}</b> mesures, durée ${dur}${sampleNote}.`;
    const fmtAvgTemp = (t) => `Moy. ${t} °C`;

    const fileInput = document.getElementById('logFileInput');
    const uploadTrigger = document.getElementById('uploadTrigger');
    const downloadAllBtn = document.getElementById('downloadAllBtn');
    const statusText = document.getElementById('status-text');
    const chartsWrapper = document.getElementById('chartsWrapper');

    let segments = [];
    let chartInstances = [];
    let currentFileBaseName = 'bm6_per_second_data';

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatTimeHMS(dateObj) {
        const h = String(dateObj.getHours()).padStart(2, '0');
        const m = String(dateObj.getMinutes()).padStart(2, '0');
        const s = String(dateObj.getSeconds()).padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    Chart.defaults.color = '#64748b';
    Chart.defaults.borderColor = '#e2e8f0';

    const crosshairPlugin = {
        id: 'crosshair',
        beforeDraw: chart => {
            if (chart.tooltip._active && chart.tooltip._active.length) {
                const ctx = chart.ctx;
                const activePoint = chart.tooltip._active[0];
                const x = activePoint.element.x;
                const topY = chart.scales.y.top;
                const bottomY = chart.scales.y.bottom;

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(x, topY);
                ctx.lineTo(x, bottomY);
                ctx.lineWidth = 1;
                ctx.strokeStyle = 'rgba(4, 56, 76, 0.35)';
                ctx.setLineDash([4, 4]);
                ctx.stroke();
                ctx.restore();
            }
        }
    };

    function formatDuration(totalSec) {
        const sec = Math.max(0, Math.round(totalSec));
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const s = sec % 60;
        if (h > 0) return `${h}${I18N.durFmt.h}${m}${I18N.durFmt.m}${s}${I18N.durFmt.s}`;
        if (m > 0) return `${m}${I18N.durFmt.m}${s}${I18N.durFmt.s}`;
        return `${s}${I18N.durFmt.s}`;
    }

    function smoothSeries(data, windowSize) {
        return window.BM6ChartUtils.smoothCentered(data, windowSize, { field: 'y', decimals: 3 });
    }

    function autoScaleDualY(chart) {
        const xScale = chart.scales.x;
        const vDataset = chart.data.datasets[0].data;
        const tDataset = chart.data.datasets[1].data;

        let minV = Infinity, maxV = -Infinity, foundV = false;
        for (let i = 0; i < vDataset.length; i++) {
            const xVal = vDataset[i].x;
            if (xVal >= xScale.min && xVal <= xScale.max) {
                if (vDataset[i].y < minV) minV = vDataset[i].y;
                if (vDataset[i].y > maxV) maxV = vDataset[i].y;
                foundV = true;
            }
        }
        if (foundV) {
            const vPad = (maxV - minV) * 0.15 || 0.15;
            chart.options.scales.y.min = minV - vPad;
            chart.options.scales.y.max = maxV + vPad;
        }

        let minT = Infinity, maxT = -Infinity, foundT = false;
        for (let i = 0; i < tDataset.length; i++) {
            const xVal = tDataset[i].x;
            if (xVal >= xScale.min && xVal <= xScale.max) {
                if (tDataset[i].y < minT) minT = tDataset[i].y;
                if (tDataset[i].y > maxT) maxT = tDataset[i].y;
                foundT = true;
            }
        }
        if (foundT) {
            const tPad = (maxT - minT) * 0.25 || 2;
            chart.options.scales.y1.min = minT - tPad;
            chart.options.scales.y1.max = maxT + tPad;
        }

        chart.update('none');
    }

    function computeSegmentStats(seg) {
        let minV = Infinity, maxV = -Infinity, sumV = 0;
        let minVTime = '', maxVTime = '';
        let minT = Infinity, maxT = -Infinity, sumT = 0;

        for (let i = 0; i < seg.rawRows.length; i++) {
            const [timeStr, v, t] = seg.rawRows[i];
            sumV += v;
            sumT += t;
            if (v > maxV) { maxV = v; maxVTime = timeStr; }
            if (v < minV) { minV = v; minVTime = timeStr; }
            if (t > maxT) maxT = t;
            if (t < minT) minT = t;
        }

        const n = seg.rawRows.length;
        const firstTs = seg.vData[0].x;
        const lastTs = seg.vData[n - 1].x;

        seg.startTimeStr = seg.rawRows[0][0];
        seg.endTimeStr = seg.rawRows[n - 1][0];
        seg.durationSec = Math.max(0, Math.round((lastTs - firstTs) / 1000));
        seg.count = n;
        seg.minV = minV;
        seg.maxV = maxV;
        seg.avgV = sumV / n;
        seg.deltaV = maxV - minV;
        seg.minVTime = minVTime;
        seg.maxVTime = maxVTime;
        seg.minT = minT;
        seg.maxT = maxT;
        seg.avgT = sumT / n;
        return seg;
    }

    function clearCharts() {
        document.body.style.overflow = '';
        chartInstances.forEach(c => c.destroy());
        chartInstances = [];
        chartsWrapper.innerHTML = '';
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const fsCard = chartsWrapper.querySelector('.segment-card.is-fullscreen');
            if (fsCard && fsCard._exitFullscreen) {
                fsCard._exitFullscreen();
            }
        }
    });

    function triggerCsvDownload(csvContent, filename) {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function renderSegmentCard(seg, idx) {
        const segNum = idx + 1;
        const card = document.createElement('div');
        card.className = 'segment-card';

        const tempRangeText = (seg.minT === seg.maxT) ? `${seg.minT}` : `${seg.minT}~${seg.maxT}`;
        const statCards = [
            {
                label: I18N.statDuration,
                value: formatDuration(seg.durationSec),
                sub: seg.isShared ? '' : fmtStartSub(seg.startTimeStr),
                color: '#3d5260',
                bg: 'rgba(61, 82, 96, 0.05)',
                border: 'rgba(61, 82, 96, 0.16)'
            },
            {
                label: I18N.statMaxV,
                value: seg.maxV.toFixed(2),
                unit: 'V',
                sub: `@ ${seg.maxVTime}`,
                color: '#3a6b8c',
                bg: 'rgba(58, 107, 140, 0.06)',
                border: 'rgba(58, 107, 140, 0.18)'
            },
            {
                label: I18N.statMinV,
                value: seg.minV.toFixed(2),
                unit: 'V',
                sub: `@ ${seg.minVTime}`,
                color: '#a45d3b',
                bg: 'rgba(164, 93, 59, 0.06)',
                border: 'rgba(164, 93, 59, 0.18)'
            },
            {
                label: I18N.statAvgV,
                value: seg.avgV.toFixed(2),
                unit: 'V',
                sub: fmtDelta(seg.deltaV.toFixed(2)),
                color: '#6b5b84',
                bg: 'rgba(107, 91, 132, 0.06)',
                border: 'rgba(107, 91, 132, 0.18)'
            },
            {
                label: I18N.statTempRange,
                value: tempRangeText,
                unit: '°C',
                sub: fmtAvgTemp(seg.avgT.toFixed(1)),
                color: '#a84c50',
                bg: 'rgba(168, 76, 80, 0.055)',
                border: 'rgba(168, 76, 80, 0.18)'
            },
            {
                label: I18N.statCount,
                value: String(seg.count),
                unit: I18N.statCountUnit,
                sub: I18N.statSampleSub,
                color: '#477562',
                bg: 'rgba(71, 117, 98, 0.06)',
                border: 'rgba(71, 117, 98, 0.18)'
            }
        ];

        const statsGridHtml = statCards.map(c => `
                <div class="stat-card" style="background: ${c.bg}; border: 1px solid ${c.border};">
                    <div class="stat-label" style="color: ${c.color};">${c.label}</div>
                    <div class="stat-value" style="color: ${c.color};">${c.value}${c.unit ? ` <span class="stat-unit">${c.unit}</span>` : ''}</div>
                    <div class="stat-sub">${c.sub}</div>
                </div>`).join('');

        card.innerHTML = `
            <div class="segment-header">
                <div>
                    <span class="segment-title">${I18N.segLabel} #${segNum}</span>
                    <span class="segment-subtitle">${seg.isShared ? `${I18N.sharedTrip} (${seg.startTimeStr} ~ ${seg.endTimeStr})` : `${seg.startTimeStr} ~ ${seg.endTimeStr}`}</span>
                </div>
                <div class="segment-actions">
                    <select class="select-mini select-smooth" title="${I18N.smoothTitle}">
                        <option value="0">${I18N.smoothOpts[0]}</option>
                        <option value="5">${I18N.smoothOpts[1]}</option>
                        <option value="15" selected>${I18N.smoothOpts[2]}</option>
                        <option value="30">${I18N.smoothOpts[3]}</option>
                        <option value="60">${I18N.smoothOpts[4]}</option>
                    </select>
                    <button type="button" class="btn-mini btn-share" title="${I18N.shareTitle}">${I18N.shareBtn}</button>
                    <button type="button" class="btn-mini btn-fullscreen">${I18N.fsOpen}</button>
                    <button type="button" class="btn-mini btn-save">${I18N.saveChart}</button>
                    <button type="button" class="btn-mini btn-reset">${I18N.resetZoom}</button>
                    <button type="button" class="btn-mini btn-csv">${I18N.downloadSeg}</button>
                </div>
            </div>
            <div class="stats-grid">${statsGridHtml}
            </div>
            <div class="chart-box">
                <canvas></canvas>
            </div>
            <div class="chart-hint">${I18N.chartHint}</div>
        `;

        chartsWrapper.appendChild(card);

        const canvas = card.querySelector('canvas');
        const smoothSelect = card.querySelector('.select-smooth');
        const shareBtn = card.querySelector('.btn-share');
        const fullscreenBtn = card.querySelector('.btn-fullscreen');
        const saveBtn = card.querySelector('.btn-save');
        const resetBtn = card.querySelector('.btn-reset');
        const csvBtn = card.querySelector('.btn-csv');

        const defaultWindow = parseInt(smoothSelect.value, 10) || 0;
        const initVData = smoothSeries(seg.vData, defaultWindow);
        const initTData = smoothSeries(seg.tData, defaultWindow > 0 ? Math.max(defaultWindow * 3, 30) : 0);

        const vPad = (seg.maxV - seg.minV) * 0.15 || 0.5;
        const tPad = (seg.maxT - seg.minT) * 0.25 || 2;
        const initVMin = seg.minV - vPad;
        const initVMax = seg.maxV + vPad;
        const initTMin = seg.minT - tPad;
        const initTMax = seg.maxT + tPad;

        const chart = new Chart(canvas, {
            type: 'line',
            data: {
                datasets: [
                    {
                        label: I18N.vLabel,
                        data: initVData,
                        yAxisID: 'y',
                        borderColor: '#1176d4',
                        backgroundColor: 'rgba(17, 118, 212, 0.08)',
                        borderWidth: 2,
                        pointRadius: 0,
                        tension: 0.25,
                        fill: true,
                        order: 1
                    },
                    {
                        label: I18N.tLabel,
                        data: initTData,
                        yAxisID: 'y1',
                        borderColor: 'rgba(220, 38, 38, 0.22)',
                        backgroundColor: 'rgba(220, 38, 38, 0.03)',
                        borderWidth: 1.5,
                        pointRadius: 0,
                        tension: 0.3,
                        fill: false,
                        order: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            displayFormats: {
                                second: 'HH:mm:ss',
                                minute: 'HH:mm:ss',
                                hour: 'HH:mm:ss'
                            },
                            tooltipFormat: 'HH:mm:ss'
                        }
                    },
                    y: {
                        type: 'linear',
                        position: 'left',
                        min: initVMin,
                        max: initVMax,
                        title: {
                            display: true,
                            text: I18N.vLabel,
                            color: '#1176d4',
                            font: { weight: 'bold' }
                        },
                        ticks: { color: '#1176d4' }
                    },
                    y1: {
                        type: 'linear',
                        position: 'right',
                        min: initTMin,
                        max: initTMax,
                        grid: {
                            drawOnChartArea: false
                        },
                        title: {
                            display: true,
                            text: I18N.tLabel,
                            color: 'rgba(220, 38, 38, 0.38)'
                        },
                        ticks: {
                            color: 'rgba(220, 38, 38, 0.38)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            boxWidth: 8
                        }
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: 'rgba(255, 255, 255, 0.96)',
                        titleColor: '#0f172a',
                        bodyColor: '#334155',
                        borderColor: '#cbd5e1',
                        borderWidth: 1,
                        padding: 10,
                        callbacks: {
                            label: ctx => {
                                const val = ctx.parsed.y;
                                return ctx.datasetIndex === 0
                                    ? ` ${I18N.tipV}: ${val.toFixed(2)} V`
                                    : ` ${I18N.tipT}: ${val.toFixed(1)} °C`;
                            }
                        }
                    },
                    zoom: {
                        pan: {
                            enabled: true,
                            mode: 'x',
                            onPan: ({chart: c}) => autoScaleDualY(c)
                        },
                        zoom: {
                            wheel: { enabled: true },
                            mode: 'x',
                            onZoom: ({chart: c}) => autoScaleDualY(c)
                        }
                    }
                }
            },
            plugins: [crosshairPlugin]
        });

        chartInstances.push(chart);

        smoothSelect.onchange = () => {
            const win = parseInt(smoothSelect.value, 10) || 0;
            chart.data.datasets[0].data = smoothSeries(seg.vData, win);
            chart.data.datasets[1].data = smoothSeries(seg.tData, win > 0 ? Math.max(win * 3, 30) : 0);
            autoScaleDualY(chart);
        };

        function setFullscreen(enabled) {
            card.classList.toggle('is-fullscreen', enabled);
            document.body.style.overflow = enabled ? 'hidden' : '';
            fullscreenBtn.textContent = enabled ? I18N.fsClose : I18N.fsOpen;
            setTimeout(() => chart.resize(), 50);
        }

        fullscreenBtn.onclick = () => {
            setFullscreen(!card.classList.contains('is-fullscreen'));
        };

        card._exitFullscreen = () => {
            if (card.classList.contains('is-fullscreen')) {
                setFullscreen(false);
            }
        };

        resetBtn.onclick = () => {
            delete chart.options.scales.x.min;
            delete chart.options.scales.x.max;
            if (chart.resetZoom) chart.resetZoom('none');
            chart.options.scales.y.min = initVMin;
            chart.options.scales.y.max = initVMax;
            chart.options.scales.y1.min = initTMin;
            chart.options.scales.y1.max = initTMax;
            chart.update('none');
        };

        saveBtn.onclick = () => {
            const base = seg.fileBaseName || currentFileBaseName;
            const suffix = segments.length > 1 ? `_seg${segNum}` : '';
            const fileName = `${base}${suffix}.png`;
            const titleText = seg.isShared
                ? `${I18N.chartTitlePrefix} (${I18N.sharedTrip} ${formatDuration(seg.durationSec)})`
                : `${I18N.chartTitlePrefix} ${I18N.segLabel} #${segNum} (${seg.startTimeStr} ~ ${seg.endTimeStr})`;
            saveChartWithWatermark(canvas, fileName, titleText, statCards);
        };

        shareBtn.onclick = async () => {
            const origText = shareBtn.textContent;
            shareBtn.disabled = true;
            shareBtn.textContent = I18N.shareGenerating;
            try {
                const { url, downsampled, pointCount } = await buildShareUrl(seg);
                const copied = await copyTextToClipboard(url);
                if (copied) {
                    shareBtn.textContent = downsampled ? fmtShareCopiedPts(pointCount) : I18N.shareCopied;
                } else {
                    window.prompt(I18N.sharePrompt, url);
                    shareBtn.textContent = I18N.shareBtn;
                }
            } catch (err) {
                console.error(I18N.shareFailed, err);
                alert(I18N.shareFailed + err.message);
                shareBtn.textContent = origText;
            } finally {
                shareBtn.disabled = false;
                setTimeout(() => {
                    if (shareBtn.textContent.startsWith('✅')) {
                        shareBtn.textContent = origText;
                    }
                }, 2500);
            }
        };

        csvBtn.onclick = () => {
            let csvContent = "Time,Voltage(V),Temperature(°C)\n";
            seg.rawRows.forEach(row => { csvContent += row.join(",") + "\n"; });
            const suffix = segments.length > 1 ? `_seg${segNum}` : '';
            triggerCsvDownload(csvContent, `${currentFileBaseName}${suffix}.csv`);
        };
    }

    uploadTrigger.onclick = () => fileInput.click();

    fileInput.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;

        currentFileBaseName = file.name.replace(/\.[^/.]+$/, '') || 'bm6_per_second_data';
        statusText.innerHTML = `${I18N.parsing} <b style="color:#04384c;">${file.name}</b>...`;

        const reader = new FileReader();
        reader.onload = function(evt) {
            processData(evt.target.result);
        };
        reader.readAsText(file);
    };

    function processData(text) {
        clearCharts();
        if (window.location.hash && window.location.hash.startsWith('#share=')) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }

        const lines = text.split('\n');
        const pattern = /^(\d{2}:\d{2}:\d{2}):receive:d15507(00|01)([0-9a-fA-F]{2})[0-9a-fA-F]{2}([0-9a-fA-F]{2})([0-9a-fA-F]{4})/;

        segments = [];
        let curSeg = null;
        let currentDay = 1;
        let lastTimeObj = null;
        let totalCount = 0;

        lines.forEach(line => {
            const match = line.trim().match(pattern);
            if (match) {
                const timeStr = match[1];
                const tempSign = match[2];
                const rawTemp = parseInt(match[3], 16);
                const tempC = tempSign === '01' ? -rawTemp : rawTemp;
                const voltage = parseInt(match[5], 16) / 100.0;

                const [h, m, s] = timeStr.split(':').map(Number);
                const currentTimeObj = new Date(2026, 0, currentDay, h, m, s);

                if (lastTimeObj && currentTimeObj < lastTimeObj) {
                    currentDay++;
                    currentTimeObj.setDate(currentDay);
                }

                const timeVal = currentTimeObj.getTime();
                const gapSec = lastTimeObj ? (timeVal - lastTimeObj.getTime()) / 1000 : 0;

                if (!curSeg || gapSec > GAP_THRESHOLD_SEC) {
                    curSeg = { vData: [], tData: [], rawRows: [] };
                    segments.push(curSeg);
                }

                lastTimeObj = currentTimeObj;
                totalCount++;

                curSeg.vData.push({ x: timeVal, y: voltage });
                curSeg.tData.push({ x: timeVal, y: tempC });
                curSeg.rawRows.push([timeStr, voltage, tempC]);
            }
        });

        if (totalCount > 0) {
            segments.forEach(computeSegmentStats);

            const totalDurationSec = segments.reduce((acc, s) => acc + s.durationSec, 0);
            statusText.innerHTML = fmtParseSuccess(totalCount, segments.length, formatDuration(totalDurationSec));

            downloadAllBtn.textContent = segments.length > 1 ? I18N.downloadAll : I18N.downloadSingle;
            downloadAllBtn.style.display = 'inline-block';

            segments.forEach((seg, idx) => renderSegmentCard(seg, idx));
        } else {
            statusText.innerHTML = `<span style="color:#dc2626;">${I18N.parseFail}</span>`;
            downloadAllBtn.style.display = 'none';
        }
    }

    downloadAllBtn.onclick = function() {
        if (segments.length === 0) return;
        let csvContent = segments.length > 1
            ? "Segment,Time,Voltage(V),Temperature(°C)\n"
            : "Time,Voltage(V),Temperature(°C)\n";
        segments.forEach((seg, idx) => {
            seg.rawRows.forEach(row => {
                csvContent += segments.length > 1
                    ? `${idx + 1},${row.join(",")}\n`
                    : `${row.join(",")}\n`;
            });
        });
        const suffix = segments.length > 1 ? '_all' : '';
        triggerCsvDownload(csvContent, `${currentFileBaseName}${suffix}.csv`);
    };

    function drawRoundedRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(x, y, width, height, radius);
        } else {
            const r = Math.min(radius, width / 2, height / 2);
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + width - r, y);
            ctx.arcTo(x + width, y, x + width, y + r, r);
            ctx.lineTo(x + width, y + height - r);
            ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
            ctx.lineTo(x + r, y + height);
            ctx.arcTo(x, y + height, x, y + height - r, r);
            ctx.lineTo(x, y + r);
            ctx.arcTo(x, y, x + r, y, r);
            ctx.closePath();
        }
    }

    function drawStatCardsOnCanvas(ctx, statCards, startY, canvasWidth, ratio) {
        if (!statCards || statCards.length === 0) return 0;

        const padX = Math.round(14 * ratio);
        const padY = Math.round(12 * ratio);
        const gap = Math.round(10 * ratio);
        const logicalWidth = canvasWidth / ratio;
        const columns = logicalWidth >= 660 ? 6 : (logicalWidth >= 360 ? 3 : 2);
        const rows = Math.ceil(statCards.length / columns);
        const cardWidth = (canvasWidth - padX * 2 - (columns - 1) * gap) / columns;
        const cardHeight = Math.round(68 * ratio);
        const radius = Math.round(9 * ratio);
        const fontFamily = '"Segoe UI", "Microsoft JhengHei", sans-serif';

        if (ctx) {
            for (let i = 0; i < statCards.length; i++) {
                const card = statCards[i];
                const row = Math.floor(i / columns);
                const col = i % columns;
                const x = padX + col * (cardWidth + gap);
                const y = startY + padY + row * (cardHeight + gap);
                const centerX = x + cardWidth / 2;

                drawRoundedRect(ctx, x, y, cardWidth, cardHeight, radius);
                ctx.fillStyle = card.bg;
                ctx.fill();
                ctx.strokeStyle = card.border;
                ctx.lineWidth = Math.max(1, Math.round(1 * ratio));
                ctx.stroke();

                ctx.fillStyle = card.color;
                ctx.font = `600 ${Math.round(11.5 * ratio)}px ${fontFamily}`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(card.label, centerX, y + Math.round(15 * ratio));

                const valueFont = `800 ${Math.round(16 * ratio)}px ${fontFamily}`;
                const unitFont = `600 ${Math.round(11 * ratio)}px ${fontFamily}`;
                const valueY = y + Math.round(35 * ratio);

                if (card.unit) {
                    ctx.font = valueFont;
                    const valW = ctx.measureText(card.value).width;
                    ctx.font = unitFont;
                    const spaceW = Math.round(3 * ratio);
                    const unitW = ctx.measureText(card.unit).width;
                    const startTextX = centerX - (valW + spaceW + unitW) / 2;

                    ctx.textAlign = 'left';
                    ctx.font = valueFont;
                    ctx.fillText(card.value, startTextX, valueY);
                    ctx.font = unitFont;
                    ctx.fillText(card.unit, startTextX + valW + spaceW, valueY + Math.round(1.5 * ratio));
                } else {
                    ctx.textAlign = 'center';
                    ctx.font = valueFont;
                    ctx.fillText(card.value, centerX, valueY);
                }

                ctx.fillStyle = '#64748b';
                ctx.font = `normal ${Math.round(10.5 * ratio)}px ${fontFamily}`;
                ctx.textAlign = 'center';
                ctx.fillText(card.sub, centerX, y + Math.round(54 * ratio));
            }
        }

        return padY * 2 + rows * cardHeight + (rows - 1) * gap;
    }

    function saveChartWithWatermark(chartOrCanvas, defaultFileName, chartTitle, statCards) {
        let canvas = (typeof chartOrCanvas === 'string') ? document.getElementById(chartOrCanvas) : chartOrCanvas;
        if (canvas && canvas.canvas) canvas = canvas.canvas;
        if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
            alert(I18N.chartNotFound);
            return;
        }

        const ratio = canvas.width / (canvas.clientWidth || canvas.width) || (window.devicePixelRatio || 1);

        const topPadding = chartTitle ? Math.round(42 * ratio) : 0;
        const statsHeight = drawStatCardsOnCanvas(null, statCards, topPadding, canvas.width, ratio);
        const watermarkHeight = Math.round(38 * ratio);

        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height + topPadding + statsHeight + watermarkHeight;

        const ctx = exportCanvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

        if (chartTitle) {
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(0, 0, exportCanvas.width, topPadding);

            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = Math.max(1, Math.round(1 * ratio));
            ctx.beginPath();
            ctx.moveTo(0, topPadding);
            ctx.lineTo(exportCanvas.width, topPadding);
            ctx.stroke();

            ctx.fillStyle = '#04384c';
            ctx.font = `bold ${Math.round(14 * ratio)}px "Segoe UI", "Microsoft JhengHei", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(chartTitle, exportCanvas.width / 2, topPadding / 2);
        }

        if (statsHeight > 0) {
            drawStatCardsOnCanvas(ctx, statCards, topPadding, exportCanvas.width, ratio);
        }

        ctx.drawImage(canvas, 0, topPadding + statsHeight);

        const footerY = topPadding + statsHeight + canvas.height;
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, footerY, exportCanvas.width, watermarkHeight);

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = Math.max(1, Math.round(1 * ratio));
        ctx.beginPath();
        ctx.moveTo(0, footerY);
        ctx.lineTo(exportCanvas.width, footerY);
        ctx.stroke();

        ctx.fillStyle = '#04384c';
        ctx.font = `bold ${Math.round(12 * ratio)}px "Segoe UI", "Microsoft JhengHei", sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BM6 Battery Monitor', Math.round(16 * ratio), footerY + watermarkHeight / 2);

        ctx.fillStyle = '#64748b';
        ctx.font = `bold ${Math.round(13 * ratio)}px "Segoe UI", "Microsoft JhengHei", sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('1stbenz.github.io', exportCanvas.width - Math.round(16 * ratio), footerY + watermarkHeight / 2);

        try {
            exportCanvas.toBlob(function(blob) {
                if (!blob) {
                    const dataUrl = exportCanvas.toDataURL('image/png');
                    const a = document.createElement('a');
                    a.href = dataUrl;
                    a.download = defaultFileName || `bm6_chart_${Date.now()}.png`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    return;
                }
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = defaultFileName || `bm6_chart_${Date.now()}.png`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            }, 'image/png');
        } catch (err) {
            console.error("Save screenshot failed:", err);
            alert(I18N.saveFailed + err.message);
        }
    }
    const SHARE_HASH_PREFIX = '#share=';
    const MAX_SHARE_URL_LEN = 8000;

    function uint8ToBase64Url(bytes) {
        let binary = '';
        const chunkSize = 0x8000;
        for (let i = 0; i < bytes.length; i += chunkSize) {
            binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
        }
        return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function base64UrlToUint8(str) {
        let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        while (base64.length % 4) base64 += '=';
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes;
    }

    async function compressBytes(bytes) {
        if (typeof CompressionStream === 'undefined') {
            return { prefix: 'r.', data: bytes };
        }
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        const buf = await new Response(stream).arrayBuffer();
        return { prefix: 'c.', data: new Uint8Array(buf) };
    }

    async function decompressBytes(prefix, bytes) {
        if (prefix === 'r.') return bytes;
        if (prefix === 'c.') {
            if (typeof DecompressionStream === 'undefined') {
                throw new Error(I18N.decompressUnsupported);
            }
            const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            const buf = await new Response(stream).arrayBuffer();
            return new Uint8Array(buf);
        }
        throw new Error(I18N.invalidShareFormat);
    }

    function sampleSegmentIndices(seg, step) {
        const n = seg.vData.length;
        if (step <= 1 || n <= 2) {
            return Array.from({ length: n }, (_, i) => i);
        }
        let minIdx = 0, maxIdx = 0;
        for (let i = 1; i < n; i++) {
            if (seg.vData[i].y < seg.vData[minIdx].y) minIdx = i;
            if (seg.vData[i].y > seg.vData[maxIdx].y) maxIdx = i;
        }
        const picked = new Set([0, n - 1, minIdx, maxIdx]);
        for (let i = 0; i < n; i += step) {
            picked.add(i);
        }
        return Array.from(picked).sort((a, b) => a - b);
    }

    function encodeSegmentBinary(seg, indices, isDownsampled) {
        const count = indices.length;
        const firstTsSec = Math.floor(seg.vData[indices[0]].x / 1000);
        const headerSize = isDownsampled ? 32 : 6;
        const buf = new ArrayBuffer(headerSize + count * 8);
        const view = new DataView(buf);
        let offset = 0;

        view.setUint8(offset++, 1);
        view.setUint8(offset++, isDownsampled ? 1 : 0);
        view.setUint32(offset, count); offset += 4;

        if (isDownsampled) {
            const minVPoint = seg.vData.find(d => d.y === seg.minV);
            const maxVPoint = seg.vData.find(d => d.y === seg.maxV);
            const minVOffset = Math.max(0, Math.round(((minVPoint ? minVPoint.x : firstTsSec * 1000) - firstTsSec * 1000) / 1000));
            const maxVOffset = Math.max(0, Math.round(((maxVPoint ? maxVPoint.x : firstTsSec * 1000) - firstTsSec * 1000) / 1000));
            view.setUint32(offset, seg.durationSec); offset += 4;
            view.setUint32(offset, seg.count); offset += 4;
            view.setUint16(offset, Math.max(0, Math.min(65535, Math.round(seg.minV * 100)))); offset += 2;
            view.setUint16(offset, Math.max(0, Math.min(65535, Math.round(seg.maxV * 100)))); offset += 2;
            view.setUint16(offset, Math.max(0, Math.min(65535, Math.round(seg.avgV * 100)))); offset += 2;
            view.setInt8(offset++, Math.max(-128, Math.min(127, Math.round(seg.minT))));
            view.setInt8(offset++, Math.max(-128, Math.min(127, Math.round(seg.maxT))));
            view.setInt16(offset, Math.max(-32768, Math.min(32767, Math.round(seg.avgT * 10)))); offset += 2;
            view.setUint32(offset, minVOffset); offset += 4;
            view.setUint32(offset, maxVOffset); offset += 4;
        }

        let prevSec = firstTsSec;
        for (let i = 0; i < count; i++) {
            const idx = indices[i];
            const curSec = Math.floor(seg.vData[idx].x / 1000);
            const dt = i === 0 ? 0 : Math.max(0, curSec - prevSec);
            prevSec = curSec;

            if (dt < 255) {
                view.setUint8(offset++, dt);
            } else {
                view.setUint8(offset++, 255);
                view.setUint32(offset, dt); offset += 4;
            }
            const vScaled = Math.max(0, Math.min(65535, Math.round(seg.vData[idx].y * 100)));
            const tVal = Math.max(-128, Math.min(127, Math.round(seg.tData[idx].y)));
            view.setUint16(offset, vScaled); offset += 2;
            view.setInt8(offset++, tVal);
        }

        return new Uint8Array(buf, 0, offset);
    }

    function decodeSegmentBinary(bytes) {
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        let offset = 0;
        const version = view.getUint8(offset++);
        if (version !== 1) throw new Error(I18N.unsupportedShareVer);
        const flags = view.getUint8(offset++);
        const isDownsampled = (flags & 1) !== 0;
        const count = view.getUint32(offset); offset += 4;

        const baseLocalMidnightMs = new Date(2000, 0, 1, 0, 0, 0).getTime();

        let origStats = null;
        if (isDownsampled) {
            const durationSec = view.getUint32(offset); offset += 4;
            const origCount = view.getUint32(offset); offset += 4;
            const minV = view.getUint16(offset) / 100; offset += 2;
            const maxV = view.getUint16(offset) / 100; offset += 2;
            const avgV = view.getUint16(offset) / 100; offset += 2;
            const minT = view.getInt8(offset++);
            const maxT = view.getInt8(offset++);
            const avgT = view.getInt16(offset) / 10; offset += 2;
            const minVOffset = view.getUint32(offset); offset += 4;
            const maxVOffset = view.getUint32(offset); offset += 4;
            origStats = {
                durationSec,
                count: origCount,
                minV,
                maxV,
                avgV,
                deltaV: maxV - minV,
                minT,
                maxT,
                avgT,
                minVTime: formatTimeHMS(new Date(baseLocalMidnightMs + minVOffset * 1000)),
                maxVTime: formatTimeHMS(new Date(baseLocalMidnightMs + maxVOffset * 1000))
            };
        }

        const vData = new Array(count);
        const tData = new Array(count);
        const rawRows = new Array(count);
        let elapsedSec = 0;

        for (let i = 0; i < count; i++) {
            let dt = view.getUint8(offset++);
            if (dt === 255) {
                dt = view.getUint32(offset); offset += 4;
            }
            elapsedSec += dt;
            const voltage = view.getUint16(offset) / 100; offset += 2;
            const tempC = view.getInt8(offset++);
            const timeVal = baseLocalMidnightMs + elapsedSec * 1000;
            const timeStr = formatTimeHMS(new Date(timeVal));

            vData[i] = { x: timeVal, y: voltage };
            tData[i] = { x: timeVal, y: tempC };
            rawRows[i] = [timeStr, voltage, tempC];
        }

        const seg = {
            vData,
            tData,
            rawRows,
            fileName: 'shared_chart.log',
            fileBaseName: 'bm6_shared_chart',
            isShared: true
        };
        computeSegmentStats(seg);
        if (origStats) {
            Object.assign(seg, origStats);
            seg.isDownsampled = true;
            seg.sampledCount = count;
        }
        return seg;
    }

    async function buildShareUrl(seg) {
        const baseUrl = window.location.origin + window.location.pathname + window.location.search;
        const steps = [1, 2, 3, 5, 10, 15, 30, 60, 120];
        let lastResult = null;

        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];
            const isDownsampled = step > 1;
            const indices = sampleSegmentIndices(seg, step);
            const rawBytes = encodeSegmentBinary(seg, indices, isDownsampled);
            const { prefix, data } = await compressBytes(rawBytes);
            const url = baseUrl + SHARE_HASH_PREFIX + prefix + uint8ToBase64Url(data);
            lastResult = { url, downsampled: isDownsampled, pointCount: indices.length };
            if (url.length <= MAX_SHARE_URL_LEN) {
                return lastResult;
            }
        }
        return lastResult;
    }

    async function copyTextToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch (_) {}
        }
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (_) {
            ok = false;
        }
        document.body.removeChild(ta);
        return ok;
    }

    async function tryLoadFromUrlHash() {
        const hash = window.location.hash || '';
        if (!hash.startsWith(SHARE_HASH_PREFIX)) return;

        const payload = hash.slice(SHARE_HASH_PREFIX.length);
        if (payload.length < 3 || (payload[1] !== '.')) return;

        const prefix = payload.slice(0, 2);
        const b64 = payload.slice(2);
        statusText.innerHTML = I18N.shareLoading;

        try {
            const compressed = base64UrlToUint8(b64);
            const rawBytes = await decompressBytes(prefix, compressed);
            const seg = decodeSegmentBinary(rawBytes);

            clearCharts();
            currentFileBaseName = seg.fileBaseName;
            segments = [seg];

            const sampleNote = seg.isDownsampled
                ? fmtShareSampleNote(seg.sampledCount)
                : '';
            statusText.innerHTML = fmtShareLoaded(seg.count, formatDuration(seg.durationSec), sampleNote);
            downloadAllBtn.textContent = I18N.downloadSingle;
            downloadAllBtn.style.display = 'inline-block';

            renderSegmentCard(seg, 0);
        } catch (err) {
            console.error(I18N.shareDecodeFail, err);
            statusText.innerHTML = `<span style="color:#dc2626;">${I18N.shareDecodeFail}${escapeHtml(err.message)}</span>`;
            downloadAllBtn.style.display = 'none';
        }
    }

    window.addEventListener('hashchange', tryLoadFromUrlHash);
    tryLoadFromUrlHash();
})();
</script>
