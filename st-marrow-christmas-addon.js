/* ST. MARROW - CHRISTMAS ADD-ON (rebuilt)
   Load AFTER the main game script, as the last script before </body>:
   <script src="st-marrow-christmas-addon.js"></script>
   Or paste the whole contents inside a <script> tag placed after the main game script. */
(()=>{
// ================= MENU THEME =================
const css=document.createElement('style');
css.textContent=`
:root{--ac:#f0c24b;--fg:#fff6e6;--bg:#06140c}
html,body{background:radial-gradient(ellipse at 70% 40%,#1d4a2c 0%,#0b2215 45%,#050d08 100%)!important}
#menu{background:linear-gradient(90deg,rgba(4,18,10,.92) 0,rgba(4,18,10,.78) 38%,rgba(4,18,10,0) 75%)!important}
#menu::before{content:'';position:absolute;top:0;left:0;right:0;height:10px;background:repeating-linear-gradient(90deg,#d6222e 0 12px,#f7f7f0 12px 24px);box-shadow:0 2px 10px rgba(214,34,46,.6);animation:none}
#menu::after{content:'';position:absolute;bottom:0;left:0;right:0;height:10px;background:repeating-linear-gradient(90deg,#1f8a4c 0 12px,#d6222e 12px 24px);opacity:.9}
.eye{color:#e9d9a0!important;letter-spacing:.3em}
h1{color:#fff6e6;text-shadow:0 0 24px rgba(255,80,80,.55),0 0 6px #d6222e,3px 3px 0 #0b3a1e!important;font-family:Georgia,"Times New Roman",serif;letter-spacing:.06em;animation:none!important}
h1 small{color:#ffd861!important;text-shadow:0 0 12px #b8860b!important;font-family:Georgia,serif;letter-spacing:.35em}
.blood{height:8px;border-radius:4px;background:repeating-linear-gradient(-45deg,#d6222e 0 14px,#f7f7f0 14px 28px)!important;box-shadow:0 0 16px rgba(214,34,46,.6)!important}
label{color:#f0d890!important}
input{background:rgba(255,255,255,.08)!important;border-bottom:1px solid #f0c24b!important;color:#fff6e6!important}
input:focus{border-color:#ffffff!important}
button{background:rgba(160,20,28,.55)!important;border:1px solid #f7f7f0!important;color:#fff6e6!important;border-radius:6px;transition:transform .12s,background .12s}
button:hover{background:#1f8a4c!important;color:#fff!important;transform:translateX(4px)}
.big{border-left:4px solid #f0c24b!important;background:linear-gradient(90deg,rgba(214,34,46,.55),rgba(214,34,46,0))!important;border-radius:0 8px 8px 0}
.big:hover{background:linear-gradient(90deg,#1f8a4c,rgba(31,138,76,0))!important}
.big i{color:#ffd861!important}
.keys b{background:rgba(255,255,255,.08);border-color:#f0c24b!important;color:#fff6e6!important}
#info{color:#e8f5d8!important}
#m-msg h2,#m-pause h2{color:#ffd861!important}
#menu.c{background:rgba(4,18,10,.88)!important}
#m-menu-snow{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}
#m-menu-snow i{position:absolute;top:-10px;color:#fff;opacity:.85;font-style:normal;animation:msnow linear infinite}
@keyframes msnow{to{transform:translate3d(var(--dx,0),110vh,0) rotate(360deg)}}
#m-main,#m-modes,#m-friends,#m-name,#m-msg,#m-pause{position:relative;z-index:1}
`;
document.head.appendChild(css);

document.title='ST. MARROW \u2014 A Christmas Nightmare';
const sm=document.querySelector('h1 small');if(sm)sm.textContent='A CHRISTMAS NIGHTMARE';
const ey=document.querySelector('.eye');if(ey)ey.textContent+=' \u00b7 CHRISTMAS EVE';
const h1=document.querySelector('#m-main h1');if(h1&&h1.firstChild)h1.firstChild.textContent='ST.\u00a0MARROW ';

// falling snow + floating menu ornaments
const menu=document.getElementById('menu');
const snowBox=document.createElement('div');snowBox.id='m-menu-snow';menu.prepend(snowBox);
for(let i=0;i<60;i++){const f=document.createElement('i');f.textContent=['\u2745','\u2022','\u2744','\u2727'][i%4];
 f.style.left=(Math.random()*100)+'%';f.style.fontSize=(8+Math.random()*16)+'px';
 f.style.animationDuration=(7+Math.random()*9)+'s';f.style.animationDelay=(-Math.random()*16)+'s';
 f.style.setProperty('--dx',((Math.random()-.5)*80)+'px');snowBox.appendChild(f)}

// ================= SANTA MONSTER (in-game) =================
// Note: the in-game code uses `T`, `E`, `ghost`, `mkAv`, `animE`, `build`, `NT`, `msg`, `S`, `LS`, `G` etc. from the main game script.
const MS=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o||{}));
const XM=[0xff2020,0x30ff60,0xffd040,0x4090ff].map(c=>MS(c,{emissive:c,emissiveIntensity:1}));
const WF=MS(0xf5f5f0,{roughness:1}),RD=MS(0xb01015),BK=MS(0x111111,{roughness:.5}),GD=MS(0xd8b030,{metalness:.8,roughness:.3}),BW=MS(0x5a3a20,{roughness:.9});
const Mm=(geo,m,p,s)=>{const o=new T.Mesh(geo,m);o.position.set(p[0],p[1],p[2]);if(s)o.scale.set(s[0],s[1],s[2]);return o};

