// Short synthetic notification sounds, unlocked by a user gesture.
window.NexitaRewards=(()=>{
  let audio, notice, timer, accumulated=0, highestLevel=0;
  function unlock(){
    try{
      audio ||= new AudioContext();
      if(audio.state==="suspended")audio.resume().catch(()=>{});
    }catch{}
  }
  for(const event of ["pointerdown","keydown"])window.addEventListener(event,unlock,{passive:true});
  function ping(frequency,start,duration){
    const oscillator=audio.createOscillator(),gain=audio.createGain();
    oscillator.type="sine";
    oscillator.frequency.setValueAtTime(frequency,start);
    oscillator.frequency.exponentialRampToValueAtTime(frequency*1.18,start+duration);
    gain.gain.setValueAtTime(.001,start);
    gain.gain.exponentialRampToValueAtTime(.06,start+.014);
    gain.gain.exponentialRampToValueAtTime(.001,start+duration);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()};
    oscillator.start(start);oscillator.stop(start+duration);
  }
  function show(amount,level,reason,settings){
    if(settings.sound && audio?.state==="running"){
      const at=audio.currentTime;
      ping(level ? 440 : 780, at, level ? 0.19 : 0.12);
      if(level)ping(880,at+.16,.28);
    }
    if(!settings.toast)return;
    if(!notice){
      notice=document.createElement("div");
      notice.className="reward-notice";
      notice.setAttribute("role","status");
      document.body.append(notice);
    }
    accumulated+=amount;highestLevel=Math.max(level,highestLevel);
    const label=document.createElement("strong"),detail=document.createElement("small");
    label.textContent=highestLevel?"Level "+highestLevel+"!":"+"+accumulated+" XP";
    detail.textContent=highestLevel?"+"+accumulated+" XP":reason||"XP diperoleh";
    notice.replaceChildren(label,detail);
    notice.classList.toggle("reward-level",!!highestLevel);
    if(!settings.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches){
      notice.getAnimations().forEach(animation=>animation.cancel());
      notice.animate([{opacity:0,translate:"0 10px",scale:".94"},{opacity:1,translate:"0 0",scale:"1"}],{duration:highestLevel?420:210,easing:"ease-out"});
    }
    clearTimeout(timer);
    timer=setTimeout(()=>{notice.remove();notice=null;accumulated=highestLevel=0},highestLevel?3200:2000);
  }
  return {show};
})();
