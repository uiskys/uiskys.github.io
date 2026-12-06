/* Live concept preview wrapper. Upstream renderAt timeline runs unchanged.
 * Scale the output uniformly inside its iframe; never resize video width and height independently.
 */
(() => {
  if (!new URLSearchParams(location.search).has('live')) return;
  const stage=document.getElementById('stage');
  let paused=false, t=0, last=performance.now(), busy=false, scheduled;
  function fit(){
    const scale=Math.min(innerWidth/EV.W,innerHeight/EV.H);
    document.documentElement.style.width='100%';document.documentElement.style.height='100%';
    document.body.style.width='100%';document.body.style.height='100%';
    Object.assign(stage.style,{transformOrigin:'0 0',transform:'scale('+scale+')',left:((innerWidth-EV.W*scale)/2)+'px',top:((innerHeight-EV.H*scale)/2)+'px'});
  }
  const control=document.createElement('button');
  control.type='button'; control.textContent='暂停预览';
  Object.assign(control.style,{position:'fixed',bottom:'9px',right:'9px',zIndex:'99999',padding:'7px 12px',borderRadius:'999px',border:'1px solid rgba(255,255,255,.4)',background:'rgba(15,23,42,.76)',font:'600 12px system-ui',color:'#fff',cursor:'pointer'});
  control.onclick=()=>{paused=!paused;control.textContent=paused?'播放预览':'暂停预览';last=performance.now();};
  document.body.append(control);
  async function tick(now){
    if (!paused && !busy && now-last>=1000/24) {
      t=(t+Math.min(.1,(now-last)/1000))%(Math.max(.1,window.END-.07));
      busy=true;window.renderAt(t);await window.imgWait();busy=false;last=now;
    } else if(paused)last=now;
    scheduled=requestAnimationFrame(tick);
  }
  Promise.resolve(window.READY).then(()=>{fit();window.addEventListener('resize',fit);scheduled=requestAnimationFrame(tick);});
  window.addEventListener('pagehide',()=>cancelAnimationFrame(scheduled),{once:true});
})();
