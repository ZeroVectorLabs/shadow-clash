function arena(){
 const T=THREE,renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,alpha:true})
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,5,-5,.1,90)
 const pi=Math.PI, sin=.82,cos=Math.sqrt(1-sin*sin)
 cam.position.set(0,24*sin,24*cos);cam.lookAt(0,0,0)
 const mats={},geo={},actors=new Map(),petals=[],lamps=[]
 function group(parent,x=0,y=0,z=0){
 let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o}
 function mesh(p,shape,color,x,y,z,w,h,d){
 const mat=mats[color]??=new T.MeshStandardMaterial({color,roughness:color===gold?.29:.76,metalness:color===gold?.48:.08,flatShading:true})
 let o=new T.Mesh(shape,mat);o.scale.set(w,h,d);o.position.set(x,y,z);p.add(o);return o}
 const gold=0xffbd50,ink=0x101328,red=0xbd1928,blue=0x008baf
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,geo.b??=new T.BoxGeometry(),c,x,y,z,w,h,d)
 const orb=(p,c,x,y,z,w,h=w,d=w)=>mesh(p,geo.o??=new T.SphereGeometry(.5,16,12),c,x,y,z,w,h,d)
 const disk=(p,c,x,y,z,w,h,d=w,t=1)=>mesh(p,geo[t]??=new T.CylinderGeometry(.5*t,.5,1,24),c,x,y,z,w,h,d)
 scene.add(new T.HemisphereLight(0xfff4ff,0x9095df,1.65))
 function light(c,p,x,y,z){let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
 light(0xffe4c4,2.25,-4,6,4);light(0x8adeff,2.8,3,2,-5)
 let seed=15
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 box(scene,0x10192d,0,-.95,0,70,.2,60)
 for(let i=0;i<700;i++)box(scene,[0x182842,0x243451,0x101629][i%3],rnd()*28-14,-.84,rnd()*21-10,rnd()*.95,.02,.015+rnd()*.034)
 for(let s of [-1,1]){
 for(let z=-4;z<6;z+=2){
 let p=group(scene,s*3.65,-.85,z)
 disk(p,0x20253a,0,.25,0,.62,.52,.62,.65)
 box(p,0x382636,0,.62,0,.52,.22,.52)
 let bulb=box(p,0xffbb58,0,1,0,.37,.56,.37)
 bulb.material.emissive.setHex(0xff7622)
 for(let a of [-1,1])for(let b of [-1,1])box(p,ink,a*.19,1,b*.19,.046,.6,.046)
 disk(p,ink,0,1.42,0,.95,.32,.95,.14);orb(p,gold,0,1.63,0,.12)
 lamps.push(bulb)
 }
 for(let i=0;i<75;i++){
 let x=3.9+rnd()*5,z=rnd()*15-8
 orb(scene,0x232138,x*s,-.72,z,1+rnd(),.4+rnd(),1.6)
 }
 for(let k=0;k<4;k++){
 let p=group(scene,s*(4.8+rnd()*1.6),-.6,-6+k*4)
 disk(p,0x381f32,0,1,0,.48,2.9,.48,.45).rotation.z=s*.24
 for(let i=0;i<36;i++){
 let x=rnd()*3-1.5,z=rnd()*2.6-1.3
 orb(p,[0x94325a,0xd35073,0xff8b9a,0x542343][i%4],x,2.1+rnd()-.26*(x*x+z*z),z,.6+rnd(),.65,1.1)
 }}
 box(scene,red,s*2,1,-5.9,.32,4,.34)
 box(scene,ink,s*2,-.24,-5.9,.42,1,.46)
 }
 box(scene,red,0,2.04,-5.9,5.8,.21,.32)
 box(scene,red,0,2.75,-5.9,6,.34,.5)
 box(scene,ink,0,3,-5.9,6.6,.19,.74)
 for(let i=0;i<85;i++)petals.push(orb(scene,0xff89a2,rnd()*14-7,rnd()*4,rnd()*14-7,.085,.019,.048))
 box(scene,0x251e2b,0,-.44,0,6.48,.7,6.48)
 box(scene,0xbe7931,0,-.17,0,6.53,.07,6.53)
 box(scene,0x382637,0,-.08,0,6.48,.14,6.48)
 for(let s of [-1,1]){
 box(scene,gold,s*3.14,.01,0,.032,.03,6.31)
 box(scene,gold,0,.01,s*3.14,6.31,.03,.032)
 for(let q of [-1,1])box(scene,gold,s*3.14,.025,q*3.14,.19,.06,.19).rotation.y=pi/4
 }
 function pos(i){return [i%6-2.5,.08,Math.floor(i/6)-2.5]}
 for(let i=0;i<36;i++){
 let [x,y,z]=pos(i),color=[0x737387,0x9895a1][(i+Math.floor(i/6))%2]
 box(scene,0x433b4a,x,.012,z,.99,.08,.99)
 box(scene,color,x,.055,z,.972,.054,.972)
 }
 // Draw static scenery in batches, keeping moving petals independent.
 scene.updateMatrixWorld(true)
 const batches=new Map()
 scene.traverse(o=>{
 if(!o.isMesh||petals.includes(o))return
 const key=o.geometry.id+'-'+o.material.id
 if(!batches.has(key))batches.set(key,[])
 batches.get(key).push(o)
 })
 for(const list of batches.values()){
 const base=list[0],batch=new T.InstancedMesh(base.geometry,base.material,list.length)
 list.forEach((o,i)=>{batch.setMatrixAt(i,o.matrixWorld);o.removeFromParent()})
 scene.add(batch)
 }
 function fighter(side){
 let p=group(scene),c=side?red:blue,edge=side?gold:0x53f8ff
 disk(p,0x37313f,0,.008,0,.88,.012,.65)
 disk(p,c,0,.04,0,.8,.065)
 disk(p,edge,0,.08,0,.78,.028)
 disk(p,ink,0,.112,0,.74,.048)
 const body=group(p,0,.135,.115)
 disk(body,side?0x821422:ink,0,.26,0,.46,.33,.39,.84)
 disk(body,c,0,.23,0,.47,.075,.42)
 box(body,gold,0,.235,.206,.105,.085,.036)
 for(let s of [-1,1]){
 orb(body,ink,s*.136,.08,.05,.21,.17,.32)
 orb(body,ink,s*.242,.295,.025,.17,.265,.2)
 orb(body,0x30304a,s*.255,.234,.15,.155)
 if(side)for(let j=0;j<3;j++)box(body,j===1?gold:c,s*.25,.35+j*.046,0,.19,.05,.32).rotation.z=-s*.23
 }
 let blade=group(body,.255,.25,.15);blade.rotation.z=-.44
 disk(blade,ink,0,0,0,.05,.37);disk(blade,gold,0,.139,0,.15,.035)
 box(blade,0xd9f7ff,0,.43,0,.05,.54,.03)
 const head=group(body,0,.64,0);head.rotation.x=-.64
 orb(head,side?0x321928:0x151a32,0,0,0,.674,.628,.654)
 orb(head,0x080818,0,.007,.205,.609,.249,.28)
 for(let s of [-1,1]){
 let eye=orb(head,side?0xffb331:0x57faff,s*.128,.02,.336,.123,.054,.028)
 eye.material.emissive.setHex(side?0xf34c04:0x00a6dc)
 eye.rotation.z=s*.32;eye.rotation.y=s*.33
 }
 if(side){
 disk(head,red,0,.16,0,.77,.22,.74,.65)
 disk(head,0x4b1224,0,.08,0,.82,.045,.79)
 disk(head,gold,0,.108,0,.79,.021)
 orb(head,gold,0,.28,0,.17,.09,.17)
 for(let s of [-1,1]){
 for(let j=0;j<3;j++)box(head,j===0?0x761029:red,s*(.32+j*.018),.01-j*.078,0,.112,.067,.44)
 let horn=group(head,s*.148,.205,.322);horn.rotation.z=-s*.91
 disk(horn,gold,0,0,0,.116,.346,.091,.43)
 disk(horn,gold,-s*.045,.2,0,.052,.162,.066,0).rotation.z=s*.65
 }
 box(head,gold,0,.132,.37,.135,.135,.054).rotation.z=pi/4
 }else{
 disk(head,c,0,.127,0,.685,.103,.683,.94)
 box(head,0xa6dbee,0,.126,.329,.245,.097,.036)
 box(head,ink,0,.127,.356,.065,.065,.021).rotation.z=pi/4
 disk(body,c,0,.434,0,.5,.109,.45)
 for(let i=0;i<2;i++)box(head,c,-.37,.134+i*.096,-.08,.37,.076,.067).rotation.z=-.14-i*.53
 }
 return {p,body,head}
 }
 function resize(){
 let r=$('board').getBoundingClientRect(),u=r.width/6
 cam.left=-r.left/u-3;cam.right=cam.left+innerWidth/u
 cam.top=(r.top+r.height/2)/u;cam.bottom=cam.top-innerHeight/u
 cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false)
 }
 addEventListener('resize',resize);addEventListener('scroll',resize);new ResizeObserver(resize).observe($('board'))
 function sync(){
 resize()
 for(let [unit,f] of actors)if(!board.includes(unit)){scene.remove(f.p);actors.delete(unit)}
 board.forEach((unit,i)=>{
 if(!unit)return
 let f=actors.get(unit)
 if(!f){f=fighter(unit.team);actors.set(unit,f);f.p.position.set(...pos(i))}
 f.i=i;f.to=new T.Vector3(...pos(i));f.p.rotation.y=(unit.team?-.13:.13)
 })
 }
 let last=0
 function frame(t){
 requestAnimationFrame(frame);if(t-last<32)return;last=t
 for(let f of actors.values()){
 let active=selected===f.i
 f.p.position.lerp(f.to,.23)
 f.body.position.y=.135+.015*Math.sin(t*.003+f.i)+(active?.14+.06*Math.sin(t*.01):0)
 f.head.rotation.y=.085*Math.sin(t*.002+f.i)
 f.body.rotation.z=active?Math.sin(t*.009)*.065:0
 }
 petals.forEach((o,i)=>{o.position.y-=.007;o.position.x+=.006*Math.cos(i+t*.001);o.rotation.z+=.045;if(o.position.y<-.3)o.position.y=4})
 lamps[0].material.emissiveIntensity=1+.16*Math.sin(t*.008)
 renderer.render(scene,cam)
 }
 requestAnimationFrame(frame);return sync
}
