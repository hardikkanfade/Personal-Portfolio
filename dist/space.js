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
el.onpointerdown=e=>{moved=false;drag={x:e.clientX,y:e.clientY,a:spin,b:pitch,i:hit(e)};el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;spin=drag.a+dx*.012;pitch=Math.max(.48,Math.min(.69,drag.b+dy*.004));if(Math.hypot(dx,dy)>5)drag.i=-1}else{hover=hit(e);el.style.cursor=hover<0?'grab':'pointer'}draw()};
el.onpointerup=()=>{if(drag&&drag.i>=0)select(drag.i);drag=null;hover=-1;draw()};el.onpointercancel=el.onpointerleave=()=>{drag=null;hover=-1;draw()};
document.querySelector('#prev').onclick=()=>step(-1);document.querySelector('#next').onclick=()=>step(1);
motion.onclick=()=>{paused=!paused;sync()};el.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Enter',' '].includes(e.key)){e.preventDefault();if(e.key==='Enter')dest.click();else if(e.key===' ')motion.click();else step(e.key==='ArrowRight'?1:-1)}};
new ResizeObserver(()=>{const d=Math.min(devicePixelRatio,2);el.width=Math.round(el.clientWidth*d);el.height=Math.round(el.clientHeight*d);draw()}).observe(el);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(el);reduced.onchange=()=>{paused=reduced.matches;sync()};select(0);sync();
})();
;(()=>{
const home=!page, orbit=document.querySelector('.explorer'),stage=document.createElement('section');
stage.className='showcase';
if(home){orbit.before(stage);orbit.hidden=true}
else{
 const host=document.querySelector('article,main>.inner'),head=document.createElement('div'),copy=document.createElement('div');
 head.className='artHead';host.prepend(head);head.append(copy,stage);
 while(head.nextElementSibling){const n=head.nextElementSibling;copy.append(n);if(n.matches(item?'h1':'p'))break}
}
const seed=[...(slug||page)].reduce((s,c)=>(s*31+c.charCodeAt(0))>>>0,17);
const work=entries.filter(x=>x.section==='projects'&&x.visual);
const slides=page==='projects'&&!item?work:home?[{title:'Hardik Kanfade',visual:'/hardik-hd.png'},...work.filter(x=>x.demo)]:item?[item]:selected;
let moved=false,n=0,angle=home?-18:-21,tilt=-9,drag,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
const style=item?'hsl('+(seed%360)+' 70% 68%)':'#ad91ff';
stage.style.setProperty('--accent',style);
const device=home?'console':page==='about'?'badge':page==='contact'?'letter':page==='research'?'atom':page==='certificates'?(item?'frame':'medal'):!item?'stack':/Mobile/.test(item.category)?'phone':/AI|vision/.test(item.category)?'chip':/cloud|systems|APIs/.test(item.category)?'server':'monitor';
const labels={console:'Portfolio console',badge:'Profile pass',letter:'Envelope',atom:'Research model',medal:'Award medal',frame:'Credential',stack:'Project stack',phone:'Mobile preview',chip:'AI processor',server:'Server rack',monitor:'Desktop preview'};
stage.innerHTML=`<div class="scene" tabindex="0" role="group" aria-label="${labels[device]}. Drag or use arrow keys to rotate."><div class="floatArt"><div class="form3 ${device}"></div></div></div><div class="artControls"><button class="turn" aria-label="Rotate object">↻</button><button class="action"></button><button class="freeze"></button></div>`;
const find=s=>stage.querySelector(s),obj=find('.form3'),action=find('.action'),scene=find('.scene');
const box=(w,h,d,x,y,z,face='',color='var(--accent)',rx=0,ry=0)=>`<div class="solid" style="width:${w}em;height:${h}em;transform:translate3d(${x-w/2}em,${y-h/2}em,${z}em) rotateX(${rx}deg) rotateY(${ry}deg);--paint:${color}">${[[w,h,0,0,d/2],[w,h,0,180,d/2],[d,h,0,90,w/2],[d,h,0,-90,w/2],[w,d,90,0,h/2],[w,d,-90,0,h/2]].map(([a,b,r,t,v],i)=>`<div class="facet" style="width:${a}em;height:${b}em;transform:translate(-50%,-50%) rotateX(${r}deg) rotateY(${t}deg) translateZ(${v}em)">${i?'':face}</div>`).join('')}</div>`;
const repeat=(len,fn)=>Array.from({length:len},(_,i)=>fn(i)).join('');
const image=src=>`<img draggable="false" src="${src}" alt="">`,ink='#201c37',white='#eeeaff',gold='#ffbf51';
function draw(){
 const x=slides[n],src=x?.visual,preview=src?image(src):'',tag=(text)=>`<b>${text}</b>`;
 let a='';
 switch(device){
 case 'console':
 a=box(52,64,9,0,0,0,'','#c9b6ff')+box(46,36,2,0,-10,5,`<div class="glass">${preview}<strong>${n?'PROJECT '+String(n).padStart(2,'0'):'HK · PORTFOLIO'}</strong></div>`,ink)+box(15,5,3,-13,19,6,'',ink)+box(5,15,3,-13,19,6.1,'',ink)+box(7,7,3,10,21,6,tag('B'),'#7e4af3')+box(7,7,3,19,16,6,tag('A'),'#ff795d')+repeat(5,i=>box(1,4,.5,9+i*2,28,4.7,'',ink));break;
 case 'badge':a=box(39,52,3,0,4,0,image('/hardik-hd.png')+tag('HARDIK · PCCOE'),white)+box(10,8,4,0,-22,0,'',ink)+box(6,16,1,0,-31,0);break;
 case 'letter':a=box(59,35,4,0,7,0,'<div class="flap"></div>')+box(46,30,1,0,-7,0,tag('@ HARDIK'),white);break;
 case 'atom':a=repeat(3+seed%3,i=>`<div class="ellipse3" style="transform:rotateZ(${i*180/(3+seed%3)}deg) rotateX(67deg)"><div style="animation-delay:-${i*.65}s"></div></div>`)+box(12,12,12,0,0,0,tag(item?String(selected.indexOf(item)+1):'AI'),style,24,35);break;
 case 'medal':a=box(27,31,3,0,-14,0,'','#8258ee')+repeat(9,i=>`<div class="coin" style="transform:translateZ(${i*.7}em)">★</div>`);break;
 case 'frame':a=box(57,41,4,0,0,0,proof(item)?image(photo(item,true)):tag(item.category),gold)+box(10,11,2,20,18,3,tag('★'));break;
 case 'stack':a=repeat(3,i=>box(52,32,3,0,(i-1)*10,(i-1)*12,image(work[(n+2-i)%work.length].visual),[ink,style,white][i],0));break;
 case 'phone':a=box(30,57,5,0,0,0,preview,ink)+box(9,1,1,0,25,3,'',white);break;
 case 'chip':a=repeat(9,i=>[-1,1].map(k=>box(57,1.6,2,0,k*(i*2.3+2),0,'',gold)+box(1.6,57,2,k*(i*2.3+2),0,0,'',gold)).join(''))+box(46,46,7,0,0,0,preview,ink);break;
 case 'server':a=repeat(3,i=>box(49,12,26,0,(i-1)*15,0,i===1?tag('●  '+item.category):tag('▥ ▥ ▥ ▥    ●'),i===1?style:ink));break;
 default:a=box(58,36,5,0,-6,0,preview,ink)+box(6,15,5,0,17,0)+box(31,3,16,0,25,0);
 }
 obj.innerHTML=a;
 const back=obj.querySelector(device==='chip'?'.solid:last-child .facet:nth-child(2)':'.facet:nth-child(2)');
 if(back){const mark=document.createElement('b');mark.textContent=item?.stack?.split(',').slice(0,5).join(' / ')||item?.category|| (device==='badge'?'Computer Engineering · Pune':labels[device]);mark.style.cssText='font-size:2.6em;padding:1em;color:white;background:#18142d;overflow-wrap:anywhere;max-width:100%';back.append(mark)}
 if(device==='server'&&item.stack)obj.querySelectorAll('.solid').forEach((s,i)=>{s.querySelector('.facet b').textContent='● '+(item.stack.split(',')[i]||'HK').trim()});
 if(home)obj.querySelectorAll('.solid').forEach((part,i)=>{if(i>=2&&i<=5)part.onclick=()=>{if(!moved)advance(i===4||i===2?-1:1)}});

}
const browse=home||!item&&selected.length;
function update(){
 draw();action.textContent=browse?'Next '+(home||page==='projects'?'project':page==='research'?'paper':'certificate'):device==='letter'?'Open mail app':'Flip over';
 if(browse){
 let a=find('.track');if(!a){a=document.createElement('a');a.className='track';stage.append(a)}
 const x=slides[n];a.href=home&&!n?'/about/':link(x);a.textContent=x.title+' ↗';
 }
}
function orient(){obj.style.transform=`rotateX(${tilt}deg) rotateY(${angle}deg)`}
function rotate(d){angle+=d;orient()}
function advance(d){n=(n+d+slides.length)%slides.length;update();rotate(d*360)}
action.onclick=()=>browse?advance(1):device==='letter'?location.href='mailto:'+email:rotate(180);
find('.turn').onclick=()=>rotate(60);
function freeze(){stage.classList.toggle('quiet',paused);find('.freeze').textContent=paused?'Play':'Pause'}
find('.freeze').onclick=()=>{paused=!paused;freeze()};
scene.onpointerdown=e=>{moved=false;drag={x:e.clientX,y:e.clientY,a:angle,b:tilt};e.target.setPointerCapture(e.pointerId);obj.style.transition='none'};
scene.onpointermove=e=>{if(drag){if(Math.abs(e.clientX-drag.x)>5)moved=true;angle=drag.a+(e.clientX-drag.x)*.85;tilt=Math.max(-65,Math.min(65,drag.b-(e.clientY-drag.y)*.4));orient()}};
scene.onlostpointercapture=()=>{drag=null;obj.style.transition=''};
scene.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();rotate(e.key==='ArrowRight'?20:-20)}};
if(home){const tip=document.createElement('div');tip.className='hint';tip.textContent='A / B to browse · Drag to rotate';stage.append(tip)}
 if(home){const mode=document.createElement('button');mode.className='flipView';mode.textContent='Portrait orbit';stage.append(mode);mode.onclick=()=>{stage.hidden=!stage.hidden;orbit.hidden=!stage.hidden;(stage.hidden?orbit:stage).append(mode);mode.textContent=stage.hidden?'Portfolio console':'Portrait orbit';mode.focus({preventScroll:true})}}
orient();update();freeze();
})();
