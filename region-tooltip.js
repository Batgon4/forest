(function () {
    'use strict';

    function escapeHTML(value) {
        return String(value)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#039;');
    }

    function getValue(feature, field) {
        const value = feature.get(field);
        return value === null || value === undefined || value === ''
            ? null
            : Number(value);
    }

    function formatNumber(value) {
        if (value === null || !Number.isFinite(value)) return 'Нет данных';

        return new Intl.NumberFormat('ru-RU', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    }

    function renderChange(from, to) {
        if (from === null || from === 0 || to === null) {
            return { text: 'Нет данных', className: 'neutral' };
        }

        const change = ((to - from) / from) * 100;
        return {
            text: `${formatNumber(change)}%`,
            className: change > 0 ? 'positive' : change < 0 ? 'negative' : 'neutral'
        };
    }

    function buildTooltip(feature) {
        const name = feature.get('name_local') ?? 'Нет данных';
        const y2010 = getValue(feature, 'forest_vos_10');
        const y2015 = getValue(feature, 'forest_vos_15');
        const y2020 = getValue(feature, 'forest_vos_20');

        const change1015 = renderChange(y2010, y2015);
        const change1520 = renderChange(y2015, y2020);

        return `
            <div class="tooltip-container">
                <div class="header">
                    <div class="region">${escapeHTML(name)}</div>
                    <div class="subtitle">Площади восстановления лесов</div>
                </div>

                <div class="row">
                    <span class="label">Площадь за 2010, га:</span>
                    <span class="value">${formatNumber(y2010)}</span>
                </div>
                <div class="row">
                    <span class="label">Площадь за 2015, га:</span>
                    <span class="value">${formatNumber(y2015)}</span>
                </div>
                <div class="row">
                    <span class="label">Площадь за 2020, га:</span>
                    <span class="value">${formatNumber(y2020)}</span>
                </div>

                <div class="dynamic">
                    Динамика 2010-2015, %:
                    <span class="${change1015.className}">${change1015.text}</span>
                </div>
                <div class="dynamic" style="border-bottom:none">
                    Динамика 2015-2020, %:
                    <span class="${change1520.className}">${change1520.text}</span>
                </div>
            </div>`;
    }

    function initHoverTooltip() {
        const map = window.map;
        if (!map || typeof map.on !== 'function') {
            console.error('Hover tooltip: объект карты OpenLayers не найден в window.map.');
            return;
        }

        const element = document.createElement('div');
        element.className = 'ol-hover-tooltip';
        element.style.display = 'none';
        document.body.appendChild(element);

        const overlay = new ol.Overlay({
            element: element,
            offset: [12, 12],
            positioning: 'top-left',
            stopEvent: false
        });
        map.addOverlay(overlay);

        map.on('pointermove', function (event) {
            if (event.dragging) {
                element.style.display = 'none';
                return;
            }

            const feature = map.forEachFeatureAtPixel(
                event.pixel,
                function (feature) {
                    return feature;
                },
                { hitTolerance: 4 }
            );

            if (!feature) {
                element.style.display = 'none';
                overlay.setPosition(undefined);
                return;
            }

            element.innerHTML = buildTooltip(feature);
            element.style.display = 'block';
            overlay.setPosition(event.coordinate);
        });

        map.getTargetElement().addEventListener('pointerleave', function () {
            element.style.display = 'none';
            overlay.setPosition(undefined);
        });
    }

    function addTooltipStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .ol-hover-tooltip {
                position: relative;
                background: white;
                box-shadow: 0 2px 8px rgba(0,0,0,.25);
                border-radius: 3px;
                pointer-events: none;
                font-family: Arial, sans-serif;
                max-width: 350px;
                z-index: 10000;
            }
            .tooltip-container { padding:10px; max-width:350px; box-sizing:border-box; }
            .header { background:#BFE5A0; color:#00802B; text-align:center; padding:9px 5px; margin-bottom:5px; }
            .region { font-size:17px; font-weight:bold; margin-bottom:2px; }
            .subtitle { font-size:15px; }
            .row { padding:10px 5px; font-size:13px; border-bottom:2px solid #BFE5A0; line-height:1.5; }
            .label { color:#00802B; }
            .value { color:#555; }
            .dynamic { padding:10px 5px; font-size:13px; border-bottom:2px solid #AAA; line-height:1.5; }
            .positive { color:#00802B; font-weight:bold; }
            .negative { color:#D62828; font-weight:bold; }
            .neutral { color:#555; font-weight:bold; }
        `;
        document.head.appendChild(style);
    }

    function start() {
        if (typeof ol === 'undefined') {
            console.error('Hover tooltip: библиотека OpenLayers (ol) не найдена.');
            return;
        }
        addTooltipStyles();
        initHoverTooltip();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();