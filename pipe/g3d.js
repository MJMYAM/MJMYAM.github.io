/* Bore & Wall 3D: WebGL models of the valves and the water-pipe joints, loaded on first use.
   Real materials (painted cast steel, machined trim, PTFE, rubber) lit by a studio environment, soft shadows,
   and a quarter section cut with clip planes; the cut faces are drawn hatched, like the section drawings.
   The page keeps its own pointer, keyboard and tilt handling; it hands this module yaw, pitch and zoom. */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,MeshStandardMaterial,MeshPhysicalMaterial,MeshBasicMaterial,
  BoxGeometry,CylinderGeometry,TorusGeometry,SphereGeometry,PlaneGeometry,BufferGeometry,Float32BufferAttribute,InstancedMesh,
  Vector3,Color,DoubleSide,FrontSide,PMREMGenerator,NeutralToneMapping,SRGBColorSpace,Plane,PCFShadowMap,DirectionalLight,
  HemisphereLight,ShadowMaterial,Quaternion,Euler,Object3D,Box3,CatmullRomCurve3,RoomEnvironment,mergeGeometries,
  Brush,Evaluator,ADDITION,SUBTRACTION,INTERSECTION} from './vendor/three-bw.js';

const TAU=Math.PI*2,PI=Math.PI;
/* quarter cut: removes y > 0 and z > 0 (top front), the same quarter as the drawings */
const CLIP=[new Plane(new Vector3(0,-1,0),0),new Plane(new Vector3(0,0,-1),0)];

