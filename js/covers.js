/* Project covers for the four concept brands, drawn as scalable SVG (1600 x 1000).
   ACovers(key) returns [{name, kind, tags, svg}]. key keeps gradient ids unique per copy. */
window.ACovers = function (key) {
  const k = key || 'a';
  const sh = (id, c, o) => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="28" stdDeviation="28" flood-color="${c}" flood-opacity="${o}"/></filter>`;
  const svg = (inner) => `<svg viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img">${inner}</svg>`;
  const T = (x, y, s, w, c, t, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${c}" ${extra}>${t}</text>`;

  /* ---------- Pet R Pals ---------- */
  const teal = '#304F50', sage = '#A9B99B', ivory = '#F2F0E3', soft = '#D7E2C4', warm = '#F2A66A';
  const prod = (x, col, name, cat) => `<rect x="${x}" y="600" width="270" height="230" rx="18" fill="#fff"/>
    <rect x="${x + 85}" y="622" width="100" height="122" rx="16" fill="${col}"/><rect x="${x + 100}" y="660" width="70" height="40" rx="8" fill="${ivory}" opacity=".9"/>
    ${T(x + 24, 785, 19, 700, teal, name, 'font-family="Inter Tight,sans-serif"')}${T(x + 24, 810, 15, 500, teal, cat, 'font-family="Inter Tight,sans-serif" opacity=".55"')}`;
  const row = (y, title, sub, c) => `<rect x="1176" y="${y}" width="258" height="66" rx="18" fill="#fff"/><circle cx="1212" cy="${y + 33}" r="20" fill="${c}"/>
    ${T(1244, y + 30, 16, 700, teal, title)}${T(1244, y + 50, 13, 500, teal, sub, 'opacity=".55"')}`;
  const pet = svg(`<defs><linearGradient id="pg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6EDD8"/><stop offset="1" stop-color="#B7C6A6"/></linearGradient>${sh('ps' + k, teal, .28)}</defs>
    <rect width="1600" height="1000" fill="url(#pg${k})"/><circle cx="1420" cy="120" r="240" fill="${warm}" opacity=".32"/><circle cx="90" cy="960" r="200" fill="${ivory}" opacity=".5"/>
    <g font-family="Inter Tight,sans-serif">
    <g filter="url(#ps${k})"><rect x="110" y="140" width="940" height="720" rx="22" fill="${ivory}"/></g>
    <path d="M110 192V162a22 22 0 0 1 22-22h896a22 22 0 0 1 22 22v30z" fill="#E6E3D1"/><circle cx="142" cy="166" r="7" fill="#C9C5AF"/><circle cx="166" cy="166" r="7" fill="#C9C5AF"/><circle cx="190" cy="166" r="7" fill="#C9C5AF"/>
    <image href="assets/pet-r-pals-symbol.svg" x="148" y="214" width="46" height="46"/>${T(204, 246, 25, 800, teal, 'Pet R Pals')}
    ${T(600, 244, 16, 600, teal, 'Shop', 'opacity=".7"')}${T(664, 244, 16, 600, teal, 'Food', 'opacity=".7"')}${T(728, 244, 16, 600, teal, 'Grooming', 'opacity=".7"')}${T(828, 244, 16, 600, teal, 'About', 'opacity=".7"')}
    <rect x="930" y="222" width="86" height="36" rx="18" fill="${teal}"/>${T(951, 246, 15, 700, ivory, 'Cart')}
    ${T(150, 365, 60, 800, teal, 'Everyday care', 'letter-spacing="-2"')}${T(150, 430, 60, 800, teal, 'for your best pal.', 'letter-spacing="-2"')}
    ${T(150, 478, 19, 500, teal, 'Food, grooming and toys made for happy pets.', 'opacity=".65"')}
    <rect x="150" y="508" width="200" height="56" rx="28" fill="${warm}"/>${T(250, 543, 18, 700, teal, 'Shop the range', 'text-anchor="middle"')}
    <rect x="660" y="290" width="350" height="280" rx="20" fill="${soft}"/><circle cx="835" cy="430" r="112" fill="${sage}" opacity=".55"/><image href="assets/pet-r-pals-symbol.svg" x="755" y="350" width="160" height="160"/>
    ${prod(150, teal, 'Salmon Bites', 'Food')}${prod(440, warm, 'Cloud Wash', 'Grooming')}${prod(730, sage, 'Rope Tug', 'Toys')}
    <g filter="url(#ps${k})"><rect x="1140" y="190" width="330" height="690" rx="52" fill="${teal}"/></g>
    <rect x="1154" y="204" width="302" height="662" rx="40" fill="${ivory}"/><rect x="1255" y="218" width="100" height="26" rx="13" fill="${teal}"/>
    ${T(1178, 298, 22, 800, teal, 'Hi, Milo’s human')}
    <rect x="1176" y="318" width="258" height="152" rx="22" fill="${teal}"/>${T(1198, 354, 14, 500, ivory, 'Next delivery', 'opacity=".7"')}${T(1198, 392, 28, 800, ivory, 'Thu, 2 Jan')}
    <rect x="1198" y="414" width="104" height="34" rx="17" fill="${warm}"/>${T(1250, 437, 14, 700, teal, 'Track', 'text-anchor="middle"')}
    ${row(492, 'Salmon Bites', 'Monthly, 2 packs', soft)}${row(572, 'Cloud Wash', 'Every 6 weeks', '#F7D9BF')}${row(652, 'Vet reminder', 'Luna, 14 Jan', soft)}
    <rect x="1176" y="786" width="258" height="58" rx="29" fill="${teal}"/><circle cx="1230" cy="815" r="6" fill="${ivory}"/><circle cx="1290" cy="815" r="6" fill="${ivory}" opacity=".5"/><circle cx="1350" cy="815" r="6" fill="${ivory}" opacity=".5"/><circle cx="1405" cy="815" r="6" fill="${ivory}" opacity=".5"/>
    </g>`);

  /* ---------- Halden Estates ---------- */
  const navy = '#0B1F3F', mid = '#071429', deep = '#1C3F73', gold = '#C9A35B', iv = '#F5F1E8';
  let rnd = 7; const R = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
  const tower = (x, top, w) => {
    let s = `<rect x="${x}" y="${top}" width="${w}" height="${820 - top}" fill="#21467C"/><rect x="${x + w}" y="${top}" width="62" height="${820 - top}" fill="#122C55"/>`;
    for (let y = top + 22; y < 816; y += 27) {
      s += `<rect x="${x - 8}" y="${y}" width="${w + 8}" height="3" fill="${gold}"/><rect x="${x + 12}" y="${y - 17}" width="${w - 24}" height="11" fill="#163563"/>`;
      if (R() < .42) { const wx = x + 14 + Math.floor(R() * (w - 60)); s += `<rect x="${wx}" y="${y - 17}" width="34" height="11" fill="#F3D58E"/>`; }
      s += `<rect x="${x + w + 8}" y="${y - 15}" width="46" height="9" fill="#0C2140"/>`;
    }
    return s;
  };
  let pod = ''; for (let i = 0; i < 10; i++) pod += `<rect x="${905 + i * 56}" y="848" width="40" height="58" fill="#F3D58E"/>`;
  const hal = svg(`<defs><linearGradient id="hg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="#16325F"/></linearGradient>
    <radialGradient id="hr${k}" cx=".7" cy=".45" r=".5"><stop offset="0" stop-color="#2A5594" stop-opacity=".55"/><stop offset="1" stop-color="#2A5594" stop-opacity="0"/></radialGradient>
    <linearGradient id="hgold${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0D9A0"/><stop offset=".45" stop-color="${gold}"/><stop offset="1" stop-color="#A37C38"/></linearGradient></defs>
    <rect width="1600" height="1000" fill="url(#hg${k})"/><rect width="1600" height="1000" fill="url(#hr${k})"/>
    <rect x="770" y="560" width="90" height="300" fill="#183866" opacity=".8"/><rect x="1500" y="520" width="100" height="340" fill="#183866" opacity=".8"/><rect x="1440" y="640" width="70" height="220" fill="#1B3E70" opacity=".8"/><rect x="820" y="660" width="70" height="200" fill="#1B3E70" opacity=".8"/>
    ${tower(920, 150, 168)}${tower(1230, 270, 168)}
    <rect x="1150" y="470" width="80" height="10" fill="${gold}"/><rect x="1150" y="480" width="80" height="26" fill="#0E2549"/><rect x="1150" y="506" width="80" height="10" fill="${gold}"/>
    <rect x="870" y="820" width="660" height="14" fill="${gold}"/><rect x="885" y="834" width="630" height="90" fill="${navy}"/>${pod}
    <circle cx="840" cy="905" r="80" fill="#0A1A33"/><circle cx="905" cy="925" r="50" fill="#0A1A33"/><circle cx="1560" cy="900" r="90" fill="#0A1A33"/>
    <rect y="924" width="1600" height="76" fill="#050D1D"/>
    <g transform="translate(150 250) scale(.62)"><path d="M0 0L75 22V235H0Z" fill="${iv}"/><path d="M140 38L215 16V235H140Z" fill="${iv}"/><rect x="75" y="117" width="65" height="35" fill="url(#hgold${k})"/></g>
    <g font-family="Manrope,Inter Tight,sans-serif">${T(148, 530, 96, 600, iv, 'HALDEN', 'letter-spacing="10"')}${T(154, 584, 26, 500, gold, 'ESTATES', 'letter-spacing="17"')}
    <rect x="154" y="650" width="64" height="3" fill="${gold}"/>${T(154, 720, 34, 600, iv, 'Zenara Towers')}${T(154, 758, 19, 500, iv, 'Downtown Los Angeles · Twin towers, one sky bridge', 'opacity=".62"')}
    <rect x="154" y="800" width="236" height="58" rx="29" fill="none" stroke="${gold}" stroke-width="2"/>${T(272, 836, 18, 600, iv, 'Explore homes', 'text-anchor="middle"')}</g>`);

  /* ---------- Life planner (name to come) ---------- */
  const ind = '#3D3BD4', ink = '#1D1C29', mu = '#8A89A0';
  const ring = (x, pct, col, label, sub) => {
    const C = 2 * Math.PI * 50;
    return `<rect x="${x}" y="300" width="232" height="224" rx="22" fill="#F6F6FB"/>
      <circle cx="${x + 70}" cy="390" r="50" fill="none" stroke="#E4E4F0" stroke-width="13"/>
      <circle cx="${x + 70}" cy="390" r="50" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(C * pct / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${x + 70} 390)"/>
      ${T(x + 70, 397, 20, 700, ink, pct + '%', 'text-anchor="middle"')}${T(x + 24, 484, 19, 700, ink, label)}${T(x + 24, 508, 14, 500, mu, sub)}`;
  };
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], hs = [[60, 40, 30], [80, 30], [40, 50, 40], [90, 30], [50, 40, 20], [30], [40, 20]], cs = [ind, '#34C38F', '#FF9F6E', '#F5C451'];
  let week = ''; days.forEach((d, i) => { const x = 486 + i * 78; let y = 806; hs[i].forEach((h, j) => { y -= h + 6; week += `<rect x="${x}" y="${y}" width="44" height="${h}" rx="8" fill="${cs[(i + j) % 4]}" opacity="${.85 - j * .12}"/>`; }); week += T(x + 22, 834, 14, 600, mu, d, 'text-anchor="middle"'); });
  const side = ['Overview', 'Professional', 'Personal', 'Health', 'Finance', 'Savings goals'].map((s, i) => (i === 0 ? `<rect x="164" y="${232 + i * 56}" width="212" height="44" rx="12" fill="#E8E8FB"/>` : '') + `<circle cx="190" cy="${254 + i * 56}" r="7" fill="${i === 0 ? ind : '#C9C9DA'}"/>` + T(210, 260 + i * 56, 17, i === 0 ? 700 : 500, i === 0 ? ind : '#55546A', s)).join('');
  const plan = svg(`<defs><linearGradient id="lg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ECEDF8"/><stop offset="1" stop-color="#D9DBF1"/></linearGradient>${sh('ls' + k, '#2B2A6B', .22)}<clipPath id="lc${k}"><rect x="140" y="120" width="1320" height="760" rx="26"/></clipPath></defs>
    <rect width="1600" height="1000" fill="url(#lg${k})"/><circle cx="1480" cy="900" r="260" fill="${ind}" opacity=".08"/><circle cx="110" cy="80" r="180" fill="#FF9F6E" opacity=".14"/>
    <g font-family="Inter Tight,sans-serif"><g filter="url(#ls${k})"><rect x="140" y="120" width="1320" height="760" rx="26" fill="#fff"/></g>
    <g clip-path="url(#lc${k})"><rect x="140" y="120" width="260" height="760" fill="#FAFAFD"/><rect x="399" y="120" width="1" height="760" fill="#ECECF4"/></g>
    <rect x="166" y="160" width="34" height="34" rx="10" fill="${ind}"/>${T(212, 185, 21, 800, ink, 'Plan 2027')}${side}
    <rect x="164" y="800" width="212" height="56" rx="14" fill="${ind}"/>${T(270, 834, 16, 700, '#fff', '+ New goal', 'text-anchor="middle"')}
    ${T(450, 196, 17, 500, mu, 'Good morning')}${T(450, 248, 42, 800, ink, 'Your 2027 at a glance', 'letter-spacing="-1"')}
    <rect x="1250" y="208" width="180" height="48" rx="24" fill="#F2F2F8"/>${T(1340, 238, 15, 600, '#55546A', 'January 2027', 'text-anchor="middle"')}
    ${ring(450, 72, ind, 'Professional', '8 of 11 goals')}${ring(700, 58, '#34C38F', 'Health', '4 workouts a week')}${ring(950, 45, '#FF9F6E', 'Personal', '3 books, 1 trip')}${ring(1200, 64, '#F5C451', 'Savings', 'On track for June')}
    <rect x="450" y="552" width="600" height="300" rx="22" fill="#F6F6FB"/>${T(480, 596, 20, 700, ink, 'This week')}${T(1020, 596, 14, 600, mu, '23 tasks', 'text-anchor="end"')}${week}
    <rect x="1078" y="552" width="354" height="300" rx="22" fill="${ind}"/>${T(1108, 596, 17, 600, '#fff', 'Savings goal', 'opacity=".8"')}${T(1108, 680, 64, 800, '#fff', '64%', 'letter-spacing="-2"')}
    <rect x="1108" y="716" width="294" height="12" rx="6" fill="#fff" opacity=".2"/><rect x="1108" y="716" width="188" height="12" rx="6" fill="#fff"/>${T(1108, 768, 15, 500, '#fff', 'Holiday fund · sample data', 'opacity=".75"')}
    </g>`);

  /* ---------- Travel brand (name to come) ---------- */
  const tink = '#2A2732', coral = '#E2725B';
  const day = (i, t, s, c) => { const y = 316 + i * 104; return `<circle cx="992" cy="${y}" r="9" fill="${coral}"/>${T(1018, y - 4, 14, 700, coral, 'DAY 0' + (i + 1), 'letter-spacing="1.5"')}${T(1018, y + 22, 21, 700, tink, t)}${T(1018, y + 46, 15, 500, '#8D8693', s)}<rect x="1300" y="${y - 30}" width="96" height="72" rx="14" fill="${c}"/>`; };
  const trav = svg(`<defs><linearGradient id="tg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE3C8"/><stop offset=".55" stop-color="#F6A983"/><stop offset="1" stop-color="#E9806A"/></linearGradient>
    <linearGradient id="ts${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E5C8C"/><stop offset="1" stop-color="#22355A"/></linearGradient>${sh('tf' + k, '#5A2A2A', .3)}</defs>
    <rect width="1600" height="1000" fill="url(#tg${k})"/><circle cx="560" cy="600" r="150" fill="#FFF1DC" opacity=".92"/>
    <path d="M0 640L140 520L250 590L400 450L560 600L700 500L860 640Z" fill="#C8665A" opacity=".85"/><path d="M0 660L180 580L330 640L520 540L700 660L860 600L1000 660Z" fill="#8E4A5A"/>
    <rect y="650" width="1600" height="350" fill="url(#ts${k})"/>
    <rect x="480" y="680" width="160" height="6" rx="3" fill="#FFE2BF" opacity=".7"/><rect x="510" y="712" width="100" height="5" rx="2.5" fill="#FFE2BF" opacity=".5"/><rect x="530" y="740" width="60" height="4" rx="2" fill="#FFE2BF" opacity=".35"/>
    <path d="M160 840q120-70 240-20t260 -30" fill="none" stroke="#FFE2BF" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round" opacity=".8"/><circle cx="160" cy="840" r="10" fill="#FFE2BF"/><circle cx="660" cy="790" r="10" fill="#FFE2BF"/>
    <g font-family="Inter Tight,sans-serif">
    <rect x="120" y="120" width="250" height="48" rx="24" fill="#fff" opacity=".85"/>${T(245, 151, 16, 700, tink, 'Your trip, planned', 'text-anchor="middle"')}
    ${T(120, 300, 76, 400, '#fff', 'Seven slow', 'font-family="Instrument Serif,serif" font-style="italic"')}${T(120, 380, 76, 400, '#fff', 'days in Japan.', 'font-family="Instrument Serif,serif" font-style="italic"')}
    <g filter="url(#tf${k})"><rect x="940" y="120" width="500" height="760" rx="30" fill="#FFFBF5"/></g>
    ${T(976, 196, 34, 800, tink, 'Japan in 7 days', 'letter-spacing="-1"')}${T(976, 228, 16, 500, '#8D8693', 'Tokyo · Kyoto · Nara · Spring 2027')}
    <rect x="991" y="320" width="2" height="450" fill="#F1D9CF"/>
    ${day(0, 'Arrive in Tokyo', 'Shibuya at night', '#F6C3A8')}${day(1, 'Old Tokyo', 'Asakusa and a river cruise', '#B9C9E6')}${day(2, 'Train to Kyoto', 'Gion and lantern streets', '#F2B9B0')}${day(3, 'Bamboo and tea', 'Arashiyama, tea ceremony', '#C8D9B9')}${day(4, 'Deer in Nara', 'Day trip by train', '#F5D7A1')}
    <rect x="976" y="806" width="428" height="50" rx="25" fill="${tink}"/>${T(1190, 838, 16, 700, '#fff', 'Book this trip', 'text-anchor="middle"')}
    </g>`);

  return [
    { name: 'Pet R Pals', kind: 'Pet lifestyle brand, USA', tags: 'Brand · E-commerce website · App · Campaigns', svg: pet, bg: '#DCE5CE' },
    { name: 'Halden Estates', kind: 'Real estate developer, Los Angeles', tags: 'Brand · 3D website · Booking app · Lead ads', svg: hal, bg: '#0B1F3F' },
    { name: 'Life planner app', kind: 'SaaS for planning your year · name to come', tags: 'Brand · Website · App', svg: plan, bg: '#E3E5F4' },
    { name: 'Travel brand', kind: 'Itineraries made for you · name to come', tags: 'Brand · Website · Social', svg: trav, bg: '#F6B08E' }
  ];
};
