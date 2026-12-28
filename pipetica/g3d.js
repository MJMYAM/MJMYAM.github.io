/* Bore & Wall 3D: WebGL models of the pipe joints, loaded on first use.
   Real materials lit by a studio environment, soft shadows, and a quarter section cut with clip planes;
   the cut faces are drawn hatched, like the section drawings.
   The page keeps its own pointer, keyboard and tilt handling; it hands this module yaw, pitch and zoom. */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,MeshStandardMaterial,MeshPhysicalMaterial,MeshBasicMaterial,
  BoxGeometry,CylinderGeometry,TorusGeometry,SphereGeometry,PlaneGeometry,BufferGeometry,Float32BufferAttribute,InstancedMesh,
  Vector3,Color,DoubleSide,FrontSide,PMREMGenerator,NeutralToneMapping,SRGBColorSpace,Plane,PCFShadowMap,DirectionalLight,
  HemisphereLight,ShadowMaterial,Quaternion,Euler,Object3D,Box3,CatmullRomCurve3,RoomEnvironment,mergeGeometries,
  Brush,Evaluator,ADDITION,SUBTRACTION,INTERSECTION,Shape,Path,ExtrudeGeometry,CanvasTexture,Points,PointsMaterial,BufferAttribute} from './vendor/three-bw.js';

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
  else if(f.type==='NF'){/* nipoflange: hub, nipple, weldolet base; the base runs on past ye so the run pipe can cut its saddle */
    const rn=Math.max(f.Ah/2,bi+Math.max(3,f.t*1.6)),rb=rn*1.45,hb=Math.min(rn*1.3,(ye-f1)*.3),xh=Math.min(f1+Math.max(f.hy-f.tf,8),ye-hb-4),ex=f.nfx||0;
    P.push([f1,f.X/2],[xh,rn],[ye-hb,rn]);for(let i=1;i<=8;i++){const a=i/8*PI/2;P.push([ye-hb+hb*Math.sin(a),rn+(rb-rn)*(1-Math.cos(a))])}
    P.push([ye+ex,rb],[ye+ex,bi])}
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
    else if(f.type==='NF'){/* a short piece of run pipe, axis across the branch; the base is cut to its saddle */
      const rb=Math.max(f.Ah/2,f.bore/2+Math.max(3,f.t*1.6))*1.45,Rr=Math.max(O*1.15,rb*3.2),Tr=f.Tr,H=Math.max(O*1.2,rb*2.6),xc=ye+Rr;
      const ex=rb*rb/(2*Rr)+rb*.12;G.remove(G.children[G.children.length-1]);
      const pr2=flangeProfile(Object.assign({},f,{nfx:ex}));
      add(G,csg([csg([lathe(pr2,'x',128,{smooth:20})],hl)],[cylY(Rr,-H-1,H+1,xc,0,128)]),M.forged);
      add(G,csg([cylY(Rr,-H,H,xc,0,128)],[cylY(Rr-Tr,-H-1,H+1,xc,0,128),cylX(f.bore/2,ye-1,ye+Tr+ex+2,0,0,64)]),M.pipe);
      add(G,lathe([[ye-Math.max(3,f.t),rb],[ye,rb],[ye,rb+Math.max(3,f.t)]],'x',96),M.weld);G.userData.len=ye+Tr}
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
const WM={pe:[.0,.5,.12],pp:[0,.42,.35],pvc:[0,.32,.5],grp:[0,.36,.75],gre:[0,.55,.25],fib:[0,.36,.75],sl:[0,.3,.85],plain:[0,.5,.3]};
/* filament-wound glass: two helical families at ±55° to the axis, a faint resin mottle and the glass showing through; uFs is the winding pitch in mm */
const FIB={value:12};
function fibre(m){const pre=m.onBeforeCompile;m.onBeforeCompile=s=>{pre(s);s.uniforms.uFs=FIB;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOp=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOp;uniform float uFs;')
      .replace('#include <color_fragment>',`#include <color_fragment>
      {float rr=length(vOp.yz),u=atan(vOp.z,vOp.y)*rr,w1=vOp.x*.819+u*.574,w2=vOp.x*.819-u*.574;
       float a1=abs(fract(w1/uFs)-.5),a2=abs(fract(w2/uFs)-.5),b1=abs(fract(w1/(uFs*.37)+.3)-.5),b2=abs(fract(w2/(uFs*.37)+.6)-.5);
       float l=max(1.-smoothstep(.02,.1,a1),1.-smoothstep(.02,.1,a2)),f=max(1.-smoothstep(.0,.06,b1),1.-smoothstep(.0,.06,b2));
       float mo=.5+.5*sin(w1*.9/uFs)*sin(w2*1.3/uFs);
       diffuseColor.rgb*=mix(.9,1.0,mo)*(1.+.16*l+.06*f);}`)};
  const k=m.customProgramCacheKey;m.customProgramCacheKey=()=>k()+'fib';return m}
export function waterView(c2){const v=new View(c2,1.15,.42,.47,.5,.98);const cache=new Map();
  const matFor=(c,kind,cutc)=>{const h=(c[0]<<16)|(c[1]<<8)|c[2],key=h+kind;if(cache.has(key))return cache.get(key);
    const f=kind==='gk'?[0,.82,0]:WM[kind]||WM.pe,lt=c.map(v=>Math.round(v+(255-v)*.42)),m=(kind==='grp'||kind==='fib'||kind==='sl'?fibre:x=>x)(cut(phy(new Color(`rgb(${c[0]},${c[1]},${c[2]})`),f[0],f[1],{clearcoat:f[2],clearcoatRoughness:.4}),(lt[0]<<16)|(lt[1]<<8)|lt[2],6));
    cache.set(key,m);return m};
  return{get ok(){return v.ok},
    build(m,cutOn,kind){v.clear();v.cut=cutOn;const G=new Group(),k=1/m.rad;
      if(kind==='grp')FIB.value=Math.max(6,m.R*.075);
      for(const p of m.P){const st=p.st,pr=[];for(const s of st)pr.push([s[0],s[2]]);for(let i=st.length-1;i>=0;i--)pr.push([st[i][0],st[i][1]]);
        const clean=pr.filter((q,i)=>i===0||q[0]!==pr[i-1][0]||q[1]!==pr[i-1][1]);
        const gk=p.c[0]<40&&p.c[1]<40&&p.c[2]<40&&kind!=='pe';
        G.add(mesh(lathe(clean,'x',kind==='grp'?160:96),matFor(p.c,gk?'gk':p.k||kind,p.cut)));
        if(p.stripe){const sm=cut(phy(new Color(`rgb(${p.stripe})`),0,.45,{clearcoat:.2}),0x3d8bff,6),op=st.map(s=>[s[0],s[2]*1.004+.02]);
          for(let q=0;q<4;q++)G.add(mesh(lathe(op,'x',6,{open:true,flip:true,p0:(24+90*q)*PI/180,pl:12*PI/180}),sm,false))}}
      G.scale.setScalar(k);v.root.add(G);G.updateMatrixWorld(true);v.fit(new Box3().setFromObject(G));v.ok=true},
    draw(st){v.draw(st)}}}

/* ---------- weld test: the coupon, root and fill passes, and the cap the player laid, in mm ----------
   x runs along the weld (-14 to 164, tabs included), y is up with the plate top at 0, z is across the joint.
   A movable section plane cuts the coupon; the cut faces are painted like an etched macro: light base metal,
   a darker heat-affected band along the fusion line, and darker weld metal with columnar grain.
   play() lays the root, the fill and then the player's own cap, with the rod, arc glow and sparks. */
const WG={gy:6.1,rf:1.2,rd:6.4,T:8};
const bevZ=y=>WG.rf+(WG.gy-WG.rf)*(y+WG.rd)/WG.rd;          /* groove half-width at height y (bevel part) */
const baseY=z=>{const a=Math.abs(z),zb=bevZ(-1);return a>=WG.gy?0:a>=zb?-(WG.gy-a)*WG.rd/(WG.gy-WG.rf):-1-.15*(1-(a/zb)**2)};
const GLSL=`varying vec3 vLp;
float wh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y);}
float sgD(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h);}
float fusD(vec2 p){return min(sgD(p,vec2(1.2,-8.),vec2(1.2,-6.4)),sgD(p,vec2(1.2,-6.4),vec2(6.1,0.)));}
uniform float uCo,uCw,uCh,uKt,uPx,uK,uGx,uSx;varying vec3 vWp;
/* what lies at point p (mm) of the section: 0 nothing, 1 plate, 2 root, 3 fill, 4 cap */
float hwY(float y){return y>=-6.4?1.2+4.9*(y+6.4)/6.4:1.2;}
float rootT(float z){float u=z/2.425;return -4.8-.25*max(0.,1.-u*u);}
float fillT(float z){float u=z/5.334;return -1.-.15*max(0.,1.-u*u);}
float what(vec3 p){float az=abs(p.z),y=p.y;if(az>35.||y>8.||y<-9.)return 0.;
  float t=(p.z-uCo)/max(uCw,.01),ct=abs(t)<1.?uCh*pow(max(0.,1.-t*t),.65):-99.;
  if(y<=0.&&y>=-8.){float hw=hwY(y);if(az>=hw)return 1.;if(y<rootT(p.z))return 2.;if(y<fillT(p.z))return 3.;return (abs(t)<1.&&y<max(ct,0.))?4.:0.;}
  if(y<-8.){float u=az/2.4;return (u<1.&&y>-8.-.75*pow(max(0.,1.-u*u),.6))?2.:0.;}
  return y<ct?4.:0.;}
vec3 secC(vec3 p,float w){float az=abs(p.z),y=p.y;
  if(w<1.5){vec2 q=vec2(az,y);float d=fusD(q);if(y>-2.2&&abs(p.z-uCo)<uCw+.6)d=min(d,max(0.,-y));
    vec3 c=vec3(.80,.80,.78)*(.95+.05*vn(p.zy*2.5));c=mix(c,vec3(.34,.30,.26),pow(1.-smoothstep(0.,3.,d),.8)*.92);return c*mix(.35,1.,smoothstep(0.,.14,d));}
  vec2 o=w<2.5?vec2(0.,-11.):w<3.5?vec2(0.,-8.5):vec2(uCo,-5.5);float b=w<2.5?.44:w<3.5?.50:.57;
  vec2 q=p.zy-o;float an=atan(q.y,q.x);float st=.93+.07*sin(an*46.+vn(vec2(an*9.,length(q)*1.3))*7.)*(.6+.4*vn(p.zy*1.7));vec3 c=vec3(b,b*.99,b*.97)*st*(.94+.06*vn(p.zy*5.));
  float e=min(abs(y-rootT(p.z)),abs(y-fillT(p.z)));if(y<=0.&&y>-8.){c*=mix(.62,1.,smoothstep(0.,.1,e));c*=mix(.45,1.,smoothstep(0.,.12,abs(az-hwY(y))));}
  return c;}`;
