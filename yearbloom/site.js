import {hero,water,pot,start,step} from './app.js';
import {parse,MONTHS,day} from './parse.js';
/* where the "Open the demo" buttons go */
const DEMO='demo/';
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
document.querySelectorAll('[data-demo]').forEach(a=>{a.href=DEMO;});

/* the garden: full on arrival, bare in January, then it grows as you scroll to December */
const FULL={h:1000,p:500,w:250,m:80,n:900},SAY=['You type in the first few plans. The first seeds go down.','Habits grow into flowers, one tick at a time.','Finished plans grow into trees.','A duck pond turns up. You earned that one.','Days you drink enough water add bushes and lavender.','Money you save pops up as mushrooms.','Halfway through. Look how far the green has spread.','A hot air balloon drifts over.','A missed week changes nothing. The garden waits for you.','A windmill starts turning on the hill.','Nearly every patch has something growing.','The garden house arrives. A whole year, and you can see all of it.'];
const stage=$('stage'),home=$('home'),sky=stage.querySelectorAll('.sky'),petals=[...document.querySelectorAll('#dial .p')];let g=null,shown=-2,dark=false;
try{g=hero(stage,()=>{});g.view('site');g.grow({h:0,p:0,w:0,m:0,n:0},true)}catch(e){console.warn(e)}
const year=p=>{const m=p<.13?-1:Math.min(11,Math.floor((p-.13)/.81*12));if(m!==shown){shown=m;const f=m<0?1:(m+1)/12;g&&g.grow({h:FULL.h*f**1.35,p:FULL.p*f**1.35,w:FULL.w*f**1.35,m:FULL.m*f**1.5,n:m<0?900:[5,12,25,45,60,75,90,120,180,270,400,900][m]});if(m>=0){$('mon').textContent=MONTHS[m];$('say').textContent=SAY[m]}petals.forEach((e,i)=>e.classList.toggle('lit',i<=m))}
const h=ease(.02,.1,p);$('hero').style.cssText=`opacity:${1-h};transform:translateY(${-60*h}px);visibility:${h>.99?'hidden':'visible'}`;$('cap').style.opacity=ease(.1,.15,p);
sky[1].style.opacity=ease(.66,.82,p);sky[2].style.opacity=ease(.85,.93,p);const n=p>.88;if(n!==dark){dark=n;document.body.classList.toggle('dark',n);g&&g.night(n)}if(g){g.near=ease(.1,.9,p);g.refit()}};
const shot=$('pic'),top=$('top');let was=0,tick=0;
const scroll=()=>{tick=0;const y=scrollY,span=home.offsetHeight-innerHeight;if(!still&&y<home.offsetHeight+200)year(clamp(y/span));const r=shot.getBoundingClientRect(),k=still?0:clamp((r.top-innerHeight*.25)/(innerHeight*.75));shot.style.setProperty('--rx',k*22+'deg');shot.style.setProperty('--sc',1-k*.08);
if(Math.abs(y-was)>6){if(y>home.offsetHeight&&dark){dark=false;document.body.classList.remove('dark')}top.classList.toggle('up',y>was&&y>home.offsetHeight-innerHeight*.5);was=y}};
addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(scroll))},{passive:true});addEventListener('resize',scroll);
if(still)g&&g.grow(FULL,true);scroll();stage.classList.add('on');

