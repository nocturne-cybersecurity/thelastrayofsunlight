const $=i=>document.getElementById(i),V3=THREE.Vector3,rnd=(a,b)=>a+Math.random()*(b-a),PI=Math.PI;
let st='menu',hq=true,paused=false,dlgOpen=false,lock=false,adsToggle=false,rmbAim=false,keys={},yaw=0,pit=0,mdown=0,E=[],PR=[],PT=[],TR=[],MET=[],last=0,pnl='',alT=0,tsT=0,stepT=0,musT=0,meteorTimer=9,campfireTemplate=null,alienGunTemplate=null,masterVolume=.7,lookSensitivity=1,difficulty='normal',pauseSettings=false;
const P={pos:new V3(0,0,24),vy:0,gr:1,hp:100,sh:50,shT:0,bob:0,scrap:0,wep:0,shake:0,cd:0,rl:0,rec:0,aim:0,hit:0};
const G={fuel:0,rate:2.2,stn:0,leak:0,leakT:12,wave:0,waveT:6,kills:0,talk:0,gun:0,marsGun:0,time:0,coolant:0,tremT:35,log:[],planetIndex:0};
let deathTimer=0,deathMessage='',deathStartPosition=new V3(),deathEndPosition=new V3(),deathStartRotation=new V3(),deathRoll=1;
const PLANETS=[
 {id:'mercury',es:'Mercurio',en:'Mercury',node:'Mercury_Sphere.009',texture:'Textures/Mercury/2k_mercury.jpg',ground:0xffffff,fog:0x2a1438,sky:0x1d1030,flora:0xc2a06c,enemy:0x78b84b,station:new V3(-20,0,-24),terrain:0},
 {id:'venus',es:'Venus',en:'Venus',node:'Venus_Sphere.010',texture:'Textures/Venus/2k_venus_surface.jpg',ground:0xe9a07c,fog:0x713b63,sky:0x713b63,flora:0xda6b9b,enemy:0xc64e78,station:new V3(-20,0,-24),terrain:1},
 {id:'earth',es:'Tierra',en:'Earth',node:'Earth_Sphere.002',texture:'Textures/Erath/2k_earth_daymap.jpg',ground:0xa8c58a,fog:0x587a91,sky:0x527b9c,flora:0x64aa59,enemy:0x5d9277,station:new V3(-20,0,-24),terrain:2},
 {id:'mars',es:'Marte',en:'Mars',node:'Mars_Sphere.004',texture:'Textures/Mars/2k_mars.jpg',ground:0xc87b5c,fog:0x793f3d,sky:0x793f3d,flora:0xbb7761,enemy:0xb44a3a,station:new V3(-20,0,-24),terrain:3},
 {id:'jupiter',es:'Júpiter',en:'Jupiter',node:'Jupiter_Sphere.005',texture:'Textures/Jupiter/2k_jupiter.jpg',ground:0xc89869,fog:0x73523c,sky:0x73523c,flora:0xd19a58,enemy:0x9d543a,station:new V3(-20,0,-24),terrain:4},
 {id:'saturn',es:'Saturno',en:'Saturn',node:'Saturn_Sphere.006',texture:'Textures/Saturn/2k_saturn.jpg',ground:0xb7a276,fog:0x5b4b42,sky:0x5b4b42,flora:0xd6c277,enemy:0x88774e,station:new V3(-20,0,-24),terrain:5},
 {id:'uranus',es:'Urano',en:'Uranus',node:'Uranus_Sphere.007',texture:'Textures/Uranus/2k_uranus.jpg',ground:0x9acdd0,fog:0x315c69,sky:0x315c69,flora:0x77d6d3,enemy:0x4ba5aa,station:new V3(-20,0,-24),terrain:6},
 {id:'neptune',es:'Neptuno',en:'Neptune',node:'Neptun_Sphere.008',texture:'Textures/Neptune/2k_neptune.jpg',ground:0x638dca,fog:0x263e72,sky:0x263e72,flora:0x6389d8,enemy:0x4975cb,station:new V3(-20,0,-24),terrain:7}
];
const PLANET_RECORDS=[
 ['',''],
 ['La superviviente confirma que la señal del agujero negro dejó sin energía los puestos exteriores.','The survivor confirms the black hole signal knocked the outer outposts offline.'],
 ['La red terrestre registró un pulso repetido que llega desde la órbita de Marte.','Earth’s network logged a repeating pulse arriving from Mars orbit.'],
 ['La matriz sísmica marciana detectó vibraciones sincronizadas con cada pulso.','Mars seismic arrays detected vibrations synchronized with each pulse.'],
 ['Una sonda atrapada en las tormentas de Júpiter registró el pulso atravesando sus capas.','A probe in Jupiter’s storms recorded the pulse passing through its cloud layers.'],
 ['La estación de Saturno midió un eco con el mismo intervalo que la señal original.','Saturn’s station measured an echo with the same interval as the original signal.'],
 ['La baliza de Urano encontró un segundo pulso, retrasado: alguien o algo está respondiendo.','Uranus’s beacon found a second, delayed pulse: something is answering.'],
 ['El último registro sitúa el origen de la respuesta junto a Neptuno. La señal se debilita, pero sigue activa.','The final record places the reply’s source near Neptune. The signal is weakening, but still active.']
];
const PLANET_FAUNA=[
 ['excavadores de mineral','ore diggers'],['mantis florales','bloom mantids'],['escarabajos hoja','leafback beetles'],['escorpiones acorazados','armored scorpions'],
 ['colosos de tormenta','storm colossi'],['cazadores orbitales','orbital hunters'],['centinelas de cristal','crystal sentinels'],['leviatanes abisales','abyssal leviathans']
];
const TMAX=3600,BHD=new V3(-.5,.3,-1).normalize();
let R;
try{
 R=new THREE.WebGLRenderer({antialias:true});
}catch(error){
 const notice=document.createElement('section'),title=document.createElement('h1'),message=document.createElement('p'),details=document.createElement('p');
 notice.style.cssText='position:fixed;left:12px;bottom:12px;z-index:20;display:grid;gap:4px;max-width:min(440px,calc(100vw - 24px));padding:8px 11px;border:1px solid #ff9f4388;border-radius:10px;background:#100b1bf2;color:#fff8df;font:12px/1.35 system-ui,sans-serif;text-align:left;pointer-events:none';
 title.style.cssText='margin:0;color:#ffbd70;font:600 14px/1.3 system-ui,sans-serif;letter-spacing:0';
 message.style.cssText='margin:0;font:12px/1.35 system-ui,sans-serif';
 details.style.cssText='margin:0;color:#d4c9d9;font:10px/1.3 monospace';
 title.textContent='No se pudo iniciar el juego 3D';
 message.textContent='Este navegador no tiene WebGL disponible. Activa la aceleración por hardware o abre el juego en un navegador compatible para ver la escena y mover la cámara.';
 details.textContent=error.message;
 notice.append(title,message,details);document.body.append(notice);
 console.error('No se pudo crear el contexto WebGL del juego.',error);
 throw error;
}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;R.outputEncoding=THREE.sRGBEncoding;document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x1d1030);S.fog=new THREE.FogExp2(0x2a1438,.008);
const C=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.1,1600);C.rotation.order='YXZ';S.add(C);
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});
S.add(new THREE.HemisphereLight(0xffd9a0,0x40204a,.75));
const sun=new THREE.DirectionalLight(0xffe2b0,1.5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=sc.bottom=-45;sc.right=sc.top=45;sc.far=200;S.add(sun,sun.target);
// ---------- helpers
function canvasMap(draw){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d');draw(ctx,512);
 const texture=new THREE.CanvasTexture(canvas);texture.encoding=THREE.sRGBEncoding;return texture;
}
const venusCloudTexture=canvasMap((ctx,size)=>{
 const sky=ctx.createLinearGradient(0,0,size,size);sky.addColorStop(0,'#42245f');sky.addColorStop(.42,'#96517f');sky.addColorStop(.72,'#d07868');sky.addColorStop(1,'#e7b072');ctx.fillStyle=sky;ctx.fillRect(0,0,size,size);
 for(let i=0;i<42;i++){const y=i*13;ctx.globalAlpha=.12+Math.random()*.18;ctx.strokeStyle=i%3?'#f1ae99':'#552d79';ctx.lineWidth=4+Math.random()*18;ctx.beginPath();ctx.moveTo(-20,y);ctx.bezierCurveTo(size*.25,y+Math.sin(i)*45,size*.7,y-Math.cos(i*1.7)*38,size+20,y+Math.sin(i*2)*30);ctx.stroke()}
 ctx.globalAlpha=1;
});
const venusGroundTexture=canvasMap((ctx,size)=>{
 const ground=ctx.createLinearGradient(0,0,size,size);ground.addColorStop(0,'#5b315f');ground.addColorStop(.48,'#a74e68');ground.addColorStop(1,'#dd8b5e');ctx.fillStyle=ground;ctx.fillRect(0,0,size,size);
 for(let i=0;i<1000;i++){ctx.globalAlpha=rnd(.06,.24);ctx.fillStyle=i%2?'#f1b176':'#362346';ctx.beginPath();ctx.ellipse(rnd(0,size),rnd(0,size),rnd(2,12),rnd(1,5),rnd(-.5,.5),0,PI*2);ctx.fill()}
 ctx.globalAlpha=.24;ctx.strokeStyle='#f8c38b';ctx.lineWidth=3;for(let i=0;i<12;i++){const y=i*46;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(120,y-28,330,y+34,size,y-12);ctx.stroke()}ctx.globalAlpha=1;
});
const mountainTexture=canvasMap((ctx,size)=>{
 ctx.fillStyle='#b38b70';ctx.fillRect(0,0,size,size);
 for(let i=0;i<1800;i++){
  const radius=rnd(1,12),tone=['#5d4035','#87604a','#a47758','#493b3b','#b38b63'][i%5];
  ctx.globalAlpha=rnd(.08,.34);ctx.fillStyle=tone;ctx.beginPath();
  ctx.ellipse(rnd(0,size),rnd(0,size),radius,radius*rnd(.25,.8),rnd(-1,1),0,PI*2);ctx.fill();
 }
 ctx.globalAlpha=.22;ctx.lineWidth=3;
 for(let i=0;i<18;i++){
  ctx.strokeStyle=i%2?'#d49a66':'#342d36';ctx.beginPath();
  ctx.moveTo(0,i*31+rnd(-8,8));ctx.bezierCurveTo(120,i*31-30,350,i*31+35,size,i*31+rnd(-8,8));ctx.stroke();
 }
 ctx.globalAlpha=1;
});
const GT=(()=>{const t=new THREE.DataTexture(new Uint8Array([95,95,95,255,175,175,175,255,255,255,255,255]),3,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t})();
const cm=(g,col,j=.015,ol)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=Math.sin(x*9.1+y*7.3+z*5.7)*j;p.setXYZ(i,x+n*x,y+n*y,z+n*z)}g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshToonMaterial({color:col,gradientMap:GT}));m.castShadow=true;if(ol){const o=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x140a1a,side:THREE.BackSide}));o.scale.setScalar(1.05);m.add(o)}return m};
const A=(p,m,x=0,y=0,z=0)=>{m.position.set(x,y,z);p.add(m);return m};
const sph=(r,c,j=.01,o=1)=>cm(new THREE.SphereGeometry(r,24,16),c,j,o),cyl=(a,b,h,c)=>cm(new THREE.CylinderGeometry(a,b,h,14),c,.01,1);
const bas=(g,c)=>new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,fog:false}));
const em=(g,c,i=.8)=>new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i}));
// ---------- sky, sun, black hole
const stars=(()=>{const g=new THREE.BufferGeometry(),a=[];for(let i=0;i<2200;i++){const v=new V3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize().multiplyScalar(1000);a.push(v.x,v.y,v.z)}g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));const p=new THREE.Points(g,new THREE.PointsMaterial({size:2.4,sizeAttenuation:false,fog:false,color:0xfff2cc}));S.add(p);return p})();
const sunM=bas(new THREE.SphereGeometry(90,24,16),0xffe08a);sunM.position.set(500,330,200);S.add(sunM);
const BH=new THREE.Group();S.add(BH);
BH.add(new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.MeshBasicMaterial({color:0x01010a})));
const dm=new THREE.ShaderMaterial({uniforms:{t:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform float t;varying vec2 p;void main(){float r=length(p),a=atan(p.y,p.x);float band=sin(r*18.-a*2.4-t*2.2)+.32*sin(a*11.+r*27.-t*3.);float inner=smoothstep(1.05,1.3,r),outer=1.-smoothstep(3.55,4.35,r);float streak=.68+.32*cos(a*7.+r*8.-t*1.6);vec3 hot=mix(vec3(.16,.42,.88),vec3(1.,.55,.18),smoothstep(1.2,3.3,r));vec3 c=hot*(.42+.2*band+.38*streak);float alpha=inner*outer*(.44+.24*streak);gl_FragColor=vec4(c*1.8,alpha);}'});
const d1=new THREE.Mesh(new THREE.RingGeometry(1.03,4.35,160),dm);d1.rotation.x=1.28;BH.add(d1);
const d2=new THREE.Mesh(new THREE.RingGeometry(1.12,2.15,128),dm);d2.rotation.set(1.83,.24,.18);BH.add(d2);
const halo=new THREE.Mesh(new THREE.TorusGeometry(1.14,.055,12,128),new THREE.MeshBasicMaterial({color:0xb8caff,transparent:true,opacity:.88,blending:THREE.AdditiveBlending}));
BH.add(halo);
// ---------- sky planets & nebulae
const SKY=new THREE.Group();S.add(SKY);
const fallbackPlanets=[];
const bt=(a,b)=>{const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d');for(let i=0;i<16;i++){x.fillStyle=i%2?a:b;x.fillRect(0,i*16,64,16)}return new THREE.CanvasTexture(c)};
const glow=(c,sz,o)=>{const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:o,fog:false}));sp.scale.setScalar(sz);return sp};
const pl=(r,a,b,d,ring)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,32,24),new THREE.MeshBasicMaterial({map:bt(a,b),fog:false}));m.position.copy(d).normalize().multiplyScalar(880);if(ring){const rg=new THREE.Mesh(new THREE.RingGeometry(r*1.4,r*2.3,64),new THREE.MeshBasicMaterial({color:0xd9b98a,side:2,transparent:true,opacity:.7,fog:false}));rg.rotation.x=1.2;rg.rotation.y=.3;m.add(rg)}SKY.add(m);fallbackPlanets.push(m)};
pl(75,'#e8c07a','#c99352',new V3(.8,.2,-.6),1);pl(42,'#4aa3ff','#2b5fb8',new V3(-.9,.45,.1));pl(26,'#ff6b4a','#b8452b',new V3(.1,.65,-.75));pl(16,'#cccccc','#888888',new V3(-.3,.12,.95));
const planetDefinitions=[
 ['Mercury_Sphere.009','Textures/Mercury/2k_mercury.jpg',16,new V3(.95,.1,-.2)],
 ['Venus_Sphere.010','Textures/Venus/2k_venus_surface.jpg',28,new V3(.35,.68,-.65)],
 ['Mars_Sphere.004','Textures/Mars/2k_mars.jpg',25,new V3(-.15,.35,.92)],
 ['Earth_Sphere.002','Textures/Erath/2k_earth_daymap.jpg',43,new V3(-.88,.42,.25)],
 ['Moon_Sphere','Textures/Moon/2k_moon.jpg',14,new V3(-.7,-.45,.55)],
 ['Jupiter_Sphere.005','Textures/Jupiter/2k_jupiter.jpg',68,new V3(.4,.1,.9)],
 ['Saturn_Sphere.006','Textures/Saturn/2k_saturn.jpg',58,new V3(-.8,.1,-.5)],
 ['Uranus_Sphere.007','Textures/Uranus/2k_uranus.jpg',38,new V3(0,-.55,-.84)],
 ['Neptun_Sphere.008','Textures/Neptune/2k_neptune.jpg',38,new V3(-.2,.83,-.35)],
 ['Sun_Sphere.003','Textures/Sun/2k_sun.jpg',48,new V3(.95,-.2,.25)]
];
const planetSurfaceTextures={},surfaceTextureLoader=new THREE.TextureLoader();
for(const planet of PLANETS){
 const texture=surfaceTextureLoader.load(planet.texture,undefined,undefined,e=>console.warn('Planet surface texture failed to load:',planet.texture,e));
 texture.encoding=THREE.sRGBEncoding;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(7,7);planetSurfaceTextures[planet.id]=texture;
}
let ven;
function getGLTFNode(root,name){
 let match=root.getObjectByName(name);
 if(match)return match;
 root.traverse(node=>{if(!match&&node.userData.name===name)match=node});
 return match;
}
function planetModel(source,texture,radius,tint=0xffffff){
 const model=source.clone(true),wrapper=new THREE.Group();wrapper.add(model);
 model.traverse(o=>{if(!o.isMesh)return;o.material=new THREE.MeshStandardMaterial({map:texture,color:tint,roughness:.92,metalness:0});o.castShadow=false;o.receiveShadow=false});
 wrapper.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(wrapper),size=bounds.getSize(new V3()),center=bounds.getCenter(new V3());
 model.position.sub(center);wrapper.scale.setScalar(radius*2/Math.max(size.x,size.y,size.z));
 return wrapper;
}
new THREE.GLTFLoader().load('models/PlanetsOBJ.glb',g=>{
 const textureLoader=new THREE.TextureLoader(),loaded=[];
 for(const [name,path,radius,direction] of planetDefinitions){
  const source=getGLTFNode(g.scene,name);
  if(!source){console.warn('Planet model node not found:',name);continue}
  const texture=textureLoader.load(path,undefined,undefined,e=>console.warn('Planet texture failed to load:',path,e));
  texture.encoding=THREE.sRGBEncoding;
  const model=planetModel(source,texture,radius,name==='Venus_Sphere.010'?0xc785cf:0xffffff);
  model.position.copy(direction).normalize().multiplyScalar(880);SKY.add(model);loaded.push(model);
 }
 const ringSource=getGLTFNode(g.scene,'Ring_Circle.001');
 const saturn=loaded[6];
 if(ringSource&&saturn){
  const ringMap=new THREE.TextureLoader().load('Textures/Saturn/2k_saturn_ring_alpha.png',undefined,undefined,e=>console.warn('Saturn ring texture failed to load:',e));
  ringMap.encoding=THREE.sRGBEncoding;
  const ring=ringSource.clone(true);ring.traverse(o=>{if(o.isMesh){o.material=new THREE.MeshStandardMaterial({map:ringMap,alphaMap:ringMap,side:THREE.DoubleSide,transparent:true,opacity:.9,roughness:1});o.castShadow=false}});
  ring.rotation.x=1.2;saturn.add(ring);
 }
 fallbackPlanets.forEach(m=>SKY.remove(m));
},undefined,e=>console.warn('Planet GLB failed to load:',e));
[['#c77dff',240,new V3(.4,.5,.7)],['#2ee6c8',240,new V3(-.6,.2,-.7)],['#ff4fd8',240,new V3(.9,-.1,.3)],['#4a7bff',240,new V3(-.2,.8,-.3)]].forEach(([c,z,d])=>{const n=glow(c,z,.07);n.position.copy(d).normalize().multiplyScalar(1100);SKY.add(n)});
// ---------- planet (Mercury)
const W=new THREE.Group();S.add(W);
const planetHeight=(index,x,z)=>{
 const edge=Math.min(1,Math.max(0,(Math.hypot(x,z)-36)/30));
 switch(index){
  case 1:return(Math.sin(x*.018+Math.sin(z*.012))*1.6+Math.cos(z*.025-x*.009)*.9)*edge;
  case 2:return(Math.sin(x*.035)*Math.cos(z*.03)*2.2+Math.sin((x+z)*.08)*.55)*edge;
  case 3:return(Math.sin(x*.045)*Math.cos(z*.038)*3.2+Math.sin(x*.12+z*.09)*.8)*edge;
  case 4:return(Math.sin(x*.022)*Math.cos(z*.027)*2.7+Math.sin((x-z)*.06)*.65)*edge;
  case 5:return(Math.sin(x*.03+Math.sin(z*.02))*2+Math.cos(z*.04)*.55)*edge;
  case 6:return(Math.sin(x*.024)*Math.cos(z*.021)*1.8+Math.sin((x+z)*.045)*.45)*edge;
  case 7:return(Math.sin(x*.033)*Math.cos(z*.029)*2.4+Math.sin((x-z)*.07)*.6)*edge;
  default:return(Math.sin(x*.05)*Math.cos(z*.04)*3+Math.sin(x*.13+z*.11)*.7)*edge;
 }
};
const hf=(x,z)=>planetHeight(G.planetIndex,x,z);
let terrainMesh,terrainShader,planetaryTerrainMaterial;
{const g=new THREE.PlaneGeometry(500,500,110,110);g.rotateX(-PI/2);const p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=hf(x,z),t=.5+.5*Math.sin(x*.09)*Math.cos(z*.07);p.setY(i,y);c.push(.8+.2*t,.36+.2*t,.2+.05*y)}
g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();
terrainShader=new THREE.ShaderMaterial({
 uniforms:{sunDirection:{value:new V3(.45,.8,.35).normalize()},fogColor:{value:new THREE.Color(0x2a1438)},fogDensity:{value:.008}},
 vertexShader:'varying vec3 vWorld;varying vec3 vNormal;varying vec3 vColor;attribute vec3 color;void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}',
 fragmentShader:'uniform vec3 sunDirection;uniform vec3 fogColor;uniform float fogDensity;varying vec3 vWorld;varying vec3 vNormal;varying vec3 vColor;void main(){float light=.32+.68*max(dot(normalize(vNormal),sunDirection),0.);vec3 c=vColor*light;float dist=dot(vWorld-cameraPosition,vWorld-cameraPosition);c=mix(c,fogColor,1.-exp(-fogDensity*fogDensity*dist));gl_FragColor=vec4(c,1.);}',
});
planetaryTerrainMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.96});
terrainMesh=new THREE.Mesh(g,planetaryTerrainMaterial);
terrainMesh.receiveShadow=true;
W.add(terrainMesh);
}
const solids=[];
const rocks=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.96}),hq?68:42),rockDummy=new THREE.Object3D(),rockColor=new THREE.Color();
for(let i=0;i<rocks.count;i++){
 const x=rnd(-210,210),z=rnd(-210,210);
 if(Math.hypot(x,z)<36){rocks.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));continue}
 const r=rnd(1,4.5);rockDummy.position.set(x,hf(x,z)+r*.35,z);rockDummy.scale.setScalar(r);rockDummy.rotation.set(rnd(0,PI),rnd(0,PI),rnd(0,PI));rockDummy.updateMatrix();rocks.setMatrixAt(i,rockDummy.matrix);
 rockColor.setHSL(rnd(.02,.08),.42,rnd(.22,.42));rocks.setColorAt(i,rockColor);solids.push({x,z,r:r*.9});
}
rocks.instanceMatrix.needsUpdate=true;rocks.castShadow=hq;rocks.receiveShadow=true;W.add(rocks);
// ---------- distant mountains
const mountainMeshes=[];
for(let i=0;i<18;i++){
 const angle=i/18*PI*2+rnd(-.09,.09),distance=rnd(220,280);
 const x=Math.cos(angle)*distance,z=Math.sin(angle)*distance;
 const base=rnd(35,55),height=rnd(10,20),rings=hq?14:9,sectors=hq?28:18;
 const g=new THREE.BufferGeometry(),vertices=[],indices=[],colors=[],uvs=[];
 for(let ring=0;ring<=rings;ring++){
  const radial=ring/rings;
  for(let sector=0;sector<=sectors;sector++){
   const a=sector/sectors*PI*2;
   const uneven=1-radial*.06+Math.sin(sector*2.13+i)*radial*.035;
   const edge=THREE.MathUtils.smoothstep(radial,.28,1);
   const ridge=1-edge;
   const ridges=Math.sin(a*2+i*.7)*.055+Math.sin(a*5+i)*.025;
   const y=Math.max(0,height*ridge*(1+ridges)*(1-radial*.08));
   vertices.push(Math.cos(a)*base*radial*uneven,y,Math.sin(a)*base*radial*uneven);
   uvs.push(.5+Math.cos(a)*radial*.5,.5+Math.sin(a)*radial*.5);
   const band=.5+.5*Math.sin(a*3+i+radial*7);
   colors.push(.78+.15*band,.73+.14*band,.68+.13*band);
  }
 }
 for(let ring=0;ring<rings;ring++)for(let sector=0;sector<sectors;sector++){
  const a=ring*(sectors+1)+sector,b=a+sectors+1;
  indices.push(a,b,a+1,b,b+1,a+1);
 }
 g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
 g.setIndex(indices);g.computeVertexNormals();
 const mountain=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:mountainTexture,vertexColors:true,roughness:.92,metalness:.02,flatShading:!hq,side:THREE.DoubleSide}));
 mountain.position.set(x,hf(x,z),z);
 mountain.rotation.y=rnd(0,PI);
 mountain.castShadow=hq;mountain.receiveShadow=hq;
 W.add(mountain);mountainMeshes.push(mountain);solids.push({x,z,r:base});
}
const stalkCount=hq?48:30,stalks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.28,2.4,6),new THREE.MeshStandardMaterial({color:0xc2a06c,roughness:.9}),stalkCount),stalkCaps=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8,0,PI*2,0,PI/2),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x30133d,emissiveIntensity:.7,side:THREE.DoubleSide}),stalkCount),stalkDummy=new THREE.Object3D(),stalkColor=new THREE.Color();
for(let i=0;i<stalkCount;i++){
 const x=rnd(-200,200),z=rnd(-200,200),h=rnd(1.5,3.6),c=i%3?0x2ee6c8:0xff4fd8;
 stalkDummy.position.set(x,hf(x,z)+h/2,z);stalkDummy.rotation.z=rnd(-.15,.15);stalkDummy.scale.set(1,h/2.4,1);stalkDummy.updateMatrix();stalks.setMatrixAt(i,stalkDummy.matrix);
 stalkDummy.position.set(x,hf(x,z)+h,z);stalkDummy.scale.setScalar(rnd(.8,1.5));stalkDummy.updateMatrix();stalkCaps.setMatrixAt(i,stalkDummy.matrix);stalkColor.setHex(c);stalkCaps.setColorAt(i,stalkColor);
}
for(const mesh of[stalks,stalkCaps]){mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=false;mesh.receiveShadow=false;W.add(mesh)}
// ---------- instanced alien vegetation
const floraSpots=[];
for(let i=0;i<(hq?125:75);i++){
 const a=rnd(0,PI*2),r=rnd(42,180),x=Math.cos(a)*r,z=Math.sin(a)*r;
 floraSpots.push({x,z,y:hf(x,z)});
}
const frondGeo=new THREE.ConeGeometry(.18,1.15,5),fronds=new THREE.InstancedMesh(frondGeo,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.72}),floraSpots.length*3);
const flowerHeads=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.32,1),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x261834,emissiveIntensity:.65,roughness:.6}),Math.ceil(floraSpots.length/3));
const alienCrystals=new THREE.InstancedMesh(new THREE.ConeGeometry(.22,1.25,5),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x174c55,emissiveIntensity:.55,roughness:.4}),Math.ceil(floraSpots.length/2));
const floraDummy=new THREE.Object3D(),floraColor=new THREE.Color();let flowerIndex=0,crystalIndex=0;
for(let i=0;i<floraSpots.length;i++){
 const spot=floraSpots[i];
 for(let leaf=0;leaf<3;leaf++){
  floraDummy.position.set(spot.x+rnd(-.25,.25),spot.y+.55,spot.z+rnd(-.25,.25));
  floraDummy.rotation.set(rnd(-.22,.22),rnd(0,PI*2),rnd(-.42,.42));floraDummy.scale.set(rnd(.75,1.15),rnd(.75,1.35),rnd(.75,1.15));floraDummy.updateMatrix();
  const index=i*3+leaf;fronds.setMatrixAt(index,floraDummy.matrix);
  floraColor.setHex([0x50cbb4,0x83dc86,0x9ab958,0x41a8a0][(i+leaf)%4]);fronds.setColorAt(index,floraColor);
 }
 if(i%3===0){
  floraDummy.position.set(spot.x,spot.y+rnd(.9,1.4),spot.z);floraDummy.rotation.set(0,rnd(0,PI*2),0);floraDummy.scale.setScalar(rnd(.65,1.2));floraDummy.updateMatrix();
  flowerHeads.setMatrixAt(flowerIndex,floraDummy.matrix);floraColor.setHex(i%2?0xd07be4:0xff8c9f);flowerHeads.setColorAt(flowerIndex++,floraColor);
 }
 if(i%2===0){
  floraDummy.position.set(spot.x+rnd(-.45,.45),spot.y+.55,spot.z+rnd(-.45,.45));floraDummy.rotation.set(rnd(-.15,.15),rnd(0,PI*2),rnd(-.12,.12));floraDummy.scale.setScalar(rnd(.65,1.25));floraDummy.updateMatrix();
  alienCrystals.setMatrixAt(crystalIndex,floraDummy.matrix);floraColor.setHex(i%4?0x55d6c2:0x9675e5);alienCrystals.setColorAt(crystalIndex++,floraColor);
 }
}
flowerHeads.count=flowerIndex;alienCrystals.count=crystalIndex;
for(const mesh of[fronds,flowerHeads,alienCrystals]){mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=false;mesh.receiveShadow=false;W.add(mesh)}
const houses=[];
const housePalette=[0x9b6846,0xb17a50,0x80543c,0xc09263,0x936247,0xb9865c,0x704832,0xa8754e];
const farStructures=[];
for(let i=0;i<7;i++){const x=rnd(-150,150),z=rnd(-150,150);if(Math.hypot(x,z)<50)continue;const g=new THREE.Group();g.position.set(x,hf(x,z),z);for(const s of[-1,1])A(g,cyl(.3,.45,9,0x7a7f8e),s*2,4.5,0).rotation.z=s*-.08;A(g,cm(new THREE.BoxGeometry(6,1.6,3),0xe0a030,.04),0,9,0).rotation.z=rnd(-.3,.3);A(g,em(new THREE.SphereGeometry(.4,10,8),0xff3b3b),0,10.2,0);g.rotation.y=rnd(0,6);W.add(g);farStructures.push(g);solids.push({x,z,r:3.5})}
new THREE.GLTFLoader().load('models/casaentera.glb',g=>{
 g.scene.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(g.scene),size=bounds.getSize(new V3()),center=bounds.getCenter(new V3()),scale=14/Math.max(size.y,.01),radius=Math.max(size.x,size.z)*scale*.4;
 for(let i=0;i<8;i++){
  const angle=i/8*PI*2+rnd(-.18,.18),distance=rnd(75,170);let x=0,z=0;
  for(let attempt=0;attempt<10;attempt++){
   const a=angle+rnd(-.25,.25),d=distance+rnd(-8,8);x=THREE.MathUtils.clamp(Math.cos(a)*d,-205,205);z=THREE.MathUtils.clamp(Math.sin(a)*d,-205,205);
   if(solids.every(object=>Math.hypot(x-object.x,z-object.z)>object.r+radius+7))break;
  }
  const group=new THREE.Group(),model=g.scene.clone(true),houseTint=new THREE.Color(housePalette[i%housePalette.length]);model.scale.setScalar(scale);model.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
  model.traverse(object=>{if(object.isMesh){object.castShadow=false;object.receiveShadow=false;const tintMaterial=material=>{const colored=material.clone();colored.color.multiply(houseTint);return colored};object.material=Array.isArray(object.material)?object.material.map(tintMaterial):tintMaterial(object.material)}});
  group.add(model);group.position.set(x,hf(x,z),z);group.rotation.y=rnd(0,PI*2);W.add(group);
  const solid={x,z,r:radius*.78};houses.push({group,x,z});solids.push(solid);
 }
},undefined,e=>console.warn('Planetary houses failed to load:',e));
const treeBatches=[];
new THREE.GLTFLoader().load('models/Low-Poly_Tree_Collection.glb',g=>{
 g.scene.updateMatrixWorld(true);
 const variants=[];g.scene.traverse(o=>{if(o.isMesh&&/^\d{2,3}$/.test(o.name))variants.push(o)});
 if(!variants.length){console.warn('No tree variants found in Low-Poly_Tree_Collection.glb');return}
 const bark=new THREE.TextureLoader().load('tree_textures/color_512x512.jpg',undefined,undefined,e=>console.warn('Tree texture failed to load:',e));
 bark.encoding=THREE.sRGBEncoding;
 const count=hq?110:52,variantCount=hq?12:6,perVariant=Math.ceil(count/variantCount),dummy=new THREE.Object3D();
 for(let v=0;v<variantCount;v++){
  const source=variants[Math.floor(v*variants.length/variantCount)],geometry=source.geometry.clone().applyMatrix4(source.matrixWorld);
  const bounds=new THREE.Box3().setFromBufferAttribute(geometry.attributes.position),size=bounds.getSize(new V3()),center=bounds.getCenter(new V3());
  geometry.translate(-center.x,-bounds.min.y,-center.z);geometry.computeVertexNormals();geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const height=Math.max(size.y,.01),width=Math.max(size.x,size.z,.01);
  const material=source.material.clone();material.map=bark;material.color.setHex(0xffffff);material.roughness=.88;material.metalness=0;
  const trees=new THREE.InstancedMesh(geometry,material,perVariant);let used=0;
  for(let n=v;n<count;n+=variantCount){
   const angle=rnd(0,PI*2),distance=rnd(45,180),x=Math.cos(angle)*distance,z=Math.sin(angle)*distance,scale=Math.min(rnd(3.2,7.5)/height,6/width);
   dummy.position.set(x,hf(x,z),z);dummy.rotation.set(0,rnd(0,PI*2),0);dummy.scale.setScalar(scale);dummy.updateMatrix();trees.setMatrixAt(used,dummy.matrix);
   const tint=new THREE.Color().setHSL([.3,.44,.53,.73,.88][n%5],.52,.62);trees.setColorAt(used++,tint);
  }
  trees.count=used;trees.instanceMatrix.needsUpdate=true;trees.castShadow=false;trees.receiveShadow=false;W.add(trees);treeBatches.push(trees);tintInstances(trees,PLANETS[G.planetIndex].flora);
 }
},undefined,e=>console.warn('Alien tree collection failed to load:',e));
const stn=new THREE.Group();stn.position.set(-20,0,-24);W.add(stn);const SP=stn.position;
A(stn,cyl(6.2,6.8,.8,0x4b3f72),0,.4,0);A(stn,cyl(4.8,5.2,.5,0x6a5acd),0,1.05,0);
for(let i=0;i<14;i++){const a=i/14*PI*2;A(stn,em(new THREE.SphereGeometry(.2,8,6),i%2?0xffd23f:0x2ee6c8,1),Math.cos(a)*5.9,.95,Math.sin(a)*5.9)}
A(stn,new THREE.Mesh(new THREE.CylinderGeometry(1.95,1.95,8,28),new THREE.MeshStandardMaterial({color:0xaaffff,transparent:true,opacity:.28,roughness:.1})),0,5.7,0);
const liq=A(stn,em(new THREE.CylinderGeometry(1.7,1.7,7.6,28),0x00ffd0,.8),0,1.9,0);liq.geometry.translate(0,3.8,0);liq.scale.y=.02;
A(stn,cyl(2.2,2.2,.6,0xffb347),0,1.6,0);A(stn,cyl(2.2,2.2,.6,0xffb347),0,9.7,0);A(stn,sph(1.9,0xffb347),0,9.9,0).scale.y=.5;
const ring=A(stn,em(new THREE.TorusGeometry(2.9,.25,10,32),0xffd23f,.6),0,6,0);ring.rotation.x=PI/2;const ring2=A(stn,em(new THREE.TorusGeometry(2.5,.15,8,32),0xff4fd8,.6),0,7.2,0);ring2.rotation.x=PI/2;
for(let i=0;i<3;i++){const a=i*PI*2/3+.5,px=Math.cos(a)*3.6,pz=Math.sin(a)*3.6;A(stn,cyl(.3,.3,7.6,0xe0a030),px,5.5,pz);A(stn,sph(.45,0xe0a030),px,9.4,pz);A(stn,sph(.45,0xe0a030),px,1.5,pz)}
const con=A(stn,cm(new THREE.BoxGeometry(2.4,1.5,1.1),0x3a2e5c,.01,1),4.2,1.9,3.8);con.rotation.y=-.6;const scr=A(con,em(new THREE.BoxGeometry(1.8,.8,.1),0x2ee6c8,.9),0,.35,.6);scr.rotation.x=-.3;
const beacon=A(stn,em(new THREE.SphereGeometry(.4,10,8),0xff3b3b,.4),0,11.1,0);A(stn,cyl(.06,.06,1,0x888888),0,10.6,0);
const sl=new THREE.PointLight(0x00ffd0,1.2,30);sl.position.y=6;stn.add(sl);const stationSolid={x:-20,z:-24,r:6};solids.push(stationSolid);
const ship=new THREE.Group();ship.position.set(0,0,12);W.add(ship);const SH=ship.position,shipCollider={x:0,z:12,r:7.5};
A(ship,sph(2.15,0xf4f1de,.035),0,2.55,0).scale.set(2.15,.82,1.55);
A(ship,sph(1.45,0xd3d0c2,.035),0,2.32,1.55).scale.set(1.35,.25,.7);
{const gl=A(ship,new THREE.Mesh(new THREE.SphereGeometry(1.18,20,14),new THREE.MeshPhysicalMaterial({color:0x66ccff,roughness:.08,metalness:.25,transparent:true,opacity:.9,clearcoat:1,clearcoatRoughness:.12})),0,3.42,-1.35);gl.scale.set(1.05,.72,.9)}
for(const s of[-1,1]){
 const wing=A(ship,cm(new THREE.BoxGeometry(2.8,.22,3.4),0xcfc8b3,.025,1),s*3.1,2.28,.35);
 wing.rotation.z=s*.08;wing.rotation.y=s*.12;
 A(ship,cm(new THREE.BoxGeometry(.62,.32,2.8),0xe63946,.025,1),s*4.15,2.18,.55).rotation.z=s*.18;
 A(ship,cyl(.22,.34,2.25,0x777c87),s*2.55,.95,1.02);
 const nozzle=A(ship,em(new THREE.CylinderGeometry(.52,.68,.9,16),0xff7a00,.9),s*2.55,1.2,2.58);nozzle.rotation.x=PI/2;
 const glow=A(ship,em(new THREE.CircleGeometry(.44,20),0xffcf55,2),s*2.55,1.2,3.05);glow.rotation.x=PI/2;
 A(ship,cyl(.09,.09,2.1,0x25233a),s*1.15,4.05,-.2);
 A(ship,em(new THREE.SphereGeometry(.18,10,8),0xffd23f,1.4),s*1.15,5.05,-.2);
 A(ship,cyl(.12,.18,1.4,0x777c87),s*1.65,.4,-.9);
}
for(const p of[[-.9,1.1,.4],[.9,1.1,.4],[-.55,.28,-1.7],[.55,.28,-1.7]]){
 A(ship,cyl(.09,.09,.75,0x777c87),p[0],p[1],p[2]).rotation.z=.18;
 A(ship,sph(.16,0x2ee6c8),p[0],p[1]-.38,p[2]);
}
solids.push(shipCollider);
const bix=new THREE.Group();{const o=0xff9a4d,bl=0x3a6ea5;A(bix,sph(.72,bl),0,.9,0).scale.set(1,1.1,.9);A(bix,cm(new THREE.BoxGeometry(1.5,.22,1),0x5a3a1a,.01,1),0,1,0);A(bix,sph(.85,o),0,2.15,0).scale.x=1.1;A(bix,sph(.42,0xffffff),0,2.2,.7);A(bix,sph(.18,0x111111),.03,2.2,1.05);
A(bix,new THREE.Mesh(new THREE.TorusGeometry(.48,.09,8,20),new THREE.MeshToonMaterial({color:0x333344,gradientMap:GT})),0,2.2,.74);
for(const s of[-1,1]){A(bix,sph(.3,o),s*.95,2.45,0).scale.set(.5,1,.5);const arm=A(bix,cyl(.13,.16,.8,o),s*.9,1.3,.1);arm.rotation.z=s*.35;A(bix,sph(.25,0xf4e3c1),s*1.08,.85,.15);A(bix,sph(.3,0x4a3a2a),s*.35,.15,.25).scale.set(1,.5,1.3)}
A(bix,cyl(.04,.04,.8,0x444444),.3,3.05,0);A(bix,em(new THREE.SphereGeometry(.16,8,8),0x2ee6c8,1),.3,3.5,0)}
bix.position.set(9,0,2);W.add(bix);const bixSolid={x:9,z:2,r:.8};solids.push(bixSolid);
const venusGuide=new THREE.Group();
A(venusGuide,sph(.55,0x76c4ad),0,1.1,0).scale.set(.8,1.25,.72);
A(venusGuide,sph(.48,0xb0de9b),0,2.25,.08).scale.set(1,.82,.8);
for(let i=0;i<5;i++){const petal=A(venusGuide,sph(.2,0xe878a8),0,2.28,.08);petal.position.set(Math.cos(i*PI*2/5)*.44,2.48,.08+Math.sin(i*PI*2/5)*.44);petal.scale.set(.55,1.4,.65);petal.rotation.z=i*PI*2/5}
for(const side of[-1,1]){A(venusGuide,sph(.09,0xfff0cb),side*.17,2.32,.49);A(venusGuide,sph(.045,0x28213c),side*.17,2.32,.56);A(venusGuide,cyl(.11,.15,.65,0x496e63),side*.58,1.06,0).rotation.z=side*-.5}
venusGuide.position.set(9,0,2);W.add(venusGuide);venusGuide.visible=false;
const planetHolo=new THREE.Group();A(planetHolo,cyl(.42,.55,.35,0x344c70),0,.18,0);
const holoRing=A(planetHolo,new THREE.Mesh(new THREE.TorusGeometry(.8,.055,8,24),new THREE.MeshStandardMaterial({color:0x6be6e0,emissive:0x6be6e0,emissiveIntensity:1})),0,1.1,0);holoRing.rotation.x=PI/2;
A(planetHolo,em(new THREE.OctahedronGeometry(.38,1),0x6be6e0,1),0,1.25,0);planetHolo.position.set(9,0,2);W.add(planetHolo);planetHolo.visible=false;
const marsTrader=new THREE.Group();{
 const suit=0x39445c,trim=0xd87943,visor=0x64dce2;
 A(marsTrader,sph(.72,suit),0,1.02,0).scale.set(.92,1.18,.72);
 A(marsTrader,cm(new THREE.BoxGeometry(1.04,.78,.72),trim,.015,1),0,1.3,.28);
 A(marsTrader,sph(.58,0xb86f50),0,2.32,.05).scale.set(1,.92,.88);
 A(marsTrader,sph(.72,0x2d3447),0,2.56,0).scale.set(1.15,.55,1.04);
 A(marsTrader,new THREE.Mesh(new THREE.BoxGeometry(.86,.26,.16),new THREE.MeshStandardMaterial({color:visor,emissive:visor,emissiveIntensity:.45,metalness:.25,roughness:.24})),0,2.34,.56);
 A(marsTrader,cm(new THREE.BoxGeometry(.54,.12,.2),0xc9b08a,.01,1),0,1.83,.52);
 for(const side of[-1,1]){
  A(marsTrader,sph(.3,trim),side*.78,1.52,0).scale.set(.8,1.1,.82);
  const arm=A(marsTrader,cyl(.16,.2,.72,suit),side*.77,1.08,.14);arm.rotation.z=side*-.28;
  A(marsTrader,sph(.24,0xb86f50),side*.92,.68,.28);
  A(marsTrader,cm(new THREE.BoxGeometry(.44,.62,.42),0x263448,.02,1),side*.72,1.5,-.42);
  A(marsTrader,em(new THREE.SphereGeometry(.12,8,6),side<0?0xffb347:0x48d9d0,.65),side*.84,1.82,-.64);
  A(marsTrader,cyl(.2,.24,.78,0x30384a),side*.34,.35,0);
  A(marsTrader,sph(.28,0x272d3c),side*.34,.04,.18).scale.set(1,.46,1.25);
 }
 A(marsTrader,em(new THREE.BoxGeometry(.38,.42,.14),0x67d9cf,.4),0,1.3,.68);
}
marsTrader.position.set(10,0,14);W.add(marsTrader);marsTrader.visible=false;
const venusFlora=new THREE.Group(),venusFloraData=[],venusStemGeo=new THREE.CylinderGeometry(.11,.24,1,6),venusBloomGeo=new THREE.IcosahedronGeometry(.42,1);
const venusStems=new THREE.InstancedMesh(venusStemGeo,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.82}),72),venusBlooms=new THREE.InstancedMesh(venusBloomGeo,new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x341326,emissiveIntensity:.42}),72),venusPlantDummy=new THREE.Object3D();
for(let i=0;i<72;i++){
 const a=rnd(0,PI*2),r=rnd(40,185),x=Math.cos(a)*r,z=Math.sin(a)*r,h=rnd(2.2,5.6);
 venusFloraData.push({x,z,h,angle:rnd(0,PI*2)});
 venusPlantDummy.position.set(x,hf(x,z)+h/2,z);venusPlantDummy.rotation.set(0,rnd(0,PI*2),rnd(-.16,.16));venusPlantDummy.scale.set(1,h,1);venusPlantDummy.updateMatrix();venusStems.setMatrixAt(i,venusPlantDummy.matrix);
 venusPlantDummy.position.set(x,hf(x,z)+h,z);venusPlantDummy.rotation.set(0,rnd(0,PI*2),0);venusPlantDummy.scale.setScalar(rnd(.7,1.3));venusPlantDummy.updateMatrix();venusBlooms.setMatrixAt(i,venusPlantDummy.matrix);
 const petalColor=new THREE.Color().setHSL(.84+rnd(0,.1),.68,.56);venusStems.setColorAt(i,new THREE.Color().setHSL(.43+rnd(0,.09),.55,.42));venusBlooms.setColorAt(i,petalColor);
}
for(const mesh of[venusStems,venusBlooms]){mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=false;mesh.receiveShadow=false;venusFlora.add(mesh)}
W.add(venusFlora);venusFlora.visible=false;
const planetDecor=[];
function createPlanetDecor(index,stemGeometry,accentGeometry,stemColor,accentColor){
 const group=new THREE.Group(),count=18,stems=new THREE.InstancedMesh(stemGeometry,new THREE.MeshStandardMaterial({color:stemColor,roughness:.78,flatShading:true}),count),accents=new THREE.InstancedMesh(accentGeometry,new THREE.MeshStandardMaterial({color:accentColor,roughness:.62,flatShading:true,emissive:accentColor,emissiveIntensity:.12}),count),dummy=new THREE.Object3D(),locations=[];
 for(let i=0;i<count;i++){
  const angle=rnd(0,PI*2),distance=rnd(52,190),x=Math.cos(angle)*distance,z=Math.sin(angle)*distance,height=rnd(2.2,4.6),y=hf(x,z);locations.push({x,z});
  dummy.position.set(x,y+height*.5,z);dummy.rotation.set(rnd(-.08,.08),rnd(0,PI*2),rnd(-.08,.08));dummy.scale.set(rnd(.75,1.25),height,rnd(.75,1.25));dummy.updateMatrix();stems.setMatrixAt(i,dummy.matrix);
  const crystal=index===0||index===6,ring=index===5||index===7;
  dummy.position.set(x+(crystal?rnd(-.35,.35):0),y+(crystal?height*.55:height*.9),z+(crystal?rnd(-.35,.35):0));dummy.rotation.set(ring?PI/2:rnd(-.16,.16),rnd(0,PI*2),ring?rnd(-.15,.15):rnd(-.16,.16));dummy.scale.setScalar(crystal?rnd(.65,1.3):rnd(.68,1.12));dummy.updateMatrix();accents.setMatrixAt(i,dummy.matrix);
 }
 for(const mesh of[stems,accents]){mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=false;mesh.receiveShadow=false;group.add(mesh)}
 group.visible=false;W.add(group);planetDecor[index]={group,meshes:[stems,accents],locations};
}
createPlanetDecor(0,new THREE.ConeGeometry(.32,1,5),new THREE.OctahedronGeometry(.42,0),0x766451,0xf6c76e);
createPlanetDecor(2,new THREE.CylinderGeometry(.12,.2,1,7),new THREE.SphereGeometry(.52,10,8),0x65834c,0xf4b56c);
createPlanetDecor(3,new THREE.CylinderGeometry(.14,.28,1,6),new THREE.ConeGeometry(.25,.72,6),0x8c4b3d,0xf2784d);
createPlanetDecor(4,new THREE.CylinderGeometry(.19,.31,1,8),new THREE.SphereGeometry(.72,12,8),0x9c704e,0xe6b765);
createPlanetDecor(5,new THREE.CylinderGeometry(.12,.23,1,7),new THREE.TorusGeometry(.5,.075,7,16),0x93805c,0xe7d39d);
createPlanetDecor(6,new THREE.OctahedronGeometry(.48,0),new THREE.OctahedronGeometry(.24,0),0x69a8ae,0xc6ffff);
createPlanetDecor(7,new THREE.CylinderGeometry(.13,.28,1,7),new THREE.TorusGeometry(.47,.09,7,16),0x357b91,0x63d5e4);
// ---------- enemies
function mkS(){
 const g=new THREE.Group(),sk=PLANETS[G.planetIndex].enemy,dk=new THREE.Color(sk).multiplyScalar(.62).getHex();g.userData.arms=[];g.userData.legs=[];
 A(g,sph(.85,sk),0,1.25,0).scale.set(1,1.05,.9);A(g,sph(.6,PLANETS[G.planetIndex].flora),0,1.15,.5).scale.z=.5;A(g,sph(.66,sk),0,2.3,.15).scale.x=1.15;
 for(const s of[-1,1]){
  A(g,sph(.25,0xffffff),s*.3,2.45,.65);A(g,sph(.1,0xff3d52),s*.3,2.45,.86);
  const brow=A(g,cm(new THREE.BoxGeometry(.4,.12,.1),dk,.01),s*.3,2.68,.68);brow.rotation.z=s*.32;
  A(g,sph(.17,dk),s*.45,2.85,.5).scale.y=.5;
  const ar=new THREE.Group();ar.position.set(s*.95,1.9,.1);ar.rotation.z=s*.35;A(ar,cyl(.14,.18,.9,dk),0,-.45,0);A(ar,sph(.26,sk),0,-1,0);g.add(ar);g.userData.arms.push(ar);
  const lg=new THREE.Group();lg.position.set(s*.4,.85,0);A(lg,cyl(.2,.25,.7,dk),0,-.35,0);A(lg,sph(.34,sk),0,-.75,.18).scale.set(1,.5,1.3);g.add(lg);g.userData.legs.push(lg);
 }
 if(G.planetIndex===1)for(let i=-1;i<=1;i++)A(g,sph(.12,PLANETS[1].flora),i*.22,1.72,.72);
 A(g,sph(.32,0x2a0a14),0,2,.72).scale.set(1.4,.5,.4);for(let i=-1;i<=1;i++)A(g,sph(.07,0xffffff),i*.18,2.08,.9);return g;
}
function equipAlienGun(enemy){
 const slot=enemy.userData.weaponSlot;
 if(!alienGunTemplate||!slot||slot.userData.modelAttached)return;
 slot.add(alienGunTemplate.clone(true));slot.userData.modelAttached=true;slot.userData.fallback.visible=false;
}
function mkA(){
 const g=mkS(),frame=new THREE.MeshBasicMaterial({color:0x080b14}),lens=new THREE.MeshStandardMaterial({color:0x070b18,metalness:.65,roughness:.16,emissive:0x10162d});
 for(const s of[-1,1]){
  A(g,new THREE.Mesh(new THREE.BoxGeometry(.43,.23,.09),lens),s*.3,2.45,.95);
  const top=A(g,new THREE.Mesh(new THREE.BoxGeometry(.49,.07,.12),frame),s*.3,2.59,.92);top.rotation.z=s*.08;
 }
 A(g,new THREE.Mesh(new THREE.BoxGeometry(.16,.07,.1),frame),0,2.48,.96);
 const arm=g.userData.arms[1],supportArm=g.userData.arms[0],slot=new THREE.Group();
 arm.position.set(.72,1.9,.1);supportArm.position.set(-.48,1.9,.25);
 slot.position.set(0,-.78,.27);slot.rotation.x=.08;arm.add(slot);
 const fallback=new THREE.Group();slot.userData.fallback=fallback;
 A(fallback,cm(new THREE.BoxGeometry(.23,.2,.62),0x332448,.01),0,0,.12);
 const barrel=A(fallback,em(new THREE.CylinderGeometry(.045,.065,.42,8),0xff4fd8,1),0,.015,.55);barrel.rotation.x=PI/2;
 A(fallback,cm(new THREE.BoxGeometry(.14,.28,.18),0x171421,.01),0,-.18,.02);
 A(fallback,em(new THREE.SphereGeometry(.075,8,6),0xffc44d,1),0,.1,.22);slot.add(fallback);
 g.userData.weaponSlot=slot;equipAlienGun(g);return g;
}
function mkD(){
 const g=new THREE.Group(),palette=PLANETS[G.planetIndex],dark=new THREE.Color(palette.enemy).multiplyScalar(.5).getHex();
 A(g,sph(.78,palette.enemy),0,0,0);A(g,sph(.5,dark),0,.05,.45).scale.set(1.2,.9,.6);
 A(g,em(new THREE.SphereGeometry(.22,10,8),palette.flora,1),0,.05,.8);
 for(const s of[-1,1]){A(g,sph(.24,0xffffff),s*.3,.25,.67);A(g,sph(.1,0xff3d52),s*.3,.25,.85);const brow=A(g,cm(new THREE.BoxGeometry(.4,.12,.1),dark,.01),s*.3,.51,.7);brow.rotation.z=s*.32;A(g,sph(.28,dark),s*.95,-.1,0);A(g,em(new THREE.SphereGeometry(.14,8,6),palette.flora,1),s*.95,-.4,0)}
 A(g,sph(.32,0x240819),0,-.3,.75).scale.set(1.4,.38,.35);
 const r=A(g,new THREE.Mesh(new THREE.TorusGeometry(1.15,.09,8,28),new THREE.MeshStandardMaterial({color:palette.flora,emissive:palette.flora})),0,.6,0);r.rotation.x=PI/2;g.userData.ring=r;
 A(g,cyl(.04,.04,.7,0x444444),0,1.1,0);A(g,em(new THREE.SphereGeometry(.14,8,6),palette.flora,1),0,1.5,0);return g;
}
function mkB(){
 const g=new THREE.Group(),palette=PLANETS[G.planetIndex],skin=palette.enemy,dark=new THREE.Color(skin).multiplyScalar(.48).getHex();g.userData.arms=[];g.userData.legs=[];
 A(g,sph(1.22,skin),0,1.75,0).scale.set(1.25,1.35,1.05);
 A(g,sph(.96,dark),0,2.18,.27).scale.set(1.05,.82,.86);
 A(g,sph(.78,skin),0,3.35,.2).scale.set(1,.94,.9);
 A(g,sph(.54,dark),0,3.2,.78).scale.set(1.15,.7,.48);
 for(const s of[-1,1]){
  A(g,sph(.21,0xffffff),s*.31,3.48,.93);A(g,sph(.11,0xff243f),s*.31,3.46,1.1);
  const brow=A(g,cm(new THREE.BoxGeometry(.48,.16,.12),dark,.01),s*.32,3.77,.92);brow.rotation.z=s*.4;
  const horn=A(g,new THREE.Mesh(new THREE.ConeGeometry(.22,.8,6),new THREE.MeshToonMaterial({color:dark,gradientMap:GT})),s*.58,4.05,.12);horn.rotation.z=-s*.28;
  A(g,sph(.58,dark),s*1.08,2.55,0).scale.set(1.2,1.1,1);
  const arm=new THREE.Group();arm.position.set(s*1.12,2.55,.05);A(arm,cyl(.3,.42,1.05,dark),0,-.52,0);A(arm,sph(.48,skin),0,-1.15,.12);A(arm,sph(.19,0xf2e5d8),s*.22,-1.3,.48);g.add(arm);g.userData.arms.push(arm);
  const leg=new THREE.Group();leg.position.set(s*.54,.8,0);A(leg,cyl(.3,.38,.9,dark),0,-.4,0);A(leg,sph(.45,skin),0,-.9,.2).scale.set(1,.55,1.3);g.add(leg);g.userData.legs.push(leg);
 }
 A(g,sph(.42,0x210814),0,3.1,1.08).scale.set(1.25,.32,.28);
 for(let i=-1;i<=1;i++)A(g,sph(.1,0xffe6c6),i*.2,3.07,1.31);
 return g;
}
const enemySizeByPlanet=[
 [.88,.95,.92,1], [.68,.82,.85,1.08], [.74,.9,.85,1.12], [1,1.05,1,1.28],
 [1.2,1.25,1.35,1.65], [.9,1,1.15,1.3], [.98,1,1.15,1.4], [1.15,1.1,1.25,1.55]
];
const enemyAccents=[0xffc765,0xff65b7,0x9de66d,0xff6d45,0xffdf76,0xf4d7a1,0x8affef,0x63baff];
function alienDetail(parent,geometry,color,emissive=0){
 const material=new THREE.MeshStandardMaterial({color,roughness:.58,metalness:.08,emissive,emissiveIntensity:emissive ? .6 : 0,flatShading:true});
 const mesh=new THREE.Mesh(geometry,material);mesh.castShadow=true;mesh.receiveShadow=false;parent.add(mesh);
 let root=parent;while(root.parent)root=root.parent;(root.userData.planetAssets||(root.userData.planetAssets=[])).push({geometry,material});return mesh;
}
function disposePlanetEnemyDetails(enemy){for(const asset of enemy.userData.planetAssets||[]){asset.geometry.dispose();asset.material.dispose()}enemy.userData.planetAssets=[]}
function customizePlanetEnemy(enemy,type,planetIndex){
 const role=type==='s'?0:type==='g'?1:type==='d'?2:3,size=enemySizeByPlanet[planetIndex][role],accent=enemyAccents[planetIndex];
 enemy.scale.setScalar(size);enemy.userData.sizeScale=size;enemy.userData.species=PLANETS[planetIndex].id;
 enemy.userData.orbits=[];enemy.userData.planetAssets=[];
 const top=type==='b'?4.15:type==='d' ? .85 : 2.85,mid=type==='b'?2.1:type==='d'?.05:1.35;
 if(planetIndex===0){
  // Mercury: glassy ore horns and a miner's glowing core.
  for(let i=-1;i<=1;i++){const shard=alienDetail(enemy,new THREE.OctahedronGeometry(i===0 ? .27 : .2,0),accent,accent);shard.position.set(i*.34,top+.12,0);shard.rotation.set(.2,i*.45,.25*i)}
  alienDetail(enemy,new THREE.SphereGeometry(.2,12,8),0xfff1a6,0xffa62b).position.set(0,mid,.72);
 }else if(planetIndex===1){
  // Venus: a carnivorous bloom crown with a warm throat.
  for(let i=0;i<7;i++){const a=i/7*PI*2,petal=alienDetail(enemy,new THREE.SphereGeometry(.23,12,8),i%2?0xff82b9:accent);petal.position.set(Math.cos(a)*.48,top+Math.sin(a)*.12,.12+Math.sin(a)*.42);petal.scale.set(.72,1.5,.58);petal.rotation.z=-a}
  alienDetail(enemy,new THREE.SphereGeometry(.22,12,8),0xffe6a5,0xff4b9c).position.set(0,top,.5);
 }else if(planetIndex===2){
  // Earth: a broad leaf-backed beetle with a bright face and antennae.
  const shell=alienDetail(enemy,new THREE.SphereGeometry(.82,12,8),0x397c3c);shell.position.set(0,mid+.25,-.4);shell.scale.set(1.45,.78,1.1);
  for(const side of[-1,1]){
   const shield=alienDetail(enemy,new THREE.ConeGeometry(.34,1.05,5),side<0?0x9cdb61:0x52c87b);shield.position.set(side*.58,mid+.22,.56);shield.rotation.z=-side*.75;shield.rotation.x=.55;
   const feeler=alienDetail(enemy,new THREE.CylinderGeometry(.045,.08,.68,6),0x385f3d);feeler.position.set(side*.28,top+.38,.44);feeler.rotation.z=-side*.42;
   const eye=alienDetail(enemy,new THREE.SphereGeometry(.16,10,8),0xffe99b,0xd7ff58);eye.position.set(side*.3,top-.28,.73);
  }
  alienDetail(enemy,new THREE.SphereGeometry(.22,10,8),0xf4d898).position.set(0,mid+.05,.82);
 }else if(planetIndex===3){
  // Mars: a plated scorpion with visible pincers and a raised stinger.
  for(let i=0;i<3;i++){const plate=alienDetail(enemy,new THREE.SphereGeometry(.42-i*.06,12,8),i%2?0x873b32:0xc9543e);plate.position.set(0,mid+.2,-.42-i*.16);plate.scale.set(1.45,.42,.72)}
  for(const side of[-1,1]){
   const horn=alienDetail(enemy,new THREE.ConeGeometry(.22,.8,6),0xffbd70);horn.position.set(side*.48,top+.15,.04);horn.rotation.z=-side*.42;
   const claw=alienDetail(enemy,new THREE.ConeGeometry(.3,.85,6),0xd95a43);claw.position.set(side*.78,mid-.2,.72);claw.rotation.z=side*.78;claw.rotation.x=-.55;
   const clawTip=alienDetail(enemy,new THREE.ConeGeometry(.13,.45,5),0xffcc72);clawTip.position.set(side*1.04,mid-.18,1.03);clawTip.rotation.z=-side*.8;
  }
  const tail=new THREE.Group();tail.position.set(0,mid+.48,-.08);enemy.add(tail);
  for(let i=0;i<5;i++){const joint=alienDetail(tail,new THREE.SphereGeometry(.18-i*.018,10,8),i%2?0x92382f:0xd45b3d);joint.position.set(0,i*.24,-i*.12);joint.scale.set(.9,.95,1.22)}
  const sting=alienDetail(tail,new THREE.ConeGeometry(.24,.72,6),0xffdf72,0xff6b32);sting.position.set(0,1.12,-.5);sting.rotation.x=-.35;enemy.userData.stinger=tail;
 }else if(planetIndex===4){
  // Jupiter: a giant cloud brute wrapped in a turbulent storm band.
  const band=alienDetail(enemy,new THREE.TorusGeometry(type==='b'?1.55:1.05,.13,8,28),0xe4a35a);band.position.y=mid;band.rotation.x=PI/2;enemy.userData.orbits.push(band);
  const stripe=alienDetail(enemy,new THREE.TorusGeometry(type==='b'?1.35:.9,.055,6,28),0xffe2a0,0xffb44d);stripe.position.y=mid+.2;stripe.rotation.x=PI/2;enemy.userData.orbits.push(stripe);
  alienDetail(enemy,new THREE.SphereGeometry(type==='b' ? .46 : .26,14,10),0xf2b27a,0xf06b35).position.set(.3,mid+.22,.82);
  for(const side of[-1,1]){const horn=alienDetail(enemy,new THREE.ConeGeometry(.24,.82,7),accent,accent);horn.position.set(side*.8,top-.15,0);horn.rotation.z=-side*.28}
 }else if(planetIndex===5){
  // Saturn: two sculpted orbital rings and tiny moons.
  for(let i=0;i<2;i++){const orbit=alienDetail(enemy,new THREE.TorusGeometry(1.15+i*.28,.075-i*.018,8,36),i?0xd9b879:accent);orbit.position.y=mid-.2+i*.24;orbit.rotation.set(1.13,.1+i*.38,.18);enemy.userData.orbits.push(orbit)}
  for(let i=0;i<3;i++){const a=i*PI*2/3,moon=alienDetail(enemy,new THREE.IcosahedronGeometry(.13,1),0xffedc2);moon.position.set(Math.cos(a)*1.48,mid+Math.sin(a)*.48,Math.sin(a)*1.15)}
 }else if(planetIndex===6){
  // Uranus: a bright, unmistakable crown of tall ice shards.
  for(let i=0;i<7;i++){const a=i/7*PI*2,crystal=alienDetail(enemy,new THREE.ConeGeometry(.25,.95,5),i%2?0x77e9f0:0xd5ffff,0x35d9d4);crystal.position.set(Math.cos(a)*.54,top+.32,Math.sin(a)*.4);crystal.scale.set(.72,1.75,.72);crystal.rotation.z=Math.cos(a)*.24;crystal.rotation.x=Math.sin(a)*.22}
  const crest=alienDetail(enemy,new THREE.OctahedronGeometry(.4,0),0xf0ffff,0x68ffff);crest.position.set(0,top+.8,.16);crest.scale.set(1,1.35,.82);
  const core=alienDetail(enemy,new THREE.SphereGeometry(.32,12,8),0xd8ffff,0x68ffff);core.position.set(0,mid,.82);
 }else{
  // Neptune: a deep-sea hunter with long, forward-sweeping luminous tentacles.
  const tendrils=[];
  for(let i=0;i<5;i++){const side=i-2,x=side*.48,root=new THREE.Group();root.position.set(x,mid-.18,.28+Math.abs(side)*.08);enemy.add(root);
   const points=[new V3(0,0,0),new V3(side*.12,-.08,.42),new V3(side*.28,.12,.92),new V3(side*.45,.42,1.38)];
   const tubeGeometry=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),16,.145,7,false),tubeMaterial=new THREE.MeshStandardMaterial({color:i%2?0x438ee0:0x50c4d4,roughness:.4,emissive:0x168bd0,emissiveIntensity:.8}),tube=new THREE.Mesh(tubeGeometry,tubeMaterial);root.add(tube);enemy.userData.planetAssets.push({geometry:tubeGeometry,material:tubeMaterial});
   const bulb=alienDetail(root,new THREE.SphereGeometry(.2,12,8),0xb5ffff,0x48cfff);bulb.position.copy(points[3]);tendrils.push(root);
  }
  enemy.userData.tendrils=tendrils;
  for(let i=0;i<3;i++){const eye=alienDetail(enemy,new THREE.SphereGeometry(.12,10,8),0xffe4c8,0x50cfff);eye.position.set((i-1)*.35,mid+.2,.78)}
 }
 return size;
}
const hostileLaserOuterGeometry=new THREE.CylinderGeometry(.085,.085,2.6,6);hostileLaserOuterGeometry.rotateX(PI/2);
const hostileLaserCoreGeometry=new THREE.CylinderGeometry(.032,.032,2.6,6);hostileLaserCoreGeometry.rotateX(PI/2);
const hostileLaserOuter=new THREE.MeshBasicMaterial({color:0xff4fd8,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
const hostileLaserCore=new THREE.MeshBasicMaterial({color:0xffe9ff,transparent:true,opacity:.96,depthWrite:false,fog:false});
function makeHostileLaser(origin,direction){
 const laser=new THREE.Group();laser.add(new THREE.Mesh(hostileLaserOuterGeometry,hostileLaserOuter),new THREE.Mesh(hostileLaserCoreGeometry,hostileLaserCore));
 laser.position.copy(origin).addScaledVector(direction,1.3);laser.quaternion.setFromUnitVectors(new V3(0,0,1),direction);return laser;
}
function spawn(t,x,z){
 const m=t==='s'?mkS():t==='g'?mkA():t==='b'?mkB():mkD(),stats=t==='b'?{hp:260,r:2.25,cy:3.1}:t==='g'?{hp:58,r:1.25,cy:1.2}:t==='s'?{hp:45,r:1.2,cy:1.2}:{hp:28,r:.95,cy:0},size=customizePlanetEnemy(m,t,G.planetIndex);
 stats.hp*=size;stats.r*=size;stats.cy*=size;
 m.position.set(x,hf(x,z),z);W.add(m);E.push({m,t,...stats,sizeScale:size,v:new V3(),st:'patrol',cd:rnd(.5,1.5),fl:Math.random()<.5?-1:1,dir:rnd(0,6),pt:0,hurt:0,ph:rnd(0,6)});
}
function prepareAlienGun(scene){
 const model=scene.clone(true);model.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new V3()),center=bounds.getCenter(new V3()),scale=1.45/Math.max(size.x,size.y,size.z,.01);
 let mesh;model.traverse(object=>{if(!mesh&&object.isMesh)mesh=object});
 const axis=mesh?new V3(1,0,0).transformDirection(mesh.matrixWorld):new V3(1,0,0),holder=new THREE.Group();
 model.scale.setScalar(scale);model.position.set(-center.x*scale,-center.y*scale,-center.z*scale);holder.add(model);holder.quaternion.setFromUnitVectors(axis,new V3(0,0,1));return holder;
}
new THREE.GLTFLoader().load('models/alien_gun.glb',g=>{
 alienGunTemplate=prepareAlienGun(g.scene);
 equipPlayerAlienGun();
 for(const enemy of E)if(enemy.t==='g')equipAlienGun(enemy.m);
},undefined,e=>console.warn('Alien weapon failed to load; using the fallback blaster:',e));
function repositionInstances(mesh,from,to){
 const matrix=new THREE.Matrix4(),position=new V3(),quaternion=new THREE.Quaternion(),scale=new V3();
 for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,matrix);matrix.decompose(position,quaternion,scale);
  if(scale.lengthSq()===0)continue;
  position.y+=planetHeight(to,position.x,position.z)-planetHeight(from,position.x,position.z);
  matrix.compose(position,quaternion,scale);mesh.setMatrixAt(i,matrix);
 }
 mesh.instanceMatrix.needsUpdate=true;
}
function tintInstances(mesh,color){
 const base=new THREE.Color(color);
 for(let i=0;i<mesh.count;i++){
  const tint=base.clone().multiplyScalar(.82+(i%5)*.09);
  mesh.setColorAt(i,tint);
 }
 if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
}
function disposeMeteorObject(object){
 if(!object)return;
 object.parent?.remove(object);
 object.traverse(node=>{
  node.geometry?.dispose();
  if(Array.isArray(node.material))node.material.forEach(material=>material.dispose());
  else node.material?.dispose();
 });
}
function clearMeteors(){
 for(const meteor of MET)for(const object of[meteor.marker,meteor.rock,meteor.fire])disposeMeteorObject(object);
 MET=[];meteorTimer=9;
}
function makeMeteorMarker(x,z,ground,radius){
 const marker=new THREE.Group(),shadow=new THREE.Mesh(new THREE.CircleGeometry(radius*1.6,24),new THREE.MeshBasicMaterial({color:0x160c16,transparent:true,opacity:.52,depthWrite:false}));
 shadow.rotation.x=-PI/2;shadow.position.set(x,ground+.1,z);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(radius*1.25,.17,6,32),new THREE.MeshBasicMaterial({color:0xff6538,transparent:true,opacity:.9,depthWrite:false}));
 ring.rotation.x=-PI/2;ring.position.set(x,ground+.16,z);marker.add(shadow,ring);W.add(marker);return{marker,shadow,ring};
}
function makeMeteorFire(x,z,ground,radius){
 const fire=new THREE.Group(),base=new THREE.Mesh(new THREE.CircleGeometry(radius*.78,24),new THREE.MeshBasicMaterial({color:0x29121b,transparent:true,opacity:.48,depthWrite:false}));
 fire.position.set(x,ground,z);base.rotation.x=-PI/2;base.position.y=.08;fire.add(base);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(radius*.92,.2,7,32),new THREE.MeshBasicMaterial({color:0xffc44d,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false}));
 ring.rotation.x=-PI/2;ring.position.y=.12;fire.add(ring);
 const flames=[];
 for(let i=0;i<7;i++){
  const height=rnd(1.25,2.1),angle=i/7*PI*2,r=rnd(.28,.62),colors=[0xff3d20,0xff7624,0xffb52e,0xffdf62];
  const material=new THREE.MeshBasicMaterial({color:colors[i%colors.length],transparent:true,opacity:.88,blending:THREE.AdditiveBlending,depthWrite:false});
  const flame=new THREE.Mesh(new THREE.ConeGeometry(r,height,6),material);flame.position.set(Math.cos(angle)*radius*.42,height*.38+.12,Math.sin(angle)*radius*.42);fire.add(flame);
  flames.push({mesh:flame,phase:rnd(0,PI*2),scale:rnd(.85,1.3),height,angle});
 }
 const campfireModel=addCampfireModel(fire,radius);W.add(fire);return{fire,ring,flames,campfireModel};
}
function addCampfireModel(parent,radius){
 if(!campfireTemplate)return null;
 const model=campfireTemplate.clone(true),bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new V3()),center=bounds.getCenter(new V3()),scale=radius*1.45/Math.max(size.x,size.z,.01);
 model.traverse(object=>{
  if(!object.isMesh)return;
  object.geometry=object.geometry.clone();
  object.material=Array.isArray(object.material)?object.material.map(material=>material.clone()):object.material.clone();
 });
 const mount=new THREE.Group();model.scale.setScalar(scale);model.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);mount.position.y=.12;mount.add(model);parent.add(mount);return mount;
}
new THREE.GLTFLoader().load('models/Campfire.glb',g=>{
 campfireTemplate=g.scene;
 for(const meteor of MET)if(meteor.fire&&!meteor.campfireModel)meteor.campfireModel=addCampfireModel(meteor.fire,meteor.radius);
},undefined,e=>console.warn('Campfire model failed to load:',e));
function startMeteor(x,z,radius,warning){
 const ground=hf(x,z),marker=makeMeteorMarker(x,z,ground,radius),rock=makeSpaceRock(radius);
 rock.scale.set(1.1,.82,1.25);rock.position.set(x,ground+42,z);rock.rotation.set(rnd(0,PI),rnd(0,PI),rnd(0,PI));W.add(rock);
 MET.push({x,z,ground,radius,warning,elapsed:0,stage:'fall',rock,...marker,fire:null,flames:[],burnCooldown:0,life:0});
}
function startMeteorWave(){
 const count=3+Math.floor(Math.random()*3),phase=rnd(0,PI*2);
 for(let i=0;i<count;i++){
  const radius=rnd(3.2,4.8),angle=phase+i*PI*2/count;let x=P.pos.x,z=P.pos.z;
  for(let attempt=0;attempt<12;attempt++){
   const a=angle+rnd(-.3,.3),distance=rnd(14,29);
   x=THREE.MathUtils.clamp(P.pos.x+Math.cos(a)*distance,-210,210);z=THREE.MathUtils.clamp(P.pos.z+Math.sin(a)*distance,-210,210);
   const awayFromSolids=solids.every(object=>Math.hypot(x-object.x,z-object.z)>object.r+radius+2);
   const awayFromMeteors=MET.every(meteor=>Math.hypot(x-meteor.x,z-meteor.z)>meteor.radius+radius+3);
   if(awayFromSolids&&awayFromMeteors)break;
  }
  startMeteor(x,z,radius,rnd(2.8,3.5));
 }
 toast(X('¡Lluvia de meteoritos! ¡Aléjate de las sombras!','Meteor shower! Get away from the shadows!'));
}
function impactMeteor(meteor){
 playSound('rockExplosion',.8);
 disposeMeteorObject(meteor.marker);meteor.marker=null;
 disposeMeteorObject(meteor.rock);meteor.rock=null;
 const fire=makeMeteorFire(meteor.x,meteor.z,meteor.ground,meteor.radius);
 meteor.fire=fire.fire;meteor.fireRing=fire.ring;meteor.flames=fire.flames;meteor.campfireModel=fire.campfireModel;meteor.stage='fire';meteor.elapsed=0;meteor.life=7;meteor.burnCooldown=1;
 spark(new V3(meteor.x,meteor.ground+.5,meteor.z),0xff7a25,24);
 burst(new V3(meteor.x,meteor.ground+.35,meteor.z),0xff5a1f,meteor.radius*.8);
 tn(75,.45,'sawtooth',.25,35);
 if(Math.hypot(P.pos.x-meteor.x,P.pos.z-meteor.z)<meteor.radius+1&&Math.abs(P.pos.y-meteor.ground)<2)hurt(28);
 toast(X('¡Impacto! El cráter sigue ardiendo.','Impact! The crater is still burning.'));
}
function updateMeteors(dt){
 meteorTimer-=dt;
 if(meteorTimer<=0){meteorTimer=rnd(14,20);startMeteorWave()}
 for(let i=MET.length-1;i>=0;i--){
  const meteor=MET[i];meteor.elapsed+=dt;
  if(meteor.stage==='fall'){
   const progress=Math.min(1,meteor.elapsed/meteor.warning),pulse=.82+Math.sin(meteor.elapsed*10)*.18;
   meteor.rock.position.y=meteor.ground+meteor.radius+42*(1-progress);
   meteor.rock.rotation.x+=dt*1.7;meteor.rock.rotation.y+=dt*2.2;
   meteor.shadow.material.opacity=.38+Math.max(0,Math.sin(meteor.elapsed*8))*.2;
   meteor.ring.material.opacity=.5+Math.max(0,Math.sin(meteor.elapsed*10))*.45;
   meteor.ring.scale.setScalar(pulse);
   if(meteor.elapsed>=meteor.warning)impactMeteor(meteor);
   continue;
  }
  meteor.life-=dt;meteor.burnCooldown-=dt;
  const distance=Math.hypot(P.pos.x-meteor.x,P.pos.z-meteor.z);
  if(distance<meteor.radius*1.15&&Math.abs(P.pos.y-meteor.ground)<1.6&&meteor.burnCooldown<=0){hurt(10);meteor.burnCooldown=.85}
  meteor.fireRing.scale.setScalar(1+Math.sin(meteor.elapsed*7)*.07);
  for(const flame of meteor.flames){
   const flicker=.84+Math.sin(meteor.elapsed*13+flame.phase)*.2;
   flame.mesh.position.y=flame.height*(.33+Math.max(0,Math.sin(meteor.elapsed*14+flame.phase))*.12);
   flame.mesh.position.x=Math.cos(flame.angle+Math.sin(meteor.elapsed*8+flame.phase)*.08)*meteor.radius*.42;
   flame.mesh.position.z=Math.sin(flame.angle+Math.sin(meteor.elapsed*8+flame.phase)*.08)*meteor.radius*.42;
   flame.mesh.scale.set(flame.scale*flicker,flame.scale*(.9+flicker*.18),flame.scale*flicker);
   flame.mesh.material.opacity=.58+flicker*.25;flame.mesh.rotation.y+=dt*(flame.phase%2?1:-1);
  }
  if(meteor.campfireModel){const pulse=1+Math.sin(meteor.elapsed*9)*.055;meteor.campfireModel.scale.set(1,pulse,1);meteor.campfireModel.rotation.y+=dt*.15}
  if(meteor.life<=0){disposeMeteorObject(meteor.fire);MET.splice(i,1)}
 }
}
function setupPlanet(index){
 clearMeteors();
 const previous=G.planetIndex,planet=PLANETS[index];
 G.planetIndex=index;G.destinationIndex=Math.min(index+1,PLANETS.length-1);
 const positions=terrainMesh.geometry.attributes.position,colors=terrainMesh.geometry.attributes.color;
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i),z=positions.getZ(i),h=planetHeight(index,x,z);
  positions.setY(i,h);colors.setXYZ(i,1,1,1);
 }
 positions.needsUpdate=true;colors.needsUpdate=true;terrainMesh.geometry.computeVertexNormals();terrainMesh.geometry.computeBoundingSphere();
 planetaryTerrainMaterial.map=planetSurfaceTextures[planet.id];planetaryTerrainMaterial.color.setHex(planet.ground);planetaryTerrainMaterial.needsUpdate=true;
 const vegetationMeshes=[rocks,stalks,stalkCaps,fronds,flowerHeads,alienCrystals,...treeBatches,venusStems,venusBlooms,...planetDecor.flatMap(decor=>decor.meshes)];
 for(const mesh of vegetationMeshes)repositionInstances(mesh,previous,index);
 for(const mesh of[rocks,stalks,stalkCaps,fronds,flowerHeads,alienCrystals,...treeBatches,venusStems,venusBlooms])tintInstances(mesh,planet.flora);
 rocks.material.color.setHex(planet.ground);stalks.material.color.setHex(planet.flora);stalkCaps.material.color.setHex(planet.flora);
 for(const mountain of mountainMeshes){mountain.position.y=planetHeight(index,mountain.position.x,mountain.position.z);mountain.material.color.setHex(planet.ground)}
 for(const structure of farStructures)structure.position.y=planetHeight(index,structure.position.x,structure.position.z);
 for(const house of houses)house.group.position.y=planetHeight(index,house.x,house.z);
 const [sx,sy,sz]=planet.station.toArray();stn.position.set(sx,planetHeight(index,sx,sz),sz);stationSolid.x=sx;stationSolid.z=sz;
 ship.position.y=planetHeight(index,ship.position.x,ship.position.z);shipCollider.x=ship.position.x;shipCollider.z=ship.position.z;
 bix.position.set(9,planetHeight(index,9,2),2);venusGuide.position.set(9,planetHeight(index,9,2),2);planetHolo.position.set(9,planetHeight(index,9,2),2);marsTrader.position.set(10,planetHeight(index,10,14),14);
 bix.visible=index===0;venusGuide.visible=index===1;planetHolo.visible=index>1;marsTrader.visible=index===3;venusFlora.visible=index===1;planetDecor.forEach((decor,planet)=>{decor.group.visible=planet===index});
 S.background.setHex(planet.sky);S.fog.color.setHex(planet.fog);S.fog.density=.008;
 $('planet').textContent=X(planet.es.toUpperCase(),planet.en.toUpperCase());
}
function spark(p,c,n){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.07,6,5),new THREE.MeshBasicMaterial({color:c}));m.position.copy(p);S.add(m);PT.push({m,v:new V3(rnd(-4,4),rnd(1,5),rnd(-4,4)),l:.5})}}
// ---------- weapons
const WP=[{n:'PLASMA PISTOL',mag:12,cap:12,res:999,cd:.2,dmg:16,pel:1,sp:.004,rl:1.1,col:0x00ffd0},{n:'GRAVITY SCATTERGUN',mag:4,cap:4,res:0,cd:.85,dmg:7,pel:8,sp:.07,rl:1.6,col:0xc77dff,push:14},{n:'MARS ALIEN SCATTERGUN',mag:0,cap:6,res:0,cd:.82,dmg:18,pel:5,sp:.026,rl:3.2,col:0xff8748,push:7}];
const aimRaycaster=new THREE.Raycaster();
const VM=new THREE.Group();C.add(VM);const vms=[new THREE.Group(),new THREE.Group(),new THREE.Group()];VM.add(...vms);
A(vms[0],cm(new THREE.BoxGeometry(.12,.14,.4),0xf4a261,.03));A(vms[0],cyl(.05,.06,.32,0x2a9d8f),0,.03,-.3).rotation.x=PI/2;A(vms[0],em(new THREE.SphereGeometry(.05,8,8),0x00ffd0,1),0,.03,-.48);A(vms[0],cm(new THREE.BoxGeometry(.1,.22,.1),0xe76f51),0,-.14,.12);
A(vms[1],cm(new THREE.BoxGeometry(.16,.18,.6),0x7b2cbf,.03));A(vms[1],cyl(.09,.1,.5,0x5a189a),0,.02,-.5).rotation.x=PI/2;{const t=A(vms[1],em(new THREE.TorusGeometry(.12,.03,8,16),0xc77dff,1),0,.02,-.65)}A(vms[1],cm(new THREE.BoxGeometry(.1,.24,.12),0xe76f51),0,-.17,.18);
A(vms[2],cm(new THREE.BoxGeometry(.22,.24,.78),0x8c4736,.025,1));A(vms[2],cyl(.1,.14,.72,0x4a3344),0,.04,-.68).rotation.x=PI/2;A(vms[2],em(new THREE.SphereGeometry(.09,8,6),0xff8748,1),0,.06,-.99);A(vms[2],cm(new THREE.BoxGeometry(.14,.3,.2),0x293346,.01),0,-.2,.18);
function equipPlayerAlienGun(){
 if(!alienGunTemplate)return;
 vms[2].clear();const weapon=alienGunTemplate.clone(true);
 weapon.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new V3(0,1,0),PI));
 weapon.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0,0,1),PI/2));
 weapon.scale.setScalar(.56);weapon.position.set(.02,-.02,0);
 weapon.traverse(object=>{if(object.isMesh){object.castShadow=false;object.receiveShadow=false;object.frustumCulled=false}});vms[2].add(weapon);
}
const fl=new THREE.PointLight(0xffffff,0,8);fl.position.set(0,0,-1);VM.add(fl);
let GUN=0,GUN_A=0;
new THREE.GLTFLoader().load('models/laserGun.glb',g=>{
 const model=g.scene.clone(true);model.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new V3()),center=bounds.getCenter(new V3()),maxSize=Math.max(size.x,size.y,size.z);
 if(maxSize<=0){GUN=2;console.warn('The laserGun.glb asset has no geometry.');return}
 const weapon=new THREE.Group();model.position.sub(center);weapon.add(model);weapon.scale.setScalar(.8/maxSize);
 if(size.y===maxSize)weapon.rotation.x=-PI/2;
 else if(size.x===maxSize)weapon.rotation.y=PI/2;
 model.traverse(mesh=>{
  if(!mesh.isMesh)return;
  mesh.castShadow=false;mesh.receiveShadow=false;mesh.frustumCulled=false;
  if(Array.isArray(mesh.material))mesh.material.forEach(setWeaponMaterial);else setWeaponMaterial(mesh.material);
 });
 vms[0].clear();vms[0].add(weapon);
 const gl1=new THREE.PointLight(0xffffff,1.6,4),gl2=new THREE.PointLight(0x9fe8ff,1,4);
 gl1.position.set(.3,.5,.3);gl2.position.set(-.4,-.2,-.6);VM.add(gl1,gl2);GUN=1;
},undefined,e=>{GUN=2;console.warn('laserGun.glb failed to load:',e)});