// snow inside the hospital and the waiting room
const mkSnow=(sc,x0,x1,z0,z1,h,n)=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=x0+Math.random()*(x1-x0);a[i*3+1]=Math.random()*h;a[i*3+2]=z0+Math.random()*(z1-z0)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({size:.09,color:0xffffff,transparent:true,opacity:.9,depthWrite:false}));p.frustumCulled=false;sc.add(p);return{p,a,n,h}};
const SN=[mkSnow(S,0,W*CS,0,H*CS,WH,5000),mkSnow(LS,-8,8,-9,9,4,1500)];
let last=performance.now();
(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000),t=now/1000;last=now;
 SN.forEach(s=>{const a=s.a;for(let i=0;i<s.n;i++){const j=i*3;a[j+1]-=(.45+(i%5)*.12)*dt;a[j]+=Math.sin(t*.7+i)*.12*dt;if(a[j+1]<0)a[j+1]=s.h}s.p.geometry.attributes.position.needsUpdate=true});
 XM.forEach((m,i)=>m.emissiveIntensity=Math.sin(t*3+i*1.6)>.2?1.5:.25)})(performance.now());

// reskin the monster and the death-cam ghost as Santa
function dress(ent){const seen=new Set();
 ent.g.traverse(m=>{if(m.isMesh&&!seen.has(m.material)&&m.material.color){seen.add(m.material);const h=m.material.color.getHex();
  if(h===0x2e2420){m.material.color.set(0x8a0f12);m.material.roughness=.7;m.material.metalness=0}
  else if(h===0x120d0b)m.material.color.set(0xc9a791);
  else if(h===0xcbbd9e){m.material.color.set(0xf2f2ea);m.material.roughness=.8}}});
 const hat=Mm(new T.ConeGeometry(.3,.62,14),RD,[0,.42,-.02]);hat.rotation.x=-.35;
 const br=Mm(new T.TorusGeometry(.27,.07,8,18),WF,[0,.17,-.02]);br.rotation.x=Math.PI/2;
 ent.head.add(hat,br,Mm(new T.SphereGeometry(.08,8,8),WF,[0,.7,-.14]),Mm(new T.SphereGeometry(.24,10,8),WF,[0,-.3,-.02],[1.3,1.3,.9]));
 for(const s of[-1,1])ent.head.add(Mm(new T.SphereGeometry(.05,6,6),WF,[s*.09,.14,.22],[1.6,.6,.8]));
 const bl=Mm(new T.TorusGeometry(.42,.05,6,20),BK,[0,.2,0],[1,.62,1]);bl.rotation.x=Math.PI/2;
 ent.body.add(bl,Mm(new T.BoxGeometry(.14,.14,.05),GD,[0,.2,.27]),Mm(new T.BoxGeometry(.1,.85,.08),WF,[0,.45,.27]),Mm(new T.SphereGeometry(.4,10,8),BW,[0,.4,-.5],[1,1.1,.9]));
 ent.arms.forEach(a=>a[1].add(Mm(new T.CylinderGeometry(.1,.1,.12,10),WF,[0,-1.2,0])))}
dress(E);dress(ghost);

// Santa hats for every player
const hatFor=head=>{const hat=Mm(new T.ConeGeometry(.25,.5,12),RD,[0,.42,.02]);hat.rotation.x=-.3;const br=Mm(new T.TorusGeometry(.23,.05,8,16),WF,[0,.17,0]);br.rotation.x=Math.PI/2;head.add(hat,br,Mm(new T.SphereGeometry(.06,8,8),WF,[0,.62,-.13]))};
const _mk=mkAv;mkAv=h=>{const a=_mk(h);hatFor(a.userData.head);return a};hatFor(meAv.userData.head);

