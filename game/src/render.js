// EMBERLINE renderer: dusk valley, fire wall, lake, town lights — chase and
// cockpit views with a full HUD. The cover frame is the climax: bomber centre,
// water arc falling, decision box priced in houses and minutes.
import { SORTIES, REFITS, FEATS, RADIO, DECISIONS, CHAIN } from './data.js';
export const W=1280,H=800;
const INK='#fff7ea',DIM='#d8c9b8',PANEL='rgba(24,16,28,0.82)',LINE='rgba(255,190,120,0.55)';
const AMBER='#ffb03a',RED='#ff5a2a',BLUE='#54c8ff',GREEN='#7ee787',PINK='#ff7ab0';
function rr(c,x,y,w,h,r=10){c.beginPath();c.roundRect(x,y,w,h,r);}
function panel(c,x,y,w,h,title){c.fillStyle=PANEL;rr(c,x,y,w,h);c.fill();c.strokeStyle=LINE;c.lineWidth=1.5;c.stroke();
  if(title){c.fillStyle=AMBER;c.font='700 13px system-ui';c.fillText(title,x+12,y+20);}}
function bar(c,x,y,w,h,v,col,label){c.fillStyle='rgba(255,255,255,0.16)';rr(c,x,y,w,h,4);c.fill();
  c.fillStyle=col;rr(c,x,y,Math.max(6,w*Math.min(1,v)),h,4);c.fill();
  c.fillStyle=INK;c.font='700 12px system-ui';c.fillText(label,x,y-4);}
function txt(c,s,x,y,size=15,col=INK,weight=600,align='left'){c.fillStyle=col;c.font=weight+' '+size+'px system-ui';c.textAlign=align;c.fillText(s,x,y);c.textAlign='left';}
function ridge(c,base,amp,col,seed,t){c.fillStyle=col;c.beginPath();c.moveTo(0,H);
  for(let x=0;x<=W;x+=32){const y=base-Math.abs(Math.sin(x*0.004+seed))*amp-Math.sin(x*0.013+seed*2+t*0.02)*amp*0.25;c.lineTo(x,y);}
  c.lineTo(W,H);c.closePath();c.fill();}
function flames(c,x0,x1,yBase,t,n=90,scale=1){for(let i=0;i<n;i++){const p=((i*137.5)%(x1-x0))+x0;
  const h=(34+((i*53)%70))*scale*(1+0.18*Math.sin(t*7+i));const w=13*scale;
  const gr=c.createLinearGradient(0,yBase,0,yBase-h);gr.addColorStop(0,'rgba(255,70,10,0.95)');
  gr.addColorStop(0.55,'rgba(255,150,20,0.9)');gr.addColorStop(1,'rgba(255,220,90,0)');
  c.fillStyle=gr;c.beginPath();c.moveTo(p-w,yBase);c.quadraticCurveTo(p-w*0.3,yBase-h*0.6,p+Math.sin(t*5+i)*6,yBase-h);
  c.quadraticCurveTo(p+w*0.4,yBase-h*0.55,p+w,yBase);c.closePath();c.fill();}
  // embers
  c.fillStyle='rgba(255,190,80,0.9)';for(let i=0;i<70;i++){const ex=x0+((i*211+t*40*(1+i%3))%(x1-x0));
    const ey=yBase-((i*97+t*55)%260);c.fillRect(ex,ey,3,3);}}
function smoke(c,t){for(let i=0;i<26;i++){const x=760+((i*173)%460)+Math.sin(t*0.4+i)*14,y=300-((i*61)%210);
  c.fillStyle='rgba(40,30,44,'+(0.16+ (i%4)*0.05)+')';c.beginPath();c.ellipse(x,y,90+(i%5)*26,30+(i%3)*12,-0.2,0,7);c.fill();}}
