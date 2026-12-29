// ---------- an automatic player. It is used to check that every phase can be won. ----------
function autoPilot(dt){const p=G.pl,ph=G.ph,I={mx:0,mz:0,dyaw:0,dpitch:0,fire:0,alt:0,up:0},o=aimOrigin(v3());let best=null,bd=1e9;for(const e of G.ents){if(e.dead||e.clk||!(e.team===1||G.alien&&e.d.bld&&!e.d.prop&&e.site===ph.site))continue;let d=e.p.distanceTo(p.p);if(e.team===0)d=e.mk?d*.4:d*1.3+90;if(p.al==='alant'&&e.team===0)d*=.5;if(e.k==='orb')d*=.6;if(e.k==='lancer')d*=.5;if(p.mode==='tank'&&e.d.air)d+=600;if(d<bd){bd=d;best=e}}
 const hum=G.auto===2,face=(tx,ty,tz,rate=2.6,wob=0)=>{if(hum){rate*=.5;tx+=sin(G.t*1.7)*bd*.03*wob;ty+=cos(G.t*2.3)*bd*.025*wob}const dx=tx-o.x,dy=ty-o.y,dz=tz-o.z,yw=atan2(dx,dz),pt=atan2(dy,hypot(dx,dz)),ey=wrap(yw-p.yaw),ep=pt-p.pitch;I.dyaw=-clamp(ey*8*dt,-rate*dt,rate*dt);I.dpitch=clamp(ep*8*dt,-rate*dt,rate*dt);return hypot(ey,ep)};
 const wp=ph.wp,engage=best&&bd<(p.mode==='jet'?3000:p.mode==='turret'?1100:wp?330:900);
 if(engage){const spd=p.al?{adart:700,askim:470,alant:170,astri:320}[p.al]:p.mode==='tank'?300:p.mode==='jet'?780:p.mode==='heli'?470:560,t=bd/spd,ty=best.p.y+(best.team===0?(best.top||8)*.45:(best.d.tall||0)*.9)+best.v.y*t+(p.al==='alant'?t*t*8:p.mode==='tank'&&!p.al?t*t*2.5:0);const err=face(best.p.x+best.v.x*t,ty,best.p.z+best.v.z*t,2.6,1);if(p.mode==='jet'){if(bd<240&&err>.8&&!(G.ext>0))G.ext=2.4;if(G.ext>0){G.ext-=dt;I.dyaw=0;I.dpitch=clamp((.06-p.pitch)*dt*4,-dt,dt)}}if(err<.12&&bd<900&&(!hum||sin(G.t*3)>-.5)){I.fire=1;if(best.mhp>60||p.mode==='jet'||best.k==='lancer'||p.V.en)I.alt=1}if(p.al==='alant'){const q=hypot(best.p.x-p.p.x,best.p.z-p.p.z);I.alt=best.team===0&&q<24?1:0}}
 if(p.mode==='heli'||p.mode==='tank'){if(wp&&!engage){let wx=wp[0],wz=wp[1];const d=hypot(wx-p.p.x,wz-p.p.z),R=World.T.rt;if(R&&p.mode==='tank'&&d>50){const nr=(x,z)=>{let b=0,q=1e9;R.forEach((r,i)=>{const e=hypot(r[0]-x,r[1]-z);if(e<q){q=e;b=i}});return b},i=nr(p.p.x,p.p.z),j=nr(wx,wz),k=clamp(i+(i===j?0:j>i?2:-2),0,R.length-1);wx=R[k][0];wz=R[k][1]}face(wx,o.y+(p.mode==='heli'?-2:1),wz,2);const al=abs(wrap(atan2(wx-p.p.x,wz-p.p.z)-p.yaw));I.mz=al<.5?(d>30?1:d>6?.35:0):.15;if(p.mode==='heli')I.up=p.agl>15?-1:0}
  else if(engage){if(G.stats.hitsOn!==G.ah||G.at===undefined||G.at>G.t){G.ah=G.stats.hitsOn;G.at=G.t}I.mz=p.mode==='tank'&&!p.al&&G.t-(G.at||0)>7&&G.t-(G.at||0)<40?1:bd>(p.al==='alant'&&best.team===0?14:p.mode==='tank'?150:230)?1:bd<110&&p.al!=='alant'?-.6:0;if(p.al==='alant'){const dx=best.p.x-p.p.x,dz=best.p.z-p.p.z,l=hypot(dx,dz)||1,q=best.team===0?1:0;I.mz=q*(dx*sin(p.yaw)+dz*cos(p.yaw))/l*min(1,l/20);I.mx=q*(-dx*cos(p.yaw)+dz*sin(p.yaw))/l*min(1,l/20)}else if(p.mode==='heli'){I.mx=sin(G.t*.6)>0?1:-1;I.up=p.agl<26?1:0}}
  else if(p.mode==='heli'){const tr=G.ents.find(e=>e.k==='truck'&&!e.dead&&!e.safe);if(tr){const d=hypot(tr.p.x-p.p.x,tr.p.z-p.p.z);face(tr.p.x,o.y,tr.p.z,2);I.mz=d>60?1:0}}}
 if(p.mode==='tank'&&!p.al){if(I.mz>.3&&abs(p.sp)<1.2)G.sk=(G.sk||0)+dt;else if(!(G.sb>0))G.sk=0;if(G.sk>2){G.sk=0;G.sb=2.2;G.ss=random()<.5?-1:1}if(G.sb>0){G.sb-=dt;I.mz=G.sb>1.1?-1:1;I.dyaw=G.ss*dt*(G.sb>1.1?1.1:.5)}}if(p.mode==='heli'&&engage&&G.t-(G.at||0)>8&&G.t-(G.at||0)<60){I.mz=1;I.up=p.agl<40?1:0}
 if(p.mode==='jet'&&!engage)face(0,o.y+((World.H(0,0)+260)-o.y)*.2,0,1.5);return I}

