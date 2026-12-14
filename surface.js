// Wireframe implied volatility surface for the hero.
// Volatility is a function of log-moneyness k (strike) and time to expiry tau:
// a skewed smile across strikes that flattens with expiry, on a gently rising
// at-the-money term structure. It turns slowly; drag to turn it by hand.
(function () {
    const canvas = document.getElementById('surface');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');

    const NK = 25;   // lines across strike
    const NT = 17;   // lines across expiry
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dark = window.matchMedia('(prefers-color-scheme: dark)');

    function vol(k, tau) {
        const atm = 0.17 + 0.035 * (1 - Math.exp(-tau));
        const skew = -0.06 * k / Math.sqrt(tau + 0.15);
        const smile = 0.055 * k * k / Math.sqrt(tau + 0.2);
        return atm + skew + smile;
    }

    // Grid of points in model space: x across strike, y across expiry, z up.
    const grid = [];
    let zMin = Infinity, zMax = -Infinity;
    for (let i = 0; i < NK; i++) {
        const row = [];
        const k = -1 + 2 * i / (NK - 1);
        for (let j = 0; j < NT; j++) {
            const t = j / (NT - 1);
            const z = vol(k, 0.05 + 1.95 * t);
            zMin = Math.min(zMin, z);
            zMax = Math.max(zMax, z);
            row.push([k, 2 * t - 1, z]);
        }
        grid.push(row);
    }
    for (const row of grid) {
        for (const p of row) p[2] = 1.1 * (p[2] - zMin) / (zMax - zMin) - 0.45;
    }

    let yaw = -0.6, pitch = 0.5;
    let w = 0, h = 0, colors = {};

    function readColors() {
        const css = getComputedStyle(document.documentElement);
        colors = {
            accent: css.getPropertyValue('--accent').trim(),
            ink: css.getPropertyValue('--muted').trim(),
            rule: css.getPropertyValue('--rule').trim(),
        };
    }

    function resize() {
        const r = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = r.width;
        h = r.height;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Rotate about the vertical axis, tilt toward the viewer, then a light perspective.
    function project(p) {
        const [x, y, z] = p;
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const x1 = x * cy - y * sy;
        const y1 = x * sy + y * cy;
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        const depth = y1 * cp + z * sp;      // larger is farther away
        const up = z * cp - y1 * sp;
        const s = Math.min(w, h * 1.25) * 0.29 / (1 + 0.18 * depth);
        return [w / 2 + x1 * s, h * 0.52 - up * s, depth];
    }

    function line(a, b, color, alpha, width) {
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
    }

    function fade(depth) {
        return 0.25 + 0.6 * (1 - (depth + 1.6) / 3.2);
    }

    function label(text, p) {
        const q = project(p);
        ctx.globalAlpha = 1;
        ctx.fillStyle = colors.ink;
        ctx.fillText(text, q[0], q[1]);
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';

        // Floor and vertical axis, in the rule color.
        const fz = -0.6;
        const floor = [[-1, -1, fz], [1, -1, fz], [1, 1, fz], [-1, 1, fz]].map(project);
        for (let i = 0; i < 4; i++) line(floor[i], floor[(i + 1) % 4], colors.rule, 1, 1);
        line(project([-1, -1, fz]), project([-1, -1, 0.75]), colors.rule, 1, 1);

        const P = grid.map(row => row.map(project));

        // Lines of constant expiry (smiles), then lines of constant strike (term structures).
        for (let j = 0; j < NT; j++) {
            for (let i = 0; i < NK - 1; i++) {
                const a = P[i][j], b = P[i + 1][j];
                line(a, b, colors.accent, fade((a[2] + b[2]) / 2), j === 0 ? 1.6 : 0.9);
            }
        }
        for (let i = 0; i < NK; i++) {
            const atm = i === (NK - 1) / 2;
            for (let j = 0; j < NT - 1; j++) {
                const a = P[i][j], b = P[i][j + 1];
                line(a, b, colors.accent, atm ? 0.95 : fade((a[2] + b[2]) / 2) * 0.7, atm ? 1.6 : 0.7);
            }
        }

        ctx.font = '12px "IBM Plex Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        label('strike', [0, -1.28, fz]);
        label('expiry', [1.32, 0, fz]);
        label('implied vol', [-1, -1, 0.9]);
        ctx.globalAlpha = 1;
    }

    // Spin only while visible, and never when the reader prefers less motion.
    let visible = true, dragging = false, last = 0, frame = 0;
    function tick(now) {
        frame = 0;
        if (!visible || still.matches) return;
        const dt = last ? Math.min(now - last, 50) : 16;
        last = now;
        if (!dragging) yaw += dt * 0.00012;
        draw();
        frame = requestAnimationFrame(tick);
    }
    function start() {
        if (!frame && visible && !still.matches) {
            last = 0;
            frame = requestAnimationFrame(tick);
        }
    }

    let px = 0, py = 0;
    canvas.addEventListener('pointerdown', e => {
        dragging = true;
        px = e.clientX;
        py = e.clientY;
        canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', e => {
        if (!dragging) return;
        yaw += (e.clientX - px) * 0.008;
        pitch = Math.max(0.1, Math.min(1.2, pitch + (e.clientY - py) * 0.005));
        px = e.clientX;
        py = e.clientY;
        if (still.matches || !frame) draw();
    });
    const stop = () => { dragging = false; };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            visible = entries[0].isIntersecting;
            if (visible) start();
        }).observe(canvas);
    }

    window.addEventListener('resize', () => { resize(); draw(); });
    dark.addEventListener('change', () => { readColors(); draw(); });
    still.addEventListener('change', () => { draw(); start(); });

    function init() {
        readColors();
        resize();
        draw();
        start();
    }
    // Draw once the web font is in, so the axis labels use it.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
    else init();
})();
