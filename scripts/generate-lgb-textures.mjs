/**
 * Generate hand-drawn style textures for the LGB-CO customized gallery & studio.
 * Front = pencil sketch (grayscale), painted = colored version (hover state).
 * Run: node scripts/generate-lgb-textures.mjs
 */
import sharp from 'sharp';

const PAPER = '#f7f5f0';
const PENCIL = '#4a4a48';
const G = '#E8C872';   // gold
const R = '#C3272B';   // vermilion
const T = '#2E8B8B';   // teal
const INK = '#1f2126'; // ink black

// 简易手绘抖动线
const sketchy = (d, w = 10, c = PENCIL, o = 0.8) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;

function frame(inner, W, H) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${PAPER}"/>
    <rect x="26" y="26" width="${W - 52}" height="${H - 52}" fill="none" stroke="${PENCIL}" stroke-width="6" opacity="0.5" rx="8"/>
    ${inner}
  </svg>`;
}

// ---------- Gallery: 1024x2048 ----------
const GW = 1024, GH = 2048;

// 1) aesthetic-director：调色盘 + 画笔
const aestheticSketch = frame(`
  ${sketchy('M 300 900 C 220 800 240 620 380 570 C 520 520 700 560 740 700 C 780 840 660 980 480 970 C 400 965 340 950 300 900 Z', 12)}
  <circle cx="430" cy="700" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.75"/>
  <circle cx="580" cy="660" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.75"/>
  <circle cx="640" cy="800" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.75"/>
  <circle cx="470" cy="860" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.75"/>
  ${sketchy('M 700 1350 L 900 620', 18)}
  ${sketchy('M 660 1400 L 870 660', 10, PENCIL, 0.5)}
  ${sketchy('M 620 1450 C 560 1520 480 1540 420 1500 C 470 1470 560 1400 620 1450 Z', 12)}
  ${sketchy('M 200 1600 C 350 1560 700 1560 840 1600', 8, PENCIL, 0.5)}
  ${sketchy('M 230 1700 C 380 1660 660 1660 810 1700', 8, PENCIL, 0.4)}
`, GW, GH);

const aestheticPainted = frame(`
  ${sketchy('M 300 900 C 220 800 240 620 380 570 C 520 520 700 560 740 700 C 780 840 660 980 480 970 C 400 965 340 950 300 900 Z', 12, INK, 0.9)}
  <circle cx="430" cy="700" r="34" fill="${R}"/>
  <circle cx="580" cy="660" r="34" fill="${G}"/>
  <circle cx="640" cy="800" r="34" fill="${T}"/>
  <circle cx="470" cy="860" r="34" fill="${G}" opacity="0.7"/>
  ${sketchy('M 700 1350 L 900 620', 18, INK, 0.9)}
  ${sketchy('M 660 1400 L 870 660', 10, G, 0.9)}
  ${sketchy('M 620 1450 C 560 1520 480 1540 420 1500 C 470 1470 560 1400 620 1450 Z', 12, R, 0.85)}
  ${sketchy('M 200 1600 C 350 1560 700 1560 840 1600', 8, T, 0.6)}
  ${sketchy('M 230 1700 C 380 1660 660 1660 810 1700', 8, G, 0.6)}
`, GW, GH);

// 2) AI PV：分镜场记板 + 剑光
const pvSketch = frame(`
  ${sketchy('M 260 620 L 780 620 L 790 860 L 250 850 Z', 12)}
  ${sketchy('M 250 740 L 790 745', 9)}
  ${sketchy('M 340 620 L 380 740 M 480 620 L 510 742 M 620 620 L 645 744', 9, PENCIL, 0.7)}
  ${sketchy('M 380 980 C 560 960 700 980 720 1060 C 735 1130 620 1180 460 1170 C 330 1160 280 1090 300 1030 Z', 11)}
  ${sketchy('M 150 1400 L 880 900', 16)}
  ${sketchy('M 190 1490 L 880 990', 9, PENCIL, 0.5)}
  <circle cx="800" cy="1500" r="16" fill="none" stroke="${PENCIL}" stroke-width="7" opacity="0.7"/>
  <circle cx="240" cy="620" r="14" fill="none" stroke="${PENCIL}" stroke-width="7" opacity="0.7"/>
  ${sketchy('M 820 380 L 860 300 M 880 400 L 940 360', 8, PENCIL, 0.6)}