function setWeaponMaterial(material){
  if(!material)return;
  if(material.color){
    const luminance=material.color.r*.3+material.color.g*.6+material.color.b*.1;
    if(luminance<.08)material.color.setHex(0x3c3c52);
  }
  if('metalness' in material)material.metalness=Math.min(material.metalness||0,.35);
  if('roughness' in material)material.roughness=Math.max(material.roughness||0,.45);
  if(material.emissive&&material.emissiveIntensity<=1&&material.emissive.getHex()===0){
    material.emissive.copy(material.color||new THREE.Color()).multiplyScalar(.3);
  }
}
const mf=glow('#ffffff',1.4,0);mf.material.depthTest=false;mf.renderOrder=9;VM.add(mf);
function reload(){const w=WP[P.wep];if(P.rl>0||w.mag>=w.cap||w.res<=0)return;P.rl=w.rl;tn(300,.3,'triangle',.15,150)}
function swap(){const owned=[0];if(G.gun)owned.push(1);if(G.marsGun)owned.push(2);if(owned.length<2)return;P.wep=owned[(owned.indexOf(P.wep)+1)%owned.length];P.rl=0;tn(400,.1,'square',.1)}
function beam(a,b,col,wd=1){const d=b.clone().sub(a),len=d.length(),g=new THREE.Group();const o=new THREE.Mesh(new THREE.CylinderGeometry(.07*wd,.07*wd,len,8,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));o.material.userData.o=.55;const c=new THREE.Mesh(new THREE.CylinderGeometry(.022*wd,.022*wd,len,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,fog:false}));g.add(o,c);g.position.copy(a).add(b).multiplyScalar(.5);g.quaternion.setFromUnitVectors(new V3(0,1,0),d.normalize());S.add(g);TR.push({m:g,l:.16,l0:.16,sh:1})}
function burst(p,col,sz=1){const sp=glow('#ffffff',1.6*sz,1);sp.material.color.setHex(col);sp.position.copy(p);S.add(sp);TR.push({m:sp,l:.28,l0:.28,gr:7*sz})}
function fire(){const w=WP[P.wep];if(P.rl>0||P.cd>0)return;if(w.mag<=0){reload();return}playSound('laser',.32);w.mag--;P.cd=w.cd;P.rec=1;fl.color.setHex(w.col);fl.intensity=3;mf.material.color.setHex(w.col);tn(w.pel>1?90:520,.2,w.pel>1?'sawtooth':'square',.25,w.pel>1?35:180);
const o=new V3(),d0=new V3();C.getWorldPosition(o);aimRaycaster.setFromCamera(new THREE.Vector2(0,0),C);d0.copy(aimRaycaster.ray.direction);const sp=w.sp*(P.aim?.4:1);VM.updateMatrixWorld(true);const muzzleZ=P.wep===2?-1.05:P.wep===1?-.8:-.45,mz=VM.localToWorld(new V3(0,.06,muzzleZ));
for(let i=0;i<w.pel;i++){const d=d0.clone().add(new V3(rnd(-sp,sp),rnd(-sp,sp),rnd(-sp,sp))).normalize();let best=70,he=null;
for(const e of E){const oc=e.m.position.clone();oc.y+=e.cy;oc.sub(o);const t=oc.dot(d);if(t>0&&t<best&&oc.lengthSq()-t*t<e.r*e.r){best=t;he=e}}
const end=o.clone().addScaledVector(d,best);if(he){he.hp-=w.dmg;he.hurt=1;if(w.push)he.v.addScaledVector(d,w.push);spark(end,w.col,7);burst(end,w.col,he?1:.5);if(w.mag>=0)P.hit=.15}
if(i<4)beam(mz,end,w.col,w.pel>1?.55:1.2)}
if(w.mag<=0&&w.res>0)setTimeout(reload,250)}
// ---------- audio
let AC;function au(){if(AC)return;AC=new(window.AudioContext||window.webkitAudioContext)();const m=AC.createGain();m.gain.value=.3*masterVolume;m.connect(AC.destination);AC.m=m;[55,82.4,110.7].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),l=AC.createBiquadFilter();o.type=i?'sine':'sawtooth';o.frequency.value=f;g.gain.value=i?.1:.035;l.frequency.value=320;o.connect(l);l.connect(g);g.connect(m);o.start()})}
function tn(f,d=.15,ty='square',v=.2,to){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.m);o.start();o.stop(t+d)}
const soundPaths={rockExplosion:'sounds/rock_explosion.mp3',laser:'sounds/lasergun.mp3',alienLaser:'sounds/alien_laser.mp3',bix:'sounds/cartoon_voice.mp3',voice:'sounds/voz.mp3',hurt1:'sounds/dolor1.mp3',hurt2:'sounds/dolor2.mp3',travel:'sounds/despegue_y_descendencia.mp3'},soundBank={};
for(const[name,path]of Object.entries(soundPaths)){const audio=new Audio(path);audio.preload='auto';audio.addEventListener('error',()=>console.warn('Sound failed to load:',path),{once:true});soundBank[name]=audio}
function playSound(name,volume=.5){
 const audio=soundBank[name];if(!audio)return;
 if(name!=='laser'&&!audio.paused&&!audio.ended)return;
 const adjustedVolume=Math.min(1,volume*(name==='bix'?1.8:1));audio.pause();audio.currentTime=0;audio.dataset.baseVolume=String(adjustedVolume);audio.volume=adjustedVolume*masterVolume;
 const playback=audio.play();
 if(playback&&playback.catch)playback.catch(error=>{if(error.name!=='NotAllowedError'&&error.name!=='AbortError')console.warn('Sound playback failed:',name,error)});
}
// ---------- i18n + dialogue
let lang='es';try{lang=localStorage.getItem('lrs_lang')||'es';masterVolume=Number(localStorage.getItem('lrs_volume')??70)/100;lookSensitivity=Number(localStorage.getItem('lrs_sensitivity')??100)/100;difficulty=localStorage.getItem('lrs_difficulty')||'normal'}catch(e){}
const X=(e,n)=>lang==='es'?e:n;
function applyLang(){$('bN').textContent=X('NUEVA PARTIDA','NEW GAME');$('bQ').textContent=X('CALIDAD: ','QUALITY: ')+(hq?X('ALTA','HIGH'):X('BAJA','LOW'));$('bG').textContent=X('ESPAÑOL','ENGLISH');$('scrapLabel').textContent=X('CHATARRA','SCRAP');$('settingsTitle').textContent=X('CONFIGURACIÓN','SETTINGS');$('volumeLabel').textContent=X('Volumen','Volume');$('sensitivityLabel').textContent=X('Sensibilidad','Sensitivity');$('qualityLabel').textContent=X('Calidad','Quality');$('languageLabel').textContent=X('Idioma','Language');$('difficultyLabel').textContent=X('Dificultad','Difficulty');$('openSettings').textContent=X('⚙ CONFIGURACIÓN','⚙ SETTINGS');$('closeSettings').textContent=X('LISTO','DONE');$('resumeSettings').textContent=X('CONTINUAR','CONTINUE');$('returnMenuSettings').textContent=X('REGRESAR AL MENÚ','RETURN TO MENU');$('difficultyControl').options[0].text=X('Fácil','Easy');$('difficultyControl').options[1].text=X('Normal','Normal');$('difficultyControl').options[2].text=X('Difícil','Hard');
$('tg').textContent=X('“Cuando la luz se apaga, comienza el viaje.”','“When the light fades, the journey begins.”');
 $('sm').textContent=X('WASD mover · Flechas mirar · Shift correr · Espacio saltar · Ratón mirar/disparar · ADS/B o clic derecho para apuntar · E interactuar · R recargar · Q cambiar arma · V cambiar vista en vuelo · Tab inventario · M mapa · L idioma · Esc pausa','WASD move · Arrow keys look · Shift run · Space jump · Mouse look/fire · ADS/B or right-click to aim · E interact · R reload · Q swap weapon · V toggle flight view · Tab inventory · M map · L language · Esc pause');
$('bL').textContent=X('JUGAR','PLAY');$('lt').textContent=X('Consejo: la estación solo bombea si te quedas cerca. Bix vende refrigerante.','Tip: the station only pumps while you stay close. Bix sells coolant.');
 $('ih').textContent=X('clic / Espacio: siguiente · Esc: saltar','click / Space: next · Esc: skip');$('lh').textContent=X('SALUD','HEALTH');$('ls').textContent=X('ESCUDO','SHIELD');try{const b=localStorage.getItem('lrs_best');$('best').textContent=b?X('Mejor tiempo de campaña: ','Best campaign time: ')+b:''}catch(e){}}