function wShader(m,kind,col,px){m.side=DoubleSide;m.userData.px=px={value:1e5};
  m.onBeforeCompile=s=>{s.uniforms.uCo=WU.co;s.uniforms.uCw=WU.cw;s.uniforms.uKt=WU.kt;s.uniforms.uPx=px;s.uniforms.uK=WU.k;s.uniforms.uGx=WU.gx;s.uniforms.uSx=WU.sx;s.uniforms.uCh=WU.ch;s.uniforms.uC={value:new Vector3(...col)};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLp;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLp=position;vWp=(modelMatrix*vec4(position,1.)).xyz;');
    let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+GLSL+'\nuniform vec3 uC;');
    if(kind==='plate')f=f.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      float az=abs(vLp.z);bool top=vLp.y>-.02;
      float gz=16.+2.4*(vn(vec2(vLp.x*.12,vLp.z>0.?7.:2.))-.5)+.5*(vn(vLp.xz*1.3)-.5);float grd=top?1.-smoothstep(gz-.35,gz+.35,az):(vLp.y<-.02&&az<6.2&&vLp.y>-6.5?1.:0.);
      vec3 mill=vec3(.05,.053,.06)*(.75+.5*vn(vLp.xz*.9))*(.88+.24*vn(vLp.xz*5.));
      float stc=vn(vec2(vLp.x*.6+vLp.z*.35,vLp.z*9.-vLp.x*.5))*.6+vn(vec2(vLp.x*.5-vLp.z*.3,vLp.z*11.+vLp.x*.4))*.4;
      vec3 gr=vec3(.27,.28,.29)*(.8+.34*stc);
      diffuseColor.rgb=mix(mill,gr,grd);roughnessFactor=mix(.86,.48+.16*stc,grd);
      if(top){float d=abs(vLp.z-uCo)-uCw;float k=max(.4,uKt);
        vec3 t1=vec3(1.,.78,.45),t2=vec3(.75,.48,.32),t3=vec3(.55,.42,.7),t4=vec3(.42,.55,.85);
        vec3 tc=d<1.2*k?mix(t1,t2,d/(1.2*k)):d<2.4*k?mix(t2,t3,(d-1.2*k)/(1.2*k)):mix(t3,t4,clamp((d-2.4*k)/(1.4*k),0.,1.));
        float a=d<0.?0.:(1.-smoothstep(2.8*k,4.6*k,d))*.55;diffuseColor.rgb*=mix(vec3(1.),tc,a);}`)
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=(abs(vLp.z)<15.&&vLp.y>-6.5)?.9:.25;');
    const pre=`vec3 rd=vWp-cameraPosition;float tq=(uPx-cameraPosition.x)/rd.x;vec3 pw=cameraPosition+rd*tq;vec3 pm=vec3((pw.x-uGx)/uK,pw.y/uK,pw.z/uK);`;
    const cutc=pre+(kind==='plate'?`vec2 q=vec2(abs(pm.z),pm.y);float d=fusD(q);
        float dc=(pm.y>-2.2&&abs(pm.z-uCo)<uCw+1.)?max(0.,-pm.y):99.;d=min(d,dc);
        vec3 c=vec3(.78,.78,.76)*(.95+.05*vn(pm.zy*2.5));c=mix(c,vec3(.52,.48,.44),(1.-smoothstep(.15,2.4,d))*.85);c*=mix(.4,1.,smoothstep(.0,.16,d));`
      :`vec2 q=pm.zy-uC.xy;float an=atan(q.y,q.x);float st=.9+.1*sin(an*16.+vn(vec2(an*6.,length(q)*.8))*5.);
        vec3 c=vec3(uC.z)*st*(.95+.05*vn(pm.zy*4.));`);
    const glob=`vec3 rs=vWp-cameraPosition;float ts=(uSx-cameraPosition.x)/rs.x;vec3 ps=cameraPosition+rs*ts;ps=vec3((ps.x-uGx)/uK,ps.y/uK,ps.z/uK);float wq=what(ps);`;
    f=f.replace('#include <dithering_fragment>',`#include <dithering_fragment>\nbool done=false;if(uSx<1e4&&cameraPosition.x>uSx){${glob}if(wq>.5){gl_FragColor=vec4(secC(ps,wq),1.);done=true;}}\nif(!done&&!gl_FrontFacing){${cutc}gl_FragColor=vec4(c,1.);}`);
    s.fragmentShader=f};
  m.customProgramCacheKey=()=>'weld'+kind+col.join('_');return m}
const WU={co:{value:0},cw:{value:7},ch:{value:2},kt:{value:1},k:{value:1},gx:{value:0},sx:{value:1e5}};
function extrudeX(pts,x0,x1){const sh=new Shape();pts.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));
  const g=new ExtrudeGeometry(sh,{depth:x1-x0,bevelEnabled:false,curveSegments:1});g.rotateY(-PI/2);g.translate(x1,0,0);return g}