// ---------- one frame ----------
let LAST=0;
// a tank that has been pushing against something, or sitting in a river, for seven seconds is put back on the road
function unstick(dt,I){const p=G.pl;if(p.mode!=='tank'||p.al||p.hp<=0)return;const a=p.an||(p.an={x:1e9,z:0,t:0});if(hypot(p.p.x-a.x,p.p.z-a.z)>4.5){a.x=p.p.x;a.z=p.p.z;a.t=0;return}if(abs(I.mz)<.3)return;a.t+=dt;if(a.t<7)return;a.t=0;const T=World.T,W=World,L=[];for(const P of[T.rt,...(T.rd||[]).filter(r=>r.hw>2).map(r=>r.P)])if(P)for(const q of P){const d=hypot(q[0]-p.p.x,q[1]-p.p.z);if(d>7&&d<260)L.push([d+(P===T.rt?-25:0),q])}L.sort((m,n)=>m[0]-n[0]);for(const[,q]of L){if(abs(q[0])>1380||abs(q[1])>1380||T.wv&&WV.near(q[0],q[1],4,()=>1))continue;p.p.set(q[0],W.G(q[0],q[1],1e4)+.2,q[1]);p.sp=0;if(p.v)p.v.set(0,0,0);{const w=G.ph.wp,P=[T.rt,...(T.rd||[]).map(r=>r.P)].find(P=>P&&P.includes(q)),i=P?P.indexOf(q):0,s=P&&(P[min(P.length-1,i+1)]!==q?P[i+1]:[2*q[0]-P[i-1][0],2*q[1]-P[i-1][1]]);if(s){let y=atan2(s[0]-q[0],s[1]-q[1]);if(w&&cos(y-atan2(w[0]-q[0],w[1]-q[1]))<0)y+=PI;p.yaw=y;if(p.hy!==undefined)p.hy=y}}G.sb=0;a.x=1e9;say('Back on the road.',2);return}}
function update(dt,I){G.t+=dt;if(G.mode==='play'){G.tok=min(4.5,(G.tok||0)+dt*(1.6+THEATRES[G.TI].K*.36)*[.6,1,1.5][OPT().diff]);plMove(dt,I);unstick(dt,I);plFire(dt,I);entsStep(dt);shotsStep(dt);if(G.mode==='play')phaseStep(dt);if(G.alert)G.alert.l-=dt;const p=G.pl;Snd.heat+=(sat(hostiles()/7)-Snd.heat)*min(1,dt*.6);
   Snd.loop('rotor',p.mode==='heli',sat(p.v.length()/44));Snd.loop('eng',p.mode==='tank',sat(abs(p.sp)/20));Snd.loop('jet',p.mode==='jet',sat((p.sp-86)/104))}
 else{Snd.heat*=.98;if(G.pl&&G.mode!=='pause'){const p=G.pl;if(p.mode==='heli'){const r=p.m.getObjectByName('rotor');if(r)r.rotation.y+=dt*38}for(const e of G.ents)if(e.k==='radar'&&!e.dead){const d=e.m.getObjectByName('dish');if(d)d.rotation.y+=dt*.8}if(G.mode==='end'&&!G.win){/* the wreck burns */}}}
 if(G.mode!=='pause'){if(Gfx.pip)Gfx.pip.t+=dt;Life.step(dt);UAP.step(dt);Ruin.step(dt);Fx.step(dt)}if(G.pl){Alien.ribbons();Fx.shots(G.shots);camStep(dt);World.tick(G.t,G.pl.p,G.mode==='pause'?0:dt);if(World.bob)for(const b of World.bob){const k=b.userData.bob+G.t;b.position.y=World.sea-.1+sin(k*.9)*.22;b.rotation.x=sin(k*.7)*.05;b.rotation.z=cos(k*.8)*.08}}}
