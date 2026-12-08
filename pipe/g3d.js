/* Bore & Wall 3D: WebGL models of the pipe joints, loaded on first use.
   Real materials lit by a studio environment, soft shadows, and a quarter section cut with clip planes;
   the cut faces are drawn hatched, like the section drawings.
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
  fit(b){b.getCenter(this.c);const z=b.getSize(new Vector3());this.rad=Math.max(Math.hypot(z.x,z.y),z.length()*.9)/2;const R=this.rad;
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

/* ---------- fittings and flanges, built from the page's dimensions in mm ---------- */
/* re-wind triangles so each agrees with its vertex normals */
function wind(pos,nor,idx){for(let t=0;t<idx.length;t+=3){const a=idx[t],b=idx[t+1],c=idx[t+2],v=i=>[pos[3*i],pos[3*i+1],pos[3*i+2]],A1=v(a),B1=v(b),C1=v(c);
  const u=[B1[0]-A1[0],B1[1]-A1[1],B1[2]-A1[2]],w=[C1[0]-A1[0],C1[1]-A1[1],C1[2]-A1[2]],fn=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
  const sn=[0,1,2].map(k=>nor[3*a+k]+nor[3*b+k]+nor[3*c+k]);if(fn[0]*sn[0]+fn[1]*sn[1]+fn[2]*sn[2]<0){idx[t+1]=c;idx[t+2]=b}}}
function geom(pos,nor,idx){wind(pos,nor,idx);const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new Float32BufferAttribute(nor,3));g.setAttribute('uv',new Float32BufferAttribute(new Array(pos.length/3*2).fill(0),2));g.setIndex(idx);return g}
/* hollow tube swept through stations {p, t (tangent), ro, ri, c (centre offset along y)}; the frame keeps y up, so paths lie in the x-z plane */
function sweep(st,seg=72){const pos=[],nor=[],idx=[],up=[0,1,0];
  const fr=s=>{const t=s.t,n=[t[1]*up[2]-t[2]*up[1],t[2]*up[0]-t[0]*up[2],t[0]*up[1]-t[1]*up[0]];return[n,up]};
  const ringAt=(s,r,sgn)=>{const[n,b]=fr(s),o=pos.length/3;for(let j=0;j<=seg;j++){const f=TAU*j/seg,c=Math.cos(f),si=Math.sin(f),d=[n[0]*c+b[0]*si,n[1]*c+b[1]*si,n[2]*c+b[2]*si];
    pos.push(s.p[0]+r*d[0],s.p[1]+r*d[1]+(s.c||0),s.p[2]+r*d[2]);nor.push(sgn*d[0],sgn*d[1],sgn*d[2])}return o};
  for(const[key,sgn]of[['ro',1],['ri',-1]]){let prev=-1;for(const s of st){const o=ringAt(s,s[key],sgn);if(prev>=0)for(let j=0;j<seg;j++)idx.push(prev+j,prev+j+1,o+j+1,prev+j,o+j+1,o+j);prev=o}}
  for(const[s,sg]of[[st[0],-1],[st[st.length-1],1]]){const a=ringAt(s,s.ro,1),b=ringAt(s,s.ri,1);for(let j=0;j<=seg;j++){for(let k=0;k<3;k++){nor[3*(a+j)+k]=sg*s.t[k];nor[3*(b+j)+k]=sg*s.t[k]}}
    for(let j=0;j<seg;j++)idx.push(a+j,a+j+1,b+j+1,a+j,b+j+1,b+j)}
  return geom(pos,nor,idx)}
