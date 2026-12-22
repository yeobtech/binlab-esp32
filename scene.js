function createBin(host){
 const T=THREE,scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,3,-3,.1,80)
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
 host.appendChild(renderer.domElement)
 const bin=new T.Group(),lid=new T.Group()
 scene.add(bin);bin.add(lid)
 lid.position.set(0,3.08,-.98)
 const mat=(color,roughness=.58)=>new T.MeshStandardMaterial({color,roughness})
 const shell=mat(0xf3f4ff),rim=mat(0xd6d8ee),inside=mat(0x888ba7),purple=mat(0x7861f8),edge=mat(0x5745ca),rubber=mat(0x30314a),dark=mat(0x171931),steel=mat(0xa4a8bf),ink=mat(0x6551db)
 function mesh(parent,geo,m,x,y,z){
   const o=new T.Mesh(geo,m);parent.add(o);o.position.set(x,y,z);return o
 }
 // Each ring describes a rounded rectangle. Connect rings to form a hollow shell.
 function profile(parent,rings,colors,x=0,y=0,z=0){
  const geo=new T.BufferGeometry(),vertices=[],idx=[],N=52
  rings.forEach(([h,w,d,r],i)=>{
    for(let k=0;k<4;k++){
      const cx=(k===0||k===3?1:-1)*(w/2-r),cz=(k<=1?1:-1)*(d/2-r)
      for(let j=0;j<=12;j++){
        let a=(k+j/12)*Math.PI/2
        vertices.push(cx+Math.cos(a)*r,h,cz+Math.sin(a)*r)
      }
    }
    if(i){
      for(let j=0;j<N;j++){
        let a=(i-1)*N+j,b=(i-1)*N+(j+1)%N
        idx.push(a,a+N,b,b,a+N,b+N)
      }
      geo.addGroup((i-1)*N*6,N*6,Math.min(i-1,colors.length-1))
    }
  })
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(idx)
  geo.computeVertexNormals()
  return mesh(parent,geo,colors,x,y,z)
 }
 function block(p,w,h,d,r,b,m,x,y,z){
   const rings=[[-h/2,.001,.001,.0001]]
   for(let i=0;i<=6;i++){
    let a=Math.PI*i/12,t=b*(1-Math.sin(a))
    rings.push([-h/2+b*(1-Math.cos(a)),w-2*t,d-2*t,r-t])
   }
   const bottom=rings.slice(1)
   rings.push(...bottom.reverse().map(([y,...rest])=>[-y,...rest]),[h/2,.001,.001,.0001])
   return profile(p,rings,[m],x,y,z)
 }
 function disk(p,r,len,m,x,y,z,axis='x'){
  const o=mesh(p,new T.CylinderGeometry(r,r,len,64),m,x,y,z)
  if(axis==='x')o.rotation.z=Math.PI/2
  if(axis==='z')o.rotation.x=Math.PI/2
  return o
 }
 profile(bin,[[.12,.001,.001,0],[.12,1.71,1.57,.19],[.14,1.8,1.66,.23],[.19,1.86,1.72,.26],[.25,1.88,1.74,.27],[2.72,2.23,2.06,.29],[2.95,2.26,2.09,.29],[2.96,2.07,1.90,.23],[.34,1.66,1.52,.2],[.32,.001,.001,0]],[rim,rim,shell,shell,shell,shell,rim,inside,inside])
 profile(bin,[[2.81,2.22,2.04,.28],[2.82,2.32,2.14,.29],[2.85,2.38,2.2,.32],[2.97,2.38,2.2,.32],[3,2.32,2.14,.3],[3,2.09,1.91,.23],[2.97,2.04,1.86,.22],[2.87,2.04,1.86,.22]],[rim,rim,shell,shell,shell,rim,inside])
 for(let s of [-1,1]){
   block(bin,.34,.13,.25,.07,.04,steel,s*.59,.10,.62)
   const x=s*1.01
   disk(bin,.38,.23,rubber,x,.38,-.63)
   for(let i of [-1,1]){
    let tor=mesh(bin,new T.TorusGeometry(.327,.055,16,60),rubber,x+i*.095,.38,-.63)
    tor.rotation.y=Math.PI/2
   }
   disk(bin,.255,.04,dark,x+s*.12,.38,-.63)
   disk(bin,.208,.045,rim,x+s*.14,.38,-.63)
   disk(bin,.115,.05,edge,x+s*.15,.38,-.63)
   disk(bin,.064,.03,purple,x+s*.18,.38,-.63)
   block(bin,.28,.42,.36,.09,.06,edge,s*.96,2.97,-1)
   disk(bin,.16,.32,purple,s*.97,3.08,-.98)
   disk(bin,.088,.02,steel,s*1.14,3.08,-.98)
   for(let i=0;i<3;i++){
    let rib=block(bin,.05,1.96,.075,.024,.018,shell,s*1.037,1.73,-.58+i*.18)
    rib.rotation.z=-s*.071
   }
 }
 disk(bin,.075,2.05,edge,0,3.08,-.98)
 block(lid,2.43,.12,2.28,.34,.045,edge,0,-.014,.98)
 block(lid,2.5,.202,2.35,.36,.076,purple,0,.101,.98)
 block(lid,2.24,.07,2.1,.31,.034,purple,0,.19,.98)
 block(lid,.85,.13,.26,.105,.05,purple,0,.06,2.14)
 block(lid,2.02,.07,1.8,.22,.03,edge,0,-.08,.98)
 // Paired ultrasonic transmitter and receiver on the front panel.
 const sensor=new T.Group();bin.add(sensor);sensor.position.set(0,2.57,1.03);sensor.rotation.x=.065
 block(sensor,1.02,.1,.41,.08,.028,rim,0,0,.005).rotation.x=Math.PI/2
 block(sensor,.96,.08,.36,.06,.023,mat(0x205672),0,0,.03).rotation.x=Math.PI/2
 for(let x of [-.253,.253]){
   disk(sensor,.156,.15,steel,x,0,.141,'z')
   disk(sensor,.154,.022,shell,x,0,.212,'z')
   disk(sensor,.125,.02,dark,x,0,.219,'z')
   disk(sensor,.101,.014,rubber,x,0,.227,'z')
   const grille=mesh(sensor,new T.RingGeometry(.052,.062,24),steel,x,0,.236)
   for(const y of [-.139,.139])disk(sensor,.014,.018,rim,Math.sign(x)*.434,y,.07,'z')
 }
 const led=new T.MeshBasicMaterial({color:0x65f6c6})
 block(sensor,.145,.035,.026,.012,.007,led,0,0,.096)
 // Printed three-arrow emblem
 const stamp=document.createElement('canvas');stamp.width=stamp.height=512
 const ctx=stamp.getContext('2d')
 ctx.translate(256,256);ctx.fillStyle='#745ee9'
 for(let i=0;i<3;i++){
   ctx.beginPath();ctx.moveTo(-157,-75);ctx.lineTo(-82,-201)
   ctx.quadraticCurveTo(-63,-231,-30,-231);ctx.lineTo(28,-231)
   ctx.quadraticCurveTo(62,-231,82,-196);ctx.lineTo(130,-113)
   ctx.lineTo(165,-133);ctx.lineTo(144,-23);ctx.lineTo(33,-56);ctx.lineTo(68,-76)
   ctx.lineTo(7,-181);ctx.quadraticCurveTo(-1,-192,-9,-179)
   ctx.lineTo(-89,-39);ctx.closePath();ctx.fill();ctx.rotate(2*Math.PI/3)
 }
 const texture=new T.CanvasTexture(stamp);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
 mesh(bin,new T.PlaneGeometry(.83,.83),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}),0,1.54,.959).rotation.x=.0647
 function shadow(x,z,w,d,opacity){
  const c=document.createElement('canvas');c.width=c.height=256
  const s=c.getContext('2d'),g=s.createRadialGradient(128,128,0,128,128,128)
  g.addColorStop(0,'#37335b');g.addColorStop(.46,'rgba(59,50,109,.62)');g.addColorStop(1,'rgba(80,72,124,0)')
  s.fillStyle=g;s.fillRect(0,0,256,256)
  const o=mesh(bin,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity,depthWrite:false}),x,.002,z);o.rotation.x=-Math.PI/2
 }
 shadow(.34,-.24,5.2,3.8,.27);shadow(0,0,3.4,2.76,.48)
 for(let s of [-1,1])shadow(s*1.03,-.63,.76,1,.6)
 scene.add(new T.HemisphereLight(0xfffbff,0xc1c0e1,1.7))
 function light(x,y,z,color,power){
  const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
 }
 light(-4,7,4,0xfffaff,2);light(2,4,-4,0xe4e5ff,1.28);light(3,1,4,0xfff9ff,.38)
 const grid=new T.GridHelper(60,70,0xbdbbdf,0xbdbbdf)
 grid.material.transparent=true;grid.material.opacity=.24;grid.position.y=-.01;scene.add(grid)
 let yaw=.57,pitch=.335,drag,angle=0,w=1,h=1
 function render(){
   const fraction=Math.sin(angle*Math.PI/180),size=Math.max(4.88+fraction*2.2,5.55*h/w)
   cam.left=-size*w/h/2;cam.right=-cam.left;cam.top=size/2;cam.bottom=-size/2
   const y=1.72+fraction*1.01
   cam.position.set(Math.sin(yaw)*10,y+Math.tan(pitch)*10,Math.cos(yaw)*10)
   cam.lookAt(0,y,0);cam.updateProjectionMatrix()
   lid.rotation.x=-angle*Math.PI/180
   renderer.render(scene,cam)
 }
 new ResizeObserver(()=>{w=host.clientWidth;h=host.clientHeight;if(w&&h){renderer.setSize(w,h);render()}}).observe(host)
 host.onpointerdown=e=>{host.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
 host.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.009;pitch=Math.max(.06,Math.min(1.35,drag[3]+(e.clientY-drag[1])*.008));render()}
 host.onlostpointercapture=()=>drag=null
 return {reset(){yaw=.57;pitch=.335;render()},set(a){if(a!==angle){angle=a;render()}}}
}