function frame(dt){const I=In.poll(dt);if(G.mode==='play'){if(In.hit.pause){UI.pause();In.clear();return}update(dt,G.auto?autoPilot(dt):I)}else{menuKeys();update(dt,I)}In.clear()}
// One frame that fails is logged and skipped. The game stops, and says so, only if frames keep failing for three seconds.
let BAD=0,BADT=0,STOP=false,MODE='';
function tick(now){if(STOP)return;if(!window.__hold)requestAnimationFrame(tick);const ms=now-LAST;LAST=now;const dt=min(.05,max(.001,ms/1000)||.016);
 try{frame(dt);if(G.mode!==MODE)document.body.dataset.mode=MODE=G.mode;if(G.pl){if(Gfx.ready||G.mode!=='title'){Gfx.render();if(!Boot.done)Boot.lit()}HUD.draw()}Perf.step(ms);BAD=0}
 catch(e){try{In.clear()}catch(x){}if(!BAD){BADT=now;console.error('Ember Sky: a frame failed and was skipped',e)}BAD++;if(BAD>20&&now-BADT>3000)halt('The game ran into a fault it could not get past.',e)}}
// The last resort: stop cleanly, say what happened in plain words, and offer a reload. It builds its own sheet, in case the menus are what failed.
function halt(msg,e){if(STOP)return;STOP=true;try{Snd.quiet();if(document.exitPointerLock&&In.lock)document.exitPointerLock();save()}catch(x){}MN=null;const u=UIr();u.innerHTML='';
 const sh=el('div','sheet'),b=el('div','body'),m=el('div','menu'),r=el('button','sel go','<span class="t">Reload the game</span>'),n=el('p','note');n.textContent=e?String(e.message||e).slice(0,180):'';
 b.append(el('div','mark','EMBER SKY'),el('div','tag red','Stopped'),el('h1','','Something went wrong'),el('p','',msg+' Everything up to your last finished mission is saved.'),m,n);m.append(r);sh.append(b);u.append(sh);
 r.onclick=()=>location.reload();addEventListener('keydown',k=>{if(k.code==='Enter'||k.code==='NumpadEnter'||k.code==='Space')location.reload()},true);$('fade').style.opacity=0;Boot.end();$('touch').classList.remove('on')}
