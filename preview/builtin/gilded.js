SecRandomThemes.register('gilded', (w, h, pool, label) => {
    'use strict';
    const { tau, mix, smooth, noise, layer, glow, stroke, type, grid } = SecRandomThemes;
    const s = Math.min(h, w * 1.18), random = noise(912);
    const font = '"STSong", "SimSun", serif';
    const gold = ['#986029', '#ffdda0', '#ffe9aa', '#ac6828', '#f6cc7f', '#986029'];
    function foil(c, x, y) {
        const paint = c.createLinearGradient(-x, -y, x, y);
        gold.forEach((color, i) => paint.addColorStop(i / (gold.length - 1), color));
        return paint;
    }
    function diamond(c, x, y, radius, color) {
        c.fillStyle = color;
        c.beginPath();
        c.moveTo(x - radius, y);
        c.lineTo(x, y - radius * 1.48);
        c.lineTo(x + radius, y);
        c.lineTo(x, y + radius * 1.48);
        c.fill();
    }
    const room = layer(w, h, c => {
        c.fillStyle = '#180813';
        c.fillRect(0, 0, w, h);
        c.translate(w / 2, h / 2);
        c.scale(s, s);
        glow(c, 0, .04, .99, '#872337');
        glow(c, 0, -.5, .7, '#bf5f3266');
        for (const sign of [-1, 1]) {
            c.save();
            c.scale(sign, 1);
            for (let i = 0; i < 25; i++) {
                const x = w / s * .5 - i * .023;
                c.beginPath();
                c.moveTo(x - .27, -1);
                c.bezierCurveTo(x - .21, -.4, x, 0, x + .22, 1);
                c.lineWidth = .013;
                c.strokeStyle = i % 2 ? '#ec734008' : '#1305170b';
                c.stroke();
            }
            for (let i = 0; i < 16; i++) {
                const b = .025 + i * .009;
                const x = w / s * .5 - b, y = h / s * .5;
                const ink = i % 4 ? '#f6ca7144' : '#f6ca718f';
                stroke(c, [x, -y, x, -.27 - b * .52, x - .15, -.12 - b * .52, x - .15, .12 + b * .52, x, .27 + b * .52, x, y], ink, .0009);
            }
            c.restore();
        }
        for (let i = 0; i < 180; i++) {
            const a = i * tau / 180;
            const r = .33 + random() * .29;
            stroke(c, [0, 0, r * Math.cos(a), r * Math.sin(a)], '#ffd27a19', .0008);
        }
        for (let i = 0; i < 180; i++) {
            glow(c, (random() - .5) * w / s, (random() - .5) * h / s, .002 + random() ** 5 * .036, '#ffbd5740');
        }
    });
    function printCard(face) {
        return layer(600, 840, c => {
            c.translate(300, 420);
            const metal = foil(c, 237, 390);
            const base = c.createLinearGradient(-60, -440, 120, 410);
            base.addColorStop(0, face ? '#e6b86f' : '#8c2030');
            base.addColorStop(.43, face ? '#fff4d6' : '#601325');
            base.addColorStop(1, face ? '#eac481' : '#390f20');
            c.beginPath();
            c.roundRect(-296, -416, 592, 832, 32);
            c.fillStyle = base;
            c.fill();
            c.strokeStyle = metal;
            c.lineWidth = 7;
            c.stroke();
            c.clip();
            const ink = face ? '#a96628' : '#f9cf7a';
            for (let i = -850; i < 900; i += 12) {
                stroke(c, [i, -430, i + 860, 430], face ? '#c2934214' : '#ffffcc0b');
                stroke(c, [i, 430, i + 860, -430], face ? '#c2934214' : '#ffffcc0b');
            }
            for (const sign of [-1, 1]) {
                c.save();
                c.scale(1, sign);
                for (const side of [-1, 1]) {
                    c.save();
                    c.scale(side, 1);
                    for (let j = 0; j < 3; j++) {
                        const x = 274 - j * 8, y = x + 120;
                        stroke(c, [0, y, x - 74, y, x, y - 74, x, 0], metal, j === 1 ? 4 : 1.7);
                    }
                    stroke(c, [175, 360, 240, 360, 240, 295, 175, 360], ink, 2);
                    diamond(c, 249, 369, 10, ink);
                    c.restore();
                }
                for (let j = 0; j < 24; j++) {
                    const a = j * tau / 24;
                    stroke(c, [0, 367, Math.cos(a) * 89, 367 - Math.abs(Math.sin(a)) * 80], ink, 2);
                }
                diamond(c, 0, 334, 22, ink);
                c.restore();
            }
            if (!face) {
                for (let j = 0; j < 120; j++) {
                    c.rotate(tau / 120);
                    const r = 196 + 128 * (1 - Math.abs(Math.sin(j * tau / 120))) ** 3;
                    stroke(c, [0, 92, 0, r - (j % 2) * 30], metal, j % 5 ? 1.5 : 3);
                    if (j % 10 === 0) diamond(c, 0, r + 13, 6, ink);
                }
                for (const r of [84, 97, 139, 150]) {
                    c.beginPath();
                    c.arc(0, 0, r, 0, tau);
                    c.lineWidth = 3;
                    c.strokeStyle = metal;
                    c.stroke();
                }
                for (let i = 0; i < 8; i++) {
                    c.rotate(tau / 8);
                    diamond(c, 0, 54, 18, metal);
                }
                diamond(c, 0, 0, 12, ink);
            } else {
                for (const y of [-100, 100]) {
                    stroke(c, [-186, y, 186, y], ink, 1.8);
                    for (const x of [-186, 0, 186]) diamond(c, x, y, 6, ink);
                }
                type(c, label, 0, -166, 33, 377, font, '#7d3821');
                for (const x of [-42, 0, 42]) diamond(c, x, 171, x ? 6 : 11, ink);
            }
        });
    }
    const front = printCard(true), back = printCard(false);
    const dust = Array.from({length: 156}, () => [random(), random(), random(), random()]);
    function card(c, x, y, a, size, flip, name) {
        c.save();
        c.translate(x, y);
        c.rotate(a);
        const k = size / 840;
        c.scale(Math.max(.013, Math.abs(Math.cos(flip * Math.PI))) * k, k);
        c.shadowColor = '#140111ad';
        c.shadowBlur = .034 * size;
        c.shadowOffsetY = size * .025;
        c.drawImage(flip < .5 ? back : front, -300, -420);
        c.shadowColor = 'transparent';
        if (flip >= .5) {
            c.font = '124px ' + font;
            const fontSize = Math.min(140, 124 * 448 / Math.max(1, c.measureText(name).width));
            c.font = 'bold ' + fontSize + 'px ' + font;
            c.fillStyle = '#6b1424';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(name, 0, 2, 452);
        }
        c.restore();
    }
    return (c, t, p, results) => {
        c.drawImage(room, 0, 0);
        c.translate(w / 2, h / 2);
        const stack = smooth(0, .32, p), spread = smooth(.28, .62, p);
        const fan = Math.min(s, w * .56);
        for (const [x, y, z, v] of dust) {
            const dy = ((y + t * (.016 + z * .023)) % 1 - .5) * h;
            diamond(c, (x - .5) * w, -dy, (.0005 + v * .0021) * s, '#ffdf91ac');
        }
        if (spread < 1) {
            c.globalAlpha = 1 - spread;
            for (let i = -4; i <= 4; i++) {
                const a = i * .164 + .053 * Math.sin(t * 1.4 + i * .25);
                const x = Math.sin(a) * .98, y = .078 + (1 - Math.cos(a)) * .79 - .155 - Math.sin(t * 2.2 + i * .68) * .024;
                card(c, x * fan * (1 - stack), y * fan * (1 - stack), a * (1 - stack), fan * .472, 0);
            }
            c.globalAlpha = 1;
        }
        if (p < .28) return;
        glow(c, 0, 0, s * .56, '#f8a73955');
        const compactNames = results.length > 6;
        const cardAreaHeight = h * (compactNames ? .72 : results.length >= 4 ? .69 : results.length === 3 ? .49 : .64);
        const columns = !compactNames && results.length >= 4
            ? results.length === 4 ? 2 : Math.max(2, Math.min(3, Math.round(w / h * 1.65)))
            : results.length === 3 && w / h > 1.15 ? 3 : 0;
        grid(results.length, w * .89, cardAreaHeight, compactNames ? 1.4 : .72, (i, x, y, cw, ch) => {
            if (compactNames) {
                const progress = smooth(.27 + i % 4 * .024, .66 + i % 4 * .024, p);
                const cardWidth = cw * .91, cardHeight = ch * .68;
                c.save();
                c.translate(x, y + (1 - progress) * ch * .48);
                c.scale(.94 + .06 * progress, .94 + .06 * progress);
                c.globalAlpha = progress;
                c.shadowColor = '#100711a0';
                c.shadowBlur = .018 * s;
                c.shadowOffsetY = .006 * s;
                c.beginPath();
                c.roundRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, cardHeight * .14);
                const face = c.createLinearGradient(-cardWidth / 2, -cardHeight / 2, cardWidth / 2, cardHeight / 2);
                face.addColorStop(0, '#fff2cf');
                face.addColorStop(.48, '#f6dda8');
                face.addColorStop(1, '#ffefca');
                c.fillStyle = face;
                c.fill();
                c.shadowColor = 'transparent';
                c.strokeStyle = foil(c, cardWidth * .46, cardHeight * .48);
                c.lineWidth = Math.max(1, s * .0015);
                c.stroke();
                stroke(c, [-cardWidth * .34, cardHeight * .32, cardWidth * .34, cardHeight * .32], '#ae743991', Math.max(1, s * .001));
                type(c, label || '已选', 0, -cardHeight * .28, Math.max(10, Math.min(ch * .09, s * .021)), cardWidth * .76, font, '#a57738');
                type(c, results[i], 0, 0, Math.min(ch * .35, s * .065, cardWidth * .79 / Math.max(1, Array.from(results[i]).length)), cardWidth * .81, font, '#681729');
                c.restore();
                return;
            }
            const flip = smooth(.42 + i % 4 * .04, .78 + i % 4 * .04, p);
            const size = mix(fan * .472, Math.min(cw * 1.24, ch * .91), spread);
            card(c, x * spread, y * spread, .084 * Math.sin(spread * Math.PI), size * (1 + .15 * Math.sin(flip * Math.PI)), flip, results[i]);
        }, columns);
        if (p < .61) return;
        const fall = (p - .61) / .39;
        for (const [x, y, z, v] of dust) {
            c.save();
            c.translate((x - .5) * w + s * .05 * Math.sin(v * 32 + 7 * fall), h * (-.58 - y * .76 + fall * (1.55 + z)));
            c.rotate(x * 56 + fall * 8);
            c.fillStyle = z > .6 ? '#fff6be' : '#efb74c';
            c.fillRect(0, 0, s * .009 * Math.cos(v * 67 + fall * 12), .018 * s);
            c.restore();
        }
    };
});