// jingle bells with every Santa step, "ho ho ho" when the chase starts
const jingle=(v,pn)=>{tone(2600+Math.random()*500,2400,.3,.09*v,'sine',pn);tone(3300+Math.random()*300,3100,.25,.06*v,'triangle',pn)};
const hoho=()=>[0,.5,1].forEach(t=>setTimeout(()=>{tone(120,60,.35,.55,'sawtooth');burst(.3,.3,600)},t*1000));
const _ae=animE;animE=function(dt,dx,dz,d){const ph0=Math.floor(E.ph/Math.PI),ps=E.pst;_ae(dt,dx,dz,d);
 if(Math.floor(E.ph/Math.PI)!==ph0&&d<32)jingle(Math.min(1,6/(d+1)),Math.max(-1,Math.min(1,(dx*Math.cos(P.yaw)-dz*Math.sin(P.yaw))/d)));
 if(E.st!==ps&&E.st==='chase')hoho()};

// trees, presents, garland lights, snow drifts
function xtree(root,x,z,sc,col){const g=new T.Group(),gm=MS(0x1f5a2a),add=(geo,m,px,py,pz)=>{const o=new T.Mesh(geo,m);o.position.set(px,py,pz);g.add(o);return o};
 add(new T.CylinderGeometry(.1,.12,.4,8),MS(0x4a2f1a),0,.2,0);
 [[.7,1,.55],[.55,.9,1.15],[.4,.8,1.7]].forEach(c=>add(new T.ConeGeometry(c[0],c[1],10),gm,0,c[2],0));
 add(new T.OctahedronGeometry(.1),MS(0xffd040,{emissive:0xffc020,emissiveIntensity:1.4}),0,2.15,0);
 for(let i=0;i<16;i++){const y=.3+i*.105,a=i*2.4,r=Math.max(.7*(1.05-y),y>.7?.611*(1.6-y):0,y>1.3?.5*(2.1-y):0)+.04;add(new T.SphereGeometry(.05,6,5),XM[i%4],Math.cos(a)*r,y,Math.sin(a)*r)}
 for(let i=0;i<4;i++){const a=i*1.7+.4,c=[0xc02020,0x2060c0,0xe0c030,0x20a050][i],px=Math.cos(a)*.78,pz=Math.sin(a)*.78;add(new T.BoxGeometry(.3,.25,.3),MS(c),px,.125,pz).rotation.y=a;add(new T.BoxGeometry(.32,.05,.06),WF,px,.26,pz).rotation.y=a}
 g.position.set(x,0,z);g.scale.setScalar(sc);root.add(g);if(col)col(x-.4*sc,x+.4*sc,z-.4*sc,z+.4*sc)}
function xdecor(){const cor=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='.')cor.push([x,y]);
 const near=(x,z,r)=>DR.some(d=>Math.hypot(d.wx-x,d.wz-z)<r);
 for(let k=0,t=0;k<9&&t<400;t++){const q=cor[rnd()*cor.length|0],hz=MAP[q[1]][q[0]-1]==='.'||MAP[q[1]][q[0]+1]==='.',s=rnd()<.5?-1:1,x=q[0]*CS+CS/2+(hz?(rnd()-.5)*2:s*1.3),z=q[1]*CS+CS/2+(hz?s*1.3:(rnd()-.5)*2);
  if(near(x,z,3)||x<2||z<2||x>W*CS-2||z>H*CS-2)continue;xtree(G,x,z,1,addW);k++}
 const ims=XM.map(m=>new T.InstancedMesh(new T.SphereGeometry(.07,6,5),m,200)),cn=[0,0,0,0],o=new T.Object3D();
 for(const y of[3,7,11])for(const s of[.3,CS-.3])for(let x=1;x<W*CS-1;x+=.55){const k=Math.round(x/.55)%4;o.position.set(x,2.88-.14*Math.abs(Math.sin(x*Math.PI/5.5)),y*CS+s);o.updateMatrix();ims[k].setMatrixAt(cn[k]++,o.matrix)}
 ims.forEach((m,i)=>{m.count=cn[i];m.frustumCulled=false;G.add(m)});
 const sn=new T.MeshLambertMaterial({color:0xe6eef6});
 for(let i=0;i<26;i++){const m=Mm(new T.SphereGeometry(.5+rnd()*1.1,10,6),sn,[1+rnd()*(W*CS-2),0,1+rnd()*(H*CS-2)],[1,.12+rnd()*.08,.8+rnd()*.4]);G.add(m)}}
const _b=build;build=function(s){_b(s);xdecor()};xdecor();
xtree(LS,6,-7,1.25,(a,b,c,d)=>LC.push([a,b,c,d]));
})();