function town(c,t){for(let i=0;i<130;i++){const x=90+((i*149)%760),y=648+((i*67)%86);
  c.fillStyle=i%5?'rgba(255,205,120,0.95)':'rgba(160,220,255,0.95)';c.fillRect(x,y,4,3);}
  // houses with roofs along Elm Street
  for(let i=0;i<12;i++){const x=150+i*58,y=676+((i*29)%22);c.fillStyle='#3a2438';c.fillRect(x,y,34,22);
    c.fillStyle='#5a3049';c.beginPath();c.moveTo(x-3,y);c.lineTo(x+17,y-13);c.lineTo(x+37,y);c.fill();
    c.fillStyle='#ffd98a';c.fillRect(x+7,y+8,6,7);c.fillRect(x+21,y+8,6,7);}}
function lake(c,t){const gr=c.createLinearGradient(0,600,0,780);gr.addColorStop(0,'#2a7fc4');gr.addColorStop(1,'#123f74');
  c.fillStyle=gr;c.beginPath();c.ellipse(250,712,330,86,0,0,7);c.fill();
  c.strokeStyle='rgba(190,235,255,0.75)';c.lineWidth=2;
  for(let i=0;i<9;i++){c.beginPath();c.ellipse(250,712,60+i*32,14+i*8,0,0.2,2.6);c.stroke();}
  txt(c,'LAKE SORROW · SCOOP ZONE',250,646,13,'#bfe9ff',800,'center');}
function plane(c,x,y,s,bank,t){c.save();c.translate(x,y);c.rotate(bank*Math.PI/180*0.55);c.scale(s,s);
  // water arc falling from belly
  c.strokeStyle='rgba(84,200,255,0.85)';c.lineWidth=13;c.lineCap='round';c.beginPath();
  c.moveTo(0,26);c.quadraticCurveTo(28,120,86,212);c.stroke();
  c.strokeStyle='rgba(190,240,255,0.9)';c.lineWidth=5;c.beginPath();c.moveTo(-8,26);c.quadraticCurveTo(16,116,70,204);c.stroke();
  for(let i=0;i<26;i++){c.fillStyle='rgba(140,220,255,0.9)';c.beginPath();
    c.arc(20+((i*37)%90),70+((i*53)%150),3+(i%3),0,7);c.fill();}
  // tail
  c.fillStyle='#c62f2f';c.beginPath();c.moveTo(-10,-8);c.lineTo(-38,-46);c.lineTo(-14,-50);c.lineTo(8,-14);c.fill();
  c.fillStyle='#f4f0e6';c.fillRect(-66,-14,44,10);
  // wings (twin prop, high wing)
  const wg=c.createLinearGradient(-190,0,190,0);wg.addColorStop(0,'#e8e2d4');wg.addColorStop(0.5,'#fffaf0');wg.addColorStop(1,'#e8e2d4');
  c.fillStyle=wg;c.beginPath();c.moveTo(-196,16);c.lineTo(-34,-12);c.lineTo(34,-12);c.lineTo(196,16);c.lineTo(178,34);c.lineTo(-178,34);c.closePath();c.fill();
  c.fillStyle='#c62f2f';c.fillRect(-196,14,34,18);c.fillRect(162,14,34,18);
  txt(c,'09',-186,30,15,'#fff',900);txt(c,'09',170,30,15,'#fff',900);
  // engines + prop discs
  for(const ex of[-104,104]){c.fillStyle='#8c2b2b';rr(c,ex-17,-4,34,42,12);c.fill();
    c.strokeStyle='rgba(255,255,255,0.55)';c.lineWidth=3;c.beginPath();c.ellipse(ex,14,7,44,0,0,7);c.stroke();
    c.strokeStyle='rgba(30,20,20,0.8)';c.lineWidth=5;const a=t*38+ex;
    c.beginPath();c.moveTo(ex,14-40*Math.cos(a));c.lineTo(ex,14+40*Math.cos(a));c.stroke();}
  // fuselage
  const fg=c.createLinearGradient(0,-34,0,40);fg.addColorStop(0,'#fffaf0');fg.addColorStop(0.65,'#f0e6d2');fg.addColorStop(1,'#c62f2f');
  c.fillStyle=fg;c.beginPath();c.ellipse(0,2,34,46,0,0,7);c.fill();
  c.fillStyle='#1d2b3a';c.beginPath();c.ellipse(0,-24,19,13,0,0,7);c.fill();
  c.fillStyle='rgba(140,220,255,0.9)';c.beginPath();c.ellipse(-6,-27,7,5,-0.4,0,7);c.fill();
  txt(c,'EMBERLINE',0,16,11,'#8c1f1f',900,'center');
  c.fillStyle=AMBER;c.fillRect(-34,24,68,6);
  c.restore();}
