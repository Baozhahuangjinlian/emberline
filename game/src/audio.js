// WebAudio: twin-prop drone, scoop rush, drop whoosh, radio blips. No assets.
let ctx=null, master=null, drone=null;
export function audioInit(){ if(ctx) return; try{ ctx=new (window.AudioContext||window.webkitAudioContext)();
  master=ctx.createGain(); master.gain.value=0.16; master.connect(ctx.destination);
  drone=ctx.createOscillator(); drone.type='sawtooth'; drone.frequency.value=82;
  const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=320;
  const g=ctx.createGain(); g.gain.value=0.05; drone.connect(f).connect(g).connect(master); drone.start();
}catch(e){} }
export function dronePitch(kt){ if(drone) drone.frequency.value=60+kt*0.55; }
function blip(fr,dur,type='sine',vol=0.2){ if(!ctx) return; const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type; o.frequency.value=fr; g.gain.setValueAtTime(vol,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur); o.connect(g).connect(master); o.start(); o.stop(ctx.currentTime+dur); }
export const sfx={ scoop:()=>blip(240,0.5,'triangle',0.25), drop:()=>blip(520,0.7,'sine',0.22),
  hit:()=>{blip(880,0.18);setTimeout(()=>blip(1320,0.25),90);}, radio:()=>blip(1560,0.07,'square',0.06),
  alarm:()=>blip(660,0.3,'square',0.12), land:()=>blip(392,0.4,'triangle',0.2) };
