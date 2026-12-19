SecRandomThemes.register('orbit', (w, h, pool, label) => {
    'use strict';
    const { tau, mix, smooth, noise, layer, glow, stroke, type, grid } = SecRandomThemes;
    const random = noise(825), s = Math.min(h, w * .87);
    const font = '"Microsoft YaHei", "PingFang SC", sans-serif';
    const sky = layer(w, h, c => {
        c.fillStyle = '#03091d';
        c.fillRect(0, 0, w, h);
        c.translate(w / 2, h / 2);
        glow(c, -.28 * w, .09 * h, .67 * s, '#0b459a91');
        glow(c, .27 * w, -.11 * h, .69 * s, '#5628b897');
        glow(c, 0, 0, .5 * s, '#18649980');
        c.rotate(-.24);
        c.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 140; i++) {
            const x = (random() - .5) * w * 1.3, y = (random() - .5) * s * .38;
            glow(c, x, y, s * (.03 + random() * .15), x > 0 ? '#7444d50e' : '#139dea0c');
        }
        for (let i = 0; i < 5600; i++) {
            const x = (random() - .5) * w * 1.5;
            const y = (random() - .5) * h * (i < 2200 ? 1.7 : random() * .65);
            c.globalAlpha = .15 + .75 * random();
            const r = (.35 + random() ** 5 * 1.45) * s / 790;
            c.fillStyle = i % 2 ? '#ceebff' : '#abaaff';
            c.fillRect(x, y, r, r);
        }
    });
    const flare = layer(180, 180, c => {
        glow(c, 90, 90, 90, '#486aff5a');
        glow(c, 90, 90, 44, '#52cbffb0');
        glow(c, 90, 90, 12, '#fff');
        c.translate(90, 90);
        c.fillStyle = '#fff';
        for (let i = 0; i < 4; i++) {
            c.rotate(tau / 4);
            c.beginPath();
            c.moveTo(-3, 0);
            c.lineTo(0, i % 2 ? 28 : 48);
            c.lineTo(3, 0);
            c.fill();
        }
    });
    const stars = Array.from({length: 185}, () => ({
        angle: random() * tau, r: .07 + random() * 1.04, size: .014 + random() ** 6 * .088
    }));
    const displayedNames = Math.min(30, pool.length);
    const letters = Array.from({length: displayedNames}, (_, i) => {
        const y = 1 - 2 * (i + .5) / displayedNames;
        return { index: i, y, r: Math.sqrt(1 - y * y), a: i * 2.39996 };
    });
    const rings = layer(s * 1.7, s * 1.25, c => {
        c.translate(.85 * s, .625 * s);
        c.rotate(-.26);
        for (let i = 0; i < 24; i++) {
            c.beginPath();
            c.ellipse(0, 0, s * (.44 + i * .014), s * (.215 + i * .002), 0, 0, tau);
            c.strokeStyle = i === 8 ? '#9ceaff91' : i % 6 ? '#75b5fc19' : '#b0d8ff50';
            c.lineWidth = s * .001;
            c.stroke();
        }
        for (let i = 0; i < 3400; i++) {
            const a = random() * tau, d = random() - .5;
            c.globalAlpha = random() * .8;
            c.fillStyle = i % 3 ? '#92cfff' : '#deacff';
            c.fillRect(s * (.558 + d * .19) * Math.cos(a), s * (.231 + d * .033 + random() * .007) * Math.sin(a), 1.4, 1.4);
        }
    });
    return (c, t, p, results) => {
        c.drawImage(sky, 0, 0);
        c.translate(w / 2, h / 2);
        const charge = smooth(0, .49, p), burst = smooth(.41, .78, p), show = smooth(.5, .91, p);
        const flash = smooth(.31, .49, p) * (1 - smooth(.49, .78, p));
        c.save();
        c.globalCompositeOperation = 'lighter';
        for (const star of stars) {
            const r = s * star.r * (1 - charge * .78 + burst * .85);
            const a = star.angle + t * .009 + charge * .32;
            const x = Math.cos(a) * r, y = Math.sin(a) * r;
            const d = s * star.size * (.86 + .18 * Math.sin(2 * t + a * 39));
            if (flash) stroke(c, [x, y, x * (1 + flash * 1.7), y * (1 + flash * 1.7)], '#d8f4ff6b', d * .025);
            c.drawImage(flare, x - d / 2, y - d / 2, d, d);
        }
        const k = 1 - .77 * charge + .86 * burst;
        c.scale(k, k);
        c.rotate(.035 * Math.sin(.52 * t) + charge * .12);
        c.drawImage(rings, -rings.width / 2, -rings.height / 2);
        c.rotate(-.26);
        for (let i = 0; i < 5; i++) {
            const angle = .27 + i * tau / 5 + t * .4 + charge * 3;
            for (let j = 0; j < 36; j++) {
                const a = angle - j * .018;
                c.beginPath();
                c.ellipse(0, 0, .552 * s, .231 * s, 0, a - .02, a);
                c.strokeStyle = 'rgba(162,235,255,' + (1 - j / 36) * .65 + ')';
                c.lineWidth = s * .002;
                c.stroke();
            }
            c.drawImage(flare, (.552 * Math.cos(angle) - .063) * s, (.231 * Math.sin(angle) - .063) * s, .126 * s, .126 * s);
        }
        c.restore();
        if (charge < 1) {
            const radius = Math.min(w * .34, h * .29) * (1 - charge * .92);
            const names = letters.map(item => {
                const a = item.a + t * .63 + charge * 4;
                const z = Math.sin(a) * item.r, factor = 2.8 / (2.8 - z);
                const shift = pool.length > letters.length ? Math.floor(t / 2.4) * letters.length : 0;
                const name = pool[(item.index + shift) % pool.length];
                return {name, x: radius * item.r * Math.cos(a) * factor, y: radius * item.y * .63 * factor - h * .045, z};
            }).sort((a, b) => a.z - b.z);
            c.save();
            c.rotate(-.14);
            for (const {name, x, y, z} of names) {
                c.globalAlpha = (.59 + .41 * z) * (1 - charge);
                c.save();
                c.translate(x, y);
                c.rotate(.14);
                type(c, name, 0, 0, s * (.031 + z * .013), radius * .37, font, z > 0 ? '#fff' : '#aedbff');
                c.restore();
            }
            c.restore();
        }
        if (flash) {
            c.globalAlpha = flash;
            glow(c, 0, 0, .48 * s, '#98eeff');
            c.drawImage(flare, -.44 * s, -.34 * s, .88 * s, .68 * s);
            c.globalAlpha = 1;
        }
        if (!show) return;
        const multi = results.length > 1;
        c.globalAlpha = show;
        c.scale(mix(.66, 1, 1 - (1 - show) ** 3), mix(.66, 1, 1 - (1 - show) ** 3));
        glow(c, 0, 0, s * .39, '#021430df');
        const y = -s * (multi ? .31 : .151);
        type(c, label, 0, y, .031 * s, .48 * s, font, '#b9f8ff');
        for (const sign of [-1, 1]) {
            stroke(c, [sign * s * .12, y, sign * s * .239, y], '#9cedffad', 1);
            c.drawImage(flare, (sign * .12 - .022) * s, y - .022 * s, s * .044, s * .044);
        }
        c.shadowBlur = .023 * s;
        c.shadowColor = '#4aceff';
        grid(results.length, Math.min(w * .89, 1.25 * s), s * (multi ? .46 : .3), 3, (i, x, y, cw, ch) => {
            type(c, results[i], x, y + .025 * s, Math.min(ch * .68, .163 * s), cw * .89, font, '#fff');
        });
    };
});
