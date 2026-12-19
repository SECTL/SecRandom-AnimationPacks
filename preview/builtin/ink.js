SecRandomThemes.register('ink', (w, h, pool, label) => {
    'use strict';
    const { tau, smooth, noise, layer, stroke, type, grid } = SecRandomThemes;
    const random = noise(326), s = Math.min(h, w);
    const brush = '"STXingkai", "STKaiti", "KaiTi", "Kaiti SC", serif';
    const paper = layer(w, h, c => {
        c.fillStyle = '#f7f1e1';
        c.fillRect(0, 0, w, h);
        const data = c.getImageData(0, 0, w, h);
        for (let i = 0; i < data.data.length; i += 4) {
            const tint = random() * 14 - 6;
            for (let j = 0; j < 3; j++) data.data[i + j] += tint;
        }
        c.putImageData(data, 0, 0);
        for (let i = 0; i < 3600; i++) {
            const x = random() * w, y = random() * h;
            stroke(c, [x, y, x + random() * 8, y + random() * 3 - 1], '#96702c13', .65);
        }
    });
    const sun = layer(Math.ceil(s * .2), Math.ceil(s * .2), c => {
        const center = s * .1, radius = s * .07;
        const light = c.createRadialGradient(center - radius * .24, center - radius * .3, radius * .08, center, center, radius);
        light.addColorStop(0, '#e56848');
        light.addColorStop(1, '#c3442f');
        c.fillStyle = light;
        c.beginPath();
        c.arc(center, center, radius, 0, tau);
        c.fill();
    });
    function ridge(index) {
        return layer(w * 1.18, h, (c, width) => {
            const phase = index * 35.14;
            const top = x => {
                const u = x / width;
                const crags = Math.sin(17 * u + phase) * .104 + Math.sin(39 * u - phase) * .05
                    + Math.sin(91 * u + phase) * .024 + Math.cos(204 * u) * .012 + Math.sin(u * 427 + phase) * .007;
                return h * (.58 + index * .101 + crags - .373 * Math.pow(Math.abs(u - .5) * 2, 1.5)) + random() * 3;
            };
            const dark = ['#77928874', '#51757495', '#2b5a5db3', '#173c42ee'][index];
            const wash = c.createLinearGradient(0, h * (.24 + index * .1), 0, h * (.68 + index * .112));
            wash.addColorStop(0, dark);
            wash.addColorStop(1, '#b5c8bc00');
            c.fillStyle = wash;
            c.beginPath();
            c.moveTo(0, h);
            for (let x = 0; x < width; x++) c.lineTo(x, top(x));
            c.lineTo(width, h);
            c.fill();
            for (let i = 0; i < width * 1.65; i++) {
                const x = random() * width, y = top(x), len = random() ** 2 * s * .18;
                c.globalAlpha = random() * .22;
                stroke(c, [x, y, x + len * .18, y + len * .3, x + len * .4, y + len], dark, .4 + random() * 2);
            }
            if (index < 2) return;
            for (let i = 0; i < 169; i++) {
                const x = random() * width, y = top(x), size = s * (.008 + random() ** 3 * .062);
                if (y > h * (.62 + index * .06)) continue;
                c.globalAlpha = random() * .46 + .4;
                stroke(c, [x, y, x, y - size], dark, .85);
                for (let j = 0; j < 18; j++) {
                    const d = j / 18 * size;
                    stroke(c, [x, y - size + d, x + d * (j % 2 ? -1 : 1) * random() * .46, y - size + d * 1.08], dark, size * .061);
                }
            }
        });
    }
    const mountains = [0, 1, 2, 3].map(ridge);
    const reeds = layer(w, h, c => {
        for (const side of [1, -1]) {
            c.save();
            c.translate(side === 1 ? 0 : w, h);
            c.scale(side * s, -s);
            const width = Math.min(.44, w / s * .34);
            for (let i = 0; i < 2200; i++) {
                const x = random() * width;
                const y = (.06 + .076 * Math.sin(19 * x + side) ** 2) * (1 - x / width) + .015;
                stroke(c, [x, 0, x, y * random() + .018], '#173c40aa', .0018);
            }
            c.restore();
        }
        for (let i = 0; i < 450; i++) {
            const x = random() * w, y = h * (.79 + random() * .21);
            stroke(c, [x, y, x + random() * .13 * s, y], '#3d636525', random() * 1.6);
        }
    });
    const petals = Array.from({length: 27}, () => [random(), random(), random()]);
    function seal(c, x, y, size) {
        c.save();
        c.translate(x, y);
        c.rotate(-.055);
        c.fillStyle = '#bc3925';
        c.beginPath();
        c.roundRect(-size * .55, -size, size * 1.1, size * 2, .09 * size);
        c.fill();
        c.strokeStyle = '#f8efd9';
        c.lineWidth = size * .028;
        c.strokeRect(-size * .46, -size * .91, size * .92, size * 1.82);
        Array.from(label).slice(0, 2).forEach((char, i) => type(c, char, 0, (i - .48) * .78 * size, .78 * size, size * .88, brush, '#fff5d8'));
        c.restore();
    }
    return (c, t, p, results) => {
        c.drawImage(paper, 0, 0);
        const opening = smooth(0, .54, p);
        if (results.length <= 1) c.drawImage(sun, .746 * w - sun.width / 2, h * .257 - sun.height / 2);
        mountains.forEach((img, i) => {
            const offset = ((i % 2 ? 1 : -1) * (.016 * Math.sin(t * .21 + i) + opening * .056) - .09) * w;
            c.drawImage(img, offset, (opening - 1) * .026 * h * i);
        });
        c.drawImage(reeds, 0, 0);
        for (let i = 0; i < 7; i++) {
            const x = (.13 + (t * .024 + .13) % 1.38 - i * .032) * w;
            const y = h * (.252 + Math.sin(4 * i) * .029 - i * .014);
            const a = s * (.018 - i * .0015), b = a * (.48 + Math.cos(t * 3.6 + i) * .42);
            c.beginPath();
            c.moveTo(x - a, y - b);
            c.quadraticCurveTo(x - a * .22, y - b, x, y);
            c.quadraticCurveTo(x + a * .31, y - b * 1.2, x + a, y - b * .64);
            c.strokeStyle = '#2c3c37';
            c.lineWidth = a * .13;
            c.stroke();
        }
        for (const [u, v, a] of petals) {
            c.save();
            c.translate(((u + .018 * t + opening * .11) % 1) * w, ((v + .029 * t + Math.sin(t + a * 10) * .014) % 1) * h);
            c.rotate(t * .83 + a * 50);
            c.beginPath();
            c.ellipse(0, 0, s * .009 * (a + .29), s * .0036, 0, 0, tau);
            c.fillStyle = '#d77d5c8a';
            c.fill();
            c.restore();
        }
        c.translate(w / 2, h * .46);
        if (p < .38) {
            c.globalAlpha = 1 - smooth(.05, .38, p);
            for (let i = 0; i < 5 && pool.length; i++) {
                const cycle = t / 2.4 + .17;
                const turn = Math.floor(cycle);
                const idx = (i + turn * 5) % pool.length;
                const phase = cycle - turn;
                const fade = smooth(0, .14, phase) * (1 - smooth(.82, 1, phase));
                c.save();
                c.globalAlpha *= (.95 - Math.abs(i - 2) * .28) * fade;
                const chars = Array.from(pool[idx]);
                chars.forEach((ch, j) => type(c, ch, (i - 2) * .122 * s, (j - (chars.length - 1) / 2) * s * .072 + .03 * s * Math.cos(i * 7 + t), .066 * s, .087 * s, brush, '#183731'));
                c.restore();
            }
            c.globalAlpha = 1;
        }
        if (p < .31) return;
        const stamp = smooth(.83, .95, p);
        grid(results.length, w * .82, h * .49, 3, (i, x, y, cw, ch) => {
            const text = results[i];
            const size = Math.min(s * .196, ch * .6, cw * .83 / Math.max(1, Array.from(text).length));
            c.save();
            c.translate(x, y);
            c.font = size + 'px ' + brush;
            const span = Math.min(cw * .86, c.measureText(text).width);
            const q = smooth(.31 + i % 3 * .04, .79 + i % 3 * .04, p);
            c.save();
            c.beginPath();
            const right = -span * .5 - .1 * size + (span + .25 * size) * q;
            c.moveTo(-cw * .5, -size);
            for (let j = -32; j <= 32; j++) c.lineTo(right + Math.sin(75 * j) * .052 * size, j / 32 * size);
            c.lineTo(-cw * .5, size);
            c.clip();
            c.shadowColor = '#f7f1e1de';
            c.shadowBlur = size * .2;
            type(c, text, 0, 0, size, cw * .86, brush, '#102e30');
            c.shadowColor = 'transparent';
            c.shadowBlur = 0;
            c.restore();
            if (stamp) {
                c.globalAlpha = stamp;
                seal(c, span / 2 + .18 * size, size * .098, size * .222 * (1.56 - stamp * .56));
            }
            c.restore();
        });
    };
});