`, GW, GH);

const pvPainted = frame(`
  ${sketchy('M 260 620 L 780 620 L 790 860 L 250 850 Z', 12, INK, 0.9)}
  ${sketchy('M 250 740 L 790 745', 9, G, 0.9)}
  ${sketchy('M 340 620 L 380 740 M 480 620 L 510 742 M 620 620 L 645 744', 9, R, 0.8)}
  ${sketchy('M 380 980 C 560 960 700 980 720 1060 C 735 1130 620 1180 460 1170 C 330 1160 280 1090 300 1030 Z', 11, INK, 0.85)}
  ${sketchy('M 150 1400 L 880 900', 16, INK, 0.95)}
  ${sketchy('M 190 1490 L 880 990', 9, G, 1)}
  <circle cx="800" cy="1500" r="16" fill="${G}"/>
  <circle cx="240" cy="620" r="14" fill="${R}"/>
  ${sketchy('M 820 380 L 860 300 M 880 400 L 940 360', 8, G, 0.9)}
`, GW, GH);

// 3) THIS 3D WORLD：一点透视走廊 + 门
const worldSketch = frame(`
  ${sketchy('M 120 1800 L 120 420 L 512 220 L 512 1780 Z', 11)}
  ${sketchy('M 904 1800 L 904 420 L 512 220', 11)}
  ${sketchy('M 120 420 L 904 420', 9, PENCIL, 0.6)}
  ${sketchy('M 400 1250 L 400 780 L 624 780 L 624 1250 Z', 12)}
  <circle cx="585" cy="1020" r="14" fill="none" stroke="${PENCIL}" stroke-width="8" opacity="0.8"/>
  ${sketchy('M 640 900 L 760 940 L 760 1220 L 640 1240 Z', 9, PENCIL, 0.55)}
  ${sketchy('M 160 760 L 360 800 L 360 1020 L 160 990 Z', 9, PENCIL, 0.55)}
  ${sketchy('M 140 300 L 890 300', 7, PENCIL, 0.45)}
  <circle cx="512" cy="300" r="26" fill="none" stroke="${PENCIL}" stroke-width="8" opacity="0.6"/>
`, GW, GH);

const worldPainted = frame(`
  ${sketchy('M 120 1800 L 120 420 L 512 220 L 512 1780 Z', 11, INK, 0.9)}
  ${sketchy('M 904 1800 L 904 420 L 512 220', 11, INK, 0.9)}
  ${sketchy('M 120 420 L 904 420', 9, T, 0.7)}
  <rect x="404" y="784" width="216" height="462" fill="${G}" opacity="0.55"/>
  ${sketchy('M 400 1250 L 400 780 L 624 780 L 624 1250 Z', 12, INK, 0.95)}
  <circle cx="585" cy="1020" r="14" fill="${INK}"/>
  ${sketchy('M 640 900 L 760 940 L 760 1220 L 640 1240 Z', 9, R, 0.7)}
  ${sketchy('M 160 760 L 360 800 L 360 1020 L 160 990 Z', 9, T, 0.7)}
  ${sketchy('M 140 300 L 890 300', 7, G, 0.8)}
  <circle cx="512" cy="300" r="26" fill="none" stroke="${G}" stroke-width="8" opacity="0.9"/>
