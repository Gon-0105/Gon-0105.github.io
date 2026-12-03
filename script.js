// ---- Mobile nav toggle ----
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ---- Active link highlight on scroll ----
const sections = document.querySelectorAll('section[id]');
const navA = document.querySelectorAll('ul.links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 90;
        if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navA.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// ---- Scroll-reveal animation for each section ----
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ---- Days-since-planting counter (edit plantingDate) ----
const plantingDate = new Date('2026-07-06'); // REPLACE with your actual planting date
const daysCounter = document.getElementById('daysCounter');
function animateCounter(el, target, duration) {
    let startTime = null;
    function step(ts) {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        el.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}
const daysSincePlanting = Math.max(0, Math.floor((Date.now() - plantingDate.getTime()) / 86400000));
animateCounter(daysCounter, daysSincePlanting, 1200);

// ---- Footer year ----
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---- Animated swaying trees ----
function initSwayingTree(canvasId, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const trunkBase = { x: w * 0.5, y: h - 14 };
    const trunkTop = { x: w * 0.5, y: h * 0.3 };

    const branches = options.branches;
    const leafColors = options.leafColors;
    const fruitColor = options.fruitColor || null;
    const leafShape = options.leafShape || 'oval';

    function lerp(a, b, t) { return a + (b - a) * t; }

    function draw(time) {
        const t = time / 1000;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = '#8fae72';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(trunkBase.x - w * 0.3, trunkBase.y + 4);
        ctx.lineTo(trunkBase.x + w * 0.3, trunkBase.y + 4);
        ctx.stroke();

        const trunkSway = Math.sin(t * 1.1) * 2;
        ctx.strokeStyle = '#8b5e34';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(trunkBase.x, trunkBase.y);
        ctx.quadraticCurveTo(
            lerp(trunkBase.x, trunkTop.x, 0.5) + trunkSway * 0.4,
            lerp(trunkBase.y, trunkTop.y, 0.5),
            trunkTop.x + trunkSway,
            trunkTop.y
        );
        ctx.stroke();

        branches.forEach((b, i) => {
            const baseX = lerp(trunkBase.x, trunkTop.x, b.t);
            const baseY = lerp(trunkBase.y, trunkTop.y, b.t);
            const sway = Math.sin(t * 1.3 + b.phase) * 9;
            const angleRad = (b.angle + sway) * Math.PI / 180;
            const tipX = baseX + Math.sin(angleRad) * b.len;
            const tipY = baseY - Math.cos(angleRad) * b.len;

            ctx.strokeStyle = '#6f4a29';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(baseX, baseY);
            ctx.lineTo(tipX, tipY);
            ctx.stroke();

            for (let j = 0; j < b.leaves; j++) {
                const spread = (j - (b.leaves - 1) / 2) * 6;
                const leafSway = Math.sin(t * 1.6 + b.phase + j) * 3;
                const lx = tipX + spread + leafSway;
                const ly = tipY - Math.abs(spread) * 0.4 + leafSway * 0.5;
                ctx.fillStyle = leafColors[(i + j) % leafColors.length];
                ctx.beginPath();
                if (leafShape === 'round') {
                    ctx.arc(lx, ly, 5.5, 0, Math.PI * 2);
                } else {
                    ctx.ellipse(lx, ly, 6, 4, angleRad, 0, Math.PI * 2);
                }
                ctx.fill();

                if (fruitColor && j % 2 === 0) {
                    ctx.fillStyle = fruitColor;
                    ctx.beginPath();
                    ctx.arc(lx + 2, ly + 4, 2.4, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        });

        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
}

initSwayingTree('treeAnimMalunggay', {
    leafShape: 'oval',
    leafColors: ['#4c7a4e', '#5f8f5f', '#8fae72'],
    branches: [
        { t: 0.85, angle: -46, len: 46, leaves: 5, phase: 0.0 },
        { t: 0.76, angle: 42, len: 42, leaves: 5, phase: 0.6 },
        { t: 0.64, angle: -54, len: 38, leaves: 4, phase: 1.2 },
        { t: 0.54, angle: 48, len: 34, leaves: 4, phase: 1.8 },
        { t: 0.44, angle: -32, len: 28, leaves: 3, phase: 2.4 },
        { t: 0.34, angle: 28, len: 24, leaves: 3, phase: 3.0 },
    ],
});

initSwayingTree('treeAnimCalamansi', {
    leafShape: 'round',
    leafColors: ['#2f6b3e', '#3d7d4a', '#538a52'],
    fruitColor: '#e8a63c',
    branches: [
        { t: 0.8, angle: -40, len: 36, leaves: 5, phase: 0.3 },
        { t: 0.7, angle: 38, len: 34, leaves: 5, phase: 0.9 },
        { t: 0.58, angle: -48, len: 32, leaves: 4, phase: 1.5 },
        { t: 0.48, angle: 44, len: 28, leaves: 4, phase: 2.1 },
        { t: 0.38, angle: -30, len: 24, leaves: 4, phase: 2.7 },
    ],
});

// ---- Photos: automatically loaded from the /images folder ----
// Put your photo files inside the "images" folder, next to index.html, using
// these exact lowercase names. Accepted: .jpg .jpeg .png .webp
// After you publish/deploy, every visitor will see them (the files are part of the site).
const IMAGE_FOLDER = 'images/';
const IMAGE_EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
const photoBoxes = [
    ['uploadHero',    'imgHero',    'hero'],
    ['uploadP1',      'imgP1',      'lor-narrative'],
    ['uploadP2',      'imgP2',      'nicol-narrative'],
    ['uploadMabini1', 'imgMabini1', 'urdaneta-1'],
    ['uploadMabini2', 'imgMabini2', 'urdaneta-2'],
    ['uploadMalabo1', 'imgMalabo1', 'malabo-1'],
    ['uploadMalabo2', 'imgMalabo2', 'malabo-2'],
];

function loadPhotoFromFolder(box, img, name) {
    let i = 0;
    (function tryNext() {
        if (i >= IMAGE_EXTS.length) return; // no file found: placeholder stays
        const url = IMAGE_FOLDER + name + '.' + IMAGE_EXTS[i++];
        const probe = new Image();
        probe.onload = () => { img.src = url; box.classList.add('has-img'); };
        probe.onerror = tryNext;
        probe.src = url;
    })();
}

photoBoxes.forEach(([boxId, imgId, fileName]) => {
    const box = document.getElementById(boxId);
    const img = document.getElementById(imgId);
    if (box && img) loadPhotoFromFolder(box, img, fileName);
});

// ---- Monitoring data: ONE place to edit (feeds the log table AND the growth chart) ----
const PLANTING_WEEK = 3;
// Heights are in cm. The values below are ESTIMATES based on typical seedling growth
// (Malunggay grows very fast, about 2 m in its first year; Calamansi grows slowly).
// When you have real tape-measure readings, replace the numbers and set estimated: false
// (the "estimated" note under the table then disappears automatically).
const treeData = {
    estimated: true,
    entries: [
        {
            week: 3, title: 'Baseline',
            malunggay: 30, calamansi: 30, condition: 'Excellent',
            notes: 'Planting day. Both seedlings set in loamy, well-drained backyard soil with full sun, then watered in.'
        },
        {
            week: 10, title: 'Mid-semester',
            malunggay: 85, calamansi: 37, condition: 'Very good',
            notes: 'Malunggay is growing quickly and putting out new feathery leaves; Calamansi is growing slowly with a few new shoots. Regular watering and weeding around both bases.'
        },
        {
            week: 15, title: 'Final',
            malunggay: 140, calamansi: 43, condition: 'Healthy',
            notes: 'Both trees are established. Malunggay is far taller, as expected of a fast grower; Calamansi is steady and compact. Next: mulch, keep watering, and prune Malunggay for bushier growth.'
        }
    ]
};

function dateForWeek(week) {
    return new Date(plantingDate.getTime() + (week - PLANTING_WEEK) * 7 * 86400000);
}
function fmtDate(d, short) {
    return d.toLocaleDateString('en-PH', short
        ? { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
        : { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

// ---- Monitoring log table ----
(function buildLog() {
    const body = document.getElementById('logBody');
    const summary = document.getElementById('logSummary');
    if (!body) return;
    const es = treeData.entries;
    const noteEl = document.getElementById('logNote');
    if (noteEl && treeData.estimated) noteEl.hidden = false;
    es.forEach((e, i) => {
        const prev = i > 0 ? es[i - 1] : null;
        const cell = (key) => e[key] == null ? '<span class="pending">Not yet measured</span>' : e[key] + ' cm';
        const gain = (key) => (prev && prev[key] != null && e[key] != null) ? '<span class="gain">+' + (e[key] - prev[key]) + ' cm since Entry ' + i + '</span>' : '';
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + (i + 1) + ' &mdash; ' + e.title + '</td>' +
            '<td><span class="wk">Week ' + e.week + '</span><span class="dt">' + fmtDate(dateForWeek(e.week), false) + '</span></td>' +
            '<td>' + cell('malunggay') + gain('malunggay') + '</td>' +
            '<td>' + cell('calamansi') + gain('calamansi') + '</td>' +
            '<td>' + (e.condition || '&mdash;') + '</td>' +
            '<td>' + (e.notes || '&mdash;') + '</td>';
        body.appendChild(tr);
    });
    const a = es[0], z = es[es.length - 1];
    if (summary && es.length > 1 && [a.malunggay, a.calamansi, z.malunggay, z.calamansi].every(v => v != null)) {
        summary.innerHTML = '<strong>Total growth, Week ' + a.week + ' to Week ' + z.week + ':</strong> Malunggay +' +
            (z.malunggay - a.malunggay) + ' cm &nbsp;&middot;&nbsp; Calamansi +' + (z.calamansi - a.calamansi) + ' cm';
    }
})();

// ---- Animated Growth Chart (canvas) ----
const chartCanvas = document.getElementById('growthChart');
const chartCtx = chartCanvas.getContext('2d');
let chartAnimated = false;

function drawChart(progress) {
    const es = treeData.entries;
    const w = chartCanvas.width, h = chartCanvas.height;
    chartCtx.clearRect(0, 0, w, h);
    const padL = 70, padR = 50, padT = 28, padB = 66;
    const chartW = w - padL - padR, chartH = h - padT - padB;
    const vals = es.flatMap(e => [e.malunggay, e.calamansi]).filter(v => v != null);
    if (!vals.length) {
        chartCtx.fillStyle = '#6b6650';
        chartCtx.font = '14px Inter, sans-serif';
        chartCtx.textAlign = 'center';
        chartCtx.fillText('Measurements will appear here once they are recorded.', w / 2, h / 2);
        chartCtx.textAlign = 'left';
        return;
    }
    const maxVal = Math.max(...vals) * 1.2;

    chartCtx.strokeStyle = '#dcd4bf';
    chartCtx.lineWidth = 1;
    chartCtx.beginPath();
    chartCtx.moveTo(padL, padT);
    chartCtx.lineTo(padL, padT + chartH);
    chartCtx.lineTo(padL + chartW, padT + chartH);
    chartCtx.stroke();

    chartCtx.fillStyle = '#6b6650';
    chartCtx.font = '12px Inter, sans-serif';
    chartCtx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
        const val = Math.round((maxVal / 4) * i);
        const y = padT + chartH - (chartH / 4) * i;
        chartCtx.fillText(val + ' cm', padL - 8, y + 4);
        chartCtx.strokeStyle = '#eee7d4';
        chartCtx.beginPath();
        chartCtx.moveTo(padL, y);
        chartCtx.lineTo(padL + chartW, y);
        chartCtx.stroke();
    }

    const stepX = es.length > 1 ? chartW / (es.length - 1) : 0;
    chartCtx.textAlign = 'center';
    es.forEach((e, i) => {
        const x = padL + stepX * i;
        chartCtx.fillStyle = '#20241f';
        chartCtx.font = '600 12px Inter, sans-serif';
        chartCtx.fillText('Week ' + e.week + ' \u00b7 ' + e.title, x, padT + chartH + 22);
        chartCtx.fillStyle = '#6b6650';
        chartCtx.font = '12px Inter, sans-serif';
        chartCtx.fillText(fmtDate(dateForWeek(e.week), true), x, padT + chartH + 40);
    });
    chartCtx.textAlign = 'left';

    function plotLine(key, color) {
        chartCtx.strokeStyle = color;
        chartCtx.fillStyle = color;
        chartCtx.lineWidth = 2.5;
        chartCtx.beginPath();
        const all = es.map((e, i) => ({
            x: padL + stepX * i,
            y: padT + chartH - (e[key] / maxVal) * chartH,
            v: e[key]
        })).filter(p => p.v != null);
        const pts = all.slice(0, Math.max(1, Math.floor(all.length * progress)));
        if (!pts.length) return;
        pts.forEach((p, i) => { if (i === 0) chartCtx.moveTo(p.x, p.y); else chartCtx.lineTo(p.x, p.y); });
        chartCtx.stroke();
        pts.forEach(p => {
            chartCtx.beginPath();
            chartCtx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
            chartCtx.fill();
            chartCtx.font = '600 12px Inter, sans-serif';
            chartCtx.textAlign = 'center';
            chartCtx.fillText(p.v + ' cm', p.x, p.y - 11);
            chartCtx.textAlign = 'left';
        });
    }
    plotLine('malunggay', '#4c7a4e');
    plotLine('calamansi', '#c79a3e');
}

function animateChart() {
    let start = null;
    const duration = 1400;
    function step(ts) {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        drawChart(progress);
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !chartAnimated) {
            chartAnimated = true;
            animateChart();
            chartObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });
chartObserver.observe(chartCanvas);

drawChart(1);

// ---- Nature Love Corner: quote card maker ----
(function initQuoteMaker() {
    const canvas = document.getElementById('quoteCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const photoInput = document.getElementById('quotePhoto');
    const clearBtn = document.getElementById('quoteClear');
    const textEl = document.getElementById('quoteText');
    const authorEl = document.getElementById('quoteAuthor');
    const posEl = document.getElementById('quotePos');
    const shadeEl = document.getElementById('quoteShade');
    const downloadBtn = document.getElementById('quoteDownload');
    const chipsEl = document.getElementById('quoteChips');

    const QUOTES = [
        { t: 'In every walk with nature one receives far more than he seeks.', a: 'John Muir' },
        { t: 'The clearest way into the Universe is through a forest wilderness.', a: 'John Muir' },
        { t: 'Come forth into the light of things, let Nature be your teacher.', a: 'William Wordsworth' },
        { t: 'Keep close to Nature\u2019s heart, and wash your spirit clean.', a: 'John Muir' },
        { t: 'The best time to plant a tree was twenty years ago. The second best time is now.', a: 'Proverb' }
    ];

    let img = null;
    let objectUrl = null;

    function wrapLines(text, maxW) {
        const words = text.split(/\s+/).filter(Boolean);
        const lines = [];
        let line = '';
        words.forEach(word => {
            const test = line ? line + ' ' + word : word;
            if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = word; }
            else line = test;
        });
        if (line) lines.push(line);
        return lines;
    }

    function draw() {
        const W = canvas.width, H = canvas.height;
        ctx.clearRect(0, 0, W, H);

        if (img) {
            const s = Math.max(W / img.width, H / img.height);
            const dw = img.width * s, dh = img.height * s;
            ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
        } else {
            const g = ctx.createLinearGradient(0, 0, W, H);
            g.addColorStop(0, '#2f5a41');
            g.addColorStop(1, '#16281f');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, W, H);
        }
        ctx.fillStyle = 'rgba(8,18,12,' + (shadeEl.value / 100) + ')';
        ctx.fillRect(0, 0, W, H);

        const quote = textEl.value.trim() || 'Write your nature quote\u2026';
        const text = '\u201c' + quote + '\u201d';
        const maxW = W - 220;
        let size = 68, lines;
        while (true) {
            ctx.font = '500 ' + size + 'px Fraunces, Georgia, serif';
            lines = wrapLines(text, maxW);
            if (lines.length <= 8 || size <= 34) break;
            size -= 4;
        }
        const lineH = size * 1.35;
        const author = authorEl.value.trim();
        const blockH = lines.length * lineH + (author ? 90 : 0);
        let y;
        if (posEl.value === 'top') y = 170;
        else if (posEl.value === 'bottom') y = H - 170 - blockH;
        else y = (H - blockH) / 2;

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.shadowColor = 'rgba(0,0,0,.55)';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#ffffff';
        lines.forEach((ln, i) => ctx.fillText(ln, W / 2, y + i * lineH));

        if (author) {
            const ay = y + lines.length * lineH + 26;
            ctx.shadowBlur = 8;
            ctx.fillStyle = '#e8c978';
            ctx.fillRect(W / 2 - 40, ay, 80, 3);
            ctx.font = '600 34px Inter, Arial, sans-serif';
            ctx.fillText('\u2014 ' + author, W / 2, ay + 24);
        }

        ctx.shadowBlur = 6;
        ctx.font = '600 26px Inter, Arial, sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,.8)';
        ctx.fillText('\ud83c\udf3f Tree Lainna', W / 2, H - 72);
        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
        ctx.textBaseline = 'alphabetic';
    }

    QUOTES.forEach(q => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = '\u201c' + q.t + '\u201d \u2014 ' + q.a;
        b.addEventListener('click', () => {
            textEl.value = q.t;
            authorEl.value = q.a;
            draw();
        });
        chipsEl.appendChild(b);
    });

    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = URL.createObjectURL(file);
        const im = new Image();
        im.onload = () => { img = im; draw(); };
        im.src = objectUrl;
    });

    clearBtn.addEventListener('click', () => {
        img = null;
        photoInput.value = '';
        if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
        draw();
    });

    [textEl, authorEl, shadeEl].forEach(el => el.addEventListener('input', draw));
    posEl.addEventListener('change', draw);

    downloadBtn.addEventListener('click', () => {
        canvas.toBlob(blob => {
            if (!blob) return;
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'tree-lainna-nature-quote.png';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }, 'image/png');
    });

    textEl.value = QUOTES[0].t;
    authorEl.value = QUOTES[0].a;
    draw();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
})();

// ---- Nature Love Corner: "send a leaf of love" ----
(function initLove() {
    const btn = document.getElementById('loveBtn');
    const countEl = document.getElementById('loveCount');
    const field = document.getElementById('leafField');
    if (!btn || !countEl || !field) return;
    let count = 0;
    try { count = parseInt(localStorage.getItem('treeLainnaLove') || '0', 10) || 0; } catch (e) { }
    countEl.textContent = count;
    const icons = ['\ud83c\udf3f', '\ud83c\udf43', '\ud83d\udc9a', '\ud83c\udf31'];
    btn.addEventListener('click', () => {
        count++;
        countEl.textContent = count;
        try { localStorage.setItem('treeLainnaLove', String(count)); } catch (e) { }
        for (let i = 0; i < 7; i++) {
            const s = document.createElement('span');
            s.className = 'leaf-float';
            s.textContent = icons[Math.floor(Math.random() * icons.length)];
            s.style.left = (8 + Math.random() * 84) + '%';
            s.style.animationDelay = (i * 80) + 'ms';
            field.appendChild(s);
            setTimeout(() => s.remove(), 2800);
        }
    });
})();