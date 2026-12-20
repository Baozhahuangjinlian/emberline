// EMBERLINE campaign data: 9 sorties, 27 stages, 14 refits, 36 feats.
// A dusk wildfire water-bomber campaign over the Cinderpine valley: scoop the
// lake, drop on the fire line, and keep the houses standing until dark.
export const SORTIES = [
  { name:'First Smoke over Cinderpine', place:'Cinderpine Ridge', wind:8,  fire:34, houses:14, stages:['Scoop Lake Sorrow','Drop on the ridge line','Land strip 09'], bonus:['No house lost','Tank never dry'] },
  { name:'The Orchard Wall',            place:'Marrow Orchard',   wind:11, fire:41, houses:18, stages:['Thread the smoke gates','Paint the orchard wall','Scoop under the bridge'], bonus:['Chain x6','Drop accuracy 80%'] },
  { name:'Schoolhouse Corner',          place:'Tern Schoolhouse', wind:13, fire:47, houses:22, stages:['Hold the school corner','Refill in crosswind','Beat the wind shift'], bonus:['Save all 22 houses','No hull damage'] },
  { name:'Grain Silo Run',              place:'Hollow Silos',     wind:15, fire:52, houses:19, stages:['Low pass over the silos','Drop through the ember column','Climb out heavy'], bonus:['Scoop at 92 kt','Containment 60%'] },
  { name:'The Night the Wind Turned',   place:'Vesper Hollow',    wind:19, fire:58, houses:26, stages:['Read the wind arrow','Cut the flank off','Land on lamps only'], bonus:['Decision streak 3','Houses 26/26'] },
  { name:'Clinic on the Hill',          place:'St. Brigid Clinic',wind:17, fire:63, houses:24, stages:['Shield the clinic roof','Two scoops, one pass','Evac corridor open'], bonus:['Clinic untouched','Chain x8 ON RAILS'] },
  { name:'Reservoir Gambit',            place:'Lake Sorrow Dam',  wind:21, fire:69, houses:31, stages:['Scoop the reservoir','Spend the last tank well','Outrun the crown fire'], bonus:['Containment 75%','Fuel above 15%'] },
  { name:'Ember Rain',                  place:'Cinderpine Town',  wind:24, fire:76, houses:38, stages:['Fly the ember rain','Save Main Street','Final scoop at dusk'], bonus:['Main Street stands','No go-around'] },
  { name:'Everyone Sleeps at Home',     place:'Cinderpine Valley',wind:26, fire:84, houses:44, stages:['The last fire line','Drop the valley shut','Land, lights out'], bonus:['44 houses standing','S grade'] },
];
export const REFITS = [
  ['Bigger tank +900 L','−6 min of fire time'],['Foam concentrate','drops +18% containment, −4 min'],
  ['Hull patch kit','repair 30% hull, −5 min'],['Turbo scoop','scoop 2x faster, +3 kt stall'],
  ['Night lamps','landing window +40%, −3 min'],['Spare prop blade','engine damage halved, −7 min'],
  ['Wind vanes','wind read exact, −2 min'],['Extra fuel bladder','+22% fuel, −4 min'],
  ['Retardant pods','two mini-drops, −6 min'],['Crew chief Mara','turnaround −50%, −8 min'],
  ['Smoke filters','cockpit clear in smoke, −3 min'],['Drop computer','accuracy ring shown, −5 min'],
  ['Lightweight doors','tank cycle −30%, −4 min'],['Town siren link','houses evacuate faster, −2 min'],
];
export const FEATS = ['First Scoop','Direct Hit','ON RAILS x8','School Saved','Clinic Shield','Main Street Stands',
 'Wind Reader','Night Landing','Full Tank Hero','No House Lost','Chain x6','Scoop at Speed','Foam Artist',
 'Flank Cutter','Dusk Patrol','Reservoir Ace','Ember Dancer','Perfect Drop','Go-Around Saved','Hull of Iron',
 'Fuel Miser','Two Scoops One Pass','Crown Fire Outrun','Lamps Only','S Grade','Valley Shut','Crew Chief Trust',
 'Smoke Runner','Retardant Rain','Last Tank','Dawn After','44 Standing','Zero Damage','Decision Streak','Lake Sorrow Legend','Everyone Home'];
export const RADIO = [
  ['MARA (crew chief)','Tank doors armed. Lake Sorrow is glass — take her low.'],
  ['TOWER','Wind veering west, 19 knots. The flank is yours to cut.'],
  ['MAYOR ELLIS','Main Street is watching your lights, Emberline.'],
  ['MARA','Scoop run clean. That is a full tank of second chances.'],
  ['TOWER','Crown fire jumped the ridge — houses on Elm in 4 minutes.'],
  ['JUNIPER (spotter)','I can see your drop shadow. Right on the line!'],
];
export const DECISIONS = [
  { q:'WIND SHIFT — ELM STREET IN 4:00', a:'DROP NOW on Elm', ae:'save 12 houses · tank 40% spent', b:'REFILL at the lake', be:'+90 s · fire +18% · full tank' },
  { q:'BINGO FUEL — 14% LEFT', a:'ONE MORE DROP', ae:'containment +9% · land on fumes', b:'RTB NOW', be:'keep the aircraft · fire +12%' },
  { q:'SMOKE COLUMN AHEAD', a:'PUNCH THROUGH', ae:'save 70 s · hull −8% risk', b:'CLIMB AROUND', be:'+70 s · tank slosh −15%' },
  { q:'SHORT FINAL · COMMIT?', a:'LAND, TANK EMPTY', ae:'turnaround 6 min · wind rising', b:'GO AROUND', be:'+3 min · one more scoop' },
];
export const CHAIN = ['STEADY','SMOOTH','IN THE GROOVE','ON RAILS'];