function setLang(){lang=lang==='es'?'en':'es';try{localStorage.setItem('lrs_lang',lang)}catch(e){}applyLang();}
const hubO=()=>[[X("¿Qué es esa COSA en el cielo?","What is that THING in the sky?"),'bh'],[X("Necesito combustible. YA.","I need fuel. Now."),'fuel'],[X("¿Tienes algo para disparar?","Got anything to shoot with?"),'gun'],[X("Adiós, Bix.","Bye, Bix."),null]];
const N={
start:()=>({t:X("¡GUAU! ¡Un humano! ¡VIVO! ¿Sabes cuánto hace que no hablo con un mamífero? Soy Bix, capataz de Minas Mercurio S.A. (plantilla: yo). Tu nave cayó como un hot cake carísimo.","WOAH! A human! ALIVE! Do you know how long it's been since I talked to a mammal? I'm Bix, foreman of Mercury Mining Co. (headcount: me). Your ship came down like a very expensive pancake."),o:hubO()}),
hub:()=>({t:X("¿Algo más, compañero espacial? Greg no se está haciendo más chiquito.","Anything else, space-buddy? Greg is not getting any smaller."),o:hubO()}),
venus:()=>({t:X("La superviviente te hace señas desde una estación improvisada. «La flora de aquí reacciona al ruido y la torre de combustible sigue activa. Si vas a despegar, tendrás que volver a cargarla primero».","A survivor waves from a makeshift station. “The local flora reacts to noise, and the fuel tower still works. If you want to leave, you'll need to refuel here first.”"),o:[[X('¿Qué le pasó a este lugar?','What happened here?'),'venusFollow'],[X('Entendido. Buscaré combustible.','Understood. I will find fuel.'),null]]}),
venusFollow:()=>({t:X("«La señal del agujero negro llegó antes que tú. No sé qué busca, pero dejó los sistemas a oscuras. La baliza puede guardar lo que encontremos en cada mundo».","“The black hole’s signal arrived before you did. I don’t know what it wants, but it knocked the systems offline. The beacon can record what we find on each world.”"),o:[[X('Lo registraré.','I will record it.'),null]]}),
archive:()=>({t:X('La baliza recupera un registro local: ','The beacon restores a local record: ')+PLANET_RECORDS[G.planetIndex][lang==='es'?0:1]+X(' La torre mantiene combustible suficiente para continuar.',' The tower has enough fuel to continue.'),o:[[X('Registrar y continuar.','Record and continue.'),null]]}),
archiveFollow:()=>{const next=PLANETS[G.planetIndex+1];return{t:next?X('Registro guardado. La señal apunta ahora hacia ','Record saved. The signal now points toward ')+next.es+'.':X('Registro guardado. Esta es la última baliza de la ruta: la señal está activa en Neptuno.','Record saved. This is the final beacon on the route: the signal is active at Neptune.'),o:[[X('Entendido.','Understood.'),null]]}},
bh:()=>({t:X("¡El Agujero Errante! Yo le digo Greg. Greg se comió la tienda de regalos de Plutón, medio correo de Neptuno y tres de mis tortas. Va rumbo al Sol y cada minuto que perdemos se acerca más. Consejo: no pierdas minutos.","The Wandering Hole! I call him Greg. Greg ate Pluto's gift shop, half of Neptune's mail, and three of my sandwiches. He's drifting for the Sun and every minute we dawdle he gets closer. Hint: don't dawdle."),o:[[X("Encantador. ¿Qué más?","Charming. What else?"),'hub']]}),
fuel:()=>({t:X("La torre vieja al oeste aún bombea Helio-3. Ojo: el olor atrae Acechadores y Zumbadores, y las tuberías gotean como mi primo cuando chismea. Quédate cerca o baja la presión. Vendo refrigerante que acorta el bombeo un tercio. 15 de chatarra.","The old tower west of here still pumps Helio-3. Warning: the smell attracts Scuttlers and Sky-Zappers, and the pipes leak like my cousin's secrets. Stay close or the pressure drops. I sell coolant that cuts pumping time by a third. 15 scrap."),o:[[X("Comprar refrigerante (15 chatarra)","Buy coolant (15 scrap)"),'buy'],[X("Quizá luego.","Maybe later."),'hub']]}),
gun:()=>{let t;if(!G.gun){G.gun=1;WP[1].res=20;t=X("¡Llévate la Escopeta Gravitacional! La hallé en una caja de objetos perdidos que decía 'NO ENCONTRAR'. Q para cambiar de arma. Empuja cosas. Casi siempre enemigos. A veces a mí.","Take the Gravity Scattergun! Found it in a lost-and-found box labeled 'DO NOT FIND'. Press Q to swap. It pushes things. Mostly enemies. Sometimes me.");G.log.push(X('Bix te dio la Escopeta Gravitacional.','Bix gave you the Gravity Scattergun.'))}else t=X("¡Ya te di mi mejor juguete! Anda a golpear algo.","I already gave you my best toy! Go bonk something.");return{t,o:hubO()}},
buy:()=>{let t;if(G.coolant)t=X("¡Ya lo tienes! Ve a bombear.","You already have it! Go pump things.");else if(P.scrap>=15){P.scrap-=15;updateScrapHud();G.coolant=1;G.rate=3.4;G.log.push(X('Compraste el refrigerante de Bix: bombeo 50% más rápido.',"Bought Bix's coolant: pumping 50% faster."));t=X("¡Un placer! Es refrigerante 100% legítimo. Probablemente.","Pleasure doing business! It's 100% legit coolant. Probably.")}else t=X("Estás pelado, amigo. Machaca unos Acechadores, sueltan chatarra. Asqueroso, pero cierto.","You're broke, friend. Whack a few Scuttlers — they drop scrap. Gross, but true.");return{t,o:hubO()}},
marsShop:()=>({t:X('Soy Runa, mecánica de campo. Los alienígenas dejan chatarra; yo la convierto en equipo útil. El botiquín restaura toda tu salud. La escopeta de plasma carga seis disparos y tarda más en recargar.','I am Runa, field mechanic. Aliens leave scrap; I turn it into useful gear. The medkit restores all your health. The plasma scattergun holds six shots and takes longer to reload.'),o:[[X('Comprar botiquín: 15 de chatarra','Buy medkit: 15 scrap'),'buyMedkit'],[X('Comprar escopeta alienígena: 30 de chatarra','Buy alien scattergun: 30 scrap'),'buyMarsGun'],[X('Terminar compra','Finish shopping'),null]]}),
buyMedkit:()=>{let t;if(P.hp>=100)t=X('Tu salud ya está completa. No gasté tu chatarra.','Your health is already full. I kept your scrap.');else if(P.scrap<15)t=X('Te faltan piezas. Vuelve con 15 de chatarra.','You are short on parts. Come back with 15 scrap.');else{P.scrap-=15;updateScrapHud();P.hp=100;P.sh=Math.max(P.sh,50);G.log.push(X('Runa te vendió un botiquín. Salud restaurada por completo.','Runa sold you a medkit. Health fully restored.'));t=X('Botiquín aplicado. Salud completa.','Medkit applied. Health fully restored.')}return{t,o:[[X('Volver a los productos','Back to the items'),'marsShop'],[X('Terminar compra','Finish shopping'),null]]}},
buyMarsGun:()=>{let t;if(G.marsGun)t=X('Ya tienes la escopeta alienígena. Cuida esas seis balas por cargador.','You already have the alien scattergun. Make those six shots per magazine count.');else if(P.scrap<30)t=X('Aún te faltan piezas. La escopeta cuesta 30 de chatarra.','You are still short on parts. The scattergun costs 30 scrap.');else{P.scrap-=30;updateScrapHud();G.marsGun=1;WP[2].mag=6;WP[2].res=Infinity;P.wep=2;P.rl=0;G.log.push(X('Compraste la escopeta alienígena de Runa: seis disparos por cargador y reserva infinita.','Bought Runa’s alien scattergun: six shots per magazine and infinite reserve.'));t=X('Trato hecho. Seis disparos por cargador, reserva infinita y recarga lenta. Pulsa Q para cambiar de arma.','Deal. Six shots per magazine, infinite reserve, and a slow reload. Press Q to switch weapons.')}return{t,o:[[X('Volver a los productos','Back to the items'),'marsShop'],[X('Terminar compra','Finish shopping'),null]]}}};
function say(k){const n=N[k]();G.talk=1;playSound(G.planetIndex===0?'bix':'voice',.5);$('dt').textContent=n.t;$('dc').innerHTML='';tn(500,.08,'square',.1);n.o.forEach(([l,nx])=>{const b=document.createElement('button');b.textContent=l;b.onclick=()=>nx?say(nx):endDlg();$('dc').appendChild(b)})}
function talk(){dlgOpen=true;document.exitPointerLock();show('dlg');if(G.planetIndex===0){$('dn').textContent=X('BIX — Capataz minero','BIX — Mining Foreman');say(G.talk?'hub':'start')}else if(G.planetIndex===1){$('dn').textContent=X('SUPERVIVIENTE DE VENUS','VENUS SURVIVOR');say(G.talk?'venusFollow':'venus')}else{$('dn').textContent=X('BALIZA DE '+PLANETS[G.planetIndex].es.toUpperCase(),'PLANETARY BEACON — '+PLANETS[G.planetIndex].en.toUpperCase());say(G.talk?'archiveFollow':'archive')}}
function talkMarsTrader(){dlgOpen=true;document.exitPointerLock();show('dlg');$('dn').textContent=X('RUNA — MECÁNICA MARCIANA','RUNA — MARS FIELD MECHANIC');say('marsShop')}
function endDlg(){dlgOpen=false;paused=false;show('');engagePointerLock()}
// ---------- ui
function placeCrosshair(){const cross=$('cross');cross.style.left='50%';cross.style.top='50%';cross.style.margin='0';cross.style.transform='translate(-50%,-50%)'}
function toggleAds(){adsToggle=!adsToggle;P.aim=adsToggle||rmbAim;}
function engagePointerLock(){if(!R.domElement.requestPointerLock){console.warn('Pointer Lock is unavailable; using mouse-delta look.');return}try{const result=R.domElement.requestPointerLock();if(result&&result.catch)result.catch(error=>{lock=false;console.warn('Pointer Lock request failed; using mouse-delta look.',error)})}catch(error){lock=false;console.warn('Pointer Lock request failed; using mouse-delta look.',error)}}
function show(id){document.querySelectorAll('.ov').forEach(e=>e.style.display=e.id===id?'flex':'none');$('hud').style.display=(id===''||id==='dlg'||id==='pan')&&st!=='menu'?'block':'none';document.body.classList.toggle('game-active',id===''&&['play','fly','land'].includes(st));if(id==='')placeCrosshair()}
const hh=v=>['bars','wp','scrapHud','obj','eta','pr','al','cross'].forEach(i=>$(i).style.display=v?'none':'');
const toast=t=>{$('ts').textContent=t;tsT=3.5},warn=t=>{$('al').textContent=t;alT=.2};
function updateScrapHud(){$('scrapCount').textContent=P.scrap}
const objT=()=>!G.talk?G.planetIndex===0?X('Habla con Bix','Talk to Bix'):G.planetIndex===1?X('Habla con la superviviente','Talk to the survivor'):G.planetIndex===3?X('Consulta la baliza y visita a Runa','Check the beacon and visit Runa'):X('Consulta la baliza del planeta','Check the planetary beacon'):G.stn===0?X('Activa la torre de combustible','Activate the fuel station tower'):G.stn===1?X('Sobrevive a la recarga y quédate cerca','Survive the refuel and stay nearby'):G.planetIndex===PLANETS.length-1?X('Combustible completo: vuelve a la nave para terminar la ruta','Fuel complete: return to your ship to finish the route'):X('Combustible completo: vuelve a la nave para continuar','Fuel complete: return to your ship to continue');
function panel(m){if(pnl===m){pnl='';show('');return}pnl=m;show('pan');const eta=Math.max(0,TMAX-G.time),f=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const route=PLANETS.map((planet,index)=>{const label=lang==='es'?planet.es:planet.en;return index===G.planetIndex?'<b style="color:#ff9f43">'+label+' · '+X('aquí','here')+'</b>':index<G.planetIndex?'<span style="color:#85d6a0">'+label+' ✓</span>':label}).join(' → ');
$('pc').innerHTML=m==='inv'?'<h2>'+X('INVENTARIO','INVENTORY')+'</h2>'+X('Chatarra: ','Scrap: ')+P.scrap+'<br>'+X('Refrigerante: ','Coolant: ')+(G.coolant?X('instalado','installed'):'—')+'<br>'+X('Pistola láser: ∞','Laser pistol: ∞')+'<br>'+X('Escopeta gravitacional: ','Gravity scattergun: ')+(G.gun?WP[1].mag+'/'+WP[1].res:X('sin encontrar','not found'))+'<br>'+X('Escopeta alienígena: ','Alien scattergun: ')+(G.marsGun?WP[2].mag+'/∞':X('sin comprar','not purchased'))+'<br><br><b>'+X('Objetivo:','Objective:')+'</b> '+objT()+'<br><b>'+X('Diario:','Journal:')+'</b><br>'+(G.log.length?G.log.join('<br>'):X('Nada aún — habla con Bix.','Nothing yet — talk to Bix.')):
'<h2>'+X('SISTEMA SOLAR','SOLAR SYSTEM')+'</h2>'+route+'<br><br>'+X('Llegada de la singularidad: ','Singularity arrival: ')+'<b>'+f(eta)+'</b><br>'+X('Combustible de la nave: ','Ship fuel: ')+Math.floor(G.fuel)+'%'}
// ---------- game flow
function reset(){document.exitPointerLock();$('end').classList.remove('death-reveal');$('fade').style.opacity='0';$('vig').style.opacity='0';lock=false;E.forEach(e=>{W.remove(e.m);disposePlanetEnemyDetails(e.m)});E=[];PR.forEach(p=>S.remove(p.m));PR=[];fo.forEach(o=>FL.remove(o.m));fo=[];Object.assign(P,{hp:100,sh:50,scrap:0,wep:0,vy:0,rl:0,cd:0,aim:0});adsToggle=false;rmbAim=false;yaw=0;pit=0;placeCrosshair();Object.assign(G,{fuel:0,rate:2.2,stn:0,leak:0,leakT:12,wave:0,waveT:6,kills:0,talk:0,gun:0,marsGun:0,time:0,coolant:0,tremT:35,log:[]});setupPlanet(0);P.pos.set(0,hf(0,24),24);WP[0].mag=12;WP[1].mag=4;WP[1].res=0;WP[2].mag=0;WP[2].res=0;P.wep=0;updateScrapHud();
for(let i=0;i<4;i++){const a=rnd(0,6),d=rnd(50,90);spawn(i<2?'s':i===2?'g':'d',Math.cos(a)*d-10,Math.sin(a)*d-10)}W.visible=true;FL.visible=false;venusLanding.visible=false;venusSky.visible=false;ven.visible=true;trs.visible=false;S.fog.density=.008;ship.position.set(0,hf(0,12),12);ship.rotation.set(0,0,0);shipCollider.x=ship.position.x;shipCollider.z=ship.position.z;fd=0;fhp=100;flightPhase='idle';flightPhaseT=0;$('fade').style.opacity='0';if(ship.userData.rearDoor)ship.userData.rearDoor.rotation.x=0;if(shipF.userData.rearDoor)shipF.userData.rearDoor.rotation.x=0;hh(false);vms.forEach((v,i)=>v.visible=!i)}
let intT=0,intI=0;const IL=()=>["THE LAST RAY OF SUNLIGHT",X("Año 2187. Algo vaga hacia el Sistema Solar.","Year 2187. Something is wandering into the Solar System."),X("Se come estaciones. Se come lunas. Se comió la tienda de regalos de Plutón.","It eats stations. It eats moons. It ate Pluto's gift shop."),X("Eres Nova: oficialmente astronauta, casi siempre plomera. Tu nave está por aterrizar en Mercurio.","You are Nova — officially an astronaut, mostly a plumber. Your ship is about to land on Mercury."),X("Encuentra combustible. Encuentra respuestas. Encuentra el último rayo de sol.","Find fuel. Find answers. Find the last ray of sunlight.")];
function intro(){st='intro';show('intro');intI=-1;intT=0}
function readyScr(){st='ready';$('bL').textContent=X('JUGAR','PLAY');show('lock')}
function die(m){
 if(st!=='play'&&st!=='fly')return;
 const inFlight=st==='fly';st='dying';deathTimer=0;deathMessage=m;deathStartPosition.copy(C.position);deathStartRotation.set(C.rotation.x,C.rotation.y,C.rotation.z);deathRoll=Math.random()<.5?-1:1;
 deathEndPosition.copy(C.position);
 if(inFlight){deathEndPosition.x+=.55;deathEndPosition.y-=1.45;deathEndPosition.z+=.35}
 else deathEndPosition.set(P.pos.x+.35,P.pos.y+.38,P.pos.z+.2);
 document.exitPointerLock();hh(false);$('fade').style.opacity='0';$('vig').style.opacity='.55';show('');
}
function deathUpdate(dt){
 deathTimer=Math.min(2.15,deathTimer+dt);const progress=THREE.MathUtils.smoothstep(deathTimer,0,1.75),settle=THREE.MathUtils.smoothstep(deathTimer,1.1,2.15);
 C.position.lerpVectors(deathStartPosition,deathEndPosition,progress);
 C.rotation.set(deathStartRotation.x+.42*progress,deathStartRotation.y,deathStartRotation.z+deathRoll*1.12*progress);
 $('fade').style.opacity=String(settle*.68);$('vig').style.opacity=String(.55+settle*.3);
 if(deathTimer>=2.15){st='dead';W.visible=true;FL.visible=false;trs.visible=false;VM.visible=false;$('eh').textContent=X('SE APAGÓ LA LUZ','THE LIGHT WENT OUT');$('ep').textContent=deathMessage;$('bR').textContent=X('REINTENTAR','TRY AGAIN');$('end').classList.add('death-reveal');show('end')}
}
function win(){st='win';document.exitPointerLock();lock=false;W.visible=false;FL.visible=true;venusLanding.visible=true;venusSky.visible=true;ven.visible=false;trs.visible=false;hh(false);const t=Math.floor(G.time),f=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
try{const b=localStorage.getItem('lrs_best');if(!b||t<parseInt(b.split(':')[0])*60+parseInt(b.split(':')[1]))localStorage.setItem('lrs_best',f)}catch(e){}
$('eh').textContent=X('RUTA COMPLETADA','ROUTE COMPLETE');$('ep').innerHTML=X('Nova recorrió los ocho planetas, restauró las estaciones y siguió la señal hasta Neptuno.','Nova crossed all eight planets, restored the stations, and followed the signal to Neptune.')+'<br>'+f+' · '+G.kills+X(' enemigos derrotados · ',' enemies defeated · ')+P.scrap+X(' chatarra',' scrap');$('bR').textContent=X('VOLVER A EMPEZAR','PLAY AGAIN');show('end')}
$('bN').onclick=()=>{au();reset();intro()};$('bR').onclick=()=>{au();reset();readyScr()};
function toggleQuality(){hq=!hq;R.setPixelRatio(hq?Math.min(devicePixelRatio,2):.6);R.setSize(innerWidth,innerHeight);sun.castShadow=hq;if(terrainMesh){terrainMesh.material=planetaryTerrainMaterial;planetaryTerrainMaterial.flatShading=!hq;planetaryTerrainMaterial.needsUpdate=true}mountainMeshes.forEach(mountain=>{mountain.material=new THREE.MeshStandardMaterial({map:mountainTexture,vertexColors:true,roughness:.92,metalness:.02,flatShading:!hq,side:THREE.DoubleSide});mountain.castShadow=hq;mountain.receiveShadow=hq});applyLang()}
$('bG').onclick=setLang;$('bQ').onclick=toggleQuality;
function openSettings(fromPause=false){pauseSettings=fromPause;$('difficultyRow').style.display=fromPause?'none':'grid';$('closeSettings').style.display=fromPause?'none':'block';$('resumeSettings').style.display=fromPause?'block':'none';$('returnMenuSettings').style.display=fromPause?'block':'none';show('settings');syncSettings()}
function syncSettings(){$('volumeControl').value=Math.round(masterVolume*100);$('volumeValue').value=$('volumeControl').value+'%';$('sensitivityControl').value=Math.round(lookSensitivity*100);$('sensitivityValue').value=$('sensitivityControl').value+'%';$('difficultyControl').value=difficulty}
$('openSettings').onclick=()=>openSettings(false);$('closeSettings').onclick=()=>show('menu');$('resumeSettings').onclick=()=>{$('bL').click()};$('returnMenuSettings').onclick=returnToMenu;
$('volumeControl').addEventListener('input',e=>{masterVolume=Number(e.target.value)/100;$('volumeValue').value=e.target.value+'%';try{localStorage.setItem('lrs_volume',e.target.value)}catch(error){}if(AC)AC.m.gain.setTargetAtTime(.3*masterVolume,AC.currentTime,.03);for(const audio of Object.values(soundBank))if(!audio.paused)audio.volume=Number(audio.dataset.baseVolume||.5)*masterVolume});
$('sensitivityControl').addEventListener('input',e=>{lookSensitivity=Number(e.target.value)/100;$('sensitivityValue').value=e.target.value+'%';try{localStorage.setItem('lrs_sensitivity',e.target.value)}catch(error){}});
$('difficultyControl').addEventListener('change',e=>{difficulty=e.target.value;try{localStorage.setItem('lrs_difficulty',difficulty)}catch(error){}});
$('intro').onclick=()=>{intT=0};
let lT=0;
function returnToMenu(){
 document.exitPointerLock();
 paused=false;pnl='';
 st='menu';reset();show('menu');
 $('hud').style.display='none';
 $('lt').textContent=X('Consejo: la estación solo bombea si te quedas cerca. Bix vende refrigerante.','Tip: the station only pumps while you stay close. Bix sells coolant.');
 applyLang();
}
function pauseGame(){
 if(!['play','fly','land'].includes(st)||paused)return;
 paused=true;pnl='';
 mdown=0;rmbAim=false;P.aim=adsToggle;
 openSettings(true);
 $('lt').textContent=X('JUEGO EN PAUSA','GAME PAUSED');
 $('bL').textContent=X('CONTINUAR','CONTINUE');
 document.exitPointerLock();
}
$('bL').onclick=()=>{
 au();paused=false;pnl='';
 if(st==='ready'){st='land';lT=0;show('');hh(true);$('hud').style.display='block';ship.position.y=90;playSound('travel',.55);tn(300,9,'sawtooth',.12,60)}
 else{show('');if(st==='play')$('hud').style.display='block'}
 engagePointerLock();
};
$('bM').onclick=returnToMenu;