// What the player sees while the game starts: a belt of twelve rounds that fills as the real work gets done, and one line saying what that work is.
const Boot={n:0,done:false,
 at(f,t){const b=$('belt');if(b){const k=round(sat(f)*12);if(k>this.n){this.n=k;for(let i=0;i<b.children.length;i++)b.children[i].classList.toggle('on',i<k)}}if(t)this.say(t)},
 say(t){const s=$('bsay');if(s)s.textContent=t},
 // lets the browser draw what was just written. A hidden tab draws nothing, so it never waits longer than a moment
 breath(){return new Promise(r=>{let d=0;const go=()=>{if(!d){d=1;r()}};requestAnimationFrame(()=>setTimeout(go,0));setTimeout(go,80)})},
 fail(msg,e){const b=$('boot');if(!b)return;b.classList.add('fail');b.innerHTML='';const p=el('p'),n=el('p','note'),r=el('button','','Reload');p.textContent=msg;n.textContent=e?String(e.message||e).slice(0,180):'';r.onclick=()=>location.reload();b.append(el('b','','Ember Sky'),p,r,n);try{r.focus()}catch(x){}},
 end(){this.done=true;const b=$('boot');if(b)b.remove();document.body.classList.remove('warm')},
 // the first picture is on the glass: the cover comes off
 lit(){Gfx.ready=true;if(this.done)return;mark('lit');this.end();requestAnimationFrame(()=>{$('fade').style.opacity=0})}};
function setTouch(){const b=document.body,on=matchMedia('(pointer:coarse)').matches||'ontouchstart'in window&&navigator.maxTouchPoints>0;b.classList.toggle('touch',!!on);if(!on)return;const t=In.ts;
 const pad=(id,cb)=>{const e=$(id),k=e.firstElementChild;let pid=null;const mv=ev=>{const r=e.getBoundingClientRect();let x=(ev.clientX-r.left-r.width/2)/(r.width/2),y=(ev.clientY-r.top-r.height/2)/(r.height/2);const L=hypot(x,y);if(L>1){x/=L;y/=L}k.style.transform=`translate(${x*46}px,${y*46}px)`;cb(x,y)};
  e.addEventListener('pointerdown',ev=>{pid=ev.pointerId;try{e.setPointerCapture(pid)}catch(_){}Snd.on();mv(ev);ev.preventDefault()});e.addEventListener('pointermove',ev=>{if(ev.pointerId===pid)mv(ev)});const up=ev=>{if(ev.pointerId!==pid)return;pid=null;k.style.transform='';cb(0,0)};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)};
 pad('tl',(x,y)=>{t.mx=x;t.mz=-y});pad('tr2',(x,y)=>{t.ax=x*abs(x);t.ay=-y*abs(y)});
 const hold=(id,k,v=1)=>{const e=$(id);e.addEventListener('pointerdown',ev=>{t[k]=v;Snd.on();ev.preventDefault()});const up=()=>{t[k]=0};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);e.addEventListener('pointerleave',up)};
 hold('tf','fire');hold('ta','alt');hold('tu','up',1);hold('td','up',-1);$('tp').addEventListener('pointerdown',ev=>{In.hit.pause=1;ev.preventDefault()})}