`, GW, GH);

// ---------- Studio phone: 1024x2048 ----------
const PW = 1024, PH = 2048;

const douyinPhone = frame(`
  ${sketchy('M 300 200 L 724 200 C 760 200 772 214 772 250 L 772 1800 C 772 1836 760 1850 724 1850 L 300 1850 C 264 1850 252 1836 252 1800 L 252 250 C 252 214 264 200 300 200 Z', 13)}
  <circle cx="512" cy="1000" r="150" fill="none" stroke="${PENCIL}" stroke-width="12" opacity="0.8"/>
  ${sketchy('M 465 915 L 465 1085 L 610 1000 Z', 11)}
  ${sketchy('M 640 500 C 660 460 700 450 716 470 M 700 560 L 700 720 M 700 560 C 680 585 640 585 630 560', 10)}
  ${sketchy('M 350 1350 C 450 1320 580 1320 680 1350', 9, PENCIL, 0.6)}
  ${sketchy('M 380 1450 C 460 1428 570 1428 650 1450', 8, PENCIL, 0.45)}
  <circle cx="512" cy="1650" r="70" fill="none" stroke="${PENCIL}" stroke-width="11" opacity="0.8"/>
`, PW, PH);

const douyinPhonePainted = frame(`
  ${sketchy('M 300 200 L 724 200 C 760 200 772 214 772 250 L 772 1800 C 772 1836 760 1850 724 1850 L 300 1850 C 264 1850 252 1836 252 1800 L 252 250 C 252 214 264 200 300 200 Z', 13, INK, 0.9)}
  <circle cx="512" cy="1000" r="150" fill="${R}" opacity="0.85"/>
  ${sketchy('M 465 915 L 465 1085 L 610 1000 Z', 11, '#ffffff', 1)}
  ${sketchy('M 640 500 C 660 460 700 450 716 470 M 700 560 L 700 720 M 700 560 C 680 585 640 585 630 560', 10, T, 0.9)}
  ${sketchy('M 350 1350 C 450 1320 580 1320 680 1350', 9, '#57606a', 0.7)}
  ${sketchy('M 380 1450 C 460 1428 570 1428 650 1450', 8, '#57606a', 0.5)}
  <circle cx="512" cy="1650" r="70" fill="${G}" opacity="0.9"/>
`, PW, PH);

const pvPhone = frame(`
  ${sketchy('M 300 200 L 724 200 C 760 200 772 214 772 250 L 772 1800 C 772 1836 760 1850 724 1850 L 300 1850 C 264 1850 252 1836 252 1800 L 252 250 C 252 214 264 200 300 200 Z', 13)}
  ${sketchy('M 330 380 L 694 380 L 694 560 L 330 560 Z', 10)}
  ${sketchy('M 415 380 L 415 560 M 515 380 L 515 560 M 612 380 L 612 560', 7, PENCIL, 0.55)}
  ${sketchy('M 250 1050 L 780 780', 15)}
  ${sketchy('M 280 1150 L 790 880', 8, PENCIL, 0.5)}
  <circle cx="700" cy="1300" r="20" fill="none" stroke="${PENCIL}" stroke-width="8" opacity="0.7"/>
  <circle cx="330" cy="1390" r="14" fill="none" stroke="${PENCIL}" stroke-width="8" opacity="0.7"/>
  ${sketchy('M 400 1600 C 480 1570 560 1570 640 1600', 9, PENCIL, 0.6)}
`, PW, PH);

const pvPhonePainted = frame(`
  ${sketchy('M 300 200 L 724 200 C 760 200 772 214 772 250 L 772 1800 C 772 1836 760 1850 724 1850 L 300 1850 C 264 1850 252 1836 252 1800 L 252 250 C 252 214 264 200 300 200 Z', 13, INK, 0.9)}
  <rect x="330" y="380" width="364" height="180" fill="${INK}" opacity="0.9"/>
  ${sketchy('M 415 380 L 415 560 M 515 380 L 515 560 M 612 380 L 612 560', 7, G, 0.8)}
  ${sketchy('M 250 1050 L 780 780', 15, INK, 0.95)}
  ${sketchy('M 280 1150 L 790 880', 8, G, 1)}
  <circle cx="700" cy="1300" r="20" fill="${R}"/>
  <circle cx="330" cy="1390" r="14" fill="${G}"/>
  ${sketchy('M 400 1600 C 480 1570 560 1570 640 1600', 9, T, 0.7)}
