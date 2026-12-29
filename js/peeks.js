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

/* Pet R Pals: Milo and Luna, drawn and animated, play catch */
.pk-pet .play{position:absolute;right:.5%;bottom:-1%;height:44%;aspect-ratio:600/400;transform:translateY(110%)}
.on .pk-pet .play,.pk-pet.on .play{animation:pkUp 1.1s cubic-bezier(.2,1.25,.4,1) .3s forwards}
.pk-pet svg{width:100%;height:100%;overflow:visible;display:block}
.pk-pet g{transform-box:view-box}
.pk-pet .dog{animation:pkHop 2.8s ease-in-out infinite}
@keyframes pkHop{0%{transform:translateY(-26px)}8%{transform:translateY(0)}86%{transform:translateY(0)}92%{transform:translateY(4px)}100%{transform:translateY(-26px)}}
.pk-pet .dhead{transform-origin:236px 232px;animation:pkNod 2.8s ease-in-out infinite}
@keyframes pkNod{0%{transform:rotate(-14deg)}6%{transform:rotate(6deg)}14%,40%{transform:rotate(-2deg)}52%{transform:rotate(-8deg)}86%{transform:rotate(-4deg)}100%{transform:rotate(-14deg)}}
.pk-pet .dear{transform-origin:244px 160px;animation:pkEar 2.8s ease-in-out infinite}
@keyframes pkEar{0%,100%{transform:rotate(-18deg)}10%{transform:rotate(10deg)}30%{transform:rotate(-4deg)}}
.pk-pet .dtail{transform-origin:66px 250px;animation:pkWag .32s ease-in-out infinite alternate}
@keyframes pkWag{from{transform:rotate(-16deg)}to{transform:rotate(18deg)}}
.pk-pet .dfl{transform-origin:230px 300px;animation:pkLegF 2.8s ease-in-out infinite}
.pk-pet .dfl2{transform-origin:212px 300px;animation:pkLegF 2.8s ease-in-out infinite reverse}
@keyframes pkLegF{0%,100%{transform:rotate(-22deg)}8%,86%{transform:rotate(0)}}
.pk-pet .dbl{transform-origin:104px 296px;animation:pkLegB 2.8s ease-in-out infinite}
@keyframes pkLegB{0%,100%{transform:rotate(18deg)}8%,86%{transform:rotate(0)}}
.pk-pet .tongue{transform-origin:300px 214px;animation:pkTongue .5s ease-in-out infinite alternate}
@keyframes pkTongue{from{transform:scaleY(.9)}to{transform:scaleY(1.12)}}
.pk-pet .cat{animation:pkCrouch 2.8s ease-in-out infinite}
@keyframes pkCrouch{0%,30%{transform:translateY(0)}40%{transform:translateY(8px)}48%{transform:translateY(-14px)}58%,100%{transform:translateY(0)}}
.pk-pet .cpaw{transform-origin:428px 318px;animation:pkSwat 2.8s cubic-bezier(.3,1.4,.5,1) infinite}
@keyframes pkSwat{0%,36%{transform:rotate(0)}47%{transform:rotate(58deg)}56%{transform:rotate(30deg)}66%,100%{transform:rotate(0)}}
.pk-pet .chead{transform-origin:420px 278px;animation:pkLook 2.8s ease-in-out infinite}
@keyframes pkLook{0%,20%{transform:rotate(4deg)}40%{transform:rotate(-6deg)}50%{transform:rotate(-12deg)}64%{transform:rotate(2deg)}84%{transform:rotate(8deg)}100%{transform:rotate(4deg)}}
.pk-pet .ctail{transform-origin:540px 300px;animation:pkTail 1.6s ease-in-out infinite alternate}
@keyframes pkTail{from{transform:rotate(-10deg)}to{transform:rotate(14deg)}}
.pk-pet .cear{transform-origin:432px 232px;animation:pkTwitch 2.8s steps(1) infinite}
@keyframes pkTwitch{0%,70%{transform:none}72%{transform:rotate(-14deg)}76%,100%{transform:none}}
.pk-pet .ball{animation:pkBall 2.8s linear infinite}
@keyframes pkBall{0.0%{transform:translate(0.0px,0.0px)} 4.5%{transform:translate(9.8px,-42.4px)} 9.0%{transform:translate(19.6px,-74.4px)} 13.5%{transform:translate(29.4px,-96.0px)} 18.0%{transform:translate(39.2px,-107.2px)} 22.5%{transform:translate(49.0px,-108.0px)} 27.0%{transform:translate(58.8px,-98.4px)} 31.5%{transform:translate(68.6px,-78.4px)} 36.0%{transform:translate(78.4px,-48.0px)} 40.5%{transform:translate(88.2px,-7.2px)} 45.0%{transform:translate(98.0px,44.0px)} 52%{transform:translate(98px,40px)} 55.0%{transform:translate(98.0px,44.0px)} 59.5%{transform:translate(88.2px,-7.2px)} 64.0%{transform:translate(78.4px,-48.0px)} 68.5%{transform:translate(68.6px,-78.4px)} 73.0%{transform:translate(58.8px,-98.4px)} 77.5%{transform:translate(49.0px,-108.0px)} 82.0%{transform:translate(39.2px,-107.2px)} 86.5%{transform:translate(29.4px,-96.0px)} 91.0%{transform:translate(19.6px,-74.4px)} 95.5%{transform:translate(9.8px,-42.4px)} 100.0%{transform:translate(0.0px,0.0px)}}
.pk-pet .spin{transform-origin:300px 188px;animation:pkSpin .7s linear infinite}
@keyframes pkSpin{to{transform:rotate(360deg)}}
.pk-pet .shadow{transform-origin:350px 384px;animation:pkShadow 1.4s ease-in-out infinite alternate}
@keyframes pkShadow{from{transform:scaleX(.6);opacity:.5}to{transform:scaleX(1);opacity:.9}}