const straight=(x0,x1,ro,ri,n=2,f=null)=>Array.from({length:n},(_,i)=>{const x=x0+(x1-x0)*i/(n-1),q=f?f(i/(n-1)):{};return{p:[x,0,0],t:[1,0,0],ro:q.ro??ro,ri:q.ri??ri,c:q.c||0}});
/* arc of radius R through angle a, starting at the origin heading +x and turning towards -z */
const arc=(R,a,ro,ri,n=64)=>Array.from({length:n+1},(_,i)=>{const f=a*i/n;return{p:[R*Math.sin(f),0,-R*(1-Math.cos(f))],t:[Math.cos(f),0,-Math.sin(f)],ro,ri}});
function partMats(){return{
  steel:cut(phy('#7d8792',.72,.38,{clearcoat:.25,clearcoatRoughness:.35}),0xf08a3c,14),
  forged:cut(phy('#8b95a1',.8,.32,{clearcoat:.3,clearcoatRoughness:.3}),0xf08a3c,14),
  pipe:cut(std('#5d6670',.7,.46),0x9fb3c8,14),
  weld:cut(std('#3f4144',.85,.6),0x5b5e63,14),
  face:cut(std('#c9d0d8',1,.22),0xf08a3c,14),
  bolt:std('#2e333a',.75,.45),
  gasket:cut(std('#2c2f34',0,.72),0x6b7078,14)}}
/* closed lathe profiles for the flange types; x = 0 is the front of the face, the flange runs towards +x */
function flangeProfile(f){const P=[],fr=f.face==='FF'||f.type==='LJ'?0:f.rfh,f0=fr,f1=f.inc?f.tf:fr+f.tf,ye=f.inc?f.Y:fr+f.Y,bi=f.type==='BL'?0:f.bore/2,R=f.R/2,O=f.O/2;
  if(f.type==='LJ'){const rr=Math.min(f.rc||3,f.tf*.3);P.push([0,bi+rr],[0,O],[f1,O],[f1,f.X/2],[ye,f.X/2],[ye,bi],[rr,bi],[rr*.3,bi+rr*.3]);return P}
  P.push([0,bi]);if(fr>0){P.push([0,R],[f0,R])}P.push([f0,O],[f1,O]);
  if(f.type==='BL'){P.push([f1,0]);return P}
  if(f.type==='WN'){const tl=Math.min(f.Ah*.12,(ye-f1)*.3);P.push([f1,f.X/2],[ye-tl,f.Ah/2],[ye,f.Ah/2],[ye,bi])}
  else if(f.type==='SW'){P.push([f1,f.X/2],[ye,f.X/2],[ye,f.sb/2],[ye-f.sd,f.sb/2],[ye-f.sd,bi])}
  else P.push([f1,f.X/2],[ye,f.X/2],[ye,bi]);
  return P}
