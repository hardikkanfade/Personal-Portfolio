if(!page){
 const orbit=document.querySelector('.explorer'),skills=['Python','JavaScript','TypeScript','React','TensorFlow','Docker','PostgreSQL','GitHub'];
 const deck=document.createElement('div');deck.className='deck';orbit.before(deck);orbit.hidden=true;
 deck.innerHTML=`<div class="machine"><div class="housing"><div class="panel"><img src="/hardik-hd.png" alt="Hardik Kanfade"><div class="lcd" aria-live="polite"><b></b><a></a></div><button class="dial" aria-label="Next technology" title="Turn to change technology"></button></div><div class="switches">${skills.map((s,i)=>`<button aria-label="${s}" data-key="${i+1}"><span><i>${i+1}</i><img alt="" src="/${s.toLowerCase()}.svg">${s}</span></button>`).join('')}<button data-key="ArrowLeft" aria-label="Previous matching project"><span>←</span></button><button data-key="ArrowRight" aria-label="Next matching project"><span>→</span></button><button data-key="Enter"><span>Open project ↵</span></button></div></div></div><div class="manual">Press 1–8 to pick a skill · ← → to browse</div>`;
 const mode=document.createElement('div');mode.className='modes';mode.innerHTML='<button aria-pressed="true">Keyboard</button><button aria-pressed="false">Portrait orbit</button>';deck.append(mode);
 const housing=deck.querySelector('.housing'),dial=deck.querySelector('.dial'),keys=[...deck.querySelectorAll('[data-key]')],screen=deck.querySelector('.lcd a');
 let skill=0,index=0,turn=0,origin;
 let audio;
 const sound=document.createElement('button');sound.textContent='Sound off';sound.setAttribute('aria-pressed','false');deck.querySelector('.manual').append(sound);
 function clickSound(){
  if(!audio||sound.getAttribute('aria-pressed')!=='true')return;
  for(const delay of [0,.065]){
   const start=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(delay?920:610,start);o.frequency.exponentialRampToValueAtTime(110,start+.03);g.gain.setValueAtTime(.14,start);g.gain.exponentialRampToValueAtTime(.0001,start+.045);o.connect(g).connect(audio.destination);o.start(start);o.stop(start+.05);
  }
 }
 sound.onclick=()=>{audio??=new AudioContext();audio.resume();const on=sound.getAttribute('aria-pressed')!=='true';sound.setAttribute('aria-pressed',String(on));sound.textContent=on?'Sound on':'Sound off';clickSound()};
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)keys.forEach((k,i)=>k.firstElementChild.animate([{transform:'translateZ(70px)',opacity:0},{transform:'translateZ(8px)',opacity:1,offset:.75},{transform:'translateZ(14px)'}],{duration:510,delay:i*45,fill:'backwards'}));
 function display(){
  const list=entries.filter(x=>x.section==='projects'&&x.stack?.toLowerCase().includes(skills[skill].toLowerCase()));index=(index+list.length)%list.length;
  deck.querySelector('.lcd b').textContent=`${skills[skill]}  /  ${index+1} of ${list.length}`;
  screen.textContent=list[index].title;screen.href=link(list[index]);screen.title=screen.textContent;
  keys.slice(0,8).forEach((key,i)=>key.setAttribute('aria-pressed',i===skill));dial.style.transform=`rotate(${turn*45}deg)`;
 }
 function choose(delta){turn+=delta;skill=(skill+delta+8)%8;index=0;display()}
 keys.forEach((key,i)=>key.onclick=()=>{clickSound();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)key.firstElementChild.animate([{transform:'translateZ(14px)'},{transform:'translateZ(2px)',offset:.35},{transform:'translateZ(14px)'}],190);
  if(i<8)choose(i-skill);else if(i===10)screen.click();else{index+=i===8?-1:1;display()}
 });
 dial.onpointerdown=e=>{origin={p:e.clientX-e.clientY,moved:false};dial.setPointerCapture(e.pointerId)};
 dial.onpointermove=e=>{if(!origin||origin.done)return;const d=e.clientX-e.clientY-origin.p;if(Math.abs(d)>20){choose(Math.sign(d));origin.p=e.clientX-e.clientY;origin.moved=true}};
 dial.onclick=e=>{if(!e.detail||!origin?.moved)choose(1);origin=null};dial.onpointercancel=()=>origin=null;dial.onpointerup=()=>{if(origin)origin.done=true};
 const machine=deck.firstElementChild;
 machine.onpointermove=e=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches||origin&&!origin.done)return;const r=machine.getBoundingClientRect();housing.style.transform=`rotateX(${23-14*((e.clientY-r.top)/r.height-.5)}deg) rotateY(${16*((e.clientX-r.left)/r.width-.5)}deg) rotateZ(-7deg)`};machine.onpointerleave=()=>housing.style.transform='';
 [...mode.children].forEach((btn,i)=>btn.onclick=()=>{deck.hidden=!!i;orbit.hidden=!i;(i?orbit:deck).append(mode);[...mode.children].forEach(b=>b.setAttribute('aria-pressed',b===btn));btn.focus({preventScroll:true})});
 document.addEventListener('keydown',e=>{if(deck.hidden||e.metaKey||e.ctrlKey||e.altKey||e.repeat||!machine.getBoundingClientRect().height||machine.getBoundingClientRect().bottom<0||e.key==='Enter'&&e.target.closest('a,button'))return;const b=keys.find(k=>k.dataset.key===e.key);if(b){e.preventDefault();b.click();if(e.key!=='Enter')screen.focus({preventScroll:true})}});display();
}