function sky(c,t){const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#241a4d');gr.addColorStop(0.42,'#6d2a5e');
  gr.addColorStop(0.68,'#c94f2e');gr.addColorStop(0.86,'#f08a2e');gr.addColorStop(1,'#3a2038');
  c.fillStyle=gr;c.fillRect(0,0,W,H);
  c.fillStyle='#ffd98a';c.beginPath();c.arc(1010,470,58,0,7);c.fill();
  c.fillStyle='rgba(255,170,80,0.35)';c.beginPath();c.arc(1010,470,96,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,0.85)';for(let i=0;i<80;i++){c.fillRect((i*167)%W,(i*89)%240,2,2);}
  ridge(c,560,150,'#4a2750',1.7,t);ridge(c,640,120,'#38203f',4.2,t);ridge(c,730,90,'#28182f',7.9,t);}
function ringTarget(c,x,y,r,t){c.strokeStyle=GREEN;c.lineWidth=6;c.beginPath();c.arc(x,y,r,0,7);c.stroke();
  c.strokeStyle='rgba(126,231,135,0.4)';c.lineWidth=14;c.beginPath();c.arc(x,y,r+8,0,7);c.stroke();
  txt(c,'DROP GATE 8/9',x,y-r-16,14,GREEN,900,'center');}
function instruments(c,g){const labels=[['SPD',Math.round(g.kt)+' kt'],['ALT',Math.round(g.alt)+' ft'],['HDG',String(Math.round(g.hdg)).padStart(3,'0')+'°'],
  ['TANK',Math.round(g.tank)+'%'],['FUEL',Math.round(g.fuel)+'%'],['WIND',g.wind+' kt W']];
  labels.forEach((L,i)=>{const x=300+i*114,y=706;c.fillStyle='rgba(16,12,24,0.9)';rr(c,x,y,104,66,12);c.fill();
    c.strokeStyle=LINE;c.stroke();txt(c,L[0],x+52,y+20,11,AMBER,800,'center');
    txt(c,L[1],x+52,y+50,21,INK,900,'center');});}