/* the cap the player laid: a closed height-field solid per run of welded segments, with ripples and an end crater */
function capRuns(sg){const M=23,runs=[],out=[];let a=-1;
  for(let i=0;i<=sg.length;i++){const ok=i<sg.length&&sg[i];if(ok&&a<0)a=i;if(!ok&&a>=0){runs.push([a,i-1]);a=-1}}
  for(const[a,b]of runs){const x0=a*.5-14,x1=b*.5-14+.5,n=Math.max(2,Math.round((x1-x0)/.125)),pos=[],idx=[],at=x=>{const f=Math.min(b,Math.max(a,(x+14)/.5-.5)),i=Math.floor(f),j=Math.min(b,i+1),t=f-i,p=sg[i],q=sg[j];return p.map((v,k)=>typeof v==='number'?v+(q[k]-v)*t:v)};
    let ph=0;const top=[],bot=[];
    for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,s=at(x),[off,w0,h0,,,,,S]=s,r=.35*w0,f=Math.sqrt(Math.min(1,Math.min(x-x0,x1-x)/r)),w=w0*(.35+.65*f),h=h0*Math.max(.15,f);
      const pit=.55+.75*S/150;ph+=(x1-x0)/n/pit;const amp=.05+.05*Math.min(1,S/200);
      for(let j=0;j<M;j++){const t=-1+2*j/(M-1),z=off+t*w/2,e=1-t*t,yb=baseY(z);
        const sh=(ph+.3*w*e/pit)%1,tri=(sh<0?sh+1:sh)<.8?((sh<0?sh+1:sh)/.8):(1-(sh<0?sh+1:sh))/.2;
        let y=h*Math.pow(e,.65)+amp*Math.pow(e,.4)*(tri-.5)*(f>.5?1:f*2);
        const dc=x1-x-.3*w0;if(x1-x<.6*w0){const R=.3*w0,q=1-(dc*dc)/(R*R)-t*t;if(q>0)y-=.35*Math.max(h0,.6)*q}
        y=Math.max(y,yb+.04);top.push([x,y,z]);bot.push([x,yb,z])}}
    const T=k=>k*M,push=(arr)=>{const o=pos.length/3;for(const p of arr)pos.push(p[0],p[1],p[2]);return o};
    const oT=push(top),oB=push(bot);
    for(let k=0;k<n;k++)for(let j=0;j<M-1;j++){const p=T(k)+j,q=T(k+1)+j;idx.push(oT+p,oT+p+1,oT+q,oT+p+1,oT+q+1,oT+q,oB+p,oB+q,oB+p+1,oB+p+1,oB+q,oB+q+1)}
    const wall=(j,sgn)=>{const o=pos.length/3;for(let k=0;k<=n;k++){const t=top[T(k)+j],u=bot[T(k)+j];pos.push(...t,...u)}
      for(let k=0;k<n;k++){const A=o+2*k,B=A+1,C=A+2,D=A+3;if(sgn<0)idx.push(A,C,B,C,D,B);else idx.push(A,B,C,C,B,D)}};
    wall(0,-1);wall(M-1,1);
    const end=(k,sgn)=>{const o=pos.length/3;for(let j=0;j<M;j++){pos.push(...top[T(k)+j],...bot[T(k)+j])}
      for(let j=0;j<M-1;j++){const A=o+2*j,B=A+1,C=A+2,D=A+3;if(sgn<0)idx.push(A,B,C,C,B,D);else idx.push(A,C,B,C,D,B)}};
    end(0,-1);end(n,1);
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('uv',new Float32BufferAttribute(new Array(pos.length/3*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();out.push(g)}
  return out}
const glowTex=(()=>{let t=null;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(220,235,255,.95)');g.addColorStop(.3,'rgba(255,190,90,.55)');g.addColorStop(.6,'rgba(255,120,30,.16)');g.addColorStop(1,'rgba(255,90,0,0)');
  x.fillStyle=g;x.fillRect(0,0,128,128);t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t}})();
function numTex(n){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#d12b1f';x.beginPath();x.arc(32,32,30,0,7);x.fill();
  x.fillStyle='#fff';x.font='700 40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(n),32,34);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t}
export function weldView(c2){const v=new View(c2,1.7,.46,.5,.95,1.05);v.cut=true;
  const K=4/178,xw=x=>(x-75)*K,SEC0=new Plane(new Vector3(-1,0,0),1e5),SEC=SEC0,GR=[0,1,2].map(()=>new Plane(new Vector3(-1,0,0),1e5));
  const M={plate:wShader(std('#8a9099',.6,.55),'plate',[0,0,0]),tab:wShader(std('#6f757d',.5,.62),'plate',[0,0,0]),
    root:wShader(std('#6d7076',.75,.55),'weld',[0,-6.4,.42]),fill:wShader(std('#777a80',.78,.5),'weld',[0,-3,.47]),cap:wShader(std('#8c929a',.92,.4),'weld',[0,-.5,.53]),
    under:new MeshBasicMaterial({color:'#15181c'}),rod:std('#b8ab8e',0,.85),core:std('#9aa0a7',.9,.3),hold:std('#1c1f23',.2,.6),ring:new MeshBasicMaterial({color:'#e0362a',clippingPlanes:[SEC0]}),
    pool:new MeshBasicMaterial({color:'#ffc46b'}),spat:std('#5d6268',.8,.5),pore:new MeshBasicMaterial({color:'#0a0c0f'})};
  M.plate.clippingPlanes=M.tab.clippingPlanes=[SEC];M.root.clippingPlanes=[SEC,GR[0]];M.fill.clippingPlanes=[SEC,GR[1]];M.cap.clippingPlanes=M.under.clippingPlanes=M.spat.clippingPlanes=M.pore.clippingPlanes=[SEC,GR[2]];
  const G=new Group();G.scale.setScalar(K);G.position.x=-75*K;v.root.add(G);WU.k.value=K;WU.gx.value=-75*K;
  const pxs=()=>{const c=SEC.constant;M.plate.userData.px.value=M.tab.userData.px.value=c;M.root.userData.px.value=Math.min(c,GR[0].constant);M.fill.userData.px.value=Math.min(c,GR[1].constant);M.cap.userData.px.value=Math.min(c,GR[2].constant)};
  /* the rod, the glow and the sparks, built once and moved by tick() */
  const rod=new Group(),rl=70;rod.add(mesh(new CylinderGeometry(2.65,2.65,rl,24).translate(0,1.6+rl/2,0),M.rod));rod.add(mesh(new CylinderGeometry(1.6,1.45,1.6,16).translate(0,.8,0),M.core));
  const hold=mesh(new CylinderGeometry(5,5,26,20).translate(0,rl+14,0),M.hold);rod.add(hold);rod.rotation.z=-15*PI/180;rod.visible=false;G.add(rod);
  const glow=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:glowTex(),transparent:true,depthWrite:false,depthTest:false,blending:2}));glow.renderOrder=9;glow.visible=false;v.s.add(glow);
  const pool=new Mesh(new SphereGeometry(1,20,12),M.pool);pool.visible=false;G.add(pool);
  const NS=90,sp=new Float32Array(NS*3),sv=new Float32Array(NS*3),sl=new Float32Array(NS);const sG=new BufferGeometry();sG.setAttribute('position',new BufferAttribute(sp,3));
  const spk=new Points(sG,new PointsMaterial({color:'#ffb04a',size:.022,transparent:true,depthWrite:false,blending:2}));spk.frustumCulled=false;spk.visible=false;v.s.add(spk);
  let parts=null,spec=null,A=null,onStep=null,secX=75,secOn=true;
  let fc=null,fr=1;const frame=()=>{if(!fc)return;if(secOn&&!A){v.c.set(xw(secX),-4*K,0);v.rad=24*K}else{v.c.copy(fc);v.rad=fr}};
  const setSec=()=>{SEC.constant=secOn?xw(secX):1e5;WU.sx.value=SEC.constant;frame();pxs();const s=spec&&spec.seg[Math.round((secX+14)/.5)];WU.co.value=s?s[0]:0;WU.cw.value=s?s[1]/2:.01;WU.ch.value=s?s[2]:0};
  function build(s,cutOn){spec=s;secOn=cutOn;for(const o of[...G.children])if(o!==rod&&o!==pool)G.remove(o);
    const L=-14,R=164,gy=WG.gy,P=35,left=[[-P,0],[-gy,0],[-WG.rf,-WG.rd],[-WG.rf,-WG.T],[-P,-WG.T]],right=left.map(([z,y])=>[-z,y]).reverse();
    for(const[x0,x1,m]of[[L,-.2,M.tab],[0,150,M.plate],[150.2,R,M.tab]])for(const sh of[left,right])G.add(mesh(extrudeX(sh,x0,x1),m));
    const zb=y=>bevZ(y),bul=[];for(let i=0;i<=12;i++){const z=-2.4+4.8*i/12;bul.push([z,-8-.75*Math.pow(1-(z/2.4)**2,.6)])}
    const rt=[];for(let i=0;i<=8;i++){const t=-1+2*i/8;rt.push([zb(-4.8)*t,-4.8-.25*(1-t*t)])}
    const root=[...bul,[2.4,-8],[WG.rf,-8],[WG.rf,-WG.rd],[zb(-4.8),-4.8],...rt.slice(1,-1).reverse(),[-zb(-4.8),-4.8],[-WG.rf,-WG.rd],[-WG.rf,-8]];
    const ft=[];for(let i=0;i<=10;i++){const t=-1+2*i/10;ft.push([zb(-1)*t,baseY(zb(-1)*t*.999)])}
    const fill=[...rt.slice(1,-1),[zb(-4.8),-4.8],[zb(-1),-1],...ft.slice(1,-1).reverse(),[-zb(-1),-1],[-zb(-4.8),-4.8]];
    G.add(mesh(extrudeX(root,L,R),M.root));G.add(mesh(extrudeX(fill,L,R),M.fill));
    for(const g of capRuns(s.seg))G.add(mesh(g,M.cap));
    /* undercut: a dark groove line along the toe; spatter balls and pores where they happened */
    const ug=[],sb=[],pr=[];let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
    s.seg.forEach((g,i)=>{if(!g)return;const x=i*.5-14,[off,w,h,u,us,spt,por]=g;
      if(u>.25)for(const sgn of[-1,1]){if(us&&us!==sgn)continue;const z=off+sgn*(w/2+u*.45);ug.push(new BoxGeometry(.5,.05,Math.min(1.6,Math.max(.25,u*.9))).translate(x+.25,.03,off+sgn*(w/2+Math.min(1.6,Math.max(.25,u*.9))/2)))}
      if(spt)for(let n=0;n<2;n++){const r=.25+rnd()*.4;sb.push(new SphereGeometry(r,8,6).scale(1,.6,1).translate(x+rnd()*.5,r*.3,off+(rnd()<.5?-1:1)*(w/2+1+rnd()*7)))}
      if(por&&rnd()<.6){const z=off+(rnd()-.5)*w*.5,t=(z-off)/(w/2);pr.push(new SphereGeometry(.3+rnd()*.35,8,6).scale(1,.35,1).translate(x+rnd()*.5,h*Math.pow(Math.max(0,1-t*t),.65)+.02,z))}});
    if(ug.length)G.add(mesh(mergeGeometries(ug),M.under,false));if(sb.length)G.add(mesh(mergeGeometries(sb),M.spat));if(pr.length)G.add(mesh(mergeGeometries(pr),M.pore,false));
    for(const m of s.marks||[]){const r=new Mesh(new TorusGeometry(6,.35,8,40),M.ring);r.rotation.x=-PI/2;r.position.set(m.x,1.2,m.y);G.add(r);
      const nb=new Mesh(new PlaneGeometry(4.2,4.2),new MeshBasicMaterial({map:numTex(m.n),transparent:true,clippingPlanes:[SEC]}));nb.rotation.x=-PI/2;nb.position.set(m.x+6.5,1.4,m.y-6.5);G.add(nb)}
    WU.kt.value=(s.hi||1.15)/1.15;if(s.sx!=null)secX=s.sx;
    G.updateMatrixWorld(true);v.fit(new Box3().setFromObject(G).expandByPoint(new Vector3(0,.5,0)));fc=v.c.clone();fr=v.rad;setSec();v.ok=true}
  /* the timeline: joint, root, fill, then the player's cap with their own speeds and stops, then the section slides in */
  function play(cb){if(!spec)return;onStep=cb;const sg=spec.seg,ct=[0];for(let i=0;i<sg.length;i++)ct.push(ct[i]+(sg[i]?.5/Math.max(40,sg[i][7]):.5/900));
    const k=7/ct[ct.length-1];A={t0:performance.now(),ct:ct.map(c=>c*k),step:-1,secFrom:164};secOn=false;GR.forEach(p=>p.constant=-1e5);setSec();frame()}
  const D=[1.6,4.2,.7,4.2,.7,7,2.2];const T=D.reduce((a,b,i)=>(a.push((a[i-1]||0)+b),a),[]);
  function tick(now){if(!A)return false;const t=(now-A.t0)/1000;let ph=T.findIndex(e=>t<e);if(ph<0){A=null;rod.visible=glow.visible=pool.visible=spk.visible=false;GR.forEach(p=>p.constant=1e5);secOn=true;secX=spec.focus;setSec();onStep&&onStep(6);return true}
    if(ph!==A.step){A.step=ph;onStep&&onStep(ph)}
    const u=(t-(T[ph-1]||0))/D[ph];let tip=null,z=0,yT=0,on=false,big=1;
    if(ph===1||ph===3){const P=ph===1?0:1;tip=-14+178*u;GR[P].constant=xw(tip);on=true;yT=P?-1.1:-4.9;big=P?.85:.6}
    else if(ph===5){let i=0;const tt=u*A.ct[A.ct.length-1];while(i<A.ct.length-2&&A.ct[i+1]<tt)i++;tip=i*.5-14+.5*Math.min(1,(tt-A.ct[i])/Math.max(1e-6,A.ct[i+1]-A.ct[i]));
      GR[2].constant=xw(tip);const s=spec.seg[i];on=!!s;const ls=spec.seg.slice(0,i+1).reverse().find(Boolean);z=s?s[0]:ls?ls[0]:0;yT=s?Math.max(0,s[2]):.5}
    else if(ph===6){secOn=true;secX=164+(spec.focus-164)*Math.min(1,u*1.3);setSec()}
    if(ph===2)GR[0].constant=1e5;if(ph===4)GR[1].constant=1e5;pxs();
    rod.visible=tip!=null;spk.visible=glow.visible=pool.visible=on&&tip!=null;
    if(tip!=null){const fl=.75+.25*Math.sin(now*.05)*Math.sin(now*.031);rod.position.set(tip,yT+2.6,z);rod.children[0].scale.y=1;
      pool.position.set(tip-2,yT+.15,z);pool.scale.set(3.2,.5,4.2*big);
      const wp=new Vector3(tip,yT+1.2,z).applyMatrix4(G.matrixWorld);glow.position.copy(wp);glow.quaternion.copy(v.cam.quaternion);glow.scale.setScalar((on?.55:0)*fl*big+.05);
      for(let n=0;n<NS;n++){if(sl[n]<=0&&on&&Math.random()<.35){sl[n]=.4+Math.random()*.5;sp[3*n]=wp.x;sp[3*n+1]=wp.y;sp[3*n+2]=wp.z;const a=Math.random()*TAU,e=.4+Math.random()*1.1;sv[3*n]=Math.cos(a)*e*.9;sv[3*n+1]=.6+Math.random()*1.4;sv[3*n+2]=Math.sin(a)*e*.9}
        if(sl[n]>0){sl[n]-=.016;sp[3*n]+=sv[3*n]*.016;sp[3*n+1]+=sv[3*n+1]*.016;sp[3*n+2]+=sv[3*n+2]*.016;sv[3*n+1]-=3*.016;if(sp[3*n+1]<v.floor.position.y)sl[n]=0}else sp[3*n+1]=-1e3}
      sG.attributes.position.needsUpdate=true}
    return true}
  return{get ok(){return v.ok},get busy(){return!!A},build,draw(st){v.draw(st)},tick,play,
    stop(){if(!A)return;A=null;rod.visible=glow.visible=pool.visible=spk.visible=false;GR.forEach(p=>p.constant=1e5);secOn=true;setSec()},
    sec(x,on){secX=x;secOn=on;if(!A)setSec()}}}