// performance marks (es:...) say when each part of the start finished; a speed test reads them back
const mark=n=>{try{performance.mark('es:'+n)}catch(e){}};
async function boot(){try{load()}catch(e){}Boot.at(2/12);mark('start');const cv=$('cv');let ok=true;try{const t=document.createElement('canvas').getContext('webgl2');ok=!!t;const x=t&&t.getExtension('WEBGL_lose_context');if(x)x.loseContext()}catch(e){ok=false}if(!ok){Boot.fail('This game needs WebGL 2, which this browser has switched off or does not have.');return}
 try{for(const w of[600,700])document.fonts.load(w+' 20px "Barlow Condensed"').catch(()=>{})}catch(e){}
 try{Gfx.init(cv);mark('gfx');
  // the pictures are unpacked on another processor core while the ground is built on this one
  let got=0;const ph=Photo.load(p=>{got=p;Boot.at(7/12+p*3/12,p<1?'Unpacking the pictures':'')});ph.catch(()=>{});
  initMats();Fx.init();HUD.init();In.init(cv);setTouch();if(window.__q){Gfx.set(window.__q)}addEventListener('resize',()=>{Gfx.size();HUD.size()});
  // under the play window, when it does not fill the browser: what it is, and the one button that makes it bigger
  Gfx.onsize=()=>{const s=$('matsay');if(s)s.textContent=`${WIN[OPT().win]} of the screen, drawn at ${Gfx.w} by ${Gfx.h}. Options, Picture changes it.`};Gfx.onsize();
  if(window.Box)Box.pick=m=>{OPT().win=m;save();Gfx.onsize();if(MN&&MN.o.h==='Picture')MN.draw()};
  // a graphics card that stops answering (sleep, a driver update) gets a message and a reload, not a black picture
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();halt('The graphics card stopped answering. That can happen after the computer sleeps or its driver is updated.')});cv.addEventListener('webglcontextrestored',()=>location.reload());
  // leaving the tab, or letting go of the mouse, pauses a mission instead of leaving you under fire
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.mode==='play'&&!G.auto)UI.pause()});
  Boot.say('Raising the ground');await Boot.breath();G.TI=SV.run?SV.run.ti:0;World.build(THEATRES[G.TI]);mark('ground');Boot.at(7/12,'Unpacking the pictures');
  try{await ph}catch(e){Boot.fail('The picture files could not be read. Check the connection, then reload.',e);throw e}
  mark('pictures');UI.toTitle();mark('menu');Boot.at(10/12,'Warming up the picture');document.body.classList.add('warm');LAST=performance.now();if(!window.__hold)requestAnimationFrame(tick);else{Boot.lit();return}
  // The menu is up and answers from here. Behind it the graphics card builds its shaders side by side, without holding the page,
  // and the two big picture blocks are handed over one at a time. The first picture is drawn when all of that is done.
  await Boot.breath();let wait=Promise.resolve();try{window.__spTarget=1;wait=Gfx.r.compileAsync(Gfx.scene,Gfx.cam)}catch(e){}finally{window.__spTarget=0}
  for(const k of['uPC','uPN']){await Boot.breath();try{if(!Gfx.ready&&Gfx.r.initTexture)Gfx.r.initTexture(U[k].value)}catch(e){}}Boot.at(11/12);
  await Promise.race([wait.catch(()=>{}),new Promise(r=>setTimeout(r,30000))]);Boot.at(1);Gfx.ready=true;
  // the maps for Real places are fetched quietly once the game is up, so that mode opens without a wait
  setTimeout(()=>{try{if(typeof WVZ==='undefined'&&!(navigator.connection&&navigator.connection.saveData)){const l=document.createElement('link');l.rel='prefetch';l.as='script';l.href='wvdata.js';document.head.append(l)}}catch(e){}},5000);
  // the offline copy keeps the picture file too (it is fetched by the worker, so the page's own list does not show it)
  try{if(/\.github\.io$/.test(location.hostname)&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>setTimeout(()=>{r.active&&r.active.postMessage({keep:[new URL('photo.bin',location.href).href]})},9000)).catch(()=>{})}catch(e){}
 }catch(e){if(!$('boot')||!$('boot').classList.contains('fail'))Boot.fail('The game could not start.',e);throw e}}
// for the test scripts
function adv(sec,render=true){const n=round(sec*30);for(let i=0;i<n;i++)frame(1/30);if(render&&G.pl){Gfx.render();HUD.draw()}}
addEventListener('error',e=>{if(G.mode==='boot'&&!Boot.done&&e.error)Boot.fail('The game could not start.',e.error)});
boot().catch(e=>console.error('Ember Sky: start-up failed',e));