/* Halden: a gold line drawing of the H logo draws itself, the sky bridge lights, windows glow */
.pk-hal .bp{position:absolute;right:3%;bottom:-1%;height:70%;aspect-ratio:300/400}
.pk-hal svg{width:100%;height:100%;overflow:visible;display:block}
.pk-hal .ln{fill:none;stroke:#C9A35B;stroke-width:3;stroke-linecap:round;stroke-dasharray:1200;stroke-dashoffset:1200}
.on .pk-hal .ln,.pk-hal.on .ln{animation:pkDraw 7s ease-in-out infinite}
.pk-hal .ln.b{animation-delay:.5s!important}
@keyframes pkDraw{0%{stroke-dashoffset:1200}35%,85%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
.pk-hal .br{fill:none;stroke:#F3D58E;stroke-width:5;stroke-linecap:round;stroke-dasharray:80;stroke-dashoffset:80;filter:drop-shadow(0 0 6px #F3D58E)}
.on .pk-hal .br,.pk-hal.on .br{animation:pkBridge 7s ease-in-out infinite}
@keyframes pkBridge{0%,36%{stroke-dashoffset:80}46%,85%{stroke-dashoffset:0;opacity:1}100%{opacity:0}}
.pk-hal .w{fill:#F3D58E;opacity:0}
.on .pk-hal .w,.pk-hal.on .w{animation:pkWin 7s ease-in-out infinite;animation-delay:var(--d)}
@keyframes pkWin{0%,40%{opacity:0}48%,82%{opacity:.95}100%{opacity:0}}
.pk-hal .gl{position:absolute;inset:auto 0 -10% 0;height:40%;background:radial-gradient(50% 60% at 70% 100%,rgba(201,163,91,.35),transparent 70%)}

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
.pk-tf .stack{position:absolute;right:8%;bottom:-2%;height:58%;aspect-ratio:740/886}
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

  const pet = `<div class="pk pk-pet" aria-hidden="true"><div class="play"><svg viewBox="0 0 600 400">
  <defs>
    <linearGradient id="pkFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B467"/><stop offset="1" stop-color="#D98A3D"/></linearGradient>
    <linearGradient id="pkFur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5A055"/><stop offset="1" stop-color="#C47530"/></linearGradient>
    <linearGradient id="pkCat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B4B7A8"/><stop offset="1" stop-color="#8C907F"/></linearGradient>
    <radialGradient id="pkGloss" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="pkShade" cx=".5" cy=".2" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a1a05" stop-opacity=".35"/></radialGradient><radialGradient id="pkBallG" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#E8F59A"/><stop offset=".55" stop-color="#C9E04A"/><stop offset="1" stop-color="#97AE24"/></radialGradient>
  </defs>
  <ellipse class="shadow" cx="350" cy="386" rx="250" ry="10" fill="#000" opacity=".12"/>
  <!-- Milo -->
  <g class="dog">
    <g class="dtail"><path d="M70 252 C30 236 18 196 30 160 C40 196 58 214 84 226 Z" fill="url(#pkFur2)"/><path d="M34 176 q-14 4 -18 -8 M28 196 q-14 6 -20 -6 M38 214 q-12 8 -20 0" stroke="#C47530" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g class="dbl"><path d="M90 290 C84 330 86 352 82 376 q0 8 12 8 h26 q8 0 4 -8 l-14 -10 C112 344 118 320 122 296 Z" fill="url(#pkFur2)"/></g>
    <g class="dfl2"><path d="M200 298 C202 330 200 350 198 374 q0 8 10 8 h24 q8 0 4 -8 l-12 -8 C222 344 224 322 224 300 Z" fill="url(#pkFur2)"/></g>
    <path d="M70 262 C70 222 110 206 160 208 C210 210 246 220 258 250 C268 280 252 312 214 318 C170 326 120 322 96 314 C76 306 70 288 70 262 Z" fill="url(#pkFur)"/>
    <path d="M70 262 C70 222 110 206 160 208 C210 210 246 220 258 250 C268 280 252 312 214 318 C170 326 120 322 96 314 C76 306 70 288 70 262 Z" fill="url(#pkShade)"/><ellipse cx="160" cy="224" rx="62" ry="10" fill="url(#pkGloss)"/>
    <path d="M130 312 c10 10 24 12 36 6 c12 8 28 8 38 -2" fill="none" stroke="#C47530" stroke-width="5" stroke-linecap="round" opacity=".6"/>
    <path d="M70 250 c-10 12 -6 30 4 40 c-2 -14 2 -26 10 -34z" fill="#F6CB8E"/>
    <g class="dbl" style="animation-delay:-.1s"><path d="M100 286 C96 326 100 350 98 376 q0 8 12 8 h26 q8 0 4 -8 l-14 -10 C126 344 132 320 134 294 Z" fill="url(#pkFur)"/></g>
    <g class="dfl"><path d="M218 296 C222 330 222 352 220 376 q0 8 10 8 h26 q8 0 4 -8 l-14 -8 C244 346 246 322 244 298 Z" fill="url(#pkFur)"/></g>
    <path d="M222 236 c18 22 22 52 6 74 c26 -6 40 -32 34 -58z" fill="#F6CB8E"/>
    <g class="dhead">
      <path d="M210 250 C204 210 214 168 248 150 C282 134 318 152 326 182 L346 192 C362 200 360 222 344 228 L310 236 C292 252 256 268 230 266 Z" fill="url(#pkFur)"/>
      <path d="M300 206 C312 214 332 216 346 212 C350 226 340 236 322 236 C306 236 296 224 300 206 Z" fill="#F6CB8E"/>
      <g class="tongue"><path d="M306 222 q10 4 22 0 q2 22 -10 26 q-12 2 -12 -26z" fill="#E86A7A"/><path d="M317 226 v14" stroke="#C94F60" stroke-width="2"/></g>
      <path d="M302 222 q20 8 46 -6" fill="none" stroke="#3A2A20" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="268" cy="166" rx="30" ry="11" fill="url(#pkGloss)" transform="rotate(-24 268 166)"/><ellipse cx="352" cy="190" rx="3" ry="2" fill="#fff" opacity=".9"/><ellipse cx="350" cy="196" rx="13" ry="10" fill="#3A2A20"/><ellipse cx="346" cy="192" rx="4" ry="2.6" fill="#fff" opacity=".5"/>
      <ellipse cx="292" cy="180" rx="7.5" ry="8.5" fill="#3A2A20"/><circle cx="294.5" cy="177" r="2.6" fill="#fff"/>
      <path d="M282 164 q10 -6 20 0" stroke="#B5702E" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g class="dear"><path d="M246 160 C226 160 214 184 218 214 C222 238 238 246 250 236 C262 222 266 186 246 160 Z" fill="url(#pkFur2)"/></g>
    </g>
  </g>
  <!-- Luna -->
  <g class="cat">
    <g class="ctail"><path d="M536 306 C580 300 592 254 572 214 C566 204 556 208 560 220 C574 254 562 284 532 290 Z" fill="url(#pkCat)"/><path d="M574 226 l-12 6 M578 246 l-14 2 M572 266 l-14 -2" stroke="#5F6356" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M470 338 C468 360 468 370 470 380 q0 6 10 6 h20 q6 0 4 -6 l-8 -6 C494 362 494 350 494 336 Z" fill="#8C907F"/>
    <path d="M410 300 C412 270 450 258 492 262 C530 266 548 286 546 310 C544 336 520 346 486 346 C450 346 414 338 410 300 Z" fill="url(#pkCat)"/>
    <path d="M410 300 C412 270 450 258 492 262 C530 266 548 286 546 310 C544 336 520 346 486 346 C450 346 414 338 410 300 Z" fill="url(#pkShade)"/><ellipse cx="482" cy="272" rx="44" ry="8" fill="url(#pkGloss)"/><path d="M470 266 l-6 22 M492 264 l-4 24 M514 268 l-6 22 M532 278 l-10 18" stroke="#5F6356" stroke-width="7" stroke-linecap="round"/>
    <path d="M430 318 c10 16 40 24 70 22" fill="none" stroke="#E3E1D3" stroke-width="10" stroke-linecap="round" opacity=".7"/>
    <path d="M512 336 C512 360 510 370 512 380 q0 6 10 6 h20 q6 0 4 -6 l-8 -6 C536 362 536 348 534 334 Z" fill="url(#pkCat)"/>
    <path d="M436 332 C436 358 434 368 436 380 q0 6 10 6 h20 q6 0 4 -6 l-8 -6 C460 362 460 350 458 334 Z" fill="url(#pkCat)"/>
    <g class="cpaw"><path d="M418 318 C412 344 410 362 412 378 q0 6 10 6 h20 q6 0 4 -6 l-8 -6 C436 360 438 342 440 322 Z" fill="url(#pkCat)"/><path d="M414 372 h26" stroke="#5F6356" stroke-width="3" opacity=".4"/></g>
    <g class="chead">
      <path d="M380 270 C376 244 392 222 420 220 C450 218 466 240 462 266 C458 292 438 302 418 302 C396 302 384 290 380 270 Z" fill="url(#pkCat)"/>
      <path d="M386 236 L382 196 L412 222 Z" fill="url(#pkCat)"/><path d="M389 230 L387 206 L404 222 Z" fill="#E8B4AE"/>
      <g class="cear"><path d="M432 222 L456 190 L460 232 Z" fill="url(#pkCat)"/><path d="M438 222 L453 202 L455 228 Z" fill="#E8B4AE"/></g>
      <ellipse cx="414" cy="234" rx="24" ry="8" fill="url(#pkGloss)" transform="rotate(-6 414 234)"/><path d="M408 224 l4 14 M422 222 l0 14 M436 224 l-4 14" stroke="#5F6356" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="404" cy="260" rx="8" ry="9" fill="#9CC36B"/><ellipse cx="404" cy="260" rx="3" ry="7.5" fill="#22261C"/><circle cx="406" cy="257" r="2" fill="#fff"/>
      <ellipse cx="438" cy="260" rx="8" ry="9" fill="#9CC36B"/><ellipse cx="438" cy="260" rx="3" ry="7.5" fill="#22261C"/><circle cx="440" cy="257" r="2" fill="#fff"/>
      <path d="M416 276 l5 5 l5 -5 z" fill="#D98C8C"/><path d="M421 281 q-6 8 -12 4 M421 281 q6 8 12 4" fill="none" stroke="#5F6356" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M394 282 h-30 M396 288 h-28 M448 282 h30 M446 288 h28" stroke="#fff" stroke-width="1.6" opacity=".8"/>
      <path d="M396 290 c10 10 40 10 50 0" fill="#E3E1D3" opacity=".8"/>
    </g>
  </g>
  <g class="ball"><g class="spin"><circle cx="300" cy="188" r="15" fill="url(#pkBallG)"/><circle cx="294" cy="182" r="5" fill="#fff" opacity=".7"/><path d="M288 178 q12 10 0 22 M312 176 q-12 12 0 24" fill="none" stroke="#fff" stroke-width="2.4" opacity=".85"/></g></g>
</svg></div></div>`;

  const hal = `<div class="pk pk-hal" aria-hidden="true"><div class="gl"></div><div class="bp"><svg viewBox="0 0 300 400">
    <path class="ln" d="M70 400 V160 H130 V400"/><path class="ln b" d="M160 400 V80 H220 V400"/>
    <path class="ln" d="M40 400 H260" style="stroke-width:2;opacity:.6"/>
    <path class="br" d="M130 238 H160"/><path class="br" d="M130 252 H160" style="stroke-width:3"/>
    <rect class="w" x="86" y="190" width="12" height="14" rx="1.5" style="--d:0.12s"/><rect class="w" x="108" y="190" width="12" height="14" rx="1.5" style="--d:0.19s"/><rect class="w" x="86" y="216" width="12" height="14" rx="1.5" style="--d:0.48s"/><rect class="w" x="86" y="268" width="12" height="14" rx="1.5" style="--d:0.64s"/><rect class="w" x="108" y="268" width="12" height="14" rx="1.5" style="--d:0.21s"/><rect class="w" x="86" y="294" width="12" height="14" rx="1.5" style="--d:0.26s"/><rect class="w" x="108" y="346" width="12" height="14" rx="1.5" style="--d:0.37s"/><rect class="w" x="176" y="162" width="12" height="14" rx="1.5" style="--d:0.73s"/><rect class="w" x="176" y="188" width="12" height="14" rx="1.5" style="--d:0.21s"/><rect class="w" x="198" y="188" width="12" height="14" rx="1.5" style="--d:0.11s"/><rect class="w" x="176" y="240" width="12" height="14" rx="1.5" style="--d:0.36s"/><rect class="w" x="176" y="266" width="12" height="14" rx="1.5" style="--d:1.06s"/><rect class="w" x="176" y="292" width="12" height="14" rx="1.5" style="--d:0.50s"/><rect class="w" x="198" y="292" width="12" height="14" rx="1.5" style="--d:0.52s"/><rect class="w" x="176" y="318" width="12" height="14" rx="1.5" style="--d:0.37s"/><rect class="w" x="176" y="344" width="12" height="14" rx="1.5" style="--d:0.06s"/>
  </svg></div></div>`;

  const PET = ['M50 41.5C45.27 37.45 44.38 28 50 28S54.73 37.45 50 41.5Z', 'M50 41.5C44.88 36.8 43.91 25.82 50 25.82S55.12 36.8 50 41.5Z', 'M50 41.5C44.49 36.14 43.44 23.64 50 23.64S55.51 36.14 50 41.5Z', 'M50 41.5C44.1 35.49 42.98 21.45 50 21.45S55.9 35.49 50 41.5Z', 'M50 41.5C43.71 34.83 42.51 19.27 50 19.27S56.29 34.83 50 41.5Z', 'M50 41.5C43.32 34.18 42.05 17.09 50 17.09S56.68 34.18 50 41.5Z', 'M50 41.5C42.93 33.52 41.58 14.91 50 14.91S57.07 33.52 50 41.5Z', 'M50 41.5C42.54 32.87 41.11 12.73 50 12.73S57.46 32.87 50 41.5Z', 'M50 41.5C42.14 32.21 40.65 10.55 50 10.55S57.86 32.21 50 41.5Z', 'M50 41.5C41.75 31.56 40.18 8.36 50 8.36S58.25 31.56 50 41.5Z', 'M50 41.5C41.36 30.9 39.72 6.18 50 6.18S58.64 30.9 50 41.5Z', 'M50 41.5C40.97 30.25 39.25 4 50 4S59.03 30.25 50 41.5Z'];
  const COL = ['#ffab86', '#fca397', '#fa9aa8', '#f792b9', '#f188c5', '#e47cca', '#d76fce', '#ca63d3', '#b65ed7', '#9e5edb', '#875de0', '#6f5ce4'];
  const flower = (left, h, d, flip) => {
    const petals = PET.map((p, i) => `<g transform="rotate(${15 + i * 30} 50 50)"><path class="pt" style="animation-delay:calc(var(--d) + ${(0.75 + i * 0.07).toFixed(2)}s)" d="${p}" fill="${COL[i]}"/></g>`).join('');
    return `<div class="fl" style="left:${left}%;height:${h}%;--d:${d}s"><svg viewBox="0 0 100 300">
      <path class="stem" d="M50 300 C${flip ? 62 : 38} 230 ${flip ? 40 : 60} 160 50 92" fill="none" stroke="#5fae8a" stroke-width="5" stroke-linecap="round"/>
      <path class="leaf" d="M50 210 c${flip ? '-' : ''}28 -6 ${flip ? '-' : ''}40 -26 ${flip ? '-' : ''}42 -40 c${flip ? '' : '-'}20 2 ${flip ? '' : '-'}38 18 ${flip ? '' : '-'}42 40z" fill="#7cc7a0"/>
      <g transform="translate(0 12)">${petals}<circle class="ctr" cx="50" cy="50" r="7" fill="#ffc850"/></g></svg></div>`;
  };
  const yb = `<div class="pk pk-yb" aria-hidden="true">${flower(70, 34, .3, 0)}${flower(76, 48, .5, 1)}${flower(82, 30, .75, 0)}${flower(87, 42, .45, 1)}${flower(92.5, 54, .25, 0)}${flower(97, 32, .65, 1)}</div>`;

  const tf = `<div class="pk pk-tf" aria-hidden="true"><div class="stack">
    <div class="t bot"><img src="${A('tiffin-bot.webp')}" alt=""></div>
    <div class="t mid"><img src="${A('tiffin-mid.webp')}" alt=""></div>
    <div class="t top"><img src="${A('tiffin-top.webp')}" alt=""></div></div></div>`;

  const map = { 'Pet R Pals': pet, 'Halden Estates': hal, 'Yearbloom': yb, 'Tiffin': tf };
  window.APeeks = name => map[name] || '';
})();