/* ---------- hot tap: run pipe, fitting, branch flange, valve, adapter and tapping machine; the cut is driven by setU(u) ----------
   Pipe, fitting, flange, cutter, pilot and travel come from the page in mm, to scale; the valve and machine bodies are typical proportions. */
export function hotView(c2){const v=new View(c2,.9,.7,.5,.85,1.04),M=partMats();
  const paint=(c,m=.25,r=.5)=>cut(phy(c,m,r,{clearcoat:.5,clearcoatRoughness:.3}),0xf08a3c,14);
  const MV=paint('#3d5a80'),MM=paint('#d9a521',.2,.45),MG=cut(std('#2b2f35',.6,.45),0x6b7078,14),MC=cut(phy('#c8ccd2',1,.18),0xf08a3c,14),
    MK=cut(std('#ffb020',.3,.4,{emissive:'#7a4a00',emissiveIntensity:0}),0xffd27a,14),MS=cut(std('#2e333a',.75,.45),0x6b7078,14),MH=cut(std('#e8eef6',.9,.25),0xc9d3df,14);
  let G=null,mv=null,mach=null,S=null,U=.65;
  const add=(P,g,m,cast=true)=>{const o=mesh(g,m,cast);P.add(o);return o};
  /* subtract one solid at a time: overlapping cutters merged into one brush are not a valid solid */
  const cs=(A,subs,inter=null)=>{let g=csg(A,[],inter);for(const q of subs)g=csg([g],[q]);return g};
  /* a flange laid on the y axis: face at yf, hub running down (dir -1) or up (dir +1) */
  const flgY=(f,yf,dir)=>lathe(flangeProfile(f).map(([a,r])=>[yf+dir*a,r]),'y',96,{smooth:20});
  const disc=(yb,yt,ro,ri)=>lathe(tube(yb,yt,ri,ro),'y',96);
  function studs(P,f,y0,y1){const gs=[];const hx=f.db*.95;
    for(const[x,z]of ring(f.nb,f.W/2)){gs.push(cylY(f.db/2,y0-f.db*1.2,y1+f.db*1.2,x,z,12));
      for(const y of[y0-f.db*.5,y1+f.db*.5])gs.push(new CylinderGeometry(hx,hx,f.db*.9,6).translate(x,y,z))}
    add(P,merge(gs),MS)}
  function build(s,cutOn){v.clear();v.cut=cutOn;S=s;G=new Group();
    const ro=s.D/2,ri=ro-s.t,Rb=s.Db/2,rbi=Rb-s.tb,r=s.d/2,f=s.fl,O=f.O/2,L=Math.max(3.2*s.D,s.D+5*s.Db,420);
    /* run pipe with the hole, and the coupon as its own piece */
    const pipeG=csg([cylX(ro,-L/2,L/2,0,0,128)],[cylX(ri,-L/2-1,L/2+1,0,0,128)]);
    add(G,csg([pipeG],[cylY(r+.6,0,ro+20,0,0,96)]),M.pipe);
    /* medium in the bore */
    add(G,cylX(ri*.985,-L/2+2,L/2-2,0,0,64),std('#2f6fbf',0,.3,{transparent:true,opacity:.22,depthWrite:false,clippingPlanes:CLIP,clipIntersection:true}),false);
    /* fitting */
    let yN;
    if(s.f==='tee'){const ts=Math.max(s.t,s.tb,6)*1.15,Rs=ro+ts,Ls=Math.min(L*.8,Math.max(2*s.Db,s.Db+150));yN=Rs+Math.max(.35*s.Db,60);
      add(G,cs([cylX(Rs,-Ls/2,Ls/2,0,0,128),cylY(Rb,0,yN,0,0,96)],[cylX(ro,-Ls/2-1,Ls/2+1,0,0,128),cylY(rbi,0,yN+1,0,0,96)]),M.steel);
      const w=Math.max(4,ts*.8);for(const sx of[-1,1])add(G,lathe([[sx*Ls/2,ro],[sx*(Ls/2+w),ro],[sx*Ls/2,ro+w]],'x',128),M.weld);
      for(const sz of[-1,1])add(G,box([0,0,sz*Rs],[Ls/2,w*.45,w*.45]),M.weld)}
    else if(s.f==='olet'){yN=ro+Math.max(.6*s.Db,50);const h0=ro*.5;
      add(G,cs([lathe([[h0,0],[h0,Rb*1.45],[ro+.25*(yN-ro),Rb*1.3],[yN-.2*s.Db,Rb*1.08],[yN,Rb],[yN,0]],'y',96)],[cylX(ro,-L,L,0,0,128),cylY(rbi,h0-1,yN+1,0,0,96)]),M.forged)}
    else{yN=ro+Math.max(.5*s.Db,60);const tp=Math.max(s.t,6);
      add(G,cs([cylY(Rb,0,yN,0,0,96)],[cylX(ro-.5,-L,L,0,0,128),cylY(rbi,0,yN+1,0,0,96)]),M.pipe);
      add(G,cs([cylY(Rb*1.8,0,ro+tp,0,0,96)],[cylX(ro,-L,L,0,0,128),cylY(Rb,0,ro+tp+1,0,0,96)],cylX(ro+tp,-L,L,0,0,128)),M.steel)}
    /* branch weld-neck flange, face up */
    const fn=Object.assign({},f,{type:'WN',face:'RF',bore:2*rbi,D:s.Db,t:s.tb,inc:false}),yF=yN+fn.Y+fn.rfh;
    add(G,csg([flgY(fn,yF,-1)],ring(f.nb,f.W/2).map(([x,z])=>cylY(f.dh/2,yF-fn.tf-fn.rfh-1,yF+1,x,z,16))),M.forged);
    const g=3,gk=(y,P=G)=>add(P,disc(y,y+g,f.R/2,rbi+2),M.gasket);gk(yF);
    /* gate valve: bore vertical, bonnet out along -x */
    const yV0=yF+g,Hv=Math.max(1.25*f.O,s.Db*1.6),yV1=yV0+Hv,ft=f.tf+fn.rfh,Rv=Math.max(O*.62,rbi*1.25),yc=(yV0+yV1)/2,hb=Math.max(rbi*1.15,Hv*.18);
    const bodyG=cs([disc(yV0,yV0+ft,O,0),disc(yV1-ft,yV1,O,0),lathe(bulge(yV0+ft*.8,yV1-ft*.8,rbi*1.35,Rv,20,.55),'y',96),
        cylX(hb*1.05,-(Rv+2.4*rbi),0,yc,0,64),cylX(hb*1.35,-(Rv+2.4*rbi)-ft*.9,-(Rv+2.4*rbi),yc,0,64)],
      [cylY(rbi,yV0-1,yV1+1,0,0,96),(()=>{const x0=-(Rv+2.4*rbi)+Math.min(ft*.5,rbi*.3),x1=rbi*.6;return box([(x0+x1)/2,yc,0],[(x1-x0)/2,hb*.42,rbi*1.04])})()]);
    const V=new Group();G.add(V);
    add(V,bodyG,MV);
    const xb=-(Rv+2.4*rbi)-ft*.9,ys=yc,yk=Math.max(40,rbi*1.2);
    add(V,merge([box([xb-yk/2,ys,hb*.85],[yk/2,hb*.12,hb*.12]),box([xb-yk/2,ys,-hb*.85],[yk/2,hb*.12,hb*.12]),cylX(hb*.16,xb-yk-8,xb,ys,0,24)]),MV);
    add(V,cylX(Math.max(4,hb*.08),xb-yk-8-rbi*2.2,xb-yk-8,ys,0,16),MH);
    const hw=Math.max(O*.7,90),xw=xb-yk-8-rbi*1.6;
    add(V,merge([new TorusGeometry(hw,Math.max(5,hw*.07),12,48).rotateY(PI/2).translate(xw,ys,0),
      ...[0,1,2].map(i=>box([0,0,0],[Math.max(3,hw*.04),hw,Math.max(3,hw*.05)]).rotateX(i*PI/3).translate(xw,ys,0)),cylX(hw*.18,xw-12,xw+12,ys,0,24)]),MG);
    studs(V,f,yF-ft,yV0+ft);
    /* gate slides along x inside the bonnet */
    const gate=add(V,box([0,0,0],[rbi*1.08,hb*.38,rbi*1.02]),MC);gate.position.set(0,yc,0);
    /* adapter spool and machine: one group, lifted on before the test and off at the end */
    mach=new Group();G.add(mach);
    /* test cap: a blind flange on the branch while the fitting is pressure-tested */
    const cap=add(G,disc(yF+g,yF+g+ft,O,0),M.forged);cap.visible=false;
    gk(yV1,mach);const yA0=yV1+g,Ha=Math.max(.7*s.Db,110),yA1=yA0+Ha,ra=Math.max(f.X/2,rbi+8);
    add(mach,csg([disc(yA0,yA0+ft,O,0),disc(yA1-ft,yA1,O,0),cylY(ra,yA0,yA1,0,0,96)],[cylY(rbi,yA0-1,yA1+1,0,0,96)]),M.forged);
    /* bleed valve on the adapter */
    add(mach,merge([cylX(Math.max(4,ra*.08),ra-2,ra+Math.max(30,ra*.35),(yA0+yA1)/2,0,16),box([ra+Math.max(30,ra*.35),(yA0+yA1)/2+Math.max(10,ra*.1),0],[Math.max(4,ra*.05),Math.max(10,ra*.1),Math.max(4,ra*.05)])]),MH);
    studs(mach,f,yV1-ft,yA0+ft);gk(yA1,mach);
    /* tapping machine: lower flange, housing, gearbox, drive motor, feed tube */
    const yM0=yA1+g,lp=s.Lp,eS=Math.max(yV1+20,yc+hb*.4+lp+8),Lc=Math.max(.55*s.d,45),stroke=(eS-(ro-s.T)),Hm=stroke+Lc+lp*.3+Math.max(80,.25*f.O),
      rmi=Math.max(rbi,r+6),rmo=Math.max(rmi+Math.max(12,.12*O),O*.55),yM1=yM0+ft+Hm;
    add(mach,csg([disc(yM0,yM0+ft,O,0),cylY(rmo,yM0+ft*.5,yM1,0,0,96),disc(yM1,yM1+ft*.7,rmo*1.18,0)],[cylY(rmi,yM0-1,yM1-ft*.2,0,0,96)]),MM);
    studs(mach,f,yA1-ft,yM0+ft);
    const gb=Math.max(rmo*1.5,90),yG0=yM1+ft*.7;
    add(mach,box([0,yG0+gb*.4,0],[gb*.75,gb*.4,gb*.6]),MM);
    add(mach,cylX(gb*.32,gb*.75,gb*.75+gb*.9,yG0+gb*.42,0,48),MG);
    add(mach,cylY(Math.max(10,rmo*.25),yG0+gb*.8,yG0+gb*.8+stroke*.55,0,0,32),MH);
    /* moving parts: boring bar, cutter with teeth, pilot drill, coupon */
    mv=new Group();mach.add(mv);
    const rbar=Math.max(8,.14*r),wc=Math.max(2.5,Math.min(8,.05*s.d));
    const spin=new Group();mv.add(spin);
    add(spin,lathe([[0,r-wc],[Lc,r-wc],[Lc,0],[Lc+wc*1.4,0],[Lc+wc*1.4,r],[0,r]].map(([a,q])=>[a,q]),'y',96),MC);
    const nT=Math.max(12,Math.round(s.d/12)),tg=[];for(let i=0;i<nT;i++){const a=i*TAU/nT;tg.push(new BoxGeometry(wc*1.3,wc*1.6,Math.max(3,s.d*.05)).translate(0,-wc*.6,0).rotateY(-a).translate(r*Math.cos(a)-wc/2*Math.cos(a),0,-(r-wc/2)*Math.sin(a)))}
    add(spin,merge(tg),MC);
    add(spin,cylY(rbar,Lc,Lc+Math.max(40,yG0+gb*.8-eS-Lc),0,0,32),MH);
    const rp=Math.max(4,.07*r);add(spin,lathe([[-lp,0],[-lp+rp*1.6,rp],[Lc,rp],[Lc,0]],'y',32),MH);
    const cp=new Group();G.add(cp);
    const coup=add(cp,csg([pipeG],[],cylY(r-wc,0,ro+20,0,0,96)),MK);
    G.userData={ro,ri,eS,T:s.T,lp,Lc,yc,rbi,Rv,coup,cp,gate:null,V,cap,vlift:(yV1-yF)*1.3+Math.max(80,.4*O),lift:Math.max(.55*(yG0+gb-yV1),200)};
    const b=new Box3().setFromObject(G),k=4/Math.max(1,b.getSize(new Vector3()).length());G.scale.setScalar(k);
    G.updateMatrixWorld(true);const bb=new Box3().setFromObject(G),c=bb.getCenter(new Vector3());c.y=0;G.position.sub(c);G.updateMatrixWorld(true);
    v.root.add(G);v.fit(new Box3().setFromObject(G));v.ok=true;G.userData.gate=gate;setU(U)}
  /* u runs the page's hot tap timeline (S.tl): machine on, valve opens, test, lower, pilot, cut, coupon free, retract, valve closes, bleed, machine off */
  function setU(u){if(!G)return;const d=G.userData,rel=d.ro-d.T;U=u;
    const t=Object.assign({vo:0,w:[0,0],ftest:0},S&&S.tl?S.tl(u):{m:0,g:1,free:u>=.66,e:()=>d.eS});
    const e=t.e(d.eS,d.ro+d.lp,d.ro,rel),vy=t.vo*d.vlift;
    d.V.position.y=vy;d.V.visible=t.vo<1;mach.position.y=t.m*d.lift+vy;mach.visible=t.vo===0;
    d.cap.visible=t.ftest>0;
    const hw=Math.max(t.w[0],t.w[1]);if(M.weld.emissive){M.weld.emissive.set('#ff7a1a');M.weld.emissiveIntensity=hw*3}
    mv.children[0].position.y=e;mv.children[0].rotation.y=u*90;
    const free=t.free;d.cp.position.y=free?e-rel+t.m*d.lift:0;
    d.coup.material.emissiveIntensity=free?.6:0;d.coup.material.color.set(free?'#ffb020':'#5d6670');
    d.gate.position.x=-2.15*d.rbi*t.g}
  return{get ok(){return v.ok},build,setU,draw(st){v.draw(st)}}}

