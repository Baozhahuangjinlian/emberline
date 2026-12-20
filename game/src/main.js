// EMBERLINE main: keyboard flight, shot scenes for screenshots (?shot=cover|
// cockpit|turnaround|settlement), fixed-step loop. Static files, no network.
import { newGame, startSortie, step, chooseDecision, finishSortie } from './engine.js';
import { draw, W, H } from './render.js';
import { audioInit, dronePitch, sfx } from './audio.js';
const cv=document.getElementById('game'), ctx=cv.getContext('2d');
cv.width=W; cv.height=H;
const g=newGame(); const keys={}; let dropQueued=false;
const shot=new URLSearchParams(location.search).get('shot');
function stageShot(name){ // deterministic climax frames from the real state
  startSortie(g,7); Object.assign(g,{score:142860,best:184250,kt:94,alt:412,hdg:274,tank:62,fuel:41,
    fire:61,contained:44,houses:38,housesTotal:44,wind:19,chain:7,chainMult:4,rings:8,ringsTotal:9,
    drops:11,scoops:9,accuracy:86,stage:1,decision:0,radio:2,banner:'ON RAILS! x4',bannerT:9,grade:'S'});
  g.feats=new Set(['First Scoop','Direct Hit','ON RAILS x8','School Saved','Clinic Shield','Main Street Stands','Wind Reader','Night Landing','Full Tank Hero','No House Lost','Chain x6']);
  if(name==='cockpit'){g.view='cockpit';g.kt=92;g.alt=186;g.tank=18;}
  if(name==='turnaround'){g.screen='turnaround';g.sortie=5;g.turnaroundPick=1;}
  if(name==='settlement'){g.screen='settlement';g.houses=43;g.contained=88;g.score=196420;}
  draw(ctx,g,12.5); }
if(shot){ stageShot(shot); }
else{
  addEventListener('keydown',e=>{ keys[e.key.toLowerCase()]=true; audioInit();
    if(e.key===' '){dropQueued=true;e.preventDefault();}
    if(e.key==='Enter'){ if(g.screen==='title')startSortie(g,0);
      else if(g.screen==='turnaround'){ if(g.sortie>=8)finishSortie(g); else startSortie(g,g.sortie+1); }
      else if(g.screen==='settlement'){Object.assign(g,newGame());startSortie(g,0);} }
    if((e.key==='1'||e.key==='2')&&g.screen==='decision'){chooseDecision(g,e.key==='1'?0:1);sfx.radio();}
    if(e.key.toLowerCase()==='c')g.view=g.view==='chase'?'cockpit':'chase';
    if(g.screen==='turnaround'&&'123456'.includes(e.key))g.turnaroundPick=+e.key-1;
    if(e.key.toLowerCase()==='l'&&g.screen==='fly'){g.alt=0;g.kt=80;} // land
  });
  addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
  let last=performance.now(),acc=0;
  function frame(now){ acc+=Math.min(0.1,(now-last)/1000); last=now;
    while(acc>=1/60){ acc-=1/60;
      const inp={pitch:(keys.w?1:0)-(keys.s?1:0),roll:(keys.d?1:0)-(keys.a?1:0),
        thr:(keys.shift?1:0)-(keys.control?1:0),drop:dropQueued,scoop:!!keys.f};
      const before=g.drops; step(g,inp,1/60); if(g.drops>before)sfx.drop(); dropQueued=false;
      if(g.screen==='fly'&&g.alt<190&&keys.f)sfx.scoop(); }
    dronePitch(g.kt); draw(ctx,g,now/1000); requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
}
