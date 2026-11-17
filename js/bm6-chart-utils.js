(function () {
    /**
     * 中心移動平均 (Centered Moving Average，無時間延遲偏移)
     * @param {Array} dataList - 資料陣列，元素需含 x 與目標數值欄位
     * @param {number} windowSize - 平滑視窗大小（<= 1 時不平滑）
     * @param {Object} [options] - { field: 'y', decimals: 2 }
     */
    function smoothCentered(dataList, windowSize, options) {
        const opts = options || {};
        const field = opts.field || 'y';
        const decimals = opts.decimals !== undefined ? opts.decimals : 2;

        if (!Array.isArray(dataList) || dataList.length === 0) {
            return [];
        }

        const n = dataList.length;
        if (!windowSize || windowSize <= 1 || n <= 2) {
            return field === 'y' ? dataList : dataList.map(d => ({ x: d.x, y: d[field] }));
        }

        const prefix = new Float64Array(n + 1);
        for (let i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + dataList[i][field];
        }

        const out = new Array(n);
        const half = Math.floor(windowSize / 2);
        for (let i = 0; i < n; i++) {
            const start = Math.max(0, i - half);
            const end = Math.min(n - 1, i + half);
            const avg = (prefix[end + 1] - prefix[start]) / (end - start + 1);
            out[i] = { x: dataList[i].x, y: Number(avg.toFixed(decimals)) };
        }

        return out;
    }

    window.BM6ChartUtils = { smoothCentered };
})();
