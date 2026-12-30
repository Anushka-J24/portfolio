/* Halden Estates · Zenara Towers home walkthrough. Concept project.
   Plan coordinates are feet (x east, y south, before the home is flipped or turned); three.js uses metres with z = south. */
(()=>{
const F=.3048,$=i=>document.getElementById(i),P=window.PLAN;
const DN={N:'North',E:'East',S:'South',W:'West'},V={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
const turn=(v,r)=>{for(let i=0;i<r;i++)v=[-v[1],v[0]];return v};
const nm=v=>v[1]<-.5?'N':v[1]>.5?'S':v[0]>.5?'E':'W';
const mk=(fx,fy,r)=>({fx,fy,r,d:k=>nm(turn([fx?-V[k][0]:V[k][0],fy?-V[k][1]:V[k][1]],r))});
const unit=(rot,c)=>{for(const fx of[0,1])for(const fy of[0,1]){const v=turn([fx?1:-1,fy?1:-1],rot);if((v[1]<0?'N':'S')+(v[0]<0?'W':'E')===c)return mk(fx,fy,rot)}};
const TOW=[{n:'Tower One',f:38,rot:0},{n:'Tower Two',f:32,rot:1}],CO=['NW','NE','SE','SW'],LET={NW:'A',NE:'B',SE:'C',SW:'D'},CN={NW:'north-west',NE:'north-east',SE:'south-east',SW:'south-west'};
const S={t:0,u:'NW',f:24};{const q=new URLSearchParams(location.search);const t=+q.get('t'),f=+q.get('f'),u=q.get('u');if(t===0||t===1)S.t=t;if(['NW','NE','SE','SW'].includes(u))S.u=u;if(f>=2&&f<=TOW[S.t].f)S.f=f}let M=unit(0,'NW');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- the walk: [x ft, y ft, eye m, look x, look y, look m], stops marked ----------
const W=[
 [58.6,23.8,1.6, 48,23.8,1.4,1],
 [51.5,23.8,1.6, 44,23.9,1.3],
 [47.2,23.9,1.6, 40.2,24.1,1.5,2],
 [44.2,18.9,1.6, 38,20,1.25],
 [36.8,17.4,1.6, 32.4,26.5,.92,3],
 [35,18.3,1.6, 27,28.5,.9],
 [30.8,18.6,1.6, 24.9,30,.85,4],
 [23,18.4,1.6, 9,30,1.0],
 [19.4,19.4,1.62, 5,30.5,.95,5],
 [7,20.2,1.6, -2,21.5,1.15],
 [2,20.6,1.6, -6,23,1.05],
 [-1.7,20.3,1.6, -9,29,.6,6],
 [1.6,20.5,1.6, 12,18.2,1.4],
 [11.6,18.3,1.6, 12.6,9,1.3],
 [12.6,14.6,1.6, 5,8,.95],
 [14.2,12.5,1.6, 3,6.8,.85,7],
 [13.2,6.2,1.6, 17,4.3,1.3],
 [15.6,4.3,1.6, 21,4.4,1.25],
 [18.1,6.3,1.6, 23,1.8,.95,8],
 [15.8,4.4,1.6, 11,7,1.3],
 [12.4,9.5,1.6, 12.6,17,1.4],
 [13.5,17.8,1.6, 30,18,1.4],
 [32.6,17.8,1.6, 34.6,12,1.3],
 [34.6,14.2,1.6, 29,3.4,.8,9],
 [35.4,17.6,1.6, 41,17.4,1.4],
 [40.4,17.6,1.6, 40.6,10,1.2],
 [40.6,14.3,1.6, 45,4,.8,10],
 [40.6,13,3.2, 40,4,0],
 [40,45,13.5, 22.5,16,-1.2,11]];
// pins: p(x ft,y ft,height m,text,sub,dx,dy)  dims: d(a,b,text) with a/b = [x ft,y ft,height m]  edge pins point to things out of view
const p=(x,y,z,t,sub='',dx=0,dy=-58,o={})=>({k:'p',a:[x,y,z],t,sub,dx,dy,...o}),d=(a,b,t,sub='',o={})=>({k:'d',a,b,t,sub,...o}),C=(x,y,t='10 ft ceiling')=>d([x,y,0],[x,y,3.048],t,'',{v:1});
const STOPS=[
 {t:'Main door',r:'Entry',s:m=>`Faces ${DN[m.d('E')]}`,d:'Scroll to step inside.',pins:m=>[d([48.1,21.95,0],[48.1,21.95,2.44],'8 ft high','',{v:1}),d([48.1,22,.12],[48.1,25.5,.12],'3.5 ft wide'),p(48.05,25.2,1.25,'Walnut and brass','door finish',70,70),p(48.1,22.6,1.9,`Faces ${DN[m.d('E')]}`,'main door',-170,-30)]},
 {t:'Entry',r:'Entry',s:m=>'8 × 8 ft · 10 ft ceiling',d:'A calm place to arrive.',pins:m=>[C(40.35,20.35),d([40.3,20.4,2.55],[40.3,27.6,2.55],'8 × 8 ft','entry'),p(41,23,.8,'Marble console','',-30,-70),p(40.25,24.1,2.15,'Round brass mirror','',90,-40),p(43.3,28,1.4,'Guest bath','',0,0,{e:1})]},
 {t:'Kitchen',r:'Kitchen',s:m=>'10 × 10 ft · 10 ft ceiling',d:'Open to the dining room.',pins:m=>[p(33.4,25.4,.96,'Marble island','seats 3',-20,-80),p(32.2,30,2.0,'Pantry','',0,-24),p(37.3,30,2.0,'Laundry','',0,-24),C(34,29.75)]},
 {t:'Dining',r:'Dining',s:m=>'10 × 16 ft · seats 6',d:'Dinner under three soft glass pendants.',pins:m=>[p(24.9,28,1.72,'Glass pendants','',90,-40),p(24.9,25.5,.76,'Walnut table','seats 6',-110,30),C(20.3,35.7)]},
 {t:'Living room',r:'Living room',s:m=>`20 × 20 ft · windows face ${DN[m.d('W')]}`,d:'Floor-to-ceiling glass along the whole room.',pins:m=>[p(.1,28,2.3,'Floor-to-ceiling glass',`faces ${DN[m.d('W')]}`,80,-40),C(.4,35.6),d([.4,35.7,.03],[19.6,35.7,.03],'20 ft'),p(.1,20.7,1.3,'Balcony','',0,0,{e:1})]},
 {t:'Balcony',r:'Balcony',s:m=>`6 × 16 ft · faces ${DN[m.d('W')]}`,d:'Room for a lounger, high above the city.',pins:m=>[p(-5.95,27,1.08,'Clear glass railing','',-30,-60),p(-3.4,29.4,.45,'Stone floor','',60,40),d([-5.9,18.2,.05],[-5.9,33.8,.05],'16 ft')]},
 {t:'Primary bedroom',r:'Primary bedroom',s:m=>`16 × 16 ft · windows face ${DN[m.d('W')]} and ${DN[m.d('N')]}`,d:'Windows on two sides.',pins:m=>[p(.1,8,2.3,`Window faces ${DN[m.d('W')]}`,'',40,-40),p(8,.1,1.9,`Window faces ${DN[m.d('N')]}`,'',-40,-24),C(.4,.4),p(16,4.3,1.4,'Primary bath','',0,0,{e:1}),p(16,12.3,1.4,'Walk-in closet','',0,0,{e:1})]},
 {t:'Primary bath',r:'Primary bath',s:m=>'9 × 9 ft · 10 ft ceiling',d:'Stone walls, a tub for long evenings.',pins:m=>[p(19.9,2.4,.58,'Free-standing tub','',130,-30),p(24.3,4.5,.86,'Double vanity','marble top',-40,-70),p(20,.1,2.2,`Window faces ${DN[m.d('N')]}`,'',0,-36),C(24.6,8.6)]},
 {t:'Bedroom 2',r:'Bedroom 2',s:m=>`12 × 16 ft · window faces ${DN[m.d('N')]}`,d:'A quiet room with a tall window.',pins:m=>[p(31,.1,2.3,`Window faces ${DN[m.d('N')]}`,'',0,-36),C(25.4,.4),p(26.2,10.2,.75,'Dresser','',60,-40)]},
 {t:'Bedroom 3',r:'Bedroom 3',s:m=>`11 × 16 ft · window faces ${DN[m.d('N')]}`,d:'A bedroom or a study.',pins:m=>[p(42.8,.1,2.3,`Window faces ${DN[m.d('N')]}`,'',0,-36),C(47.6,.4),p(46.7,12.4,.76,'Room for a desk','',-80,-40)]},
 {t:'The whole home',r:null,s:m=>`3 bed · 2 bath · 1,728 sq ft · door faces ${DN[m.d('E')]}`,d:'Every home here shares this plan, flipped or turned to fit its corner.',pins:m=>[p(10,26,0,'Living','20 × 20 ft',0,-20),p(25,28,0,'Dining','10 × 16',0,-20),p(35,25,0,'Kitchen','10 × 10',0,-20),p(8,8,0,'Primary','16 × 16',0,-20),p(31,8,0,'Bed 2','12 × 16',0,-20),p(42.5,8,0,'Bed 3','11 × 16',0,-20),p(-3,26,0,'Balcony','',0,-20),p(44,24,0,'Entry','8 × 8',0,-20)]}];
const NS=STOPS.length,SW_=W.map((w,i)=>w[6]?i:-1).filter(i=>i>=0);

// ---------- UI ----------
const card=$('card');card.innerHTML=STOPS.map((s,i)=>`<section class="stop" id="s${i}"><span class="num">${String(i+1).padStart(2,'0')} / ${NS}<span class="cp"> · Concept project</span></span><h2>${s.t}</h2><div class="size"></div><p>${s.d}</p></section>`).join('');
$('dots').innerHTML=STOPS.map((s,i)=>`<button data-i="${i}" aria-label="Go to ${s.t}"></button>`).join('');
function facts(){STOPS.forEach((s,i)=>{$('s'+i).querySelector('.size').textContent=s.s(M)});annBuild()}
function pick(){
 const T=TOW[S.t];S.f=Math.min(S.f,T.f);M=unit(T.rot,S.u);
 $('ptower').innerHTML=TOW.map((t,i)=>`<button data-t="${i}" aria-pressed="${i===S.t}">${t.n}</button>`).join('');
 $('punit').innerHTML=CO.map(c=>`<button data-u="${c}" aria-pressed="${c===S.u}" aria-label="Home ${LET[c]}, ${CN[c]} corner">${LET[c]}</button>`).join('');
 $('fout').textContent=S.f;
 $('sub').textContent=`${CN[S.u][0].toUpperCase()+CN[S.u].slice(1)} corner. Same plan on every floor, so only the directions change.`;
 $('msum').textContent=`${T.n} · Floor ${S.f} · Home ${LET[S.u]}`;
 place();facts();drawPlan();dirty=true}
$('pick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t)S.t=+b.dataset.t;if(b.dataset.u)S.u=b.dataset.u;if(b.id==='fdn')S.f=Math.max(2,S.f-1);if(b.id==='fup')S.f=Math.min(TOW[S.t].f,S.f+1);pick()});
$('msum').addEventListener('click',()=>{const w=$('pickw'),o=!w.classList.contains('open');w.classList.toggle('open',o);$('msum').setAttribute('aria-expanded',o)});
document.addEventListener('click',e=>{if(!e.target.closest('#pickw')){$('pickw').classList.remove('open');$('msum').setAttribute('aria-expanded',false)}});
function movePick(){}

// ---------- labels on the 3D ----------
const ann=$('ann'),asvg=$('annsvg');let AN=[],annOn=-1;
function annBuild(){
 ann.querySelectorAll('.lb').forEach(e=>e.remove());asvg.innerHTML='<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9" fill="none" stroke="#F5F1E8" stroke-width="1.6"/></marker></defs>';AN=[];
 STOPS.forEach((s,si)=>s.pins(M).forEach((q,qi)=>{
  const lb=document.createElement('div');lb.className='lb'+(q.k==='d'?' dim':'')+(q.e?' edge':'');lb.innerHTML=`${q.e?'<span class=ar>→</span>':''}<span>${q.t}</span>${q.sub?`<small>${q.sub}</small>`:''}`;lb.style.transitionDelay=(qi*110)+'ms';ann.appendChild(lb);
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','al');g.style.transitionDelay=(qi*110)+'ms';
  g.innerHTML=q.k==='d'?'<line stroke="#0B1F3F" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/><line class="m" stroke="#F5F1E8" stroke-width="1.6" marker-start="url(#ar)" marker-end="url(#ar)"/>':(q.e?'':'<line stroke="#F5F1E8" stroke-width="1.3" stroke-opacity=".95"/><circle r="5.5" fill="none" stroke="#F5F1E8" stroke-width="1.4"/><circle r="2.6" fill="#C9A35B"/>');
  asvg.appendChild(g);AN.push({si,q,lb,g})}));annOn=-1}
const pv=new THREE.Vector3();
function scr(a,w,h){pv.set(a[0]*F,a[2],a[1]*F).applyMatrix4(home.matrixWorld);const z=pv.clone().applyMatrix4(cam.matrixWorldInverse).z;pv.project(cam);return{x:(pv.x+1)/2*w,y:(1-pv.y)/2*h,front:z<-.05}}
function annDraw(){
 const w=ann.clientWidth,h=ann.clientHeight,show=Math.abs(prog-cur)<.12&&ready,sc=w<700?.72:1;
 if(!show&&annOn!==-1){annOn=-1;AN.forEach(o=>{o.lb.classList.remove('on');o.g.classList.remove('on')})}
 if(show&&annOn!==cur){annOn=cur;AN.forEach(o=>{const on=o.si===cur;o.lb.classList.toggle('on',on);o.g.classList.toggle('on',on)})}
 if(annOn<0)return;
 for(const o of AN){if(o.si!==cur)continue;const q=o.q,L=o.g.querySelectorAll('line'),c=o.g.querySelectorAll('circle');
  if(q.k==='d'){const A=scr(q.a,w,h),B=scr(q.b,w,h),vis=A.front&&B.front;o.g.style.display=o.lb.style.display=vis?'':'none';if(!vis)continue;
   L.forEach(l=>{l.setAttribute('x1',A.x);l.setAttribute('y1',A.y);l.setAttribute('x2',B.x);l.setAttribute('y2',B.y)});
   let mx=(A.x+B.x)/2,my=(A.y+B.y)/2;if(q.v)mx+=Math.max(48,o.lb.offsetWidth/2+10);else my-=18;o.lb.style.left=mx+'px';o.lb.style.top=my+'px'}
  else if(q.e){const A=scr(q.a,w,h),pad=w<700?70:110;let x=A.x,y=A.y;const off=!A.front||x<pad||x>w-pad;
   // things behind you or off to one side get an arrow at the screen edge
   if(!A.front){const c=pv.set(q.a[0]*F,q.a[2],q.a[1]*F).applyMatrix4(home.matrixWorld).applyMatrix4(cam.matrixWorldInverse);x=c.x<0?pad:w-pad;y=h*.5}
   x=Math.max(pad,Math.min(w-pad,x));y=Math.max(90,Math.min(h-(w<700?190:150),y));const left=x<w/2&&off;o.lb.querySelector('.ar').textContent=off?(left?'←':'→'):'↓';
   o.lb.style.left=x+'px';o.lb.style.top=(off?y:y-40)+'px'}
  else{const A=scr(q.a,w,h);o.g.style.display=o.lb.style.display=A.front?'':'none';if(!A.front)continue;
   const lx=A.x+q.dx*sc,ly=A.y+q.dy*sc;c.forEach(e=>{e.setAttribute('cx',A.x);e.setAttribute('cy',A.y)});
   if(L[0]){L[0].setAttribute('x1',A.x);L[0].setAttribute('y1',A.y);L[0].setAttribute('x2',lx);L[0].setAttribute('y2',ly);L[0].style.display=(q.dx||q.dy)?'':'none'}
   o.lb.style.left=lx+'px';o.lb.style.top=ly+'px'}}}

// ---------- mini plan, north up ----------
const svgp=$('plan');
function drawPlan(){
 const pad=8,R=P.rooms;let s='';const xs=[-6,P.w],ys=[0,P.h];
 for(const r of R){const on=cur>=0&&STOPS[cur].r===r[0];s+=`<rect x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}" fill="${on?'#E7CF96':r[6]==='wet'?'#EAF0F6':'#FBF9F4'}" stroke="#0B1F3F" stroke-width=".55"/>`}
 const b=P.balcony;s+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="${cur>=0&&STOPS[cur].r==='Balcony'?'#E7CF96':'#EFE8DA'}" stroke="#0B1F3F" stroke-width=".4" stroke-dasharray="1 .6"/>`;
 for(const w of P.wins)s+=`<line x1="${w[0]}" y1="${w[1]}" x2="${w[2]}" y2="${w[3]}" stroke="#5E9BD6" stroke-width="1.1"/>`;
 s+=`<line x1="48" y1="22" x2="48" y2="25.5" stroke="#C9A35B" stroke-width="1.6"/>`;
 s+=`<g id="me"><path d="M0 0L9 -4.5A10 10 0 0 1 9 4.5Z" fill="#C9A35B" opacity=".45"/><circle r="1.7" fill="#0B1F3F" stroke="#fff" stroke-width=".6"/></g>`;
 const cx=(xs[0]+xs[1])/2,cy=(ys[0]+ys[1])/2,sz=60;
 const tf=`translate(50 54) rotate(${90*M.r}) scale(${M.fx?-1:1} ${M.fy?-1:1}) scale(${84/sz}) translate(${-cx} ${-cy})`;
 svgp.innerHTML=`<g transform="${tf}">${s}</g><g transform="translate(91 9)"><circle r="6.5" fill="none" stroke="#8A6A2E" stroke-width=".7"/><path d="M0-5L1.7 1H-1.7Z" fill="#8A6A2E"/><text y="13.5" text-anchor="middle" font-size="5.5" font-weight="700" fill="#8A6A2E" font-family="Inter">N</text></g>`;
 me=svgp.querySelector('#me');moveMe()}
let me=null,meX=57.5,meY=23.8,meA=180;
function moveMe(){if(me)me.setAttribute('transform',`translate(${meX} ${meY}) rotate(${meA})`)}

// ---------- three.js ----------
const view=$('view');let R;
try{R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('lmsg').textContent='This page needs WebGL, which this browser has turned off.';return}
R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;view.prepend(R.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#EDE7DB');
const cam=new THREE.PerspectiveCamera(60,1,.04,1200);
const home=new THREE.Group();scene.add(home);const ceil=[],doorG=new THREE.Group();home.add(doorG);
let dirty=true,ready=false,K=5;
const tl=new THREE.TextureLoader(),texCache={};
function tex(u,srgb=true){if(texCache[u])return texCache[u];const t=tl.load(u,()=>{dirty=true;loaded()});pending++;t.encoding=srgb?THREE.sRGBEncoding:THREE.LinearEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return texCache[u]=t}
let pending=0,done=0,binFrac=0;
function loaded(){done++;bar()}
function bar(){const f=.6*binFrac+.4*(pending?done/pending:0);$('bar').style.width=(f*100).toFixed(1)+'%';if(ready&&done>=pending)finish()}
function lin(h){return new THREE.Color(h).convertSRGBToLinear()}
let pano,pmrem,env;
function finish(){if(finish.d)return;finish.d=1;const l=$('load');l.style.opacity=0;setTimeout(()=>l.remove(),800);dirty=true}

async function load(){
 const meta=await (await fetch('home.json')).json();K=meta.K;
 const res=await fetch('home.bin'),len=+res.headers.get('content-length')||0,rd=res.body&&res.body.getReader?res.body.getReader():null;let buf;
 if(rd&&len){const a=new Uint8Array(len);let o=0;for(;;){const{done:d,value}=await rd.read();if(d)break;a.set(value,o);o+=value.length;binFrac=o/len;bar()}buf=a.buffer}else{buf=await res.arrayBuffer()}
 binFrac=1;
 pano=await new Promise((ok,no)=>tl.load('pano.jpg',ok,undefined,no));pano.encoding=THREE.sRGBEncoding;
 const sky=new THREE.Mesh(new THREE.SphereGeometry(600,64,32),new THREE.MeshBasicMaterial({map:pano,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));sky.scale.z=-1;sky.renderOrder=-1;scene.add(sky);scene.userData.sky=sky;
 pmrem=new THREE.PMREMGenerator(R);
 const mats={},mirrors=[];
 for(const c of meta.chunks){
  const g=new THREE.BufferGeometry(),A=(o,T)=>new T(buf,o[0],o[1]/T.BYTES_PER_ELEMENT);
  g.setAttribute('position',new THREE.BufferAttribute(A(c.pos,Int16Array),3));
  if(c.uv)g.setAttribute('uv',new THREE.BufferAttribute(A(c.uv,Float32Array),2));
  if(c.uv2)g.setAttribute('uv2',new THREE.BufferAttribute(A(c.uv2,Uint16Array),2,true));
  if(c.col)g.setAttribute('color',new THREE.BufferAttribute(A(c.col,Uint8Array),3,true));
  if(c.nor)g.setAttribute('normal',new THREE.BufferAttribute(A(c.nor,Int8Array),3,true));
  g.setIndex(new THREE.BufferAttribute(A(c.idx,c.it===2?Uint16Array:Uint32Array),1));
  const info=meta.mats[c.mat];let m;
  if(c.mat==='mirror'&&c.g!=='GLASS'){mirrors.push(g);continue}
  if(c.g==='GLASS')m=new THREE.MeshBasicMaterial({color:lin('#C9D6DE'),transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide});
  else if(c.mat==='glow')m=new THREE.MeshBasicMaterial({color:new THREE.Color(1.9,1.55,1.05)});
  else if(c.mat==='shade')m=new THREE.MeshBasicMaterial({color:new THREE.Color(1.45,1.22,.92),side:THREE.DoubleSide});
  else if(c.mat==='wtop')m=new THREE.MeshBasicMaterial({color:lin('#0B1F3F')});
  else if(info.m>.5&&c.nor){m=new THREE.MeshStandardMaterial({color:lin(info.c),metalness:1,roughness:Math.max(.22,info.r),envMapIntensity:1.0});m.userData.env=1}
  else{
   const key=c.mat+'|'+(c.lm||'')+'|'+(c.col?1:0);
   if(!mats[key]){m=new THREE.MeshBasicMaterial({color:lin(info.c)});
    if(info.map&&c.uv)m.map=tex(info.map);
    if(c.lm){m.lightMap=tex(c.lm);m.lightMapIntensity=K;m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse += vec3(0.05);\n#include <aomap_fragment>')}}
    if(c.col){m.vertexColors=true;m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n#ifdef USE_COLOR\n vColor = vColor*vColor*8.0;\n#endif')}}
    if(!c.lm&&!c.col)m.color.multiplyScalar(.9);
    mats[key]=m}
   m=mats[key]}
  const mesh=new THREE.Mesh(g,m);mesh.scale.setScalar(.001);mesh.matrixAutoUpdate=false;mesh.updateMatrix();
  (c.g==='DOOR'?doorG:home).add(mesh);if(c.ceil)ceil.push(mesh)}
 // main door turns on its hinge
 const hinge=new THREE.Vector3(48*F,0,22.06*F);doorG.position.copy(hinge);doorG.children.forEach(o=>{o.position.sub(hinge);o.updateMatrix()});
 // mirrors become live reflections
 for(const g of mirrors){const p=g.attributes.position.array,n=g.attributes.normal.array;const groups={};
  for(let i=0;i<p.length/3;i++){const k=p[i*3]>10000?'e':'b';(groups[k]=groups[k]||[]).push(i)}
  for(const k in groups){const ids=groups[k],bb=new THREE.Box3();let nx=0,ny=0,nz=0;ids.forEach(i=>{bb.expandByPoint(new THREE.Vector3(p[i*3]/1000,p[i*3+1]/1000,p[i*3+2]/1000));nx+=n[i*3];ny+=n[i*3+1];nz+=n[i*3+2]});
   const sz=bb.getSize(new THREE.Vector3()),c=bb.getCenter(new THREE.Vector3()),nv=new THREE.Vector3(nx,ny,nz).normalize();
   const geo=k==='e'?new THREE.CircleGeometry(sz.y/2,72):new THREE.PlaneGeometry(Math.max(sz.x,sz.z),sz.y);
   const rf=new THREE.Reflector(geo,{textureWidth:1024,textureHeight:1024,color:0xb8b8b4,clipBias:.003});rf.position.copy(c).addScaledVector(nv,.001);rf.lookAt(c.clone().add(nv));home.add(rf)}}
 env=pmrem.fromEquirectangular(pano).texture;
 home.traverse(o=>{if(o.material&&o.material.userData.env){o.material.envMap=env;o.material.needsUpdate=true}});
 ready=true;bar();pick();onScroll();
}

// ---------- path ----------
const LP=W.map(w=>new THREE.Vector3(w[0]*F,w[2],w[1]*F)),LT=W.map(w=>new THREE.Vector3(w[3]*F,w[5],w[4]*F));
const CP=new THREE.CatmullRomCurve3(LP,false,'centripetal'),CT=new THREE.CatmullRomCurve3(LT,false,'centripetal');
const NSAMP=3000,AL=new Float32Array(NSAMP+1);{let a=0,pr=CP.getPoint(0);for(let i=1;i<=NSAMP;i++){const q=CP.getPoint(i/NSAMP);a+=q.distanceTo(pr);AL[i]=a;pr=q}}
const tOfWp=i=>i/(W.length-1),arcAt=t=>AL[Math.round(t*NSAMP)];
const SA=SW_.map(i=>arcAt(tOfWp(i)));
function tFromArc(a){let lo=0,hi=NSAMP;while(lo<hi){const m=(lo+hi)>>1;AL[m]<a?lo=m+1:hi=m}return lo/NSAMP}
const ease=x=>x<0?0:x>1?1:x*x*x*(x*(x*6-15)+10);
function place(){home.scale.set(M.fx?-1:1,1,M.fy?-1:1);home.rotation.set(0,-M.r*Math.PI/2,0);home.updateMatrixWorld(true);dirty=true}

let prog=0,cur=-1;const lp=new THREE.Vector3(),lt=new THREE.Vector3();
function onScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;prog=Math.max(0,Math.min(1,scrollY/max))*(NS-1);
 const k=Math.min(NS-2,Math.floor(prog)),t=prog-k;let e=ease((t-.16)/.68);if(reduce)e=t<.5?0:1;
 const a=SA[k]+e*(SA[k+1]-SA[k]),u=tFromArc(a);CP.getPoint(u,lp);CT.getPoint(u,lt);
 const near=Math.round(prog);if(near!==cur){cur=near;document.querySelectorAll('.stop').forEach((s,i)=>s.classList.toggle('on',i===cur));document.querySelectorAll('#dots button').forEach((b,i)=>b.classList.toggle('on',i===cur));drawPlan()}
 // door opens as you walk up to it
 doorG.rotation.y=-1.45*ease(k===0?(e-.05)/.55:1);
 meX=lp.x/F;meY=lp.z/F;meA=Math.atan2(lt.z-lp.z,lt.x-lp.x)*180/Math.PI;moveMe();
 $('hint').style.opacity=prog<.05?1:0;dirty=true}
addEventListener('scroll',onScroll,{passive:true});
$('dots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const max=document.documentElement.scrollHeight-innerHeight,y=max*(+b.dataset.i)/(NS-1);lenis?lenis.scrollTo(y,{duration:reduce?0:2.2}):scrollTo(0,y)});

// ---------- frame ----------
const wp=new THREE.Vector3(),wt=new THREE.Vector3();
function size(){const w=view.clientWidth,h=view.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;const hf=w>h?78:66,vf=2*Math.atan(Math.tan(hf*Math.PI/360)/cam.aspect)*180/Math.PI;cam.fov=Math.max(52,Math.min(82,vf));cam.updateProjectionMatrix();dirty=true}
addEventListener('resize',size);
function frame(t){
 if(lenis)lenis.raf(t);
 if(ready&&dirty){dirty=false;
  wp.copy(lp).applyMatrix4(home.matrixWorld);wt.copy(lt).applyMatrix4(home.matrixWorld);cam.position.copy(wp);cam.lookAt(wt);
  const up=lp.y>2.9;ceil.forEach(m=>m.visible=!up);
  const sky=scene.userData.sky;sky.position.copy(cam.position);const o=Math.max(0,Math.min(1,(lp.y-6)/6));sky.material.opacity=1-o;sky.material.transparent=o>0;sky.visible=o<1;
  R.render(scene,cam);annDraw()}
 requestAnimationFrame(frame)}
let lenis=null;
if(!reduce&&window.Lenis){lenis=new Lenis({duration:1.5,smoothWheel:true,wheelMultiplier:.8});lenis.on('scroll',onScroll)}
$('track').style.height=(NS*110)+'vh';
movePick();size();pick();requestAnimationFrame(frame);
load().catch(e=>{console.error(e);$('lmsg').textContent='The 3D home could not load. Please refresh the page.'});
})();