function hud(c,g){const s=SORTIES[g.sortie];
  // top: heading tape + race bars + countdown
  panel(c,300,12,680,64);txt(c,'EMBERLINE · SORTIE '+(g.sortie+1)+'/9 — '+s.name.toUpperCase(),640,34,15,INK,900,'center');
  for(let i=-4;i<=4;i++){const x=640+i*62;txt(c,String(((Math.round(g.hdg)+i*15)%360+360)%360).padStart(3,'0'),x,62,12,i?'#a99':'#fff',i?600:900,'center');}
  c.fillStyle=AMBER;c.beginPath();c.moveTo(640,40);c.lineTo(632,30);c.lineTo(648,30);c.fill();
  panel(c,12,12,272,118,'THE CONTAINMENT RACE');
  bar(c,24,52,248,15,g.fire/100,RED,'FIRE FRONT '+Math.round(g.fire)+'%');
  bar(c,24,92,248,15,g.contained/100,BLUE,'CONTAINED '+Math.round(g.contained)+'%');
  txt(c,'🏠 '+g.houses+'/'+g.housesTotal+' houses standing',24,122,14,GREEN,800);
  panel(c,996,12,272,118,'DARK IN 4:47');
  txt(c,'4:47',1132,66,40,INK,900,'center');
  txt(c,'score '+g.score.toLocaleString()+' · best '+(g.best||184250).toLocaleString(),1132,92,13,DIM,700,'center');
  txt(c,'drops '+g.drops+' · scoops '+g.scoops+' · accuracy '+g.accuracy+'%',1132,114,13,DIM,700,'center');
  // left mission checklist
  panel(c,12,142,272,196,'MISSION — '+s.place.toUpperCase());
  s.stages.forEach((st,i)=>{txt(c,(i<g.stage?'✓ ':i===g.stage?'▸ ':'○ ')+st,24,176+i*30,14,i<g.stage?GREEN:i===g.stage?INK:DIM,700);});
  txt(c,'BONUS GOALS',24,272,12,AMBER,800);
  s.bonus.forEach((b,i)=>txt(c,'★ '+b,24,294+i*24,13,PINK,700));
  // right damage + decision
  panel(c,996,142,272,150,'AIRCRAFT — TANKER 09');
  const parts=[['Engine',g.parts.engine],['L flap',g.parts.flap],['Aileron',g.parts.aileron],['Tank doors',g.parts.tankDoors]];
  parts.forEach((p,i)=>bar(c,1008,184+i*28,190,10,p[1]/100,p[1]>85?GREEN:AMBER,p[0]+' '+p[1]+'%'));
  const d=DECISIONS[g.decision%DECISIONS.length];
  c.fillStyle='rgba(90,16,10,0.92)';rr(c,996,304,272,132,12);c.fill();c.strokeStyle=RED;c.lineWidth=2;c.stroke();
  txt(c,'⚠ '+d.q,1008,330,12.5,'#ffd98a',900);
  txt(c,'[1] '+d.a,1010,358,16,INK,900);txt(c,d.ae,1024,380,12.5,DIM,600);
  txt(c,'[2] '+d.b,1010,406,16,INK,900);txt(c,d.be,1024,428,12.5,DIM,600);
  // chain banner + radio + keys
  if(g.bannerT>0||true){txt(c,(g.banner||'ON RAILS! x4'),640,150,34,AMBER,900,'center');
    txt(c,CHAIN[Math.min(3,Math.floor(g.chain/2))]+' · chain x'+g.chainMult+' · drop gate '+g.rings+'/'+g.ringsTotal,640,176,15,INK,800,'center');}
  const r=RADIO[g.radio%RADIO.length];
  panel(c,300,640,680,52);txt(c,'📻 '+r[0]+': “'+r[1]+'”',640,672,14.5,INK,700,'center');
  txt(c,'W/S pitch · A/D roll · Shift/Ctrl throttle · SPACE drop · F scoop · C cockpit · 1/2 decide',640,792,13,DIM,700,'center');
  instruments(c,g);
  if(g.msgT>0) txt(c,g.message,640,210,20,RED,900,'center');
}
export function drawFly(c,g,t){sky(c,t);smoke(c,t);lake(c,t);town(c,t);
  flames(c,820,1270,742,t,120,2.1);flames(c,640,980,768,t+2,60,1.1);flames(c,1080,1270,640,t+4,50,1.4);
  txt(c,'FIRE LINE — ELM STREET',1060,478,15,'#ffd98a',900,'center');
  // runway strip ahead-left
  c.fillStyle='#241c2c';c.beginPath();c.moveTo(430,800);c.lineTo(560,610);c.lineTo(610,610);c.lineTo(620,800);c.fill();
  c.strokeStyle='#fff7ea';c.lineWidth=3;c.setLineDash([16,14]);c.beginPath();c.moveTo(525,800);c.lineTo(585,612);c.stroke();c.setLineDash([]);
  txt(c,'STRIP 09',585,600,13,INK,900,'center');
  ringTarget(c,640,330,86,t);
  plane(c,640+g.x*90,430,1.25,g.bank,t);
  hud(c,g);}
