---
layout: post
title:  "Analizador de Base de Datos (SQLite) de Pruebas de Batería BM6/BM200"
lang: es
date:   2026-06-28 09:30:00
categories: Auto
tags: [Batería de coche, Monitor de batería, Herramientas DIY]
description: "Un analizador de base de datos local SQLite diseñado específicamente para el monitor de batería Bluetooth BM6. Puede leer archivos BM6.sqlite, analizar registros completos de historial de conducción, formas de onda de prueba de arranque y pruebas de ondulación de carga, y proporcionar gráficos con zoom enriquecidos y datos estadísticos de detección."
keywords: "BM6, Análisis SQLite, Forma de Onda de Arranque, Voltaje de Arranque, Detección de Viajes, Análisis de Temperatura, Ondulación de Carga, Monitoreo de Batería"
image: /images/bm6-sqlite-preview2.webp
faq:
  - question: "¿En qué se diferencia este analizador de la herramienta de análisis de registros mensuales?"
    answer: "Esta herramienta lee directamente el archivo completo de la base de datos SQLite que la aplicación BM6 guarda localmente en el teléfono. Además de analizar el voltaje histórico mensual y los viajes, también puede analizar la forma de onda de voltaje de la prueba de arranque del motor (Cranking Waveform) de alta frecuencia (100Hz) y los registros de detección de carga/ondulación."
  - question: "¿Cómo obtengo el archivo BM6.sqlite?"
    answer: "En un teléfono iPhone o Android, puede acceder al directorio sandbox de la aplicación BM6 (Documents) a través de software para compartir archivos o de copia de seguridad (como iTunes, iMazing, Android File Transfer, etc.) y encontrar el archivo de base de datos llamado BM6.sqlite o BM6.db."
  - question: "¿Existe riesgo de fuga de privacidad al subir el archivo sqlite?"
    answer: "Absolutamente no. Esta herramienta utiliza la tecnología WebAssembly local de SQL.js. Toda la carga de la base de datos, las consultas y la representación de gráficos se realizan en el sandbox de su navegador, y no se envía ningún dato a servidores externos."
  - question: "¿Por qué hay puntos rojos y naranjas en la forma de onda de arranque?"
    answer: "El punto rojo (Mín) representa el voltaje transitorio más bajo cuando el motor de arranque está arrastrando; el punto naranja (Desacople arranque) es el punto de inflexión detectado por un algoritmo de umbral dinámico, cuando la alimentación del motor de arranque se corta y el alternador toma el relevo para generar electricidad."
---


<style>
    #bm6-sqlite-app-container {
        max-width: 950px;
        margin: 20px auto;
        font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;
        background: #ffffff;
        color: #333333;
        padding: 25px;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.06);
        border: 1px solid #e5e7eb;
        position: relative;
    }
    #bm6-sqlite-app-container h2 {
        background: none !important;
        background-color: transparent !important;
        color: #04384c !important;
        border-left: 4px solid #04384c !important;
        border-bottom: 1px solid #e2e8f0 !important;
        padding: 6px 0 6px 12px !important;
        margin-top: 28px !important;
        margin-bottom: 18px !important;
        font-weight: 700 !important;
        font-size: 19px !important;
        box-shadow: none !important;
        border-radius: 0 !important;
    }
    #bm6-sqlite-app-container #ui-title {
        border: none !important;
        padding: 0 !important;
        text-align: center !important;
        color: #04384c !important;
        font-size: 22px !important;
        margin-top: 5px !important;
        margin-bottom: 22px !important;
        background: none !important;
        box-shadow: none !important;
    }
    #bm6-sqlite-app-container .chart-container {
        width: 100%;
        height: 300px;
        margin-top: 10px;
    }
    #bm6-sqlite-app-container .section {
        display: none;
        margin-top: 30px;
    }
    #bm6-sqlite-app-container .stats-grid {
        display: none;
        grid-template-columns: repeat(4, 1fr);
        gap: 15px;
        margin-bottom: 25px;
    }
    #bm6-sqlite-app-container .stat-card {
        padding: 15px;
        border-radius: 10px;
        text-align: center;
        box-shadow: 0 1px 4px rgba(0,0,0,0.04);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #bm6-sqlite-app-container .stat-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(4,56,76,0.1);
    }
    @media (max-width: 768px) {
        #bm6-sqlite-app-container .stats-grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }
    @media (max-width: 480px) {
        #bm6-sqlite-app-container .stats-grid {
            grid-template-columns: 1fr;
        }
    }
    #bm6-sqlite-app-container .stats-grid-2 {
        display: none;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
        margin-bottom: 25px;
    }
    @media (max-width: 480px) {
        #bm6-sqlite-app-container .stats-grid-2 {
            grid-template-columns: 1fr;
        }
    }
    #bm6-sqlite-app-container table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 15px;
        table-layout: fixed;
        word-wrap: break-word;
        color: #333333;
        border: 1px solid #dcdcdc;
        background-color: #ffffff;
        border-radius: 6px;
    }
    #bm6-sqlite-app-container th, #bm6-sqlite-app-container td {
        padding: 12px;
        border: 1px solid #dcdcdc;
        text-align: left;
    }
    #bm6-sqlite-app-container th {
        background-color: rgba(4, 56, 76, 0.06);
        color: #04384c;
        font-weight: 700;
    }
    #bm6-sqlite-app-container tr:nth-child(even) {
        background-color: #fafafa;
    }
    #bm6-sqlite-app-container tr:nth-child(odd) {
        background-color: #ffffff;
    }
    #bm6-sqlite-app-container tr:hover {
        background-color: rgba(4, 56, 76, 0.03);
    }
    #bm6-sqlite-app-container .chart-header-action {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
    }
    #bm6-sqlite-app-container .chart-save-btn {
        background: #f1f5f9;
        border: 1px solid #cbd5e1;
        color: #04384c;
        padding: 5px 12px;
        border-radius: 6px;
        font-size: 13px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-weight: 600;
        transition: all 0.2s ease;
        user-select: none;
    }
    #bm6-sqlite-app-container .chart-save-btn:hover {
        background: #04384c;
        color: #ffffff;
        border-color: #04384c;
        transform: translateY(-1px);
    }
    #bm6-sqlite-app-container .chart-save-btn:active {
        transform: translateY(0);
    }
    #bm6-sqlite-app-container .chart-action-group {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
    }
    #bm6-sqlite-app-container .chart-fs-card.is-fullscreen {
        position: fixed !important;
        inset: 0 !important;
        z-index: 99999 !important;
        width: 100vw !important;
        height: 100vh !important;
        margin: 0 !important;
        padding: 18px 24px !important;
        border-radius: 0 !important;
        border: none !important;
        background: #ffffff !important;
        display: flex !important;
        flex-direction: column !important;
        overflow: auto !important;
        box-sizing: border-box !important;
    }
    #bm6-sqlite-app-container .chart-fs-card.is-fullscreen .chart-canvas-wrap {
        flex: 1 1 auto !important;
        height: auto !important;
        min-height: 420px !important;
    }
</style>

