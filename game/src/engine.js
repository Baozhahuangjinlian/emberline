// EMBERLINE engine: deterministic flight + fire simulation. Pure state, no DOM,
// so the autopilot selftest and the screenshot scenes run the real rules.
import { SORTIES, DECISIONS, RADIO } from './data.js';

export function rng(seed){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

export function newGame(seed=20261220){
  const r=rng(seed);
  return { seed, rand:r, screen:'title', sortie:0, stage:0, t:0, score:0, best:0,
    // aircraft
    kt:96, alt:420, hdg:274, bank:0, pitch:0, x:0, dist:0, view:'chase',
    tank:62, fuel:78, hull:100, parts:{engine:92,flap:88,aileron:95,tankDoors:90},
    // fire race: the upgrade top-3 lack — a visible containment race
    fire:61, contained:44, houses:38, housesTotal:44, wind:19, windDir:270,
    chain:3, chainMult:4, rings:7, ringsTotal:9, drops:5, scoops:4, accuracy:83,
    decision:0, decisionAt:0, radio:2, banner:'ON RAILS! x4', bannerT:0,
    log:[], feats:new Set(['First Scoop','Direct Hit','ON RAILS x8','School Saved','Clinic Shield']),
    refitsOwned:[0,3,11], turnaroundPick:1, grade:'', events:[],
    particles:[], dropsFx:[], message:'', msgT:0, landed:false, over:false };
}
export function startSortie(g,i){ const s=SORTIES[i]; g.sortie=i; g.stage=0; g.screen='fly';
  g.fire=s.fire; g.contained=Math.max(8,s.fire-17); g.houses=s.houses; g.housesTotal=s.houses;
  g.wind=s.wind; g.tank=55; g.fuel=82; g.alt=420; g.kt=96; g.rings=0; g.ringsTotal=9;
  g.decisionAt=g.t+26; g.landed=false; return g; }

// One fixed step. input: {pitch:-1..1, roll:-1..1, thr:-1..1, drop, scoop}
export function step(g,inp,dt){
  if(g.screen!=='fly') return g;
  g.t+=dt; g.bank=clamp(g.bank+inp.roll*90*dt,-55,55); if(!inp.roll) g.bank*=Math.pow(0.4,dt);
  g.pitch=clamp(g.pitch+inp.pitch*40*dt,-22,22); if(!inp.pitch) g.pitch*=Math.pow(0.5,dt);
  g.kt=clamp(g.kt+(inp.thr*14-g.pitch*1.1-(g.tank>80?2:0))*dt,58,148);
  g.alt=clamp(g.alt+(g.pitch*9-(g.kt<70?26:0))*dt,0,2400);
  g.hdg=(g.hdg+g.bank*0.55*dt+360)%360; g.dist+=g.kt*dt/3600; g.x=clamp(g.x+g.bank*dt*0.02,-1,1);
  g.fuel=Math.max(0,g.fuel-dt*0.11); g.bannerT=Math.max(0,g.bannerT-dt); g.msgT=Math.max(0,g.msgT-dt);
  // the race: fire grows with wind, containment decays unless you drop
  g.fire=clamp(g.fire+dt*(0.10+g.wind*0.006),0,100);
  g.contained=clamp(g.contained-dt*0.05,0,100);
  if(g.fire>78 && g.rand()<dt*0.02 && g.houses>0){ g.houses--; g.message='A house on Elm Street is lost'; g.msgT=3; }
  if(inp.scoop && g.alt<190 && g.kt>74){ g.tank=clamp(g.tank+dt*38,0,100); if(g.tank>=99&&!g._scoopDone){g._scoopDone=true;g.scoops++;g.score+=300;g.banner='FULL TANK!';g.bannerT=2;} }
  else g._scoopDone=false;
  if(inp.drop && g.tank>=25){ const spent=Math.min(g.tank,62); g.tank-=spent; g.drops++;
    const acc=clamp(96-Math.abs(g.x)*55-Math.abs(g.alt-380)/14,38,99); g.accuracy=Math.round(acc);
    const gain=spent*0.16*(acc/100); g.contained=clamp(g.contained+gain,0,100); g.fire=clamp(g.fire-gain*0.7,0,100);
    g.chain=acc>78?Math.min(8,g.chain+1):Math.max(0,g.chain-2); g.chainMult=1+Math.floor(g.chain/2);
    g.banner=(acc>88?'DIRECT HIT! ':'DROP AWAY ')+'+'+Math.round(gain)+'% CONTAINED'; g.bannerT=2.4;
    g.score+=Math.round(acc*10*g.chainMult); g.dropsFx.push({t:0,acc}); g.events.push(['drop',Math.round(acc)]);
    if(g.rings<g.ringsTotal) g.rings++; if(g.stage<2) g.stage++; }
  if(g.t>=g.decisionAt && g.screen==='fly'){ g.screen='decision'; }
  if(g.alt<=2 && g.kt<86){ g.landed=true; g.screen='turnaround'; g.score+=g.houses*120; }
  if(g.fuel<=0||g.hull<=0){ g.over=true; g.screen='settlement'; }
  for(const d of g.dropsFx) d.t+=dt; g.dropsFx=g.dropsFx.filter(d=>d.t<2.2);
  return g;
}
export function chooseDecision(g,side){ const d=DECISIONS[g.decision%DECISIONS.length];
  if(side===0){ g.contained=clamp(g.contained+9,0,100); g.houses=Math.min(g.housesTotal,g.houses+0); g.tank=Math.max(0,g.tank-40); g.score+=900; }
  else { g.fire=clamp(g.fire+ (g.decision===0?18:12),0,100); g.tank=100; g.fuel=Math.max(0,g.fuel-6); }
  g.events.push(['decision',side]); g.decision++; g.decisionAt=g.t+34; g.radio=(g.radio+1)%RADIO.length;
  g.screen='fly'; g.banner=side===0?'COMMITTED — DROP NOW':'REFILLING AT THE LAKE'; g.bannerT=2.2; return g; }
export function finishSortie(g){ const ratio=g.houses/g.housesTotal, c=g.contained;
  g.grade=(ratio>=0.97&&c>=72)?'S':(ratio>=0.88&&c>=58)?'A':(ratio>=0.75)?'B':'C';
  g.log.push({sortie:g.sortie+1,houses:g.houses+'/'+g.housesTotal,contained:Math.round(c),grade:g.grade,score:g.score});
  g.screen='settlement'; return g; }
// Autopilot: flies the real rules — scoop low, climb, drop on the line, land.
export function autopilot(g,seconds){ let drops0=g.drops;
  for(let t=0;t<seconds;t+=1/30){ const wantDrop=g.tank>=40&&g.alt>300&&g.alt<520;
    const inp={ pitch:g.tank<40?(g.alt>170?-0.7:0.2):(g.alt<380?0.6:-0.2),
      roll:clamp(-g.x*2,-1,1), thr:g.kt<92?0.6:0, scoop:g.tank<98&&g.alt<190, drop:wantDrop&&((t*30)|0)%150===0 };
    step(g,inp,1/30); if(g.screen==='decision') chooseDecision(g,(g.drops%2)); if(g.screen!=='fly') break; }
  return { drops:g.drops-drops0, contained:Math.round(g.contained), houses:g.houses, screen:g.screen }; }
export function selftest(){ const checks=[]; const ok=(n,c)=>checks.push([n,!!c]);
  const g=newGame(7); startSortie(g,8); const r=autopilot(g,240);
  ok('autopilot drops water',r.drops>=2); ok('containment moves',r.contained>20);
  ok('houses tracked',g.houses<=g.housesTotal); ok('fuel burns',g.fuel<82);
  const g2=newGame(7); startSortie(g2,0); g2.tank=80; g2.alt=400; g2.x=0; step(g2,{pitch:0,roll:0,thr:0,drop:true},0.1);
  ok('drop spends tank',g2.tank<80); ok('drop raises containment',g2.contained>17);
  const g3=newGame(9); startSortie(g3,4); g3.screen='decision'; const f0=g3.fire; chooseDecision(g3,1);
  ok('decision B refills + fire grows',g3.tank===100&&g3.fire>f0);
  const g4=newGame(9); startSortie(g4,4); g4.screen='decision'; const c0=g4.contained; chooseDecision(g4,0);
  ok('decision A contains',g4.contained>c0);
  ok('9 sorties / 27 stages',SORTIES.length===9&&SORTIES.reduce((a,s)=>a+s.stages.length,0)===27);
  const g5=newGame(3); startSortie(g5,2); for(let i=0;i<600;i++) step(g5,{pitch:0,roll:0.4,thr:0},1/30);
  ok('bank turns heading',g5.hdg!==274); ok('deterministic seed',(()=>{const a=newGame(42),b=newGame(42);return a.rand()===b.rand();})());
  finishSortie(g); ok('grade assigned',['S','A','B','C'].includes(g.grade));
  return checks; }