/* ---------- geometry ---------- */
/* lathe of a closed profile [[a, r], ...] (a along the axis, r radius); hard edges where the profile turns more than ~38 deg */
function lathe(pr,axis='x',seg=64,o={}){
  const closed=o.open?false:true,p0=o.p0||0,pl=o.pl||TAU;
  let A=0;for(let i=0;i<pr.length;i++){const p=pr[i],q=pr[(i+1)%pr.length];A+=p[0]*q[1]-q[0]*p[1]}
  if(closed&&A<0)pr=pr.slice().reverse();
  const n=pr.length,E=[],m=closed?n:n-1;
  for(let i=0;i<n;i++){const p=pr[i],q=pr[(i+1)%n],da=q[0]-p[0],dr=q[1]-p[1],l=Math.hypot(da,dr)||1;E.push([dr/l,-da/l])}
  if(!closed&&o.flip)for(const e of E){e[0]=-e[0];e[1]=-e[1]}
  const cs=Math.cos((o.smooth||38)*PI/180),nm=(a,b)=>{const l=Math.hypot(a,b)||1;return[a/l,b/l]};
  const pos=[],nor=[],uv=[],idx=[],X=axis==='x';
  const P3=(a,r,c,s)=>X?[a,r*c,r*s]:[r*c,a,r*s],N3=(na,nr,c,s)=>X?[na,nr*c,nr*s]:[nr*c,na,nr*s];
  for(let i=0;i<m;i++){const p=pr[i],q=pr[(i+1)%n];if(p[1]<1e-7&&q[1]<1e-7)continue;if(p[0]===q[0]&&p[1]===q[1])continue;
    const e=E[i],ep=E[(i-1+n)%n],en=E[(i+1)%n],okP=closed||i>0,okQ=closed||i<m-1;
    const nP=okP&&e[0]*ep[0]+e[1]*ep[1]>cs?nm(e[0]+ep[0],e[1]+ep[1]):e,nQ=okQ&&e[0]*en[0]+e[1]*en[1]>cs?nm(e[0]+en[0],e[1]+en[1]):e;
    const b=pos.length/3;
    for(let j=0;j<=seg;j++){const ph=p0+pl*j/seg,c=Math.cos(ph),s=Math.sin(ph);
      pos.push(...P3(p[0],p[1],c,s),...P3(q[0],q[1],c,s));nor.push(...N3(nP[0],nP[1],c,s),...N3(nQ[0],nQ[1],c,s));uv.push(j/seg,i/n,j/seg,(i+1)/n)}
    for(let j=0;j<seg;j++){const a=b+2*j;idx.push(a,a+1,a+3,a,a+3,a+2)}}
  /* wind every triangle to agree with its normals */
  for(let t=0;t<idx.length;t+=3){const[a,b,c]=[idx[t],idx[t+1],idx[t+2]],v=i=>[pos[3*i],pos[3*i+1],pos[3*i+2]],A1=v(a),B1=v(b),C1=v(c);
    const u=[B1[0]-A1[0],B1[1]-A1[1],B1[2]-A1[2]],w=[C1[0]-A1[0],C1[1]-A1[1],C1[2]-A1[2]],fn=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
    const sn=[0,1,2].map(k=>nor[3*a+k]+nor[3*b+k]+nor[3*c+k]);if(fn[0]*sn[0]+fn[1]*sn[1]+fn[2]*sn[2]<0){idx[t+1]=c;idx[t+2]=b}}
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('normal',new Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
const tube=(a0,a1,ri,ro)=>[[a0,ri],[a1,ri],[a1,ro],[a0,ro]];
const mir=pr=>pr.map(([a,r])=>[-a,r]);
const cylX=(r,a,b,y=0,z=0,s=24,x0=Math.min(a,b),x1=Math.max(a,b))=>new CylinderGeometry(r,r,x1-x0,s).rotateZ(PI/2).translate((x0+x1)/2,y,z);
const cylY=(r,y0,y1,x=0,z=0,s=24)=>new CylinderGeometry(r,r,y1-y0,s).translate(x,(y0+y1)/2,z);
const cylZ=(r,z0,z1,x=0,y=0,s=24)=>new CylinderGeometry(r,r,z1-z0,s).rotateX(PI/2).translate(x,y,(z0+z1)/2);
const box=(c,h)=>new BoxGeometry(2*h[0],2*h[1],2*h[2]).translate(c[0],c[1],c[2]);
const ring=(n,rad,off=PI/n)=>Array.from({length:n},(_,i)=>{const a=off+i*TAU/n;return[rad*Math.cos(a),rad*Math.sin(a)]});
const merge=gs=>mergeGeometries(gs.filter(Boolean),false);
/* smooth bulge from r0 at both ends to r1 in the middle */
function bulge(x0,x1,r0,r1,n=18,k=.6){const p=[[x0,0]];for(let i=0;i<=n;i++){const t=i/n;p.push([x0+(x1-x0)*t,r0+(r1-r0)*Math.pow(Math.sin(PI*t),k)])}p.push([x1,0]);return p}

const EV=new Evaluator();EV.useGroups=false;EV.attributes=['position','normal','uv'];
const brush=g=>{const b=new Brush(g);b.updateMatrixWorld();return b};
function csg(add,sub=[],inter=null){let r=brush(add[0]);for(let i=1;i<add.length;i++)r=EV.evaluate(r,brush(add[i]),ADDITION);
  if(inter)r=EV.evaluate(r,brush(inter),INTERSECTION);
  const s=sub.filter(Boolean);if(s.length)r=EV.evaluate(r,brush(merge(s)),SUBTRACTION);return r.geometry}

/* ---------- materials ---------- */
const raw=h=>{const c=new Color();c.setRGB(((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255,'srgb-linear');return c};
/* every clipped material is double sided: where the cut opens a solid we see its inside faces, painted as a hatched section */
function cut(m,cap=0xe26230,hs=4.2){m.side=DoubleSide;m.clippingPlanes=CLIP;m.clipIntersection=true;
  m.onBeforeCompile=s=>{s.uniforms.uCap={value:raw(cap)};s.uniforms.uHs={value:hs};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvec4 wq=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvWp=(modelMatrix*wq).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec3 uCap;uniform float uHs;')
      .replace('#include <dithering_fragment>','#include <dithering_fragment>\nif(!gl_FrontFacing){float hh=abs(fract((vWp.x+vWp.y+vWp.z)*uHs)-.5);gl_FragColor=vec4(uCap*mix(.8,1.,smoothstep(.05,.11,hh)),1.);}')};
  m.customProgramCacheKey=()=>'cut'+cap+'_'+hs;return m}
const std=(color,metalness,roughness,x={})=>new MeshStandardMaterial({color,metalness,roughness,...x});
const phy=(color,metalness,roughness,x={})=>new MeshPhysicalMaterial({color,metalness,roughness,...x});
function valveMats(){return{
  paint:cut(phy('#8f9cab',.3,.42,{clearcoat:.55,clearcoatRoughness:.32})),
  ss:cut(std('#c4cbd3',1,.3)),
  epoxy:cut(phy('#2f64b4',.1,.38,{clearcoat:.7,clearcoatRoughness:.25})),
  pipe:cut(std('#5d6670',.78,.44)),
  forge:cut(std('#6b747e',.82,.38)),
  weld:cut(std('#4a4b4e',.85,.62)),
  bolt:cut(std('#30353c',.75,.48)),
  gasket:cut(std('#2c2f34',0,.72),0x3a3d42),
  gring:cut(std('#b7bec7',1,.3)),
  seat:cut(std('#d6b062',1,.26)),
  ptfe:cut(std('#f0f2f4',0,.55),0xf3eee4),
  rubber:cut(std('#1d1f23',0,.82),0x3a3d42),
  ball:cut(std('#e3e8ee',1,.14)),
  trim:std('#e0e5eb',1,.17),
  topPaint:phy('#8f9cab',.3,.42,{clearcoat:.55,clearcoatRoughness:.32}),
  topEpoxy:phy('#2f64b4',.1,.38,{clearcoat:.7,clearcoatRoughness:.25}),
  thread:std('#b9c0c8',1,.34),
  red:phy('#b8262a',.15,.34,{clearcoat:.8,clearcoatRoughness:.2}),
  grip:phy('#2160d4',0,.45,{clearcoat:.4}),
  dark:std('#2d3238',.7,.45)}}

/* ---------- the view: renderer, studio light, shadow catcher and a camera driven by yaw/pitch/zoom ---------- */
class View{
  constructor(c2,fk,fs,oy,env=.9,exp=1.08){this.c2=c2;this.fk=fk;this.fs=fs;this.oy=oy;this.ok=false;
    const c=this.cv=document.createElement('canvas');c.className='g3c';c.setAttribute('aria-hidden','true');c2.after(c);
    const r=this.r=new WebGLRenderer({canvas:c,antialias:true,alpha:true,powerPreference:'high-performance'});
    r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.outputColorSpace=SRGBColorSpace;r.toneMapping=NeutralToneMapping;r.toneMappingExposure=exp;
    r.shadowMap.enabled=true;r.shadowMap.type=PCFShadowMap;r.localClippingEnabled=true;
    const s=this.s=new Scene(),pm=new PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=env;pm.dispose();
    const k=this.key=new DirectionalLight('#fff6ea',2.1);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.bias=-.0005;k.shadow.normalBias=.025;k.shadow.radius=4;s.add(k,k.target);
    s.add(new HemisphereLight('#e4eeff','#20283a',.45));
    const f=this.floor=new Mesh(new PlaneGeometry(1,1),new ShadowMaterial({opacity:.36}));f.rotation.x=-PI/2;f.receiveShadow=true;s.add(f);
    this.cam=new PerspectiveCamera(30,1.5,.05,500);this.root=new Group();s.add(this.root);this.c=new Vector3();this.rad=1;this.q=new Quaternion();this.e=new Euler()}
  fit(b){b.getCenter(this.c);const z=b.getSize(new Vector3());this.rad=Math.hypot(z.x,z.y)/2;const R=this.rad;
    this.floor.position.set(this.c.x,b.min.y-.004*R,this.c.z);this.floor.scale.setScalar(R*10);
    const k=this.key;k.position.set(this.c.x-.9*R,this.c.y+2.4*R,this.c.z+1.5*R);k.target.position.copy(this.c);
    const sc=k.shadow.camera;sc.left=sc.bottom=-1.4*R;sc.right=sc.top=1.4*R;sc.near=.1*R;sc.far=6*R;sc.updateProjectionMatrix()}
  size(){const w=this.c2.clientWidth,h=this.c2.clientHeight;if(w===this.w&&h===this.h&&this.c2.offsetTop===this.t0)return;
    this.w=w;this.h=h;this.t0=this.c2.offsetTop;if(w&&h)this.r.setSize(w,h,false);const st=this.cv.style;st.width=w+'px';st.height=h+'px';st.left=this.c2.offsetLeft+'px';st.top=this.c2.offsetTop+'px'}
  draw(v){this.size();const w=this.w,h=this.h;if(!w||!h||!this.ok)return;
    const f=Math.min(w,h*this.fk)*this.fs/this.rad*v.zoom,D=this.rad*4.5,cam=this.cam;
    cam.fov=2*Math.atan(h/(2*f*D))*180/PI;cam.aspect=w/h;cam.near=D*.2;cam.far=D*3;cam.setViewOffset(w,h,0,(.5-this.oy)*h,w,h);
    const pi=Math.max(-1.45,Math.min(1.45,v.pitch+(v.tp||0)));this.e.set(pi,v.yaw+(v.ty||0),0,'XYZ');this.q.setFromEuler(this.e).invert();
    cam.position.set(0,0,D).applyQuaternion(this.q).add(this.c);cam.quaternion.copy(this.q);cam.updateProjectionMatrix();
    this.r.localClippingEnabled=!!this.cut;this.r.render(this.s,cam)}
  clear(){for(const o of[...this.root.children]){this.root.remove(o)}}}
const mesh=(g,m,cast=true)=>{const o=new Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;return o};

/* ---------- valves ---------- */
/* one unit = pipe outside radius; bore 0.84. RF ends: raised-face flanges with a gasket, studs and a mating weld-neck flange;
   BW ends: a full-penetration butt weld to the pipe. Each run ends in a short length of pipe. */
const RB=.84,FR=2.05;
function flangeSolid(L,s,rf=1.45){/* valve end flange, x from L-.34 to L (+ raised face to L+.06); s = side +1/-1 */
  const p=[[L-.36,0],[L-.36,FR-.04],[L-.33,FR],[L-.03,FR],[L,FR-.03],[L,rf],[L+.06,rf],[L+.06,0]];return s>0?p:mir(p)}
function holesX(xa,xb,pcd=1.72,n=8){return ring(n,pcd).map(([y,z])=>cylX(.145,xa,xb,y,z,16))}
function studsX(x0,x1,nuts,pcd=1.72,n=8){const g=[];for(const[y,z]of ring(n,pcd)){g.push(cylX(.12,x0,x1,y,z,14));for(const x of nuts)g.push(cylX(.215,x-.1,x+.1,y,z,6).rotateX(0))}return merge(g)}
/* the run of pipe beyond the valve end on side s: gasket + mating flange + weld + pipe (RF) or weld + pipe (BW) */
function runPipe(M,G,L,s,fl,len,big=false){const S=a=>s*a,P=pr=>s>0?pr:mir(pr),F=big?2.2:FR,pcd=big?1.9:1.72;
  if(fl){const a=L+.06;/* gasket */
    G.add(mesh(lathe(P(tube(a,a+.05,.9,1.42)),'x',64),M.gasket),mesh(lathe(P(tube(a+.012,a+.038,1.42,big?1.72:1.6)),'x',64),M.gring));
    const b=a+.05,fp=[[b,RB],[b,1.45],[b+.06,1.45],[b+.06,F-.03],[b+.09,F],[b+.36,F],[b+.39,F-.04],[b+.39,1.42],[b+.9,1.02],[b+.98,1.0],[b+.98,RB]];
    G.add(mesh(csg([lathe(P(fp),'x',72)],holesX(S(b),S(b+.45),pcd)),M.forge));
    const w=b+.98;G.add(mesh(lathe(P([[w-.12,.98],[w-.1,1.04],[w,1.075],[w+.1,1.04],[w+.12,.98]]),'x',72),M.weld));
    G.add(mesh(lathe(P(tube(w,w+len,RB,1)),'x',72),M.pipe));return w+len}
  G.add(mesh(lathe(P([[L-.14,.98],[L-.11,1.05],[L,1.08],[L+.11,1.05],[L+.14,.98]]),'x',72),M.weld));
  G.add(mesh(lathe(P(tube(L,L+len,RB,1)),'x',72),M.pipe));return L+len}
function endsBody(fl,L,neck){/* solids that make the valve's two ends */
  if(fl)return[lathe(tube(-L+.2,L-.2,0,neck),'x',72),lathe(flangeSolid(L,1),'x',72),lathe(flangeSolid(L,-1),'x',72)];
  const p=[[L,0],[L,.92],[L-.1,1.0],[L-.7,1.0],[L-1.3,neck],[-L+1.3,neck],[-L+.7,1.0],[-L+.1,1.0],[-L,.92],[-L,0]];return[lathe(p,'x',72)]}
const boreX=L=>lathe(tube(-L-.3,L+.3,0,RB),'x',64);
function wheel(y,R=1.15,col){const g=[new TorusGeometry(R,.085,14,72).rotateX(PI/2).translate(0,y,0),lathe(tube(y-.14,y+.14,.12,.26),'y',32)];
  for(let i=0;i<3;i++){const a=i*TAU/3+PI/6,s=new CylinderGeometry(.055,.055,R-.2,10).rotateZ(PI/2).translate((R+.2)/2,0,0).rotateY(a).translate(0,y-.03,0);g.push(s)}
  /* grip knob on the rim */
  g.push(cylY(.06,y,y+.42,R*Math.cos(.4),R*Math.sin(.4),12));return mesh(merge(g),col)}
function stem(y0,y1,yt,r=.12){/* plain stem from y0 to yt, threads from yt to y1 */
  const p=[[y0,0],[y0,r],[yt,r]];for(let y=yt;y<y1-.05;y+=.06)p.push([y+.03,r-.022],[y+.06,r]);p.push([y1,r],[y1,0]);return lathe(p,'y',24,{smooth:20})}
function yoke(y0,y1,x,hz=.2){return merge([box([-x,(y0+y1)/2,0],[.1,(y1-y0)/2,hz]),box([x,(y0+y1)/2,0],[.1,(y1-y0)/2,hz]),box([0,y1-.08,0],[x+.1,.12,hz+.02]),lathe(tube(y1-.22,y1+.18,.2,.4),'y',40)])}
function bonnetBolts(y0,y1,nb,na,pcd,n=8){const g=[];for(const[x,z]of ring(n,pcd)){g.push(cylY(.1,y0,y1,x,z,12));for(const y of[nb,na])g.push(cylY(.19,y-.09,y+.09,x,z,6))}return merge(g)}

const VB=new Map();
function valveBody(k,fl){const key=k+fl;if(VB.has(key))return VB.get(key);const L=3;let b;
  if(k==='g'){const n=1.28;b=csg([...endsBody(fl,L,n),lathe(bulge(-1.4,1.4,n,1.68),'x',72),lathe(tube(0,2.7,0,1.22),'y',64),lathe([[2.5,0],[2.5,1.3],[2.66,1.62],[3.06,1.62],[3.06,0]],'y',64)],
      [boreX(L),lathe(tube(-1.04,3.3,0,1.0),'y',64),fl&&merge(holesX(L-.5,L+.1)),fl&&merge(holesX(-L-.1,-L+.5)),merge(ring(8,1.42).map(([x,z])=>cylY(.13,2.4,3.2,x,z,14)))])}
  else if(k==='gl'){const n=1.25,ch=lathe(bulge(-1.5,1.5,RB,1.72,18,.5),'x',72);
    let body=csg([...endsBody(fl,L,n),lathe(bulge(-1.75,1.75,n,1.95),'x',72),lathe(tube(0,2.0,0,1.06),'y',64),lathe([[1.82,0],[1.82,1.1],[1.92,1.42],[2.2,1.42],[2.2,0]],'y',64)],
      [boreX(L),lathe(bulge(-1.5,1.5,RB,1.72,18,.5),'x',72),lathe(tube(0,2.4,0,.8),'y',64),fl&&merge(holesX(L-.5,L+.1)),fl&&merge(holesX(-L-.1,-L+.5)),merge(ring(8,1.24).map(([x,z])=>cylY(.12,1.7,2.3,x,z,14)))]);
    const part=csg([box([0,0,0],[.96,.09,2.2]),box([-.95,1.05,0],[.08,1.05,2.2]),box([.95,-1.05,0],[.08,1.05,2.2])],[cylY(.52,-.3,.3,0,0,48)],ch);
    b=csg([body,part])}
  else if(k==='c'){const n=1.25;b=csg([...endsBody(fl,L,n),lathe(bulge(-1.6,1.6,n,1.86),'x',72),lathe(tube(0,1.5,0,1.3),'y',64),lathe([[1.36,0],[1.36,1.4],[1.48,1.7],[1.78,1.7],[1.78,0]],'y',64)],
      [boreX(L),lathe(bulge(-1.4,1.4,RB,1.62,18,.5),'x',72),lathe(tube(0,2.0,0,1.05),'y',64),fl&&merge(holesX(L-.5,L+.1)),fl&&merge(holesX(-L-.1,-L+.5)),merge(ring(8,1.48).map(([x,z])=>cylY(.12,1.3,1.9,x,z,14)))])}
  else if(k==='b'){const n=1.3;b=csg([...endsBody(fl,L,n),lathe(bulge(-1.6,1.6,n,1.8),'x',72),lathe(tube(0,2.24,0,.52),'y',48),lathe([[2.1,0],[2.1,.52],[2.16,.78],[2.3,.78],[2.3,0]],'y',48)],
      [boreX(L),new SphereGeometry(1.36,64,40),cylY(.2,0,2.5,0,0,32),fl&&merge(holesX(L-.5,L+.1)),fl&&merge(holesX(-L-.1,-L+.5))])}
  VB.set(key,b);return b}
let BALL=null;
const ballGeo=()=>BALL||(BALL=csg([new SphereGeometry(1.32,72,48)],[cylX(.8,-2,2,0,0,64),box([0,1.3,0],[.09,.12,.34])]));

function buildValve(M,k,fl){const G=new Group(),T=new Group(),MV=new Group();G.add(T,MV);const L=3;let len=2.55;
  if(k==='f'){/* wafer butterfly between two flanges */
    const body=[lathe(tube(-.42,.42,1.0,1.62),'x',96),lathe(tube(1.45,2.32,.1,.36),'y',40),lathe(tube(2.28,2.42,.1,.74),'y',48),lathe(tube(-1.85,-1.45,.1,.3),'y',40)];
    for(const g of body)G.add(mesh(g,M.epoxy));
    G.add(mesh(lathe([[-.47,.9],[.47,.9],[.47,1.32],[.42,1.32],[.42,1.0],[-.42,1.0],[-.42,1.32],[-.47,1.32]],'x',96),M.rubber));
    let e=0;for(const s of[1,-1]){/* mating flange right against the liner */
      const b=.47,F=2.2,fp=[[b,RB],[b,1.3],[b,F-.03],[b+.03,F],[b+.32,F],[b+.35,F-.04],[b+.35,1.42],[b+.86,1.02],[b+.94,1.0],[b+.94,RB]],P=pr=>s>0?pr:mir(pr);
      G.add(mesh(csg([lathe(P(fp),'x',72)],holesX(s*b-.05*s,s*(b+.4),1.9)),M.forge));const w=b+.94;
      G.add(mesh(lathe(P([[w-.12,.98],[w-.1,1.04],[w,1.075],[w+.1,1.04],[w+.12,.98]]),'x',72),M.weld),mesh(lathe(P(tube(w,w+3.3,RB,1)),"x",72),M.pipe));e=w+3.3}
    G.add(mesh(studsX(-.98,.98,[-.92,.92],1.9),M.bolt));
    /* moving: disc, shaft and lever; quarter-turn */
    const d=new Group();d.add(mesh(merge([lathe([[-.075,0],[-.075,.42],[-.034,.88],[.034,.88],[.075,.42],[.075,0]],'x',96),cylY(.17,-.88,.88,0,0,32)]),M.trim),mesh(cylY(.085,-1.7,2.7,0,0,20),M.thread));
    const lv=new Group();lv.add(mesh(merge([box([1.15,2.7,0],[1.15,.05,.15]),cylY(.16,2.55,2.82,0,0,24)]),M.dark),mesh(box([2.15,2.7,0],[.36,.1,.2]),M.grip));
    T.add(mesh(merge([box([.55,2.47,0],[.62,.03,.5])]),M.dark));
    MV.add(d,lv);G.userData={d,lv,k,len:e};return G}
  const body=valveBody(k,fl),bm=k==='b'?M.ss:M.paint;G.add(mesh(body,bm));
  for(const s of[1,-1])len=runPipe(M,G,L,s,fl,2.45);
  if(fl)G.add(mesh(merge([studsX(L-.6,L+.75,[L-.47,L+.63]),studsX(-L-.75,-L+.6,[-L+.47,-L-.63])]),M.bolt));
  const ud={k,len};
  if(k==='g'){/* seats, bonnet, gland, yoke, handwheel; wedge + rising stem move */
    for(const s of[1,-1])G.add(mesh(lathe(s>0?tube(.23,.37,RB,1.04):mir(tube(.23,.37,RB,1.04)),'x',64),M.seat));
    G.add(mesh(lathe(tube(3.06,3.1,1.0,1.5),'y',64),M.gasket));
    G.add(mesh(lathe([[3.1,.17],[3.1,1.62],[3.38,1.62],[3.44,1.22],[3.92,.72],[4.02,.54],[4.55,.54],[4.55,.17]],'y',64),M.paint));
    G.add(mesh(bonnetBolts(2.45,3.62,2.56,3.48,1.42),M.bolt));
    T.add(mesh(merge([lathe(tube(4.5,4.72,.17,.4),'y',40),box([0,4.78,0],[.66,.06,.24])]),M.topPaint),mesh(merge([cylY(.06,4.4,5.0,.5,0,10),cylY(.06,4.4,5.0,-.5,0,10),cylY(.13,4.86,4.98,.5,0,6),cylY(.13,4.86,4.98,-.5,0,6)]),M.dark));
    T.add(mesh(yoke(3.38,5.05,.78),M.topPaint),wheel(5.38,1.2,M.red));
    const w=new Group();w.add(mesh(merge([lathe([[-.17,0],[-.17,.9],[-.12,.98],[.12,.98],[.17,.9],[.17,0]],'x',72),box([0,1.08,0],[.1,.16,.15])]),M.trim),mesh(stem(1.0,5.75,4.3),M.thread));
    MV.add(w);ud.w=w}
  else if(k==='gl'){G.add(mesh(lathe(tube(.09,.16,.52,.68),'y',64),M.seat),mesh(lathe(tube(2.2,2.24,.8,1.3),'y',64),M.gasket));
    G.add(mesh(lathe([[2.24,.15],[2.24,1.42],[2.5,1.42],[2.56,1.0],[3.02,.56],[3.12,.46],[3.62,.46],[3.62,.15]],'y',64),M.paint),mesh(bonnetBolts(1.62,2.72,1.72,2.6,1.24),M.bolt));
    T.add(mesh(lathe(tube(3.58,3.78,.15,.36),'y',40),M.topPaint),mesh(yoke(2.5,4.25,.62,.18),M.topPaint),wheel(4.5,1.05,M.red));
    const p=new Group();p.add(mesh(lathe([[0,0],[0,.42],[.12,.62],[.32,.62],[.32,0]],'y',64),M.trim),mesh(stem(.3,5.0,3.6,.11),M.thread));MV.add(p);ud.p=p}
  else if(k==='c'){G.add(mesh(lathe(mir(tube(.64,.8,RB,1.04)),'x',64),M.seat),mesh(lathe(tube(1.78,1.82,1.05,1.42),'y',64),M.gasket));
    G.add(mesh(lathe([[1.82,0],[1.82,1.7],[2.08,1.7],[2.14,1.48],[2.26,1.0],[2.3,0]],'y',64),M.paint),mesh(bonnetBolts(1.2,2.32,1.27,2.2,1.48),M.bolt));
    G.add(mesh(merge([cylZ(.07,-.75,.75,-.5,1.2,16),box([-.5,1.38,.62],[.12,.2,.07]),box([-.5,1.38,-.62],[.12,.2,.07])]),M.ss));
    const d=new Group();d.add(mesh(merge([lathe([[-.62,0],[-.62,.95],[-.48,.95],[-.44,.8],[-.44,0]],'x',72),lathe(tube(-.44,-.32,0,.22),'x',32),box([-.38,.62,0],[.05,.62,.09]),cylZ(.13,-.16,.16,-.5,1.2,24)]),M.trim));
    MV.add(d);ud.d=d}
  else if(k==='b'){for(const s of[1,-1]){const p=[[1.03,.86],[1.26,.86],[1.26,1.22],[.84,1.07]];G.add(mesh(lathe(s>0?p:mir(p),'x',72),M.ptfe))}
    const bl=mesh(ballGeo(),M.ball);const st=new Group();st.add(mesh(merge([cylY(.18,1.15,2.85,0,0,24),cylY(.21,2.8,2.95,0,0,6)]),M.thread));
    const lv=new Group();lv.add(mesh(box([1.6,2.92,0],[1.6,.05,.17]),M.dark),mesh(box([2.85,2.92,0],[.45,.1,.22]),M.grip));
    G.add(mesh(lathe(tube(2.3,2.42,.19,.42),'y',40),M.ss));MV.add(bl,st,lv);ud.bl=bl;ud.lv=lv;ud.st=st}
  G.userData=ud;return G}
function poseValve(G,o){const u=G.userData;if(!u)return;
  if(u.k==='g')u.w.position.y=2.05*o;
  else if(u.k==='gl')u.p.position.y=.16+.8*o;
  else if(u.k==='c'){u.d.position.set(-.5,1.2,0);u.d.rotation.z=72*PI/180*o;u.d.children[0].position.set(.5,-1.2,0)}
  else if(u.k==='b'){const ph=(1-o)*PI/2;u.bl.rotation.y=ph;u.lv.rotation.y=ph;u.st.rotation.y=ph}
  else if(u.k==='f'){u.d.rotation.y=-o*PI/2;u.lv.rotation.y=(1-o)*PI/2}}

/* water drops riding the flow, through the cut you see the path open and close */
function flowPath(k,e){if(k==='gl')return new CatmullRomCurve3([[-e,0],[-2.2,0],[-1.35,-.55],[-.5,-.62],[0,-.25],[0,.45],[.5,.85],[1.4,.6],[2.2,0],[e,0]].map(([x,y])=>new Vector3(x,y,0)));return null}

export function valveView(c2,opt={}){const v=new View(c2,1.25,.56,.5),M=valveMats();let G=null,o=1,key='',fp=null,last=0;
  const N=opt.rm?0:170,dots=N?new InstancedMesh(new SphereGeometry(.05,8,6),new MeshBasicMaterial({color:'#8fe0ff',transparent:true,opacity:.92,toneMapped:false}),N):null;
  const seed=Array.from({length:N},()=>{const a=Math.random()*TAU,r=Math.sqrt(Math.random())*.66;return[Math.random(),r*Math.cos(a),r*Math.sin(a),.85+Math.random()*.3]});
  if(dots){dots.frustumCulled=false;v.s.add(dots)}const tm=new Object3D();
  function place(dt){if(!dots||!G)return;const k=G.userData.k,e=G.userData.len||5.5;
    let on=o>.03;if(k==='c'&&o<.08)on=false;dots.visible=on&&!!v.cut;if(!dots.visible)return;
    const sp=(.5+1.6*o)/(2*e),ytop=k==='g'?2.05*o-.98-.05:1;
    for(let i=0;i<N;i++){const s=seed[i];s[0]=(s[0]+dt*sp*s[3])%1;let x,y,z=s[2];
      if(fp){const p=fp.getPointAt(s[0]);x=p.x;y=p.y+s[1]*.45;z=s[2]*.8}else{x=-e+2*e*s[0];y=s[1];
        if(k==='g'&&Math.abs(x)<.4){const lo=-.66,hi=Math.min(.66,ytop);if(hi<lo){y=-9}else y=lo+(s[1]+.66)/1.32*(hi-lo)}
        if((k==='b'||k==='f')&&Math.abs(x)<1.4){y*=.35+.65*o;z*=.35+.65*o}}
      tm.position.set(x,y,z);tm.scale.setScalar(y<-8?0:1);tm.updateMatrix();dots.setMatrixAt(i,tm.matrix)}dots.instanceMatrix.needsUpdate=true}
  return{get ok(){return v.ok},get anim(){return!!(dots&&dots.visible)},
    build(p){const nk=p.k+(p.fl?1:0);v.cut=p.cut;o=p.o;if(nk!==key){key=nk;v.clear();G=buildValve(M,p.k,p.fl);v.root.add(G);
        poseValve(G,1);G.updateMatrixWorld(true);v.fit(new Box3().setFromObject(G));fp=flowPath(p.k,G.userData.len||5.5);v.ok=true}
      poseValve(G,o);place(0)},
    open(x){o=x;if(G)poseValve(G,o)},
    draw(st){const t=performance.now(),dt=last?Math.min(.1,(t-last)/1000):0;last=t;place(dt);v.draw(st)}}}

/* ---------- water-pipe joints: the page's to-scale station profiles, turned into solids ---------- */
const WM={pe:[.0,.5,.12],pp:[0,.42,.35],pvc:[0,.32,.5],grp:[0,.58,.2],gre:[0,.55,.25]};
export function waterView(c2){const v=new View(c2,1.15,.42,.47,.5,.98);const cache=new Map();
  const matFor=(c,kind,cutc)=>{const h=(c[0]<<16)|(c[1]<<8)|c[2],key=h+kind;if(cache.has(key))return cache.get(key);
    const f=kind==='gk'?[0,.82,0]:WM[kind]||WM.pe,lt=c.map(v=>Math.round(v+(255-v)*.42)),m=cut(phy(new Color(`rgb(${c[0]},${c[1]},${c[2]})`),f[0],f[1],{clearcoat:f[2],clearcoatRoughness:.4}),(lt[0]<<16)|(lt[1]<<8)|lt[2],6);
    cache.set(key,m);return m};
  return{get ok(){return v.ok},
    build(m,cutOn,kind){v.clear();v.cut=cutOn;const G=new Group(),k=1/m.rad;
      for(const p of m.P){const st=p.st,pr=[];for(const s of st)pr.push([s[0],s[2]]);for(let i=st.length-1;i>=0;i--)pr.push([st[i][0],st[i][1]]);
        const clean=pr.filter((q,i)=>i===0||q[0]!==pr[i-1][0]||q[1]!==pr[i-1][1]);
        const gk=p.c[0]<40&&p.c[1]<40&&p.c[2]<40&&kind!=='pe';
        G.add(mesh(lathe(clean,'x',96),matFor(p.c,gk?'gk':kind,p.cut)));
        if(p.stripe){const sm=cut(phy(new Color(`rgb(${p.stripe})`),0,.45,{clearcoat:.2}),0x3d8bff,6),op=st.map(s=>[s[0],s[2]*1.004+.02]);
          for(let q=0;q<4;q++)G.add(mesh(lathe(op,'x',6,{open:true,flip:true,p0:(24+90*q)*PI/180,pl:12*PI/180}),sm,false))}}
      G.scale.setScalar(k);v.root.add(G);G.updateMatrixWorld(true);v.fit(new Box3().setFromObject(G));v.ok=true},
    draw(st){v.draw(st)}}}
