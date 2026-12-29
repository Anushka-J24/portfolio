/* Overlays that come up from behind the bottom edge of each project banner.
   APeeks(name) returns the overlay's HTML ('' when a project has none).
   The overlay plays when its banner (or a parent) has the class "on". */
(function () {
  const css = `
.pk{position:absolute;inset:0;z-index:2;overflow:hidden;pointer-events:none;border-radius:inherit}
.pk img{display:block;height:100%;width:auto;user-select:none}
.pk .up{position:absolute;bottom:0;transform:translateY(110%)}
.on .pk .up,.pk.on .up{animation:pkUp 1.1s cubic-bezier(.2,1.25,.4,1) forwards}
@keyframes pkUp{to{transform:translateY(0)}}
@media (prefers-reduced-motion:reduce){.pk,.pk *{animation:none!important;transform:none!important;opacity:1!important}}

/* Pet R Pals: Milo and Luna play catch */
.pk-pet .milo{left:41%;height:52%;bottom:-7%;animation-delay:.35s!important}
.pk-pet .luna{left:73%;height:47%;bottom:-6%;animation-delay:.6s!important}
.pk-pet .milo img{transform-origin:50% 90%;animation:pkMilo 4.8s ease-in-out infinite}
.pk-pet .luna img{transform-origin:50% 95%;animation:pkLuna 4.8s ease-in-out infinite}
@keyframes pkMilo{0%{transform:rotate(-5deg) translateY(-3%)}8%{transform:rotate(2deg) translateY(0)}45%{transform:rotate(-1deg)}55%{transform:rotate(3deg) translateY(1%)}100%{transform:rotate(-5deg) translateY(-3%)}}
@keyframes pkLuna{0%{transform:rotate(1deg)}45%{transform:rotate(-1deg) translateY(0)}50%{transform:rotate(5deg) translateY(-4%)}60%{transform:rotate(-2deg) translateY(0)}100%{transform:rotate(1deg)}}
.pk-pet .bx{position:absolute;left:49%;bottom:37%;width:3.6%;aspect-ratio:1;opacity:0;animation:pkBx 2.4s ease-in-out infinite alternate}
.on .pk-pet .bx,.pk-pet.on .bx{opacity:1;transition:opacity .4s 1.4s}
@keyframes pkBx{from{left:49%}to{left:76.5%}}
.pk-pet .by{width:100%;height:100%;animation:pkBy 2.4s cubic-bezier(.45,0,.55,1) infinite}
@keyframes pkBy{0%,100%{transform:translateY(0)}50%{transform:translateY(-300%)}}
.pk-pet .ball{width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 32% 30%,#ffd9b0,#F2A66A 45%,#d9803f);box-shadow:0 10px 18px -8px rgba(0,0,0,.45);position:relative;animation:pkSpin .8s linear infinite}
.pk-pet .ball:after{content:"";position:absolute;inset:18% -6%;border-top:2px solid #F2F0E3;border-bottom:2px solid #F2F0E3;border-radius:50%}
@keyframes pkSpin{to{transform:rotate(360deg)}}

/* Halden: the Zenara scale model rises, gold lights drift up */
.pk-hal .model{right:1%;height:40%;bottom:-3%;animation-delay:.3s!important;filter:drop-shadow(0 18px 30px rgba(201,163,91,.35))}
.pk-hal .model img{animation:pkFloat 6s ease-in-out infinite}
@keyframes pkFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3%)}}
.pk-hal i{position:absolute;bottom:-4%;width:.7%;aspect-ratio:1;border-radius:50%;background:#F3D58E;box-shadow:0 0 12px 3px rgba(243,213,142,.8);opacity:0}
.on .pk-hal i,.pk-hal.on i{animation:pkRise 5s ease-in infinite}
@keyframes pkRise{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-60vh);opacity:0}}

/* Yearbloom: flowers grow from the edge and open petal by petal */
.pk-yb .fl{position:absolute;bottom:-2%;transform-origin:50% 100%}
.pk-yb .fl svg{height:100%;width:auto;overflow:visible;display:block}
.pk-yb .stem{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0)}
.pk-yb .leaf{transform-box:fill-box;transform:scale(0)}
.pk-yb .pt{transform-box:fill-box;transform-origin:50% 100%;transform:scale(0)}
.pk-yb .ctr{transform-box:fill-box;transform-origin:50% 50%;transform:scale(0)}
.on .pk-yb .stem,.pk-yb.on .stem{animation:pkGrow .9s cubic-bezier(.2,1,.3,1) forwards;animation-delay:var(--d)}
.on .pk-yb .leaf,.pk-yb.on .leaf{animation:pkPop .6s cubic-bezier(.2,1.6,.4,1) forwards;animation-delay:calc(var(--d) + .5s)}
.on .pk-yb .pt,.pk-yb.on .pt{animation:pkPop .7s cubic-bezier(.2,1.6,.4,1) forwards}
.on .pk-yb .ctr,.pk-yb.on .ctr{animation:pkPop .6s cubic-bezier(.2,1.8,.4,1) forwards;animation-delay:calc(var(--d) + .7s)}
.on .pk-yb .fl,.pk-yb.on .fl{animation:pkSway 4s ease-in-out infinite;animation-delay:var(--d)}
@keyframes pkGrow{to{transform:scaleY(1)}}
@keyframes pkPop{to{transform:scale(1)}}
@keyframes pkSway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}

/* Tiffin: the three tins bounce up and stack, then breathe open */
.pk-tf .stack{position:absolute;right:2%;bottom:-2%;height:62%;aspect-ratio:740/886}
.pk-tf .t{position:absolute;left:0;width:100%;transform:translateY(160%)}
.pk-tf .t img{width:100%;height:auto}
.pk-tf .t.top{top:0}.pk-tf .t.mid{top:52.1%}.pk-tf .t.bot{top:73.8%}
.on .pk-tf .t,.pk-tf.on .t{animation:pkTin .8s cubic-bezier(.2,1.4,.4,1) forwards,pkOpen 3.2s ease-in-out infinite}
.pk-tf .t.bot{animation-delay:.3s,1.5s!important}.pk-tf .t.mid{animation-delay:.5s,1.5s!important;--o:-8%}.pk-tf .t.top{animation-delay:.7s,1.5s!important;--o:-18%}
@keyframes pkTin{from{transform:translateY(160%)}to{transform:translateY(0)}}
@keyframes pkOpen{0%,100%{translate:0 0}50%{translate:0 var(--o,0)}}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const base = (document.currentScript && document.currentScript.src.replace(/js\/peeks\.js.*$/, '')) || '';
  const A = n => base + 'assets/work/peek/' + n;

  const pet = `<div class="pk pk-pet" aria-hidden="true">
    <div class="up milo"><img src="${A('milo.webp')}" alt=""></div>
    <div class="up luna"><img src="${A('luna.webp')}" alt=""></div>
    <div class="bx"><div class="by"><div class="ball"></div></div></div></div>`;

  let dots = '';
  [[64, 0], [70, 1.2], [78, 2.6], [86, 0.6], [93, 3.4], [97, 1.8], [74, 4.2], [60, 3]].forEach(([x, d]) => dots += `<i style="left:${x}%;animation-delay:${d}s"></i>`);
  const hal = `<div class="pk pk-hal" aria-hidden="true">${dots}<div class="up model"><img src="${A('zenara.webp')}" alt=""></div></div>`;

  const PET = ['M50 41.5C45.27 37.45 44.38 28 50 28S54.73 37.45 50 41.5Z', 'M50 41.5C44.88 36.8 43.91 25.82 50 25.82S55.12 36.8 50 41.5Z', 'M50 41.5C44.49 36.14 43.44 23.64 50 23.64S55.51 36.14 50 41.5Z', 'M50 41.5C44.1 35.49 42.98 21.45 50 21.45S55.9 35.49 50 41.5Z', 'M50 41.5C43.71 34.83 42.51 19.27 50 19.27S56.29 34.83 50 41.5Z', 'M50 41.5C43.32 34.18 42.05 17.09 50 17.09S56.68 34.18 50 41.5Z', 'M50 41.5C42.93 33.52 41.58 14.91 50 14.91S57.07 33.52 50 41.5Z', 'M50 41.5C42.54 32.87 41.11 12.73 50 12.73S57.46 32.87 50 41.5Z', 'M50 41.5C42.14 32.21 40.65 10.55 50 10.55S57.86 32.21 50 41.5Z', 'M50 41.5C41.75 31.56 40.18 8.36 50 8.36S58.25 31.56 50 41.5Z', 'M50 41.5C41.36 30.9 39.72 6.18 50 6.18S58.64 30.9 50 41.5Z', 'M50 41.5C40.97 30.25 39.25 4 50 4S59.03 30.25 50 41.5Z'];
  const COL = ['#ffab86', '#fca397', '#fa9aa8', '#f792b9', '#f188c5', '#e47cca', '#d76fce', '#ca63d3', '#b65ed7', '#9e5edb', '#875de0', '#6f5ce4'];
  const flower = (left, h, d, flip) => {
    const petals = PET.map((p, i) => `<g transform="rotate(${15 + i * 30} 50 50)"><path class="pt" style="animation-delay:calc(var(--d) + ${(0.75 + i * 0.07).toFixed(2)}s)" d="${p}" fill="${COL[i]}"/></g>`).join('');
    return `<div class="fl" style="left:${left}%;height:${h}%;--d:${d}s"><svg viewBox="0 0 100 300">
      <path class="stem" d="M50 300 C${flip ? 62 : 38} 230 ${flip ? 40 : 60} 160 50 92" fill="none" stroke="#5fae8a" stroke-width="5" stroke-linecap="round"/>
      <path class="leaf" d="M50 210 c${flip ? '-' : ''}28 -6 ${flip ? '-' : ''}40 -26 ${flip ? '-' : ''}42 -40 c${flip ? '' : '-'}20 2 ${flip ? '' : '-'}38 18 ${flip ? '' : '-'}42 40z" fill="#7cc7a0"/>
      <g transform="translate(0 12)">${petals}<circle class="ctr" cx="50" cy="50" r="7" fill="#ffc850"/></g></svg></div>`;
  };
  const yb = `<div class="pk pk-yb" aria-hidden="true">${flower(19, 30, .3, 0)}${flower(24.5, 40, .5, 1)}${flower(30, 26, .75, 0)}${flower(83, 36, .45, 1)}${flower(88.5, 46, .25, 0)}${flower(94, 30, .65, 1)}</div>`;

  const tf = `<div class="pk pk-tf" aria-hidden="true"><div class="stack">
    <div class="t bot"><img src="${A('tiffin-bot.webp')}" alt=""></div>
    <div class="t mid"><img src="${A('tiffin-mid.webp')}" alt=""></div>
    <div class="t top"><img src="${A('tiffin-top.webp')}" alt=""></div></div></div>`;

  const map = { 'Pet R Pals': pet, 'Halden Estates': hal, 'Yearbloom': yb, 'Tiffin': tf };
  window.APeeks = name => map[name] || '';
})();