/* ---------- bolted joint in service: two weld-neck flanges, gasket and studs; a leak sprays from the gap at the rim ----------
   build(s): s = flange spec (as partView), plus leaks [{a: angle from the top, clockwise seen from +x, f: line-pressure share where it starts}],
   tone 'oil' | 'wat' | 'gas' | 'stm'. setLevel(u) raises the line pressure 0..1; tick() moves the droplets or the vapour. */
function dotTex(soft){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);
  if(soft){g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.45,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)')}
  else{g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.95)');g.addColorStop(.8,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)')}
  x.fillStyle=g;x.fillRect(0,0,64,64);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t}
export function leakView(c2){const v=new View(c2,1.25,.46,.5,.9,1.05),M=partMats();
  const add=(G,g,m,cast=true)=>{const o=mesh(g,m,cast);G.add(o);return o};
  const NP=2000,pv=new Float32Array(NP*3),pl=new Float32Array(NP),pk=new Uint16Array(NP);
  const pg=new BufferGeometry();pg.setAttribute('position',new Float32BufferAttribute(new Float32Array(NP*3),3));const pp=pg.attributes.position.array;
  const drop=new PointsMaterial({size:.03,map:dotTex(false),transparent:true,depthWrite:false,alphaTest:.05}),vap=new PointsMaterial({size:.22,map:dotTex(true),transparent:true,depthWrite:false,opacity:.5});
  const pts=new Points(pg,drop);pts.frustumCulled=false;v.s.add(pts);
  const poolM=new MeshPhysicalMaterial({color:'#20160a',roughness:.08,metalness:0,clearcoat:1,clearcoatRoughness:.05,transparent:true,opacity:.85});
  const pool=new Mesh(new SphereGeometry(1,40,12,0,TAU,0,PI/2),poolM);pool.visible=false;v.s.add(pool);
  /* the drip: a hanging drop that swells under the joint, lets go, falls, splashes and rings the pool */
  const dropM=new MeshPhysicalMaterial({color:'#20160a',roughness:.05,clearcoat:1,clearcoatRoughness:.03,transmission:0,transparent:true,opacity:.95});
  const hang=new Mesh(new SphereGeometry(1,24,16),dropM);hang.visible=false;v.s.add(hang);const falls=[];for(let i=0;i<6;i++){const m=new Mesh(new SphereGeometry(1,16,12),dropM);m.visible=false;v.s.add(m);falls.push({m,vy:0,on:false})}
  const ringM=new MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false});const rings=[];for(let i=0;i<4;i++){const m=new Mesh(new TorusGeometry(1,.035,6,40).rotateX(PI/2),ringM.clone());m.visible=false;v.s.add(m);rings.push({m,t:9})}
  const SPN=160,spg=new BufferGeometry();spg.setAttribute('position',new Float32BufferAttribute(new Float32Array(SPN*3),3));const spp=spg.attributes.position.array,spv=new Float32Array(SPN*3),spl=new Float32Array(SPN);
  const splM=new PointsMaterial({size:.02,map:dotTex(false),transparent:true,depthWrite:false,alphaTest:.05});const spl3=new Points(spg,splM);spl3.frustumCulled=false;v.s.add(spl3);
  /* gas and steam: young puffs small and dense near the gap, old ones big and thin; a faint jet core at each leak */
  const pg2=new BufferGeometry();pg2.setAttribute('position',new Float32BufferAttribute(new Float32Array(NP*3),3));const pp2=pg2.attributes.position.array;
  const vap2=new PointsMaterial({size:.5,map:dotTex(true),transparent:true,depthWrite:false,opacity:.22});const pts2=new Points(pg2,vap2);pts2.frustumCulled=false;v.s.add(pts2);
  const jetM=new MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false});let jets=[];
  let vol=0,hr=0,hrMax=.02;
  const wetM=new MeshPhysicalMaterial({color:'#1a1006',roughness:.05,clearcoat:1,clearcoatRoughness:.05,transparent:true,opacity:0,depthWrite:false});let wets=[];
  let SV=1,G=null,S=null,K=1,lv=0,last=0,wet=0,run=false,src=[],floorY=0,g0=new Vector3(),Rr=1,Wx=.01;
  function build(s){v.clear();v.cut=false;S=s;G=new Group();for(const m of wets){v.s.remove(m);m.geometry.dispose()}wets=[];
    const f=Object.assign({},s,{type:'WN'}),gap=3,O=f.O/2,ro=f.D/2,ri=ro-f.t,ye=f.rfh+f.Y,L=Math.max(f.D*1.1,140);
    for(const sg of[1,-1]){const pr=flangeProfile(f).map(([a,r])=>[sg*(a+gap/2),r]),hl=[];
      for(const[y,z]of ring(f.nb,f.W/2))hl.push(cylX(f.dh/2,sg*(gap/2-1),sg*(gap/2+f.rfh+f.tf+1),y,z,20));
      add(G,csg([lathe(pr,'x',128,{smooth:20})],hl),flTx());
      const x0=sg*(gap/2+ye);add(G,lathe(tube(Math.min(x0,x0+sg*L),Math.max(x0,x0+sg*L),ri,ro),'x',96),M.pipe);
      add(G,lathe([[x0-sg*Math.max(2.5,f.t*.8),ro],[x0,ro+Math.max(1.2,f.t*.35)],[x0+sg*Math.max(2.5,f.t*.8),ro]],'x',72),M.weld)}
    add(G,lathe(tube(-gap/2,gap/2,f.bore/2+2,f.R/2),'x',128),M.gasket);
    if(f.R/2<O-4)add(G,lathe(tube(-gap/2+.4,gap/2-.4,f.R/2,Math.min(O-2,f.W/2-f.dh/2-1)),'x',128),std('#9aa3ad',.9,.35));
    const gs=[],x1=gap/2+f.rfh+f.tf,hx=f.db*25.4*.95/2*1.05,ln=x1+f.db*25.4*1.3;
    for(const[y,z]of ring(f.nb,f.W/2)){gs.push(cylX(f.db*25.4/2*.98,-ln,ln,y,z,14));for(const sg of[1,-1])gs.push(new CylinderGeometry(hx*1.15,hx*1.15,f.db*25.4*.95,6).rotateZ(PI/2).translate(sg*(x1+f.db*25.4*.48),y,z))}
    add(G,merge(gs),M.bolt);
    const b=new Box3().setFromObject(G);K=4/Math.max(1,b.getSize(new Vector3()).length());G.scale.setScalar(K);G.position.y=O*K*.35;G.updateMatrixWorld(true);
    g0.set(0,O*K*.35,0);v.root.add(G);const bb=new Box3().setFromObject(G);bb.min.y-=O*K*.55;v.fit(bb);floorY=v.floor.position.y;
    /* leak points on the rim, in world space; the joint's ring at the gasket gap */
    src=(s.leaks||[]).map(q=>{const y=O*Math.cos(q.a),z=O*Math.sin(q.a),p=new Vector3(0,y,z).applyMatrix4(G.matrixWorld),n=new Vector3(0,Math.cos(q.a),Math.sin(q.a));return{p,n,f:q.f,a:((q.a%TAU)+TAU)%TAU}});
    Rr=O*K*1.015;Wx=(gap/2+f.tf*.45)*K;
    /* the wet line: where the liquid has run down the rim from the leak to the bottom */
    wetM.color.set(s.tone==='oil'?'#1a1006':'#5aa8f0');wetM.opacity=0;
    if(s.tone==='oil'||s.tone==='wat')for(const q of src){const L=Math.abs(PI-q.a);if(L<.05)continue;const th0=q.a<PI?PI/2-PI:PI/2-q.a,mir=true;
      const tg=new TorusGeometry(Rr,O*K*.022,6,Math.max(8,Math.round(L*24)),L).scale(1,1,1).rotateZ(th0).rotateY(PI/2);tg.scale(1,1,1);
      const m=new Mesh(tg,wetM);m.scale.set(Wx/(O*K*.022)*.3,1,-1);m.position.y=g0.y;v.s.add(m);wets.push(m)}
    const liq=s.tone==='oil'||s.tone==='wat';pts.material=liq?drop:vap;
    drop.color.set(s.tone==='oil'?'#2a1a07':'#6fb6ff');drop.size=O*K*(s.tone==='oil'?.085:.075);vap.color.set(s.tone==='stm'?'#f4f7fa':'#c3ccd6');vap.opacity=s.tone==='stm'?.5:.3;vap.size=O*K*.75;
    poolM.color.set(s.tone==='oil'?'#1c1206':'#3d8fe0');poolM.opacity=s.tone==='oil'?.9:.45;pool.visible=false;wet=0;
    pl.fill(0);for(let i=0;i<NP;i++){pp[3*i+1]=-1e3;pp2[3*i+1]=-1e3}pg.attributes.position.needsUpdate=true;pg2.attributes.position.needsUpdate=true;lv=0;
    dropM.color.set(s.tone==='oil'?'#1e1408':'#9fd0ff');dropM.opacity=s.tone==='oil'?.96:.55;splM.color.copy(dropM.color);splM.size=O*K*.05;hrMax=O*K*.075;vol=0;hr=0;hang.visible=false;falls.forEach(f=>{f.on=false;f.m.visible=false});rings.forEach(r=>{r.t=9;r.m.visible=false});spl.fill(0);for(let i=0;i<SPN;i++)spp[3*i+1]=-1e3;
    for(const r of rings)r.m.material.color.set(s.tone==='oil'?'#6b5a3a':'#cfe8ff');
    for(const j of jets){v.s.remove(j);j.geometry.dispose()}jets=[];pts2.visible=!liq;vap2.color.copy(vap.color);vap2.size=O*K*(s.tone==='stm'?1.7:1.4);vap2.opacity=s.tone==='stm'?.42:.24;
    if(!liq)for(const q of src){const L=O*K*.9,g=new CylinderGeometry(O*K*.012,O*K*.09,L,16,1,true).translate(0,L/2,0),m=new Mesh(g,jetM);m.position.copy(q.p);m.quaternion.setFromUnitVectors(new Vector3(0,1,0),q.n);m.visible=false;v.s.add(m);jets.push(m)}
    jetM.color.set(s.tone==='stm'?'#ffffff':'#dfe6ee');v.ok=true}
  function tick(now){if(!S)return false;const dt=Math.min(.04,last?(now-last)/1000:.016);last=now;const liq=S.tone==='oil'||S.tone==='wat',R=S.O/2*K;
    /* liquid weeps out of the gap, runs round the rim under gravity and drips from the bottom (6 o'clock);
       gas and steam leave the gap as a jet at line pressure, then slow down and rise */
    const on=src.filter(q=>lv>=q.f),cy=g0.y;let born=on.length?Math.round((liq?60:240)*dt*(.3+lv)*Math.min(3,on.length)*SV):0;
    for(let i=0;i<NP;i++){if(pl[i]<=0){if(born>0){born--;const q=on[(Math.random()*on.length)|0];
          if(liq){pk[i]=1;pv[3*i]=q.a+(Math.random()-.5)*.04;pv[3*i+2]=q.a<=PI?1:-1;pv[3*i+1]=.7+Math.random()*.6;pp[3*i]=(Math.random()-.5)*Wx;pl[i]=12}
          else{const sp=2.3*R*(.5+lv)*Math.sqrt(SV)*(.8+Math.random()*.4),t=new Vector3(1,0,0),bn=new Vector3().crossVectors(q.n,t),d=q.n.clone().multiplyScalar(sp).addScaledVector(bn,(Math.random()-.5)*sp*.1).addScaledVector(t,(Math.random()-.5)*sp*.12);
            pp[3*i]=q.p.x;pp[3*i+1]=q.p.y;pp[3*i+2]=q.p.z;pv[3*i]=d.x;pv[3*i+1]=d.y;pv[3*i+2]=d.z;pk[i]=0;pl[i]=1.5+Math.random()*.7}}
        else{pp[3*i+1]=-1e3;continue}}
      pl[i]-=dt;
      if(liq&&pk[i]===1){let A=pv[3*i];const g=Math.abs(Math.sin(A));A+=pv[3*i+2]*pv[3*i+1]*(.35+1.6*g)*dt;pv[3*i]=A;
        pp[3*i+1]=cy+Rr*Math.cos(A);pp[3*i+2]=Rr*Math.sin(A);
        if(Math.cos(A)<-.996||(pv[3*i+2]>0?A>=PI:A<=PI)){pk[i]=2;pp[3*i+1]=cy-Rr-.004;pp[3*i+2]=0;pv[3*i+1]=0;pv[3*i]=pp[3*i];pl[i]=.25+Math.random()*.5}}
      else if(liq&&pk[i]===2){pp[3*i]+=(-pp[3*i])*Math.min(1,3*dt);if(pl[i]<=0){pl[i]=0;pp[3*i+1]=-1e3;vol+=1}}
      else if(liq){pv[3*i+1]-=9.8*.55*dt*(R*2.2);pp[3*i+1]+=pv[3*i+1]*dt;if(pp[3*i+1]<=floorY+.002){pl[i]=0;wet=Math.min(1,wet+.0004);pp[3*i+1]=-1e3}}
      else{const dr=Math.exp(-2.6*dt);pv[3*i]*=dr;pv[3*i+2]*=dr;pv[3*i+1]=pv[3*i+1]*dr+(S.tone==='stm'?1.1:.45)*R*dt;pp[3*i]+=pv[3*i]*dt;pp[3*i+1]+=pv[3*i+1]*dt;pp[3*i+2]+=pv[3*i+2]*dt}}
    if(!liq){/* split by age: pl counts down from about 2 s; old puffs go to the big layer */for(let i=0;i<NP;i++){const age=(2.2-pl[i]);if(pl[i]>0&&age>.55){pp2[3*i]=pp[3*i];pp2[3*i+1]=pp[3*i+1];pp2[3*i+2]=pp[3*i+2];pp[3*i+1]=-1e3}else pp2[3*i+1]=-1e3;
        if(S.tone==='stm'&&pl[i]>0&&age<.07)pp[3*i+1]=-1e3}
      pg2.attributes.position.needsUpdate=true;const fl=on.length?.12+.1*lv+Math.random()*.04:0;jetM.opacity=fl*(S.tone==='stm'?.6:1);jets.forEach((j,k)=>{j.visible=lv>=src[k].f;j.scale.set(Math.sqrt(SV),(.7+.6*lv)*Math.sqrt(SV)+Math.random()*.08,Math.sqrt(SV))})}
    if(liq){/* the hanging drop swells with what reaches the bottom, then lets go */const cy0=cy-Rr;hr=Math.min(hrMax,Math.cbrt(Math.max(0,vol))*hrMax*.32);
      if(hr>0){hang.visible=true;hang.scale.set(hr,hr*1.25,hr);hang.position.set(0,cy0-hr*1.1,0)}
      if(vol>=27/Math.max(.5,SV)&&hr>=hrMax*.96*Math.min(1,SV)){const f=falls.find(f=>!f.on);if(f){f.on=true;f.m.visible=true;f.vy=0;f.m.position.set(0,cy0-hr*1.6,0);f.m.scale.set(hr*.85,hr*1.5,hr*.85)}vol=2}
      for(const f of falls){if(!f.on)continue;f.vy-=9.8*.6*dt*(R*2.2);f.m.position.y+=f.vy*dt;f.m.scale.y=Math.min(f.m.scale.x*2.2,f.m.scale.y+dt*hrMax*2);
        if(f.m.position.y<=floorY+f.m.scale.y*.5){f.on=false;f.m.visible=false;wet=Math.min(1,wet+.012);
          let n=0;for(let i=0;i<SPN&&n<14;i++)if(spl[i]<=0){n++;const a=Math.random()*TAU,sp=R*(.25+Math.random()*.35);spp[3*i]=Math.cos(a)*hrMax;spp[3*i+1]=floorY+.003;spp[3*i+2]=Math.sin(a)*hrMax;spv[3*i]=Math.cos(a)*sp;spv[3*i+1]=R*(.5+Math.random()*.5);spv[3*i+2]=Math.sin(a)*sp;spl[i]=.6}
          const rg=rings.find(r=>r.t>=1)||rings[0];rg.t=0;rg.m.visible=true}}
      for(let i=0;i<SPN;i++){if(spl[i]<=0)continue;spl[i]-=dt;spv[3*i+1]-=9.8*.6*dt*(R*2.2);spp[3*i]+=spv[3*i]*dt;spp[3*i+1]+=spv[3*i+1]*dt;spp[3*i+2]+=spv[3*i+2]*dt;if(spp[3*i+1]<floorY||spl[i]<=0){spl[i]=0;spp[3*i+1]=-1e3}}
      spg.attributes.position.needsUpdate=true;
      for(const r of rings){if(r.t>=1){r.m.visible=false;continue}r.t+=dt*.9;const s2=R*(.08+.5*r.t);r.m.scale.set(s2,1,s2*.8);r.m.position.set(0,floorY+.002,0);r.m.material.opacity=.5*(1-r.t)}}
    if(liq&&on.length)wetM.opacity=Math.min(S.tone==='oil'?.85:.42,wetM.opacity+dt*.4);
    pg.attributes.position.needsUpdate=true;
    if(liq&&wet>0){pool.visible=true;const s2=R*(.15+.8*Math.sqrt(wet));pool.scale.set(s2,.004,s2*.8);pool.position.set(0,floorY+.001,0)}
    return true}
  return{get ok(){return v.ok},get busy(){return run},build(s){build(s)},draw(st){v.draw(st)},tick,
    setLevel(u){lv=u},setSev(k){SV=k},start(){run=true;last=0},stop(){run=false}}}