// A side view for school computers without hardware graphics support.
function createSideView(host){
 host.classList.add('sideView')
 host.innerHTML=`<svg viewBox="0 0 340 360" aria-label="쓰레기통 옆모습" role="img">
  <defs>
   <linearGradient id="caseColor"><stop stop-color="#d0d0ee"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#dcdbf8"/></linearGradient>
   <linearGradient id="lidColor" x2="0" y2="1"><stop stop-color="#aa9eff"/><stop offset="1" stop-color="#6144df"/></linearGradient>
  </defs>
  <ellipse cx="170" cy="334" rx="102" ry="9" fill="#d4d4ed"/>
  <path d="M98 164H242L229 313Q228 327 214 327H126Q112 327 111 313Z" fill="url(#caseColor)" stroke="#acaeda"/>
  <rect x="93" y="158" width="154" height="12" rx="5" fill="#9896be"/>
  <rect x="230" y="181" width="14" height="18" rx="4" fill="#34344a"/>
  <circle cx="126" cy="311" r="23" fill="#37364e"/>
  <circle cx="126" cy="311" r="13" fill="#9c95dc"/>
  <circle cx="126" cy="311" r="7" fill="#6651db"/>
  <path d="M157 220h31m-25 9 2 26h15l2-26m-14-16h9" stroke="#7560e3" stroke-width="5"/>
  <g id="sideLid"><rect x="90" y="141" width="160" height="19" rx="8" fill="url(#lidColor)"/>
   <circle cx="100" cy="155" r="6" fill="#3e3889"/></g>
 </svg>`
 const lid=host.querySelector('#sideLid')
 let angle=-1
 return {set(value){
  if(value===angle)return
  angle=value
  lid.setAttribute('transform','rotate('+(-angle)+' 100 155)')
 }}
}