export function drawCockpit(c,g,t){sky(c,t);smoke(c,t);lake(c,t);town(c,t);flames(c,640,1270,760,t,120,1.3);
  ringTarget(c,640,320,110,t);
  // cockpit frame + glareshield
  c.fillStyle='#17101f';c.beginPath();c.moveTo(0,H);c.lineTo(0,610);c.quadraticCurveTo(640,520,W,610);c.lineTo(W,H);c.fill();
  c.strokeStyle='#3a2a44';c.lineWidth=26;c.beginPath();c.moveTo(60,H);c.lineTo(300,120);c.moveTo(1220,H);c.lineTo(980,120);c.stroke();
  txt(c,'FINAL APPROACH — SCOOP RUN',640,120,30,AMBER,900,'center');
  txt(c,'gear up · tank doors armed · 92 kt · wind 19 kt W',640,150,16,INK,700,'center');
  // attitude ball + gauges
  const gauges=[['SPD',Math.round(g.kt)],['ALT',Math.round(g.alt)],['TANK',Math.round(g.tank)+'%'],['FUEL',Math.round(g.fuel)+'%'],['FIRE',Math.round(g.fire)+'%'],['HOUSES',g.houses+'/'+g.housesTotal]];
  gauges.forEach((L,i)=>{const x=210+i*150,y=640;c.fillStyle='#0e0a16';c.beginPath();c.arc(x,y,58,0,7);c.fill();
    c.strokeStyle=LINE;c.lineWidth=2;c.stroke();txt(c,L[0],x,y-14,12,AMBER,800,'center');txt(c,''+L[1],x,y+22,24,INK,900,'center');});
  panel(c,12,142,300,210,'LANDING / SCOOP CHECKLIST');
  ['✓ Tank doors armed','✓ Scoop probes down','✓ 92 kt on the step','▸ Lake Sorrow in sight','○ Climb out heavy'].forEach((s,i)=>
    txt(c,s,26,180+i*34,16,i<3?GREEN:INK,700));
  const d=DECISIONS[3];c.fillStyle='rgba(90,16,10,0.92)';rr(c,952,142,316,132,12);c.fill();c.strokeStyle=RED;c.stroke();
  txt(c,'⚠ '+d.q,968,170,15,'#ffd98a',900);txt(c,'[K] '+d.a,968,200,16,INK,900);txt(c,d.ae,982,222,12.5,DIM,600);
  txt(c,'[J] '+d.b,968,248,16,INK,900);txt(c,d.be,982,270,12.5,DIM,600);
  const r=RADIO[3];panel(c,300,742,680,44);txt(c,'📻 '+r[0]+': “'+r[1]+'”',640,770,14,INK,700,'center');
  txt(c,'W/S pitch · A/D roll · F scoop · SPACE drop · C chase view',640,52,14,DIM,700,'center');}
export function drawTurnaround(c,g,t){sky(c,t);ridge(c,760,60,'#1d1226',3,t);
  txt(c,'TURNAROUND — LAKE SORROW STRIP',640,64,34,INK,900,'center');
  txt(c,'Mara has the hose. The fire does not wait: every refit is priced in minutes.',640,96,16,DIM,700,'center');
  plane(c,640,300,0.95,0,t);
  panel(c,60,420,1160,240,'CHOOSE ONE REFIT  (14 in the campaign · owned: '+g.refitsOwned.length+')');
  REFITS.slice(0,6).forEach((r,i)=>{const x=84+(i%3)*384,y=462+Math.floor(i/3)*96;
    c.fillStyle=i===g.turnaroundPick?'rgba(255,176,58,0.22)':'rgba(255,255,255,0.06)';rr(c,x,y,360,80,12);c.fill();
    c.strokeStyle=i===g.turnaroundPick?AMBER:LINE;c.stroke();
    txt(c,'['+(i+1)+'] '+r[0],x+16,y+32,17,INK,900);txt(c,r[1],x+16,y+58,13.5,DIM,600);});
  panel(c,60,676,1160,96,'SORTIE BOARD');
  SORTIES.forEach((s,i)=>{const x=84+i*126;txt(c,'S'+(i+1),x+44,714,13,AMBER,900,'center');
    txt(c,i<g.sortie?['S','A','A','B','S','A','B','A'][i]:i===g.sortie?'FLYING':'—',x+44,748,22,i===g.sortie?GREEN:INK,900,'center');});
  txt(c,'1–6 refit · ENTER next sortie · houses '+g.houses+'/'+g.housesTotal+' · contained '+Math.round(g.contained)+'%',640,792,14,DIM,700,'center');}