/* ---------- blinds and special flanges: a spectacle blind that swings, paddle blind and spacer, orifice flanges, long weld neck ----------
   build(s): s = flange spec (as partView) + mode 'spec' | 'pad' | 'spc' | 'ori' | 'lwn', t = blind thickness, mm.
   setU(u): spectacle only, 0 = blind across the line, 1 = swung open (spacer in the line). */
export function blindView(c2){const v=new View(c2,1.25,.44,.46,.9,1.05),M=partMats();
  const MB=std('#7a838d',.85,.36),MH=std('#c94a2a',.3,.5),MO=std('#b9c1c9',1,.2);
  const add=(G,g,m,cast=true)=>{const o=mesh(g,m,cast);G.add(o);return o};
  let G=null,S=null,FL=null,FR=null,BP=null,ST=null,Sp=0,gap=0,U=0;
  function flange(f,sg,taps,jack){const F=new Group(),ye=f.rfh+f.Y,ro=f.pod/2,ri=ro-f.wt,L=Math.max(f.D*1.1,140)*.8,hl=[];
    const pr=flangeProfile(f).map(([a,r])=>[sg*a,r]);
    for(const[y,z]of ring(f.nb,f.W/2))hl.push(cylX(f.dh/2,sg*-1,sg*(f.rfh+f.tf+1),y,z,20));
    if(taps)hl.push(cylY(f.tap/2,f.bore/2-2,f.O/2+1,sg*22,0,16));
    add(F,csg([lathe(pr,'x',128,{smooth:20})],hl),M.forged);
    add(F,lathe(tube(Math.min(sg*ye,sg*(ye+L)),Math.max(sg*ye,sg*(ye+L)),ri,ro),'x',96),M.pipe);
    add(F,lathe([[sg*(ye-Math.max(2.5,f.wt*.8)),ro],[sg*ye,ro+Math.max(1.2,f.wt*.35)],[sg*(ye+Math.max(2.5,f.wt*.8)),ro]],'x',72),M.weld);
    if(taps){add(F,cylY(f.tap*.95,f.O/2-1,f.O/2+f.tap*1.6,sg*22,0,24),M.steel);add(F,new CylinderGeometry(f.tap*1.15,f.tap*1.15,f.tap*.9,6).translate(sg*22,f.O/2+f.tap*1.6,0),M.bolt)}
    if(jack){const hx=f.db*25.4*.5;for(const a of[PI/2,-PI/2]){const y=f.W/2*Math.cos(a),z=f.W/2*Math.sin(a),x1=sg*(f.rfh+f.tf);
      add(F,cylX(f.db*25.4*.4,sg*(f.rfh-1),x1+sg*f.db*25.4*.6,y,z,14),M.bolt);add(F,new CylinderGeometry(hx*1.15,hx*1.15,f.db*25.4*.6,6).rotateZ(PI/2).translate(x1+sg*f.db*25.4*.9,y,z),M.bolt)}}
    F.position.x=sg*gap/2;return F}
  function build(s){v.clear();v.cut=false;S=s;G=new Group();const f=Object.assign({},s,{type:'WN'}),t=s.bt||10,Rb=Math.min(f.W/2-f.dh/2-1.5,f.R/2+10),hx=f.db*25.4*.95/2*1.05;
    f.pod=s.D||f.bore+8;f.wt=s.t||4;f.tap=12.7;
    if(s.mode==='lwn'){const L=228.6,X=Math.max(f.X,f.bore+2*f.wt+10);gap=0;
      const pr=[[0,f.bore/2],[0,f.R/2],[f.rfh,f.R/2],[f.rfh,f.O/2],[f.rfh+f.tf,f.O/2],[f.rfh+f.tf,X/2],[f.rfh+f.tf+L,X/2],[f.rfh+f.tf+L,f.bore/2]],hl=[];
      for(const[y,z]of ring(f.nb,f.W/2))hl.push(cylX(f.dh/2,-1,f.rfh+f.tf+1,y,z,20));
      add(G,csg([lathe(pr,'x',128,{smooth:20})],hl),M.forged);FL=FR=BP=ST=null}
    else{const ins=s.mode==='ori'?3.2:t;gap=ins+6;
      FL=flange(f,1,s.mode==='ori',false);FR=flange(f,-1,s.mode==='ori',s.mode==='ori');G.add(FL,FR);
      for(const sg of[1,-1])add(G,lathe(tube(sg*(ins/2),sg*(ins/2+3),f.bore/2+2,f.R/2),'x',96),M.gasket);
      const x1=gap/2+f.rfh+f.tf,ln=x1+f.db*25.4*1.3,P=ring(f.nb,f.W/2)[0];ST=new Group();G.add(ST);
      const sg2=[],pv=[];ring(f.nb,f.W/2).forEach(([y,z],i)=>{const A=(i===0&&s.mode==='spec')?pv:sg2;A.push(cylX(f.db*25.4/2*.98,-ln,ln,y,z,14));for(const q of[1,-1])A.push(new CylinderGeometry(hx*1.15,hx*1.15,f.db*25.4*.95,6).rotateZ(PI/2).translate(q*(x1+f.db*25.4*.48),y,z))});
      add(ST,merge(sg2),M.bolt);if(pv.length)add(G,merge(pv),M.bolt);
      BP=new Group();G.add(BP);
      /* plates as flat shapes extruded through x: shape (sx, sy) lands at y = sy, z = -sx; no CSG, so no coplanar trouble */
      const plate=(sh,th)=>new ExtrudeGeometry(sh,{depth:th,bevelEnabled:false,curveSegments:24}).rotateY(PI/2).translate(-th/2,0,0);
      const rect=(cx,cy,ux,uy,hl,hw)=>{const nx=-uy,ny=ux,sh=new Shape();sh.moveTo(cx-ux*hl-nx*hw,cy-uy*hl-ny*hw);sh.lineTo(cx+ux*hl-nx*hw,cy+uy*hl-ny*hw);sh.lineTo(cx+ux*hl+nx*hw,cy+uy*hl+ny*hw);sh.lineTo(cx-ux*hl+nx*hw,cy-uy*hl+ny*hw);sh.closePath();return sh};
      const hole=(sh,x,y,r)=>{const h=new Path();h.absarc(x,y,r,0,TAU,true);sh.holes.push(h);return sh};
      const disc=(r,th,y=0,z=0)=>cylX(r,-th/2,th/2,y,z,96),ringG=(ri,ro,th,y=0,z=0)=>lathe(tube(-th/2,th/2,ri,ro),'x',96).translate(0,y,z);
      if(s.mode==='spec'){const[py,pz]=P,len=Math.hypot(py,pz),ww=Math.max(f.dh*1.6,Rb*.45),ux=-pz/len,uy=py/len;
        const web=plate(hole(rect(-pz,py,ux,uy,len,ww/2),-pz,py,f.dh/2+.8),t*.96);
        for(const g of[disc(Rb,t),ringG(f.bore/2,Rb,t,2*py,2*pz),web]){g.translate(0,-py,-pz);add(BP,g,MB)}BP.position.set(0,py,pz)}
      else{const hw=Math.max(28,f.O*.09),h0=Rb*.85,h1=f.O/2+Math.max(45,f.O*.18),th=s.mode==='ori'?3.2:t;
        const hs=rect(0,(h0+h1)/2,0,1,(h1-h0)/2,hw/2);if(s.mode==='spc')hole(hs,0,h1-hw*.6,hw*.28);
        const body=s.mode==='spec'||s.mode==='pad'?disc(Rb,th):ringG(s.mode==='ori'?f.bore*.3:f.bore/2,Rb,th);
        for(const g of[body,plate(hs,th*.96)])add(BP,g,s.mode==='ori'?MO:MB);
        add(BP,box([0,h1-hw*.15,0],[th/2+.2,hw*.15,hw/2+.2]),MH,false)}
      Sp=t*.7+12}
    const b=new Box3().setFromObject(G);K=4/Math.max(1,b.getSize(new Vector3()).length());G.scale.setScalar(K);G.updateMatrixWorld(true);
    v.root.add(G);const bb=new Box3().setFromObject(G);bb.min.y-=f.O/2*K*.15;v.fit(bb);v.ok=true;setU(U)}
  let K=1;
  function setU(u){U=u;if(!S||S.mode!=='spec'||!FL)return;const cl=x=>Math.max(0,Math.min(1,x)),e=x=>x*x*(3-2*x),a=cl(u/.25),b=cl((u-.25)/.5),c=cl((u-.75)/.25);
    const sp=(e(a)-e(c))*Sp;FL.position.x=gap/2+sp;FR.position.x=-gap/2-sp;ST.visible=sp<Sp*.25;BP.rotation.x=PI*e(b)}
  return{get ok(){return v.ok},build(s){build(s)},setU,draw(st){v.draw(st)}}}