`, PW, PH);

// ---------- Studio monitor: 1024x512 ----------
const MW = 1024, MH = 512;

const githubMonitor = frame(`
  ${sketchy('M 150 80 L 874 80 C 896 80 906 92 906 112 L 906 380 C 906 400 896 412 874 412 L 150 412 C 128 412 118 400 118 380 L 118 112 C 118 92 128 80 150 80 Z', 11)}
  <circle cx="300" cy="200" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.8"/>
  <circle cx="520" cy="150" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.8"/>
  <circle cx="520" cy="290" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.8"/>
  <circle cx="740" cy="220" r="34" fill="none" stroke="${PENCIL}" stroke-width="9" opacity="0.8"/>
  ${sketchy('M 334 200 C 420 200 440 155 486 152', 9)}
  ${sketchy('M 334 210 C 420 215 440 270 486 288', 9)}
  ${sketchy('M 554 160 C 640 170 650 205 706 215', 9)}
  ${sketchy('M 554 292 C 640 280 650 240 706 228', 9)}
  ${sketchy('M 118 460 L 906 460', 12)}
  ${sketchy('M 430 462 L 430 490 M 594 462 L 594 490', 11)}
`, MW, MH);

const githubMonitorPainted = frame(`
  ${sketchy('M 150 80 L 874 80 C 896 80 906 92 906 112 L 906 380 C 906 400 896 412 874 412 L 150 412 C 128 412 118 400 118 380 L 118 112 C 118 92 128 80 150 80 Z', 11, INK, 0.9)}
  <circle cx="300" cy="200" r="34" fill="${R}"/>
  <circle cx="520" cy="150" r="34" fill="${T}"/>
  <circle cx="520" cy="290" r="34" fill="${G}"/>
  <circle cx="740" cy="220" r="34" fill="${INK}"/>
  ${sketchy('M 334 200 C 420 200 440 155 486 152', 9, '#57606a', 0.9)}
  ${sketchy('M 334 210 C 420 215 440 270 486 288', 9, '#57606a', 0.9)}
  ${sketchy('M 554 160 C 640 170 650 205 706 215', 9, '#57606a', 0.9)}
  ${sketchy('M 554 292 C 640 280 650 240 706 228', 9, '#57606a', 0.9)}
  ${sketchy('M 118 460 L 906 460', 12, INK, 0.9)}
  ${sketchy('M 430 462 L 430 490 M 594 462 L 594 490', 11, INK, 0.9)}
`, MW, MH);

const out = 'public/textures';
const jobs = [
  [aestheticSketch, `${out}/gallery/lgb_aesthetic.webp`],
  [aestheticPainted, `${out}/gallery/lgb_aesthetic_painted.webp`],
  [pvSketch, `${out}/gallery/lgb_pv.webp`],
  [pvPainted, `${out}/gallery/lgb_pv_painted.webp`],
  [worldSketch, `${out}/gallery/lgb_world.webp`],
  [worldPainted, `${out}/gallery/lgb_world_painted.webp`],
  [douyinPhone, `${out}/studio/phonefront_lgb_douyin.webp`],
  [douyinPhonePainted, `${out}/studio/phonefront_lgb_douyin_painted.webp`],
  [pvPhone, `${out}/studio/phonefront_lgb_pv.webp`],
  [pvPhonePainted, `${out}/studio/phonefront_lgb_pv_painted.webp`],
  [githubMonitor, `${out}/studio/monitorfront_lgb_github.webp`],
  [githubMonitorPainted, `${out}/studio/monitorfront_lgb_github_painted.webp`],
];

for (const [svg, file] of jobs) {
  await sharp(Buffer.from(svg)).webp({ quality: 85 }).toFile(file);
  console.log('✓', file);
}
console.log('done:', jobs.length, 'textures');