<div id="bm6-sqlite-app-container">

    <h2 id="ui-title" style="text-align: center; color: #04384c !important; margin-bottom: 22px; margin-top: 5px; font-weight: 800; font-size: 22px;">Analizador de Base de Datos (SQLite) de Pruebas de Batería BM6</h2>
    
    <div class="upload-section" style="margin-bottom: 30px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 2px dashed #04384c; text-align: center;">
        <p>Por favor, seleccione su archivo <b>BM6.sqlite</b> o <b>BM6.db</b> (los datos se procesan completamente en su computadora, no se suben):</p>
        <input type="file" id="dbfile" accept=".sqlite,.db" style="color: #333333;">
    </div>

    <div id="filter-section" style="display: none; background: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 30px; border: 1px solid #e2e8f0; text-align: center;">
        <div style="display: flex; gap: 20px; flex-wrap: wrap; align-items: center; justify-content: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="font-weight: bold; color: #04384c;">Seleccionar Dispositivo (MAC):</label>
                <select id="deviceSelector" style="padding: 8px 12px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 14px; background: #ffffff; color: #333333; min-width: 180px;"></select>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
                <label style="font-weight: bold; color: #04384c;">Seleccionar Mes:</label>
                <select id="monthSelector" style="padding: 8px 12px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 14px; background: #ffffff; color: #333333; min-width: 140px;"></select>
            </div>
        </div>
    </div>

    <div id="history-section" class="section">
        <h2>Datos Mensuales Históricos y Análisis de Viajes</h2>
        <div style="background: rgba(210, 153, 34, 0.08); padding: 15px 20px; border-radius: 10px; margin-bottom: 25px; border-left: 5px solid #d29922; font-size: 14.5px; line-height: 1.6; color: #475569;">
            <strong style="color: #d29922;">Análisis de Viajes del Historial</strong><br>
            <span>Analiza automáticamente las fluctuaciones históricas de voltaje y temperatura, identifica los viajes y calcula la salud del alternador y la batería. Soporta zoom con rueda/dos dedos y arrastre para desplazar.</span>
        </div>

        <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px 25px; border-radius: 10px; margin-bottom: 25px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 15px;">
            <div style="display: flex; gap: 10px; align-items: center;">
                <label style="font-weight: bold; color: #04384c; font-size: 14px;">Rango de Visualización:</label>
                <select id="dateSelector" style="padding: 8px 12px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 14px; min-width: 160px; cursor: pointer; background: #ffffff; color: #333333; ">
                    <option value="all">-- Mostrar Todo --</option>
                </select>
            </div>
            <button id="exportCsvBtn" style="padding: 8px 16px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 14px; background: #ffffff; color: #04384c; font-weight: bold; cursor: pointer; transition: 0.2s; white-space: nowrap;">
                📥 Exportar rango actual CSV
            </button>
        </div>

        <div id="stats-container" class="stats-grid">
            <div class="stat-card" style="background: rgba(4, 56, 76, 0.05); border: 1px solid rgba(4, 56, 76, 0.15);">
                <div style="font-size: 13px; color: #04384c; margin-bottom: 5px; font-weight: 600;">Número Total de Viajes</div>
                <div id="stat-trips" style="font-size: 24px; font-weight: bold; color: #04384c;">0</div>
            </div>
            <div class="stat-card" style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25);">
                <div style="font-size: 13px; color: #047857; margin-bottom: 5px; font-weight: 600;">Tiempo Total de Conducción</div>
                <div id="stat-time" style="font-size: 24px; font-weight: bold; color: #047857;">0 <span style="font-size: 12px; font-weight: normal;">min</span></div>
            </div>
            <div class="stat-card" style="background: rgba(227, 76, 38, 0.08); border: 1px solid rgba(227, 76, 38, 0.25);">
                <div style="font-size: 13px; color: #c2410c; margin-bottom: 5px; font-weight: 600;">Voltaje Mínimo (Arranque en Frío)</div>
                <div id="stat-minv" style="font-size: 24px; font-weight: bold; color: #c2410c;">0.00 <span style="font-size: 12px; font-weight: normal;">V</span></div>
            </div>
            <div class="stat-card" style="background: rgba(122, 0, 223, 0.08); border: 1px solid rgba(122, 0, 223, 0.25);">
                <div style="font-size: 13px; color: #7a00df; margin-bottom: 5px; font-weight: 600;">Voltaje Promedio de Conducción (Alternador)</div>
                <div id="stat-avgv" style="font-size: 24px; font-weight: bold; color: #7a00df;">0.00 <span style="font-size: 12px; font-weight: normal;">V</span></div>
            </div>
        </div>

        <div style="background: #ffffff; padding: 15px; border-radius: 10px; border: 1px solid #e2e8f0; margin-bottom: 25px; box-shadow: 0 1px 4px rgba(0,0,0,0.04);">
            <div class="chart-fs-card">
                <div class="chart-header-action">
                    <span style="font-size: 14px; font-weight: bold; color: #04384c;">⚡ Tendencia Histórica de Voltaje y Temperatura</span>
                    <div class="chart-action-group">
                        <button id="shareHistoryBtn" class="chart-save-btn" onclick="shareHistoryChart(this)" title="Compartir enlace" aria-label="Compartir enlace">🔗</button>
                        <button class="chart-save-btn" onclick="toggleChartFullscreen(this.closest('.chart-fs-card'), this, 'voltageChart')" title="Pantalla completa" aria-label="Pantalla completa">⛶</button>
                        <button class="chart-save-btn" onclick="saveChartWithWatermark('voltageChart', 'bm6_history_voltage_temp.png', 'BM6 Tendencia Histórica de Voltaje y Temperatura')" title="Guardar captura" aria-label="Guardar captura">📷</button>
                    </div>
                </div>
                <div class="chart-canvas-wrap" style="height: 360px; width: 100%; position: relative;">
                    <canvas id="voltageChart"></canvas>
                </div>
            </div>
        </div>

        <div id="trip-section" style="margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 10px; border: 1px dashed #cbd5e1; display: none; margin-bottom: 30px;">
            <h3 id="ui-trip-title" style="color: #04384c; font-size: 16px; font-weight: 700; margin-top: 0; margin-bottom: 15px;">Viajes Detectados</h3>
            <div id="trip-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
        </div>
    </div>

    <div id="charging-section" class="section">
        <h2>Registro de Pruebas de Carga y Ondulación</h2>
        <p>Esta tabla registra datos como el voltaje de carga en ralentí/alta velocidad y el voltaje de ondulación del diodo.</p>
        <table id="charging-table">
            <thead>
                <tr>
                    <th style="width: 25%;">Información de Dispositivo y Hora</th>
                    <th style="width: 75%;">Datos Clave Analizados (Sincronizados con la APP)</th>
                </tr>
            </thead>
            <tbody></tbody>
        </table>
    </div>

    <div id="cranking-section" class="section">
        <h2>Forma de Onda de Prueba de Arranque</h2>
        <p>Esta tabla registra valores de variación de voltaje de alta frecuencia, los cuales se han graficado automáticamente para usted.</p>
        <div id="cranking-stats-container" class="stats-grid-2">
            <div class="stat-card" style="background: rgba(4, 56, 76, 0.05); border: 1px solid rgba(4, 56, 76, 0.15);">
                <div style="font-size: 13px; color: #04384c; margin-bottom: 5px; font-weight: 600;">Tiempo promedio de arranque</div>
                <div id="stat-avg-crank-time" style="font-size: 24px; font-weight: bold; color: #04384c;">0.00 <span style="font-size: 12px; font-weight: normal;">s</span></div>
            </div>
            <div class="stat-card" style="background: rgba(227, 76, 38, 0.08); border: 1px solid rgba(227, 76, 38, 0.25);">
                <div style="font-size: 13px; color: #c2410c; margin-bottom: 5px; font-weight: 600;">Voltaje promedio de arranque</div>
                <div id="stat-avg-crank-vol" style="font-size: 24px; font-weight: bold; color: #c2410c;">0.00 <span style="font-size: 12px; font-weight: normal;">V</span></div>
            </div>
        </div>
        <div id="cranking-content"></div>
    </div>

</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns"></script>
<script src="https://cdn.jsdelivr.net/npm/hammerjs"></script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-zoom"></script>

