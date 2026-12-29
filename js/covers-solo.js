/* Banner covers with one large browser screen and free space on the right for the overlay.
   ASolo(name, key) returns the cover SVG for that project. */
window.ASolo = function (name, key) {
  const k = key || 'a';
  const T = (x, y, s, w, c, t, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${c}" font-family="Inter Tight,sans-serif" ${extra}>${t}</text>`;
  const D = {
    'Pet R Pals': ['ps', '#E6EDD8', '#B7C6A6', '#F2F0E3', '#304F50', 'pet-r-pals', 'anushka-j24.github.io/portfolio/pet-r-pals', 'Live website', '#7BE0A0'],
    'Halden Estates': ['hs', '#0B1F3F', '#1C3F73', '#F5F1E8', '#0B1F3F', 'halden', 'Halden Estates · homepage', 'Homepage ready', '#C9A35B'],
    'Yearbloom': ['ys', '#EFE7FB', '#F9DCEB', '#FFFFFF', '#33235C', 'yearbloom', 'anushka-j24.github.io/portfolio/yearbloom', 'Live website', '#7BE0A0'],
    'Tiffin': ['ts', '#A9E4DC', '#C4E8A8', '#FFF3D2', '#2A1206', 'tiffin', 'anushka-j24.github.io/portfolio/tiffin', 'Live website', '#7BE0A0']
  }[name];
  if (!D) return '';
  const [id, bg1, bg2, bar, ink, img, url, badge, dot] = D, pill = name === 'Halden Estates' ? '#C9A35B' : ink;
  const X = 90, Y = 150, W = 860, BH = 44, IH = Math.round(W * .625);
  return `<svg viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img"><defs>
    <linearGradient id="${id}g${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient>
    <filter id="${id}s${k}" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="28" stdDeviation="28" flood-color="#000" flood-opacity=".28"/></filter>
    <clipPath id="${id}d${k}"><path d="M${X} ${Y + BH}H${X + W}V${Y + BH + IH - 22}a22 22 0 0 1-22 22H${X + 22}a22 22 0 0 1-22-22z"/></clipPath></defs>
    <rect width="1600" height="1000" fill="url(#${id}g${k})"/>
    <g filter="url(#${id}s${k})"><rect x="${X}" y="${Y}" width="${W}" height="${BH + IH}" rx="22" fill="${bar}"/></g>
    <circle cx="${X + 32}" cy="${Y + 22}" r="7" fill="${ink}" opacity=".25"/><circle cx="${X + 56}" cy="${Y + 22}" r="7" fill="${ink}" opacity=".25"/><circle cx="${X + 80}" cy="${Y + 22}" r="7" fill="${ink}" opacity=".25"/>
    <rect x="${X + W / 2 - 200}" y="${Y + 10}" width="400" height="24" rx="12" fill="${ink}" opacity=".08"/><text x="${X + W / 2}" y="${Y + 27}" font-size="13" font-weight="500" fill="${ink}" opacity=".7" text-anchor="middle" font-family="Inter Tight,sans-serif">${url}</text>
    <image href="assets/work/${img}-alt.jpg" x="${X}" y="${Y + BH}" width="${W}" height="${IH}" preserveAspectRatio="xMidYMin slice" clip-path="url(#${id}d${k})"/>
    <rect x="${X}" y="${Y + BH + IH + 40}" width="${badge.length * 10 + 76}" height="50" rx="25" fill="${name === 'Halden Estates' ? '#071429' : ink}"/><circle cx="${X + 28}" cy="${Y + BH + IH + 65}" r="7" fill="${dot}"/>${T(X + 46, Y + BH + IH + 71, 17, 700, '#fff', badge)}
  </svg>`;
};
