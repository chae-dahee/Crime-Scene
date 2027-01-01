// 이미지 파일 없이 SVG 문자열로 그리는 장면·인물·아이콘 에셋
const ART = (() => {
  let svgSeq = 0;
  const svg = (body, view = '0 0 800 450') => {
    const id = `paper${svgSeq++}`;
    return `<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs><pattern id="${id}" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="3" cy="5" r="0.8" fill="#f5dca8"/><circle cx="17" cy="13" r="0.6" fill="#f5dca8"/><path d="M8 20h2" stroke="#f5dca8" stroke-width="0.6"/></pattern></defs>
      ${body}<rect width="100%" height="100%" fill="url(#${id})" opacity="0.12" pointer-events="none"/>
    </svg>`;
  };

  const books = (x, y, w, h) => {
    const colors = ['#6b2b2b', '#2f4a3a', '#3a3f6b', '#7a5a2a', '#4b2f4f', '#5a3a26'];
    let out = '';
    let cx = x;
    let i = 0;
    while (cx < x + w - 10) {
      const bw = 10 + ((i * 7) % 9);
      const bh = h - ((i * 11) % 14);
      out += `<rect x="${cx}" y="${y + h - bh}" width="${bw}" height="${bh}" fill="${colors[i % colors.length]}"/>`;
      cx += bw + 2;
      i++;
    }
    return out;
  };

  const windowRain = (x, y, w, h, frame) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#142233"/>
    <path d="M${x + w * 0.2} ${y + 10} l-12 40 M${x + w * 0.5} ${y + 30} l-12 40 M${x + w * 0.8} ${y + 15} l-12 40 M${x + w * 0.35} ${y + h * 0.6} l-12 40 M${x + w * 0.7} ${y + h * 0.65} l-12 40"
      stroke="#5f7a99" stroke-width="2" opacity="0.6"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${frame}" stroke-width="10"/>
    <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${frame}" stroke-width="6"/>
    <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="${frame}" stroke-width="6"/>`;

  const scenes = {
    study: svg(`
      <defs>
        <linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a20"/><stop offset="1" stop-color="#1e1510"/></linearGradient>
        <radialGradient id="st-glow"><stop offset="0" stop-color="#ffd27a" stop-opacity="0.45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#st-wall)"/>
      <rect y="365" width="800" height="85" fill="#24170f"/>
      <ellipse cx="410" cy="410" rx="300" ry="30" fill="#5a1f22" opacity="0.7"/>
      <rect x="40" y="50" width="200" height="315" fill="#2b1c13" stroke="#4a3122" stroke-width="6"/>
      ${books(48, 60, 184, 60)}${books(48, 135, 184, 60)}${books(48, 210, 184, 60)}${books(48, 285, 184, 60)}
      <rect x="40" y="120" width="200" height="6" fill="#4a3122"/><rect x="40" y="195" width="200" height="6" fill="#4a3122"/><rect x="40" y="270" width="200" height="6" fill="#4a3122"/>
      ${windowRain(560, 50, 170, 190, '#5a4030')}
      <rect x="540" y="40" width="30" height="230" fill="#6b1f24"/><rect x="720" y="40" width="30" height="230" fill="#6b1f24"/>
      <rect x="370" y="80" width="120" height="90" fill="#1a120c" stroke="#8a6a3a" stroke-width="5"/>
      <path d="M385 160 L420 115 L445 140 L460 125 L478 160 Z" fill="#3a4a3a"/>
      <circle cx="300" cy="230" r="170" fill="url(#st-glow)"/>
      <rect x="390" y="225" width="60" height="70" rx="6" fill="#3a2418"/>
      <rect x="250" y="290" width="320" height="22" fill="#6a4630"/>
      <rect x="262" y="312" width="296" height="60" fill="#4a2f1f"/>
      <rect x="450" y="322" width="90" height="24" fill="#5a3a26" stroke="#2a1a10" stroke-width="2"/>
      <circle cx="495" cy="334" r="4" fill="#c9a45c"/>
      <path d="M290 290 L290 250 M270 250 L310 250 L300 220 L280 220 Z" stroke="#c9a45c" stroke-width="4" fill="#c9a45c"/>
      <ellipse cx="330" cy="287" rx="24" ry="5" fill="#e8e0d0"/>
      <path d="M316 270 L344 270 L340 287 L320 287 Z" fill="#f4eee2"/>
      <path d="M344 274 q10 2 0 10" stroke="#f4eee2" stroke-width="3" fill="none"/>
      <rect x="410" y="268" width="20" height="22" rx="3" fill="#c07a2a"/><rect x="408" y="262" width="24" height="8" rx="2" fill="#eee"/>
      <rect x="360" y="282" width="40" height="6" fill="#d8ccb0" transform="rotate(-6 380 285)"/>
    `),
    kitchen: svg(`
      <defs>
        <linearGradient id="kt-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34433a"/><stop offset="1" stop-color="#1c2620"/></linearGradient>
        <pattern id="kt-tile" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="none" stroke="#2a3630" stroke-width="2"/></pattern>
      </defs>
      <rect width="800" height="450" fill="url(#kt-wall)"/>
      <rect width="800" height="300" fill="url(#kt-tile)"/>
      ${windowRain(330, 50, 140, 140, '#d8d0bc')}
      <path d="M560 40 L560 90 M620 40 L620 80 M680 40 L680 95" stroke="#555" stroke-width="2"/>
      <circle cx="560" cy="105" r="18" fill="#7a4a2a"/><circle cx="620" cy="92" r="14" fill="#8a8a8a"/><circle cx="680" cy="112" r="20" fill="#6a3a22"/>
      <rect y="300" width="800" height="150" fill="#3e3024"/>
      <rect y="292" width="800" height="14" fill="#9a8a72"/>
      <rect x="60" y="230" width="170" height="70" fill="#222"/><circle cx="105" cy="250" r="14" fill="#333" stroke="#555"/><circle cx="185" cy="250" r="14" fill="#333" stroke="#555"/>
      <rect x="250" y="285" width="110" height="12" fill="#eae4d6"/>
      <ellipse cx="300" cy="262" rx="36" ry="26" fill="#d9d2c0"/>
      <path d="M334 258 q24 -6 26 -22" stroke="#d9d2c0" stroke-width="7" fill="none"/>
      <path d="M266 252 q-22 4 -6 22" stroke="#d9d2c0" stroke-width="6" fill="none"/>
      <ellipse cx="300" cy="238" rx="18" ry="5" fill="#c4bca8"/><circle cx="300" cy="231" r="5" fill="#c4bca8"/>
      <path d="M390 288 l8 -18 h18 l8 18 Z M430 288 l8 -18 h18 l8 18 Z M470 288 l8 -18 h18 l8 18 Z" fill="#efe9dc"/>
      <rect x="610" y="320" width="80" height="100" rx="4" fill="#555c60"/><rect x="602" y="312" width="96" height="12" rx="3" fill="#6a7276"/>
      <path d="M630 312 l10 -14 h20 l8 14" fill="#bba" opacity="0.8"/>
    `),
    infirmary: svg(`
      <defs>
        <linearGradient id="in-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4650"/><stop offset="1" stop-color="#1f262c"/></linearGradient>
        <radialGradient id="in-glow"><stop offset="0" stop-color="#cfe8ff" stop-opacity="0.35"/><stop offset="1" stop-color="#cfe8ff" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#in-wall)"/>
      <rect y="370" width="800" height="80" fill="#1a1f23"/>
      <rect x="300" y="70" width="70" height="70" rx="6" fill="#e8ecef"/><rect x="326" y="82" width="18" height="46" fill="#b33"/><rect x="312" y="96" width="46" height="18" fill="#b33"/>
      <circle cx="230" cy="200" r="190" fill="url(#in-glow)"/>
      <rect x="80" y="300" width="320" height="18" fill="#7a8890"/>
      <rect x="95" y="318" width="12" height="60" fill="#5a666e"/><rect x="373" y="318" width="12" height="60" fill="#5a666e"/>
      <path d="M170 296 L220 286 L270 296 L270 280 L220 270 L170 280 Z" fill="#efe9da" stroke="#8a7a5a" stroke-width="2"/>
      <line x1="220" y1="270" x2="220" y2="286" stroke="#8a7a5a" stroke-width="2"/>
      <rect x="200" y="281" width="14" height="4" fill="#fff"/>
      <path d="M300 300 L300 230 M285 230 L315 230" stroke="#9aa6ae" stroke-width="4"/>
      <rect x="520" y="70" width="220" height="250" fill="#2a3238" stroke="#7a8890" stroke-width="6"/>
      <line x1="630" y1="70" x2="630" y2="320" stroke="#7a8890" stroke-width="4"/>
      <rect x="520" y="150" width="220" height="5" fill="#7a8890"/><rect x="520" y="235" width="220" height="5" fill="#7a8890"/>
      <g fill="#c07a2a"><rect x="540" y="110" width="18" height="38" rx="3"/><rect x="570" y="118" width="16" height="30" rx="3"/><rect x="650" y="105" width="20" height="43" rx="3"/></g>
      <g fill="#6aa0b8"><rect x="600" y="115" width="18" height="33" rx="3"/><rect x="690" y="120" width="16" height="28" rx="3"/><rect x="545" y="195" width="20" height="38" rx="3"/></g>
      <g fill="#efe9da"><ellipse cx="600" cy="228" rx="8" ry="4"/><ellipse cx="616" cy="230" rx="8" ry="4"/><ellipse cx="660" cy="228" rx="8" ry="4"/></g>
      <rect x="680" y="190" width="40" height="43" rx="3" fill="#c07a2a"/>
      <rect x="520" y="70" width="220" height="250" fill="#9ec4dc" opacity="0.08"/>
    `),
    greenhouse: svg(`
      <defs>
        <linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1d2a"/><stop offset="1" stop-color="#1d3330"/></linearGradient>
        <radialGradient id="gh-glow"><stop offset="0" stop-color="#e8f0ff" stop-opacity="0.3"/><stop offset="1" stop-color="#e8f0ff" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#gh-sky)"/>
      <path d="M0 120 Q400 -40 800 120" stroke="#6a7a70" stroke-width="6" fill="none"/>
      <g stroke="#4a5a52" stroke-width="3"><line x1="100" y1="80" x2="100" y2="380"/><line x1="250" y1="40" x2="250" y2="380"/><line x1="400" y1="30" x2="400" y2="380"/><line x1="550" y1="40" x2="550" y2="380"/><line x1="700" y1="80" x2="700" y2="380"/><line x1="0" y1="220" x2="800" y2="220"/></g>
      <g fill="#2f5a3a"><path d="M40 380 q20 -120 60 -150 q-10 60 20 150Z"/><path d="M150 380 q-10 -90 40 -130 q10 70 10 130Z"/><path d="M620 380 q10 -140 70 -170 q-20 80 0 170Z"/><path d="M710 380 q30 -100 70 -110 q-20 50 -10 110Z"/></g>
      <g fill="#3f7a4a"><ellipse cx="90" cy="300" rx="40" ry="16" transform="rotate(-30 90 300)"/><ellipse cx="680" cy="280" rx="44" ry="16" transform="rotate(25 680 280)"/><ellipse cx="200" cy="320" rx="36" ry="12" transform="rotate(20 200 320)"/></g>
      <circle cx="400" cy="280" r="160" fill="url(#gh-glow)"/>
      <rect y="372" width="800" height="78" fill="#3a3530"/>
      <g stroke="#2a2622" stroke-width="2"><line x1="0" y1="405" x2="800" y2="405"/><line x1="160" y1="372" x2="140" y2="450"/><line x1="400" y1="372" x2="400" y2="450"/><line x1="640" y1="372" x2="660" y2="450"/></g>
      <path d="M360 350 L440 350 L430 300 L370 300 Z" fill="#8a4a2a"/><rect x="364" y="294" width="72" height="10" fill="#9a5a34"/>
      <g stroke="#3f7a4a" stroke-width="4" fill="none"><path d="M400 296 Q395 240 380 210"/><path d="M400 296 Q405 230 425 200"/><path d="M400 296 Q400 250 400 190"/><path d="M402 260 l14 -6" stroke-dasharray="3 3"/></g>
      <g fill="#f4f2ea"><path d="M374 214 q6 -10 12 0 l-2 10 h-8z"/><path d="M420 204 q6 -10 12 0 l-2 10 h-8z"/><path d="M394 194 q6 -10 12 0 l-2 10 h-8z"/><path d="M386 236 q6 -10 12 0 l-2 10 h-8z"/></g>
      <rect x="372" y="320" width="56" height="14" fill="#efe9da"/>
      <g fill="#7a2a1a" opacity="0.85"><ellipse cx="560" cy="430" rx="9" ry="5"/><ellipse cx="585" cy="415" rx="9" ry="5"/><ellipse cx="612" cy="425" rx="9" ry="5"/><ellipse cx="640" cy="410" rx="9" ry="5"/><ellipse cx="668" cy="420" rx="9" ry="5"/></g>
    `),
    hallway: svg(`
      <defs>
        <pattern id="hw-paper" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#3a2830"/><path d="M15 5 q6 10 0 20 q-6 -10 0 -20" fill="#4a3440"/></pattern>
        <radialGradient id="hw-glow"><stop offset="0" stop-color="#ffcf7a" stop-opacity="0.5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#hw-paper)"/>
      <rect y="350" width="800" height="100" fill="#23171a"/>
      <path d="M200 450 L320 350 L480 350 L600 450 Z" fill="#6b1f24"/>
      <path d="M220 450 L326 356 L474 356 L580 450" fill="none" stroke="#c9a45c" stroke-width="2"/>
      ${[130, 310, 490, 670].map((x) => `
        <rect x="${x - 58}" y="135" width="116" height="215" fill="#2a1a12"/>
        <rect x="${x - 50}" y="143" width="100" height="207" fill="#5a3a26"/>
        <rect x="${x - 40}" y="158" width="80" height="80" fill="none" stroke="#3e2818" stroke-width="4"/>
        <rect x="${x - 40}" y="255" width="80" height="80" fill="none" stroke="#3e2818" stroke-width="4"/>
        <circle cx="${x + 34}" cy="250" r="5" fill="#c9a45c"/>
        <rect x="${x - 24}" y="114" width="48" height="14" fill="#c9a45c"/>`).join('')}
      ${[220, 400, 580].map((x) => `
        <circle cx="${x}" cy="110" r="70" fill="url(#hw-glow)"/>
        <rect x="${x - 4}" y="105" width="8" height="24" fill="#8a6a3a"/>
        <path d="M${x - 10} 105 L${x + 10} 105 L${x + 6} 88 L${x - 6} 88 Z" fill="#ffdf9a"/>`).join('')}
    `),
    interrogation: svg(`
      <defs>
        <radialGradient id="iq-spot" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="#5a4636"/><stop offset="1" stop-color="#120d0a"/></radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#iq-spot)"/>
      ${windowRain(80, 70, 120, 160, '#3a2a20')}
      ${windowRain(600, 70, 120, 160, '#3a2a20')}
      <rect y="380" width="800" height="70" fill="#1a110c"/>
    `),
    mansion: svg(`
      <defs><linearGradient id="ms-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0f18"/><stop offset="1" stop-color="#26303f"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#ms-sky)"/>
      <path d="M560 0 l-30 90 l25 0 l-40 110" stroke="#d8e4ff" stroke-width="3" fill="none" opacity="0.7"/>
      <path d="M0 450 L0 360 Q200 330 400 350 Q600 330 800 360 L800 450Z" fill="#0d1210"/>
      <path d="M200 360 L200 200 L260 150 L320 200 L320 170 L400 110 L480 170 L480 200 L540 150 L600 200 L600 360 Z" fill="#141820"/>
      <rect x="390" y="70" width="18" height="50" fill="#141820"/>
      <g fill="#e8b85a"><rect x="230" y="240" width="22" height="30"/><rect x="380" y="200" width="22" height="30"/><rect x="420" y="260" width="22" height="30"/></g>
      <g fill="#2a3040"><rect x="270" y="240" width="22" height="30"/><rect x="510" y="240" width="22" height="30"/><rect x="550" y="240" width="22" height="30"/><rect x="380" y="260" width="22" height="30"/></g>
    `),
    office: svg(`
      <rect width="800" height="450" fill="#0e1116"/>
      <rect x="280" y="40" width="240" height="410" fill="#1a1e26"/>
      ${Array.from({ length: 12 }, (_, r) => Array.from({ length: 5 }, (_, c) =>
        `<rect x="${296 + c * 44}" y="${60 + r * 32}" width="30" height="18" fill="${r === 4 && c === 2 ? '#d8e88a' : '#252a34'}"/>`).join('')).join('')}
    `),
    lighthouse: svg(`
      <defs><linearGradient id="lh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1018"/><stop offset="1" stop-color="#1c2a38"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#lh-sky)"/>
      <path d="M0 350 Q100 330 200 350 T400 350 T600 350 T800 350 L800 450 L0 450Z" fill="#0f1c28"/>
      <path d="M300 360 L420 330 L500 360 Z" fill="#1a1a1a"/>
      <path d="M380 340 L395 140 L425 140 L440 340 Z" fill="#c8c0b0"/>
      <path d="M384 290 L436 290 L438 310 L382 310 Z M389 220 L431 220 L433 240 L387 240 Z" fill="#8a2a2a"/>
      <rect x="390" y="110" width="40" height="30" fill="#222"/><path d="M384 110 L410 85 L436 110 Z" fill="#8a2a2a"/>
    `),
    tower: svg(`
      <defs>
        <linearGradient id="tw-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e3640"/><stop offset="1" stop-color="#151a20"/></linearGradient>
        <radialGradient id="tw-glow"><stop offset="0" stop-color="#ffd27a" stop-opacity="0.35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#tw-wall)"/>
      <g stroke="#232a32" stroke-width="2">${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${30 + i * 40}" x2="800" y2="${30 + i * 40}"/>`).join('')}</g>
      <rect y="370" width="800" height="80" fill="#1a1d20"/>
      <rect x="300" y="138" width="200" height="10" fill="#555c60"/>
      <path d="M340 138 L350 50 L450 50 L460 138 Z" fill="#1c2630" stroke="#6a7276" stroke-width="3"/>
      <ellipse cx="400" cy="92" rx="36" ry="40" fill="#2a3a44" stroke="#8a9aa4" stroke-width="2"/>
      <g stroke="#6a7a84" stroke-width="1.5"><line x1="370" y1="78" x2="430" y2="78"/><line x1="366" y1="92" x2="434" y2="92"/><line x1="370" y1="106" x2="430" y2="106"/></g>
      <circle cx="455" cy="128" r="6" fill="#8a2a2a"/>
      ${windowRain(230, 140, 70, 100, '#4a5560')}
      <circle cx="205" cy="270" r="120" fill="url(#tw-glow)"/>
      <rect x="120" y="300" width="180" height="12" fill="#5a4030"/><rect x="132" y="312" width="10" height="60" fill="#3a2a20"/><rect x="278" y="312" width="10" height="60" fill="#3a2a20"/>
      <path d="M170 300 L205 294 L240 300 L240 286 L205 280 L170 286 Z" fill="#e8dcc0" stroke="#7a6a4a"/>
      <line x1="205" y1="280" x2="205" y2="294" stroke="#7a6a4a"/>
      <path d="M207 281 l4 3 l-3 3 l4 3 l-3 3" stroke="#a89878" fill="none"/>
      <rect x="258" y="276" width="16" height="24" fill="#c9a45c"/>
      ${Array.from({ length: 11 }, (_, i) => `<rect x="${520 + i * 20}" y="${362 - i * 22}" width="60" height="8" fill="#4a5058"/>`).join('')}
      <g stroke="#8a9098" stroke-width="4" fill="none"><path d="M540 330 L610 253 L600 282"/><path d="M640 220 L740 110"/></g>
      <ellipse cx="420" cy="405" rx="70" ry="14" fill="#5a4a1a" opacity="0.85"/>
      <rect x="470" y="380" width="30" height="40" fill="#8a3a2a" transform="rotate(70 485 400)"/>
      <g fill="#3a3010"><ellipse cx="340" cy="425" rx="8" ry="4"/><ellipse cx="300" cy="415" rx="8" ry="4"/><ellipse cx="260" cy="428" rx="8" ry="4"/></g>
    `),
    dock: svg(`
      <defs><linearGradient id="dk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1220"/><stop offset="1" stop-color="#1a2838"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#dk-sky)"/>
      <path d="M90 230 L98 120 L114 120 L122 230 Z" fill="#2a3440"/><rect x="100" y="106" width="12" height="14" fill="#1a2028"/>
      <rect y="220" width="800" height="120" fill="#0f1c28"/>
      <path d="M0 250 q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#3a5a70" stroke-width="2" fill="none"/>
      <path d="M630 270 L750 270 L735 295 L645 295 Z" fill="#5a6a7a"/><line x1="690" y1="270" x2="690" y2="215" stroke="#8a9aa4" stroke-width="3"/>
      <path d="M0 330 L800 300 L800 450 L0 450 Z" fill="#3a2e24"/>
      <g stroke="#2a2018" stroke-width="2"><line x1="0" y1="370" x2="800" y2="345"/><line x1="0" y1="410" x2="800" y2="390"/></g>
      <rect x="292" y="300" width="16" height="40" fill="#2a2420"/>
      <path d="M300 304 Q250 280 210 300" stroke="#4a7ab0" stroke-width="4" fill="none"/>
      <g fill="none" stroke="#4a7ab0" stroke-width="5"><ellipse cx="300" cy="365" rx="40" ry="12"/><ellipse cx="300" cy="361" rx="28" ry="8"/></g>
      ${[525, 555, 585].map((x) => `<rect x="${x}" y="335" width="26" height="40" rx="2" fill="#b0402a"/><rect x="${x + 4}" y="348" width="18" height="8" fill="#e8e0cc"/>`).join('')}
      <path d="M515 345 L520 325 L615 318 L622 340 Z" fill="#2a3a2a"/>
    `),
    chiefHouse: svg(`
      <defs><linearGradient id="ch-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e3428"/><stop offset="1" stop-color="#1e1812"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#ch-wall)"/>
      <rect y="360" width="800" height="90" fill="#2a2018"/>
      <rect x="170" y="70" width="170" height="120" fill="#e8e0cc" stroke="#6a4a2a" stroke-width="6"/>
      <rect x="178" y="140" width="154" height="44" fill="#6aa0c0"/>
      <rect x="225" y="95" width="60" height="50" fill="#c8a070"/><rect x="235" y="105" width="10" height="10" fill="#6aa0c0"/><rect x="265" y="105" width="10" height="10" fill="#6aa0c0"/>
      <rect x="300" y="290" width="200" height="12" fill="#6a4a30"/><rect x="310" y="302" width="10" height="60" fill="#4a3424"/><rect x="480" y="302" width="10" height="60" fill="#4a3424"/>
      <rect x="370" y="280" width="50" height="10" fill="#e8e0cc"/>
      <rect x="600" y="150" width="120" height="220" fill="#4a3424"/><circle cx="705" cy="260" r="5" fill="#c9a45c"/>
      ${[630, 670].map((x) => `<path d="M${x} 340 L${x + 20} 340 L${x + 20} 385 L${x + 38} 385 L${x + 38} 398 L${x} 398 Z" fill="#1a1a1a"/><ellipse cx="${x + 18}" cy="398" rx="18" ry="3" fill="#8a7a3a" opacity="0.6"/>`).join('')}
    `),
    workshop: svg(`
      <defs><linearGradient id="ws-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34404a"/><stop offset="1" stop-color="#1a2026"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#ws-wall)"/>
      <rect y="370" width="800" height="80" fill="#22282c"/>
      <rect x="140" y="60" width="200" height="140" fill="#0f1c28" stroke="#5a6670" stroke-width="8"/>
      <path d="M232 150 L238 90 L248 90 L254 150 Z" fill="#2a3440"/>
      <path d="M200 175 l10 -8 l12 8 Z M270 178 l8 -6 l10 6 Z" fill="#05080c"/>
      <rect x="150" y="290" width="200" height="12" fill="#6a5a48"/><rect x="160" y="302" width="10" height="68" fill="#4a3e32"/><rect x="330" y="302" width="10" height="68" fill="#4a3e32"/>
      <rect x="222" y="268" width="14" height="22" rx="4" fill="#222"/><rect x="244" y="268" width="14" height="22" rx="4" fill="#222"/><rect x="234" y="274" width="12" height="6" fill="#333"/>
      ${[620, 680, 740].map((x) => `<path d="M${x - 18} 120 L${x + 18} 120 L${x + 14} 230 L${x - 14} 230 Z" fill="#111"/><circle cx="${x}" cy="114" r="4" fill="#888"/>`).join('')}
      <circle cx="520" cy="330" r="28" fill="#e06a2a"/>
      <path d="M555 330 Q575 320 600 330 L595 375 L560 375 Z" fill="none" stroke="#a8a090" stroke-width="2" stroke-dasharray="4 3"/>
    `),
    minbak: svg(`
      <defs><linearGradient id="mb-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3430"/><stop offset="1" stop-color="#1e1a18"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#mb-wall)"/>
      <rect y="370" width="800" height="80" fill="#2a221c"/>
      ${windowRain(540, 70, 160, 150, '#6a5a48')}
      <path d="M600 210 L606 150 L614 150 L620 210 Z" fill="#2a3440"/>
      <g stroke="#555" stroke-width="3"><line x1="620" y1="240" x2="590" y2="370"/><line x1="620" y1="240" x2="650" y2="370"/><line x1="620" y1="240" x2="620" y2="370"/></g>
      <rect x="610" y="230" width="20" height="10" fill="#444"/>
      <rect x="200" y="300" width="250" height="60" fill="#d8d0c0"/><rect x="195" y="355" width="260" height="15" fill="#5a4030"/>
      <rect x="210" y="290" width="60" height="18" rx="6" fill="#efe9dc"/>
      <rect x="300" y="282" width="40" height="26" rx="3" fill="#222"/><circle cx="320" cy="295" r="9" fill="#444" stroke="#888"/>
      <path d="M95 370 L95 320 Q120 300 145 320 L145 370 Z" fill="#3a5a4a"/>
    `),
    islandRoom: svg(`
      <defs>
        <radialGradient id="ir-spot" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="#3a4650"/><stop offset="1" stop-color="#0a0e12"/></radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#ir-spot)"/>
      ${windowRain(80, 70, 120, 160, '#2a3440')}
      ${windowRain(600, 70, 120, 160, '#2a3440')}
      <rect y="380" width="800" height="70" fill="#10161a"/>
    `),
  };

  const paintedScenes = {
    lighthouse: 'assets/scenario3/backgrounds/lighthouse.png',
    tower: 'assets/scenario3/backgrounds/tower.png',
    dock: 'assets/scenario3/backgrounds/dock.png',
    chiefHouse: 'assets/scenario3/backgrounds/chief-house.png',
    workshop: 'assets/scenario3/backgrounds/workshop.png',
    minbak: 'assets/scenario3/backgrounds/minbak.png',
    islandRoom: 'assets/scenario3/backgrounds/interrogation.png',
    study: 'study',
    interrogation: 'interrogation',
    kitchen: 'kitchen',
    infirmary: 'infirmary',
    greenhouse: 'greenhouse',
    hallway: 'hallway-clues',
    mansion: 'mansion',
    theater: 'assets/scenario2/backgrounds/dressing-room.png',
    stage: 'assets/scenario2/backgrounds/stage.png',
    backstage: 'assets/scenario2/backgrounds/backstage.png',
    booth: 'assets/scenario2/backgrounds/control-room.png',
    lobbyHall: 'assets/scenario2/backgrounds/lobby.png',
    theaterRoom: 'assets/scenario2/backgrounds/interrogation.png',
    train: 'assets/scenario4/backgrounds/victim-cabin.png',
    sleeperCorridor: 'assets/scenario4/backgrounds/sleeper-corridor.png',
    diningCar: 'assets/scenario4/backgrounds/dining-car.png',
    crewRoom: 'assets/scenario4/backgrounds/crew-room.png',
    freightCar: 'assets/scenario4/backgrounds/freight-car.png',
    trainRoom: 'assets/scenario4/backgrounds/interrogation.png',
    pageantVictimRoom: 'assets/scenario5/backgrounds/victim-room.png',
    pageantFittingRoom: 'assets/scenario5/backgrounds/fitting-room.png',
    pageantStage: 'assets/scenario5/backgrounds/ballroom-stage.png',
    pageantOffice: 'assets/scenario5/backgrounds/pageant-office.png',
    formerWinnerRoom: 'assets/scenario5/backgrounds/former-winner-room.png',
    photoStudio: 'assets/scenario6/backgrounds/shooting-room.png',
    photoDarkroom: 'assets/scenario6/backgrounds/darkroom.png',
    photoGallery: 'assets/scenario6/backgrounds/exhibition-room.png',
    photoRetouch: 'assets/scenario6/backgrounds/retouching-room.png',
    photoAnnex: 'assets/scenario6/backgrounds/annex-studio.png',
  };
  Object.entries(paintedScenes).forEach(([scene, file]) => {
    const src = file.startsWith('assets/') ? file : `assets/scenario1/backgrounds/${file}.png`;
    scenes[scene] = `<img src="${src}" alt="" draggable="false">`;
  });

  let portraitSeq = 0;
  const portrait = (o) => {
    if (o.image) {
      return `<img src="${o.image}" alt="" draggable="false">`;
    }
    const id = `pt${portraitSeq++}`;
    const hairBack = o.hair === 'long'
      ? `<path d="M50 105 Q46 40 100 42 Q154 40 150 105 L156 200 L44 200 Z" fill="${o.hairColor}"/>` : '';
    const hairFront = {
      long: `<path d="M58 100 Q56 52 100 50 Q144 52 142 100 Q128 70 104 66 Q96 84 58 100Z" fill="${o.hairColor}"/>`,
      short: `<path d="M58 98 Q54 50 100 50 Q146 50 142 98 Q132 70 100 68 Q68 70 58 98Z" fill="${o.hairColor}"/>`,
      bun: `<circle cx="100" cy="50" r="20" fill="${o.hairColor}"/><path d="M58 98 Q56 56 100 56 Q144 56 142 98 Q130 74 100 72 Q70 74 58 98Z" fill="${o.hairColor}"/>`,
      bob: `<path d="M54 128 Q46 50 100 50 Q154 50 146 128 L136 128 Q138 82 100 74 Q62 82 64 128 Z" fill="${o.hairColor}"/>`,
    }[o.hair];
    const extra = (o.extras || []).map((e) => ({
      glasses: '<g fill="none" stroke="#c9c2b0" stroke-width="3"><circle cx="82" cy="106" r="11"/><circle cx="118" cy="106" r="11"/><line x1="93" y1="106" x2="107" y2="106"/></g>',
      necklace: '<path d="M80 168 Q100 186 120 168" stroke="#e8d08a" stroke-width="3" fill="none"/><circle cx="100" cy="181" r="4" fill="#e8d08a"/>',
      tie: '<path d="M96 168 L104 168 L108 200 L100 214 L92 200 Z" fill="#6b1f24"/>',
      apron: '<path d="M84 168 L100 182 L116 168 L116 240 L84 240 Z" fill="#e8e4dc"/>',
      ribbon: '<path d="M88 166 L100 176 L112 166 L112 180 L100 176 L88 180 Z" fill="#2a2a3a"/>',
      wrinkles: '<path d="M74 92 q8 -4 14 0 M112 92 q8 -4 14 0" stroke="#8a6a58" stroke-width="2" fill="none"/>',
    }[e])).join('');
    return svg(`
      <defs><radialGradient id="${id}-bg" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="${o.bg}"/><stop offset="1" stop-color="#0e0b0a"/></radialGradient></defs>
      <rect width="200" height="240" fill="url(#${id}-bg)"/>
      ${hairBack}
      <path d="M30 240 Q34 176 100 166 Q166 176 170 240 Z" fill="${o.clothes}" stroke="#17120f" stroke-width="3"/>
      <path d="M48 240 Q54 190 87 174 L100 188 L113 174 Q148 190 152 240Z" fill="#f0dfc5" opacity="0.16"/>
      <path d="M52 227 Q72 194 85 188 M148 227 Q128 194 115 188" fill="none" stroke="#f0dfc5" stroke-width="2" opacity="0.32"/>
      <rect x="88" y="140" width="24" height="30" fill="${o.skin}"/>
      <ellipse cx="100" cy="105" rx="44" ry="52" fill="#1b1512" opacity="0.28"/>
      <ellipse cx="100" cy="103" rx="42" ry="50" fill="${o.skin}" stroke="#5e4235" stroke-width="1.5"/>
      <ellipse cx="76" cy="122" rx="9" ry="5" fill="#ce8576" opacity="0.2"/><ellipse cx="124" cy="122" rx="9" ry="5" fill="#ce8576" opacity="0.2"/>
      <ellipse cx="82" cy="108" rx="4" ry="5" fill="#2a1e1a"/><ellipse cx="118" cy="108" rx="4" ry="5" fill="#2a1e1a"/>
      <circle cx="83" cy="106" r="1.3" fill="#fff2d7"/><circle cx="119" cy="106" r="1.3" fill="#fff2d7"/>
      <path d="M74 96 L90 ${o.browTilt || 96} M110 ${o.browTilt || 96} L126 96" stroke="#3a2a22" stroke-width="3"/>
      <path d="M100 112 L97 126 L103 126" stroke="#b08a74" stroke-width="2" fill="none"/>
      <path d="M90 136 Q100 ${o.smile ? 142 : 136} 110 136" stroke="#7a4a40" stroke-width="3" fill="none"/>
      ${hairFront}
      <path d="M66 78 Q82 54 109 57" fill="none" stroke="#f2d9b4" stroke-width="3" opacity="0.16"/>
      ${extra}
    `, '0 0 200 240');
  };

  const icons = {
    cup: '<path d="M5 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z M16 10h2a2 2 0 0 1 0 4h-2 M4 21h14"/>',
    pill: '<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.5 7.5l5 8"/>',
    doc: '<path d="M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7"/>',
    plant: '<path d="M12 21v-9 M12 12c0-4-3-6-7-6 0 4 3 6 7 6z M12 14c0-4 3-6 7-6 0 4-3 6-7 6z"/>',
    foot: '<ellipse cx="9" cy="8" rx="3" ry="4.5"/><ellipse cx="15" cy="16" rx="3" ry="4.5"/>',
    shoe: '<path d="M3 16v-6l5 1 3 3 8 1a2 2 0 0 1 2 2v1H3z"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M6 19l4-4 4 4"/>',
    voice: '<path d="M4 5h16v10H9l-5 4z"/>',
    pot: '<path d="M6 10h12l-1 9H7z M5 10h14 M9 6c2 1 4 1 6 0"/>',
    rope: '<ellipse cx="12" cy="14" rx="8" ry="4"/><ellipse cx="12" cy="12" rx="5" ry="2.5"/><path d="M20 14V6"/>',
    can: '<path d="M7 6h8l3 3v12H7z M9 3h4v3 M10 13h5"/>',
    lamp: '<path d="M9 4h6v3H9z M7 7h10l-1 9H8z M10 20h4 M12 16v4"/>',
    camera: '<rect x="3" y="7" width="18" height="12" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l2-3h4l2 3"/>',
    lens: '<circle cx="7" cy="15" r="4"/><circle cx="17" cy="15" r="4"/><path d="M7 11V6h3v5 M17 11V6h-3v5 M10 9h4"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z M7 6H4a3 3 0 0 0 3 4 M17 6h3a3 3 0 0 1-3 4 M12 14v4 M8 21h8"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 18h4"/>',
    glove: '<path d="M7 21v-8L5 9a1.5 1.5 0 0 1 2.5-1.5L9 10V4a1.5 1.5 0 0 1 3 0v5V3a1.5 1.5 0 0 1 3 0v6V5a1.5 1.5 0 0 1 3 0v9a7 7 0 0 1-2 5v2z"/>',
    watch: '<circle cx="12" cy="12" r="6"/><path d="M9 6l1-4h4l1 4 M9 18l1 4h4l1-4 M12 9v3l2 1 M18 12h2"/>',
    key: '<circle cx="7" cy="12" r="4"/><path d="M11 12h10 M18 12v3 M21 12v3"/>',
    sash: '<path d="M6 3l12 18 M10 3l12 18 M6 3h4 M18 21h4"/>',
    earring: '<path d="M12 3a2 2 0 0 1 0 4v4"/><circle cx="12" cy="16" r="4"/>',
    optic: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M9.5 11a2.5 2.5 0 0 1 2.5-2"/>',
    book: '<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2z M12 6v14"/>',
    frame: '<rect x="3" y="4" width="18" height="16"/><rect x="7" y="8" width="10" height="8"/>',
    palette: '<path d="M12 4a8 8 0 1 0 0 16c2 0 2-2 1.5-3s.5-2.5 2.5-2.5h2.5c1 0 1.5-1 1.5-2.5a8 8 0 0 0-8-8z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="16" cy="11" r="1"/>',
    box: '<path d="M3 10h18v10H3z M5 10l2-6h10l2 6 M10 14h4"/>',
  };
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.doc}</svg>`;

  const candle = `<svg viewBox="0 0 24 40"><path class="flame" d="M12 2 C16 9 15 13 12 14 C9 13 8 9 12 2Z" fill="#ffcf6a"/><rect x="8" y="15" width="8" height="22" rx="1" fill="#efe6d2"/><line x1="12" y1="14" x2="12" y2="16" stroke="#333"/></svg>`;
  const lock = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;

  // 미니맵 평면도. 조사 지점의 힌트가 되지 않도록 가구와 소품은 그리지 않는다.
  const fpLine = '#d5b878';
  const vdoor = (x, y, side) => `<rect x="${x - 4}" y="${y}" width="8" height="24" fill="#2b2018"/>
    <path d="M${x} ${y}h${side * 24}" stroke="${fpLine}" stroke-width="1.4"/>
    <path d="M${x + side * 24} ${y}A24 24 0 0 ${side > 0 ? 1 : 0} ${x} ${y + 24}" fill="none" stroke="${fpLine}" stroke-width="0.7" stroke-dasharray="2 2"/>`;
  const hdoor = (x, y, side) => `<rect x="${x}" y="${y - 4}" width="24" height="8" fill="#2b2018"/>
    <path d="M${x} ${y}v${side * 24}" stroke="${fpLine}" stroke-width="1.4"/>
    <path d="M${x} ${y + side * 24}A24 24 0 0 ${side > 0 ? 0 : 1} ${x + 24} ${y}" fill="none" stroke="${fpLine}" stroke-width="0.7" stroke-dasharray="2 2"/>`;
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1d2c3c" stroke="#8aa0b8" stroke-width="0.8"/>
    <path d="${w > h ? `M${x} ${y + h / 2}h${w}` : `M${x + w / 2} ${y}v${h}`}" stroke="#8aa0b8" stroke-width="0.5"/>`;
  const steps = (x, y, n) => `<rect x="${x}" y="${y}" width="56" height="${n * 6 + 2}" fill="#3a2a1e" stroke="#7a6244" stroke-width="0.6"/>
    ${Array.from({ length: n }, (_, i) => `<path d="M${x + 2} ${y + 4 + i * 6}h52" stroke="#20160f" stroke-width="1"/>`).join('')}`;
  const fpLabel = (x, y, text, size = 12) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="Nanum Myeongjo, AppleMyungjo, Batang, serif"
    fill="#f1e2bd" stroke="#1a130e" stroke-width="3" paint-order="stroke" letter-spacing="1">${text}</text>`;
  const lamp = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#fp-lamp)"/>`;
  const walls1 = 'M20 160H340V420H20Z M140 160V420 M220 160V420 M20 280H140 M220 280H340';
  const walls2 = 'M60 20H300V130H60Z M120 20V80 M180 20V80 M240 20V80 M60 80H300';

  const pat = (id, w, h, body, extra = '') => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${extra}>${body}</pattern>`;
  const fpBaseDefs = `
    <pattern id="fp-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#2a221b" stroke-width="0.5"/></pattern>
    <pattern id="fp-plank" width="40" height="8" patternUnits="userSpaceOnUse"><rect width="40" height="8" fill="#4a3322"/><path d="M0 8h40M14 0v8" stroke="#33231a" stroke-width="0.6"/></pattern>
    <pattern id="fp-carpet" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#5e1d1d"/><path d="M5 1l4 4-4 4-4-4z" fill="none" stroke="#8a3a2c" stroke-width="0.6"/></pattern>
    <radialGradient id="fp-lamp"><stop offset="0" stop-color="#ffd58a" stop-opacity="0.2"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient>
    <radialGradient id="fp-vignette" r="75%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.6"/></radialGradient>`;
  const compass = (x, y) => `<g transform="translate(${x} ${y})">
    <circle r="10" fill="none" stroke="#8c7149" stroke-width="0.8"/>
    <path d="M0 -9L3 0H-3Z" fill="${fpLine}"/><path d="M0 9L3 0H-3Z" fill="#5a4a36"/>
  </g>`;
  const vignette = '<rect width="360" height="460" fill="url(#fp-vignette)"/>';

  const floorplan = {
    mansion: svg(`
      <defs>
        ${fpBaseDefs}
        <pattern id="fp-parquet" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#5c3f28"/><rect width="6" height="12" fill="#6a4a30"/><path d="M6 0v12M0 6h6M6 3h6M6 9h6" stroke="#3b2717" stroke-width="0.5"/></pattern>
        <pattern id="fp-check" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#857559"/><path d="M0 0h7v7H0zM7 7h7v7H7z" fill="#3c342b"/></pattern>
        <pattern id="fp-tile" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#9c988b"/><path d="M0 0h10M0 0v10" stroke="#7a7669" stroke-width="0.6"/></pattern>
        <pattern id="fp-glass" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#26402f"/><path d="M0 0h16M0 0v16" stroke="#8fbf98" stroke-width="0.6" opacity="0.6"/><path d="M3 12l6-6" stroke="#cfe8d2" stroke-width="0.5" opacity="0.25"/></pattern>
      </defs>
      <rect width="360" height="460" fill="#16120e"/>
      <rect width="360" height="460" fill="url(#fp-grid)"/>
      <rect x="26" y="166" width="320" height="260" fill="#000" opacity="0.4"/>
      <rect x="66" y="26" width="240" height="110" fill="#000" opacity="0.4"/>

      <rect x="20" y="160" width="120" height="120" fill="url(#fp-parquet)"/>
      <rect x="220" y="160" width="120" height="120" fill="url(#fp-check)"/>
      <rect x="20" y="280" width="120" height="140" fill="url(#fp-glass)"/>
      <rect x="220" y="280" width="120" height="140" fill="url(#fp-tile)"/>
      <rect x="140" y="160" width="80" height="260" fill="url(#fp-plank)"/>
      <rect x="164" y="212" width="32" height="206" fill="url(#fp-carpet)" stroke="#b08a4a" stroke-width="0.7"/>
      ${steps(152, 164, 7)}
      <rect x="60" y="20" width="240" height="110" fill="url(#fp-plank)"/>
      <rect x="60" y="20" width="240" height="60" fill="#2a1d14" opacity="0.35"/>
      <rect x="68" y="86" width="224" height="38" fill="url(#fp-carpet)" opacity="0.8" stroke="#b08a4a" stroke-width="0.7"/>
      ${steps(152, 86, 6)}
      ${lamp(80, 220, 60)}${lamp(280, 220, 60)}${lamp(80, 350, 66)}${lamp(280, 350, 66)}${lamp(180, 300, 50)}${lamp(180, 60, 90)}

      <path d="${walls1} ${walls2}" fill="none" stroke="#130e0a" stroke-width="7"/>
      <path d="${walls1} ${walls2}" fill="none" stroke="#8c7149" stroke-width="1.2"/>
      <rect x="168" y="126" width="24" height="8" fill="#2b2018"/>
      <path d="M180 134V158" stroke="${fpLine}" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>

      ${vdoor(140, 198, -1)}${vdoor(220, 198, 1)}${vdoor(140, 338, -1)}${vdoor(220, 338, 1)}
      ${hdoor(168, 420, -1)}
      ${hdoor(78, 80, -1)}${hdoor(138, 80, -1)}${hdoor(198, 80, -1)}${hdoor(258, 80, -1)}
      ${win(17, 190, 6, 60)}${win(40, 157, 70, 6)}${win(250, 157, 70, 6)}${win(337, 190, 6, 60)}${win(337, 310, 6, 80)}
      ${win(17, 290, 6, 120)}${win(30, 417, 100, 6)}
      ${win(75, 17, 30, 6)}${win(135, 17, 30, 6)}${win(195, 17, 30, 6)}${win(255, 17, 30, 6)}

      ${fpLabel(80, 184, '서재')}${fpLabel(280, 184, '주방')}${fpLabel(80, 304, '온실')}${fpLabel(280, 304, '의무실')}
      ${fpLabel(180, 56, '2층 객실')}${fpLabel(180, 448, '정문', 9)}${fpLabel(180, 150, '계단', 8)}
      <text x="22" y="152" font-size="9" fill="#9b8565" letter-spacing="2">1F</text>
      <text x="62" y="13" font-size="9" fill="#9b8565" letter-spacing="2">2F</text>
      ${compass(334, 440)}
      ${vignette}
    `, '0 0 360 460'),

    theater: svg(`
      <defs>
        ${fpBaseDefs}
        ${pat('th-stage', 40, 10, '<rect width="40" height="10" fill="#7a5634"/><path d="M0 10h40M22 0v10" stroke="#5a3d24" stroke-width="0.6"/>')}
        ${pat('th-rose', 12, 12, '<rect width="12" height="12" fill="#4a2630"/><circle cx="6" cy="6" r="2" fill="none" stroke="#7a4050" stroke-width="0.6"/>')}
        ${pat('th-concrete', 18, 18, '<rect width="18" height="18" fill="#45423d"/><circle cx="4" cy="5" r="0.7" fill="#5a5750"/><circle cx="13" cy="12" r="0.9" fill="#3a3833"/><path d="M0 18h18" stroke="#3a3833" stroke-width="0.5"/>')}
        ${pat('th-rubber', 8, 8, '<rect width="8" height="8" fill="#26282b"/><circle cx="4" cy="4" r="1.2" fill="#323539"/>')}
        ${pat('th-marble', 20, 20, '<rect width="20" height="20" fill="#8c8270"/><path d="M0 0h10v10H0zM10 10h10v10H10z" fill="#6e6656"/>', ' patternTransform="rotate(45)"')}
        <radialGradient id="th-spot"><stop offset="0" stop-color="#fff1c8" stop-opacity="0.3"/><stop offset="1" stop-color="#fff1c8" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="360" height="460" fill="#16120e"/>
      <rect width="360" height="460" fill="url(#fp-grid)"/>
      <rect x="26" y="26" width="320" height="420" fill="#000" opacity="0.4"/>

      <rect x="20" y="20" width="60" height="130" fill="url(#th-rose)"/>
      <rect x="80" y="20" width="260" height="50" fill="url(#th-concrete)"/>
      <rect x="110" y="70" width="190" height="130" fill="url(#th-stage)"/>
      <rect x="110" y="70" width="152" height="8" fill="#5e1717"/><rect x="286" y="70" width="14" height="8" fill="#5e1717"/>
      <rect x="80" y="70" width="30" height="310" fill="url(#fp-plank)"/>
      <rect x="110" y="200" width="190" height="50" fill="url(#fp-plank)"/>
      <rect x="114" y="216" width="182" height="18" fill="url(#fp-carpet)" stroke="#b08a4a" stroke-width="0.7"/>
      <rect x="110" y="250" width="110" height="90" fill="#1d1513"/><rect x="110" y="340" width="90" height="40" fill="#1d1513"/>
      ${Array.from({ length: 10 }, (_, r) => 258 + r * 12).map((y) => Array.from({ length: y < 334 ? 10 : 8 }, (_, c) => 116 + c * 10)
        .map((x) => `<rect x="${x}" y="${y}" width="8" height="7" rx="1.5" fill="#4a1c1c" stroke="#2a0e0e" stroke-width="0.6"/>`).join('')).join('')}
      <rect x="300" y="70" width="40" height="180" fill="#3a2a1e"/>
      ${Array.from({ length: 22 }, (_, i) => `<path d="M302 ${76 + i * 8}h36" stroke="#20160f" stroke-width="1"/>`).join('')}
      <rect x="220" y="250" width="120" height="80" fill="url(#th-rubber)"/>
      <rect x="225" y="255" width="110" height="70" fill="none" stroke="#8aa0b8" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.6"/>
      <rect x="220" y="330" width="120" height="10" fill="#0f0c0a"/>
      <rect x="200" y="340" width="140" height="100" fill="url(#th-marble)"/>
      <rect x="80" y="380" width="120" height="60" fill="url(#th-marble)"/>
      <rect x="20" y="150" width="60" height="290" fill="#0f0c0a"/>
      <circle cx="205" cy="135" r="60" fill="url(#th-spot)"/>
      ${lamp(50, 85, 40)}${lamp(210, 45, 50)}${lamp(280, 290, 45)}${lamp(270, 395, 55)}${lamp(140, 410, 40)}

      <path d="M20 20H340V440H20Z M80 20V440 M20 150H80 M110 70V200 M110 250V380 M110 380H200 M300 70V250 M220 250H300 M220 250V330 M220 330H340 M200 340V440 M200 340H340" fill="none" stroke="#130e0a" stroke-width="7"/>
      <path d="M20 20H340V440H20Z M80 20V440 M20 150H80 M110 70V200 M110 250V380 M110 380H200 M300 70V250 M220 250H300 M220 250V330 M220 330H340 M200 340V440 M200 340H340" fill="none" stroke="#8c7149" stroke-width="1.2"/>
      ${vdoor(80, 30, -1)}${vdoor(200, 396, 1)}${hdoor(128, 440, -1)}
      ${win(337, 360, 6, 60)}

      ${fpLabel(50, 96, '분장실', 11)}${fpLabel(210, 42, '무대 뒤', 11)}${fpLabel(205, 140, '무대')}
      ${fpLabel(320, 160, '계단', 9)}${fpLabel(280, 286, '조정실', 11)}${fpLabel(280, 300, '위층', 8)}
      ${fpLabel(275, 392, '로비', 11)}${fpLabel(140, 455, '출입구', 9)}
      ${compass(330, 451)}
      ${vignette}
    `, '0 0 360 460'),

    lighthouse: svg(`
      <defs>
        ${fpBaseDefs}
        ${pat('is-sea', 40, 20, '<rect width="40" height="20" fill="#0f1f2b"/><path d="M0 12q5-4 10 0t10 0t10 0t10 0" fill="none" stroke="#24435a" stroke-width="0.8"/>')}
        ${pat('is-grass', 14, 14, '<rect width="14" height="14" fill="#2f3a2a"/><path d="M3 9l1-3M9 4l1-3M11 12l1-3" stroke="#455438" stroke-width="0.8"/>')}
        ${pat('is-rock', 16, 16, '<rect width="16" height="16" fill="#3d3a35"/><circle cx="5" cy="5" r="2.5" fill="#4a4640"/><circle cx="12" cy="11" r="2" fill="#35322d"/>')}
        ${pat('is-path', 12, 12, '<rect width="12" height="12" fill="#6b5b45"/><circle cx="4" cy="4" r="2.4" fill="#7d6b52"/><circle cx="10" cy="9" r="2" fill="#5e5040"/>')}
        ${pat('is-tin', 6, 6, '<rect width="6" height="6" fill="#55606a"/><path d="M0 0v6" stroke="#3e474f" stroke-width="1.2"/>')}
        ${pat('is-tile', 10, 6, '<rect width="10" height="6" fill="#2e3440"/><path d="M0 6q5-6 10 0" fill="none" stroke="#4a5262" stroke-width="0.8"/>')}
        ${pat('is-red', 8, 8, '<rect width="8" height="8" fill="#6a3328"/><path d="M0 8h8" stroke="#4e2219" stroke-width="0.8"/>')}
        ${pat('is-wood', 8, 40, '<rect width="8" height="40" fill="#5a4330"/><path d="M8 0v40" stroke="#3a2a1d" stroke-width="0.8"/>')}
      </defs>
      <rect width="360" height="460" fill="url(#is-sea)"/>
      <path d="M60 130Q40 110 70 92L118 74Q138 10 180 12Q222 10 242 74L298 96Q334 120 326 170L340 260Q350 330 320 400Q300 440 240 446L120 446Q70 440 54 400L42 300Q30 220 60 130Z"
        fill="url(#is-grass)" stroke="#8aa0a8" stroke-width="1.5" stroke-opacity="0.5"/>
      <ellipse cx="180" cy="58" rx="58" ry="44" fill="url(#is-rock)"/>

      <rect x="164" y="92" width="32" height="350" rx="10" fill="url(#is-path)"/>
      <rect x="118" y="170" width="60" height="20" fill="url(#is-path)"/>
      <rect x="118" y="330" width="60" height="20" fill="url(#is-path)"/>
      <rect x="182" y="180" width="60" height="20" fill="url(#is-path)"/>
      <rect x="182" y="335" width="60" height="20" fill="url(#is-path)"/>

      <rect x="60" y="305" width="70" height="80" fill="url(#is-wood)" stroke="#2a1f16" stroke-width="1.5"/>
      <rect x="6" y="330" width="56" height="20" fill="url(#is-wood)" stroke="#2a1f16" stroke-width="1.5"/>
      <path d="M10 330v-4M26 330v-4M42 330v-4M10 354v-4M26 354v-4M42 354v-4" stroke="#2a1f16" stroke-width="3"/>

      <rect x="36" y="146" width="100" height="80" fill="#000" opacity="0.4"/>
      <rect x="30" y="140" width="100" height="80" fill="url(#is-tin)" stroke="#1c2024" stroke-width="2"/>
      <path d="M30 180H130" stroke="#2a3036" stroke-width="2"/>
      <rect x="236" y="156" width="100" height="80" fill="#000" opacity="0.4"/>
      <rect x="230" y="150" width="100" height="80" fill="url(#is-tile)" stroke="#15181e" stroke-width="2"/>
      <path d="M230 150L255 190H305L330 150M230 230L255 190M330 230L305 190" fill="none" stroke="#5a6272" stroke-width="1.5"/>
      <rect x="236" y="306" width="100" height="90" fill="#000" opacity="0.4"/>
      <rect x="230" y="300" width="100" height="90" fill="url(#is-red)" stroke="#2a120d" stroke-width="2"/>
      <path d="M230 345H330" stroke="#3e1810" stroke-width="2"/>

      <circle cx="180" cy="58" r="24" fill="#e8e2d0" stroke="#2a2420" stroke-width="2"/>
      <circle cx="180" cy="58" r="17" fill="none" stroke="#9a2a24" stroke-width="5"/>
      <circle cx="180" cy="58" r="9" fill="#3a3530" stroke="#1a1714" stroke-width="1"/>
      ${[[70, 110], [300, 130], [320, 250], [60, 260], [100, 420], [300, 420], [205, 260], [150, 410]]
        .map(([x, y]) => `<circle cx="${x + 2}" cy="${y + 3}" r="9" fill="#000" opacity="0.35"/><circle cx="${x}" cy="${y}" r="9" fill="#1f2a1e" stroke="#2c3a2a" stroke-width="1.5"/>`).join('')}
      ${lamp(80, 180, 50)}${lamp(280, 190, 50)}${lamp(280, 345, 55)}${lamp(95, 345, 50)}

      ${fpLabel(236, 44, '등대')}${fpLabel(80, 136, '해녀 작업장', 11)}${fpLabel(280, 146, '이장 집', 11)}
      ${fpLabel(280, 296, '민박', 11)}${fpLabel(95, 300, '선착장', 11)}${fpLabel(180, 455, '마을 어귀', 9)}
      ${compass(334, 440)}
      ${vignette}
    `, '0 0 360 460'),

    train: svg(`
      <defs>
        ${fpBaseDefs}
        ${pat('tr-snow', 24, 24, '<rect width="24" height="24" fill="#c9d2dc"/><circle cx="5" cy="6" r="1.4" fill="#e8eef4"/><circle cx="17" cy="15" r="1.1" fill="#aab6c2"/>')}
        ${pat('tr-board', 8, 30, '<rect width="8" height="30" fill="#4a3a2c"/><path d="M8 0v30" stroke="#2e241b" stroke-width="0.8"/>')}
        ${pat('tr-cloth', 12, 12, '<rect width="12" height="12" fill="#5a2a2c"/><path d="M0 0h6v6H0zM6 6h6v6H6z" fill="#64302f"/>')}
        ${pat('tr-steel', 10, 10, '<rect width="10" height="10" fill="#3a3a3e"/><circle cx="5" cy="5" r="1" fill="#4c4c52"/>')}
      </defs>
      <rect width="360" height="460" fill="url(#tr-snow)"/>
      <rect x="70" width="10" height="460" fill="#6a6058"/><rect x="290" width="10" height="460" fill="#6a6058"/>
      ${Array.from({ length: 24 }, (_, i) => `<rect x="62" y="${i * 20 + 4}" width="246" height="6" fill="#7a6a58" opacity="0.5"/>`).join('')}
      <rect x="96" y="26" width="190" height="420" fill="#000" opacity="0.35"/>

      <rect x="90" y="20" width="190" height="86" fill="url(#tr-board)"/>
      <rect x="90" y="116" width="190" height="80" fill="url(#tr-steel)"/>
      <rect x="90" y="206" width="190" height="134" fill="url(#fp-plank)"/>
      <rect x="90" y="350" width="190" height="90" fill="url(#tr-cloth)"/>
      <rect x="94" y="116" width="36" height="324" fill="url(#fp-plank)"/>
      <rect x="102" y="210" width="20" height="126" fill="url(#fp-carpet)" stroke="#b08a4a" stroke-width="0.7"/>
      <rect x="102" y="354" width="20" height="82" fill="url(#fp-carpet)" stroke="#b08a4a" stroke-width="0.7"/>
      <rect x="100" y="106" width="24" height="10" fill="#2b2018"/><rect x="100" y="196" width="24" height="10" fill="#2b2018"/><rect x="100" y="340" width="24" height="10" fill="#2b2018"/>
      ${lamp(200, 62, 50)}${lamp(200, 156, 45)}${lamp(200, 277, 40)}${lamp(200, 395, 55)}${lamp(112, 270, 40)}

      <path d="M90 20H280V106H90Z M90 116H280V196H90Z M90 206H280V340H90Z M90 350H280V440H90Z M130 116V196 M130 206V340 M130 350V440 M130 255H280 M130 298H280" fill="none" stroke="#130e0a" stroke-width="7"/>
      <path d="M90 20H280V106H90Z M90 116H280V196H90Z M90 206H280V340H90Z M90 350H280V440H90Z M130 116V196 M130 206V340 M130 350V440 M130 255H280 M130 298H280" fill="none" stroke="#8c7149" stroke-width="1.2"/>
      ${vdoor(130, 144, 1)}${vdoor(130, 265, 1)}${vdoor(130, 307, 1)}${vdoor(130, 383, 1)}
      <rect x="106" y="16" width="24" height="8" fill="#2b2018"/>
      ${win(277, 40, 6, 40)}${win(277, 136, 6, 40)}${win(277, 216, 6, 30)}${win(277, 262, 6, 30)}${win(277, 305, 6, 30)}${win(277, 365, 6, 60)}
      ${win(87, 240, 6, 60)}${win(87, 370, 6, 50)}

      ${fpLabel(200, 66, '화물칸', 11)}${fpLabel(205, 160, '승무원실', 11)}
      ${fpLabel(205, 237, '2호', 9)}${fpLabel(205, 281, '3호 객실', 11)}${fpLabel(205, 323, '4호', 9)}
      ${fpLabel(205, 399, '식당칸', 11)}${fpLabel(48, 276, '침대칸', 10)}${fpLabel(48, 290, '복도', 10)}
      ${compass(334, 440)}
      ${vignette}
    `, '0 0 360 460'),

    pageant: svg(`
      <defs>
        ${fpBaseDefs}
        ${pat('pg-stage', 20, 20, '<rect width="20" height="20" fill="#232a44"/><path d="M0 20h20M20 0v20" stroke="#323b5c" stroke-width="0.6"/>')}
        ${pat('pg-marble', 16, 16, '<rect width="16" height="16" fill="#2c2a2e"/><path d="M0 12q6-6 16-2" fill="none" stroke="#3e3b40" stroke-width="0.6"/>')}
        ${pat('pg-rose', 12, 12, '<rect width="12" height="12" fill="#5a3a44"/><circle cx="6" cy="6" r="1.2" fill="#6e4a54"/>')}
        ${pat('pg-tile', 14, 14, '<rect width="14" height="14" fill="#6b6058"/><path d="M0 0h14M0 0v14" stroke="#564c45" stroke-width="0.6"/>')}
      </defs>
      <rect width="360" height="460" fill="#16120e"/>
      <rect width="360" height="460" fill="url(#fp-grid)"/>
      <rect x="26" y="26" width="320" height="410" fill="#000" opacity="0.4"/>

      <rect x="20" y="20" width="320" height="140" fill="url(#pg-stage)"/>
      <rect x="110" y="30" width="140" height="50" fill="#3a3250" stroke="#b08a4a" stroke-width="0.8"/>
      <rect x="165" y="80" width="30" height="60" fill="#3a3250" stroke="#b08a4a" stroke-width="0.8"/>
      <rect x="20" y="180" width="130" height="120" fill="url(#pg-rose)"/>
      <rect x="20" y="310" width="130" height="110" fill="url(#pg-tile)"/>
      <rect x="210" y="180" width="130" height="120" fill="url(#pg-marble)"/>
      <rect x="210" y="310" width="130" height="110" fill="url(#pg-rose)"/>
      <rect x="160" y="160" width="40" height="280" fill="url(#fp-plank)"/>
      <rect x="170" y="166" width="20" height="270" fill="url(#fp-carpet)" stroke="#b08a4a" stroke-width="0.7"/>
      ${lamp(180, 90, 70)}${lamp(85, 240, 45)}${lamp(275, 240, 45)}${lamp(85, 365, 45)}${lamp(275, 365, 45)}

      <path d="M20 20H340V160H20Z M20 180H150V300H20Z M20 310H150V420H20Z M210 180H340V300H210Z M210 310H340V420H210Z" fill="none" stroke="#130e0a" stroke-width="7"/>
      <path d="M20 20H340V160H20Z M20 180H150V300H20Z M20 310H150V420H20Z M210 180H340V300H210Z M210 310H340V420H210Z" fill="none" stroke="#8c7149" stroke-width="1.2"/>
      <rect x="166" y="156" width="28" height="8" fill="#2b2018"/>
      ${vdoor(150, 233, 1)}${vdoor(150, 353, 1)}${vdoor(210, 233, -1)}${vdoor(210, 353, -1)}
      ${win(17, 210, 6, 60)}${win(17, 335, 6, 60)}${win(337, 210, 6, 60)}${win(337, 335, 6, 60)}

      ${fpLabel(180, 118, '연회장 무대')}${fpLabel(85, 244, '피해자 대기실', 10)}${fpLabel(85, 369, '공동 피팅룸', 10)}
      ${fpLabel(275, 244, '대회 사무국', 10)}${fpLabel(275, 369, '전년도 진 대기실', 10)}${fpLabel(180, 452, '호텔 복도', 9)}
      ${compass(334, 440)}
      ${vignette}
    `, '0 0 360 460'),

    photostudio: svg(`
      <defs>
        ${fpBaseDefs}
        ${pat('ps-oak', 30, 10, '<rect width="30" height="10" fill="#5a4630"/><path d="M0 10h30M15 0v10" stroke="#3d2e1f" stroke-width="0.6"/>')}
        ${pat('ps-dark', 10, 10, '<rect width="10" height="10" fill="#3a1918"/><path d="M0 10h10M10 0v10" stroke="#54231f" stroke-width="0.6"/>')}
        ${pat('ps-rug', 12, 12, '<rect width="12" height="12" fill="#2c3f3a"/><path d="M6 2l4 4-4 4-4-4z" fill="none" stroke="#45594f" stroke-width="0.6"/>')}
        ${pat('ps-mat', 20, 10, '<rect width="20" height="10" fill="#6b5d42"/><path d="M0 10h20M20 0v10" stroke="#54492f" stroke-width="0.6"/>')}
        ${pat('ps-yard', 18, 18, '<rect width="18" height="18" fill="#35362a"/><circle cx="5" cy="6" r="1.4" fill="#474837"/><circle cx="13" cy="13" r="1.1" fill="#292a20"/>')}
      </defs>
      <rect width="360" height="460" fill="#16120e"/>
      <rect width="360" height="460" fill="url(#fp-grid)"/>
      <rect x="26" y="26" width="210" height="100" fill="#000" opacity="0.4"/>
      <rect x="26" y="156" width="250" height="280" fill="#000" opacity="0.4"/>

      <rect x="270" y="130" width="70" height="300" fill="url(#ps-yard)"/>
      <path d="M270 210H300V130" fill="none" stroke="#6b5b45" stroke-width="20"/>
      <path d="M340 130V430H270" fill="none" stroke="#5a4a36" stroke-width="2"/>
      <rect x="250" y="20" width="90" height="110" fill="url(#ps-mat)"/>
      <rect x="20" y="20" width="210" height="100" fill="url(#fp-plank)"/>
      <rect x="20" y="150" width="110" height="150" fill="url(#ps-oak)"/>
      <rect x="20" y="300" width="110" height="130" fill="url(#ps-dark)"/>
      <rect x="130" y="150" width="140" height="280" fill="url(#fp-plank)"/>
      <rect x="190" y="250" width="80" height="180" fill="url(#ps-rug)"/>
      <rect x="146" y="196" width="28" height="230" fill="url(#fp-carpet)" stroke="#b08a4a" stroke-width="0.7"/>
      ${steps(132, 154, 6)}${steps(132, 78, 6)}
      ${lamp(75, 225, 60)}${lamp(75, 365, 40)}${lamp(230, 340, 50)}${lamp(125, 70, 80)}${lamp(295, 75, 50)}${lamp(160, 300, 45)}

      <path d="M20 20H230V120H20Z M250 20H340V130H250Z M20 150H270V430H20Z M130 150V430 M190 250V430 M20 300H130 M190 250H270" fill="none" stroke="#130e0a" stroke-width="7"/>
      <path d="M20 20H230V120H20Z M250 20H340V130H250Z M20 150H270V430H20Z M130 150V430 M190 250V430 M20 300H130 M190 250H270" fill="none" stroke="#8c7149" stroke-width="1.2"/>
      <rect x="148" y="116" width="24" height="8" fill="#2b2018"/>
      <path d="M160 124V148" stroke="${fpLine}" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>

      ${vdoor(130, 238, -1)}${vdoor(130, 338, -1)}${vdoor(190, 338, 1)}${vdoor(270, 198, 1)}
      ${hdoor(288, 130, -1)}${hdoor(148, 430, -1)}
      ${win(17, 190, 6, 70)}${win(40, 147, 70, 6)}${win(200, 427, 60, 6)}${win(267, 290, 6, 80)}
      ${win(45, 17, 60, 6)}${win(145, 17, 60, 6)}${win(337, 45, 6, 60)}${win(265, 17, 60, 6)}

      ${fpLabel(75, 215, '촬영실')}${fpLabel(75, 325, '암실')}${fpLabel(230, 300, '전시실')}
      ${fpLabel(125, 56, '2층 수정실')}${fpLabel(295, 70, '별채 화실', 11)}
      ${fpLabel(305, 330, '마당', 9)}${fpLabel(160, 139, '계단', 8)}${fpLabel(160, 448, '정문', 9)}
      ${compass(334, 446)}
      ${vignette}
    `, '0 0 360 460'),
  };

  const detective = `<svg viewBox="0 0 24 24">
    <ellipse cx="12" cy="14" rx="7" ry="6" fill="#3a2e26" stroke="#d5b878" stroke-width="1"/>
    <circle cx="12" cy="11" r="5.5" fill="#2a211b" stroke="#d5b878" stroke-width="1"/>
    <circle cx="12" cy="11" r="2.6" fill="#4a3a2e"/>
    <circle cx="18.5" cy="17" r="2.2" fill="#ffd58a"/>
  </svg>`;

  return { scenes, portrait, icon, candle, lock, floorplan, detective };
})();
