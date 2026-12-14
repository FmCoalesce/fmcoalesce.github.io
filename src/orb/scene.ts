import {WebGLRenderer,Scene,PerspectiveCamera,SphereBufferGeometry,MeshPhongMaterial,Mesh,AmbientLight,DirectionalLight} from 'three';
import vertex from './sphereVertShader.js';
import fragment from './sphereFragShader.js';

export function mount(host:HTMLElement){
  const canvas=document.createElement('canvas');
  const low=matchMedia('(max-width: 760px), (pointer: coarse)').matches || navigator.hardwareConcurrency<=4;
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:!low,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,low?1:1.5));
  const camera=new PerspectiveCamera(55,1,.1,200);
  camera.position.z=99;
  const scene=new Scene();
  const geometry=new SphereBufferGeometry(32,low?88:192,low?56:120);
  const material=new MeshPhongMaterial();
  const time={value:0};
  material.onBeforeCompile=shader=>{
    shader.uniforms.time=time;
    shader.vertexShader=vertex;
    shader.fragmentShader=fragment;
  };
  const mesh=new Mesh(geometry,material);
  const light=new DirectionalLight(0xfafafa,.78);
  light.position.set(-80,110,145);
  scene.add(mesh,light,new AmbientLight(0xfafafa,.16));
  let id=0,last=0,dead=false,x=0,y=0;
  const resize=()=>renderer.setSize(host.clientWidth,host.clientWidth,false);
  const observer=new ResizeObserver(resize);
  observer.observe(host);
  resize();
  host.append(canvas);
  function pointer(event:PointerEvent){
    x=event.clientY/innerHeight*.4;
    y=event.clientX/innerWidth*.4;
  }
  function pause(){
    cancelAnimationFrame(id);
    id=last=0;
    window.removeEventListener('pointermove',pointer);
  }
  function dispose(){
    if(dead)return;
    dead=true;
    pause();
    observer.disconnect();
    canvas.removeEventListener('webglcontextlost',dispose);
    canvas.remove();
    host.classList.remove('live');
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  function frame(now:number){
    id=requestAnimationFrame(frame);
    if(now-last<(low?49:32))return;
    const dt=Math.min(now-last,65);
    last=now;
    time.value+=dt*.00005;
    mesh.rotation.z+=dt*.00006;
    mesh.rotation.x+=(x-mesh.rotation.x)*.07;
    mesh.rotation.y+=(y-mesh.rotation.y)*.07;
    try{
      renderer.render(scene,camera);
      if(!host.classList.contains('live')){
        const gl=renderer.getContext();
        const program=gl.getParameter(gl.CURRENT_PROGRAM);
        if(!program || !gl.getProgramParameter(program,gl.LINK_STATUS))return dispose();
        host.classList.add('live');
      }
    }catch{dispose()}
  }
  canvas.addEventListener('webglcontextlost',dispose);
  return {canvas,pause,dispose,start(){
    if(dead || id)return;
    if(!low)window.addEventListener('pointermove',pointer);
    id=requestAnimationFrame(frame);
  }};
}