<script>

    let SQL;
    let currentDb = null;
    let selectedDevice = "";
    let selectedMonth = "all";
    
    // Inicializar SQL.js
    initSqlJs({ locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}` }).then(function(sqlModule){
        SQL = sqlModule;
    });

    document.getElementById('dbfile').addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function() {
            if(!SQL) {
                alert("SQL.js aún se está cargando, por favor, espere un segundo e intente de nuevo.");
                return;
            }
            
            try {
                const Uints = new Uint8Array(reader.result);
                currentDb = new SQL.Database(Uints);
                
                initDeviceSelector(currentDb);
                
            } catch (err) {
                alert("Error al leer la base de datos, por favor, confirme que el archivo es correcto. Mensaje de error：" + err.message);
            }
        };
        reader.readAsArrayBuffer(file);
    });

    // Analizador ligero de Apple Binary Plist (bplist00) y NSKeyedArchiver
    function parseBPlist(uint8Array) {
        if (!uint8Array || uint8Array.length < 40) return null;
        
        const buffer = uint8Array.buffer;
        const offset = uint8Array.byteOffset;
        const len = uint8Array.byteLength;
        const view = new DataView(buffer, offset, len);
        
        const header = String.fromCharCode(...uint8Array.slice(0, 8));
        if (header !== 'bplist00') return null;
        
        const trailerOffset = len - 32;
        const offsetIntSize = view.getUint8(trailerOffset + 6);
        const objectRefSize = view.getUint8(trailerOffset + 7);
        const numObjects = view.getUint32(trailerOffset + 12);
        const topObject = view.getUint32(trailerOffset + 20);
        const offsetTableOffset = view.getUint32(trailerOffset + 28);
        
        const offsets = [];
        for (let i = 0; i < numObjects; i++) {
            const ptr = offsetTableOffset + i * offsetIntSize;
            let val = 0;
            if (offsetIntSize === 1) val = view.getUint8(ptr);
            else if (offsetIntSize === 2) val = view.getUint16(ptr);
            else if (offsetIntSize === 4) val = view.getUint32(ptr);
            else if (offsetIntSize === 8) val = view.getUint32(ptr + 4);
            offsets.push(val);
        }
        
        function parseObject(objIndex) {
            if (objIndex >= offsets.length) return null;
            const objOffset = offsets[objIndex];
            const marker = view.getUint8(objOffset);
            const type = marker & 0xF0;
            const info = marker & 0x0F;
            
            if (marker === 0x00) return null;
            if (marker === 0x08) return false;
            if (marker === 0x09) return true;
            
            if (type === 0x10) {
                const bytes = 1 << info;
                if (bytes === 1) return view.getUint8(objOffset + 1);
                if (bytes === 2) return view.getUint16(objOffset + 1);
                if (bytes === 4) return view.getUint32(objOffset + 1);
                if (bytes === 8) return Number(view.getBigInt64(objOffset + 1));
            }
            
            if (type === 0x20) {
                const bytes = 1 << info;
                if (bytes === 4) return view.getFloat32(objOffset + 1);
                if (bytes === 8) return view.getFloat64(objOffset + 1);
            }
            
            if (type === 0x80) {
                const bytes = info + 1;
                let val = 0;
                for (let i = 0; i < bytes; i++) {
                    val = (val << 8) | view.getUint8(objOffset + 1 + i);
                }
                return { '$UID': val };
            }
            
            if (type === 0x50) {
                let length = info;
                let strOffset = 1;
                if (info === 0x0F) {
                    const lenMarker = view.getUint8(objOffset + 1);
                    const lenBytes = 1 << (lenMarker & 0x0F);
                    if (lenBytes === 1) length = view.getUint8(objOffset + 2);
                    else if (lenBytes === 2) length = view.getUint16(objOffset + 2);
                    else if (lenBytes === 4) length = view.getUint32(objOffset + 2);
                    strOffset = 2 + lenBytes;
                }
                const chars = [];
                for (let i = 0; i < length; i++) {
                    chars.push(String.fromCharCode(view.getUint8(objOffset + strOffset + i)));
                }
                return chars.join('');
            }
            
            if (type === 0x60) {
                let length = info;
                let strOffset = 1;
                if (info === 0x0F) {
                    const lenMarker = view.getUint8(objOffset + 1);
                    const lenBytes = 1 << (lenMarker & 0x0F);
                    if (lenBytes === 1) length = view.getUint8(objOffset + 2);
                    else if (lenBytes === 2) length = view.getUint16(objOffset + 2);
                    else if (lenBytes === 4) length = view.getUint32(objOffset + 2);
                    strOffset = 2 + lenBytes;
                }
                const chars = [];
                for (let i = 0; i < length; i++) {
                    chars.push(String.fromCharCode(view.getUint16(objOffset + strOffset + i * 2)));
                }
                return chars.join('');
            }
            
            if (type === 0xA0) {
                let length = info;
                let arrOffset = 1;
                if (info === 0x0F) {
                    const lenMarker = view.getUint8(objOffset + 1);
                    const lenBytes = 1 << (lenMarker & 0x0F);
                    if (lenBytes === 1) length = view.getUint8(objOffset + 2);
                    else if (lenBytes === 2) length = view.getUint16(objOffset + 2);
                    else if (lenBytes === 4) length = view.getUint32(objOffset + 2);
                    arrOffset = 2 + lenBytes;
                }
                const arr = [];
                for (let i = 0; i < length; i++) {
                    const ptr = objOffset + arrOffset + i * objectRefSize;
                    let ref = 0;
                    if (objectRefSize === 1) ref = view.getUint8(ptr);
                    else if (objectRefSize === 2) ref = view.getUint16(ptr);
                    else if (objectRefSize === 4) ref = view.getUint32(ptr);
                    arr.push(parseObject(ref));
                }
                return arr;
            }
            
            if (type === 0xD0) {
                let length = info;
                let dictOffset = 1;
                if (info === 0x0F) {
                    const lenMarker = view.getUint8(objOffset + 1);
                    const lenBytes = 1 << (lenMarker & 0x0F);
                    if (lenBytes === 1) length = view.getUint8(objOffset + 2);
                    else if (lenBytes === 2) length = view.getUint16(objOffset + 2);
                    else if (lenBytes === 4) length = view.getUint32(objOffset + 2);
                    dictOffset = 2 + lenBytes;
                }
                const keys = [];
                const values = [];
                for (let i = 0; i < length; i++) {
                    const ptr = objOffset + dictOffset + i * objectRefSize;
                    let keyRef = 0;
                    if (objectRefSize === 1) keyRef = view.getUint8(ptr);
                    else if (objectRefSize === 2) keyRef = view.getUint16(ptr);
                    else if (objectRefSize === 4) keyRef = view.getUint32(ptr);
                    keys.push(parseObject(keyRef));
                }
                for (let i = 0; i < length; i++) {
                    const ptr = objOffset + dictOffset + (length + i) * objectRefSize;
                    let valRef = 0;
                    if (objectRefSize === 1) valRef = view.getUint8(ptr);
                    else if (objectRefSize === 2) valRef = view.getUint16(ptr);
                    else if (objectRefSize === 4) valRef = view.getUint32(ptr);
                    values.push(parseObject(valRef));
                }
                const dict = {};
                for (let i = 0; i < length; i++) {
                    dict[keys[i]] = values[i];
                }
                return dict;
            }
            
            return null;
        }
        
        function resolveUid(uid, objects) {
            const obj = objects[uid];
            if (obj && typeof obj === 'object') {
                if (obj['$UID'] !== undefined) {
                    return resolveUid(obj['$UID'], objects);
                }
                const resolved = Array.isArray(obj) ? [] : {};
                for (const key in obj) {
                    if (key === '$class') continue;
                    const val = obj[key];
                    if (val && typeof val === 'object' && val['$UID'] !== undefined) {
                        resolved[key] = resolveUid(val['$UID'], objects);
                    } else if (Array.isArray(val)) {
                        resolved[key] = val.map(item => (item && item['$UID'] !== undefined) ? resolveUid(item['$UID'], objects) : item);
                    } else {
                        resolved[key] = val;
                    }
                }
                return resolved;
            }
            return obj;
        }

        const rootObj = parseObject(topObject);
        if (rootObj && rootObj['$archiver'] === 'NSKeyedArchiver') {
            const objects = rootObj['$objects'];
            if (Array.isArray(objects)) {
                const rootUid = rootObj['$top'] && rootObj['$top']['root'] ? rootObj['$top']['root']['$UID'] : null;
                if (rootUid !== null && rootUid !== undefined) {
                    return resolveUid(rootUid, objects);
                }
            }
        }
        return rootObj;
    }

    // Procesar tbl_charging (ondulación y carga)
    function parseChargingTable(db, serial, month) {
        document.getElementById('charging-section').style.display = 'block';
        const tbody = document.querySelector('#charging-table tbody');
        tbody.innerHTML = '';

        try {
            // En tbl_charging, el nombre de la columna es 'serial' en lugar de 'mac'
            let sql = `SELECT * FROM tbl_charging WHERE serial = '${serial}'`;
            if (month && month !== 'all') {
                sql += ` AND day LIKE '${month}%'`;
            }
            sql += ` ORDER BY timeline DESC, rowid DESC LIMIT 20`;

            const res = db.exec(sql);
            if (res.length === 0) {
                tbody.innerHTML = '<tr><td colspan="2">No hay registros de prueba de carga para este dispositivo/mes.</td></tr>';
                return;
            }

            const columns = res[0].columns;
            const values = res[0].values;
            const dataIndex = columns.indexOf('data');
            const macIndex = columns.indexOf('serial') !== -1 ? columns.indexOf('serial') : columns.indexOf('mac');
            const timelineIdx = columns.indexOf('timeline');
            const dayIdx = columns.indexOf('day');

            values.forEach(row => {
                const tr = document.createElement('tr');
                const blob = row[dataIndex];
                const mac = row[macIndex] || "Dispositivo desconocido";
                
                let date = "Hora desconocida";
                if (timelineIdx !== -1 && row[timelineIdx]) {
                    const ts = parseInt(row[timelineIdx]);
                    if (!isNaN(ts)) {
                        const dateObj = new Date(ts * 1000);
                        const yyyy = dateObj.getFullYear();
                        const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
                        const dd = String(dateObj.getDate()).padStart(2, '0');
                        const hh = String(dateObj.getHours()).padStart(2, '0');
                        const min = String(dateObj.getMinutes()).padStart(2, '0');
                        const ss = String(dateObj.getSeconds()).padStart(2, '0');
                        date = `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
                    }
                } else if (dayIdx !== -1 && row[dayIdx]) {
                    date = row[dayIdx];
                }
                
                let rippleVolStr = "Sin datos";
                let loadVolStr = "Sin datos";
                let noLoadVolStr = "Sin datos";
                let parseSuccess = false;

                if (blob) {
                    try {
                        const parsedData = parseBPlist(blob);
                        if (parsedData) {
                            // 1. Procesar voltaje de ondulación del diodo (Ripple) y conversión de unidades (V -> mV)
                            if (parsedData.rippleVol !== undefined) {
                                let rVal = Number(parsedData.rippleVol);
                                // Si los datos son menores que 1 (ej. 0.001 V), convertir a milivoltios (1 mV)
                                if (rVal > 0 && rVal < 1) {
                                    rVal = rVal * 1000;
                                }
                                rippleVolStr = `${rVal.toFixed(0)} mV`;
                            }

                            // 2. Procesar voltaje de carga a alta velocidad (Load)
                            loadVolStr = parsedData.loadVol !== undefined ? `${Number(parsedData.loadVol).toFixed(2)} V` : "Sin datos";
                            
                            // 3. Procesar voltaje de carga en ralentí (NoLoad)
                            noLoadVolStr = parsedData.noLoadVol !== undefined ? `${Number(parsedData.noLoadVol).toFixed(2)} V` : "Sin datos";
                            
                            parseSuccess = true;
                        }
                    } catch (err) {
                        console.error("Error al analizar bplist:", err);
                    }
                }

                tr.innerHTML = `
                    <td>
                        <b>MAC:</b> ${mac} <br>
                        <b>Hora:</b> ${date}
                    </td>
                    <td>
                        <b>Voltaje de Carga en Ralentí (Sin Carga):</b> <span style="color:#1176d4; font-weight:bold;">${noLoadVolStr}</span> <br>
                        <b>Voltaje de Carga a Alta Velocidad (Con Carga):</b> <span style="color:#16a34a; font-weight:bold;">${loadVolStr}</span> <br>
                        <b>Voltaje de Ondulación del Diodo (Ripple):</b> <span style="color:#9333ea; font-weight:bold;">${rippleVolStr}</span> <br>
                        <small style="color:gray;">Estado del análisis: ${parseSuccess ? "🟢 Análisis exitoso y preciso" : "🔴 Análisis fallido"}</small>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        } catch (e) {
            tbody.innerHTML = `<tr><td colspan="2">Error de análisis: ${e.message}</td></tr>`;
        }
    }

    function getLocalMinima(arr) {
        let minima = [];
        for (let i = 1; i < arr.length - 1; i++) {
            if (arr[i] < arr[i - 1] && arr[i] < arr[i + 1]) minima.push(i);
        }
        return minima;
    }
    // Retroceso inteligente para detectar la desconexión del motor de arranque / inicio de carga del alternador (Starter Disengaged / Knee Point)
    function findStarterDisengage(voltages, minIdx, climbIdx) {
        const n = voltages.length;
        if (climbIdx <= minIdx) return minIdx;

        // 1. Calcular derivada suavizada de 5 puntos (pendientes en V/s)
        const slopes = new Array(n);
        for (let i = 0; i < n; i++) {
            const p1 = Math.max(0, i - 2);
            const p2 = Math.min(n - 1, i + 2);
            const dt = (p2 - p1) * 0.01;
            slopes[i] = dt > 0 ? (voltages[p2] - voltages[p1]) / dt : 0;
        }

        // 2. Localizar pendiente máxima cerca de climbIdx (ventana de 350ms)
        const wSt = Math.max(minIdx, climbIdx - 35);
        const wEd = Math.min(n - 1, climbIdx + 5);

        let maxSlope = -1;
        let maxSlopeIdx = climbIdx;
        for (let i = wSt; i <= wEd; i++) {
            if (slopes[i] > maxSlope) {
                maxSlope = slopes[i];
                maxSlopeIdx = i;
            }
        }

        // 3. Retroceder desde maxSlopeIdx para encontrar el punto de inflexión
        let starterIdx = maxSlopeIdx;
        for (let i = maxSlopeIdx; i > wSt; i--) {
            let isValley = false;
            if (voltages[i] <= voltages[i - 1] && voltages[i] <= voltages[i + 1]) {
                const pPrev = Math.max(0, i - 2);
                const pNext = Math.min(n - 1, i + 2);
                if (voltages[i] < voltages[pPrev] || voltages[i] < voltages[pNext]) {
                    isValley = true;
                }
            }
            if (isValley) {
                starterIdx = i;
                break;
            }
            if (slopes[i] < 1.5 || (maxSlope > 3 && slopes[i] < maxSlope * 0.25)) {
                starterIdx = i;
                break;
            }
        }

        return starterIdx;
    }


    function autoScaleY(chart) {
        const xScale = chart.scales.x;
        const dataset = chart.data.datasets[0].data; // Line data
        let minV = Infinity, maxV = -Infinity, found = false;
        for (let i = 0; i < dataset.length; i++) {
            if (dataset[i].x >= xScale.min && dataset[i].x <= xScale.max) {
                if (dataset[i].y < minV) minV = dataset[i].y;
                if (dataset[i].y > maxV) maxV = dataset[i].y;
                found = true;
            }
        }
        if (found) {
            chart.options.scales.y.min = Math.floor(minV * 5) / 5;
            chart.options.scales.y.max = Math.ceil(maxV * 5) / 5;
        }
    }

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
                ctx.strokeStyle = 'rgba(139, 148, 158, 0.8)';
                ctx.setLineDash([4, 4]);
                ctx.stroke();
                ctx.restore();
            }
        }
    };

    // Procesar tbl_cranking (forma de onda de arranque)
    function parseCrankingTable(db, serial, month) {
        document.getElementById('cranking-section').style.display = 'block';
        const container = document.getElementById('cranking-content');
        container.innerHTML = '';

        // Configurar valores predeterminados de Chart
        Chart.defaults.color = '#64748b';
        Chart.defaults.borderColor = '#e2e8f0';

        try {
            let sql = `SELECT * FROM tbl_cranking WHERE serial = '${serial}'`;
            if (month && month !== 'all') {
                sql += ` AND day LIKE '${month}%'`;
            }
            sql += ` ORDER BY timeline DESC, rowid DESC`;

            const res = db.exec(sql);
            if (res.length === 0) {
                container.innerHTML = '<p>No hay registros de forma de onda de arranque para este dispositivo/mes.</p>';
                document.getElementById('cranking-stats-container').style.display = 'none';
                return;
            }

            const columns = res[0].columns;
            const values = res[0].values;

            let totalCrankVol = 0;
            let totalCrankTime = 0;
            let validCrankCount = 0;
            
            const arrayIndex = columns.indexOf('valueArray') !== -1 ? columns.indexOf('valueArray') : columns.indexOf('data');
            const dateIndex = columns.indexOf('date');
            const tempIndex = columns.indexOf('temp');
            const timelineIndex = columns.indexOf('timeline');

            values.forEach((row, index) => {
                const rawArray = row[arrayIndex];
                let extractedNumbers = [];
                let parsedData = null;
                
                if (rawArray) {
                    try {
                        parsedData = parseBPlist(rawArray);
                        if (parsedData && parsedData.valueArray) {
                            let valArr = parsedData.valueArray;
                            if (valArr['NS.objects']) {
                                valArr = valArr['NS.objects'];
                            }
                            extractedNumbers = valArr.map(n => parseFloat(n));
                        }
                    } catch (err) {
                        console.error("Error al analizar bplist:", err);
                    }
                }

                if (extractedNumbers.length > 0) {
                    let voltages = extractedNumbers;
                    let dateStr = "";
                    let ts = null;
                    if (timelineIndex !== -1 && row[timelineIndex]) {
                        ts = parseInt(row[timelineIndex]);
                    } else if (parsedData && parsedData.timeline) {
                        ts = parseInt(parsedData.timeline);
                    }
                    if (ts && !isNaN(ts)) {
                        const dateObj = new Date(ts * 1000);
                        const yyyy = dateObj.getFullYear();
                        const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
                        const dd = String(dateObj.getDate()).padStart(2, '0');
                        const hh = String(dateObj.getHours()).padStart(2, '0');
                        const min = String(dateObj.getMinutes()).padStart(2, '0');
                        const ss = String(dateObj.getSeconds()).padStart(2, '0');
                        dateStr = `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
                    }

                    let eventTemp = null;
                    const serialIndex = columns.indexOf('serial');
                    if (serialIndex !== -1 && row[serialIndex] && ts) {
                        const serial = row[serialIndex];
                        try {
                            const tempRes = db.exec(`
                                SELECT temp FROM history 
                                WHERE serial = '${serial}' 
                                ORDER BY ABS(timeline - ${ts}) 
                                LIMIT 1
                            `);
                            if (tempRes.length > 0 && tempRes[0].values.length > 0) {
                                eventTemp = tempRes[0].values[0][0];
                            }
                        } catch (tempErr) {
                            console.error("Error al consultar la temperatura histórica:", tempErr);
                        }
                    }
                    if ((eventTemp === null || eventTemp === undefined) && tempIndex !== -1 && row[tempIndex] !== undefined) {
                        eventTemp = row[tempIndex];
                    }

                    const fallbackDateText = (!dateStr && dateIndex !== -1 && row[dateIndex]) ? row[dateIndex] : "";
                    const { minVol, crankingDuration } = renderCrankingChartCard(container, voltages, {
                        index,
                        dateStr,
                        fallbackDateText,
                        eventTemp,
                        isShared: false
                    });

                    totalCrankVol += minVol;
                    totalCrankTime += crankingDuration;
                    validCrankCount++;
                } else {
                    const wrapper = document.createElement('div');
                    wrapper.innerHTML = `<h3>Registro de prueba #${row[0] || index + 1}</h3><p style="color:red; margin: 15px 0;">No se pudieron analizar valores de voltaje continuos de este registro.</p><hr>`;
                    container.appendChild(wrapper);
                }
            });

            if (validCrankCount > 0) {
                const avgCrankVol = (totalCrankVol / validCrankCount).toFixed(2);
                const avgCrankTime = (totalCrankTime / validCrankCount).toFixed(2);
                document.getElementById('stat-avg-crank-time').innerHTML = `${avgCrankTime} <span style="font-size:12px; font-weight:normal;">s</span>`;
                document.getElementById('stat-avg-crank-vol').innerHTML = `${avgCrankVol} <span style="font-size:12px; font-weight:normal;">V</span>`;
                document.getElementById('cranking-stats-container').style.display = 'grid';
            } else {
                document.getElementById('cranking-stats-container').style.display = 'none';
            }

        } catch (e) {
            container.innerHTML = `<p>Error de lectura: ${e.message}</p>`;
            document.getElementById('cranking-stats-container').style.display = 'none';
        }
    }

    let vChart;
    let allData = [];
    let globalDetectedTrips = { trips: [], mode: "" };
    let isResetting = false;

    let isSharedHistoryMode = false;
    const SHARED_BASE_MIDNIGHT_MS = new Date(2000, 0, 1, 0, 0, 0).getTime();

    function formatElapsedHMS(ms, includeSeconds) {
        const totalSec = Math.max(0, Math.round(ms / 1000));
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        const hh = String(h).padStart(2, '0');
        const mm = String(m).padStart(2, '0');
        const ss = String(s).padStart(2, '0');
        return includeSeconds ? `${hh}:${mm}:${ss}` : `${hh}:${mm}`;
    }

    function maskDateDayAndHour(str) {
        if (!str) return '';
        return String(str)
            .replace(/(\d{4}[-/]\d{2})[-/]\d{2}(\s+)\d{2}(:\d{2}(?::\d{2})?)/g, '    function initHistoryCharts() {-XX$2XX$3')
            .replace(/(\d{4}[-/]\d{2})[-/]\d{2}/g, '    function initHistoryCharts() {-XX');
    }

    function renderCrankingChartCard(container, voltages, opts) {
        const index = opts.index || 0;
        const dateStr = opts.dateStr || '';
        const fallbackDateText = opts.fallbackDateText || '';
        const eventTemp = opts.eventTemp;
        const isShared = !!opts.isShared;

        const times = voltages.map((_, i) => i * 0.01);
        const chartData = voltages.map((v, i) => ({ x: i * 0.01, y: v }));

        const minVol = Math.min(...voltages);
        const minIdx = voltages.indexOf(minVol);

        let sampleSize = Math.min(5, minIdx);
        if (sampleSize === 0) sampleSize = 1;
        const initialVoltages = voltages.slice(0, sampleSize);
        const vInitial = initialVoltages.reduce((a, b) => a + b, 0) / initialVoltages.length;
        const dynamicThreshold = vInitial - 0.2;

        let climbIdx = minIdx;
        while (climbIdx < voltages.length && voltages[climbIdx] <= dynamicThreshold) {
            climbIdx++;
        }
        if (climbIdx >= voltages.length) climbIdx = voltages.length - 1;

        const starterIdx = findStarterDisengage(voltages, minIdx, climbIdx);
        const minPoint = { x: times[minIdx], y: voltages[minIdx] };
        const starterPoint = { x: times[starterIdx], y: voltages[starterIdx] };

        let startIdx = minIdx;
        while (startIdx > 0 && voltages[startIdx] < vInitial - 0.15) {
            startIdx--;
        }
        const crankingDuration = (starterIdx - startIdx) * 0.01;

const pointLabelsPlugin = {
            id: 'pointLabels',
            afterDraw: chart => {
                const ctx = chart.ctx;
                const meta = chart.getDatasetMeta(1); // Scatter dataset
                if (!meta.hidden && meta.data.length >= 2) {
                    ctx.save();
                    ctx.font = 'bold 12px "Segoe UI", sans-serif';
                    ctx.fillStyle = '#475569';
                    ctx.textBaseline = 'middle'; 

                    // Etiqueta Min
                    const ptMin = meta.data[0];
                    if (ptMin.x >= chart.chartArea.left && ptMin.x <= chart.chartArea.right) {
                        ctx.textAlign = 'left';
                        ctx.fillText(`Mín: ${minPoint.y.toFixed(2)}V`, ptMin.x + 10, ptMin.y);
                    }
                    
                    // Etiqueta Starter
                    const ptStarter = meta.data[1];
                    if (ptStarter.x >= chart.chartArea.left && ptStarter.x <= chart.chartArea.right) {
                        ctx.textAlign = 'left';
                        ctx.fillText(` Desacople arranque: ${starterPoint.y.toFixed(2)}V`, ptStarter.x + 10, ptStarter.y);
                    }
                    ctx.restore();
                }
            }
        };

        const wrapperDiv = document.createElement('div');
        wrapperDiv.style.cssText = "background: #ffffff; padding: 15px; border-radius: 10px; border: 1px solid #e2e8f0; width: 100%; box-sizing: border-box; margin-bottom: 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.04);";

        let titleText = `Tiempo de arranque: ${crankingDuration.toFixed(2)}s`;
        if (isShared) {
            titleText += ` (Forma de onda compartida)`;
        } else if (dateStr) {
            titleText += ` - (Hora: ${dateStr})`;
        } else if (fallbackDateText) {
            titleText += ` - Hora: ${fallbackDateText}`;
        }
        if (eventTemp !== null && eventTemp !== undefined) {
            titleText += ` (Temperatura: ${eventTemp}°C)`;
        }
        titleText += ` (Inicial: ${vInitial.toFixed(2)}V)`;

        const headerDiv = document.createElement('div');
        headerDiv.className = 'chart-header-action';
        headerDiv.style.cssText = "margin-bottom: 12px; flex-wrap: wrap; gap: 10px;";

        const titleElement = document.createElement('div');
        titleElement.style.cssText = "color: #04384c; font-size: 15px; font-weight: bold;";
        titleElement.innerText = titleText;
        headerDiv.appendChild(titleElement);

        wrapperDiv.classList.add('chart-fs-card');

        const canvasDiv = document.createElement('div');
        canvasDiv.className = 'chart-canvas-wrap';
        canvasDiv.style.cssText = "width: 100%; height: 400px; position: relative;";

        const canvas = document.createElement('canvas');
        canvas.id = `chart-${index}`;
        canvasDiv.appendChild(canvas);

        const actionGroup = document.createElement('div');
        actionGroup.className = 'chart-action-group';

        const shareBtn = document.createElement('button');
        shareBtn.className = 'chart-save-btn';
        shareBtn.innerHTML = '🔗';
        shareBtn.title = "Compartir enlace";
        shareBtn.setAttribute('aria-label', "Compartir enlace");
        shareBtn.onclick = () => {
            shareCrankingChart(shareBtn, voltages, eventTemp);
        };
        actionGroup.appendChild(shareBtn);

        const fsBtn = document.createElement('button');
        fsBtn.className = 'chart-save-btn';
        fsBtn.innerHTML = '⛶';
        fsBtn.title = "Pantalla completa";
        fsBtn.setAttribute('aria-label', "Pantalla completa");
        fsBtn.onclick = () => {
            toggleChartFullscreen(wrapperDiv, fsBtn, canvas);
        };
        actionGroup.appendChild(fsBtn);

        const saveBtn = document.createElement('button');
        saveBtn.className = 'chart-save-btn';
        saveBtn.innerHTML = '📷';
        saveBtn.title = "Guardar captura";
        saveBtn.setAttribute('aria-label', "Guardar captura");
        let screenshotTitle = `Tiempo de arranque: ${crankingDuration.toFixed(2)}s`;
        if (isShared) {
            screenshotTitle += ` (Forma de onda compartida)`;
        } else if (dateStr) {
            screenshotTitle += ` - (Hora: ${maskDateDayAndHour(dateStr)})`;
        } else if (fallbackDateText) {
            screenshotTitle += ` - Hora: ${maskDateDayAndHour(fallbackDateText)}`;
        }
        if (eventTemp !== null && eventTemp !== undefined) {
            screenshotTitle += ` (Temperatura: ${eventTemp}°C)`;
        }
        screenshotTitle += ` (Inicial: ${vInitial.toFixed(2)}V)`;
        const maskedFileDate = dateStr ? maskDateDayAndHour(dateStr).replace(/[: ]/g, '_') : (index + 1);
        const fileName = `bm6_cranking_${maskedFileDate}.png`;
        saveBtn.onclick = () => {
            saveChartWithWatermark(canvas, fileName, screenshotTitle);
        };
        actionGroup.appendChild(saveBtn);

        headerDiv.appendChild(actionGroup);
        wrapperDiv.appendChild(headerDiv);
        wrapperDiv.appendChild(canvasDiv);
        container.appendChild(wrapperDiv);

        const ctx = canvas.getContext('2d');
new Chart(ctx, {
            type: 'line',
            data: {
                datasets: [
                    {
                        label: 'Voltaje (V)',
                        data: chartData,
                        borderColor: '#1176d4',
                        borderWidth: 2,
                        pointRadius: 0,
                        tension: 0.2,
                        order: 2
                    },
                    {
                        label: 'Puntos Clave',
                        type: 'scatter',
                        data: [minPoint, starterPoint],
                        backgroundColor: ['#e11d48', '#d97706'],
                        borderColor: '#ffffff',
                        borderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        order: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: { display: true, text: 'Tiempo (Segundos)' },
                        max: times[times.length - 1],
                        ticks: { maxTicksLimit: 10 }
                    },
                    y: {
                        title: { display: true, text: 'Voltaje (V)' },
                        min: Math.floor(Math.min(...voltages) * 5) / 5,
                        max: Math.ceil(Math.max(...voltages) * 5) / 5,
                        ticks: {
                            stepSize: 0.2
                        }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.96)',
                        titleColor: '#0f172a',
                        bodyColor: '#334155',
                        borderColor: '#cbd5e1',
                        borderWidth: 1,
                        padding: 10,
                        displayColors: false,
                        callbacks: {
                            title: function(tooltipItems) {
                                if (tooltipItems.length > 0) {
                                    const item = tooltipItems[0];                                
                                    return `Voltaje: ${item.parsed.y}V`;
                                }
                                return '';
                            },
                            label: function(context) {
                                if (context.dataIndex !== context.chart.tooltip.dataPoints[0].dataIndex || 
                                    context.datasetIndex !== context.chart.tooltip.dataPoints[0].datasetIndex) {
                                    return null;
                                }
                                return `Tiempo: ${context.raw.x.toFixed(2)} Segundos`;
                            }
                        }
                    },
                    zoom: {
                        pan: { 
                            enabled: true, 
                            mode: 'x',
                            onPan: function({chart}) {
                                autoScaleY(chart);
                                chart.update('none');
                            }
                        },
                        zoom: { 
                            wheel: { enabled: true }, 
                            pinch: { enabled: true },
                            mode: 'x',
                            onZoom: function({chart}) {
                                autoScaleY(chart);
                                chart.update('none');
                            }
                        }
                    }
                }
            },
            plugins: [crosshairPlugin, pointLabelsPlugin]
        });

        return { minVol, crankingDuration };
    }

    function initHistoryCharts() {
        if (vChart) return;
        vChart = new Chart(document.getElementById('voltageChart'), createHistoryDualChartConfig());
    }

    function createHistoryDualChartConfig() {
        return {
            type: 'line',
            data: {
                datasets: [
                    {
                        label: "Voltaje (V)",
                        data: [],
                        yAxisID: 'y',
                        borderColor: '#1176d4',
                        backgroundColor: 'rgba(17, 118, 212, 0.08)',
                        borderWidth: 2,
                        pointRadius: 0,
                        tension: 0.2,
                        fill: true,
                        order: 1,
                        normalized: true,
                        parsing: false
                    },
                    {
                        label: "Temperatura (°C)",
                        data: [],
                        yAxisID: 'y1',
                        borderColor: 'rgba(220, 38, 38, 0.22)',
                        backgroundColor: 'rgba(220, 38, 38, 0.03)',
                        borderWidth: 1.5,
                        pointRadius: 0,
                        tension: 0.25,
                        fill: false,
                        order: 2,
                        normalized: true,
                        parsing: false
                    }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                scales: {
                    x: {
                        type: 'time',
                        time: {
                            unit: 'hour',
                            displayFormats: { hour: 'MM/dd HH:mm' },
                            tooltipFormat: 'MM/dd HH:mm:ss'
                        },
                        ticks: {
                            callback: function(value, index, ticks) {
                                if (isSharedHistoryMode) {
                                    const tickVal = ticks[index] ? ticks[index].value : value;
                                    return formatElapsedHMS(tickVal - SHARED_BASE_MIDNIGHT_MS, false);
                                }
                                return this.getLabelForValue(value);
                            }
                        }
                    },
                    y: {
                        type: 'linear',
                        position: 'left',
                        title: { display: true, text: "Voltaje (V)", color: '#1176d4', font: { weight: 'bold' } },
                        ticks: { color: '#1176d4' }
                    },
                    y1: {
                        type: 'linear',
                        position: 'right',
                        grid: { drawOnChartArea: false },
                        title: { display: true, text: "Temperatura (°C)", color: 'rgba(220, 38, 38, 0.38)' },
                        ticks: { color: 'rgba(220, 38, 38, 0.38)' }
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
                            title: ctx => {
                                if (isSharedHistoryMode && ctx && ctx.length > 0) {
                                    return `Tiempo transcurrido: ${formatElapsedHMS(ctx[0].parsed.x - SHARED_BASE_MIDNIGHT_MS, true)}`;
                                }
                                return ctx && ctx[0] ? ctx[0].label : '';
                            },
                            label: ctx => {
                                const val = ctx.parsed.y;
                                return ctx.datasetIndex === 0
                                    ? ` ${"Voltaje"}: ${val.toFixed(2)} V`
                                    : ` ${"Temp."}: ${val.toFixed(1)} °C`;
                            }
                        }
                    },
                    zoom: {
                        pan: { enabled: true, mode: 'x', onPan: syncCharts },
                        zoom: { wheel: { enabled: true }, mode: 'x', onZoom: syncCharts }
                    }
                }
            },
            plugins: [crosshairPlugin]
        };
    }

    function syncCharts({chart}) {
        if (isResetting) return;
        autoScaleYHistory(chart);
        chart.update('none');
    }

    function parseHistoryTable(db, serial, month) {
        isSharedHistoryMode = false;
        document.getElementById('history-section').style.display = 'block';
        initHistoryCharts();

        try {
            let sql = `SELECT timeline, vol, temp FROM history WHERE serial = '${serial}'`;
            if (month && month !== 'all') {
                const parts = month.split('-');
                const yyyy = parseInt(parts[0]);
                const mm = parseInt(parts[1]);
                const startTs = Math.floor(new Date(yyyy, mm - 1, 1).getTime() / 1000);
                const endTs = Math.floor(new Date(yyyy, mm, 1).getTime() / 1000);
                sql += ` AND timeline >= ${startTs} AND timeline < ${endTs}`;
            }
            sql += ` ORDER BY timeline ASC`;

            const res = db.exec(sql);
            if (res.length === 0) {
                resetViewAndUpdateData([], 'all');
                document.getElementById('dateSelector').innerHTML = '<option value="all">-- Sin fecha --</option>';
                return;
            }

            const columns = res[0].columns;
            const values = res[0].values;
            
            const timelineIdx = columns.indexOf('timeline');
            const volIdx = columns.indexOf('vol');
            const tempIdx = columns.indexOf('temp');

            let extracted = [];
            let dates = new Set();

            values.forEach(row => {
                const ts = row[timelineIdx];
                const vVal = parseFloat(row[volIdx]);
                const tVal = parseFloat(row[tempIdx]);
                
                if (ts && !isNaN(vVal)) {
                    const timeMs = ts * 1000;
                    const dateObj = new Date(timeMs);
                    const yyyy = dateObj.getFullYear();
                    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
                    const dd = String(dateObj.getDate()).padStart(2, '0');
                    const hh = String(dateObj.getHours()).padStart(2, '0');
                    const min = String(dateObj.getMinutes()).padStart(2, '0');
                    const timeStr = `${yyyy}-${mm}-${dd} ${hh}:${min}`;

                    extracted.push({
                        x: timeMs,
                        xStr: timeStr,
                        v: vVal,
                        t: tVal
                    });
                    dates.add(timeStr.split(' ')[0]);
                }
            });

            allData = extracted.sort((a, b) => a.x - b.x);
            globalDetectedTrips = detectTripsByCurve(allData);

            const dateSelector = document.getElementById('dateSelector');
            dateSelector.innerHTML = '<option value="all">-- Mostrar Todo --</option>';
            Array.from(dates).sort().forEach(d => {
                const opt = document.createElement('option');
                opt.value = d;
                opt.innerText = d;
                dateSelector.appendChild(opt);
            });

            resetViewAndUpdateData(allData, 'all');
            
            dateSelector.onchange = function() {
                const filtered = (this.value === 'all') ? allData : allData.filter(d => d.xStr.startsWith(this.value));
                resetViewAndUpdateData(filtered, this.value);
            };

        } catch (e) {
            console.error("Error al analizar el historial:", e);
        }
    }

    function detectTripsByCurve(data) {
        if (data.length < 10) return { trips: [], mode: "unknown" };
        let sortedV = [...data].map(d => d.v).sort((a, b) => a - b);
        let baseV = sortedV.slice(0, Math.floor(sortedV.length * 0.15)).reduce((a, b) => a + b, 0) / (Math.floor(sortedV.length * 0.15) || 1);
        let highV = sortedV.slice(Math.floor(sortedV.length * 0.98)).reduce((a, b) => a + b, 0) / (Math.floor(sortedV.length * 0.02) || 1);
        if (highV - baseV < 0.25) return { trips: [], mode: "inactive" };

        let isLiFePO4 = (baseV >= 13.0); 
        let rawTrips = [];
        let isOn = false, startIdx = 0;
        let midV = isLiFePO4 ? Math.max(baseV + (highV - baseV) * 0.5, 13.45) : (baseV + 0.35);
        let offV = isLiFePO4 ? Math.max(midV - 0.05, 13.38) : (baseV + 0.10); 

        for (let i = 1; i < data.length - 1; i++) {
            const curr = data[i], prev = data[i-1];
            if (!isOn) {
                if (curr.v > midV || (curr.v - prev.v > 0.15 && curr.v > 12.5)) {
                    isOn = true;
                    startIdx = i;
                    for (let j = i; j >= Math.max(0, i - 1); j--) { if (data[j].v <= data[startIdx].v) startIdx = j; }
                }
            } else {
                if (curr.v <= offV) {
                    let lookAhead = Math.min(isLiFePO4 ? 5 : 12, data.length - i - 1);
                    let isRealEnd = true, jumpIdx = i;
                    for (let j = 1; j <= lookAhead; j++) { if (data[i + j].v > midV) { isRealEnd = false; jumpIdx = i + j; break; } }

                    if (isRealEnd || lookAhead === 0) {
                        isOn = false;
                        let endIdx = i;                        
                        for (let k = i; k > startIdx; k--) {
                            if (data[k].v >= midV + 0.15 || (data[k - 1].v - data[k].v > 0.05 && data[k - 1].v > midV)) {
                                endIdx = k;
                                while (endIdx > startIdx && data[endIdx - 1].v >= data[endIdx].v) {
                                    endIdx--;
                                }
                                break;
                            }
                        }
                        let dur = Math.round((new Date(data[endIdx].x) - new Date(data[startIdx].x)) / 60000);
                        if (dur >= 2) rawTrips.push({ start: data[startIdx].x, end: data[endIdx].x, startStr: data[startIdx].xStr, endStr: data[endIdx].xStr, duration: dur });
                    } else { i = jumpIdx - 1; }
                }
            }
        }
        if (isOn) {
           let endIdx = data.length - 1;
           let dur = Math.round((new Date(data[endIdx].x) - new Date(data[startIdx].x)) / 60000);
           if (dur >= 2) rawTrips.push({ start: data[startIdx].x, end: data[endIdx].x, startStr: data[startIdx].xStr, endStr: data[endIdx].xStr, duration: dur });
        }

        let mergedTrips = [];
        let mergeGapMins = isLiFePO4 ? 8 : 25; 
        if (rawTrips.length > 0) {
            let currentTrip = rawTrips[0];
            for (let i = 1; i < rawTrips.length; i++) {
                let gapMins = Math.round((rawTrips[i].start - currentTrip.end) / 60000);
                if (gapMins <= mergeGapMins) {
                    currentTrip.end = rawTrips[i].end;
                    currentTrip.endStr = rawTrips[i].endStr;
                    currentTrip.duration = Math.round((currentTrip.end - currentTrip.start) / 60000);
                } else { mergedTrips.push(currentTrip); currentTrip = rawTrips[i]; }
            }
            mergedTrips.push(currentTrip);
        }
        return { trips: mergedTrips, mode: isLiFePO4 ? "LiFePO4" : "Lead-Acid" };
    }

    function updateStatCards(filteredData, result) {
        const statsContainer = document.getElementById('stats-container');
        if (!filteredData || filteredData.length === 0) { statsContainer.style.display = 'none'; return; }
        statsContainer.style.display = 'grid';

        document.getElementById('stat-trips').innerText = result.trips.length;
        const totalMins = result.trips.reduce((acc, t) => acc + t.duration, 0);
        document.getElementById('stat-time').innerHTML = `${totalMins} <span style="font-size:12px;">min</span>`;

        const minV = Math.min(...filteredData.map(d => d.v));
        const minVElement = document.getElementById('stat-minv');
        minVElement.innerHTML = `${minV.toFixed(2)} <span style="font-size:12px;">V</span>`;
        minVElement.style.color = minV < 12.6 ? "#f85149" : "#ff945e";

        let drivePoints = 0, sumV = 0;
        filteredData.forEach(d => {
            const isDriving = result.trips.some(t => {
                return d.x >= t.start && d.x <= t.end;
            });
            if (isDriving) { drivePoints++; sumV += d.v; }
        });
        document.getElementById('stat-avgv').innerHTML = `${drivePoints > 0 ? (sumV / drivePoints).toFixed(2) : "N/A"} <span style="font-size:12px;">V</span>`;
    }

    function renderTrips(result) {
        const tripSection = document.getElementById('trip-section');
        const tripList = document.getElementById('trip-list');
        tripList.innerHTML = '';
        if (!result.trips || result.trips.length === 0) { tripSection.style.display = 'none'; return; }
        tripSection.style.display = 'block';
        
        const modeSuffix = result.mode === 'LiFePO4' ? ' [Modo LiFePO4]' : ' [Modo Plomo-Ácido / Control de Carga]';
        document.getElementById('ui-trip-title').innerText = 'Viajes Detectados' + modeSuffix;

        result.trips.forEach((t, i) => {
            const rowDiv = document.createElement('div');
            rowDiv.style.cssText = "display: flex; align-items: center; justify-content: space-between; background: #ffffff; padding: 10px 16px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 8px;";
            rowDiv.innerHTML = `<span style="font-size: 14px; color: #333333;"><b style="color:#04384c;">Viaje ${i+1}</b>：${t.startStr} ~ ${t.endStr} (Duración ${t.duration} minutos)</span>`;

            const btn = document.createElement('button');
            btn.innerHTML = '🔍 Zoom del Gráfico';
            btn.style.cssText = "background: #f1f5f9; border: 1px solid #cbd5e1; color: #04384c; padding: 5px 15px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: bold; transition: 0.2s; white-space: nowrap;";
            btn.onclick = () => {
                const s = t.start - 600000, e = t.end + 600000;
                vChart.options.scales.x.min = s;
                vChart.options.scales.x.max = e;
                autoScaleYHistory(vChart, s, e);
                vChart.update();
            };
            rowDiv.appendChild(btn);
            tripList.appendChild(rowDiv);
        });
    }

    function autoScaleYHistory(chart, minXOverride, maxXOverride) {
        const xScale = chart.scales.x;
        const minX = (minXOverride !== undefined) ? minXOverride : xScale.min;
        const maxX = (maxXOverride !== undefined) ? maxXOverride : xScale.max;
        const vDataset = chart.data.datasets[0].data;
        const tDataset = chart.data.datasets[1].data;

        let minV = Infinity, maxV = -Infinity, foundV = false;
        for (let i = 0; i < vDataset.length; i++) {
            const xVal = vDataset[i].x;
            if (xVal > maxX) break;
            if (xVal >= minX && xVal <= maxX) {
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
            if (xVal > maxX) break;
            if (xVal >= minX && xVal <= maxX) {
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
    }

    const HISTORY_TEMP_SMOOTH_WINDOW = 15;

    function smoothHistoryTemp(dataList, windowSize) {
        const n = dataList.length;
        if (!windowSize || windowSize <= 1 || n <= 2) {
            return dataList.map(d => ({ x: d.x, y: d.t }));
        }
        const half = Math.floor(windowSize / 2);
        const prefix = new Float64Array(n + 1);
        for (let i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + dataList[i].t;
        }
        const out = new Array(n);
        for (let i = 0; i < n; i++) {
            const start = Math.max(0, i - half);
            const end = Math.min(n - 1, i + half);
            const avg = (prefix[end + 1] - prefix[start]) / (end - start + 1);
            out[i] = { x: dataList[i].x, y: Number(avg.toFixed(2)) };
        }
        return out;
    }

    let currentHistoryDataList = [];

    function resetViewAndUpdateData(dataList, selectedDate) {
        isResetting = true;
        currentHistoryDataList = dataList;

        if (dataList.length === 0) {
            isResetting = false;
            return;
        }

        const vValues = dataList.map(d => d.v);
        const smoothedTempData = smoothHistoryTemp(dataList, HISTORY_TEMP_SMOOTH_WINDOW);
        const tValues = smoothedTempData.map(d => d.y);

        const minV = Math.min(...vValues), maxV = Math.max(...vValues);
        const minT = Math.min(...tValues), maxT = Math.max(...tValues);
        const vPad = (maxV - minV) * 0.15 || 0.5;
        const tPad = (maxT - minT) * 0.25 || 2;

        if (vChart.resetZoom) vChart.resetZoom('none');
        vChart.data.datasets[0].data = dataList.map(d => ({ x: d.x, y: d.v }));
        vChart.data.datasets[1].data = smoothedTempData;

        vChart.options.scales.y.min = minV - vPad;
        vChart.options.scales.y.max = maxV + vPad;
        vChart.options.scales.y1.min = minT - tPad;
        vChart.options.scales.y1.max = maxT + tPad;

        if (selectedDate !== 'all') {
            const times = dataList.map(d => d.x);
            vChart.options.scales.x.min = Math.min(...times);
            vChart.options.scales.x.max = Math.max(...times);
        } else {
            vChart.options.scales.x.min = null;
            vChart.options.scales.x.max = null;
        }

        const result = {
            trips: (selectedDate === 'all' ? globalDetectedTrips.trips : globalDetectedTrips.trips.filter(t => t.startStr.startsWith(selectedDate))),
            mode: globalDetectedTrips.mode
        };

        renderTrips(result);
        updateStatCards(dataList, result);

        vChart.update('none');

        setTimeout(() => { isResetting = false; }, 200);
    }

    function initDeviceSelector(db) {
        let serials = new Set();
        try {
            const res1 = db.exec("SELECT DISTINCT serial FROM history");
            if (res1.length > 0) res1[0].values.forEach(v => { if (v[0]) serials.add(v[0]); });
        } catch(e) {}
        try {
            const res2 = db.exec("SELECT DISTINCT serial FROM tbl_cranking");
            if (res2.length > 0) res2[0].values.forEach(v => { if (v[0]) serials.add(v[0]); });
        } catch(e) {}
        try {
            const res3 = db.exec("SELECT DISTINCT serial FROM tbl_charging");
            if (res3.length > 0) res3[0].values.forEach(v => { if (v[0]) serials.add(v[0]); });
        } catch(e) {}

        const deviceSelector = document.getElementById('deviceSelector');
        deviceSelector.innerHTML = '';
        
        if (serials.size === 0) {
            alert("¡No se encontraron datos de MAC de dispositivo en la base de datos!");
            return;
        }

        serials.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s;
            opt.innerText = s;
            deviceSelector.appendChild(opt);
        });

        document.getElementById('filter-section').style.display = 'block';

        selectedDevice = deviceSelector.value;
        initMonthSelector(db, selectedDevice);
    }

    function initMonthSelector(db, serial) {
        let months = new Set();
        try {
            const res = db.exec(`SELECT timeline FROM history WHERE serial = '${serial}' ORDER BY timeline ASC`);
            if (res.length > 0) {
                res[0].values.forEach(v => {
                    const ts = v[0];
                    if (ts) {
                        const date = new Date(ts * 1000);
                        const yyyy = date.getFullYear();
                        const mm = String(date.getMonth() + 1).padStart(2, '0');
                        months.add(`${yyyy}-${mm}`);
                    }
                });
            }
        } catch(e) {}

        try {
            const res = db.exec(`SELECT timeline FROM tbl_cranking WHERE serial = '${serial}' ORDER BY timeline ASC`);
            if (res.length > 0) {
                res[0].values.forEach(v => {
                    const ts = v[0];
                    if (ts) {
                        const date = new Date(ts * 1000);
                        const yyyy = date.getFullYear();
                        const mm = String(date.getMonth() + 1).padStart(2, '0');
                        months.add(`${yyyy}-${mm}`);
                    }
                });
            }
        } catch(e) {}

        const monthSelector = document.getElementById('monthSelector');
        monthSelector.innerHTML = '<option value="all">-- Todos los meses --</option>';
        
        Array.from(months).sort().reverse().forEach(m => {
            const opt = document.createElement('option');
            opt.value = m;
            opt.innerText = m;
            monthSelector.appendChild(opt);
        });

        selectedMonth = "all";
        monthSelector.value = "all";

        reloadData();
    }

    function reloadData() {
        if (!currentDb || !selectedDevice) return;
        
        parseChargingTable(currentDb, selectedDevice, selectedMonth);
        parseCrankingTable(currentDb, selectedDevice, selectedMonth);
        parseHistoryTable(currentDb, selectedDevice, selectedMonth);
    }

    document.getElementById('deviceSelector').addEventListener('change', function() {
        selectedDevice = this.value;
        initMonthSelector(currentDb, selectedDevice);
    });

    document.getElementById('monthSelector').addEventListener('change', function() {
        selectedMonth = this.value;
        reloadData();
    });

    function exportVisibleHistoryCsv() {
        if (!allData || allData.length === 0) {
            alert("No hay datos históricos disponibles para exportar.");
            return;
        }

        let minX = (vChart && vChart.scales && vChart.scales.x) ? vChart.scales.x.min : null;
        let maxX = (vChart && vChart.scales && vChart.scales.x) ? vChart.scales.x.max : null;

        if (minX === null || minX === undefined) minX = -Infinity;
        if (maxX === null || maxX === undefined) maxX = Infinity;

        const visibleData = allData.filter(d => d.x >= minX && d.x <= maxX);

        if (visibleData.length === 0) {
            alert("No hay datos dentro del rango de visualización actual.");
            return;
        }

        let csvContent = "\uFEFFTime,Voltage(V)\n";
        visibleData.forEach(d => {
            const dateObj = new Date(d.x);
            const yyyy = dateObj.getFullYear();
            const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
            const dd = String(dateObj.getDate()).padStart(2, '0');
            const hh = String(dateObj.getHours()).padStart(2, '0');
            const min = String(dateObj.getMinutes()).padStart(2, '0');
            const ss = String(dateObj.getSeconds()).padStart(2, '0');
            const fullTimeStr = `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
            csvContent += `"${fullTimeStr}",${d.v}\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        const filename = `bm6_voltage_${selectedDevice || 'export'}_${new Date().toISOString().slice(0,10)}.csv`;
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    document.getElementById('exportCsvBtn').addEventListener('click', exportVisibleHistoryCsv);

    function saveChartWithWatermark(chartOrCanvas, defaultFileName, chartTitle) {
        let canvas = (typeof chartOrCanvas === 'string') ? document.getElementById(chartOrCanvas) : chartOrCanvas;
        if (canvas && canvas.canvas) canvas = canvas.canvas;
        if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
            alert("No se encontró el gráfico para la captura.");
            return;
        }

        const ratio = canvas.width / (canvas.clientWidth || canvas.width) || (window.devicePixelRatio || 1);
        
        const topPadding = chartTitle ? Math.round(42 * ratio) : 0;
        const watermarkHeight = Math.round(38 * ratio);
        
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height + topPadding + watermarkHeight;
        
        const ctx = exportCanvas.getContext('2d');
        if (!ctx) return;
        
        // 1. Dibujar fondo oscuro (coincide con el tema)
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        
        // 2. Dibujar barra de título superior (si se proporciona)
        if (chartTitle) {
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(0, 0, exportCanvas.width, topPadding);
            
            ctx.strokeStyle = 'rgba(4, 56, 76, 0.35)';
            ctx.lineWidth = Math.max(1, Math.round(1 * ratio));
            ctx.beginPath();
            ctx.moveTo(0, topPadding);
            ctx.lineTo(exportCanvas.width, topPadding);
            ctx.stroke();

            ctx.fillStyle = '#04384c';
            ctx.font = `bold ${Math.round(14 * ratio)}px "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(chartTitle, exportCanvas.width / 2, topPadding / 2);
        }
        
        // 3. Dibujar contenido del gráfico
        const chartInst = typeof Chart !== 'undefined' && Chart.getChart ? Chart.getChart(canvas) : null;

        let prevXTickColor;

        const hideHistoryXAxis = (canvas.id === 'voltageChart' && chartInst && chartInst.options && chartInst.options.scales && chartInst.options.scales.x);

        if (hideHistoryXAxis) {

            if (!chartInst.options.scales.x.ticks) chartInst.options.scales.x.ticks = {};

            prevXTickColor = chartInst.options.scales.x.ticks.color;

            chartInst.options.scales.x.ticks.color = 'transparent';

            chartInst.update('none');

        }

        try {

            ctx.drawImage(canvas, 0, topPadding);

        } finally {

            if (hideHistoryXAxis) {

                if (prevXTickColor === undefined) {

                    delete chartInst.options.scales.x.ticks.color;

                } else {

                    chartInst.options.scales.x.ticks.color = prevXTickColor;

                }

                chartInst.update('none');

            }

        }
        
        // 4. Dibujar pie de página con marca de agua
        const footerY = topPadding + canvas.height;
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, footerY, exportCanvas.width, watermarkHeight);
        
        ctx.strokeStyle = 'rgba(4, 56, 76, 0.35)';
        ctx.lineWidth = Math.max(1, Math.round(1 * ratio));
        ctx.beginPath();
        ctx.moveTo(0, footerY);
        ctx.lineTo(exportCanvas.width, footerY);
        ctx.stroke();
        
        // Pie de página izquierdo
        ctx.fillStyle = '#1176d4';
        ctx.font = `${Math.round(12 * ratio)}px "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BM6 Monitor de Batería', Math.round(16 * ratio), footerY + watermarkHeight / 2);
        
        // Pie de página derecho (URL de marca de agua)
        ctx.fillStyle = '#64748b';
        ctx.font = `bold ${Math.round(13 * ratio)}px "Segoe UI", "Microsoft JhengHei", sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('1stbenz.github.io', exportCanvas.width - Math.round(16 * ratio), footerY + watermarkHeight / 2);
        
        // 5. Descargar imagen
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
            console.error("Error al guardar la captura:", err);
            alert("Error al guardar la captura: " + err.message);
        }
    }


    function toggleChartFullscreen(cardEl, btnEl, chartOrCanvas) {
        if (!cardEl) return;
        const enable = !cardEl.classList.contains('is-fullscreen');
        cardEl.classList.toggle('is-fullscreen', enable);
        document.body.style.overflow = enable ? 'hidden' : '';
        if (btnEl) {
            btnEl.innerHTML = enable ? '✕' : '⛶';
            btnEl.title = enable ? "Salir de pantalla completa" : "Pantalla completa";
        }
        cardEl._fsBtn = btnEl;
        cardEl._fsTarget = chartOrCanvas;

        const canvas = typeof chartOrCanvas === 'string'
            ? document.getElementById(chartOrCanvas)
            : chartOrCanvas;
        const chartInst = canvas ? Chart.getChart(canvas) : null;
        if (chartInst) {
            setTimeout(() => chartInst.resize(), 50);
        }
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const fsCard = document.querySelector('#bm6-sqlite-app-container .chart-fs-card.is-fullscreen');
            if (fsCard) {
                toggleChartFullscreen(fsCard, fsCard._fsBtn, fsCard._fsTarget);
            }
        }
    });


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

    async function compressShareBytes(bytes) {
        if (typeof CompressionStream === 'undefined') {
            return { prefix: 'r.', data: bytes };
        }
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
        const buf = await new Response(stream).arrayBuffer();
        return { prefix: 'c.', data: new Uint8Array(buf) };
    }

    async function decompressShareBytes(prefix, bytes) {
        if (prefix === 'r.') return bytes;
        if (prefix === 'c.') {
            if (typeof DecompressionStream === 'undefined') {
                throw new Error("Su navegador no admite descomprimir este enlace compartido. Por favor, utilice un navegador más reciente.");
            }
            const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            const buf = await new Response(stream).arrayBuffer();
            return new Uint8Array(buf);
        }
        throw new Error("Formato de enlace compartido no válido");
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

    function encodeCrankingBinary(voltages, eventTemp) {
        const count = voltages.length;
        const hasTemp = (eventTemp !== null && eventTemp !== undefined && !isNaN(Number(eventTemp)));
        const buf = new ArrayBuffer(8 + count * 2);
        const view = new DataView(buf);
        let offset = 0;
        view.setUint8(offset++, 1);
        view.setUint8(offset++, 2);
        view.setUint8(offset++, hasTemp ? 1 : 0);
        view.setInt8(offset++, hasTemp ? Math.max(-128, Math.min(127, Math.round(Number(eventTemp)))) : 0);
        view.setUint32(offset, count); offset += 4;
        for (let i = 0; i < count; i++) {
            view.setUint16(offset, Math.max(0, Math.min(65535, Math.round(voltages[i] * 100))));
            offset += 2;
        }
        return new Uint8Array(buf, 0, offset);
    }

    function sampleHistoryIndices(dataList, step) {
        const n = dataList.length;
        if (step <= 1 || n <= 2) {
            return Array.from({ length: n }, (_, i) => i);
        }
        let minIdx = 0, maxIdx = 0;
        for (let i = 1; i < n; i++) {
            if (dataList[i].v < dataList[minIdx].v) minIdx = i;
            if (dataList[i].v > dataList[maxIdx].v) maxIdx = i;
        }
        const picked = new Set([0, n - 1, minIdx, maxIdx]);
        for (let i = 0; i < n; i += step) {
            picked.add(i);
        }
        return Array.from(picked).sort((a, b) => a - b);
    }

    function encodeHistoryBinary(dataList, indices, isDownsampled) {
        const count = indices.length;
        const buf = new ArrayBuffer(7 + count * 8);
        const view = new DataView(buf);
        let offset = 0;
        view.setUint8(offset++, 1);
        view.setUint8(offset++, 1);
        view.setUint8(offset++, isDownsampled ? 1 : 0);
        view.setUint32(offset, count); offset += 4;

        let prevSec = Math.floor(dataList[indices[0]].x / 1000);
        for (let i = 0; i < count; i++) {
            const pt = dataList[indices[i]];
            const curSec = Math.floor(pt.x / 1000);
            const dt = i === 0 ? 0 : Math.max(0, curSec - prevSec);
            prevSec = curSec;
            if (dt < 255) {
                view.setUint8(offset++, dt);
            } else {
                view.setUint8(offset++, 255);
                view.setUint32(offset, dt); offset += 4;
            }
            view.setUint16(offset, Math.max(0, Math.min(65535, Math.round(pt.v * 100)))); offset += 2;
            view.setInt8(offset++, Math.max(-128, Math.min(127, Math.round(pt.t))));
        }
        return new Uint8Array(buf, 0, offset);
    }

    function decodeShareBinary(bytes) {
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        let offset = 0;
        const version = view.getUint8(offset++);
        if (version !== 1) throw new Error("Versión de datos compartidos no compatible");
        const chartType = view.getUint8(offset++);
        const flags = view.getUint8(offset++);

        if (chartType === 2) {
            const hasTemp = (flags & 1) !== 0;
            const tempVal = view.getInt8(offset++);
            const count = view.getUint32(offset); offset += 4;
            const voltages = new Array(count);
            for (let i = 0; i < count; i++) {
                voltages[i] = view.getUint16(offset) / 100;
                offset += 2;
            }
            return { chartType: 'crank', voltages, eventTemp: hasTemp ? tempVal : null };
        }

        if (chartType === 1) {
            const isDownsampled = (flags & 1) !== 0;
            const count = view.getUint32(offset); offset += 4;
            const dataList = new Array(count);
            let elapsedSec = 0;
            for (let i = 0; i < count; i++) {
                let dt = view.getUint8(offset++);
                if (dt === 255) {
                    dt = view.getUint32(offset); offset += 4;
                }
                elapsedSec += dt;
                const v = view.getUint16(offset) / 100; offset += 2;
                const t = view.getInt8(offset++);
                dataList[i] = { x: SHARED_BASE_MIDNIGHT_MS + elapsedSec * 1000, v, t };
            }
            return { chartType: 'history', dataList, isDownsampled };
        }

        throw new Error("Tipo de gráfico compartido desconocido");
    }

    async function shareCrankingChart(btnEl, voltages, eventTemp) {
        const origText = btnEl.innerHTML;
        btnEl.disabled = true;
        btnEl.innerHTML = '⏳';
        try {
            const baseUrl = window.location.origin + window.location.pathname + window.location.search;
            const rawBytes = encodeCrankingBinary(voltages, eventTemp);
            const { prefix, data } = await compressShareBytes(rawBytes);
            const url = baseUrl + SHARE_HASH_PREFIX + prefix + uint8ToBase64Url(data);
            const copied = await copyTextToClipboard(url);
            if (copied) {
                btnEl.innerHTML = '✅';
            } else {
                window.prompt("Por favor, copie el siguiente enlace compartido:", url);
                btnEl.innerHTML = origText;
            }
        } catch (err) {
            console.error("Error al generar el enlace compartido de la forma de onda de arranque:", err);
            alert("Error al generar el enlace compartido: " + err.message);
            btnEl.innerHTML = origText;
        } finally {
            btnEl.disabled = false;
            setTimeout(() => {
                if (btnEl.innerHTML === '✅') btnEl.innerHTML = origText;
            }, 2500);
        }
    }

    async function shareHistoryChart(btnEl) {
        if (!vChart || currentHistoryDataList.length === 0) {
            alert("Actualmente no hay datos históricos de voltaje disponibles para compartir.");
            return;
        }
        const origText = btnEl.innerHTML;
        btnEl.disabled = true;
        btnEl.innerHTML = '⏳';
        try {
            const xScale = vChart.scales && vChart.scales.x;
            let targetData = currentHistoryDataList;
            if (xScale && typeof xScale.min === 'number' && typeof xScale.max === 'number') {
                const zoomed = currentHistoryDataList.filter(d => d.x >= xScale.min && d.x <= xScale.max);
                if (zoomed.length >= 2 && zoomed.length < currentHistoryDataList.length) {
                    targetData = zoomed;
                }
            }

            const baseUrl = window.location.origin + window.location.pathname + window.location.search;
            const steps = [1, 2, 3, 5, 10, 15, 30, 60];
            let finalUrl = '';
            let downsampled = false;
            let pointCount = targetData.length;

            for (let i = 0; i < steps.length; i++) {
                const step = steps[i];
                const isDs = step > 1;
                const indices = sampleHistoryIndices(targetData, step);
                const rawBytes = encodeHistoryBinary(targetData, indices, isDs);
                const { prefix, data } = await compressShareBytes(rawBytes);
                finalUrl = baseUrl + SHARE_HASH_PREFIX + prefix + uint8ToBase64Url(data);
                downsampled = isDs;
                pointCount = indices.length;
                if (finalUrl.length <= MAX_SHARE_URL_LEN) break;
            }

            const copied = await copyTextToClipboard(finalUrl);
            if (copied) {
                btnEl.innerHTML = '✅';
            } else {
                window.prompt("Por favor, copie el siguiente enlace compartido:", finalUrl);
                btnEl.innerHTML = origText;
            }
        } catch (err) {
            console.error("Error al generar el enlace compartido del gráfico histórico:", err);
            alert("Error al generar el enlace compartido: " + err.message);
            btnEl.innerHTML = origText;
        } finally {
            btnEl.disabled = false;
            setTimeout(() => {
                if (btnEl.innerHTML === '✅') btnEl.innerHTML = origText;
            }, 2500);
        }
    }

    async function tryLoadFromUrlHash() {
        const hash = window.location.hash || '';
        if (!hash.startsWith(SHARE_HASH_PREFIX)) return;
        const payload = hash.slice(SHARE_HASH_PREFIX.length);
        if (payload.length < 3 || payload[1] !== '.') return;

        const prefix = payload.slice(0, 2);
        const b64 = payload.slice(2);
        const statusEl = document.getElementById('status');

        try {
            const compressed = base64UrlToUint8(b64);
            const rawBytes = await decompressShareBytes(prefix, compressed);
            const decoded = decodeShareBinary(rawBytes);

            if (decoded.chartType === 'crank') {
                document.getElementById('history-section').style.display = 'none';
                document.getElementById('charging-section').style.display = 'none';
                document.getElementById('cranking-section').style.display = 'block';
                const container = document.getElementById('cranking-content');
                container.innerHTML = '';
                const { minVol, crankingDuration } = renderCrankingChartCard(container, decoded.voltages, {
                    index: 0,
                    eventTemp: decoded.eventTemp,
                    isShared: true
                });
                document.getElementById('stat-avg-crank-time').innerHTML = `${crankingDuration.toFixed(2)} <span style="font-size:12px; font-weight:normal;">s</span>`;
                document.getElementById('stat-avg-crank-vol').innerHTML = `${minVol.toFixed(2)} <span style="font-size:12px; font-weight:normal;">V</span>`;
                document.getElementById('cranking-stats-container').style.display = 'grid';
                if (statusEl) statusEl.innerText = "🔗 Gráfico de forma de onda de arranque cargado desde el enlace compartido.";
            } else if (decoded.chartType === 'history') {
                isSharedHistoryMode = true;
                document.getElementById('charging-section').style.display = 'none';
                document.getElementById('cranking-section').style.display = 'none';
                document.getElementById('history-section').style.display = 'block';
                initHistoryCharts();
                allData = decoded.dataList;
                globalDetectedTrips = typeof detectTrips === 'function' ? detectTrips(allData) : { trips: [], mode: '' };
                resetViewAndUpdateData(allData, 'all');
                document.getElementById('trip-section').style.display = 'none';
                if (statusEl) {
                    statusEl.innerText = `🔗 Gráfico histórico de voltaje y temperatura cargado desde el enlace compartido (${allData.length} puntos de datos en total, el tiempo comienza en 00:00).`;
                }
            }
        } catch (err) {
            console.error("Error al decodificar el enlace compartido:", err);
            if (statusEl) statusEl.innerText = `❌ No se pudo analizar el enlace compartido: ${err.message}`;
        }
    }

    window.addEventListener('hashchange', tryLoadFromUrlHash);
    tryLoadFromUrlHash();
</script>