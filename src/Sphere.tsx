import { useEffect } from 'react';

export default function Sphere(){
  useEffect(()=>{
    const host=document.getElementById('globe');
    if(!host || !window.IntersectionObserver || !window.ResizeObserver) return;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let visible=false, disposed=false, loading=false;
    let scene: ReturnType<typeof import('./orb/scene').mount> | undefined;
    const update=async()=>{
      const active=visible && !document.hidden && !motion.matches;
      if(!active || disposed){
        scene?.pause();
        host.classList.remove('live');
        if(scene) scene.canvas.hidden=true;
        return;
      }
      if(!scene && !loading){
        loading=true;
        try{
          const {mount}=await import('./orb/scene');
          if(disposed)return;
          scene=mount(host);
        }catch{ return; }
        return void update();
      }
      if(scene){
        scene.canvas.hidden=false;
        scene.start();
      }
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;void update()});
    observer.observe(host);
    document.addEventListener('visibilitychange',update);
    motion.addEventListener('change',update);
    return ()=>{
      disposed=true;
      observer.disconnect();
      document.removeEventListener('visibilitychange',update);
      motion.removeEventListener('change',update);
      scene?.dispose();
    };
  },[]);
  return null;
}