/* ---------- the bolting test in 3D: tap a nut, the wrench goes on and turns it, the flange closes ----------
   build(s): s = flange spec (gSpec) + db (in), nb. set(o): o = {p: stud loads 0..1, comp: 72 gasket loads, num: 'pos'|'seq', ord}.
   tighten(i, d): wrench animation on stud i, d = load added (0..1). pick(px, py): stud index under a screen point, or -1.
   Gap and tilt are drawn about 8 times larger than they are. */
let TXC={},FLTX=null;
function flTx(){if(FLTX)return FLTX;const t=texImg('img/tx-steel.webp',2);return FLTX=phy('#d9dee4',.85,.3,{map:t,roughnessMap:t,clearcoat:.3,clearcoatRoughness:.3})}
function texImg(url,rep){const k=url+rep;if(TXC[k])return TXC[k];const im=new Image(),t=new CanvasTexture(im);t.wrapS=t.wrapT=1000;t.repeat.set(rep,rep);t.colorSpace=SRGBColorSpace;im.onload=()=>{t.needsUpdate=true;t.onLoad&&t.onLoad()};im.src=url;return TXC[k]=t}
function numTex2(t,bg){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle=bg;x.beginPath();x.arc(32,32,28,0,7);x.fill();x.lineWidth=4;x.strokeStyle='rgba(255,255,255,.95)';x.stroke();
  x.fillStyle='#fff';x.font='700 32px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(t),32,34);const tx=new CanvasTexture(c);tx.colorSpace=SRGBColorSpace;return tx}
export function tightView(c2){const v=new View(c2,1.2,.47,.5,.95,1.06),M=partMats();
  const stTx=texImg('img/tx-steel.webp',2),flM=phy('#d9dee4',.85,.3,{map:stTx,clearcoat:.3,clearcoatRoughness:.3,roughnessMap:stTx}),
    nutM=std('#3b4048',.8,.4),wrM=phy('#c9ced6',1,.18,{clearcoat:.6}),gripM=std('#c0392b',.1,.55),gkM=std('#6f7680',.9,.35),gkF=std('#23262b',0,.8);
  const add=(G,g,m,cast=true)=>{const o=mesh(g,m,cast);G.add(o);return o};
  let G=null,FR=null,S=null,K=1,studs=[],nutsF=[],nutsB=[],labels=[],W=null,an=null,gap0=10,gapC=3,e=new Euler(),q=new Quaternion(),O=1,Rb=1,state={p:[],comp:null};
  const col=(m,v)=>{const c=new Color();if(v<=0)c.set('#8a929c');else c.setHSL((30+v*110)/360,.72,(.55-v*.12));m.color.copy(c)};
  function flange(sg){const f=S,g=new Group(),pr=flangeProfile(f).map(([a,r])=>[sg*(a+gap0/2),r]),hl=[];
    for(let i=0;i<f.nb;i++){const a=i*TAU/f.nb;hl.push(cylX(f.dh/2,sg*(gap0/2-1),sg*(gap0/2+f.rfh+f.tf+1),Rb*Math.cos(a),-Rb*Math.sin(a),20))}
    add(g,csg([lathe(pr,'x',128,{smooth:20})],hl),flM);
    const ye=f.rfh+f.Y,ro=f.D/2,ri=ro-f.t,L=sg>0?Math.max(f.D*.25,30):Math.max(f.D*1.1,140),x0=sg*(ye+gap0/2);
    add(g,lathe(tube(Math.min(x0,x0+sg*L),Math.max(x0,x0+sg*L),ri,ro),'x',96),M.pipe);
    add(g,lathe([[x0-sg*Math.max(2.5,f.t*.8),ro],[x0,ro+Math.max(1.2,f.t*.35)],[x0+sg*Math.max(2.5,f.t*.8),ro]],'x',72),M.weld);return g}
  function build(s){v.clear();v.cut=false;S=s;G=new Group();studs=[];nutsF=[];nutsB=[];labels=[];O=s.O/2;Rb=s.W/2;
    const f=s,d=f.db*25.4,hx=d*.95/2*1.05,x1=f.rfh+f.tf;
    /* left flange fixed at x <= -gap/2, right flange (FR) moves */
    const FL=flange(-1);G.add(FL);FR=new Group();FR.add(flange(1));G.add(FR);
    const gk=new Group();G.add(gk);add(gk,lathe(tube(-1.6,1.6,f.bore/2+2,f.R/2-1),'x',128),gkF);if(f.R/2<O-4)add(gk,lathe(tube(-1.1,1.1,f.R/2-1,Math.min(O-2,Rb-f.dh/2-1)),'x',128),gkM);S.gk=gk;
    const ln=x1*2+gap0+d*2.6;
    for(let i=0;i<f.nb;i++){const a=i*TAU/f.nb,y=Rb*Math.cos(a),z=-Rb*Math.sin(a);
      const sm=std('#8a929c',.6,.45),st=mesh(cylX(d/2*.98,-ln/2,ln/2,0,0,14),sm);st.position.set(0,y,z);G.add(st);studs.push(st);
      const nb=mesh(new CylinderGeometry(hx*1.15,hx*1.15,d*.95,6).rotateZ(PI/2),nutM);nb.position.set(-(x1+gap0/2+d*.48),y,z);G.add(nb);nutsB.push(nb);
      const nf=mesh(new CylinderGeometry(hx*1.15,hx*1.15,d*.95,6).rotateZ(PI/2),nutM.clone());nf.position.set(x1+gap0/2+d*.48,y,z);G.add(nf);nutsF.push(nf);
      const lb=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:numTex2(i+1,'#2b6de0'),transparent:true,depthTest:false}));lb.renderOrder=5;lb.position.set(x1+gap0/2+d*1.2,(Rb+d*1.9)*Math.cos(a),-(Rb+d*1.9)*Math.sin(a));lb.scale.setScalar(d*1.5);G.add(lb);labels.push(lb)}
    /* torque wrench: socket, square drive, ratchet head, handle with a red grip */
    W=new Group();const sk=new Group();W.add(sk);add(sk,lathe(tube(-d*.95,d*.5,hx*1.17,hx*1.5),'x',32),wrM);add(sk,cylX(hx*.7,d*.5,d*1.3,0,0,16),wrM);
    const hd=new Group();hd.position.x=d*1.6;W.add(hd);add(hd,cylX(hx*1.2,-d*.3,d*.5,0,0,24),wrM);add(hd,box([0,-d*3.6,0],[d*.34,d*3.6,d*.55]),wrM);add(hd,box([0,-d*8.2,0],[d*.48,d*1.4,d*.7]),gripM);
    W.userData={sk,hd};W.visible=false;G.add(W);
    const b=new Box3().setFromObject(G);K=4/Math.max(1,b.getSize(new Vector3()).length());G.scale.setScalar(K);v.root.add(G);G.updateMatrixWorld(true);
    const bb=new Box3().setFromObject(G);bb.min.y-=O*K*.4;v.fit(bb);v.ok=true;apply()}
  function apply(){if(!S)return;const p=state.p||[],n=S.nb,mean=p.length?p.reduce((a,b)=>a+b,0)/n:0;
    /* gap: loose studs leave it open; each stud pulls its side down; tilt from the first harmonic of the stud loads */
    let a1=0,b1=0;for(let i=0;i<n;i++){const a=i*TAU/n;a1+=(p[i]||0)*Math.cos(a);b1+=(p[i]||0)*Math.sin(a)}a1*=2/n;b1*=2/n;
    const g=gapC+(gap0-gapC)*(1-Math.min(1,mean*1.4));FR.position.x=g/2-gap0/2;
    /* the pulled side closes: rotate about an axis in the face; 8x exaggeration of the gap difference */
    const amp=Math.hypot(a1,b1),gd=Math.min(1.2,amp*1.3)*14,ang=gd/(2*Rb);FR.rotation.set(0,0,0);
    if(amp>1e-4){const ux=a1/amp,uz=b1/amp;/* pulled direction (y,z)=(ux,-uz): tilt so that side comes closer */const ax=new Vector3(0,uz,ux).normalize();FR.setRotationFromAxisAngle(ax,-ang)}
    S.gk.position.x=FR.position.x/2;S.gk.scale.x=Math.min(1,g/3.2);
    for(let i=0;i<n;i++){if(!studs[i])continue;col(studs[i].material,p[i]||0);const a=i*TAU/n;nutsF[i].position.x=FR.position.x+(S.rfh+S.tf)+gap0/2+S.db*25.4*.48+(FR.rotation.x||FR.rotation.y||FR.rotation.z?Math.sin(ang)*0:0)}
    const ord=state.ord,lab=state.num==='seq'&&ord?i=>ord.indexOf(i+1)+1:i=>i+1;labels.forEach((l,i)=>{const t=lab(i),on=i===state.on;if(l.userData.t!==t+'|'+on){l.material.map.dispose();l.material.map=numTex2(t,on?'#e0892f':'#2b6de0');l.userData.t=t+'|'+on}})}
  function set(o){state=Object.assign(state,o);apply()}
  function tighten(i,d){if(!S||!W||!nutsF[i])return;const a=i*TAU/S.nb,nf=nutsF[i];W.position.copy(nf.position);W.rotation.set(PI-a,0,0);W.visible=true;an={i,t0:0,d,r0:nf.rotation.x}}
  function tick(now){if(!an)return false;if(!an.t0)an.t0=now;const u=Math.min(1,(now-an.t0)/(matchMedia('(prefers-reduced-motion: reduce)').matches?200:1100)),d=S.db*25.4,nf=nutsF[an.i];
    if(!nf){an=null;W.visible=false;return false}const sm=x=>x*x*(3-2*x),inn=sm(Math.min(1,u/.25)),out=sm(Math.max(0,(u-.8)/.2)),turn=sm(Math.max(0,Math.min(1,(u-.25)/.5)));
    const base=nf.position.x;W.position.x=base+d*3*(1-inn)+d*3*out;
    const rot=turn*(.25+1.1*an.d);W.userData.hd.rotation.x=-rot;W.userData.sk.rotation.x=-rot;nf.rotation.x=an.r0-rot;
    if(u>=1){W.visible=false;an=null}return true}
  function pick(px,py){if(!S||!v.w)return -1;let best=-1,bd=40;nutsF.forEach((n,i)=>{const p=n.getWorldPosition(new Vector3()).project(v.cam),x=(p.x+1)/2*v.w,y=(1-p.y)/2*v.h,dd=Math.hypot(x-px,y-py);if(dd<bd){bd=dd;best=i}});return best}
  return{get ok(){return v.ok},get busy(){return!!an},get _W(){return W},get _N(){return nutsF},build,set,tighten,tick,pick,
    draw(st){const pi=Math.max(-1.45,Math.min(1.45,st.pitch+(st.tp||0)));e.set(pi,st.yaw+(st.ty||0),0,'XYZ');q.setFromEuler(e).invert();for(const l of labels)l.quaternion.copy(q);v.draw(st)}}}
