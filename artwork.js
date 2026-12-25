/* ==========================================================================
   ROYAL MUGHAL ARTWORK BUILDER (1080 x 1920 Vector Scene Composition)
   ========================================================================== */
(function () {
  'use strict';

  const DEFAULT_PALETTE = {
    outer: '#eab097',
    mid: '#f5ccb8',
    inner: '#fff0e6',
    center: '#c98e2b',
    leaf: '#558262',
    leafDark: '#385e43'
  };

  /** Single layered luxury rose / peony */
  function rose(cx, cy, r, p) {
    return `
      <g transform="translate(${cx}, ${cy}) scale(${r / 28})">
        <circle cx="0" cy="0" r="28" fill="${p.outer}"/>
        <path d="M-24,-7 C-27,-25 -4,-33 11,-21 C25,-25 33,-2 19,14 C23,28 -4,35 -17,21 C-31,21 -33,2 -24,-7 Z" fill="${p.mid}"/>
        <path d="M-16,-4 C-17,-17 -2,-22 8,-14 C18,-16 22,0 13,10 C15,20 -2,23 -11,14 C-20,14 -21,1 -16,-4 Z" fill="${p.inner}"/>
        <path d="M-8,-2 C-9,-10 2,-13 7,-6 C12,-6 13,5 6,9 C2,12 -7,10 -8,-2 Z" fill="${p.outer}" opacity="0.62"/>
        <circle cx="0" cy="0" r="4.8" fill="${p.center}"/>
        <circle cx="-1.5" cy="-1.5" r="1.6" fill="#fff3c9" opacity="0.8"/>
      </g>
    `;
  }

  /** Natural tapering leaf sprig */
  function leafSprig(cx, cy, angle, scale, color) {
    return `
      <g transform="translate(${cx}, ${cy}) rotate(${angle}) scale(${scale})">
        <path d="M0,0 C12,-14 34,-16 46,-2 C34,12 12,14 0,0 Z" fill="${color}"/>
        <path d="M4,0 L40,-1" stroke="rgba(255,248,230,0.35)" stroke-width="1.2"/>
      </g>
    `;
  }

  /** Lush asymmetric floral bouquet cluster */
  function flowerCluster(cx, cy, scale, palette) {
    const p = palette || DEFAULT_PALETTE;
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        ${leafSprig(-12, -6, -145, 1.05, p.leafDark)}
        ${leafSprig(14, -10, -35, 1.0, p.leaf)}
        ${leafSprig(-18, 16, 150, 0.95, p.leaf)}
        ${leafSprig(18, 18, 28, 1.05, p.leafDark)}
        ${leafSprig(0, -18, -90, 0.85, p.leaf)}

        ${rose(-22, -12, 18, p)}
        ${rose(24, -8, 17, p)}
        ${rose(-12, 22, 15, p)}
        ${rose(20, 20, 14, p)}
        ${rose(0, 0, 27, p)}

        <!-- Delicate white mogra / jasmine buds -->
        <circle cx="-36" cy="8" r="5.5" fill="#fffaf2"/>
        <circle cx="36" cy="-22" r="5" fill="#fffaf2"/>
        <circle cx="4" cy="-34" r="4.8" fill="#fffaf2"/>
      </g>
    `;
  }

  /** Delicate climbing floral vine along left or right arch border */
  function climbingVine(x, startY, endY, flip, palette) {
    const p = palette || DEFAULT_PALETTE;
    const dir = flip ? -1 : 1;
    const nodes = [];
    const span = endY - startY;
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = startY + t * span;
      const wave = Math.sin(t * Math.PI * 3) * 14 * dir;
      nodes.push({ x: x + wave, y, i });
    }
    const pathD = nodes
      .map((n, idx) => (idx === 0 ? `M ${n.x},${n.y}` : `L ${n.x},${n.y}`))
      .join(' ');

    return `
      <g>
        <path d="${pathD}" fill="none" stroke="${p.leafDark}" stroke-width="2.6" opacity="0.65"/>
        ${nodes
          .map((n) => {
            const ang1 = flip ? 150 : 30;
            const ang2 = flip ? -145 : -35;
            return `
              ${leafSprig(n.x, n.y, ang1, 0.72, p.leaf)}
              ${leafSprig(n.x, n.y - 12, ang2, 0.65, p.leafDark)}
              ${n.i % 2 === 0 ? rose(n.x + 8 * dir, n.y - 4, 15, p) : `<circle cx="${n.x + 10 * dir}" cy="${n.y}" r="5.5" fill="#fff9ef" stroke="${p.outer}" stroke-width="1.2"/>`}
            `;
          })
          .join('')}
      </g>
    `;
  }

  /** Hanging mogra (jasmine) & rose bud tassels along arch curves */
  function jasmineDrop(x, y, len) {
    const dots = [];
    for (let dy = 10; dy <= len; dy += 16) {
      dots.push(`<circle cx="0" cy="${dy}" r="4.2" fill="#fffaf0" stroke="#ebd1b9" stroke-width="0.8"/>`);
    }
    return `
      <g transform="translate(${x}, ${y})">
        <g class="garland-sway">
          <line x1="0" y1="0" x2="0" y2="${len}" stroke="#d8b574" stroke-width="1.3"/>
          ${dots.join('')}
          <circle cx="0" cy="${len + 6}" r="6" fill="#eab097"/>
        </g>
      </g>
    `;
  }

  /** Helper to generate a lush marigold (genda phool) blossom */
  function marigold(cx, cy, r, tone) {
    const c1 = tone === 'orange' ? '#e85d04' : '#f48c06';
    const c2 = tone === 'orange' ? '#f48c06' : '#ffba08';
    const c3 = tone === 'orange' ? '#faa307' : '#ffd166';
    return `
      <g transform="translate(${cx}, ${cy})">
        <circle r="${r}" fill="${c1}"/>
        <circle r="${r * 0.86}" fill="${c2}" stroke="${c1}" stroke-width="2" stroke-dasharray="5 3"/>
        <circle r="${r * 0.66}" fill="${c3}" stroke="${c2}" stroke-width="2" stroke-dasharray="4 3"/>
        <circle r="${r * 0.42}" fill="${c1}" opacity="0.85"/>
        <circle r="${r * 0.22}" fill="#fff3b0"/>
      </g>
    `;
  }

  /** Hanging marigold garland string */
  function marigoldGarland(x, length, delay) {
    const beads = [];
    const step = 34;
    for (let y = 26; y <= length; y += step) {
      const tone = ((y / step) | 0) % 2 === 0 ? 'yellow' : 'orange';
      beads.push(marigold(0, y, 14.5, tone));
      if (y + 17 < length) {
        beads.push(`<circle cx="0" cy="${y + 17}" r="4.5" fill="#fff8e6"/>`);
      }
    }
    return `
      <g transform="translate(${x}, 0)">
        <g class="garland-sway" style="animation-delay:${delay}s;">
          <line x1="0" y1="0" x2="0" y2="${length + 22}" stroke="#d49b2a" stroke-width="2.2"/>
          ${beads.join('')}
          <path d="M-9,${length + 20} L9,${length + 20} L13,${length + 34} L-13,${length + 34} Z" fill="#d49b2a"/>
          <circle cx="0" cy="${length + 38}" r="5" fill="#e85d04"/>
        </g>
      </g>
    `;
  }

  /** Curved draped marigold toran swag */
  function marigoldToran(x1, y1, x2, y2, sag) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + sag;
    const flowers = [];
    const count = 9;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const omt = 1 - t;
      const px = omt * omt * x1 + 2 * omt * t * mx + t * t * x2;
      const py = omt * omt * y1 + 2 * omt * t * my + t * t * y2;
      flowers.push(marigold(px, py, i % 2 === 0 ? 15 : 13, i % 2 === 0 ? 'orange' : 'yellow'));
    }
    return `
      <g class="floral-sway-slow">
        <path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" fill="none" stroke="#1e563e" stroke-width="4"/>
        ${flowers.join('')}
      </g>
    `;
  }

  /** Ornate hanging Mughal brass lantern */
  function brassLantern(x, chainLen, scale, delay, idSuffix) {
    return `
      <g transform="translate(${x}, 0)">
        <g class="lantern-swing" style="animation-delay:${delay}s;">
          <line x1="0" y1="0" x2="0" y2="${chainLen}" stroke="#b88625" stroke-width="3"/>
          <g transform="translate(0, ${chainLen}) scale(${scale})">
            <circle cx="0" cy="48" r="56" fill="url(#lanternGlow-${idSuffix})" class="lantern-glow"/>
            <circle cx="0" cy="0" r="6" fill="none" stroke="#d4a443" stroke-width="3"/>
            <path d="M-18,18 Q0,0 18,18 Z" fill="#b88122" stroke="#f7df9c" stroke-width="1.5"/>
            <path d="M-22,22 L22,22 L28,48 L18,76 L-18,76 L-28,48 Z" fill="#fff4c8" stroke="#b88122" stroke-width="3"/>
            <line x1="0" y1="22" x2="0" y2="76" stroke="#b88122" stroke-width="2"/>
            <line x1="-25" y1="48" x2="25" y2="48" stroke="#b88122" stroke-width="1.8"/>
            <path d="M-12,22 L-16,48 L-10,76 M12,22 L16,48 L10,76" fill="none" stroke="#c8922d" stroke-width="1.6"/>
            <ellipse cx="0" cy="52" rx="7" ry="12" fill="#ff9f1c" class="lantern-glow"/>
            <ellipse cx="0" cy="54" rx="3.5" ry="7" fill="#fffbe6"/>
            <path d="M-14,76 L14,76 L0,94 Z" fill="#9c6a16"/>
            <circle cx="0" cy="98" r="4" fill="#d4a443"/>
            <circle cx="-18" cy="82" r="2.5" fill="#f3d98b"/>
            <circle cx="18" cy="82" r="2.5" fill="#f3d98b"/>
          </g>
        </g>
      </g>
    `;
  }

  /** Intricate Cusped Mughal Arch Frame (1080 x 1920) */
  function mughalArchPath() {
    return `
      M 96,1920
      L 96,520
      C 96,435 128,390 165,368
      C 158,318 196,268 248,262
      C 256,210 308,172 360,180
      C 382,130 442,108 486,128
      C 510,88 532,74 540,66
      C 548,74 570,88 594,128
      C 638,108 698,130 720,180
      C 772,172 824,210 832,262
      C 884,268 922,318 915,368
      C 952,390 984,435 984,520
      L 984,1920
      L 1080,1920 L 1080,0 L 0,0 L 0,1920 Z
    `;
  }

  function mughalArchInnerStroke() {
    return `
      M 104,1920
      L 104,520
      C 104,440 135,396 172,374
      C 166,324 202,276 254,270
      C 262,218 312,182 364,190
      C 386,140 444,119 488,138
      C 512,99 533,85 540,78
      C 547,85 568,99 592,138
      C 636,119 694,140 716,190
      C 768,182 818,218 826,270
      C 878,276 914,324 908,374
      C 945,396 976,440 976,520
      L 976,1920
    `;
  }

  /** Carved Mughal Spandrel Arabesque Medallion */
  function spandrelMedallion(cx, cy) {
    return `
      <g transform="translate(${cx}, ${cy})" opacity="0.45" stroke="#b98324" fill="none">
        <circle r="54" stroke-width="1.8"/>
        <circle r="40" stroke-width="1.2" stroke-dasharray="6 4"/>
        ${Array.from({ length: 8 })
          .map((_, i) => `<path d="M0,-12 Q14,-28 0,-40 Q-14,-28 0,-12 Z" transform="rotate(${i * 45})" fill="rgba(212,164,67,0.16)" stroke-width="1.2"/>`)
          .join('')}
        <circle r="8" fill="rgba(212,164,67,0.45)"/>
      </g>
    `;
  }

  /** Dreamy Distant Mughal Palace Skyline */
  function mughalPalaceSkyline(idPrefix) {
    return `
      <g opacity="0.72">
        <!-- Left & Right Slender Minarets -->
        <rect x="198" y="925" width="24" height="260" fill="url(#palaceHaze-${idPrefix})"/>
        <path d="M192,925 L228,925 L210,888 Z" fill="#f7decb"/>
        <rect x="858" y="925" width="24" height="260" fill="url(#palaceHaze-${idPrefix})"/>
        <path d="M852,925 L888,925 L870,888 Z" fill="#f7decb"/>

        <!-- Main Palace Facade & Recessed Arches -->
        <rect x="275" y="1028" width="530" height="165" fill="url(#palaceHaze-${idPrefix})" stroke="#e5bfa4" stroke-width="1.5"/>
        <!-- Central Bulbous Onion Dome -->
        <path d="M438,1028 C422,965 480,912 540,892 C600,912 658,965 642,1028 Z" fill="#fae5d5" stroke="#dfb89b" stroke-width="1.5"/>
        <line x1="540" y1="862" x2="540" y2="894" stroke="#c99a3b" stroke-width="3.5"/>
        <circle cx="540" cy="874" r="5" fill="#d4a443"/>
        <!-- Flanking Chhatri Domes -->
        <path d="M325,1028 C318,986 352,960 380,950 C408,960 442,986 435,1028 Z" fill="#f8dfd0"/>
        <path d="M645,1028 C638,986 672,960 700,950 C728,960 762,986 755,1028 Z" fill="#f8dfd0"/>
        <line x1="380" y1="934" x2="380" y2="951" stroke="#c99a3b" stroke-width="2.5"/>
        <line x1="700" y1="934" x2="700" y2="951" stroke="#c99a3b" stroke-width="2.5"/>

        <!-- Arched Colonnade Windows -->
        ${[315, 395, 505, 645, 725]
          .map((ax) => `<path d="M${ax},1170 L${ax},1090 Q${ax + 20},1062 ${ax + 40},1090 L${ax + 40},1170 Z" fill="rgba(218, 168, 140, 0.35)"/>`)
          .join('')}
      </g>
    `;
  }

  /** Detailed Tiered Mughal Marble Fountain */
  function marbleFountain(x, y, scale, idPrefix) {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <ellipse cx="0" cy="112" rx="168" ry="38" fill="#dfd0be" stroke="#b98a3b" stroke-width="3"/>
        <ellipse cx="0" cy="108" rx="154" ry="30" fill="url(#poolGrad-${idPrefix})"/>
        <ellipse cx="0" cy="108" rx="92" ry="16" fill="none" stroke="#fff8e8" stroke-width="2" class="water-ripple"/>
        <ellipse cx="0" cy="108" rx="118" ry="20" fill="none" stroke="#fff8e8" stroke-width="1.5" class="water-ripple water-ripple-delay"/>

        <path d="M-24,108 L-18,60 L18,60 L24,108 Z" fill="#f7ece0" stroke="#c89b4b" stroke-width="2"/>
        <path d="M-92,48 Q0,84 92,48 L76,66 Q0,92 -76,66 Z" fill="#fdf6ec" stroke="#c89b4b" stroke-width="2.2"/>
        <rect x="-10" y="6" width="20" height="44" rx="4" fill="#f7ece0" stroke="#c89b4b" stroke-width="2"/>
        <path d="M-54,4 Q0,28 54,4 L44,18 Q0,36 -44,18 Z" fill="#fffaf2" stroke="#c89b4b" stroke-width="2"/>
        <path d="M-8,4 L0,-20 L8,4 Z" fill="#e6c67c"/>

        <path d="M0,-22 Q-26,-70 -50,2" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.88" class="water-jet"/>
        <path d="M0,-22 Q26,-70 50,2" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.88" class="water-jet"/>
        <path d="M0,-22 Q-14,-82 -26,-6" fill="none" stroke="#e2f4f8" stroke-width="2" opacity="0.78" class="water-jet"/>
        <path d="M0,-22 Q14,-82 26,-6" fill="none" stroke="#e2f4f8" stroke-width="2" opacity="0.78" class="water-jet"/>
        <path d="M-48,14 Q-78,34 -88,104" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.75" class="water-jet"/>
        <path d="M48,14 Q78,34 88,104" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.75" class="water-jet"/>
        <path d="M-76,60 Q-112,72 -124,106" fill="none" stroke="#e9f8fc" stroke-width="2.2" opacity="0.7" class="water-jet"/>
        <path d="M76,60 Q112,72 124,106" fill="none" stroke="#e9f8fc" stroke-width="2.2" opacity="0.7" class="water-jet"/>
        <circle cx="0" cy="-42" r="18" fill="#ffffff" opacity="0.22" class="lantern-glow"/>
      </g>
    `;
  }

  /** Ornate Royal Peacock Illustration with Full Iridescent Plume */
  function royalPeacock(x, y, scale, flip) {
    const dir = flip ? -1 : 1;
    const feathers = [
      { angle: -42, len: 145 },
      { angle: -31, len: 172 },
      { angle: -20, len: 192 },
      { angle: -9, len: 204 },
      { angle: 2, len: 200 },
      { angle: 13, len: 186 },
      { angle: 24, len: 168 },
      { angle: 34, len: 142 }
    ]
      .map((f, idx) => {
        const rad = (f.angle * Math.PI) / 180;
        const ex = Math.cos(rad) * f.len;
        const ey = Math.sin(rad) * f.len * 0.72;
        const gold = idx % 2 === 0 ? '#e6c67c' : '#6cc5b0';
        return `
          <g>
            <path d="M0,0 Q${ex * 0.5},${ey * 0.4 - 18} ${ex},${ey}" fill="none" stroke="#1e6b5c" stroke-width="6" stroke-linecap="round"/>
            <path d="M0,0 Q${ex * 0.5},${ey * 0.4 - 18} ${ex},${ey}" fill="none" stroke="${gold}" stroke-width="1.6" stroke-dasharray="4 4"/>
            <ellipse cx="${ex}" cy="${ey}" rx="13" ry="9" transform="rotate(${f.angle * 0.65} ${ex} ${ey})" fill="#196656"/>
            <ellipse cx="${ex}" cy="${ey}" rx="8.2" ry="5.6" transform="rotate(${f.angle * 0.65} ${ex} ${ey})" fill="#d4a443"/>
            <circle cx="${ex}" cy="${ey}" r="3.6" fill="#0e304a"/>
          </g>
        `;
      })
      .join('');

    return `
      <g transform="translate(${x}, ${y}) scale(${scale * dir}, ${scale})">
        <ellipse cx="18" cy="96" rx="78" ry="12" fill="rgba(54, 32, 22, 0.22)"/>
        <g transform="translate(8, 34)" class="peacock-tail">${feathers}</g>

        <path d="M-12,56 L-16,92 M-16,92 L-28,94 M-16,92 L-8,96" stroke="#b98324" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M6,56 L8,92 M8,92 L-4,95 M8,92 L16,95" stroke="#b98324" stroke-width="3.4" stroke-linecap="round"/>

        <path d="M-28,28 C-28,0 16,-4 32,26 C42,46 18,64 -8,60 C-26,56 -30,42 -28,28 Z" fill="#144d66"/>
        <path d="M-6,22 C12,16 32,26 30,44 C20,54 2,52 -8,38 Z" fill="#237568" stroke="#e6c67c" stroke-width="1.5"/>

        <g class="peacock-head">
          <path d="M-18,22 C-34,-2 -44,-34 -34,-54 C-28,-66 -12,-64 -10,-50 C-8,-34 -12,-6 0,20 Z" fill="#185c77"/>
          <line x1="-24" y1="-62" x2="-20" y2="-80" stroke="#185c77" stroke-width="1.8"/>
          <line x1="-20" y1="-61" x2="-10" y2="-78" stroke="#185c77" stroke-width="1.8"/>
          <line x1="-28" y1="-60" x2="-30" y2="-78" stroke="#185c77" stroke-width="1.8"/>
          <circle cx="-20" cy="-82" r="2.8" fill="#e6c67c"/>
          <circle cx="-10" cy="-80" r="2.8" fill="#e6c67c"/>
          <circle cx="-30" cy="-80" r="2.8" fill="#e6c67c"/>
          <circle cx="-28" cy="-52" r="3" fill="#fffaf2"/>
          <circle cx="-29" cy="-52" r="1.6" fill="#1a120e"/>
          <path d="M-36,-50 L-50,-46 L-36,-43 Z" fill="#d4a443"/>
        </g>
      </g>
    `;
  }

  /** Animated Bride & Groom Walking Together in Royal Attire */
  function royalCouple(x, y, scale) {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <g class="couple-promenade">
          <ellipse cx="4" cy="242" rx="116" ry="16" fill="rgba(56, 32, 22, 0.25)"/>

          <g class="walk-stride-bob">
            <!-- GROOM (ALI HAIDER) -->
            <g transform="translate(-44, 0)">
              <g class="groom-leg-back">
                <path d="M-12,148 L-18,228 L-2,232 L4,148 Z" fill="#f7efe3" stroke="#d4b378" stroke-width="1.2"/>
                <path d="M-20,226 Q-12,236 6,232 Q8,222 -6,222 Z" fill="#8b5a1e"/>
              </g>
              <g class="groom-leg-front">
                <path d="M4,148 L10,232 L26,230 L20,148 Z" fill="#fdf7ee" stroke="#d4b378" stroke-width="1.2"/>
                <path d="M8,230 Q18,238 34,232 Q34,222 18,224 Z" fill="#9c6a24"/>
              </g>
              <path d="M-26,46 L26,46 L36,168 Q0,178 -36,168 Z" fill="url(#ivorySilk)" stroke="#c99a3b" stroke-width="2"/>
              <line x1="2" y1="48" x2="2" y2="168" stroke="#c99a3b" stroke-width="2.4"/>
              <circle cx="2" cy="64" r="2.6" fill="#c99a3b"/>
              <circle cx="2" cy="80" r="2.6" fill="#c99a3b"/>
              <circle cx="2" cy="96" r="2.6" fill="#c99a3b"/>
              <circle cx="2" cy="112" r="2.6" fill="#c99a3b"/>
              <path d="M-24,48 Q-12,92 14,148 L28,142 Q4,88 -10,46 Z" fill="#d99374" stroke="#e6c67c" stroke-width="1.5"/>
              <path d="M22,56 Q44,86 52,114" fill="none" stroke="#fdf7ee" stroke-width="14" stroke-linecap="round"/>
              <path d="M22,56 Q44,86 52,114" fill="none" stroke="#c99a3b" stroke-width="1.4"/>
              <circle cx="53" cy="116" r="6" fill="#d9a585"/>
              <path d="M-24,56 Q-36,92 -28,122" fill="none" stroke="#f8efe2" stroke-width="13" stroke-linecap="round"/>
              <circle cx="-27" cy="124" r="5.5" fill="#d9a585"/>
              <rect x="-8" y="30" width="16" height="18" rx="6" fill="#d9a585"/>
              <ellipse cx="2" cy="18" rx="16" ry="20" fill="#e0ae8f"/>
              <path d="M-12,18 C-12,32 0,39 10,33 C16,29 18,22 17,16 C12,26 -4,26 -12,18 Z" fill="#2c1b18"/>
              <circle cx="8" cy="15" r="1.8" fill="#2c1b18"/>
              <path d="M-18,12 C-22,-10 18,-14 20,8 C10,2 -6,4 -18,12 Z" fill="#f7dfd0" stroke="#c99a3b" stroke-width="2"/>
              <path d="M-14,4 Q4,-4 18,6" fill="none" stroke="#c99a3b" stroke-width="2.2"/>
              <path d="M2,-6 Q12,-24 20,-18 Q12,-8 4,-2 Z" fill="#e6c67c" stroke="#9c7221" stroke-width="1"/>
              <circle cx="2" cy="-3" r="4" fill="#c84b31" stroke="#f7df9c" stroke-width="1.5"/>
            </g>

            <!-- BRIDE (FATIMA ALI) -->
            <g transform="translate(46, 8)">
              <g class="bride-dupatta-veil">
                <path d="M6,-2 C46,14 78,94 84,218 Q48,228 24,210 C22,126 14,58 0,14 Z" fill="rgba(244, 194, 168, 0.56)" stroke="#e6c67c" stroke-width="1.8"/>
                <path d="M84,218 Q52,226 24,210" fill="none" stroke="#d4a443" stroke-width="3" stroke-dasharray="6 4"/>
              </g>
              <g class="bride-lehenga-sway">
                <path d="M-18,96 L18,96 L56,226 Q0,242 -56,226 Z" fill="url(#peachLehenga)" stroke="#c99a3b" stroke-width="2"/>
                <path d="M-8,98 L-28,226 M0,98 L0,231 M8,98 L28,226" stroke="#e6c67c" stroke-width="1.3" opacity="0.72"/>
                <path d="M-52,206 Q0,220 52,206 L56,226 Q0,242 -56,226 Z" fill="rgba(212, 164, 67, 0.45)" stroke="#c99a3b" stroke-width="2"/>
                <path d="M-48,214 Q0,228 48,214" fill="none" stroke="#fff3c9" stroke-width="2" stroke-dasharray="5 5"/>
              </g>
              <path d="M-20,46 L20,46 L18,98 L-18,98 Z" fill="#efc2a9" stroke="#c99a3b" stroke-width="1.8"/>
              <path d="M-12,48 Q0,74 12,48" fill="none" stroke="#d4a443" stroke-width="2.5"/>
              <path d="M-18,56 Q-32,88 -36,108" fill="none" stroke="#efc2a9" stroke-width="11" stroke-linecap="round"/>
              <circle cx="-37" cy="108" r="5.5" fill="#e5b599"/>
              <line x1="-32" y1="98" x2="-38" y2="104" stroke="#e6c67c" stroke-width="3.5"/>
              <path d="M18,56 Q30,90 24,116" fill="none" stroke="#efc2a9" stroke-width="10" stroke-linecap="round"/>
              <circle cx="24" cy="118" r="5" fill="#e5b599"/>
              <rect x="-6" y="32" width="12" height="16" rx="5" fill="#e5b599"/>
              <path d="M-10,46 Q0,56 10,46" fill="none" stroke="#e6c67c" stroke-width="3"/>
              <ellipse cx="-2" cy="18" rx="14.5" ry="18" fill="#eabca0"/>
              <path d="M-17,18 C-18,-6 18,-6 17,18 C10,2 -8,2 -17,18 Z" fill="#2c1b18"/>
              <path d="M-20,22 C-22,-10 22,-12 22,22 L28,60 Q14,48 6,28 C-2,4 -12,10 -20,22 Z" fill="rgba(246, 200, 178, 0.85)" stroke="#d4a443" stroke-width="2"/>
              <circle cx="-3" cy="3" r="3" fill="#e6c67c"/>
              <path d="M-14,8 Q-3,0 8,8" fill="none" stroke="#f6dc8d" stroke-width="1.8"/>
              <circle cx="-7" cy="15" r="1.6" fill="#2c1b18"/>
            </g>
          </g>
        </g>
      </g>
    `;
  }

  /** Build Scene 1: Opening Mughal Royal Garden & Arch */
  function buildOpeningScene() {
    return `
      <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="palaceHaze-open" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8e3d4" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#ecc0a4" stop-opacity="0.95"/>
          </linearGradient>
          <linearGradient id="archMarble-open" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffaf2"/>
            <stop offset="48%" stop-color="#f8e8d6"/>
            <stop offset="100%" stop-color="#edd1b9"/>
          </linearGradient>
          <linearGradient id="goldLeaf-open" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#a87924"/>
            <stop offset="45%" stop-color="#f3d98b"/>
            <stop offset="100%" stop-color="#9e6d1c"/>
          </linearGradient>
          <linearGradient id="poolGrad-open" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9bd0d6"/>
            <stop offset="100%" stop-color="#69a2ab"/>
          </linearGradient>
          <linearGradient id="gardenLawn-open" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6c9a71"/>
            <stop offset="55%" stop-color="#487550"/>
            <stop offset="100%" stop-color="#294830"/>
          </linearGradient>
          <linearGradient id="ivorySilk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffcf7"/>
            <stop offset="100%" stop-color="#f0e1cb"/>
          </linearGradient>
          <linearGradient id="peachLehenga" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f5cbb7"/>
            <stop offset="55%" stop-color="#eaab90"/>
            <stop offset="100%" stop-color="#d88668"/>
          </linearGradient>
        </defs>

        <!-- Distant Mughal Palace Skyline & Domes -->
        ${mughalPalaceSkyline('open')}

        <!-- Garden Cypress Trees (Background Left & Right) -->
        <g opacity="0.9">
          <path d="M155,1270 C128,1170 135,1010 165,920 C195,1010 202,1170 175,1270 Z" fill="#3a6343"/>
          <path d="M235,1275 C216,1195 222,1070 245,995 C268,1070 274,1195 255,1275 Z" fill="#4c7a54"/>
          <path d="M925,1270 C898,1170 905,1010 935,920 C965,1010 972,1170 945,1270 Z" fill="#3a6343"/>
          <path d="M845,1275 C826,1195 832,1070 855,995 C878,1070 884,1195 865,1275 Z" fill="#4c7a54"/>
        </g>

        <!-- Carved Marble Garden Balustrade Terrace -->
        <rect x="96" y="1175" width="888" height="32" fill="#f7ebdd" stroke="#d4a443" stroke-width="1.8"/>
        ${Array.from({ length: 18 })
          .map((_, i) => `<rect x="${114 + i * 48}" y="1181" width="18" height="20" rx="9" fill="#e5c7a7" opacity="0.55"/>`)
          .join('')}

        <!-- Lush Palace Garden Lawns & Marble Pathway -->
        <path d="M0,1210 Q540,1180 1080,1210 L1080,1920 L0,1920 Z" fill="url(#gardenLawn-open)"/>
        <!-- Central Marble Garden Walkway with Gold Trim -->
        <path d="M430,1205 L650,1205 L825,1920 L255,1920 Z" fill="#f7ebdd" opacity="0.92" stroke="#c99a3b" stroke-width="2.5"/>
        <path d="M450,1205 L302,1920 M630,1205 L778,1920" stroke="#e4c794" stroke-width="1.5" opacity="0.65"/>
        <path d="M540,1205 L540,1920" stroke="#e4c794" stroke-width="2" stroke-dasharray="14 10" opacity="0.55"/>

        <!-- Midground Garden Rose Shrubs Lining Walkway -->
        <g class="floral-sway-alt">
          ${flowerCluster(345, 1340, 0.72)}
          ${flowerCluster(220, 1470, 0.85)}
          ${flowerCluster(860, 1470, 0.8)}
        </g>

        <!-- Tiered Mughal Marble Fountain -->
        ${marbleFountain(710, 1340, 0.92, 'open')}

        <!-- Royal Peacock in the Garden -->
        ${royalPeacock(850, 1590, 1.05, false)}

        <!-- Animated Bride & Groom Walking Together -->
        ${royalCouple(430, 1410, 1.18)}

        <!-- Foreground Garden Floral Beds -->
        <g class="floral-sway-alt">
          <path d="M0,1735 Q180,1645 340,1765 Q220,1920 0,1920 Z" fill="#2c4e33"/>
          <path d="M1080,1735 Q900,1645 740,1765 Q860,1920 1080,1920 Z" fill="#2c4e33"/>
          ${flowerCluster(155, 1735, 1.15)}
          ${flowerCluster(275, 1788, 0.9)}
          ${flowerCluster(925, 1735, 1.15)}
          ${flowerCluster(805, 1788, 0.9)}
        </g>

        <!-- GRAND CUSPED MUGHAL ARCH FRAME -->
        <g class="arch-reveal">
          <path d="${mughalArchPath()}" fill="url(#archMarble-open)" fill-rule="evenodd"/>
          <path d="${mughalArchInnerStroke()}" fill="none" stroke="url(#goldLeaf-open)" stroke-width="7"/>
          <path d="${mughalArchInnerStroke()}" fill="none" stroke="#fff7df" stroke-width="2" transform="translate(0, 6)"/>

          <!-- Carved Mughal Spandrel Medallions -->
          ${spandrelMedallion(165, 135)}
          ${spandrelMedallion(915, 135)}

          <!-- Carved Pillar Capital & Base Accents -->
          <rect x="64" y="510" width="44" height="20" rx="4" fill="url(#goldLeaf-open)"/>
          <rect x="972" y="510" width="44" height="20" rx="4" fill="url(#goldLeaf-open)"/>
          <rect x="64" y="1670" width="44" height="26" rx="4" fill="url(#goldLeaf-open)"/>
          <rect x="972" y="1670" width="44" height="26" rx="4" fill="url(#goldLeaf-open)"/>

          <!-- Hanging Jasmine Bud Tassels Under the Arch -->
          ${jasmineDrop(180, 355, 58)}
          ${jasmineDrop(900, 355, 58)}

          <!-- Climbing Floral Vines Along Both Sides -->
          ${climbingVine(64, 540, 1620, false)}
          ${climbingVine(1016, 540, 1620, true)}

          <!-- Upper Arch Floral Garlands -->
          <g class="floral-sway-slow">
            ${flowerCluster(128, 228, 1.02)}
            ${flowerCluster(238, 130, 0.8)}
            ${flowerCluster(952, 228, 1.02)}
            ${flowerCluster(842, 130, 0.8)}
          </g>
        </g>
      </svg>
    `;
  }

  /** Build Opening Floral Monogram Crest (A & F) */
  function buildMonogram() {
    return `
      <svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" class="monogram-pulse">
        <defs>
          <linearGradient id="monoGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#8d5e13"/>
            <stop offset="45%" stop-color="#d4a644"/>
            <stop offset="100%" stop-color="#9e6d1c"/>
          </linearGradient>
        </defs>
        <circle cx="130" cy="130" r="96" fill="rgba(255, 250, 242, 0.82)" stroke="url(#monoGold)" stroke-width="3"/>
        <circle cx="130" cy="130" r="86" fill="none" stroke="#d4a443" stroke-width="1.4" stroke-dasharray="5 4"/>
        <path d="M114,32 L130,14 L146,32 L138,38 L122,38 Z" fill="url(#monoGold)"/>

        ${flowerCluster(44, 168, 0.62)}
        ${flowerCluster(216, 168, 0.62)}
        ${flowerCluster(130, 224, 0.56)}

        <!-- Balanced Symmetrical Initials A & F -->
        <text x="90" y="148" text-anchor="middle" font-family="'Great Vibes', 'Monotype Corsiva', Georgia, serif" font-style="italic" font-size="64" fill="url(#monoGold)">A</text>
        <text x="130" y="142" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-style="italic" font-size="30" fill="#9c6b1e">&amp;</text>
        <text x="170" y="148" text-anchor="middle" font-family="'Great Vibes', 'Monotype Corsiva', Georgia, serif" font-style="italic" font-size="64" fill="url(#monoGold)">F</text>
      </svg>
    `;
  }

  /** Build Scene 2: Mehndi Night Artwork */
  function buildMehndiScene() {
    const mehndiPalette = {
      outer: '#f16a1a',
      mid: '#f7b801',
      inner: '#ffe47a',
      center: '#21573e',
      leaf: '#246b4b',
      leafDark: '#164731'
    };

    return `
      <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lanternGlow-mehndi" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffd166" stop-opacity="0.88"/>
            <stop offset="55%" stop-color="#f77f00" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#f77f00" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="mehndiArchGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#194e38"/>
            <stop offset="50%" stop-color="#256a4d"/>
            <stop offset="100%" stop-color="#123a29"/>
          </linearGradient>
        </defs>

        <!-- Subtle Rotating Mehndi Mandala Watermark -->
        <g transform="translate(540, 960)" opacity="0.18">
          <g class="mandala-spin" stroke="#9e6d1c" fill="none" stroke-width="2.5">
            <circle r="440"/>
            <circle r="395" stroke-dasharray="14 10"/>
            <circle r="335"/>
            ${Array.from({ length: 16 })
              .map((_, i) => `<path d="M0,-335 Q42,-390 0,-440 Q-42,-390 0,-335 Z" transform="rotate(${i * 22.5})" fill="rgba(247, 184, 1, 0.25)"/>`)
              .join('')}
          </g>
        </g>

        <!-- Festive Emerald Mughal Arch Border -->
        <g class="arch-reveal">
          <path d="${mughalArchPath()}" fill="url(#mehndiArchGrad)" fill-rule="evenodd"/>
          <path d="${mughalArchInnerStroke()}" fill="none" stroke="#f7b801" stroke-width="8"/>
          <path d="${mughalArchInnerStroke()}" fill="none" stroke="#fff2b2" stroke-width="2" transform="translate(0, 6)"/>
          ${climbingVine(64, 540, 1580, false, mehndiPalette)}
          ${climbingVine(1016, 540, 1580, true, mehndiPalette)}
        </g>

        <!-- Festive Curved Marigold Toran Festoons -->
        ${marigoldToran(160, 340, 420, 175, 42)}
        ${marigoldToran(660, 175, 920, 340, 42)}

        <!-- Hanging Marigold Garlands -->
        ${marigoldGarland(148, 355, 0)}
        ${marigoldGarland(230, 250, 0.6)}
        ${marigoldGarland(850, 250, 0.4)}
        ${marigoldGarland(932, 355, 0.9)}

        <!-- Hanging Glowing Brass Lanterns -->
        ${brassLantern(330, 185, 1.02, 0.2, 'mehndi')}
        ${brassLantern(750, 185, 1.02, 1.1, 'mehndi')}

        <!-- Lush Marigold & Emerald Corner Floral Arrangements -->
        <g class="floral-sway-slow">
          ${flowerCluster(125, 225, 1.05, mehndiPalette)}
          ${flowerCluster(955, 225, 1.05, mehndiPalette)}
        </g>

        <g class="floral-sway-alt">
          ${flowerCluster(135, 1715, 1.28, mehndiPalette)}
          ${flowerCluster(300, 1765, 1.0, mehndiPalette)}
          ${flowerCluster(945, 1715, 1.28, mehndiPalette)}
          ${flowerCluster(780, 1765, 1.0, mehndiPalette)}
          ${marigold(540, 1755, 32, 'yellow')}
          ${marigold(468, 1764, 24, 'orange')}
          ${marigold(612, 1764, 24, 'orange')}
          ${marigold(405, 1770, 18, 'yellow')}
          ${marigold(675, 1770, 18, 'yellow')}
        </g>
      </svg>
    `;
  }

  /** Build Scene 3: Event 2 — Wedding (Barat / Nikah) */
  function buildBaratScene() {
    return `
      <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lanternGlow-barat" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff4c4" stop-opacity="0.88"/>
            <stop offset="60%" stop-color="#e6c67c" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#e6c67c" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="archMarble-barat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffaf3"/>
            <stop offset="50%" stop-color="#f7e4d2"/>
            <stop offset="100%" stop-color="#ecc8ae"/>
          </linearGradient>
          <linearGradient id="goldLeaf-barat" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#9e6d1c"/>
            <stop offset="50%" stop-color="#f5dc93"/>
            <stop offset="100%" stop-color="#9e6d1c"/>
          </linearGradient>
          <linearGradient id="poolGrad-barat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#97cad0"/>
            <stop offset="100%" stop-color="#6da7b0"/>
          </linearGradient>
        </defs>

        <!-- Royal Garden Terrace & Marble Balustrade + Fountain -->
        <g opacity="0.82">
          <rect x="96" y="1485" width="888" height="28" fill="#f7ebdd" stroke="#d4a443" stroke-width="1.6"/>
          <path d="M0,1512 Q540,1475 1080,1512 L1080,1920 L0,1920 Z" fill="#4f7955"/>
          ${marbleFountain(540, 1620, 0.88, 'barat')}
        </g>

        <!-- Grand Peach & Champagne-Gold Mughal Pavilion Arch -->
        <g class="arch-reveal">
          <path d="${mughalArchPath()}" fill="url(#archMarble-barat)" fill-rule="evenodd"/>
          <path d="${mughalArchInnerStroke()}" fill="none" stroke="url(#goldLeaf-barat)" stroke-width="8"/>
          <path d="${mughalArchInnerStroke()}" fill="none" stroke="#fff9e8" stroke-width="2" transform="translate(0, 6)"/>
          ${spandrelMedallion(165, 135)}
          ${spandrelMedallion(915, 135)}
          ${climbingVine(64, 540, 1600, false)}
          ${climbingVine(1016, 540, 1600, true)}
        </g>

        <!-- Hanging Royal Brass & Crystal Chandeliers + Jasmine Drops -->
        ${brassLantern(240, 185, 0.98, 0.2, 'barat')}
        ${brassLantern(840, 185, 0.98, 0.9, 'barat')}
        ${jasmineDrop(345, 225, 48)}
        ${jasmineDrop(735, 225, 48)}

        <!-- Lush Peach & Ivory Floral Borders -->
        <g class="floral-sway-slow">
          ${flowerCluster(125, 225, 1.05)}
          ${flowerCluster(235, 128, 0.82)}
          ${flowerCluster(955, 225, 1.05)}
          ${flowerCluster(845, 128, 0.82)}
        </g>
        <g class="floral-sway-alt">
          ${flowerCluster(155, 1730, 1.15)}
          ${flowerCluster(925, 1730, 1.15)}
        </g>
      </svg>
    `;
  }

  /** Build Barat Royal Mughal Crown Crest */
  function buildBaratCrest() {
    return `
      <svg viewBox="0 0 280 130" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#9c6b1e"/>
            <stop offset="50%" stop-color="#f2d684"/>
            <stop offset="100%" stop-color="#9c6b1e"/>
          </linearGradient>
        </defs>
        <path d="M24,96 Q140,42 256,96" fill="none" stroke="url(#crestGold)" stroke-width="2.5"/>
        <path d="M96,76 C106,38 140,14 140,14 C140,14 174,38 184,76 Z" fill="rgba(255, 248, 236, 0.9)" stroke="url(#crestGold)" stroke-width="3"/>
        <circle cx="140" cy="48" r="7" fill="#c99a3b"/>
        ${flowerCluster(82, 84, 0.45)}
        ${flowerCluster(198, 84, 0.45)}
      </svg>
    `;
  }

  /** Build Scene 4: Guest List & R.S.V.P. Floral Scroll Frame */
  function buildGuestsScene() {
    return `
      <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="archMarble-guests" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fffaf3"/>
            <stop offset="50%" stop-color="#f8e8d6"/>
            <stop offset="100%" stop-color="#eed0b9"/>
          </linearGradient>
          <linearGradient id="goldLeaf-guests" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#9e6d1c"/>
            <stop offset="50%" stop-color="#f2d684"/>
            <stop offset="100%" stop-color="#9e6d1c"/>
          </linearGradient>
        </defs>

        <g class="arch-reveal">
          <path d="
            M 62,1920 L 62,360
            C 62,210 230,118 540,70
            C 850,118 1018,210 1018,360
            L 1018,1920
            L 1080,1920 L 1080,0 L 0,0 L 0,1920 Z"
            fill="url(#archMarble-guests)" fill-rule="evenodd"/>
          <path d="
            M 66,1920 L 66,360
            C 66,214 232,122 540,75
            C 848,122 1014,214 1014,360
            L 1014,1920"
            fill="none" stroke="url(#goldLeaf-guests)" stroke-width="6"/>

          <!-- Continuous Climbing Rose & Jasmine Side Borders -->
          ${climbingVine(46, 390, 1660, false)}
          ${climbingVine(1034, 390, 1660, true)}
        </g>

        <g class="floral-sway-slow">
          ${flowerCluster(112, 188, 0.88)}
          ${flowerCluster(968, 188, 0.88)}
        </g>
        <g class="floral-sway-alt">
          ${flowerCluster(130, 1745, 0.98)}
          ${flowerCluster(950, 1745, 0.98)}
        </g>
      </svg>
    `;
  }

  function mountAllArtwork() {
    const mounts = [
      ['openingArtMount', buildOpeningScene],
      ['openingMonogramMount', buildMonogram],
      ['mehndiArtMount', buildMehndiScene],
      ['baratArtMount', buildBaratScene],
      ['baratCrestMount', buildBaratCrest],
      ['guestsArtMount', buildGuestsScene]
    ];

    for (const [id, builder] of mounts) {
      const el = document.getElementById(id);
      if (el) {
        el.innerHTML = builder();
      }
    }
  }

  window.RoyalArtwork = { mountAllArtwork };
})();
