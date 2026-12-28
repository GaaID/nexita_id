// A small transparent Three.js scene composited into the existing LAB canvas.
window.createLabProbe = function(){
  const T=window.THREE;
  if(!T)return null;
  let renderer;
  try{
    renderer=new T.WebGLRenderer({alpha:true,antialias:true});
  }catch{return null}
  renderer.setSize(640,640,false);
  renderer.outputEncoding=T.sRGBEncoding;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-165,165,165,-165,1,900);
  camera.position.z=420;
  const group=(parent,x=0,y=0,z=0)=>{
    const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
  };
  const craft=group(scene),dish=group(craft,-39,0,0);
  const material=(color,shine=35)=>new T.MeshPhongMaterial({color,shininess:shine,specular:0x555555});
  const gold=material(0xd69843),metal=material(0xb4bdc9),white=material(0xf3eee5);
  const graphite=material(0x242d3b),black=material(0x101725),brass=material(0x8e5021);
  const signal=new T.MeshBasicMaterial(),power=new T.MeshBasicMaterial();
  const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,24);
  function mesh(parent,geometry,mat,x,y,z){
    const m=new T.Mesh(geometry,mat);parent.add(m);m.position.set(x,y,z);return m;
  }
  function box(parent,mat,x,y,z,w,h,d){
    const m=mesh(parent,cube,mat,x,y,z);m.scale.set(w,h,d);return m;
  }
  function rod(parent,mat,x,y,z,r,h,axis="y"){
    const m=mesh(parent,tube,mat,x,y,z);m.scale.set(r,h,r);
    if(axis==="x")m.rotation.z=Math.PI/2;
    if(axis==="z")m.rotation.x=Math.PI/2;
    return m;
  }
  // Insulated bus, radiators, optics and two instrument booms.
  box(craft,gold,0,0,0,54,48,46);
  for(const sign of [-1,1]){
    box(craft,metal,sign*26,0,0,3,49,47);
    box(craft,graphite,sign*29,0,0,3,42,42);
    box(craft,brass,0,sign*21,24,49,3,2);
    rod(craft,metal,0,sign*36,0,4,24);
    rod(craft,black,0,sign*30,0,7,7);
    rod(craft,gold,0,sign*31,0,7.4,2);
    rod(craft,metal,52,sign*13,-7,1,45,"x");
    box(craft,white,76,sign*13,-7,7,6,6);
    for(let i=0;i<7;i++)box(craft,white,32,sign*12,i*4-12,4,12,2);
  }
  box(craft,graphite,0,0,24,36,33,3);
  rod(craft,metal,-3,1,28,12,6,"z");
  rod(craft,black,-3,1,32,10,3,"z");
  rod(craft,signal,-3,1,34,6,2,"z");
  for(let i=0;i<3;i++)box(craft,power,13,i*6-6,26,3,3,2);
  rod(craft,metal,0,0,0,6,84,"x");
  rod(craft,graphite,39,0,0,11,12,"x");
  rod(craft,black,46,0,0,8,3,"x");
  // Parabolic dish with a feed held by three struts.
  const profile=Array.from({length:21},(_,i)=>new T.Vector2(1.65*i,9*(i/20)**2));
  const ceramic=white.clone();ceramic.side=T.DoubleSide;
  mesh(dish,new T.LatheGeometry(profile,64),ceramic,0,0,0).rotation.z=Math.PI/2;
  mesh(dish,new T.TorusGeometry(33,.85,8,64),metal,-9,0,0).rotation.y=Math.PI/2;
  for(let j=0;j<3;j++){
    const arm=group(dish);arm.rotation.x=j*2*Math.PI/3;
    rod(arm,graphite,-16,14,0,.7,33).rotation.z=-.55;
  }
  rod(dish,brass,-24,0,0,4,9,"x");
  rod(dish,white,-30,0,0,2,5,"x");

  // A reusable cell texture avoids individual draw calls for hundreds of cells.
  const surface=document.createElement("canvas");
  surface.width=512;surface.height=768;
  const c=surface.getContext("2d");
  c.fillStyle="#9caccc";c.fillRect(0,0,512,768);
  for(let j=0;j<12;j++)for(let i=0;i<8;i++){
    const x=i*64,y=j*64;
    c.fillStyle=["#193c8a","#20479e","#284793","#233e83"][(j*5+i*3+i*j)%4];
    c.fillRect(x+1,y+1,62,62);
    c.fillStyle="#abc9ff55";
    for(let k=0;k<6;k++)c.fillRect(x+6+k*10,y+2,1,60);
    c.fillStyle="#e2eeff99";c.fillRect(x+1,y+31,62,1);
  }
  const cells=material(0xffffff,32);
  cells.specular.setHex(0x101c35);
  cells.map=new T.CanvasTexture(surface);cells.map.encoding=T.sRGBEncoding;
  cells.map.anisotropy=4;
  const wings=[-1,1].map(sign=>{
    const wing=group(craft,0,sign*93,0);
    box(wing,metal,0,0,0,64,98,3);
    box(wing,cells,0,0,1.7,61,95,.6);
    for(const y of [-16,16])box(wing,white,0,y,2.2,63,1.5,1);
    return wing;
  });
  const key=new T.DirectionalLight(0xffe1ac,1.35);key.position.set(-4,3,5);
  const rim=new T.DirectionalLight(0x92b9ff,.58);rim.position.set(3,-1,-3);
  const beacon=new T.PointLight(0x62ffd2,1,70);
  craft.add(beacon);beacon.position.set(-3,1,44);
  scene.add(key,rim,new T.HemisphereLight(0xe3edff,0x657096,.36));
  const lost=()=>renderer.getContext().isContextLost();
  return function paint(ctx,x,y,area,angle,t,safe,pulse){
    if(lost())return false;
    craft.rotation.set(.19+.09*Math.sin(t*5),.84+.2*t,-.57+.16*t+.13*safe,"ZXY");
    dish.rotation.y=.05-1.24*safe;
    for(const wing of wings){
      wing.scale.x=.32+area/74;
      wing.rotation.y=-craft.rotation.y-.23+angle*Math.PI/180;
    }
    cells.color.setScalar(.12+.88*Math.cos(angle*Math.PI/180));
    key.intensity=.86-.32*t;
    signal.color.set(safe>.15?0xff432b:0x59ffd1);
    power.color.set(safe>.15?0x212534:0x78dbff);
    beacon.color.copy(signal.color);
    beacon.intensity=.55+safe*(.7+pulse*1.5);
    renderer.render(scene,camera);
    ctx.drawImage(renderer.domElement,x-165,y-165,330,330);
    return true;
  };
};