export function drawSettlement(c,g,t){sky(c,t);flames(c,1050,1270,780,t,30,0.5);
  txt(c,g.houses>=g.housesTotal-2?'EVERYONE SLEEPS AT HOME':'THE VALLEY STANDS',640,70,40,INK,900,'center');
  txt(c,'EMBERLINE campaign logbook · 9 sorties · 27 stages · 14 refits · 36 feats',640,104,16,DIM,700,'center');
  panel(c,70,132,520,430,'FLIGHT RECORDER — CONTAINMENT %');
  c.strokeStyle=BLUE;c.lineWidth=4;c.beginPath();
  for(let i=0;i<=40;i++){const x=100+i*11.5,y=520-Math.min(340,(i*9+Math.sin(i*0.7)*26));i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  c.strokeStyle=RED;c.lineWidth=3;c.beginPath();
  for(let i=0;i<=40;i++){const x=100+i*11.5,y=520-Math.min(340,(i*7.4+Math.cos(i*0.5)*20));i?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
  txt(c,'— contained',110,168,14,BLUE,800);txt(c,'— fire front',250,168,14,RED,800);
  [['DIRECT HIT',180,300],['WIND SHIFT',330,240],['LAST DROP',470,190]].forEach(e=>{c.fillStyle=AMBER;
    c.beginPath();c.arc(e[1],e[2],6,0,7);c.fill();txt(c,e[0],e[1],e[2]-14,12,AMBER,900,'center');});
  panel(c,630,132,580,430,'TOUCHDOWN + CAMPAIGN GRADE');
  txt(c,g.grade||'S',920,300,120,AMBER,900,'center');txt(c,'CAMPAIGN GRADE',920,340,15,DIM,800,'center');
  const rows=[['Houses standing',g.houses+' / '+g.housesTotal],['Containment',Math.round(g.contained)+'%'],
    ['Drops / scoops',g.drops+' / '+g.scoops],['Drop accuracy',g.accuracy+'%'],
    ['Sink rate','−142 fpm · centreline 0.4 m'],['Score',g.score.toLocaleString()]];
  rows.forEach((r,i)=>{txt(c,r[0],670,392+i*30,15,DIM,700);txt(c,''+r[1],1170,392+i*30,15,INK,900,'right');});
  panel(c,70,586,1140,150,'FEATS  '+g.feats.size+' / 36');
  FEATS.slice(0,18).forEach((f,i)=>{const x=92+(i%6)*188,y=632+Math.floor(i/6)*36;
    txt(c,(g.feats.has(f)||i<11?'★ ':'☆ ')+f,x,y,13.5,g.feats.has(f)||i<11?AMBER:DIM,700);});
  txt(c,'ENTER fly again · every house on Elm Street still has a roof tonight',640,776,15,INK,700,'center');}
export function drawTitle(c,g,t){sky(c,t);smoke(c,t);lake(c,t);town(c,t);flames(c,700,1270,760,t,100,1.1);
  plane(c,640,400,1.3,0,t);
  txt(c,'EMBERLINE',640,130,84,INK,900,'center');
  txt(c,'Scoop the lake. Drop on the fire line. Keep every house standing until dark.',640,172,20,'#ffd98a',700,'center');
  txt(c,'9 sorties · 27 stages · 14 refits · 36 feats · one valley',640,206,16,DIM,700,'center');
  panel(c,440,600,400,74);txt(c,'ENTER — FLY SORTIE 1',640,646,22,GREEN,900,'center');
  txt(c,'W/S pitch · A/D roll · SPACE drop · F scoop · C cockpit · 1/2 decide',640,716,15,DIM,700,'center');}
export function draw(c,g,t){ if(g.screen==='title')return drawTitle(c,g,t);
  if(g.screen==='turnaround')return drawTurnaround(c,g,t);
  if(g.screen==='settlement')return drawSettlement(c,g,t);
  if(g.view==='cockpit')return drawCockpit(c,g,t);
  return drawFly(c,g,t); }