export function partView(c2){const v=new View(c2,1.25,.44,.44,.85,1.04),M=partMats();
  const add=(G,g,m,cast=true)=>{const o=mesh(g,m,cast);G.add(o);return o};
  const bead=(G,x,r,h,w)=>add(G,lathe([[x-w,r],[x-w*.6,r+h*.7],[x,r+h],[x+w*.6,r+h*.7],[x+w,r]],'x',72),M.weld);
  const fit={
    e(G,s){const R=s.R,ro=s.D/2,ri=ro-s.t;add(G,sweep(arc(R,s.a*PI/180,ro,ri,Math.max(24,Math.round(s.a/2)))),M.steel)},
    tee(G,s){const ro=s.D/2,ri=ro-s.t,rb=s.Db/2,rbi=rb-s.tb;
      add(G,csg([csg([cylX(ro,-s.C,s.C,0,0,72),cylY(rb,0,s.M,0,0,72)],[cylX(ri,-s.C-1,s.C+1,0,0,72)])],[cylY(rbi,-1,s.M+1,0,0,72)]),M.steel)},
    red(G,s){const R1=s.D/2,R2=s.D2/2,a=.18,b=.82,ecc=s.ecc,H=s.H;
      const r=u=>u<=a?R1:u>=b?R2:R1+(R2-R1)*(.5-.5*Math.cos(PI*(u-a)/(b-a))),ti=u=>s.t+(s.t2-s.t)*Math.min(1,Math.max(0,(u-a)/(b-a)));
      add(G,sweep(straight(0,H,0,0,48,u=>({ro:r(u),ri:r(u)-ti(u),c:ecc?r(u)-R1:0}))),M.steel)},
    cap(G,s){const ro=s.D/2,ri=ro-s.t,E=s.E,h=Math.min(E,ro*.5),sx=E-h,hi=Math.max(h-s.t,1),P=[[0,ri],[0,ro]];
      if(sx>0)P.push([sx,ro]);for(let i=1;i<=24;i++){const f=i/24*PI/2;P.push([sx+h*Math.sin(f),ro*Math.cos(f)])}
      for(let i=24;i>=0;i--){const f=i/24*PI/2;P.push([sx+hi*Math.sin(f),ri*Math.cos(f)])}
      add(G,lathe(P.filter((q,i,A)=>i===0||q[0]!==A[i-1][0]||q[1]!==A[i-1][1]),'x',96,{smooth:50}),M.steel)},
    stub(G,s){const ro=s.D/2,ri=ro-s.t,g=s.G/2,t=s.t,fr=Math.min(t,ro*.25),P=[[0,ri],[0,g],[t,g],[t,ro+fr]];
      for(let i=1;i<=6;i++){const f=i/6*PI/2;P.push([t+fr-fr*Math.cos(f),ro+fr-fr*Math.sin(f)])}P.push([s.F,ro],[s.F,ri]);
      add(G,lathe(P,'x',96,{smooth:50}),M.steel)}};
  function flange(G,f){const pr=flangeProfile(f),O=f.O/2,hl=[];
    const x1=(f.inc?f.tf:(f.face==='FF'||f.type==='LJ'?0:f.rfh)+f.tf)+1;
    for(const[y,z]of ring(f.nb,f.W/2))hl.push(cylX(f.dh/2,-1,x1,y,z,24));
    let g=csg([lathe(pr,'x',128,{smooth:20})],hl);
    if(f.groove){const gr=lathe([[ -1,f.groove.P/2-f.groove.F/2],[f.groove.E,f.groove.P/2-f.groove.F/2*.6],[f.groove.E,f.groove.P/2+f.groove.F/2*.6],[-1,f.groove.P/2+f.groove.F/2]],'x',128);g=csg([g],[gr])}
    add(G,g,M.forged);
    const ye=f.inc?f.Y:(f.face==='FF'||f.type==='LJ'?0:f.rfh)+f.Y,ro=f.D/2,ri=ro-f.t,L=Math.max(f.D*.9,60);
    if(f.type==='WN'){bead(G,ye,ro,Math.max(1.2,f.t*.35),Math.max(2.5,f.t*.8));add(G,lathe(tube(ye,ye+L,ri,ro),'x',96),M.pipe);G.userData.len=ye+L}
    else if(f.type==='SO'||f.type==='TH'||f.type==='SW'){const x0=f.type==='SO'?(f.inc?f.rfh:f.rfh)+f.t+1.6:f.type==='SW'?ye-f.sd+1.6:Math.max(f.rfh,1);
      add(G,lathe(tube(x0,ye+L,ri,ro),'x',96),M.pipe);G.userData.len=ye+L;
      const w=Math.max(2,f.t*.9);add(G,lathe([[ye,ro],[ye+w,ro],[ye,ro+w]],'x',96),M.weld);
      if(f.type==='SO')add(G,lathe([[x0,ri],[x0,ri+w*.0001],[x0,ro],[x0-w*.8,ro]],'x',96),M.weld)}
    else if(f.type==='LJ'){const st=f.stub;const g2=[[-st.t,ri],[-st.t,st.G/2],[0,st.G/2],[0,ro+1],[st.t,ro],[st.F,ro],[st.F,ri]];
      add(G,lathe(g2,'x',96,{smooth:50}),M.steel);add(G,lathe(tube(st.F,st.F+L,ri,ro),'x',96),M.pipe);bead(G,st.F,ro,Math.max(1.2,f.t*.35),Math.max(2.5,f.t*.8));G.userData.len=st.F+L}}
  return{get ok(){return v.ok},
    build(s,cutOn){v.clear();v.cut=cutOn;const G=new Group();
      if(s.k==='flg')flange(G,s);else fit[s.k](G,s);
      const b=new Box3().setFromObject(G),k=4/Math.max(1,b.getSize(new Vector3()).length());G.scale.setScalar(k);
      G.updateMatrixWorld(true);const bb=new Box3().setFromObject(G),c=bb.getCenter(new Vector3());c.y=0;G.position.sub(c);G.updateMatrixWorld(true);
      v.root.add(G);v.fit(new Box3().setFromObject(G));v.ok=true},
    draw(st){v.draw(st)}}}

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