/* the type-anything box, using the planner's own reader */
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),T0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const when=s=>{const d=day(s),n=Math.round((d-T0())/864e5);return n===0?'Today':n===1?'Tomorrow':d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})},clock=t=>{const[h,m]=t.split(':').map(Number);return`${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h<12?'am':'pm'}`};
const card=t=>{const r=parse(t,new Date());if(!r)return null;const num=n=>Number(n).toLocaleString('en-IN');
if(r.kind==='plan')return['#d9ccff','Goes on your calendar',r.title,[r.rep==='daily'?'Every day':r.rep==='weekly'?'Every '+day(r.date).toLocaleDateString('en-GB',{weekday:'long'}):when(r.date),r.time&&clock(r.time)].filter(Boolean).join(', ')];
if(r.kind==='date')return['#ffc3df','Saved with your birthdays',r.title,when(r.date)+', every year'];
if(r.kind==='save')return['#ffe0a3','Drops into a savings pot',(r.title||'Savings'),num(r.n)+' saved'];
if(r.kind==='water')return['#bcd9ff','Fills your glass','Water',(r.n||r.ml||'')+' ml'];
return['#ffd0bd','Counted in this month\'s spending',r.title||'Spending',num(r.n)+' spent']};
let list=[];const paint=()=>{$('out').innerHTML=list.map(([c,k,t,d])=>`<div class="card" style="--c:${c}"><i>${esc(k)}</i><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')};
const add=t=>{const c=card(t);if(!c)return;list=[c,...list].slice(0,3);const o=$('out');if(o.children.length>2)o.lastElementChild.remove();o.insertAdjacentHTML('afterbegin',`<div class="card" style="--c:${c[0]}"><i>${esc(c[1])}</i><b>${esc(c[2])}</b><span>${esc(c[3])}</span></div>`)};
const TRY=["Dad's birthday 22 May",'Save 5000 for Japan trip','Spent 450 on groceries','Yoga every Tuesday 7 am'];$('tries').innerHTML=TRY.map(t=>`<button type="button">${esc(t)}</button>`).join('');
$('tries').onclick=e=>{const b=e.target.closest('button');if(b){$('q').value=b.textContent;add(b.textContent)}};$('f').onsubmit=e=>{e.preventDefault();const q=$('q');if(!q.value.trim()){q.focus();return}add(q.value);q.select()};
list=[TRY[1],TRY[0],'Friday 5 pm lunch with Mom'].map(card).reverse();paint();

/* real screens from the planner */
const S=[['today','Today','Your day at a glance: the three things that matter, what is next, water, savings and habits.'],['calendar','Calendar','Drag Gym, Dinner or Pay bills onto a day. Switch to the week to pick the hour.'],['goals','Goals','Break a big goal into small steps, and score each part of your life to see what needs care.'],['health','Health','Water, sleep, mood and habits, with a flame for every day you keep going.'],['money','Money','A pot for each thing you are saving for, and one list of what you spent.'],['birthdays','Birthdays','Every family date in one place, with a note about the gift.']];
const tabs=$('tabs'),pick=(i,focus)=>{tabs.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;if(i===j&&focus){b.focus();b.scrollIntoView({block:'nearest',inline:'center'})}});const[k,n,t]=S[i];shot.src=`screen-${k}.webp`;shot.alt=`The ${n} page of Yearbloom`;$('note').textContent=t;shot.classList.remove('sw');void shot.offsetWidth;if(focus!==undefined)shot.classList.add('sw')};
tabs.innerHTML=S.map(s=>`<button role="tab" aria-controls="shot">${s[1]}</button>`).join('');tabs.onclick=e=>{const i=[...tabs.children].indexOf(e.target.closest('button'));if(i>=0)pick(i,true)};tabs.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick(([...tabs.children].indexOf(document.activeElement)+d+S.length)%S.length,true)}};pick(0);

/* the glass and the pot */
let ml=1000,sum=42000;const show=()=>{$('ml').textContent=ml/1000;$('sum').textContent=sum.toLocaleString('en-IN')};show();
try{const w=water($('glass'));w.set(ml/3000,true);$('glass').onclick=()=>{ml=ml>=3000?250:ml+250;w.pour();setTimeout(()=>w.set(ml/3000),still?0:420);show()};
const p=pot($('jar'));p.sign('₹');p.set(sum/120000);$('jar').onclick=()=>{sum=sum>=120000?6000:sum+6000;p.set(sum/120000,true);show()};window.site={g,w,p,step}}catch(e){console.warn(e)}

$('days').innerHTML=[[25,'Jan',"Mom's birthday",'Need to buy a gift. Maybe a silk scarf.','Gift to buy','#ffd3e6'],[14,'Mar',"Grandparents' anniversary",'Order flowers a week before.','Flowers to order','#ffe6b3'],[22,'May',"Dad's birthday",'He mentioned a new watch strap.','Gift is ready','#c9efdf']].map(([d,m,t,n,s,c])=>`<li style="--c:${c}"><time>${d}<span>${m}</span></time><div><b>${t}</b>${n}</div><em>${s}</em></li>`).join('');

/* sections glide in once */
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -12%'});
if(!still)document.querySelectorAll('main section:not(#home) h2,.lead,#f,#tabs,#days li,#sync li,details').forEach(e=>{e.classList.add('rise');const i=[...e.parentElement.children].indexOf(e);if(/LI|DETAILS/.test(e.tagName))e.style.setProperty('--d',i*.08+'s');seen.observe(e)});
start();window.ready=1;