(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(matchMedia('(pointer:fine)').matches){
 let last;
 document.addEventListener('pointermove',e=>{
  const card=e.target.closest('.card');
  if(last&&last!==card)last.style.transform='';last=card;
  if(!card||reduced.matches)return;
  const r=card.getBoundingClientRect();card.style.transform=`perspective(950px) rotateY(${9*((e.clientX-r.left)/r.width-.5)}deg) rotateX(${-9*((e.clientY-r.top)/r.height-.5)}deg) translateZ(6px)`;
 });
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget&&last)last.style.transform=''})
}
const el=document.querySelector('#space');if(!el)return;
const ctx=el.getContext('2d'),dest=document.querySelector('#destination'),motion=document.querySelector('#motion');
const projects=['designforge-multi-agent-requirements-to-system-design','music-sync','handwritten-classification','disaster-relief-simulation'].map(s=>entries.find(x=>x.slug===s));
const colors=['#bc95ff','#51f5df','#ffab60','#81afff'];
const tau=2*Math.PI,{sin,cos}=Math;
let spin=.54,pitch=.60,t=0,selected=0,paused=reduced.matches,drag=null,hover=-1,points=[],lastTime=0,frame,visible=true;
const stars=Array.from({length:108},(_,i)=>[sin(i*416.71)*279,cos(i*88.9)*254,.5+(i%6)/5]);
function rotate([x,y,z],a,b,c){let u=x*cos(a)-z*sin(a),v=z*cos(a)+x*sin(a),w=y*cos(b)-v*sin(b);return [u*cos(c)-w*sin(c),u*sin(c)+w*cos(c),v*cos(b)+y*sin(b)]}
function project(x,y,z){const k=950/(950-z);return [x*k,y*k-(k-1)*155,z,k]}
function orbit(a){return project(...rotate([238*cos(a),238*sin(a),0],0,pitch,-.42))}
function path(ps){ctx.beginPath();ps.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y))}
function disc(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()}
function glow(x,y,r,color){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'66');g.addColorStop(1,color+'00');disc(x,y,r,g)}
// Closed polygon meshes, rotated in world space and depth sorted before projection.
const cube=[],ring=[],gem=[];
for(let axis=0;axis<3;axis++)for(let side of [-1,1])cube.push([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{let a=[u*23,v*23];a.splice(axis,0,side*23);return a}));
function torus(a,b){return [(27+9*cos(b))*cos(a),(27+9*cos(b))*sin(a),9*sin(b)]}
for(let i=0;i<32;i++)for(let j=0;j<10;j++)ring.push([[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>torus((i+u)*tau/32,(j+v)*tau/10)));
for(let j=0;j<6;j++)for(let s of [-1,1])gem.push([[0,s*42,0],...[j,j+1].map(n=>[30*cos(n*tau/6),0,30*sin(n*tau/6)])]);
function mesh(faces,hue,a,b,c){
 const polys=faces.map(f=>f.map(p=>rotate(p,a,b,c)));const depth=f=>f.reduce((s,p)=>s+p[2],0)/f.length;
 polys.sort((a,b)=>depth(a)-depth(b));
 for(const f of polys){const sub=p=>p.map((v,k)=>v-f[0][k]),[x,y,z]=sub(f[1]),[u,v,w]=sub(f[2]);let i=y*w-z*v,j=z*u-x*w,k=x*v-y*u;
 const light=(k<0?-1:1)*(-.46*i-.72*j+.5*k)/(Math.hypot(i,j,k)||1);
 path(f);ctx.closePath();ctx.fillStyle=`hsl(${hue} 88% ${42+light*37}%)`;ctx.fill();ctx.strokeStyle=faces===ring?ctx.fillStyle:'#ffffff97';ctx.lineWidth=faces===ring?.9:1.45;ctx.stroke()}
}
function bot(){
 const box=(x,y,w,h,r,col)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=col;ctx.fill()};
 const silver=ctx.createLinearGradient(-18,-31,15,28);silver.addColorStop(0,'#fff');silver.addColorStop(.6,'#ffd7af');silver.addColorStop(1,'#dd763a');
 ctx.rotate(.17*sin(t*1.6));box(-2,-39,4,15,2,'#ffb770');disc(0,-39,5,'#ffab60');
 for(const k of [-1,1]){disc(k*32,0,8,'#ff8b38');disc(k*18,27+4*sin(t*3+k),7,silver)}
 box(-32,-26,64,49,19,silver);box(-26,-19,52,34,14,'#170f29');for(let k of [-1,1])box(k*11-3+4*sin(t),-9,6,cos(t*2)>.98?2:13,3,'#77fff1');
}
function draw(){
 const scale=el.width/630;ctx.setTransform(scale,0,0,scale,el.width/2,el.height/2);ctx.clearRect(-320,-300,640,600);
 stars.forEach(([x,y,r],j)=>{if(Math.hypot(x,y)>195){ctx.globalAlpha=.48+.32*sin(t+j);disc(x,y,r,'#dfd4ff')}});ctx.globalAlpha=1;
 points=projects.map((_,i)=>orbit(spin+i*tau/4));
 for(const front of [false,true]){
 ctx.save();if(!front){ctx.beginPath();ctx.rect(-330,-310,660,620);ctx.arc(0,0,187,0,tau);ctx.clip('evenodd')}
 for(let j=0;j<3;j++){const f=[1,1.055,.946][j];ctx.save();ctx.scale(f,f);ctx.strokeStyle=j?'#bfaeff50':'#c8afffc9';ctx.lineWidth=j?1:1.6;ctx.setLineDash(j===1?[2,7]:[]);path(Array.from({length:111},(_,n)=>orbit((front?0:Math.PI)+Math.PI*n/110)));ctx.stroke();ctx.restore()}
 for(let n=0;n<18;n++){let [x,y,z,k]=orbit(t*.24+n*tau/18);if((z>=0)===front)disc(x,y,k*2.35,'#f3eaff')}
 ctx.restore();
 }
 points.forEach(([x,y,z,k],i)=>{ctx.save();ctx.translate(x,y);const size=k*(hover===i?1.18:1);ctx.scale(size,size);glow(0,0,60,colors[i]);if(i===selected||i===hover){ctx.strokeStyle=colors[i];ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,46,0,tau);ctx.stroke()}
 if(i===0)mesh(cube,262,t*.6+.65,.63,.24);if(i===1)mesh(ring,173,.76+.42*sin(t),.45,t*.37);if(i===2)bot();if(i===3)mesh(gem,217,t*.75,.25,-.28);ctx.restore()});
}
function tick(now){const dt=Math.min(.05,(now-lastTime)/1000);lastTime=now;frame=0;if(!paused&&visible){if(!drag&&hover<0){t+=dt;spin+=dt*.144}draw();frame=requestAnimationFrame(tick)}}
function sync(){cancelAnimationFrame(frame);motion.textContent=paused?'▶':'Ⅱ';motion.setAttribute('aria-label',paused?'Resume motion':'Pause motion');draw();if(visible&&!paused)frame=requestAnimationFrame(tick)}
function select(i){selected=(i+4)%4;const p=projects[selected];dest.textContent=p.title+' ↗';dest.href=link(p);dest.style.color=colors[selected];draw()}
function step(direction){spin-=direction*tau/4;select(selected+direction)}
function hit(e){const r=el.getBoundingClientRect();return points.findIndex(([x,y,z,k])=>Math.hypot((e.clientX-r.left-r.width/2)*630/r.width-x,(e.clientY-r.top-r.height/2)*630/r.width-y)<Math.max(46*k,38))}
el.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,a:spin,b:pitch,i:hit(e)};el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;spin=drag.a+dx*.012;pitch=Math.max(.48,Math.min(.69,drag.b+dy*.004));if(Math.hypot(dx,dy)>5)drag.i=-1}else{hover=hit(e);el.style.cursor=hover<0?'grab':'pointer'}draw()};
el.onpointerup=()=>{if(drag&&drag.i>=0)select(drag.i);drag=null;hover=-1;draw()};el.onpointercancel=el.onpointerleave=()=>{drag=null;hover=-1;draw()};
document.querySelector('#prev').onclick=()=>step(-1);document.querySelector('#next').onclick=()=>step(1);
motion.onclick=()=>{paused=!paused;sync()};el.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Enter',' '].includes(e.key)){e.preventDefault();if(e.key==='Enter')dest.click();else if(e.key===' ')motion.click();else step(e.key==='ArrowRight'?1:-1)}};
new ResizeObserver(()=>{const d=Math.min(devicePixelRatio,2);el.width=Math.round(el.clientWidth*d);el.height=Math.round(el.clientHeight*d);draw()}).observe(el);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(el);reduced.onchange=()=>{paused=reduced.matches;sync()};select(0);sync();
})();
