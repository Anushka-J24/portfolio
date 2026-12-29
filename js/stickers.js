/* Small looping animations for each project, shown as a sticker on its banner.
   AStickers(name) returns the sticker's HTML, or '' for a project without one. */
(function () {
  const css = `
.stk{position:absolute;right:31%;bottom:3%;z-index:3;width:clamp(64px,11%,160px);aspect-ratio:1;border-radius:24%;background:#fff;
  box-shadow:0 24px 50px -22px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.04);display:grid;place-items:center;overflow:hidden;pointer-events:none;
  transform:rotate(4deg);animation:stkFloat 5s ease-in-out infinite}
.stk svg{width:100%;height:100%;display:block;overflow:visible}
.stk .ball,.stk .dog,.stk .cat,.stk .tail,.stk .ctail,.stk .paw,.stk .tw,.stk .br,.stk .win,.stk .moon,.stk .pt,.stk .fl,.stk .ctr,.stk .lid,.stk .tin,.stk .spark{transform-box:fill-box}
@keyframes stkFloat{0%,100%{transform:rotate(4deg) translateY(0)}50%{transform:rotate(1deg) translateY(-6px)}}
.stk.navy{background:#0B1F3F}
.stk.mint{background:#FFF3D2}
.stk.lilac{background:linear-gradient(160deg,#f6efff,#fde6f2)}
.stk.sage{background:#F2F0E3}
@media (prefers-reduced-motion:reduce){.stk,.stk *{animation:none!important}}

/* Pet R Pals: a dog and a cat playing catch */
.stk .ball{animation:pBall 2.4s cubic-bezier(.45,0,.55,1) infinite}
@keyframes pBall{0%{transform:translate(0,0)}25%{transform:translate(19px,-46px)}50%{transform:translate(38px,0)}75%{transform:translate(19px,-46px)}100%{transform:translate(0,0)}}
.stk .dog{transform-origin:50% 100%;animation:pDog 2.4s ease-in-out infinite}
@keyframes pDog{0%,8%{transform:translateY(0) scaleY(.94)}14%{transform:translateY(-9px) scaleY(1.03)}24%,92%{transform:translateY(0) scaleY(1)}100%{transform:translateY(0) scaleY(.94)}}
.stk .cat{transform-origin:50% 100%;animation:pCat 2.4s ease-in-out infinite}
@keyframes pCat{0%,40%{transform:translateY(0)}50%{transform:translateY(-3px) scaleY(.94)}58%{transform:translateY(-10px) scaleY(1.03)}70%,100%{transform:translateY(0)}}
.stk .tail{transform-origin:100% 100%;animation:pWag .35s ease-in-out infinite alternate}
@keyframes pWag{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
.stk .ctail{transform-origin:0% 100%;animation:pSway 1.2s ease-in-out infinite alternate}
@keyframes pSway{from{transform:rotate(-10deg)}to{transform:rotate(12deg)}}
.stk .paw{transform-origin:50% 100%;animation:pPaw 2.4s ease-in-out infinite}
@keyframes pPaw{0%,42%{transform:rotate(0)}52%{transform:rotate(-40deg)}62%,100%{transform:rotate(0)}}

/* Halden: towers rise, the sky bridge joins them, windows light up */
.stk .tw{transform-origin:50% 100%;animation:hRise 6s cubic-bezier(.2,1,.3,1) infinite}
.stk .tw.r{animation-delay:.15s}
@keyframes hRise{0%{transform:scaleY(0)}18%,88%{transform:scaleY(1)}96%,100%{transform:scaleY(0)}}
.stk .br{transform-origin:0 50%;animation:hBridge 6s cubic-bezier(.2,1,.3,1) infinite}
@keyframes hBridge{0%,18%{transform:scaleX(0)}28%,86%{transform:scaleX(1)}94%,100%{transform:scaleX(0)}}
.stk .win{opacity:0;animation:hWin 6s steps(1) infinite}
@keyframes hWin{0%,30%{opacity:0}34%,86%{opacity:1}90%,100%{opacity:0}}
.stk .win.tw2{animation-name:hWin2}
@keyframes hWin2{0%,40%{opacity:0}44%,60%{opacity:1}62%,68%{opacity:.25}70%,86%{opacity:1}90%,100%{opacity:0}}
.stk .moon{animation:hMoon 6s ease-in-out infinite}
@keyframes hMoon{0%,20%{opacity:0;transform:translateY(6px)}32%,86%{opacity:1;transform:none}94%,100%{opacity:0}}

/* Yearbloom: twelve petals open one month at a time */
.stk .pt{transform-origin:50% 100%;transform-box:fill-box;animation:yPetal 6s cubic-bezier(.2,1.4,.4,1) infinite}
@keyframes yPetal{0%{transform:scale(0) rotate(-30deg);opacity:0}12%,84%{transform:none;opacity:1}94%,100%{transform:scale(0);opacity:0}}
.stk .fl{transform-origin:50% 50%;animation:ySway 6s ease-in-out infinite}
@keyframes ySway{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
.stk .ctr{transform-origin:50% 50%;animation:yCtr 6s cubic-bezier(.2,1.6,.4,1) infinite}
@keyframes yCtr{0%,6%{transform:scale(0)}14%,86%{transform:scale(1)}94%,100%{transform:scale(0)}}

/* Tiffin: the lid pops off and the tins bounce */
.stk .lid{transform-origin:20% 100%;animation:tLid 3.2s cubic-bezier(.3,1.5,.5,1) infinite}
@keyframes tLid{0%,12%{transform:none}26%,64%{transform:translate(-10px,-80px) rotate(-12deg)}80%,100%{transform:none}}
.stk .tin{animation:tTin 3.2s cubic-bezier(.3,1.6,.5,1) infinite}
.stk .tin.b{animation-delay:.12s}.stk .tin.c{animation-delay:.24s}
@keyframes tTin{0%,24%{transform:none}32%{transform:translateY(-40px)}40%,100%{transform:none}}
.stk .spark{opacity:0;transform-origin:50% 50%;animation:tSpark 3.2s ease-out infinite}
.stk .spark.b{animation-delay:.1s}.stk .spark.c{animation-delay:.2s}
@keyframes tSpark{0%,26%{opacity:0;transform:scale(.2)}34%{opacity:1;transform:scale(1)}52%,100%{opacity:0;transform:scale(1.4) translateY(-30px)}}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const pet = `<div class="stk sage" aria-hidden="true"><svg viewBox="0 0 200 200">
    <ellipse cx="100" cy="158" rx="80" ry="8" fill="#D7E2C4"/>
    <g class="dog">
      <path class="tail" d="M28 120 q-14 -8 -12 -26" fill="none" stroke="#E08A4C" stroke-width="7" stroke-linecap="round"/>
      <rect x="34" y="132" width="9" height="24" rx="4.5" fill="#E08A4C"/><rect x="62" y="132" width="9" height="24" rx="4.5" fill="#E08A4C"/>
      <ellipse cx="52" cy="124" rx="28" ry="18" fill="#F2A66A"/>
      <circle cx="78" cy="98" r="19" fill="#F2A66A"/>
      <ellipse cx="68" cy="96" rx="7" ry="13" fill="#D9874A" transform="rotate(18 68 96)"/>
      <ellipse cx="92" cy="104" rx="9" ry="7" fill="#FBD2AE"/><circle cx="98" cy="101" r="3.6" fill="#304F50"/>
      <circle cx="83" cy="92" r="2.8" fill="#304F50"/>
      <path d="M88 110 q4 4 8 1" fill="none" stroke="#304F50" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="cat">
      <path class="ctail" d="M168 132 q20 -6 14 -36" fill="none" stroke="#7E9472" stroke-width="7" stroke-linecap="round"/>
      <rect x="138" y="136" width="8" height="20" rx="4" fill="#7E9472"/><rect x="158" y="136" width="8" height="20" rx="4" fill="#7E9472"/>
      <ellipse cx="152" cy="130" rx="22" ry="15" fill="#A9B99B"/>
      <g class="paw"><rect x="124" y="114" width="8" height="22" rx="4" fill="#A9B99B"/></g>
      <path d="M118 92 l4 -16 l10 10 z M142 86 l10 -10 l2 16 z" fill="#A9B99B"/>
      <circle cx="134" cy="102" r="17" fill="#A9B99B"/>
      <path d="M126 100 q3 -3 6 0 M138 100 q3 -3 6 0" fill="none" stroke="#304F50" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M133 107 l2 2 l2 -2" fill="none" stroke="#304F50" stroke-width="2" stroke-linecap="round"/>
      <path d="M118 108 h-10 M118 112 h-9 M150 108 h10 M150 112 h9" stroke="#304F50" stroke-width="1.2" opacity=".5"/>
    </g>
    <g class="ball"><circle cx="100" cy="146" r="8" fill="#304F50"/><path d="M93 143 q7 5 14 0" fill="none" stroke="#F2F0E3" stroke-width="2"/></g>
  </svg></div>`;

  const win = (x, y, k) => `<rect class="win${k ? ' tw2' : ''}" x="${x}" y="${y}" width="3" height="4" rx=".6" fill="#F3D58E"/>`;
  let wins = '';
  [[23, 52], [23, 64], [33, 46], [33, 70], [23, 80], [69, 26], [69, 40], [79, 22], [79, 52], [69, 62], [79, 74], [69, 84]].forEach(([x, y], i) => wins += win(x, y, i % 3 === 1));
  const halden = `<div class="stk navy" aria-hidden="true"><svg viewBox="0 0 110 110">
    <circle class="moon" cx="24" cy="20" r="6" fill="#F5F1E8" opacity=".9"/>
    <g transform="translate(7 6)">
      <path class="tw" d="M12 35L38 28V92H31.07V37.87L28.47 38.57V92H21.53V40.43L18.93 41.13V92H12Z" fill="#F5F1E8"/>
      <path class="tw r" d="M58 11L84 4V92H77.07V13.87L74.47 14.57V92H67.53V16.43L64.93 17.13V92H58Z" fill="#F5F1E8"/>
      <path class="br" d="M38 54H58V57H38ZM38 60.5H58V63.5H38Z" fill="#C9A35B"/>
      ${wins}
      <rect x="0" y="92" width="96" height="2" rx="1" fill="#C9A35B" opacity=".6"/>
    </g></svg></div>`;

  const P = ['M50 41.5C45.27 37.45 44.38 28 50 28S54.73 37.45 50 41.5Z', 'M50 41.5C44.88 36.8 43.91 25.82 50 25.82S55.12 36.8 50 41.5Z', 'M50 41.5C44.49 36.14 43.44 23.64 50 23.64S55.51 36.14 50 41.5Z', 'M50 41.5C44.1 35.49 42.98 21.45 50 21.45S55.9 35.49 50 41.5Z', 'M50 41.5C43.71 34.83 42.51 19.27 50 19.27S56.29 34.83 50 41.5Z', 'M50 41.5C43.32 34.18 42.05 17.09 50 17.09S56.68 34.18 50 41.5Z', 'M50 41.5C42.93 33.52 41.58 14.91 50 14.91S57.07 33.52 50 41.5Z', 'M50 41.5C42.54 32.87 41.11 12.73 50 12.73S57.46 32.87 50 41.5Z', 'M50 41.5C42.14 32.21 40.65 10.55 50 10.55S57.86 32.21 50 41.5Z', 'M50 41.5C41.75 31.56 40.18 8.36 50 8.36S58.25 31.56 50 41.5Z', 'M50 41.5C41.36 30.9 39.72 6.18 50 6.18S58.64 30.9 50 41.5Z', 'M50 41.5C40.97 30.25 39.25 4 50 4S59.03 30.25 50 41.5Z'];
  const C = ['#ffab86', '#fca397', '#fa9aa8', '#f792b9', '#f188c5', '#e47cca', '#d76fce', '#ca63d3', '#b65ed7', '#9e5edb', '#875de0', '#6f5ce4'];
  const petals = P.map((d, i) => `<g transform="rotate(${15 + i * 30} 50 50)"><path class="pt" style="animation-delay:${(i * .2).toFixed(2)}s" d="${d}" fill="${C[i]}"/></g>`).join('');
  const bloom = `<div class="stk lilac" aria-hidden="true"><svg viewBox="0 0 100 100"><g transform="translate(50 50) scale(.86) translate(-50 -50)"><g class="fl">${petals}</g><circle class="ctr" cx="50" cy="50" r="6.6" fill="#ffc850"/></g></svg></div>`;

  const tiffin = `<div class="stk mint" aria-hidden="true"><svg viewBox="-170 -860 900 900">
    <g class="spark"><circle cx="40" cy="-560" r="22" fill="#D92B1C"/></g><g class="spark b"><path d="M560 -600 l18 36 l40 6 l-29 28 l7 40 l-36 -19 l-36 19 l7 -40 l-29 -28 l40 -6z" fill="#F5B82E"/></g><g class="spark c"><circle cx="300" cy="-640" r="16" fill="#2446D8"/></g>
    <g class="lid"><path d="M18 -522 v-14 q0 -96 140 -108 q122 -9 244 0 q140 12 140 108 v14 q0 26 -26 26 h-472 q-26 0 -26 -26z" fill="#2A1206"/><rect x="225" y="-700" width="110" height="86" rx="43" fill="#2A1206"/></g>
    <g class="tin"><rect x="118" y="-474" width="324" height="146" rx="46" fill="#D92B1C"/></g>
    <g class="tin b"><rect x="118" y="-312" width="324" height="146" rx="46" fill="#12A08A"/></g>
    <g class="tin c"><rect x="118" y="-150" width="324" height="146" rx="46" fill="#2446D8"/></g>
  </svg></div>`;

  const map = { 'Pet R Pals': pet, 'Halden Estates': halden, 'Yearbloom': bloom, 'Tiffin': tiffin };
  window.AStickers = name => map[name] || '';
})();