function interact(){if(dlgOpen)return;const d=a=>Math.hypot(P.pos.x-a.x,P.pos.z-a.z);
if(G.planetIndex===3&&d(marsTrader.position)<5)return talkMarsTrader();
const contact=G.planetIndex===0?bix:G.planetIndex===1?venusGuide:planetHolo;
if(d(contact.position)<5)return talk();
if(d(SP)<8&&G.talk){if(G.stn===0){G.stn=1;toast(X('Extracción iniciada — ¡aguanta la línea!','Extraction started — hold the line!'));tn(200,.6,'sawtooth',.2,600);G.log.push(X('Iniciaste la extracción en '+PLANETS[G.planetIndex].es+'.','Started fuel extraction on '+PLANETS[G.planetIndex].en+'.'))}else if(G.leak){G.leak=0;toast(X('¡Fuga reparada!','Leak patched!'));tn(700,.2,'triangle',.2)}return}
if(d(SH)<Math.max(12,shipCollider.r+2)&&G.fuel>=100&&G.stn===2&&G.talk){if(G.planetIndex===PLANETS.length-1)win();else launch()}}
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='Tab')e.preventDefault();if(e.code==='KeyL')setLang();if(st==='intro'){if(e.code==='Escape')intI=99;if(['Escape','Enter','Space'].includes(e.code))intT=0}if(e.code==='Escape'&&!['menu','intro','dead','win'].includes(st)){e.preventDefault();pauseGame()}if(st==='fly'&&e.code==='KeyV'&&!paused){flightView=flightView==='third'?'first':'third';toast(flightView==='first'?X('Cámara: primera persona','Camera: first person'):X('Cámara: tercera persona','Camera: third person'));return}if(st!=='play')return;if(paused)return;
if(e.code==='KeyB')toggleAds();if(e.code==='KeyE')interact();if(e.code==='KeyR')reload();if(e.code==='KeyQ')swap();if(e.code==='Tab')panel('inv');if(e.code==='KeyM')panel('map')});
addEventListener('keyup',e=>keys[e.code]=0);
document.addEventListener('pointerlockchange',()=>{lock=document.pointerLockElement===R.domElement;lastMouseX=innerWidth/2;lastMouseY=innerHeight/2});
document.addEventListener('pointerlockerror',()=>{lock=false;console.warn('Pointer Lock failed; mouse movement will use the unlocked fallback.')});
let lastMouseX=innerWidth/2,lastMouseY=innerHeight/2;
addEventListener('mousemove',e=>{
 placeCrosshair();
 const dx=lock?e.movementX:e.clientX-lastMouseX,dy=lock?e.movementY:e.clientY-lastMouseY;
 lastMouseX=e.clientX;lastMouseY=e.clientY;
 if(!['play','fly'].includes(st)||paused||dlgOpen)return;
 const sensitivity=(P.aim?.00088:.0022)*lookSensitivity;
 yaw-=dx*sensitivity;
 pit=Math.max(-1.45,Math.min(1.45,pit-dy*sensitivity));
});
addEventListener('mousedown',e=>{
 
 mdown|=1<<e.button;
 lastMouseX=e.clientX;lastMouseY=e.clientY;placeCrosshair();
 if(e.button===2){rmbAim=true;P.aim=true;}
 if(e.button===0&&st==='play'&&!paused&&!dlgOpen){fire();if(!lock)engagePointerLock()}
});
addEventListener('mouseup',e=>{mdown&=~(1<<e.button);if(e.button===2){rmbAim=false;P.aim=adsToggle;}lastMouseX=e.clientX;lastMouseY=e.clientY});
addEventListener('contextmenu',e=>e.preventDefault());
// ---------- landing cinematic
function land(dt){lT+=dt;const k=Math.min(1,lT/9),e=1-Math.pow(1-k,3);ship.position.y=90*(1-e);if(ship.userData.rearDoor)ship.userData.rearDoor.rotation.x=ship.userData.rearDoor.userData.openAngle*THREE.MathUtils.smoothstep(lT,8.5,10.5);if(lT<9.5){const p=ship.position.clone();p.y+=1;spark(p,0xff9a3c,1);if(ship.position.y<12)spark(new V3(rnd(-7,7),.3,12+rnd(-7,7)),0xc9885a,2)}
C.fov=75;C.position.set(-16,5,40);C.lookAt(0,Math.max(4,ship.position.y*.9),12);sun.position.set(80,60,40);sun.target.position.set(0,0,12);VM.visible=false;
$('ts').style.fontSize='28px';$('ts').textContent=lT<3.5?X('Entrando en la atmósfera de Mercurio...','Entering Mercury\'s atmosphere...'):lT<8?X('Descenso controlado... retropropulsores al máximo.','Controlled descent... retro-thrusters at full.'):X('Contacto. Bienvenida a Mercurio, Nova.','Touchdown. Welcome to Mercury, Nova.');
if(lT>10.5){st='play';hh(false);$('ts').style.fontSize='';$('ts').textContent='';ship.position.y=0;paused=false}}
// ---------- space flight (dodge ships & meteors to Venus)
const FLEN=3400,FL=new THREE.Group();S.add(FL);FL.visible=false;const shipF=ship.clone(true);shipF.scale.setScalar(.8);FL.add(shipF);const flame=glow('#ffb347',6,.9);flame.position.set(0,2.5,3.8);shipF.add(flame);
ven=new THREE.Mesh(new THREE.SphereGeometry(130,40,28),new THREE.MeshStandardMaterial({map:venusCloudTexture,color:0xd9a0d1,roughness:.9,emissive:0x24112d,emissiveIntensity:.18}));FL.add(ven);
const venusLanding=new THREE.Group();FL.add(venusLanding);venusLanding.visible=false;
const venusSky=new THREE.Mesh(new THREE.SphereGeometry(700,24,16),new THREE.MeshBasicMaterial({color:0x67406e,side:THREE.BackSide,fog:false}));venusLanding.add(venusSky);
const venusSurfaceGeometry=new THREE.PlaneGeometry(1200,1200,80,80);venusSurfaceGeometry.rotateX(-PI/2);
const venusSurfacePositions=venusSurfaceGeometry.attributes.position;
for(let i=0;i<venusSurfacePositions.count;i++){const x=venusSurfacePositions.getX(i),z=venusSurfacePositions.getZ(i);venusSurfacePositions.setY(i,Math.sin(x*.018+Math.sin(z*.012))*1.6+Math.cos(z*.025-x*.009)*.9)}
venusSurfaceGeometry.computeVertexNormals();
const venusSurface=new THREE.Mesh(venusSurfaceGeometry,new THREE.MeshStandardMaterial({map:venusGroundTexture,roughness:.96,metalness:0}));venusSurface.receiveShadow=true;venusLanding.add(venusSurface);
const landingRocks=[];
for(let i=0;i<9;i++){const height=rnd(15,38),rock=new THREE.Mesh(new THREE.ConeGeometry(rnd(12,26),height,6),new THREE.MeshStandardMaterial({color:i%2?0x573454:0x874765,roughness:1,flatShading:true}));rock.position.set((i-4)*55,height/2-1,-175-rnd(0,35));venusLanding.add(rock);landingRocks.push(rock)}
const landingPad=new THREE.Mesh(new THREE.CylinderGeometry(15,17,.4,32),new THREE.MeshStandardMaterial({color:0x382843,roughness:.8,metalness:.2}));landingPad.position.set(0,.15,-8);venusLanding.add(landingPad);
const landingRing=new THREE.Mesh(new THREE.TorusGeometry(12,.22,8,48),new THREE.MeshBasicMaterial({color:0x54e0d0,emissive:0x1b9589}));landingRing.rotation.x=PI/2;landingRing.position.set(0,.4,-8);venusLanding.add(landingRing);
let fd=0,fhp=100,fx=0,fy=0,fvx=0,fvy=0,fo=[],fsp=0,fcd=0,fT=0,flightView='third',flightPhase='idle',flightPhaseT=0;
const jetLivery=canvasMap((ctx,size)=>{
 ctx.fillStyle='#aebbc4';ctx.fillRect(0,0,size,size);
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  const x=col*64,y=row*64;
  ctx.fillStyle=(row+col)%2?'#b9c5cc':'#9eabb4';ctx.fillRect(x+2,y+2,60,60);
  ctx.strokeStyle='#e2e8e9';ctx.lineWidth=2;ctx.strokeRect(x+5,y+5,54,54);
  ctx.fillStyle='#405465';ctx.fillRect(x+9,y+10,46,3);
 }
 ctx.fillStyle='#e48a38';ctx.fillRect(0,214,size,20);
 ctx.fillStyle='#37c4c6';ctx.fillRect(0,235,size,8);
 ctx.fillStyle='#293d50';ctx.fillRect(0,243,size,8);
 for(let i=0;i<32;i++){
  ctx.fillStyle=i%2?'#f5d166':'#334a5a';ctx.beginPath();ctx.arc((i%8)*64+10,Math.floor(i/8)*128+18,3,0,PI*2);ctx.fill();
 }
});
jetLivery.wrapS=jetLivery.wrapT=THREE.RepeatWrapping;
new THREE.GLTFLoader().load('models/Futuristic_combat_jet.glb',g=>{
 const makeJet=(inFlight)=>{
  const root=g.scene.clone(true),orientation=new THREE.Group(),visual=new THREE.Group();let hull=null;root.traverse(o=>{if(o.isMesh&&(!hull||o.geometry.attributes.position.count>hull.geometry.attributes.position.count))hull=o});
  root.updateMatrixWorld(true);
  const hullLocalBounds=new THREE.Box3().setFromObject(hull),partsBounds=new THREE.Box3().makeEmpty();
  for(const part of root.children)if(part!==hull)partsBounds.union(new THREE.Box3().setFromObject(part));
  if(!partsBounds.isEmpty()){const correction=hullLocalBounds.getCenter(new V3()).y-partsBounds.getCenter(new V3()).y;for(const part of root.children)if(part!==hull)part.position.y+=correction}
  orientation.add(root);orientation.rotation.y=inFlight?PI:0;visual.add(orientation);
  visual.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(visual),size=bounds.getSize(new V3()),center=bounds.getCenter(new V3()),hullBounds=new THREE.Box3().setFromObject(hull),hullSize=hullBounds.getSize(new V3());
  const scale=15/Math.max(size.x,size.y,size.z);
  shipCollider.r=Math.max(hullSize.x,hullSize.z)*scale*.5;
  visual.scale.setScalar(scale);visual.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
  visual.traverse(o=>{
   if(!o.isMesh)return;
   const applyMaterial=original=>{
    if(original.name==='Glass')return new THREE.MeshPhysicalMaterial({color:0x61d8e6,transparent:true,opacity:.76,metalness:.45,roughness:.16,clearcoat:1,side:THREE.DoubleSide});
    const material=original.clone();material.map=jetLivery;material.color.setHex(original.name==='Material.004'?0x53616b:0xf3f4e9);
    material.metalness=original.name==='Material.004'?.62:.35;material.roughness=original.name==='Material.004'?.42:.58;material.needsUpdate=true;return material;
   };
   o.material=Array.isArray(o.material)?o.material.map(applyMaterial):applyMaterial(o.material);
   o.castShadow=hq;o.receiveShadow=hq;o.frustumCulled=true;
  });
  const doorWidth=Math.min(hullSize.x*.4,2.4),doorHeight=Math.min(hullSize.y*.42,1.7);
  const rearDoor=new THREE.Group(),doorY=hullBounds.min.y+hullSize.y*.48;rearDoor.position.set(0,doorY,inFlight?hullBounds.max.z-.08:hullBounds.min.z+.08);rearDoor.userData.openAngle=inFlight?-PI/2:PI/2;
  const doorMaterial=new THREE.MeshStandardMaterial({color:0x53616b,metalness:.62,roughness:.48});
  const panel=new THREE.Mesh(new THREE.BoxGeometry(doorWidth,doorHeight,.16),doorMaterial);
  panel.position.y=-doorHeight*.5;panel.castShadow=true;panel.receiveShadow=true;rearDoor.add(panel);
  for(const x of[-1,1]){const brace=new THREE.Mesh(new THREE.BoxGeometry(.12,doorHeight*.82,.2),new THREE.MeshStandardMaterial({color:0x54d6ca,metalness:.45,roughness:.4,emissive:0x124b48}));brace.position.set(x*doorWidth*.42,-doorHeight*.45,.04);rearDoor.add(brace)}
  visual.add(rearDoor);visual.userData.rearDoor=rearDoor;
  return visual;
 };
 ship.clear();const landedJet=makeJet(false);ship.add(landedJet);ship.userData.rearDoor=landedJet.userData.rearDoor;
 shipF.clear();const flightJet=makeJet(true);shipF.add(flightJet,flame);shipF.userData.rearDoor=flightJet.userData.rearDoor;
},undefined,e=>console.warn('Futuristic combat jet failed to load; using the fallback ship:',e));
const trs=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xcfe8ff,fog:false,transparent:true,opacity:.6}));const tp=new Float32Array(500*6);trs.geometry.setAttribute('position',new THREE.BufferAttribute(tp,3));trs.frustumCulled=false;trs.visible=false;S.add(trs);
function mkEn(){const g=new THREE.Group();A(g,sph(1.3,0xe63946),0,0,0).scale.set(1.2,.6,1.5);A(g,sph(.6,0x1d1030),0,.35,.8);for(const s of[-1,1]){const w=A(g,cm(new THREE.BoxGeometry(3,.18,1.6),0x3a2e5c,.01,1),s*2.3,0,0);w.rotation.z=s*-.2;A(g,em(new THREE.SphereGeometry(.3,8,6),0xff7a00,1),s*3.6,0,.4)}A(g,em(new THREE.SphereGeometry(.4,8,6),0xff3b3b,1),0,0,1.7);return g}
function makeSpaceRock(radius){return cm(new THREE.IcosahedronGeometry(radius,1),new THREE.Color().setHSL(rnd(.02,.09),.35,rnd(.3,.5)),.1)}
function launch(){G.destinationIndex=Math.min(G.planetIndex+1,PLANETS.length-1);const target=PLANETS[G.destinationIndex];ven.material.map=planetSurfaceTextures[target.id];ven.material.color.setHex(target.ground);ven.material.needsUpdate=true;st='fly';flightView='third';flightPhase='takeoff';flightPhaseT=0;pnl='';show('');W.visible=true;FL.visible=false;VM.visible=false;venusLanding.visible=false;venusSky.visible=false;ven.visible=true;trs.visible=false;fd=0;fhp=100;fx=fy=fvx=fvy=0;fsp=1;fT=0;ship.position.y=hf(ship.position.x,ship.position.z);ship.rotation.y=PI;yaw=0;pit=0;S.background.setHex(0x02030a);S.fog.density=.008;C.position.copy(ship.localToWorld(new V3(0,3.2,1.2)));C.rotation.set(0,0,0);$('hud').style.display='block';$('fade').style.opacity='0';$('pr').style.display='none';$('cross').style.display='block';playSound('travel',.55);if(ship.userData.rearDoor)ship.userData.rearDoor.rotation.x=ship.userData.rearDoor.userData.openAngle;
for(let i=0;i<500;i++){const x=rnd(-90,90),y=rnd(-60,60),z=-rnd(5,400);tp.set([x,y,z,x,y,z-rnd(6,16)],i*6)}sun.position.set(60,90,60);sun.target.position.set(0,0,-20);tn(80,3,'sawtooth',.3,700);toast(X('¡Despegue! La rampa se cierra y la nave asciende.','Liftoff! The ramp closes as the ship climbs.'))}
function beginDestinationLanding(){const target=PLANETS[G.destinationIndex];flightPhase='landing';flightPhaseT=0;fx=fy=fvx=fvy=0;trs.visible=false;for(const obstacle of fo)FL.remove(obstacle.m);fo=[];ven.material.map=planetSurfaceTextures[target.id];ven.material.color.setHex(target.ground);ven.material.needsUpdate=true;venusSurface.material.map=planetSurfaceTextures[target.id];venusSurface.material.color.setHex(target.ground);venusSurface.material.needsUpdate=true;venusSky.material.color.setHex(target.sky);landingRocks.forEach((rock,i)=>rock.material.color.setHex(i%2?target.ground:target.flora));ven.visible=true;ven.position.set(0,0,-520);playSound('travel',.55);toast(X('Planeta a la vista. Iniciando descenso.','Planet ahead. Beginning descent.'))}
function arriveAtPlanet(){
 const index=G.destinationIndex,planet=PLANETS[index];
 G.log.push(X('Aterrizaste en '+planet.es+'. La estación local es la única forma de cargar combustible para continuar.','Landed on '+planet.en+'. The local station is the only way to refuel and continue.'));
 E.forEach(enemy=>{W.remove(enemy.m);disposePlanetEnemyDetails(enemy.m)});E=[];PR.forEach(projectile=>S.remove(projectile.m));PR=[];
 setupPlanet(index);G.fuel=0;G.stn=0;G.leak=0;G.leakT=12;G.wave=0;G.waveT=6;G.talk=0;
 P.pos.set(0,hf(0,24),24);ship.position.set(0,hf(0,12),12);ship.rotation.set(0,0,0);shipCollider.x=ship.position.x;shipCollider.z=ship.position.z;
 for(let i=0;i<4;i++){const a=rnd(0,PI*2),distance=rnd(44,76);spawn(i<2?'s':i===2?'g':'d',Math.cos(a)*distance-10,Math.sin(a)*distance-10)}
 W.visible=true;FL.visible=false;venusLanding.visible=false;venusSky.visible=false;trs.visible=false;flightPhase='idle';st='play';paused=false;
 if(ship.userData.rearDoor)ship.userData.rearDoor.rotation.x=ship.userData.rearDoor.userData.openAngle;
 $('fade').style.opacity='0';$('ts').textContent=X('Aterrizaje en ','Touchdown on ')+(lang==='es'?planet.es:planet.en)+'. '+X('Fauna detectada: ','Local life: ')+X(PLANET_FAUNA[index][0],PLANET_FAUNA[index][1])+'.';tsT=7;
 hh(false);VM.visible=true;vms.forEach((weapon,i)=>weapon.visible=i===P.wep);
}
function landOnDestination(dt){
 flightPhaseT+=dt;const t=flightPhaseT,approachEnd=2.7,fadeIn=THREE.MathUtils.smoothstep(t,approachEnd-.35,approachEnd),fadeOut=1-THREE.MathUtils.smoothstep(t,approachEnd+.15,approachEnd+.65);$('fade').style.opacity=String(Math.min(fadeIn,fadeOut));
 const target=PLANETS[G.destinationIndex],targetName=lang==='es'?target.es:target.en;
 if(t<approachEnd){
  const k=THREE.MathUtils.smoothstep(t/approachEnd,0,1);ven.visible=true;venusLanding.visible=false;venusSky.visible=false;ven.position.set(0,0,-520+300*k);shipF.position.set(0,0,-8);
  if(flightView==='first'){shipF.updateMatrixWorld(true);C.position.copy(shipF.localToWorld(new V3(0,3.8,-1.2)));C.rotation.set(pit,yaw,0)}
  else{C.position.set(0,5,15);C.lookAt(0,0,-260)}
  $('obj').textContent=X('Aproximación a ','Approaching ')+targetName+X(': descenso atmosférico',': atmospheric descent');
 }else{
  const k=THREE.MathUtils.smoothstep((t-approachEnd)/4.3,0,1);
  if(!venusLanding.visible){venusLanding.visible=true;venusSky.visible=true;ven.visible=false;shipF.position.set(0,8,-8);sun.position.set(40,70,25);sun.target.position.set(0,0,-30)}
  shipF.position.set(0,8*(1-k),-8);shipF.rotation.set(0,0,0);
  venusSky.position.copy(C.position);
  if(shipF.userData.rearDoor)shipF.userData.rearDoor.rotation.x=shipF.userData.rearDoor.userData.openAngle*THREE.MathUtils.smoothstep((k-.55)/.3,0,1);
  if(flightView==='first'){shipF.updateMatrixWorld(true);C.position.copy(shipF.localToWorld(new V3(0,3.8,-1.2)));C.rotation.set(pit,yaw,0)}
  else{C.position.set(0,shipF.position.y+7,14);C.lookAt(0,1,-20)}
  $('obj').textContent=k<.9?X('Aterrizando en ','Landing on ')+targetName+'…':X('La rampa trasera se está abriendo','Opening the rear ramp');
  if(t>=7.5){$('fade').style.opacity='1';arriveAtPlanet();return}
 }
 if(t>7)$('fade').style.opacity=String(THREE.MathUtils.smoothstep(t,7,7.5));
 $('planet').textContent=X('LLEGADA A ','ARRIVING AT ')+targetName.toUpperCase();$('wp').innerHTML=X('LLEGADA<br>','ARRIVAL<br>')+targetName.toUpperCase();$('eta').textContent='';
}
function fly(dt){fT+=dt;G.time+=dt;if(G.time>=TMAX)return die(X('La singularidad alcanzó tu nave.','The singularity caught your ship.'));if(flightPhase==='takeoffFade'){flightPhaseT+=dt;$('fade').style.opacity=String(1-THREE.MathUtils.smoothstep(flightPhaseT,0,.55));if(flightPhaseT>=.55){flightPhase='cruise';flightPhaseT=0;$('fade').style.opacity='0'}return}if(flightPhase==='takeoff'){flightPhaseT+=dt;const k=THREE.MathUtils.smoothstep(flightPhaseT/2.6,0,1);ship.position.y=36*k;C.position.copy(ship.localToWorld(new V3(0,3.2,1.2)));C.rotation.set(pit,yaw,0);if(ship.userData.rearDoor)ship.userData.rearDoor.rotation.x=ship.userData.rearDoor.userData.openAngle*(1-k);spark(new V3(0,ship.position.y+1,21),0xffa040,2);$('obj').textContent=X('Despegando de ','Lifting off from ')+(lang==='es'?PLANETS[G.planetIndex].es:PLANETS[G.planetIndex].en)+'…';if(flightPhaseT>2.6)$('fade').style.opacity=String(THREE.MathUtils.smoothstep(flightPhaseT,2.6,3.1));if(flightPhaseT>=3.1){W.visible=false;FL.visible=true;trs.visible=true;shipF.position.set(0,0,-8);if(shipF.userData.rearDoor)shipF.userData.rearDoor.rotation.x=0;flightPhase='takeoffFade';flightPhaseT=0;fd=0;S.fog.density=.0003;C.position.copy(shipF.localToWorld(new V3(0,3.8,-1.2)));C.rotation.set(pit,yaw,0);C.fov=70;C.updateProjectionMatrix()}return}if(flightPhase==='landing'){landOnDestination(dt);return}const sp=110+fd/FLEN*40;fd+=sp*dt;
const ax=((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0),ay=((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0);
fvx+=(ax*36-fvx)*Math.min(1,dt*4);fvy+=(ay*26-fvy)*Math.min(1,dt*4);fx=Math.max(-28,Math.min(28,fx+fvx*dt));fy=Math.max(-16,Math.min(16,fy+fvy*dt));
shipF.position.set(fx,fy,-8);flame.scale.setScalar(4.5+Math.random()*2.5);spark(new V3(fx,fy+2,-3),0xffa040,2);shipF.rotation.z=-fvx*.025;shipF.rotation.x=fvy*.012;
if(flightView==='first'){
 shipF.updateMatrixWorld(true);C.position.copy(shipF.localToWorld(new V3(0,3.8,-1.2)));C.rotation.set(pit,yaw,shipF.rotation.z*.15);
}else{C.position.set(fx*.6,fy*.6+5,15);C.lookAt(fx*.75,fy*.75+1.5,-30)}
C.rotation.z+=(Math.random()-.5)*P.shake*.05;P.shake=Math.max(0,P.shake-dt*2);
fsp-=dt;if(fsp<=0&&FLEN-fd>350){fsp=Math.max(.3,.75-fd/FLEN*.45);const en=Math.random()<.32,r=en?2:rnd(2,6),m=en?mkEn():makeSpaceRock(r);const x=Math.random()<.45?fx+rnd(-6,6):rnd(-34,34);m.position.set(x,Math.random()<.45?fy+rnd(-4,4):rnd(-20,20),-430);FL.add(m);fo.push({m,r,en,bx:x,ph:rnd(0,6),rt:new V3(rnd(-1,1),rnd(-1,1),rnd(-1,1))})}
fcd-=dt;if((mdown&1||keys.Space)&&fcd<=0){const fireY=fy+2.6;fcd=.28;playSound('laser',.32);tn(700,.15,'square',.12,200);beam(new V3(fx-1.7,fireY,-9),new V3(fx-1.7,fireY,-330),0x2ee6c8,4);beam(new V3(fx+1.7,fireY,-9),new V3(fx+1.7,fireY,-330),0x2ee6c8,4);burst(new V3(fx,fireY,-10),0x2ee6c8,.8);
let bo=null;for(const o of fo)if(o.m.position.z<-8&&Math.abs(o.m.position.x-fx)<o.r+1.3&&Math.abs(o.m.position.y-fireY)<o.r+1.3&&(!bo||o.m.position.z>bo.m.position.z))bo=o;if(bo){spark(bo.m.position,bo.en?0xff7a00:0xcfa070,16);burst(bo.m.position,bo.en?0xff7a00:0xffd08a,3);P.scrap+=bo.en?3:1;updateScrapHud();FL.remove(bo.m);fo.splice(fo.indexOf(bo),1);tn(150,.3,'sawtooth',.2,40)}}
for(let i=fo.length-1;i>=0;i--){const o=fo[i],m=o.m;m.position.z+=(sp+(o.en?45:0))*dt;if(o.en)m.position.x=Math.max(-30,Math.min(30,o.bx+Math.sin(fT*1.6+o.ph)*12));else{m.rotation.x+=o.rt.x*dt;m.rotation.y+=o.rt.y*dt}
const dz=m.position.z+8;if(Math.abs(dz)<o.r+2&&Math.hypot(m.position.x-fx,m.position.y-fy)<o.r+2.2){fhp-=o.en?22:14;P.shake=1;$('vig').style.opacity=.9;spark(m.position,0xffaa33,16);tn(90,.35,'sawtooth',.3,30);FL.remove(m);fo.splice(i,1);if(fhp<=0)return die(X('Tu nave quedó hecha pedazos entre las rocas.','Your ship was torn apart out there.'));continue}
if(m.position.z>16){FL.remove(m);fo.splice(i,1)}}
for(let i=0;i<500;i++){let z=tp[i*6+2]+dt*(sp*1.6);const l=tp[i*6+5]-tp[i*6+2];if(z>4)z-=400;tp[i*6+2]=z;tp[i*6+5]=z+l}trs.geometry.attributes.position.needsUpdate=true;trs.position.copy(C.position);
const rem=FLEN-fd;ven.position.set(70,-15,-(rem*.9+150));ven.rotation.y+=dt*.05;
G.fuel=100-fd/FLEN*80;$('hp').style.width=fhp+'%';$('sh').style.width='0%';$('fu').style.width=G.fuel+'%';$('lh').textContent=X('CASCO','HULL');$('fut').textContent=X('COMBUSTIBLE ','FUEL ')+Math.floor(G.fuel)+'%';
const target=PLANETS[G.destinationIndex],targetName=lang==='es'?target.es:target.en;$('wp').innerHTML=X('LÁSER<br>clic / Espacio','LASER<br>click / Space');$('obj').innerHTML=X('Rumbo a ','Course to ')+targetName+': '+Math.floor(fd/FLEN*100)+'%';$('planet').textContent=X('RUMBO A ','BOUND FOR ')+targetName.toUpperCase()+' · '+(flightView==='first'?X('1.ª PERSONA','1ST PERSON'):X('3.ª PERSONA','3RD PERSON'));const eta=Math.max(0,TMAX-G.time);$('eta').innerHTML=X('SINGULARIDAD','SINGULARITY')+'<br><b style="font-size:24px">'+Math.floor(eta/60)+':'+String(Math.floor(eta%60)).padStart(2,'0')+'</b>';
$('vig').style.opacity=Math.max(0,parseFloat($('vig').style.opacity||0)-dt*1.5);if(fhp<30)warn(X('CASCO CRÍTICO','HULL CRITICAL'));alT-=dt;if(alT<=0)$('al').textContent='';tsT-=dt;if(tsT<=0)$('ts').textContent='';
if(fd>=FLEN&&flightPhase==='cruise')beginDestinationLanding()}
// ---------- main update
function hurt(n){n*=difficulty==='easy'?.65:difficulty==='hard'?1.5:1;playSound(Math.random()<.5?'hurt1':'hurt2',.55);if(P.sh>0){const a=Math.min(P.sh,n);P.sh-=a;n-=a}P.shT=5;P.hp-=n;P.shake=.5;$('vig').style.opacity=.9;tn(120,.25,'sawtooth',.25,50);if(P.hp<=0)die(X('Greg llegará... pero antes te alcanzaron los alienígenas.','Greg is coming... but the aliens got you first.'))}
function upd(dt){
G.time+=dt;if(G.time>=TMAX)return die(X('La singularidad alcanzó la expedición en ','The singularity caught the expedition at ')+(lang==='es'?PLANETS[G.planetIndex].es:PLANETS[G.planetIndex].en)+'.');
G.tremT-=dt;if(G.tremT<=0){G.tremT=35;P.shake=.9;toast(X('¡Temblor gravitacional!','Gravitational tremor!'));tn(40,1,'sawtooth',.3,25)}
pit=Math.max(-1.45,Math.min(1.45,pit+((keys.ArrowUp?1:0)-(keys.ArrowDown?1:0))*1.5*dt));
const f=(keys.KeyW?1:0)-(keys.KeyS?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0),run=keys.ShiftLeft?1:0,sp=run?11:7;yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*2*dt;
let dx=-Math.sin(yaw)*f+Math.cos(yaw)*s,dz=-Math.cos(yaw)*f-Math.sin(yaw)*s;const L=Math.hypot(dx,dz);if(L>1){dx/=L;dz/=L}
P.pos.x=Math.max(-230,Math.min(230,P.pos.x+dx*sp*dt));P.pos.z=Math.max(-230,Math.min(230,P.pos.z+dz*sp*dt));
for(const o of solids){const ex=P.pos.x-o.x,ez=P.pos.z-o.z,d=Math.hypot(ex,ez),m=o.r+.7;if(d<m&&d>0){P.pos.x=o.x+ex/d*m;P.pos.z=o.z+ez/d*m}}
const gy=hf(P.pos.x,P.pos.z);if(keys.Space&&P.gr){P.vy=8;P.gr=0}P.vy-=22*dt;P.pos.y+=P.vy*dt;if(P.pos.y<=gy){P.pos.y=gy;P.vy=0;P.gr=1}else P.gr=0;
updateMeteors(dt);
const mv=(f||s)&&P.gr;if(mv){P.bob+=dt*(run?13:9);stepT-=dt;if(stepT<=0){stepT=run?.28:.4;tn(rnd(60,90),.07,'triangle',.07)}}
P.shT-=dt;if(P.shT<=0&&P.sh<50)P.sh=Math.min(50,P.sh+15*dt);P.shake=Math.max(0,P.shake-dt*1.5);P.cd-=dt;P.rec=Math.max(0,P.rec-dt*8);fl.intensity=Math.max(0,fl.intensity-dt*30);mf.material.opacity=Math.min(1,fl.intensity/3);mf.position.set(0,.06,P.wep?-.8:-.45);P.hit-=dt;
$('vig').style.opacity=Math.max(0,parseFloat($('vig').style.opacity||0)-dt*1.5);
const w=WP[P.wep];if(P.rl>0){P.rl-=dt;if(P.rl<=0){const n=Math.min(w.cap-w.mag,w.res);w.mag+=n;w.res-=n}}if(mdown&1)fire();
C.fov+=((P.aim?55:75)-C.fov)*Math.min(1,dt*12);C.updateProjectionMatrix();
const bb=mv?Math.sin(P.bob)*.06:0;C.position.set(P.pos.x,P.pos.y+1.7+bb,P.pos.z);C.rotation.set(pit+(Math.random()-.5)*P.shake*.04,yaw+(Math.random()-.5)*P.shake*.04,mv?Math.cos(P.bob*.5)*.006:0);
VM.visible=true;if(GUN&&!GUN_A){GUN_A=1;toast(GUN===1?X('Modelo de tu arma cargado','Your weapon model loaded'):X('No se pudo cargar el modelo del arma (uso uno de respaldo)','Weapon model failed to load (using fallback)'))}vms.forEach((v,i)=>v.visible=i===P.wep);VM.position.set(P.aim?.05:.28+(mv?Math.cos(P.bob*.5)*.015:0),(P.aim?-.2:-.26)+bb*.6+(P.rl>0?-.2:0),-.55+P.rec*.08);VM.rotation.x=P.rec*.12+(P.rl>0?-.7*Math.sin(Math.min(1,(w.rl-P.rl)/w.rl)*PI):0);
const dS=Math.hypot(P.pos.x-SP.x,P.pos.z-SP.z);
if(G.stn===1){if(G.leak){warn(X('FUGA DE REFRIGERANTE — pulsa E en la torre','COOLANT LEAK — press E at the tower'));if(Math.random()<.04)tn(880,.15,'square',.08)}else{G.fuel=Math.min(100,G.fuel+(dS<32?G.rate:-1.2)*dt);G.fuel=Math.max(0,G.fuel);G.leakT-=dt;if(G.leakT<=0){G.leak=1;G.leakT=rnd(12,18);toast(X('Las tuberías están perdiendo refrigerante','The pipes are leaking'))}}
if(dS>32)warn(X('VUELVE A LA TORRE — ¡se pierde presión!','RETURN TO THE TOWER — the pump is losing pressure!'));
G.waveT-=dt;if(G.waveT<=0){G.wave++;G.waveT=11;const bossWave=G.wave%3===0,regularCount=Math.min(1+G.wave,Math.max(0,11-E.length-(bossWave?1:0)));for(let i=0;i<regularCount;i++){const a=rnd(0,6.28),r=rnd(40,52);spawn(i%3===2?'d':i%3===1?'g':'s',SP.x+Math.cos(a)*r,SP.z+Math.sin(a)*r);E[E.length-1].st='alert'}if(bossWave&&E.length<11){const a=rnd(0,6.28),r=rnd(44,52);spawn('b',SP.x+Math.cos(a)*r,SP.z+Math.sin(a)*r);E[E.length-1].st='alert';toast(X('¡Un coloso alienígena se acerca!','An alien colossus is closing in!'))}else toast(X('Oleada alienígena entrante','Alien wave incoming'));tn(300,.5,'square',.15,100)}
if(G.fuel>=100){G.stn=2;G.fuel=100;toast(X('¡Tanque lleno! ¡A la nave!','Tank full! Back to the ship!'));G.log.push(X('Tanque lleno. Hora de irse.','Tank filled. Time to leave.'));tn(600,.6,'triangle',.25,1200)}}
liq.scale.y=Math.max(.02,G.fuel/100);liq.material.emissiveIntensity=.4+G.fuel/100*.8;ring.rotation.z+=dt*(G.stn===1&&!G.leak?4:.5);ring2.rotation.z-=dt*(G.stn===1&&!G.leak?3:.3);beacon.material.emissiveIntensity=G.stn===1?(Math.sin(G.time*9)>0?1.8:.1):.4;
let alert=0;for(const e of E){
 const m=e.m,dd=new V3(P.pos.x-m.position.x,0,P.pos.z-m.position.z),dist=dd.length();dd.normalize();e.ph+=dt*6;
 if(e.st==='patrol'){e.pt-=dt;if(e.pt<0){e.pt=rnd(2,5);e.dir=rnd(0,6.28)}m.position.x+=Math.cos(e.dir)*1.5/e.sizeScale*dt;m.position.z+=Math.sin(e.dir)*1.5/e.sizeScale*dt;if(dist<26||e.hurt)e.st='alert'}
 else{
  alert=1;
  if(e.t==='s'){let tx=dd.x,tz=dd.z;if(dist>6){const c=Math.cos(e.fl*.9),n=Math.sin(e.fl*.9);tx=dd.x*c-dd.z*n;tz=dd.x*n+dd.z*c}const v=dist<2.2?0:5.2/e.sizeScale;m.position.x+=tx*v*dt;m.position.z+=tz*v*dt;e.cd-=dt;if(dist<2.5*e.sizeScale&&e.cd<=0){hurt(11*e.sizeScale);e.cd=1}}
  else if(e.t==='b'){if(dist>3.6*e.sizeScale){m.position.x+=dd.x*3.1/e.sizeScale*dt;m.position.z+=dd.z*3.1/e.sizeScale*dt}e.cd-=dt;if(dist<4.3*e.sizeScale&&e.cd<=0){hurt(22*e.sizeScale);e.cd=1.35}}
  else{
   const gunner=e.t==='g',want=gunner?(dist>16?1:dist<9?-1:0):(dist>17?1:dist<11?-1:0),strafe=gunner?.48:.7,speed=(gunner?4:5)/e.sizeScale;
   m.position.x+=(dd.x*want-dd.z*e.fl*strafe)*speed*dt;m.position.z+=(dd.z*want+dd.x*e.fl*strafe)*speed*dt;e.cd-=dt;
   if(e.cd<=0&&dist<(gunner?48:55)&&(!gunner||dist>8)){
    e.cd=rnd(1.4,2.2);m.rotation.y=Math.atan2(dd.x,dd.z);m.updateMatrixWorld(true);
    const slot=gunner?m.userData.weaponSlot:null,origin=slot?slot.localToWorld(new V3(0,0,.55)):m.localToWorld(new V3(0,.05,.8));
    const v=new V3(P.pos.x-origin.x,P.pos.y+1.2-origin.y,P.pos.z-origin.z).normalize().multiplyScalar(20),b=makeHostileLaser(origin,v.clone().normalize());
    S.add(b);PR.push({m:b,v,l:4,hitRadius:1.6,damage:8*e.sizeScale});playSound('alienLaser',gunner?.3:.38);tn(700,.12,'square',.07,300);
   }
  }
 }
 m.position.addScaledVector(e.v,dt);e.v.multiplyScalar(Math.max(0,1-dt*4));const g=hf(m.position.x,m.position.z);m.rotation.y=Math.atan2(dd.x,dd.z);
 if(m.userData.stinger)m.userData.stinger.rotation.x=Math.sin(e.ph*.65)*.14;
 if(m.userData.tendrils)m.userData.tendrils.forEach((tendril,index)=>{tendril.rotation.z=Math.sin(e.ph*.7+index)*.14;tendril.rotation.x=Math.cos(e.ph*.55+index)*.1});
 if(m.userData.orbits)m.userData.orbits.forEach((orbit,index)=>orbit.rotation.y+=dt*(index%2?-.75:.55));
 if(e.t==='d'){m.position.y=g+5.5+Math.sin(e.ph*.5);if(m.userData.ring)m.userData.ring.rotation.z+=dt*20}
 else{
  m.position.y=g+Math.abs(Math.sin(e.ph))*(e.t==='b'?.08:.12);
  if(e.t==='g'){
   m.userData.arms[0].rotation.set(-.72,0,.75);m.userData.arms[1].rotation.set(-.72,0,-.75);
   m.userData.weaponSlot.lookAt(P.pos.x,P.pos.y+1.2,P.pos.z);
  }else m.userData.arms.forEach((a,i)=>a.rotation.x=Math.sin(e.ph+i*3)*(e.t==='b'?.35:.9));
  m.userData.legs.forEach((a,i)=>a.rotation.x=Math.sin(e.ph+i*3.14)*(e.t==='b'?.25:.7));
 }
}
for(let i=E.length-1;i>=0;i--)if(E[i].hp<=0){const e=E[i],sc=e.t==='b'?15:e.t==='s'?3:5;P.scrap+=sc;updateScrapHud();if(G.gun&&Math.random()<.4)WP[1].res+=2;toast('+'+sc+X(' chatarra',' scrap'));G.kills++;spark(e.m.position.clone().add(new V3(0,1,0)),e.t==='s'?0x7ddc5e:e.t==='b'?0xffb347:0xc77dff,14);tn(200,.3,'sawtooth',.2,40);W.remove(e.m);disposePlanetEnemyDetails(e.m);E.splice(i,1)}
for(let i=PR.length-1;i>=0;i--){const p=PR[i];p.m.position.addScaledVector(p.v,dt);p.l-=dt;if(p.m.position.distanceTo(new V3(P.pos.x,P.pos.y+1.2,P.pos.z))<(p.hitRadius||1.2)){hurt(p.damage||8);p.l=0}if(p.l<=0){S.remove(p.m);PR.splice(i,1)}}
musT-=dt;if(musT<=0&&alert){musT=.25;tn([55,55,65,49][(G.time*4|0)%4],.2,'sawtooth',.1)}
bix.position.y=hf(9,2)+Math.abs(Math.sin(G.time*3))*.15;bix.rotation.y=Math.atan2(P.pos.x-9,P.pos.z-2);venusGuide.position.y=hf(9,2)+Math.abs(Math.sin(G.time*2.4))*.1;marsTrader.position.y=hf(10,14)+Math.abs(Math.sin(G.time*2.1))*.1;marsTrader.rotation.y=Math.atan2(P.pos.x-marsTrader.position.x,P.pos.z-marsTrader.position.z);planetHolo.rotation.y+=dt*.35;
$('hp').style.width=P.hp+'%';$('sh').style.width=P.sh*2+'%';$('fu').style.width=G.fuel+'%';$('lh').textContent=X('SALUD','HEALTH');$('fut').textContent=X('COMBUSTIBLE ','FUEL ')+Math.floor(G.fuel)+'%'+(G.stn===1&&!G.leak?' · '+Math.ceil((100-G.fuel)/G.rate)+'s':'');
$('wp').innerHTML=w.n+'<br>'+ (P.rl>0?X('RECARGANDO…','RELOADING…'):w.mag+' / '+(P.wep?(w.res===Infinity?'∞':w.res):X('ILIMITADO','UNLIMITED')));$('obj').innerHTML=objT();$('planet').textContent=X(PLANETS[G.planetIndex].es.toUpperCase(),PLANETS[G.planetIndex].en.toUpperCase());const eta=Math.max(0,TMAX-G.time);$('eta').innerHTML=X('SINGULARIDAD','SINGULARITY')+'<br><b style="font-size:24px">'+Math.floor(eta/60)+':'+String(Math.floor(eta%60)).padStart(2,'0')+'</b>';
let pr='';const contact=G.planetIndex===0?bix:G.planetIndex===1?venusGuide:planetHolo,dn=Math.hypot(P.pos.x-contact.position.x,P.pos.z-contact.position.z),traderDistance=Math.hypot(P.pos.x-marsTrader.position.x,P.pos.z-marsTrader.position.z),ds=Math.hypot(P.pos.x-SH.x,P.pos.z-SH.z);if(G.planetIndex===3&&traderDistance<5)pr=X('[E] Hablar con Runa, mecánica marciana','[E] Talk to Runa, Mars mechanic');else if(dn<5)pr=G.planetIndex===0?X('[E] Hablar con Bix','[E] Talk to Bix'):G.planetIndex===1?X('[E] Hablar con la superviviente','[E] Talk to the survivor'):X('[E] Consultar la baliza','[E] Check the beacon');else if(dS<8&&G.talk)pr=G.stn===0?X('[E] Iniciar extracción de combustible','[E] Start fuel extraction'):G.leak?X('[E] ¡Reparar la fuga!','[E] Patch the leak!'):'';else if(ds<Math.max(12,shipCollider.r+2))pr=G.stn===2&&G.talk?G.planetIndex===PLANETS.length-1?X('[E] Completar la ruta','[E] Complete the route'):X('[E] Subir a la nave y continuar','[E] Board and continue'):X('Tanque de la nave: ','Ship tank: ')+Math.floor(G.fuel)+X('% — primero recarga','% — refuel first');$('pr').textContent=pr;
$('cross').style.borderColor=P.hit>0?'#ff5d73':'#fff';alT-=dt;if(alT<=0)$('al').textContent='';tsT-=dt;if(tsT<=0)$('ts').textContent='';
sun.position.set(P.pos.x+80,60,P.pos.z+40);sun.target.position.copy(P.pos)}
function idle(dt){const t=performance.now()/1000;C.position.set(Math.cos(t*.12)*24,7+Math.sin(t*.2)*2,12+Math.sin(t*.12)*24);C.lookAt(0,3,12);VM.visible=false;C.fov=75;sun.position.set(80,60,40);sun.target.position.set(0,0,12)}
function fx_(dt){for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.m.position.addScaledVector(p.v,dt);p.v.y-=9*dt;p.l-=dt;if(p.l<=0){S.remove(p.m);PT.splice(i,1)}}for(let i=TR.length-1;i>=0;i--){const t=TR[i];t.l-=dt;if(t.l<=0){S.remove(t.m);TR.splice(i,1);continue}const k=t.l/t.l0;t.m.traverse(c=>{if(c.material)c.material.opacity=(c.material.userData.o??1)*k});if(t.sh)t.m.scale.x=t.m.scale.z=Math.max(.1,k);if(t.gr)t.m.scale.addScalar(t.gr*dt)}}
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||.016);last=t;dm.uniforms.t.value=t/1000;d1.rotation.z+=dt*.08;d2.rotation.z-=dt*.13;halo.rotation.z+=dt*.02;
if(st==='intro'){intT-=dt;if(intT<=0){intI++;const L=IL();if(intI>=L.length)return readyScr();intT=intI?Math.max(5,2.5+L[intI].length*.065):4;$('it').textContent=L[intI];$('it').style.fontSize=intI?'':'clamp(38px,8vw,80px)';$('it').style.animation='none';void $('it').offsetWidth;$('it').style.animation='fi 1.2s both'}}
if(!paused){
 if(st==='land')land(dt);
 else if(st==='fly')fly(dt);
 else if(st==='play'&&!dlgOpen)upd(dt);
 else if(st==='dying')deathUpdate(dt);
 else if(['menu','intro','ready'].includes(st))idle(dt);
}
fx_(dt);stars.position.copy(C.position);SKY.position.copy(C.position);BH.position.copy(C.position).addScaledVector(BHD,800);BH.lookAt(C.position);const k=Math.min(1,G.time/TMAX);BH.scale.setScalar(30+k*75+(st==='fly'?fd/FLEN*30:0));
if(st==='fly')S.fog.color.setHex(0x02030a);else S.fog.color.setHex(PLANETS[G.planetIndex].fog);R.render(S,C)}
applyLang();
reset();show('menu');requestAnimationFrame(loop);
