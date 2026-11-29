// StellarIndex — demo data and logic for the functional prototype
// Extracted from the canvas "Astro Journal UI" (29 Nov 2026, desktop redesign: navigation rail, night drawer, Import tabs).
// Paste the parts a screen needs into the Lovable prompt. The "UI view-models" section at the end returns exactly what each
// desktop and mobile screen shows, so components only map these values to markup.
// All people, clubs, shops, prices and events are fictional sample data; places are real.
/* eslint-disable @typescript-eslint/no-explicit-any */

// ---------------------------------------------------------------- Palettes (Home set; Journal adds `solid`)
export const SI_PALS = {
  'Polar Night': { bg:'#060A16', glow:'rgba(124,96,210,0.20)', veil:'rgba(6,10,22,0.55)', panel:'rgba(12,18,36,0.6)', raised:'rgba(22,31,58,0.78)', cover:'rgba(10,15,31,0.8)', chip:'rgba(141,178,255,0.12)', line:'rgba(160,180,230,0.14)', line2:'rgba(160,180,230,0.28)', text:'#E7ECF7', muted:'#9EAAC6', faint:'#7F8BA8', accent:'#8DB2FF', accentInk:'#06122E', accentSoft:'rgba(141,178,255,0.15)', accent2:'#C7A8FF', good:'#7FD8A8', warn:'#F2C46D', bad:'#F08A8A', moonLit:'#E9EDF6', moonDark:'rgba(160,180,230,0.16)', starTint:['#FFFFFF','#D6E4FF','#FFE9CF','#E3D6FF'] },
  'Violet Horizon': { bg:'#0B0716', glow:'rgba(220,112,170,0.22)', veil:'rgba(11,7,22,0.55)', panel:'rgba(23,15,42,0.6)', raised:'rgba(38,26,66,0.78)', cover:'rgba(19,12,36,0.8)', chip:'rgba(196,165,255,0.13)', line:'rgba(200,170,240,0.15)', line2:'rgba(200,170,240,0.28)', text:'#F1EBF9', muted:'#B6A8CF', faint:'#9384AE', accent:'#C4A5FF', accentInk:'#1A0B36', accentSoft:'rgba(196,165,255,0.16)', accent2:'#FF9EC4', good:'#86DDB0', warn:'#F5C77A', bad:'#FF8F9E', moonLit:'#F1EBF9', moonDark:'rgba(200,170,240,0.16)', starTint:['#FFFFFF','#E7DCFF','#FFD9E8','#D8E4FF'] },
  'Teal Meridian': { bg:'#041010', glow:'rgba(60,170,160,0.18)', veil:'rgba(4,16,16,0.55)', panel:'rgba(8,25,25,0.6)', raised:'rgba(14,40,40,0.78)', cover:'rgba(6,21,21,0.8)', chip:'rgba(95,224,196,0.12)', line:'rgba(140,220,210,0.14)', line2:'rgba(140,220,210,0.27)', text:'#E4F3F1', muted:'#97BAB6', faint:'#789F9A', accent:'#5FE0C4', accentInk:'#032620', accentSoft:'rgba(95,224,196,0.14)', accent2:'#9CC6FF', good:'#9BE29A', warn:'#F0C674', bad:'#F2958A', moonLit:'#E4F3F1', moonDark:'rgba(140,220,210,0.15)', starTint:['#FFFFFF','#D4F5EE','#DDE9FF','#FFF1D6'] },
  'Observatory Amber': { bg:'#0B0907', glow:'rgba(210,130,60,0.16)', veil:'rgba(11,9,7,0.55)', panel:'rgba(25,20,15,0.6)', raised:'rgba(40,32,24,0.78)', cover:'rgba(20,16,12,0.8)', chip:'rgba(240,180,106,0.12)', line:'rgba(240,210,170,0.13)', line2:'rgba(240,210,170,0.26)', text:'#F4EDE3', muted:'#BCAF9C', faint:'#9C8F7C', accent:'#F0B46A', accentInk:'#2A1704', accentSoft:'rgba(240,180,106,0.15)', accent2:'#93B6EC', good:'#A9D98C', warn:'#F0B46A', bad:'#F09A84', moonLit:'#F4EDE3', moonDark:'rgba(240,210,170,0.15)', starTint:['#FFFFFF','#FFEBD0','#DCE6FF','#FFF6E8'] },
  'Night Vision': { bg:'#070101', glow:'rgba(120,12,0,0.20)', veil:'rgba(7,1,1,0.6)', panel:'rgba(24,4,3,0.6)', raised:'rgba(38,8,6,0.82)', cover:'rgba(18,3,2,0.8)', chip:'rgba(255,74,54,0.12)', line:'rgba(255,74,54,0.16)', line2:'rgba(255,74,54,0.30)', text:'#FF6B57', muted:'#E0503F', faint:'#D64A3A', accent:'#FF4A36', accentInk:'#1A0200', accentSoft:'rgba(255,74,54,0.15)', accent2:'#FF7A62', good:'#FF6B57', warn:'#FF7A5C', bad:'#FF4A36', moonLit:'#FF6B57', moonDark:'rgba(255,74,54,0.18)', starTint:['#FF5A48','#E04A3A','#FF7462','#C9402F'] }
};

// ---------------------------------------------------------------- Nightly-challenge nebula colours and gradient
export const NEB_COLORS = {
  'Polar Night': ['#D65CAA', '#7A5CFF', '#4FC8C8'], 'Violet Horizon': ['#FF7EB6', '#A77BFF', '#6FD0E0'],
  'Teal Meridian': ['#5FE0C4', '#7AA8FF', '#C47BFF'], 'Observatory Amber': ['#F0A06A', '#D46A8A', '#8A6AD4'],
  'Night Vision': ['#FF4A36', '#B3261A', '#FF7A62']
};
export const nebula = (c: string[], base: string) => 'radial-gradient(90% 130% at 0% 100%, ' + c[0] + '59 0%, transparent 62%), radial-gradient(80% 120% at 100% 0%, ' + c[2] + '4D 0%, transparent 62%), linear-gradient(120deg, ' + c[1] + '47 0%, ' + c[1] + '17 65%), ' + base;

// ---------------------------------------------------------------- Site, Moon reference and calendar range
export const SI_SYN = 29.530588853;
export const SI_REF = Date.UTC(2026, 10, 9, 7, 1);
export const SI_TODAY = { y: 2026, m: 10, d: 28 };
export const SI_MONTHS = [{ y: 2026, m: 10 }, { y: 2026, m: 11 }, { y: 2027, m: 0 }, { y: 2027, m: 1 }];
export const SI_MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const SI_WD = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

// ---------------------------------------------------------------- Moon phases and sky events
export const SI_PHASE_DAYS = {
  '2026-11-09':['New Moon','08:01'], '2026-11-17':['First Quarter','12:49'], '2026-11-24':['Full Moon','15:55'],
  '2026-12-01':['Last Quarter','07:15'], '2026-12-09':['New Moon','01:53'], '2026-12-17':['First Quarter','06:44'], '2026-12-24':['Full Moon','02:30'], '2026-12-30':['Last Quarter','20:00'],
  '2027-01-07':['New Moon','21:24'], '2027-01-15':['First Quarter','21:37'], '2027-01-22':['Full Moon','13:19'], '2027-01-29':['Last Quarter','11:52'], '2027-02-06':['New Moon','16:54']
};
export const SI_EVENTS = {
  '2026-12-13': [{ k:'meteor', label:'Geminids', title:'Geminids meteor shower — peak', detail:'Night of 13–14 Dec · ZHR up to ~150 · radiant near Castor, high after 22:00 · thin crescent sets early' }],
  '2026-12-14': [{ k:'meteor', label:'Geminids', title:'Geminids — post-peak night', detail:'Rates still elevated · radiant in Gemini' }],
  '2026-12-21': [{ k:'season', label:'Solstice', title:'December solstice — 21:50 CET', detail:'Longest night of the year in Belgrade, ≈ 15 h from sunset to sunrise' }],
  '2026-12-22': [{ k:'meteor', label:'Ursids', title:'Ursids meteor shower — peak', detail:'ZHR ~10 · radiant in Ursa Minor (circumpolar) · bright Moon this year' }],
  '2027-01-03': [{ k:'meteor', label:'Quadrantids', title:'Quadrantids meteor shower — peak', detail:'Night of 3–4 Jan · ZHR up to ~110, short peak · radiant in Boötes, best before dawn · thin waning crescent' }]
};

// ---------------------------------------------------------------- Targets and gear recommendations
export const SI_TARGETS = [
  { id:'M45', name:'M45 · Pleiades', short:'M45', type:'Open cluster', con:'Taurus', ra:3.790, dec:24.12, mag:1.6, size:'110′', dso:true, bright:true },
  { id:'M42', name:'M42 · Orion Nebula', short:'M42', type:'Emission nebula', con:'Orion', ra:5.588, dec:-5.39, mag:4.0, size:'85′ × 60′', dso:true, bright:true },
  { id:'M31', name:'M31 · Andromeda Galaxy', short:'M31', type:'Spiral galaxy', con:'Andromeda', ra:0.712, dec:41.27, mag:3.4, size:'178′ × 63′', dso:true, bright:false },
  { id:'NGC869', name:'NGC 869/884 · Double Cluster', short:'Double Cluster', type:'Open clusters', con:'Perseus', ra:2.333, dec:57.13, mag:3.7, size:'2 × 30′', dso:true, bright:true },
  { id:'NGC2237', name:'NGC 2237 · Rosette Nebula', short:'Rosette', type:'Emission nebula', con:'Monoceros', ra:6.532, dec:5.0, mag:9.0, size:'80′ × 60′', dso:true, bright:false },
  { id:'M33', name:'M33 · Triangulum Galaxy', short:'M33', type:'Spiral galaxy', con:'Triangulum', ra:1.564, dec:30.66, mag:5.7, size:'70′ × 40′', dso:true, bright:false },
  { id:'M1', name:'M1 · Crab Nebula', short:'M1', type:'Supernova remnant', con:'Taurus', ra:5.575, dec:22.01, mag:8.4, size:'6′ × 4′', dso:true, bright:false },
  { id:'M35', name:'M35', short:'M35', type:'Open cluster', con:'Gemini', ra:6.150, dec:24.33, mag:5.3, size:'28′', dso:true, bright:true },
  { id:'JUP', name:'Jupiter', short:'Jupiter', type:'Planet', con:'Cancer (approx.)', ra:9.1, dec:17.0, mag:-2.5, size:'≈ 44″', dso:false, bright:true },
  { id:'SAT', name:'Saturn', short:'Saturn', type:'Planet', con:'Pisces (approx.)', ra:0.6, dec:1.5, mag:0.9, size:'≈ 17″', dso:false, bright:true }
];
export const SI_RECS = {
  M45: [{ mode:'Imaging', parts:['RedCat 51','ASI533MC Pro','UV/IR cut'], stats:'FOV 2.59° × 2.59° · 3.10″/px · f/4.9', why:'Whole cluster plus Merope nebulosity fits with margin.' },{ mode:'Visual', parts:['Skyliner 200P','ES 24 mm 82°'], stats:'50× · exit pupil 4.0 mm · TFOV 1.64°', why:'Widest true field you own — frames the full cluster.' }],
  M42: [{ mode:'Imaging', parts:['Evostar 72ED','ASI533MC Pro','UV/IR cut'], stats:'FOV 1.54° × 1.54° · 1.85″/px · f/5.8', why:'Frames M42 + M43 + Running Man; short subs for the core.' },{ mode:'Visual', parts:['Skyliner 200P','Hyperion 13 mm','UHC-S'], stats:'92× · exit pupil 2.2 mm · TFOV 0.74°', why:'Trapezium and the nebula wings at medium power.' }],
  M31: [{ mode:'Imaging', parts:['RedCat 51','Canon EOS 6D (mod)'], stats:'FOV 8.25° × 5.50° · 5.40″/px · f/4.9', why:'At 3°, M31 overflows the ASI533 frame — use the full-frame body.' },{ mode:'Visual', parts:['Skyliner 200P','ES 24 mm 82°'], stats:'50× · exit pupil 4.0 mm · TFOV 1.64°', why:'Core, M32 and M110 in one field.' }],
  NGC869: [{ mode:'Visual', parts:['Skyliner 200P','ES 24 mm 82°'], stats:'50× · exit pupil 4.0 mm · TFOV 1.64°', why:'Both clusters sit ≈ 0.5° apart — they share the field.' },{ mode:'Imaging', parts:['RedCat 51','ASI533MC Pro','UV/IR cut'], stats:'FOV 2.59° × 2.59° · 3.10″/px', why:'Tight star colours at f/4.9.' }],
  NGC2237: [{ mode:'Imaging', parts:['RedCat 51','ASI533MC Pro','L-eXtreme'], stats:'FOV 2.59° × 2.59° · 3.10″/px · Hα + OIII', why:'Dual narrowband cuts the Moon and city glow.' },{ mode:'Visual', parts:['Skyliner 200P','ES 24 mm 82°','Astronomik OIII'], stats:'50× · exit pupil 4.0 mm · TFOV 1.64°', why:'OIII makes the ring visible from a Bortle 4 site.' }],
  M33: [{ mode:'Imaging', parts:['RedCat 51','ASI533MC Pro','UV/IR cut'], stats:'FOV 2.59° × 2.59° · 3.10″/px', why:'70′ galaxy fits; needs a dark, moonless sky.' },{ mode:'Visual', parts:['Skyliner 200P','ES 24 mm 82°'], stats:'50× · exit pupil 4.0 mm · TFOV 1.64°', why:'Low surface brightness — low power, averted vision.' }],
  M1: [{ mode:'Imaging', parts:['Evostar 72ED','ASI533MC Pro','L-eXtreme'], stats:'FOV 1.54° × 1.54° · 1.85″/px', why:'Small target — longest focal length with a camera.' },{ mode:'Visual', parts:['Skyliner 200P','Hyperion 13 mm','UHC-S'], stats:'92× · exit pupil 2.2 mm · TFOV 0.74°', why:'Faint oval; UHC lifts the filaments slightly.' }],
  M35: [{ mode:'Visual', parts:['Skyliner 200P','ES 24 mm 82°'], stats:'50× · exit pupil 4.0 mm · TFOV 1.64°', why:'Look for NGC 2158 at the edge of the field.' },{ mode:'Imaging', parts:['Evostar 72ED','ASI533MC Pro'], stats:'FOV 1.54° × 1.54° · 1.85″/px', why:'Cluster pair framed together.' }],
  JUP: [{ mode:'Visual', parts:['Skyliner 200P','Delos 6 mm'], stats:'200× · exit pupil 1.0 mm · TFOV 0.36°', why:'Belts, GRS and moon transits on steady nights.' },{ mode:'Imaging', parts:['Skyliner 200P','2× Powermate','ASI462MC','ZWO ADC'], stats:'f/12 · 0.25″/px · lucky imaging', why:'ADC corrects dispersion at lower altitude.' }],
  SAT: [{ mode:'Visual', parts:['Skyliner 200P','Delos 6 mm'], stats:'200× · exit pupil 1.0 mm · TFOV 0.36°', why:'Rings nearly edge-on this season.' },{ mode:'Imaging', parts:['Skyliner 200P','2× Powermate','ASI462MC','ZWO ADC'], stats:'f/12 · 0.25″/px', why:'Capture while it is highest, early evening.' }]
};

// ---------------------------------------------------------------- Observing site and 16-night forecast
export const SI_SITE = { bortle:4, bortleClass:'Rural/suburban', sqm:'21.0', nelm:'6.3' };
export const SI_WX = {
  '2026-11-28':[12,4,0,8,1.8,3,4,72,6,-1,-5], '2026-11-29':[35,10,5,25,2.2,3,3,78,9,1,-3], '2026-11-30':[80,55,40,30,3.0,2,2,88,14,4,2],
  '2026-12-01':[95,85,60,20,3.4,1,1,94,18,6,5], '2026-12-02':[60,30,25,35,2.6,2,3,84,12,3,0], '2026-12-03':[20,8,5,12,1.6,4,4,70,7,-2,-7],
  '2026-12-04':[8,2,0,6,1.4,4,5,64,5,-4,-10], '2026-12-05':[15,5,0,12,1.7,3,4,68,8,-3,-8], '2026-12-06':[45,20,15,25,2.4,3,3,80,11,0,-3],
  '2026-12-07':[70,45,30,20,2.8,2,2,86,15,2,0], '2026-12-08':[55,25,20,30,2.5,2,3,82,10,1,-2], '2026-12-09':[25,10,5,15,1.9,3,4,74,6,-3,-7],
  '2026-12-10':[10,3,0,8,1.5,4,5,66,4,-5,-10], '2026-12-11':[18,6,2,12,1.7,4,4,70,6,-4,-9], '2026-12-12':[30,12,8,18,2.0,3,4,76,8,-2,-6],
  '2026-12-13':[14,5,0,10,1.6,4,5,68,5,-3,-8]
};

// ---------------------------------------------------------------- Missing piece + sample shop offers (quote requests)
export const SI_MISSING = {
  M31: { item:'0.8× reducer / flattener for the Evostar 72ED', why:'With your ASI533 it widens the field to 1.93° — the whole Andromeda core and M110 fit without the full-frame body.' },
  M42: { item:'2″ dual-band filter for the RedCat 51', why:'Pulls the Running Man and outer wings out of tonight’s moonlight with the camera you already use.' },
  M45: { item:'Dew heater strip for the RedCat 51', why:'Humidity reaches 72% tonight — a heater keeps the front lens clear through a two-hour run.' },
  _: { item:'Dew heater strip for the RedCat 51', why:'Late-autumn nights in Belgrade are humid — a heater keeps the front lens clear on long runs.' }
};
export const SI_OFFERS = [
  { shop:'Orion Optika · Belgrade', price:'€149', when:'Pickup tomorrow' },
  { shop:'Nebula Gear · Novi Sad', price:'€142', when:'Delivery in 2 days' },
  { shop:'SkyTech · Niš', price:'€155', when:'Delivery in 3 days' }
];

// ---------------------------------------------------------------- Gear inventory, rigs and sessions (Journal)
export const J_GEAR = {
  tel: { label:'Telescopes', single:true, items:[
    { id:'t1', name:'Sky-Watcher Skyliner 200P', spec:'Dobsonian · 200 mm · 1200 mm f/6', ap:200, fl:1200 },
    { id:'t2', name:'William Optics RedCat 51', spec:'Petzval APO · 51 mm · 250 mm f/4.9', ap:51, fl:250 },
    { id:'t3', name:'Sky-Watcher Evostar 72ED', spec:'ED doublet · 72 mm · 420 mm f/5.8', ap:72, fl:420 } ] },
  eye: { label:'Eyepieces', items:[
    { id:'e1', name:'Explore Scientific 82° 24 mm', spec:'24 mm · AFOV 82°', efl:24, afov:82 },
    { id:'e2', name:'Baader Hyperion 13 mm', spec:'13 mm · AFOV 68°', efl:13, afov:68 },
    { id:'e3', name:'Tele Vue Delos 6 mm', spec:'6 mm · AFOV 72°', efl:6, afov:72 },
    { id:'e4', name:'Baader Hyperion Zoom Mk IV', spec:'8–24 mm · AFOV 50–68°', efl:24, afov:50 } ] },
  fil: { label:'Filters', items:[
    { id:'f1', name:'Optolong L-eXtreme 2″', spec:'Dual narrowband · Hα + OIII 7 nm' },
    { id:'f2', name:'Baader UHC-S', spec:'Nebula · broadband' },
    { id:'f3', name:'Astronomik OIII 12 nm', spec:'OIII line filter' },
    { id:'f4', name:'Baader Neodymium', spec:'Moon & Skyglow' },
    { id:'f5', name:'Baader UV/IR cut', spec:'Luminance · L' } ] },
  cam: { label:'Cameras', items:[
    { id:'c1', name:'ZWO ASI533MC Pro', spec:'11.31 × 11.31 mm · 3.76 µm · cooled', sw:11.31, sh:11.31, px:3.76 },
    { id:'c2', name:'ZWO ASI462MC', spec:'5.57 × 3.13 mm · 2.9 µm · planetary', sw:5.57, sh:3.13, px:2.9 },
    { id:'c3', name:'Canon EOS 6D (astro-mod)', spec:'36 × 24 mm · 6.55 µm', sw:36, sh:24, px:6.55 },
    { id:'c4', name:'iPhone 15 Pro (on eyepiece)', spec:'Phone · 6.76 mm lens · 2.44 µm · afocal', phone:true, pf:6.76, px:2.44 } ] },
  bar: { label:'Barlow lenses', items:[
    { id:'b1', name:'Tele Vue 2× Powermate', spec:'2× · 1.25″', x:2 },
    { id:'b2', name:'Baader Q-Turret Barlow', spec:'2.25× · 1.25″', x:2.25 } ] },
  foc: { label:'Focusers', items:[
    { id:'o1', name:'ZWO EAF', spec:'Electronic auto-focuser' },
    { id:'o2', name:'Bahtinov mask 200 mm', spec:'Focus aid' } ] },
  fin: { label:'Finders', items:[
    { id:'n1', name:'Telrad', spec:'Reflex finder · 0.5° / 2° / 4° rings' },
    { id:'n2', name:'Sky-Watcher 8×50 RACI', spec:'Right-angle correct-image' } ] },
  oth: { label:'Other — ADC, prisms, guiding', items:[
    { id:'x1', name:'ZWO ADC', spec:'Atmospheric dispersion corrector' },
    { id:'x2', name:'William Optics 2″ dielectric diagonal', spec:'99% reflectivity' },
    { id:'x3', name:'ZWO 30F4 + ASI120MM Mini', spec:'Guide scope · 120 mm f/4' },
    { id:'x4', name:'Lunt 1.25″ Herschel wedge', spec:'Solar · refractors only' } ] }
};
export const J_EMPTY = { tel:[], eye:[], fil:[], cam:[], bar:[], foc:[], fin:[], oth:[] };
export const J_RIGS = {
  A: { ...J_EMPTY, tel:['t2'], fil:['f5'], cam:['c1'], foc:['o1'], oth:['x3'] },
  B: { ...J_EMPTY, tel:['t1'], eye:['e1', 'e3'], cam:['c4'], fin:['n1'] },
  C: { ...J_EMPTY, tel:['t2'], fil:['f1'], cam:['c3'], foc:['o1'] },
  D: { ...J_EMPTY, tel:['t1'], cam:['c2'], bar:['b1'], oth:['x1'] }
};
export const J_SESSIONS = [
  { id:'s6', date:'2026-11-28', title:'Pleiades under a waning Moon', target:'M45', gear:'Rig A · Rig B', active:true, chal:'M45 · Easy' },
  { id:'s5', date:'2026-11-14', title:'North America Nebula in Hα / OIII', target:'NGC 7000', gear:'RedCat 51 · L-eXtreme', pub:true, chal:'NGC 7000 · Hard' },
  { id:'s4', date:'2026-11-10', title:'Andromeda on full frame', target:'M31', gear:'RedCat 51 · EOS 6D' },
  { id:'s3', date:'2026-10-24', title:'Saturn, rings nearly edge-on', target:'Saturn', gear:'200P · Delos 6 mm', pub:true },
  { id:'s2', date:'2026-10-11', title:'Double Cluster — visual sketch', target:'NGC 869/884', gear:'200P · ES 24 mm' },
  { id:'s1', date:'2026-09-12', title:'Dumbbell from the dark site', target:'M27', gear:'200P · UHC-S' }
];

// ---------------------------------------------------------------- Import demo: catalogue, eyepieces, session rigs, solved scales, files, candidates
export const IM_CAT = [
  { id:'M45', label:'M45 · Pleiades', name:'M45 · Pleiades', type:'Open cluster', con:'Taurus', ra:'03h 47m 24s', dec:'+24° 07′', mag:'1.6', size:'110′', dist:'≈ 444 ly' },
  { id:'M42', label:'M42 · Orion Nebula', name:'M42 · Orion Nebula', type:'Emission nebula', con:'Orion', ra:'05h 35m 17s', dec:'−05° 23′', mag:'4.0', size:'85′ × 60′', dist:'≈ 1,340 ly' },
  { id:'M31', label:'M31 · Andromeda Galaxy', name:'M31 · Andromeda', type:'Spiral galaxy', con:'Andromeda', ra:'00h 42m 44s', dec:'+41° 16′', mag:'3.4', size:'178′ × 63′', dist:'≈ 2.5 Mly' },
  { id:'N7000', label:'NGC 7000 · North America', name:'NGC 7000 · North America', type:'Emission nebula', con:'Cygnus', ra:'20h 59m 17s', dec:'+44° 31′', mag:'4.0', size:'120′ × 100′', dist:'≈ 2,600 ly' },
  { id:'JUP', label:'Jupiter', name:'Jupiter', type:'Planet', con:'Cancer (approx.)', ra:'ephemeris', dec:'ephemeris', mag:'−2.5', size:'≈ 44″', dist:'≈ 4.4 AU' },
  { id:'MOON', label:'Moon', name:'The Moon', type:'Natural satellite', con:'—', ra:'ephemeris', dec:'ephemeris', mag:'−11', size:'≈ 31′', dist:'≈ 384,400 km' }
];
export const IM_EPS = [ { id:'ES24', label:'ES 24 mm 82°', f:24, afov:82 }, { id:'H13', label:'Hyperion 13 mm 68°', f:13, afov:68 }, { id:'D6', label:'Delos 6 mm 72°', f:6, afov:72 } ];
export const IM_RIGS = [
  { id:'A', tel:'RedCat 51', fl:250, cam:'ZWO ASI533MC Pro', camKey:'533', px:3.76, kind:'prime' },
  { id:'B', tel:'Skyliner 200P', fl:1200, cam:'iPhone 15 Pro', camKey:'iphone', px:2.44, pf:6.76, kind:'afocal', eps:['ES24', 'D6'] }
];
export const IM_SOLVED = { prime: 3.10, afocal: 1.49 };
export const IM_FILES = [
  { name:'pleiades_stack_40x180s.jpg', size:'6.8 MB · 3008 × 3008', res:'3008 × 3008', camKey:'533', rig:'A', method:'prime' },
  { name:'IMG_8812.HEIC', size:'2.4 MB · 4032 × 3024', res:'4032 × 3024', camKey:'iphone', rig:'B', ep:'ES24', method:'afocal', time:'22:05' },
  { name:'IMG_8815.HEIC', size:'2.1 MB · 4032 × 3024', res:'4032 × 3024', camKey:'iphone', rig:'B', ep:'D6', method:'afocal', time:'22:14', fail:true },
  { name:'moon_terminator.png', size:'3.1 MB · 1936 × 1096', queued:true }
];
export const IM_CANDS = [ { id:'M45', meta:'alt 67° · in tonight’s notes' }, { id:'M31', meta:'alt 64° · west of the zenith' }, { id:'M42', meta:'alt 30° · rising in the south-east' }, { id:'JUP', meta:'alt 12° · just risen in the east' } ];

// ---------------------------------------------------------------- Community demo data
export const CM_LOCS = [
  { id:'BEG', label:'Belgrade, Serbia', cont:'Europe', country:'Serbia' },
  { id:'AUS', label:'Austin, Texas, USA', cont:'North America', country:'United States', sub:'Texas' },
  { id:'CDU', label:'Chengdu, Sichuan, China', cont:'Asia', country:'China', sub:'Sichuan' }
];
export const CM_OBS = [
  { by:'Marko P.', city:'Novi Sad', country:'Serbia', cont:'Europe', b:4 }, { by:'Jelena K.', city:'Zlatibor', country:'Serbia', cont:'Europe', b:3 },
  { by:'Stefan R.', city:'Niš', country:'Serbia', cont:'Europe', b:5 }, { by:'Milica D.', city:'Kopaonik', country:'Serbia', cont:'Europe', b:2 },
  { by:'Nikola V.', city:'Fruška Gora', country:'Serbia', cont:'Europe', b:3 }, { by:'Ivana T.', city:'Belgrade', country:'Serbia', cont:'Europe', b:6 },
  { by:'Lukas H.', city:'Innsbruck', country:'Austria', cont:'Europe', b:4 }, { by:'Sofia R.', city:'La Palma', country:'Spain', cont:'Europe', b:1 },
  { by:'Tomasz W.', city:'Bieszczady', country:'Poland', cont:'Europe', b:2 }, { by:'Emma L.', city:'Galloway', country:'United Kingdom', cont:'Europe', b:2 },
  { by:'Ana C.', city:'Alqueva', country:'Portugal', cont:'Europe', b:2 }, { by:'Matteo B.', city:'Dolomites', country:'Italy', cont:'Europe', b:2 },
  { by:'Kate S.', city:'Big Bend', country:'United States', sub:'Texas', cont:'North America', b:1 }, { by:'Ryan T.', city:'Austin', country:'United States', sub:'Texas', cont:'North America', b:6 },
  { by:'Carlos G.', city:'Fort Davis', country:'United States', sub:'Texas', cont:'North America', b:2 }, { by:'Maya J.', city:'Flagstaff', country:'United States', sub:'Arizona', cont:'North America', b:3 },
  { by:'Ben O.', city:'Cherry Springs', country:'United States', sub:'Pennsylvania', cont:'North America', b:2 }, { by:'Chloe M.', city:'Jasper', country:'Canada', sub:'Alberta', cont:'North America', b:1 },
  { by:'Diego M.', city:'San Pedro de Atacama', country:'Chile', cont:'South America', b:1, south:true }, { by:'Lucía F.', city:'Mendoza', country:'Argentina', cont:'South America', b:2, south:true },
  { by:'Wei L.', city:'Chengdu', country:'China', sub:'Sichuan', cont:'Asia', b:6 }, { by:'Zhang H.', city:'Daocheng', country:'China', sub:'Sichuan', cont:'Asia', b:1 },
  { by:'Liu Q.', city:'Ya’an', country:'China', sub:'Sichuan', cont:'Asia', b:3 }, { by:'Lin Y.', city:'Ngari', country:'China', sub:'Tibet', cont:'Asia', b:1 },
  { by:'Hiro T.', city:'Nagano', country:'Japan', cont:'Asia', b:3 }, { by:'Priya S.', city:'Hanle', country:'India', sub:'Ladakh', cont:'Asia', b:1 },
  { by:'Aroha W.', city:'Tekapo', country:'New Zealand', cont:'Oceania', b:1, south:true }, { by:'Jack B.', city:'Coonabarabran', country:'Australia', sub:'New South Wales', cont:'Oceania', b:1, south:true },
  { by:'Thabo N.', city:'Sutherland', country:'South Africa', cont:'Africa', b:1, south:true }, { by:'Amina K.', city:'Merzouga', country:'Morocco', cont:'Africa', b:1 }
];
export const CM_NORTH = [
  { target:'M42', title:'Orion’s wings in Hα', gear:['RedCat 51', 'ASI533MC Pro', 'L-eXtreme'], ex:'Three hours split between short and long subs. The Running Man finally separated from the core once I dropped to 60 s for the Trapezium.' },
  { target:'M31', title:'Andromeda, four hours of it', gear:['Evostar 72ED', 'EOS 6D (mod)'], ex:'Dust lanes out to the faint outer arm — the first time the whole disc fit the frame with room to spare.' },
  { target:'M45', title:'Merope’s veil from a dark site', gear:['RedCat 51', 'ASI533MC Pro'], ex:'Under a Bortle 2 sky the reflection nebula shows in single subs; the faint dust between the sisters is the real prize.' },
  { target:'NGC 7000', title:'North America in bicolour', gear:['Evostar 72ED', 'L-eXtreme'], ex:'The Cygnus Wall came out sharper than expected despite a steady breeze and 80% humidity.' },
  { target:'Jupiter', title:'Red Spot transit in steady air', gear:['Skyliner 200P', 'ASI462MC', '2× Powermate'], ex:'Seeing held near 4/5 for twenty minutes — enough for festoons and Io’s shadow crossing the disc.' },
  { target:'M33', title:'Triangulum’s star-forming knots', gear:['RedCat 51', 'ASI533MC Pro'], ex:'NGC 604 is unmistakable even in a two-hour stack. Moonless and dry — a rare pair this autumn.' },
  { target:'NGC 2237', title:'Rosette through a bright Moon', gear:['Evostar 72ED', 'L-eXtreme'], ex:'Narrowband saved the night: a 70% Moon, yet the petals are clean and the dark globules hold up.' },
  { target:'NGC 869/884', title:'Double Cluster — a visual sketch', gear:['Skyliner 200P', 'ES 24 mm'], ex:'Both clusters in one field at 50×. I started counting the orange giants and lost track at fourteen.' },
  { target:'Saturn', title:'Rings nearly edge-on', gear:['Skyliner 200P', 'Delos 6 mm'], ex:'The rings are a thin blade this season; Titan and Rhea lined up beside them like beads on a wire.' },
  { target:'Moon', title:'Terminator tour at 200×', gear:['Skyliner 200P', 'iPhone 15 Pro'], ex:'Afocal through the Delos — Clavius and its crater chain came out better than any phone shot I’ve taken.' },
  { target:'M1', title:'Crab filaments at last', gear:['Evostar 72ED', 'ASI533MC Pro'], ex:'Short subs and a lot of them. The filaments only appeared once 300 frames were stacked.' },
  { target:'IC 434', title:'Horsehead and the Flame', gear:['RedCat 51', 'ASI533MC Pro', 'L-eXtreme'], ex:'Alnitak’s glare tamed with 120 s subs; the Horsehead’s mane shows faint structure for the first time.' }
];
export const CM_SOUTH = [
  { target:'47 Tuc', title:'47 Tucanae, core to edge', gear:['Skyliner 200P', 'ES 24 mm'], ex:'Resolved to the core at 100×. It sits beside the Small Cloud like a jewel someone forgot on velvet.' },
  { target:'NGC 253', title:'Sculptor Galaxy overhead', gear:['Evostar 72ED', 'ASI533MC Pro'], ex:'Straight up at midnight. The mottled dust lanes look almost three-dimensional in the final stack.' },
  { target:'LMC', title:'Tarantula in the Large Cloud', gear:['RedCat 51', 'EOS 6D (mod)'], ex:'A wide field with the Tarantula glowing pink — the whole Cloud is a galaxy’s worth of targets in one frame.' },
  { target:'NGC 3372', title:'Eta Carinae and the Keyhole', gear:['RedCat 51', 'ASI533MC Pro', 'L-eXtreme'], ex:'Caught it rising after midnight; even low in the sky the Keyhole’s dark lane cuts clearly through the glow.' },
  { target:'Saturn', title:'Saturn from the southern winter', gear:['Skyliner 200P', 'Delos 6 mm'], ex:'Steady air and the rings nearly closed — Cassini’s gap hides, but the shadow on the globe is crisp.' },
  { target:'Moon', title:'Waning gibbous, afocal', gear:['Skyliner 200P', 'iPhone 15 Pro'], ex:'Held the phone over a 24 mm eyepiece; Tycho’s rays reach halfway across the disc.' },
  { target:'Jupiter', title:'Jupiter with all four moons', gear:['Skyliner 200P', 'ASI462MC'], ex:'Callisto far out on one side, three moons huddled on the other. Belts sharp in the best two minutes.' }
];
export const CM_EVENTS = {
  BEG: [
    { id:'b1', title:'Beginner’s night: your first telescope', cat:'Workshop', org:'Belgrade Sky Club', when:'Thu 3 Dec · 18:30', where:'Kalemegdan Fortress, Belgrade', km:3, going:21, desc:'Bring the scope you got (or are thinking of getting). We’ll collimate, align finders and find your first five objects together.' },
    { id:'b2', title:'Processing clinic: stacking in Siril', cat:'Talk', org:'StellarIndex community', when:'Sat 5 Dec · 18:00', where:'Online', km:null, going:64, desc:'One hour, live: calibrate, stack and stretch a real M45 dataset. Download link sent to everyone marked interested.' },
    { id:'b3', title:'Sunspots at Ada Ciganlija', cat:'Outreach', org:'Belgrade Sky Club', when:'Sun 6 Dec · 12:00', where:'Ada Ciganlija, Belgrade', km:7, going:12, desc:'Safe solar viewing for passers-by with filtered scopes and a Herschel wedge. Volunteers with scopes welcome.' },
    { id:'b4', title:'New Moon star party on Fruška Gora', cat:'Observing night', org:'Novi Sad Astro Circle', when:'Wed 9 Dec · 19:00', where:'Iriški Venac, Fruška Gora', km:62, going:34, desc:'Bortle 3 skies, hot tea and plenty of scopes to look through. Red lights only, please — and dress for −5 °C.' },
    { id:'b5', title:'Geminids watch on Rudnik', cat:'Observing night', org:'Belgrade Sky Club', when:'Sun 13 Dec · 21:00', where:'Rudnik mountain', km:98, going:47, desc:'Loungers, blankets and a shared count sheet. The radiant is high by 22:00 and the thin crescent sets early.' },
    { id:'b6', title:'Is a smart telescope “real” astronomy?', cat:'Discussion', org:'Milica D.', when:'Ongoing', where:'Online', km:null, going:128, replies:true, desc:'Seestar, Vespera and friends: do they open the hobby up, or skip the part that makes it worth doing?' },
    { id:'b7', title:'Dark-sky weekend on Tara', cat:'Observing night', org:'Zlatibor Dark Sky Group', when:'Fri 18 – Sun 20 Dec', where:'Tara National Park', km:152, going:19, price:'€40', left:12, desc:'Two nights, shared cabins, Bortle 2. Imaging and visual both welcome; power available at the lodge.' },
    { id:'b8', title:'Winter Messier hunt', cat:'Observing night', org:'Niš Astronomy Friends', when:'Sat 9 Jan · 18:30', where:'Kopaonik', km:238, going:15, desc:'How many winter Messiers can you log before midnight? Checklist provided, prizes for the best sketch.' }
  ],
  AUS: [
    { id:'a1', title:'Star party at Canyon of the Eagles', cat:'Observing night', org:'Hill Country Stargazers', when:'Sat 12 Dec · 18:00', where:'Burnet County, TX', km:88, going:72, price:'$15', left:40, desc:'Dark Sky Park site, big Dobs on the field and a talk on winter targets at dusk.' },
    { id:'a2', title:'Telescope clinic at the library', cat:'Workshop', org:'Austin Backyard Astronomers', when:'Sat 5 Dec · 14:00', where:'Austin Central Library', km:2, going:18, desc:'Bring your scope and we’ll help you set it up, align it and pick first targets.' },
    { id:'a3', title:'Processing clinic: stacking in Siril', cat:'Talk', org:'StellarIndex community', when:'Sat 5 Dec · 18:00 CET', where:'Online', km:null, going:64, desc:'One hour, live: calibrate, stack and stretch a real M45 dataset.' },
    { id:'a4', title:'Is a smart telescope “real” astronomy?', cat:'Discussion', org:'Milica D.', when:'Ongoing', where:'Online', km:null, going:128, replies:true, desc:'Seestar, Vespera and friends: do they open the hobby up, or skip the part that makes it worth doing?' },
    { id:'a5', title:'West Texas dark-sky trip', cat:'Observing night', org:'Kate S.', when:'Fri 8 – Sun 10 Jan', where:'Fort Davis, TX', km:620, going:9, desc:'Carpool from Austin for two nights under Bortle 1 skies.' }
  ],
  CDU: [
    { id:'c1', title:'Public night at the science park', cat:'Outreach', org:'Chengdu Amateur Astronomers', when:'Sat 5 Dec · 19:00', where:'Chengdu', km:6, going:40, desc:'Moon and Jupiter for families through club telescopes.' },
    { id:'c2', title:'Daocheng high-altitude star party', cat:'Observing night', org:'Sichuan Dark Sky Network', when:'Fri 11 – Sun 13 Dec', where:'Daocheng, Sichuan', km:520, going:26, desc:'4,000 m, Bortle 1, very cold. Oxygen and warm gear are a must.' },
    { id:'c3', title:'Processing clinic: stacking in Siril', cat:'Talk', org:'StellarIndex community', when:'Sun 6 Dec · 01:00 CST', where:'Online', km:null, going:64, desc:'One hour, live: calibrate, stack and stretch a real M45 dataset.' },
    { id:'c4', title:'Is a smart telescope “real” astronomy?', cat:'Discussion', org:'Milica D.', when:'Ongoing', where:'Online', km:null, going:128, replies:true, desc:'Seestar, Vespera and friends: do they open the hobby up, or skip the part that makes it worth doing?' }
  ]
};
export const CM_CATS = ['Observing night', 'Talk', 'Workshop', 'Discussion', 'Outreach'];
export const CM_RANGES = [25, 100, 250, 0];

// ---------------------------------------------------------------- Star-trails background
export const ST_PALS = {
  'Polar Night': { bg:'#060A16', c:['#E8EEFF','#C9D8FF','#B3C8FF','#D6D0FF','#BFE0FF','#A8BEF5'] },
  'Violet Horizon': { bg:'#0B0716', c:['#F1E8FF','#DCCBFF','#C9B5FF','#F0CFEA','#D9D2FF','#BFA8F2'] },
  'Teal Meridian': { bg:'#041010', c:['#E2FBF6','#BFF2E6','#A3E8D9','#C9ECFA','#B4F0D2','#96DCCF'] },
  'Observatory Amber': { bg:'#0B0907', c:['#FFF3E2','#FFE2BF','#F7D3A3','#FFEBD6','#EBD9C0','#F5C99A'] },
  'Night Vision': { bg:'#070101', c:['#FF6B57','#F25A46','#E04A3A','#FF7A62','#D94535','#FF5A48'] }
};
export const ST_SID = 86164.0905;
export const ST_LEN = 32 * Math.PI / 180;
export const ST_CLS = [{ w: 0.8, o: 0.3 }, { w: 1.2, o: 0.48 }, { w: 1.7, o: 0.7 }];
export const ST_SEG = [0.22, 0.5, 1];

// ---------------------------------------------------------------- Export text templates
export const EX_MD = [
  '---',
  'title: Pleiades under a waning Moon',
  'date: 2026-11-28',
  'location: Belgrade (Bortle 4)',
  'target: M45',
  '---',
  '',
  '# Pleiades under a waning Moon',
  '*Saturday, 28 November 2026 · 21:10 – 23:40 CET · Belgrade, Bortle 4 site*',
  '',
  '| Moon | Seeing | Transparency | Temperature | Cloud |',
  '|---|---|---|---|---|',
  '| 80% · waning | 3 / 5 | 4 / 5 | −1 °C | 12% |',
  '',
  '**Gear:** William Optics RedCat 51 · ZWO ASI533MC Pro · Baader UV/IR cut · ZWO EAF · ZWO 30F4 + ASI120MM Mini',
  '',
  '![M45 · Pleiades](images/m45_pleiades.jpg)',
  '*M45 · 40 × 180 s (2 h) · gain 100 · sensor −10 °C · plate-solved*',
  '',
  '| Object | Type | Constellation | RA | Dec | Mag | Size | Distance |',
  '|---|---|---|---|---|---|---|---|',
  '| M45 · Pleiades | Open cluster | Taurus | 03h 47m 24s | +24° 07′ | 1.6 | 110′ | ≈ 444 ly |',
  '',
  'The Moon rose just before eight at 80%, so I dropped the faint galaxies from tonight’s plan and went for the Pleiades — bright enough to cope with the moonlight.',
  '',
  'Guiding settled quickly. The meridian flip around 23:00 cost about ten minutes. Merope’s nebula already shows in single 180-second subs; the blue haze around *Maia* will need far more integration.',
  '',
  '### Next time',
  '- Come back near the 9 December New Moon for 4 h or more.',
  '- Try 120 s subs so Alcyone doesn’t saturate.',
  '- Shift the frame slightly east to centre Atlas and Pleione.',
  '',
  '— Ana'
].join('\n');
export const EX_REDDIT = [
  '**M45 – the Pleiades under an 80% Moon** · Belgrade, Bortle 4 · 28 Nov 2026',
  '',
  '**Equipment**',
  '* Scope: William Optics RedCat 51 (250 mm f/4.9)',
  '* Camera: ZWO ASI533MC Pro, gain 100, −10 °C',
  '* Filter: Baader UV/IR cut',
  '* Focus / guiding: ZWO EAF · ZWO 30F4 + ASI120MM Mini',
  '',
  '**Acquisition**',
  '* 40 × 180 s = 2 h total',
  '* FOV 2.59° × 2.59° · 3.10″/px',
  '* Plate-solved: RA 03h 47m 24s, Dec +24° 07′',
  '',
  '**Conditions**',
  'Moon 80% waning · seeing 3/5 · transparency 4/5 · −1 °C · 12% cloud',
  '',
  '**Notes**',
  'The Moon rose just before eight at 80%, so I dropped the faint galaxies from tonight’s plan and went for the Pleiades — bright enough to cope with the moonlight.',
  '',
  'Guiding settled quickly. The meridian flip around 23:00 cost about ten minutes. Merope’s nebula already shows in single 180-second subs; the blue haze around *Maia* will need far more integration.',
  '',
  '*Next time:* back near the 9 Dec New Moon for 4 h+, 120 s subs for Alcyone, frame slightly east.',
  '',
  '^(Logged with StellarIndex)'
].join('\n');

// ================================================================ FUNCTIONS
// Same maths as the prototype (Main / Journal / Import / Community / StarTrails components).

export const key = (y: number, m: number, d: number) => y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');

/** Moon at 20:00 UTC of a date (m is 0-based). */
export function moon(y: number, m: number, d: number) {
  const t = Date.UTC(y, m, d, 20, 0);
  let age = ((t - SI_REF) / 864e5) % SI_SYN; if (age < 0) age += SI_SYN;
  const k = Math.cos(2 * Math.PI * age / SI_SYN);
  return { age, k, illum: (1 - k) / 2, waxing: age < SI_SYN / 2 };
}

/** SVG path of the lit part, for a 16×16 viewBox with the disc r=6.5 at (8,8). */
export function moonPath(mo: { k: number; illum: number; waxing: boolean }) {
  const r = 6.5, cx = 8, cy = 8, rx = (r * Math.abs(mo.k)).toFixed(2);
  const top = cx + ' ' + (cy - r), bot = cx + ' ' + (cy + r);
  if (mo.illum < 0.015) return '';
  if (mo.waxing) return 'M ' + top + ' A ' + r + ' ' + r + ' 0 0 1 ' + bot + ' A ' + rx + ' ' + r + ' 0 0 ' + (mo.k > 0 ? 0 : 1) + ' ' + top + ' Z';
  return 'M ' + top + ' A ' + r + ' ' + r + ' 0 0 0 ' + bot + ' A ' + rx + ' ' + r + ' 0 0 ' + (mo.k > 0 ? 1 : 0) + ' ' + top + ' Z';
}

export function phaseName(dateKey: string, mo: { age: number }) {
  if ((SI_PHASE_DAYS as any)[dateKey]) return (SI_PHASE_DAYS as any)[dateKey][0];
  const a = mo.age;
  if (a < 1 || a > SI_SYN - 1) return 'New Moon';
  if (a < 7.4) return 'Waxing crescent';
  if (a < 14.8) return 'Waxing gibbous';
  if (a < 22.1) return 'Waning gibbous';
  return 'Waning crescent';
}

export const nextPhase = (dateKey: string) => Object.keys(SI_PHASE_DAYS).sort().find((k) => k > dateKey);

/** Altitude (deg) of a target from Belgrade at a local hour (hours > 24 = after midnight). */
export function altitude(t: { ra: number; dec: number }, y: number, m: number, d: number, hLocal: number, lat = 44.82, lon = 20.46) {
  const D = (Date.UTC(y, m, d) / 864e5 + 2440587.5) - 2451545.0 + (hLocal - 1) / 24;
  let lst = (18.697374558 + 24.06570982441908 * D + lon / 15) % 24; if (lst < 0) lst += 24;
  const ha = (lst - t.ra) * 15 * Math.PI / 180, la = lat * Math.PI / 180, dec = t.dec * Math.PI / 180;
  return Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha)) * 180 / Math.PI;
}

/** Start of astronomical darkness, local hours (demo approximation by month). */
export const darkStart = (m: number) => (m === 10 ? 17.6 : m === 11 ? 17.75 : m === 0 ? 18.05 : 18.6);
export const hhmm = (h: number) => { const hh = Math.floor(h) % 24, mm = Math.round((h - Math.floor(h)) * 60); return String(hh).padStart(2, '0') + ':' + String(mm === 60 ? 0 : mm).padStart(2, '0'); };

/** Top-4 targets for a night. */
export function rankTargets(y: number, m: number, d: number) {
  const mo = moon(y, m, d), ds = darkStart(m);
  return SI_TARGETS.map((tg: any) => {
    let best = -90, bh = ds;
    for (let h = ds; h <= 26; h += 0.25) { const a = altitude(tg, y, m, d, h); if (a > best) { best = a; bh = h; } }
    let sc = best;
    if (tg.dso) sc += (1 - mo.illum) * 30 - (tg.bright ? 0 : mo.illum * 45); else sc += 8 + mo.illum * 12;
    return { target: tg, maxAlt: best, bestHour: bh, score: sc, label: hhmm(bh) + ' · ' + Math.round(best) + '°' };
  }).filter((x: any) => x.maxAlt > 25).sort((a: any, b: any) => b.score - a.score).slice(0, 4);
}

/** Calendar cell flags. `dso` is still computed (used for hints and ranking), but the current layout no longer draws a DSO badge or the moon % in the cell. */
export function dayFlags(y: number, m: number, d: number, today = SI_TODAY) {
  const k = key(y, m, d), tk = key(today.y, today.m, today.d), mo = moon(y, m, d);
  const past = k < tk, beyond = Date.UTC(y, m, d) > Date.UTC(today.y, today.m, today.d) + 90 * 864e5;
  return { illumPct: Math.round(mo.illum * 100), darkness: Math.round((1 - mo.illum) * 100), dso: !past && mo.illum < 0.22, past, beyond, isToday: k === tk };
}

// ---- Optics ----
export const imagingTrain = (fl: number, ap: number, cam: { sw: number; sh: number; px: number }, barlow = 1) => {
  const f = fl * barlow;
  return { fovW: 57.2958 * cam.sw / f, fovH: 57.2958 * cam.sh / f, scale: 206.265 * cam.px / f, fRatio: f / ap };
};
export const visualTrain = (fl: number, ap: number, efl: number, afov: number, barlow = 1) => {
  const mag = fl * barlow / efl; return { mag, exitPupil: ap / mag, tfov: afov / mag };
};
export const afocalTrain = (fl: number, efl: number, afov: number, phoneFocal = 6.76, phonePx = 2.44) => {
  const mag = fl / efl, efl2 = phoneFocal * mag; return { mag, effFocal: efl2, scale: 206.265 * phonePx / efl2, field: afov / mag };
};
/** A candidate scale matches the solved one within 10 %. */
export const scaleMatches = (scale: number, solved: number) => Math.abs(scale - solved) / solved < 0.1;

export const shortName = (n: string) => n.replace('Sky-Watcher ', '').replace('William Optics ', '').replace('ZWO ', '').replace(' (astro-mod)', '').replace(' (on eyepiece)', '');

// ---- Forecast display ----
export const cloudLabel = (c: number) => (c < 30 ? 'Clear' : c < 70 ? 'Partly cloudy' : 'Overcast');
export const cloudTone = (c: number) => (c < 30 ? 'good' : c < 70 ? 'warn' : 'bad');
export const ratingTone = (v: number) => (v >= 4 ? 'good' : v >= 3 ? 'warn' : 'bad');
export const humidityTone = (h: number) => (h > 85 ? 'bad' : h > 70 ? 'warn' : 'text');
export const degrees = (v: number) => (v < 0 ? '−' + Math.abs(v) : v) + '°';

// ---- Community ----
export function scopesFor(L: any) {
  const s: any[] = [{ k: 'world', label: 'World' }, { k: 'cont', v: L.cont, label: L.cont }, { k: 'country', v: L.country, label: L.country === 'United States' ? 'USA' : L.country }];
  if (L.sub) s.push({ k: 'sub', v: L.sub, label: L.sub });
  return s;
}
/** Deterministic demo ranking (real app: appreciations within the month). */
export function rankedReports(sc: any) {
  const O = CM_OBS.filter((o: any) => sc.k === 'world' || (sc.k === 'cont' && o.cont === sc.v) || (sc.k === 'country' && o.country === sc.v) || (sc.k === 'sub' && o.sub === sc.v));
  const off = ({ world: 0, cont: 3, country: 7, sub: 2 } as any)[sc.k];
  O.sort((x: any, y: any) => ((CM_OBS.indexOf(x) * 37 + off * 11) % 97) - ((CM_OBS.indexOf(y) * 37 + off * 11) % 97));
  const n = O.length, count = Math.min(50, n * 8), base = ({ world: 2480, cont: 860, country: 270, sub: 150 } as any)[sc.k];
  const out: any[] = [];
  for (let k = 0; k < count; k++) {
    const o: any = O[k % n], round = Math.floor(k / n), oi = CM_OBS.indexOf(o);
    const L: any[] = o.south ? CM_SOUTH : CM_NORTH, tp = L[(round * 5 + oi + off) % L.length], seed = (oi * 31 + round * 17) % 97;
    out.push({ rank: k + 1, by: o.by, place: o.city + ', ' + (o.sub && o.country !== 'Serbia' ? o.sub : o.country), date: 'Nov ' + (28 - ((k * 5 + oi) % 26)),
      title: tp.title, target: tp.target, gear: tp.gear, bortle: o.b, excerpt: tp.ex,
      likes: Math.max(4, Math.round(base * Math.pow(1 - k / (count * 1.15), 1.6))),
      stats: [{ k: 'Moon', v: (seed % 60) + '%' }, { k: 'Seeing', v: (2 + seed % 4) + ' / 5' }, { k: 'Transparency', v: (3 + seed % 3) + ' / 5' }, { k: 'Time', v: (1 + (seed % 9) * 0.5).toFixed(1) + ' h' }] });
  }
  return out;
}
/** Online events always pass; range 0 = any distance. */
export const eventInRange = (e: { km: number | null }, range: number) => e.km === null || range === 0 || e.km <= range;

// ---- Star trails ----
/** Fraction of a turn for the current Belgrade sidereal time (use as a negative animation-delay). */
export function siderealFraction(now = Date.now(), lon = 20.46) {
  const D = now / 864e5 + 2440587.5 - 2451545.0;
  let lst = (18.697374558 + 24.06570982441908 * D + lon / 15) % 24; if (lst < 0) lst += 24;
  return lst / 24;
}
export const rotationSeconds = (speed = 1200) => ST_SID / Math.max(1, speed);

// ================================================================ UI view-models (match the canvas, desktop + mobile)
// Tones are token names from SI_PALS (good / warn / bad / text / faint / accent / accent2 / moonLit); resolve them with the active palette.
export type Tone = 'good' | 'warn' | 'bad' | 'text' | 'faint' | 'accent' | 'accent2' | 'moonLit';
export type Area = 'sky' | 'journal' | 'community';

// ---- Navigation: desktop left rail (88 px) and mobile bottom tab bar share the same three items ----
export const NAV_ITEMS: { id: Area; label: string; route: string; icon: string }[] = [
  { id: 'sky', label: 'Sky', route: '/', icon: 'moon' },
  { id: 'journal', label: 'Journal', route: '/journal', icon: 'book-open' },
  { id: 'community', label: 'Community', route: '/community', icon: 'users' },
];
/** Bottom of the desktop rail, top to bottom. `homeOnly` items are shown on Sky only. */
export const RAIL_FOOTER = [
  { id: 'plans', label: 'Plans', route: '/plans', badge: 'Plus' },
  { id: 'night', label: 'Night', control: 'switch' as const },   // Night vision palette
  { id: 'reset', label: 'Reset', icon: 'rotate-ccw', homeOnly: true },
  { id: 'avatar', label: 'AM', title: 'Ana Marković' },
];
export const RESET_TOAST = 'Demo data restored — gear, 5 sessions and notes reloaded.';
export const RESET_TOAST_MS = 2600;
export const navState = (item: Area, current: Area) => ({ active: item === current, ariaCurrent: item === current ? 'page' : undefined });

// ---- Sky: calendar month ----
export type CalendarCell =
  | { blank: true }
  | { blank: false; key: string; day: number; moonPath: string; illumPct: number; darkness: number; event: string; eventTone: Tone;
      past: boolean; beyond: boolean; isToday: boolean; isSelected: boolean; aria: string };
export const WEEKDAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const wdName = (i: number) => SI_WD[i] ?? '';
const mnName = (i: number) => SI_MN[i] ?? '';
/** One forecast night: cloud %, low, mid, high, seeing ″, seeing rating, transparency, humidity %, wind km/h, temp °C, dew point °C. */
type Wx = [number, number, number, number, number, number, number, number, number, number, number];

/** Cells for SI_MONTHS[monthIndex], Monday first. Drawn: day, moon icon, event dot + label, darkness bar. */
export function calendarMonth(monthIndex: number, selectedKey = '', today = SI_TODAY): { title: string; canPrev: boolean; canNext: boolean; cells: CalendarCell[] } {
  const M = SI_MONTHS[monthIndex] ?? SI_MONTHS[0]!;
  const lead = (new Date(Date.UTC(M.y, M.m, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(M.y, M.m + 1, 0)).getUTCDate();
  const cells: CalendarCell[] = Array.from({ length: lead }, () => ({ blank: true as const }));
  for (let d = 1; d <= days; d++) {
    const k = key(M.y, M.m, d), mo = moon(M.y, M.m, d), f = dayFlags(M.y, M.m, d, today);
    const evs = (SI_EVENTS as any)[k], ph = (SI_PHASE_DAYS as any)[k];
    let event = '', eventTone: Tone = 'accent2';
    if (evs) event = evs[0].label;
    else if (ph) { event = ph[0].replace(' Moon', '').replace('First ', '1st '); eventTone = ph[0] === 'New Moon' ? 'accent' : 'moonLit'; }
    cells.push({ blank: false, key: k, day: d, moonPath: moonPath(mo), illumPct: f.illumPct, darkness: f.darkness, event, eventTone,
      past: f.past, beyond: f.beyond, isToday: f.isToday, isSelected: k === selectedKey,
      aria: wdName(new Date(Date.UTC(M.y, M.m, d)).getUTCDay()) + ' ' + d + ' ' + mnName(M.m) + ', moon ' + f.illumPct + '%' + (event ? ', ' + event : '') + (f.isToday ? ', today' : '') });
  }
  return { title: mnName(M.m) + ' ' + M.y, canPrev: monthIndex > 0, canNext: monthIndex < SI_MONTHS.length - 1, cells };
}
/** Cell styling: text faint when past/beyond; today = raised bg + line2 border; selected = accentSoft bg + accent border. */
export const cellStyle = (c: Extract<CalendarCell, { blank: false }>) => ({
  text: (c.past || c.beyond ? 'faint' : 'text') as Tone, weight: c.isToday ? 600 : 400,
  bg: c.isSelected ? 'accentSoft' : c.isToday ? 'raised' : 'transparent', border: c.isSelected ? 'accent' : c.isToday ? 'line2' : 'line',
});

// ---- Sky: header + condition cards (follow the selected night, else tonight) ----
const parseKey = (k: string) => { const [y = 2026, mo = 1, d = 1] = k.split('-').map(Number); return { y, m: mo - 1, d }; };
const shortDate = (y: number, m: number, d: number) => { const t = new Date(Date.UTC(y, m, d)); return wdName(t.getUTCDay()).slice(0, 3) + ' ' + t.getUTCDate() + ' ' + mnName(t.getUTCMonth()).slice(0, 3); };

/** “Tonight Sat 28 → Sun 29 Nov · Belgrade, at 22:00” (+ “ · long-range forecast” from 7 days ahead). */
export function nightHeader(dateKey: string, today = SI_TODAY) {
  const { y, m, d } = parseKey(dateKey), t0 = new Date(Date.UTC(y, m, d)), t1 = new Date(Date.UTC(y, m, d + 1));
  const ahead = Math.round((t0.getTime() - Date.UTC(today.y, today.m, today.d)) / 864e5);
  const W = (SI_WX as any)[dateKey];
  return {
    label: dateKey === key(today.y, today.m, today.d) ? 'Tonight' : 'Night of',
    title: wdName(t0.getUTCDay()).slice(0, 3) + ' ' + d + ' → ' + shortDate(t1.getUTCFullYear(), t1.getUTCMonth(), t1.getUTCDate()),
    note: ' · Belgrade, at 22:00' + (W && ahead >= 7 ? ' · long-range forecast' : ''),
  };
}
/** “Last Quarter · Tue 1 Dec”, or “—” after the last known phase. */
export function nextPhaseLabel(dateKey: string) {
  const nk = nextPhase(dateKey); if (!nk) return '—';
  const { y, m, d } = parseKey(nk); return (SI_PHASE_DAYS as any)[nk][0] + ' · ' + shortDate(y, m, d);
}
/** The four cards in the Sky right column (desktop 2 × 2) / mobile pager (page 1 Clouds + Moon, page 2 Sky darkness + Atmosphere). */
export function conditionCards(dateKey: string) {
  const { y, m, d } = parseKey(dateKey), mo = moon(y, m, d), W = (SI_WX as unknown as Record<string, Wx | undefined>)[dateKey], S = SI_SITE;
  const atmo: { k: string; v: string; tone: Tone }[] = W ? [
    { k: 'Seeing', v: W[4].toFixed(1) + '″', tone: ratingTone(W[5]) as Tone },
    { k: 'Transp.', v: W[6] + '/5', tone: ratingTone(W[6]) as Tone },
    { k: 'Humidity', v: W[7] + '%', tone: humidityTone(W[7]) as Tone },
    { k: 'Wind', v: W[8] + ' km/h', tone: 'text' },
    { k: 'Temp', v: degrees(W[9]), tone: 'text' },
    { k: 'Dew pt', v: degrees(W[10]), tone: 'text' },
  ] : ['Seeing', 'Transp.', 'Humidity', 'Wind', 'Temp', 'Dew pt'].map((k) => ({ k, v: '—', tone: 'faint' as Tone }));
  return {
    clouds: W ? { value: W[0] + '%', barPct: W[0], label: cloudLabel(W[0]), tone: cloudTone(W[0]) as Tone }
              : { value: '—', barPct: 0, label: 'No forecast', tone: 'faint' as Tone },
    moon: { path: moonPath(mo), phase: phaseName(dateKey, mo), illum: Math.round(mo.illum * 100) + '%', next: nextPhaseLabel(dateKey) },   // “76% lit · next: …”
    darkness: { bortle: S.bortle, sqm: S.sqm, scale: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (i === S.bortle ? 'accent' : i < S.bortle ? 'line2' : 'line')) },
    atmosphere: atmo,
  };
}
export const CLEAR_SKY_ALERT_NOTE = 'We’ll notify you when cloud drops below 20% and the Moon is under 30% — here or at your saved site, Fruška Gora.';

/** Selected night: desktop drawer from the right (540 px) / mobile bottom sheet. It exists on Sky only. */
export const nightOpen = (area: Area, selectedKey: string) => area === 'sky' && !!selectedKey;
/** Leaving Sky closes the night (mobile also clears the selection when switching tabs). */
export const onAreaChange = (next: Area, state: { selectedKey: string }) => (next === 'sky' ? state : { ...state, selectedKey: '' });

// ---- Journal header (desktop, right side, in this order; mobile: Sessions round button, Export in the Note tab, “Import images” floating pill) ----
export const JOURNAL_ACTIONS = [
  { id: 'visibility', kind: 'segmented', options: [{ id: 'private', label: 'Private', icon: 'lock' }, { id: 'public', label: 'Public', icon: 'globe' }] },
  { id: 'sessions', kind: 'toggle', label: 'Sessions', icon: 'list' },
  { id: 'export', kind: 'secondary', label: 'Export', icon: 'upload', route: '/export' },
  { id: 'import', kind: 'primary', label: 'Import images', icon: 'image', route: '/import' },
] as const;
export const journalSubline = 'Sat 28 Nov 2026 · started 21:10';

// ---- Import: overlay pills under the image + Result · Rig · Details tabs (desktop and mobile) ----
export type ImportTab = 'result' | 'rig' | 'details';
export const IM_TABS: { id: ImportTab; label: string; holds: string }[] = [
  { id: 'result', label: 'Result', holds: 'steps, challenge banner, Identified / Couldn’t solve / pending card' },
  { id: 'rig', label: 'Rig', holds: 'rig select, why line, eyepiece + afocal maths, scale check' },
  { id: 'details', label: 'Details', holds: 'From EXIF / Filled in' },
];
export const IM_OVERLAYS = [
  { id: 'ring', label: 'Object circle', defaultOn: true },
  { id: 'markers', label: 'Star markers', defaultOn: true },
  { id: 'names', label: 'Names', defaultOn: true },
] as const;
export const IM_HEADER = { title: 'Import images', subline: '4 files · read and solved on this device' };

// ---- Sky: tonight's challenge (fixed demo values; the real app picks one per hemisphere each noon) ----
export const SKY_CHALLENGE = {
  title: 'Tonight’s challenge', region: 'northern sky',
  tiers: [
    { tier: 'Easy', name: 'M45 · Pleiades', best: 'best 22:57 · 69°', status: '✓ Caught at 21:42', caught: true, count: '1,284 caught tonight' },
    { tier: 'Hard', name: 'M1 · Crab Nebula', best: 'best 00:44 · 67°', status: 'Not yet', caught: false, count: '342 caught tonight' },
  ],
} as const;

// ---- Selected night (desktop drawer / mobile sheet) ----
export type NightEvent = { title: string; detail: string; tone: Tone | 'line2' };
/** Phase line first (“New Moon — 01:53 CET”), then catalogue events; “No scheduled events” + a hint when there are none. */
export function nightEvents(dateKey: string): NightEvent[] {
  const { y, m, d } = parseKey(dateKey), mo = moon(y, m, d), out: NightEvent[] = [];
  const ph = (SI_PHASE_DAYS as unknown as Record<string, [string, string] | undefined>)[dateKey];
  if (ph) out.push({ title: ph[0] + ' — ' + ph[1] + ' CET', tone: 'moonLit',
    detail: ph[0] === 'New Moon' ? 'Start of the darkest week of the month.' : ph[0] === 'Full Moon' ? 'Bright sky all night — Moon, planets and double stars.' : 'Moon is up for half the night.' });
  const evs = (SI_EVENTS as unknown as Record<string, { title: string; detail: string }[] | undefined>)[dateKey] ?? [];
  evs.forEach((e) => out.push({ title: e.title, detail: e.detail, tone: 'accent2' }));
  if (!out.length) out.push({ title: 'No scheduled events', tone: 'line2',
    detail: mo.illum < 0.3 ? 'A quiet, dark night — good for faint galaxies and nebulae.' : 'Moon-dominated night — plan around bright targets.' });
  return out;
}
/** Everything the Selected-night view shows. `targetIndex` = the chosen best-target button (default 0, the first). */
export function nightDetail(dateKey: string, targetIndex = 0) {
  const { y, m, d } = parseKey(dateKey), t0 = new Date(Date.UTC(y, m, d)), t1 = new Date(Date.UTC(y, m, d + 1)), mo = moon(y, m, d);
  const ranked = rankTargets(y, m, d) as { target: (typeof SI_TARGETS)[number]; label: string }[];
  const ti = Math.max(0, Math.min(targetIndex, ranked.length - 1));
  const sel = ranked[ti]?.target ?? SI_TARGETS[0]!;
  const raH = Math.floor(sel.ra), raM = String(Math.round((sel.ra % 1) * 60)).padStart(2, '0');
  const recs = (SI_RECS as unknown as Record<string, { mode: string; parts: string[] }[] | undefined>)[sel.id] ?? SI_RECS.M45;
  const miss = (SI_MISSING as unknown as Record<string, { item: string; why: string } | undefined>)[sel.id] ?? SI_MISSING._;
  return {
    label: 'Night of',
    title: wdName(t0.getUTCDay()).slice(0, 3) + ' ' + d + ' → ' + wdName(t1.getUTCDay()).slice(0, 3) + ' ' + t1.getUTCDate() + ' ' + mnName(t1.getUTCMonth()) + ' ' + t1.getUTCFullYear(),
    chips: { cloud: conditionCards(dateKey).clouds, moon: Math.round(mo.illum * 100) + '% · ' + phaseName(dateKey, mo), bortle: 'Bortle ' + SI_SITE.bortle },
    events: nightEvents(dateKey),
    targets: ranked.map((r, i) => ({ id: r.target.id, name: r.target.name, best: r.label, meta: r.target.type + ' · ' + r.target.con + ' · mag ' + r.target.mag, selected: i === ti })),
    selected: { id: sel.id, short: sel.short, sizeLine: sel.type + ' · ' + sel.size + ' · RA ' + raH + 'h ' + raM + 'm · Dec ' + (sel.dec >= 0 ? '+' : '−') + Math.abs(sel.dec).toFixed(1) + '°' },
    recs: recs.map((r) => ({ mode: r.mode, parts: r.parts })),   // gear parts only, no FOV numbers or comments
    missing: miss,
  };
}

// ---- Quote request flow (“Missing piece”), one state at a time; resets to idle when the night or the target changes ----
export type QuoteState = 'idle' | 'consent' | 'sent' | 'offers' | 'done';
export const QUOTE_COPY = {
  heading: 'Missing piece',
  idleButton: 'Request quotes from shops', idleNote: 'Free · shops see the item and your city, nothing else',
  consent: 'Send this request to 4 shops in Serbia? They’ll see the item and ‘Belgrade’ — not your name or email. Offers arrive here, and you pick one.',
  consentSend: 'Send request', consentCancel: 'Cancel',
  sent: '✓ Sent to 4 shops · offers usually arrive within a few hours', showOffers: 'Show offers (demo)',
  offersTag: 'sample data', accept: 'Accept',
  done: (shop: string) => '✓ Offer from ' + shop + ' accepted. Only this shop now gets your contact details — the others are told the request is closed.',
};
export type QuoteAction = 'start' | 'cancel' | 'send' | 'showOffers' | { accept: string };
export function quoteNext(state: QuoteState, action: QuoteAction): { state: QuoteState; winner?: string } {
  if (typeof action === 'object') return state === 'offers' ? { state: 'done', winner: action.accept.split(' · ')[0] ?? action.accept } : { state };
  const go: Record<QuoteState, Partial<Record<string, QuoteState>>> = {
    idle: { start: 'consent' }, consent: { send: 'sent', cancel: 'idle' }, sent: { showOffers: 'offers' }, offers: {}, done: {},
  };
  return { state: go[state][action] ?? state };
}

// ---- Community (route /community) ----
export type CommunityEvent = (typeof CM_EVENTS)['BEG'][number] & { mine?: boolean };
export const CM_COPY = {
  title: 'Community', subline: 'Public sessions and events from observers like you',
  offline: { title: 'You’re offline · saved at 18:40', body: 'Showing the sessions and events loaded last time. Appreciations, follows and new events are sent when you’re back online.' },
  catchesLabel: 'Best catches', catches: ['Sofia R. · M1', 'Zhang H. · M1', 'Kate S. · M45'],
  challengeTiers: [{ tier: 'Easy', name: 'M45 · Pleiades', count: '1,284 caught' }, { tier: 'Hard', name: 'M1 · Crab Nebula', count: '342 caught' }],
  footnote: 'Only public sessions are ranked. Your sessions stay private until you switch them to Public in the journal.',
  club: { title: 'Organizing for a club?', body: 'Club tools are free: event page, RSVPs, attendee list and QR check-in at the door. If you sell tickets, there’s a small fee per ticket — free events stay free.', button: 'Set up club tools', on: '✓ Club tools on for Belgrade Sky Club — event page, RSVPs and QR check-in are ready. Ticket fees apply only to paid events.' },
  empty: 'Nothing in this range yet — widen the distance, or post the first event.',
  form: { title: 'New event', fields: ['Title', 'Category', 'When', 'Where', 'Description'], wherePlaceholder: 'Place, or “Online”', post: 'Post event', cancel: 'Cancel' },
};
/** “Top 50 public sessions · Europe · this month” */
export const featuredHeading = (count: number, scopeLabel: string) => 'Top ' + count + ' public sessions · ' + scopeLabel + ' · this month';
/** “Show 10 more · 10 of 50” (undefined when everything is shown) */
export const moreLabel = (shown: number, total: number) => (shown >= total ? undefined : 'Show ' + Math.min(10, total - shown) + ' more · ' + shown + ' of ' + total);
/** Appreciation count with the user’s own +1, formatted “2,480”. */
export const likesLabel = (likes: number, liked: boolean) => (likes + (liked ? 1 : 0)).toLocaleString('en-US');
/** Rank colour token: ranks 1–3 in warn, the rest accent. */
export const rankTone = (rank: number): Tone => (rank <= 3 ? 'warn' : 'accent');

/** Everything an event card shows, given whether the user pressed its button. */
export function eventCard(e: CommunityEvent, on: boolean) {
  const disc = e.cat === 'Discussion', n = e.going + (on ? 1 : 0);
  const price = 'price' in e ? (e as { price?: string }).price : undefined, left = 'left' in e ? (e as { left?: number }).left : undefined;
  return {
    id: e.id, title: e.title, cat: e.cat, when: e.when, desc: e.desc, org: e.org,
    catTone: (disc ? 'accent2' : 'accent') as Tone, catFilled: !disc,
    where: (e.km === null ? 'Online' : e.where + ' · ' + (e.km === 0 ? 'near you' : e.km + ' km')) + ' · by ' + e.org,   // “Fruška Gora · 62 km · by …”, “Online · by …”
    button: price ? (on ? '✓ Ticket bought' : 'Get ticket · ' + price) : disc ? (on ? 'Following' : 'Follow') : on ? '✓ Interested' : 'Interested',
    pressed: on,
    countLine: 'replies' in e && e.replies ? n + ' replies' : price ? n + ' going · ' + ((left ?? 0) - (on ? 1 : 0)) + ' places left · ticket includes QR check-in' : n + (e.mine ? ' going · posted by you' : ' going'),
  };
}
/** Local events within the range (0 = any), online always; then the category. User-posted events first. Returns the list and the tab count (in range, all categories). */
export function filterEvents(locId: string, mine: CommunityEvent[], range: number, cat: string) {
  const all: CommunityEvent[] = [...mine, ...(((CM_EVENTS as unknown as Record<string, CommunityEvent[] | undefined>)[locId]) ?? [])];
  const inRange = all.filter((e) => eventInRange(e, range));
  return { list: inRange.filter((e) => cat === 'All' || e.cat === cat), count: inRange.length };
}
/** The new-event form → an event. Empty or “online” Where = online; no date = “Date to be set”. Post stays disabled until Title has text. */
export function draftToEvent(d: { title: string; cat: string; when: string; where: string; desc: string }, id: string): CommunityEvent {
  const online = !d.where.trim() || d.where.trim().toLowerCase() === 'online';
  return { id, title: d.title.trim(), cat: d.cat, org: 'You', when: d.when.trim() || 'Date to be set', where: online ? 'Online' : d.where.trim(),
    km: online ? null : 0, going: 0, mine: true, desc: d.desc.trim() || 'No description yet.', ...(d.cat === 'Discussion' ? { replies: true } : {}) } as CommunityEvent;
}
export const RANGE_LABEL = (r: number) => (r === 0 ? 'Any distance' : r + ' km');

// ---- Plans (route /plans) ----
export const PLANS = {
  title: 'Plans', subline: 'Your journal, gear and sessions are free forever. Plus pays for the parts that run on our servers.',
  free: { name: 'Free', price: 'forever', items: ['Observing journal and notes — every session stays on your device, forever', 'Gear inventory and rigs', 'Identification on your device for bright, well-known objects', 'Sky calendar, Moon and forecast', 'Community, events and the nightly challenge', 'Export to PDF, Markdown, image and Reddit', 'Quote requests to shops'] },
  plus: { name: 'Plus', price: '[PRICE] / month · [PRICE] / year', lead: 'Everything in Free, plus:', items: ['Deep solve in the cloud — faint targets, small fields, phone shots', 'Cloud backup and sync — unlimited history on every device', 'Clear-sky alerts for home and your saved sites', 'Pro export — high resolution, no watermark, layout templates'],
    trial: 'Try Plus free for 14 days', trialOn: '✓ Plus trial active (demo) — deep solve, sync, alerts and Pro export are on.', note: 'Cancel any time. Your sessions stay on your device if you do.' },
  clubs: { name: 'Clubs & organizers', body: 'Club tools are free — event page, RSVPs, attendee list and QR check-in. Selling tickets for a star party or workshop costs [FEE] per ticket. Free events stay free.' },
  shops: { name: 'Shops', body: 'Get quote requests from observers nearby, based on gear they actually own. [FEE] per request you answer. Contact details are shared only when the observer accepts your offer.' },
  never: { title: 'Never in StellarIndex', items: ['Ads', 'Paid placement in Featured', 'Selling your data'] },
};

// ---- Journal: rigs, inventory and the optical train ----
export type GearCat = keyof typeof J_EMPTY;
export type RigSel = Record<GearCat, string[]>;
type GearItem = { id: string; name: string; spec: string; ap?: number; fl?: number; efl?: number; afov?: number; sw?: number; sh?: number; px?: number; phone?: boolean; pf?: number; x?: number };
const GEAR = J_GEAR as unknown as Record<GearCat, { label: string; single?: boolean; items: GearItem[] }>;
export const GEAR_CATS = Object.keys(J_GEAR) as GearCat[];
export const gearItem = (cat: GearCat, id: string) => GEAR[cat].items.find((i) => i.id === id);
export const gearCategory = (cat: GearCat) => GEAR[cat];
export const inventoryCount = () => GEAR_CATS.reduce((n, k) => n + GEAR[k].items.length, 0);   // 26
export const selectedCount = (rig: RigSel) => GEAR_CATS.reduce((n, k) => n + rig[k].length, 0);
/** “RedCat 51 + ASI533MC Pro”, “Skyliner 200P + iPhone 15 Pro”, “Skyliner 200P + 24 mm / 6 mm”, or “Empty — pick gear below”. */
export function rigName(rig: RigSel) {
  const tl = rig.tel[0] ? gearItem('tel', rig.tel[0]) : undefined, cm = rig.cam[0] ? gearItem('cam', rig.cam[0]) : undefined;
  const ey = rig.eye.map((e) => (gearItem('eye', e)?.efl ?? 0) + ' mm');
  if (!tl && !cm && !ey.length) return 'Empty — pick gear below';
  return [tl ? shortName(tl.name) : 'No telescope', cm ? shortName(cm.name) : ey.join(' / ')].filter(Boolean).join(' + ');
}
/** Toggle an item in a rig. Telescopes are single-choice; everything else multi. */
export function toggleGear(rig: RigSel, cat: GearCat, id: string): RigSel {
  const cur = rig[cat], on = cur.includes(id);
  return { ...rig, [cat]: GEAR[cat].single ? [id] : on ? cur.filter((x) => x !== id) : [...cur, id] };
}
/** Category accordion header: “Telescopes” + summary of chosen items (accent) or “None selected”. */
export const categorySummary = (rig: RigSel, cat: GearCat) => {
  const chosen = GEAR[cat].items.filter((i) => rig[cat].includes(i.id));
  return { label: GEAR[cat].label, single: !!GEAR[cat].single, summary: chosen.length ? chosen.map((c) => c.name).join(', ') : 'None selected', hasChoice: chosen.length > 0 };
};
/** Next free rig letter for “New rig”. */
export const nextRigId = (rigs: Record<string, RigSel>) => String.fromCharCode(65 + Object.keys(rigs).length);
/** Optics summary card for the active rig (desktop only; mobile has no optics card). */
export function opticsFor(rig: RigSel): { mode: string; train: string; stats: string } {
  const first = (cat: GearCat) => (rig[cat][0] ? gearItem(cat, rig[cat][0]) : undefined);
  const tel = first('tel'), cam = first('cam'), eye = first('eye'), bar = first('bar');
  if (!tel?.fl || !tel.ap) return { mode: 'Optical train', train: 'Choose a telescope', stats: '—' };
  const fl = tel.fl * (bar?.x ?? 1), fr = (fl / tel.ap).toFixed(1), name = tel.name.replace('Sky-Watcher ', '').replace('William Optics ', '');
  if (cam?.phone) {
    if (!eye?.efl || !eye.afov || !cam.pf || !cam.px) return { mode: 'Afocal train', train: name + ' → ' + shortName(cam.name), stats: 'Add an eyepiece — the phone shoots through it' };
    const mag = fl / eye.efl, efl = cam.pf * mag;
    return { mode: 'Afocal train · phone on eyepiece', train: name + ' + ' + eye.efl + ' mm → ' + shortName(cam.name),
      stats: Math.round(mag) + '× · ' + Math.round(efl) + ' mm effective · ' + (206.265 * cam.px / efl).toFixed(2) + '″/px · TFOV ' + (eye.afov / mag).toFixed(2) + '°' };
  }
  if (cam?.sw && cam.sh && cam.px)
    return { mode: 'Imaging train', train: name + (bar ? ' + ' + bar.x + '×' : '') + ' → ' + cam.name.replace(' (astro-mod)', ''),
      stats: 'FOV ' + (57.2958 * cam.sw / fl).toFixed(2) + '° × ' + (57.2958 * cam.sh / fl).toFixed(2) + '° · ' + (206.265 * cam.px / fl).toFixed(2) + '″/px · f/' + fr };
  if (eye?.efl && eye.afov) {
    const mag = fl / eye.efl;
    return { mode: 'Visual train', train: name + (bar ? ' + ' + bar.x + '×' : '') + ' + ' + eye.efl + ' mm', stats: Math.round(mag) + '× · exit pupil ' + (tel.ap / mag).toFixed(1) + ' mm · TFOV ' + (eye.afov / mag).toFixed(2) + '°' };
  }
  return { mode: 'Optical train', train: name, stats: tel.ap + ' mm · ' + fl + ' mm · f/' + fr + ' — add an eyepiece or camera' };
}
export const SEED_SESSION_RIGS = ['A', 'B'];
export const SEED_FAVS: Record<string, boolean> = { s5: true, s4: true };

// ---- Journal: sessions list (overlay on desktop, sheet on mobile) ----
const MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** Rows newest first; tab 'fav' keeps starred ones. `visibility` is the active session’s; `pending` adds “ · 3 to identify”. */
export function sessionRows(tab: 'all' | 'fav', favs: Record<string, boolean>, visibility: 'private' | 'public', pending: boolean) {
  type S = (typeof J_SESSIONS)[number] & { active?: boolean; pub?: boolean; chal?: string };
  return (J_SESSIONS as unknown as S[]).slice().sort((a, b) => (a.date < b.date ? 1 : -1)).filter((s) => tab === 'all' || favs[s.id]).map((s) => {
    const [, mm = '1', dd = '1'] = s.date.split('-');
    const isPublic = s.active ? visibility === 'public' : !!s.pub;
    return { id: s.id, day: String(Number(dd)), mon: MON3[Number(mm) - 1] ?? '', title: s.title, target: s.target, gear: s.gear,
      tags: (isPublic ? ' · Public' : '') + (s.active && pending ? ' · 3 to identify' : ''),
      challenge: s.chal ? 'Challenge · ' + s.chal : '', active: !!s.active, fav: !!favs[s.id] };
  });
}
export const SESSIONS_COPY = { title: 'Sessions', all: 'All', fav: 'Favorites', search: 'Search target, gear or note', order: 'Newest first', inProgress: 'In progress',
  emptyFav: 'No favorites yet — star a session to pin it here.', addFav: 'Add to favorites', removeFav: 'Remove from favorites' };

// ---- Journal: network chip (offline demo → reconnect sequence) ----
export type NetChip = 'online' | 'offline' | 'syncing' | 'done';
export const NET_CHIP: Record<Exclude<NetChip, 'online'>, { label: string; tone: Tone; icon: string; aria: string }> = {
  offline: { label: 'Offline · 3 images waiting', tone: 'warn', icon: 'cloud-off', aria: 'Offline — 3 images wait to be identified. Demo: click to reconnect' },
  syncing: { label: 'Back online · identifying 3 images…', tone: 'accent', icon: 'refresh-cw', aria: 'Identifying images' },
  done: { label: '3 images identified · note updated', tone: 'good', icon: 'check', aria: 'Images identified, note updated' },
};
/** Clicking the offline chip: syncing for 2.6 s, then done for 5 s, then hidden (online). */
export const NET_TIMING = { syncingMs: 2600, doneMs: 5000 };
export const challengeChip = (pending: boolean) => (pending ? 'Challenge · checks when online' : 'Challenge · M45');

// ---- Journal: note editor toolbar (visual toggles only in the prototype) ----
export const FORMAT_TOOLBAR: ({ id: string; label: string; icon: string } | 'sep')[] = [
  { id: 'b', label: 'Bold', icon: 'bold' }, { id: 'i', label: 'Italic', icon: 'italic' }, { id: 'u', label: 'Underline', icon: 'underline' }, { id: 's', label: 'Strikethrough', icon: 'strikethrough' }, 'sep',
  { id: 'ul', label: 'Bulleted list', icon: 'list' }, { id: 'ol', label: 'Numbered list', icon: 'list-ordered' }, { id: 'q', label: 'Quote', icon: 'quote' }, 'sep',
  { id: 'ln', label: 'Insert link', icon: 'link' }, { id: 'im', label: 'Insert image', icon: 'image' }, { id: 'tg', label: 'Insert gear tags', icon: 'tag' }, { id: 'hr', label: 'Divider', icon: 'minus' }, 'sep',
  { id: 'un', label: 'Undo', icon: 'undo-2' }, { id: 're', label: 'Redo', icon: 'redo-2' },
];
export const TEXT_STYLES = ['Body', 'Title', 'Heading', 'Quote'];
export const NOTE_STATUS = '412 words · edited 23:41';

// ---- Observing note (shared by Journal and Export) ----
export const OBSERVING_NOTE = {
  header: 'StellarIndex · Observing note', number: 'No. 06',
  title: 'Pleiades under a waning Moon',
  dateLine: 'Saturday, 28 November 2026 · 21:10 – 23:40 CET · Belgrade, Bortle 4 site',
  conditions: [{ k: 'Moon', v: '80% · waning' }, { k: 'Seeing', v: '3 / 5' }, { k: 'Transparency', v: '4 / 5' }, { k: 'Temperature', v: '−1 °C' }, { k: 'Cloud', v: '12%' }],
  gear: [{ k: 'Scope', v: 'William Optics RedCat 51' }, { k: 'Camera', v: 'ZWO ASI533MC Pro' }, { k: 'Filter', v: 'Baader UV/IR cut' }, { k: 'Focuser', v: 'ZWO EAF' }, { k: 'Guiding', v: 'ZWO 30F4 + ASI120MM Mini' }],
  caption: 'M45 · 40 × 180 s (2 h) · gain 100 · sensor −10 °C · plate-solved',
  captionPending: '40 × 180 s (2 h) · gain 100 · sensor −10 °C · waits for a connection to be plate-solved',
  pendingBadge: 'Identification pending',
  meta: [
    { k: 'Object', v: 'M45 · Pleiades', mono: false, fromSolve: true }, { k: 'Type', v: 'Open cluster', mono: false, fromSolve: true },
    { k: 'Constellation', v: 'Taurus', mono: false, fromSolve: true }, { k: 'RA', v: '03h 47m 24s', mono: true, fromSolve: true },
    { k: 'Dec', v: '+24° 07′', mono: true, fromSolve: true }, { k: 'Magnitude', v: '1.6', mono: true, fromSolve: true },
    { k: 'Size', v: '110′', mono: true, fromSolve: true }, { k: 'Distance', v: '≈ 444 ly', mono: true, fromSolve: true },
    { k: 'Altitude', v: '64° at 21:42', mono: true, fromSolve: true }, { k: 'Camera (EXIF)', v: 'ZWO ASI533MC Pro', mono: false, fromSolve: false },
    { k: 'Exposure (EXIF)', v: '180 s · gain 100', mono: true, fromSolve: false }, { k: 'Bortle', v: '4', mono: true, fromSolve: false },
  ],
  body: [
    'The Moon rose just before eight at 80%, so I dropped the faint galaxies from tonight’s plan and went for the Pleiades — bright enough to cope with the moonlight.',
    'Guiding settled quickly. The meridian flip around 23:00 cost about ten minutes. Merope’s nebula already shows in single 180-second subs; the blue haze around *Maia* will need far more integration.',
  ],
  nextTitle: 'Next time',
  next: ['Come back near the 9 December New Moon for 4 h or more.', 'Try 120 s subs so Alcyone doesn’t saturate.', 'Shift the frame slightly east to centre Atlas and Pleione.'],
  signature: '— Ana', footer: 'Logged with StellarIndex · Demo profile',
};
/** Paper variant colours (Export PDF/JPG). The screen variant uses the palette: cover / text / muted / line / accent / chip. */
export const NOTE_PAPER = { surface: '#FFFFFF', text: '#161B26', muted: '#566074', line: '#E1E5EC', accent: '#2F5BD3', chip: '#EEF2FA' };
/** Layout numbers by width: compact below 560 px (phone). */
export const noteLayout = (width: number) => {
  const compact = width < 560;
  return { compact, pad: compact ? '24px 18px 22px' : '44px 48px 40px', title: compact ? 28 : 36, condCols: compact ? 2 : 5, cloudSpan: compact ? 2 : 1,
    frame: compact ? width - 38 : Math.round(Math.min(360, (width - 96) * 0.5)), bodySize: compact ? 17 : 18, bodyLine: compact ? 1.65 : 1.6 };
};

// ---- Solved frame of M45 (shared by the note, Import and Export) ----
const PF_STARS = [
  { n: 'Alcyone', ra: 56.871, dec: 24.105, mag: 2.87 }, { n: 'Atlas', ra: 57.29, dec: 24.053, mag: 3.62 }, { n: 'Electra', ra: 56.219, dec: 24.113, mag: 3.7 },
  { n: 'Maia', ra: 56.457, dec: 24.368, mag: 3.87 }, { n: 'Merope', ra: 56.582, dec: 23.948, mag: 4.18 }, { n: 'Taygeta', ra: 56.302, dec: 24.467, mag: 4.3 },
  { n: 'Pleione', ra: 57.297, dec: 24.137, mag: 5.05 }, { n: 'Celaeno', ra: 56.201, dec: 24.289, mag: 5.45 }, { n: 'Asterope', ra: 56.477, dec: 24.555, mag: 5.76 },
];
export type FrameMode = 'clean' | 'scanning' | 'solved';
/** Everything the solved-frame component draws, in px for a square of `size`. Star colours are photographic (keep them in Night vision and put a red multiply layer over the frame instead). */
export function solvedFrame(o: { size: number; mode?: FrameMode; fov?: number; vignette?: boolean; starCount?: number; showRing?: boolean; showMarkers?: boolean; showLabels?: boolean; hud?: boolean; hudScale?: string }) {
  const S = o.size, mode = o.mode ?? 'solved', fov = o.fov ?? 2.59, f = S / 640, zk = 2.59 / fov, vig = !!o.vignette;
  const RA0 = 56.85, DEC0 = 24.12;
  const proj = (ra: number, dec: number) => { const k = S / fov; return { x: S / 2 - (ra - RA0) * Math.cos(DEC0 * Math.PI / 180) * k, y: S / 2 - (dec - DEC0) * k }; };
  let s = 4512; const r = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646);
  const field: { x: number; y: number; d: number; o: number; c: string }[] = [];
  for (let g = 0; field.length < (o.starCount ?? 230) && g < 2000; g++) {
    const m = 7 + r() * 5.5, d = Math.max(0.8, (12.5 - m) * 0.55) * f, tint = r(), x = r() * S, y = r() * S;
    if (vig && Math.hypot(x - S / 2, y - S / 2) > S * 0.43) continue;
    field.push({ x, y, d, o: 0.35 + r() * 0.55, c: tint < 0.15 ? '#FFE2C2' : tint < 0.35 ? '#CFDCFF' : '#FFFFFF' });
  }
  const labelled = (n: string) => n !== 'Pleione';
  const fs = Math.max(9, Math.round(11 * f)), showMag = S >= 420;   // below 420 px the magnitudes are dropped so labels stay apart
  const named = PF_STARS.map((st) => {
    const p = proj(st.ra, st.dec), rad = Math.max(1.6, (6.6 - st.mag) * 1.25) * f;
    // Label side chosen so neighbours never collide: Alcyone below its star, the west-side stars to the left, the rest to the right.
    const side: 'left' | 'right' | 'below' = st.n === 'Alcyone' ? 'below' : ['Atlas', 'Electra', 'Celaeno', 'Taygeta'].includes(st.n) ? 'left' : 'right';
    const textW = (st.n.length * 6.2 + (showMag ? 26 : 0)) * (fs / 11);
    const lx1 = side === 'left' ? p.x - rad - 6 * f : side === 'right' ? p.x + rad + 6 * f : p.x, lx2 = side === 'left' ? lx1 - 14 * f : side === 'right' ? lx1 + 14 * f : p.x;
    const on = labelled(st.n) && mode === 'solved';
    return { name: st.n, mag: st.mag.toFixed(1), showMag, side, cx: p.x, cy: p.y, rad, glow: rad * 2.2, ring: rad + 4 * f, lx1, lx2,
      textX: side === 'left' ? lx2 - 4 * f - textW : side === 'right' ? lx2 + 4 * f : p.x - textW / 2, textY: side === 'below' ? p.y + rad + 6 * f : p.y - fs / 2,
      marker: on && (o.showMarkers ?? true), label: on && (o.showLabels ?? true) };
  });
  const c = proj(56.75, 24.25), mer = proj(56.582, 23.948), mai = proj(56.457, 24.368);
  const ringR = Math.min(0.92 * S / fov, 0.44 * S);
  // Keep the whole ring and its badge inside the frame (narrow afocal fields push the ring past the top edge otherwise).
  const ringCx = Math.min(Math.max(c.x, ringR + 8 * f), S - ringR - 8 * f), ringCy = Math.min(Math.max(c.y, ringR + 30 * f), S - ringR - 8 * f);
  const P = (n: string) => named.find((x) => x.name === n)!;
  const pairs: [string, string][] = [['Alcyone', 'Atlas'], ['Alcyone', 'Merope'], ['Alcyone', 'Maia'], ['Maia', 'Electra'], ['Electra', 'Merope'], ['Maia', 'Taygeta'], ['Atlas', 'Pleione']];
  return {
    size: S, mode, fs, vignette: vig,
    background: 'radial-gradient(60% 60% at 48% 52%, #0B1020 0%, #05070D 70%)',
    nebulae: [{ x: mer.x - 70 * f * zk, y: mer.y - 70 * f * zk, d: 140 * f * zk, gradient: 'radial-gradient(circle, rgba(120,150,255,0.20) 0%, rgba(120,150,255,0.06) 45%, transparent 70%)' },
              { x: mai.x - 60 * f * zk, y: mai.y - 60 * f * zk, d: 120 * f * zk, gradient: 'radial-gradient(circle, rgba(130,160,255,0.14) 0%, rgba(130,160,255,0.04) 50%, transparent 72%)' }],
    field, named,   // named stars: #F4F7FF disc + box-shadow 0 0 glow (rad·0.4) rgba(170,195,255,.45)
    vignetteGradient: 'radial-gradient(circle at 50% 50%, transparent 0, transparent 44%, rgba(0,0,0,0.7) 47.5%, #000 49.5%)',
    detect: [...named.map((n) => ({ x: n.cx - 9 * f, y: n.cy - 9 * f, w: 18 * f })), ...field.slice(0, 40).map((p) => ({ x: p.x - 5 * f, y: p.y - 5 * f, w: 10 * f }))],
    asterism: pairs.map(([a, b]) => ({ x1: P(a).cx, y1: P(a).cy, x2: P(b).cx, y2: P(b).cy })),
    ring: { show: mode === 'solved' && (o.showRing ?? true), cx: ringCx, cy: ringCy, r: ringR, badgeX: ringCx, badgeY: Math.max(4 * f, ringCy - ringR - 24 * f), badge: 'M45 · Pleiades', badgeShow: mode === 'solved' && (o.showLabels ?? true) },
    hud: { show: (o.hud ?? true) && mode !== 'clean', left: 'RA 03h 47m 24s · Dec +24° 07′', right: o.hudScale ?? '2.59° × 2.59° · 3.10″/px · N↑ E←', stacked: S < 420 },   // stacked = two lines on small frames
    aria: mode === 'scanning' ? 'Star field being plate-solved: detected stars boxed, matching asterism lines drawn' : 'Solved frame of M45, the Pleiades, with the brightest members labelled',
  };
}

// ---- Import (route /import): one pure function returns the whole screen for the current state ----
export type ImportState = {
  file: number;            // index in IM_FILES (3 = queued, not selectable)
  stage?: number;          // steps finished; undefined = all finished (default view). Replay sets 0 and adds 1 every 1.1 s.
  obj?: string;            // “Change object” on a solved file (IM_CAT id), default 'M45'
  pick?: string | null;    // the user’s candidate on the failed file
  deep?: boolean;          // deep solve used on the failed file (Plus)
  rig?: string;            // rig chosen by hand (A / B); undefined = auto
  ep?: string;             // eyepiece chosen by hand
  offline?: boolean;       // network offline and not yet reconnected
};
export const IMPORT_STEP_MS = 1100;
type ImRig = { id: string; tel: string; fl: number; cam: string; camKey: string; px: number; pf?: number; kind: string; eps?: string[] };
type ImFile = { name: string; size: string; res?: string; camKey?: string; rig?: string; ep?: string; method?: string; time?: string; fail?: boolean; queued?: boolean };
const near10 = (a: number, b: number) => Math.abs(a - b) / b < 0.1;

export function importView(S: ImportState) {
  const FILES = IM_FILES as unknown as ImFile[], RIGS = IM_RIGS as unknown as ImRig[];
  const F = FILES[S.file] ?? FILES[0]!, phone = F.method === 'afocal';
  const autoRig = RIGS.find((r) => r.id === F.rig) ?? RIGS[0]!, rig = RIGS.find((r) => r.id === S.rig) ?? autoRig;
  const afocal = rig.kind === 'afocal', mismatch = rig.camKey !== F.camKey;
  const rigEps = IM_EPS.filter((x) => (rig.eps ?? []).includes(x.id));
  const ep = rigEps.find((x) => x.id === (S.ep ?? F.ep)) ?? rigEps[0] ?? IM_EPS[0]!;
  const mag = rig.fl / ep.f, efl = (rig.pf ?? 6.76) * mag, scale = 206.265 * rig.px / efl, tfov = ep.afov / mag, trScale = 206.265 * rig.px / rig.fl;
  const fileEp = IM_EPS.find((x) => x.id === F.ep);
  const imgFov = phone && fileEp ? fileEp.afov / (autoRig.fl / fileEp.f) : 2.59;
  const imgScale = phone && fileEp ? 206.265 * autoRig.px / ((autoRig.pf ?? 6.76) * autoRig.fl / fileEp.f) : 3.1;

  const all: { title: string; detail: string; pend?: boolean }[] = F.method === 'prime' ? [
    { title: 'Read EXIF', detail: 'exifr · no camera tags · Siril export → gear from Rig ' + F.rig },
    { title: 'Detect stars', detail: '412 stars · median FWHM 2.4 px' },
    { title: 'Match star pattern', detail: 'scale hint ' + (trScale * 0.9).toFixed(2) + '–' + (trScale * 1.1).toFixed(2) + '″/px (rig) · 7 quads' },
    { title: 'Solved', detail: 'RA 03h 47m 24s · Dec +24° 07′ · rot 12.4° · 0.8 s' },
  ] : F.fail ? [
    { title: 'Read EXIF', detail: 'iPhone 15 Pro · 2026:11:28 22:14:07 · lens 6.76 mm' },
    { title: 'Mask eyepiece circle', detail: 'field stop found · r = 1490 px · outer 8% ignored' },
    { title: 'Detect stars', detail: '4 stars — at least 8 needed' },
    { title: 'Match star pattern', detail: 'not enough stars to build quads' },
  ] : [
    { title: 'Read EXIF', detail: 'iPhone 15 Pro · 2026:11:28 22:05:31 · lens 6.76 mm' },
    { title: 'Mask eyepiece circle', detail: 'field stop found · r = 1488 px · outer 8% ignored' },
    { title: 'Detect stars', detail: '63 stars · median FWHM 3.9 px' },
    { title: 'Match star pattern', detail: 'scale hint ' + (scale * 0.9).toFixed(2) + '–' + (scale * 1.1).toFixed(2) + '″/px · 5 quads' },
    { title: 'Solved', detail: 'RA 03h 47m 31s · Dec +24° 08′ · rot 171.2° · 1.9 s' },
  ];
  const offline = !!S.offline;
  const defs = offline ? all.filter((d) => d.title !== 'Solved').map((d) => (d.title === 'Match star pattern' ? { ...d, detail: 'waits for a connection · queued 23:52', pend: true } : d)) : all;
  const N = defs.length, st = S.stage ?? N, complete = st >= N, pick = S.pick ?? null;
  const steps = defs.map((d, i) => {
    const pend = !!d.pend && i < st, fail = !offline && !!F.fail && i === N - 1 && i < st;
    const state: 'done' | 'running' | 'failed' | 'pending' | 'waiting' = fail ? 'failed' : pend ? 'pending' : i < st ? 'done' : i === st ? 'running' : 'waiting';
    return { title: d.title, detail: d.detail, state };   // icons: done ✓ good · running spinner · failed ✗ bad · pending clock warn · waiting dot line2
  });
  const solved = !offline && complete && (!F.fail || !!pick), failed = !offline && complete && !!F.fail && !pick;
  const objId = F.fail ? pick ?? 'M45' : S.obj ?? 'M45';
  const o = IM_CAT.find((x) => x.id === objId) ?? IM_CAT[0]!;
  const frameSolved = solved && (!F.fail || pick === 'M45');

  const files = FILES.map((f, i) => {
    const sel = i === S.file;
    let status = 'Solved · M45', tone: Tone = 'good';
    if (f.queued) { status = 'Queued'; tone = 'faint'; }
    else if (offline) { status = 'Waits for connection'; tone = 'warn'; }
    else if (sel && !complete) { status = 'Solving…'; tone = 'accent'; }
    else if (f.fail) { status = S.deep ? 'Solved · M45 (deep)' : pick ? 'Confirmed · ' + pick : 'Needs your pick'; tone = pick ? 'good' : 'warn'; }
    const fr = RIGS.find((r) => r.id === (sel && S.rig ? S.rig : f.rig));
    return { name: f.name, size: f.size, rigLine: f.queued || !fr ? 'Waiting' : 'Rig ' + fr.id + ' · ' + fr.tel + ' + ' + fr.cam.replace('ZWO ', ''), status, tone, selected: sel, disabled: !!f.queued };
  });

  const why = S.rig && S.rig !== F.rig ? 'Changed by you · auto-match was Rig ' + F.rig + '.'
    : phone ? 'Auto: “iPhone 15 Pro” in EXIF — only Rig B uses the phone.' : 'Auto: no camera tags, but 3008 × 3008 px is the ASI533MC Pro — only Rig A has it.';
  let check = '', checkTone: Tone = 'faint';
  if (offline) check = 'Rig matched by camera on this device · the scale check runs with identification.';
  else if (mismatch) { check = 'This image is ' + F.res + ' from ' + (F.camKey === 'iphone' ? 'an iPhone' : 'the ASI533MC Pro') + ' — Rig ' + rig.id + ' uses ' + rig.cam + '.'; checkTone = 'warn'; }
  else if (!afocal) { if (complete) { const ok = near10(trScale, IM_SOLVED.prime); check = ok ? '✓ Solved scale ' + IM_SOLVED.prime.toFixed(2) + '″/px matches the rig' : 'Solved scale ' + IM_SOLVED.prime.toFixed(2) + '″/px doesn’t match this rig'; checkTone = ok ? 'good' : 'warn'; } }
  else if (F.fail) { if (complete) check = 'No solve, so the eyepiece can’t be confirmed — using the last one logged for Rig B.'; }
  else if (!complete) check = 'Rig B has two eyepieces — the solved scale will tell which one was used.';
  else if (near10(scale, IM_SOLVED.afocal)) { check = '✓ Solved scale ' + IM_SOLVED.afocal.toFixed(2) + '″/px matches ' + ep.label; checkTone = 'good'; }
  else { const best = rigEps.find((x) => near10(206.265 * rig.px / ((rig.pf ?? 6.76) * rig.fl / x.f), IM_SOLVED.afocal)); check = 'Solved scale ' + IM_SOLVED.afocal.toFixed(2) + '″/px points to ' + (best ? best.label : 'another eyepiece') + '.'; checkTone = 'warn'; }

  return {
    header: IM_HEADER, offline, files, steps, pct: Math.round(Math.min(st, N) / N * 100), stepCount: N, complete,
    frame: { mode: (frameSolved ? 'solved' : st >= 1 && !complete ? 'scanning' : 'clean') as FrameMode, fov: Number(imgFov.toFixed(2)), vignette: phone, starCount: F.fail ? 5 : 230,
      hudScale: phone ? imgFov.toFixed(2) + '° circle · ' + imgScale.toFixed(2) + '″/px · afocal' : '2.59° × 2.59° · 3.10″/px · N↑ E←' },
    rig: { selected: rig.id, options: RIGS.map((r) => ({ id: r.id, label: 'Rig ' + r.id + ' · ' + r.tel + ' + ' + r.cam.replace('ZWO ', '') })), why, afocal,
      eyepiece: ep.id, eyepieces: rigEps.map((x) => ({ id: x.id, label: x.label })),
      calc: [{ k: 'Eff. focal', v: Math.round(efl) + ' mm' }, { k: 'Scale', v: scale.toFixed(2) + '″/px' }, { k: 'Field', v: tfov.toFixed(2) + '° circle' }],
      formula: '6.76 mm × (' + rig.fl + ' / ' + ep.f + ') = ' + Math.round(efl) + ' mm · ' + Math.round(mag) + '×', check, checkTone },
    result: {
      working: !complete && !offline, solved, failed, pending: offline,
      idLabel: F.fail ? (S.deep ? 'Identified · deep solve' : 'Confirmed by you') : 'Identified',
      object: { id: o.id, name: o.name, sub: o.type + ' · ' + o.con, facts: [{ k: 'RA', v: o.ra }, { k: 'Dec', v: o.dec }, { k: 'Magnitude', v: o.mag }, { k: 'Size', v: o.size }, { k: 'Distance', v: o.dist }, { k: 'Constellation', v: o.con }] },
      catalog: IM_CAT.map((c) => ({ id: c.id, label: c.label })),
      matched: F.fail ? (S.deep ? ['deep solve · Plus', '4 stars vs. full catalog', 'EXIF time + GPS'] : ['your pick', 'objects up at 22:14', 'eyepiece ' + (fileEp ? fileEp.label : '')]) : phone ? ['star pattern', 'afocal scale hint', 'EXIF time + GPS'] : ['star pattern', 'filename “pleiades”', 'session time + location'],
      challenge: solved && o.id === 'M45' ? { title: F.fail && !S.deep ? 'Challenge logged — M45 · Pleiades' : 'Challenge complete — M45 · Pleiades', tier: 'Nightly challenge · Easy',
        note: F.fail && !S.deep ? 'Picked by you, not plate-solved — counts as logged, not verified.' : S.deep ? 'Plate-solved in the cloud (deep solve) · this session is now marked.' : 'Plate-solved, shot tonight from Belgrade · this session is now marked.' } : null,
      failCopy: { label: 'Couldn’t solve', title: 'Pick from objects up at 22:14', body: 'Only 4 stars in a 0.36° field — at least 8 are needed to match a pattern. Pick what you were pointing at, or try deep solve.',
        deepButton: 'Try deep solve', deepNote: 'Matches even a handful of stars against a far larger catalog, in the cloud.' },
      candidates: IM_CANDS.map((c) => ({ id: c.id, name: IM_CAT.find((x) => x.id === c.id)?.label ?? c.id, meta: c.meta })),
      pendingCard: { label: 'Saved · identification pending', title: 'Filled in automatically when you’re back online', items: ['Object name and catalog data', 'RA / Dec, rotation and plate scale', 'Rig and eyepiece confirmation', 'Nightly challenge check'] },
      workingText: 'Identifying the object… matching the star pattern against the built-in catalog.',
    },
    exif: !phone
      ? [{ k: 'Software', v: 'Siril 1.4' }, { k: 'Created', v: '2026-11-29 00:12' }, { k: 'Size', v: '3008 × 3008' }, { k: 'Camera', v: '— no tags' }, { k: 'Exposure', v: '— no tags' }, { k: 'GPS', v: '— not in file' }]
      : [{ k: 'Date', v: '2026-11-28 ' + F.time }, { k: 'Camera', v: 'iPhone 15 Pro' }, { k: 'Lens', v: '6.76 mm f/1.78' }, { k: 'Exposure', v: F.fail ? '1/2 s · Night mode' : '1/3 s · Night mode' }, { k: 'ISO', v: F.fail ? '2500' : '2000' }, { k: 'GPS', v: '44.82° N 20.46° E' }],
    filled: afocal
      ? [{ k: 'Rig', v: 'Rig ' + rig.id + (S.rig ? '' : ' (auto)') }, { k: 'Telescope', v: rig.tel }, { k: 'Eyepiece', v: ep.label }, { k: 'Magnif.', v: Math.round(mag) + '×' }, { k: 'Eff. focal', v: Math.round(efl) + ' mm' }, { k: 'Scale', v: scale.toFixed(2) + '″/px' }]
      : [{ k: 'Rig', v: 'Rig ' + rig.id + (S.rig ? '' : ' (auto)') }, { k: 'Camera', v: rig.cam }, { k: 'Telescope', v: rig.tel }, { k: 'Subs', v: '40 × 180 s (filename)' }, { k: 'Captured', v: '28 Nov 21:10–23:40 (session)' }, { k: 'Scale', v: trScale.toFixed(2) + '″/px' }],
    offlineBanner: { title: 'You’re offline', body: 'EXIF, rig and star detection run on this device. Identification is queued and fills in by itself once you’re back online — no need to reopen anything.', button: 'Simulate reconnect (demo)' },
    footer: { note: 'Images stay on this device. Nothing is uploaded in demo mode.', cancel: 'Cancel', add: 'Add to note' },
    dropZone: { title: 'Drop more images or browse', types: 'JPG · PNG · TIFF · HEIC' },
  };
}

// ---- Export (route /export) ----
export type ExportFormat = 'pdf' | 'md' | 'jpg' | 'reddit';
export const EXPORT_FORMATS: { id: ExportFormat; badge: string; label: string; short: string; desc: string; preview: string; fileName: string; primary: string; primaryIcon: string; foot: string; visual: boolean }[] = [
  { id: 'pdf', badge: 'PDF', label: 'PDF', short: 'PDF', desc: 'Print-ready A4 / Letter, via print dialog', preview: 'A4 portrait', fileName: '2026-11-28_M45_note.pdf', primary: 'Save as PDF', primaryIcon: 'printer', foot: 'Opens the print dialog with a print stylesheet — choose “Save as PDF”.', visual: true },
  { id: 'md', badge: '.md', label: 'Markdown', short: 'Markdown', desc: 'Plain text + image, for Obsidian or Git', preview: 'Markdown', fileName: '2026-11-28_M45_note.md', primary: 'Download .md', primaryIcon: 'download', foot: 'Image is exported next to the .md file under images/.', visual: false },
  { id: 'jpg', badge: 'JPG', label: 'Image (JPG)', short: 'Image', desc: 'The note rendered as one shareable image', preview: '1600 px wide', fileName: '2026-11-28_M45_note.jpg', primary: 'Download JPG', primaryIcon: 'download', foot: 'Rendered in the browser from the note itself.', visual: true },
  { id: 'reddit', badge: 'r/', label: 'Reddit post', short: 'Reddit', desc: 'Title + formatted body, ready to paste', preview: 'Reddit markdown', fileName: 'r/astrophotography', primary: 'Open Reddit submit', primaryIcon: 'external-link', foot: 'Copy the body, then paste it into the post after attaching your image.', visual: false },
];
export const EXPORT_OPTIONS = {
  pdf: { paper: ['A4', 'US Letter'], printFriendly: 'Print-friendly (light background)' },
  md: { zip: 'Bundle image as .zip', yaml: 'Include YAML front matter' },
  jpg: { width: ['1600 px', '2400 px', '1080 px (story)'], theme: 'Use current theme' },
  reddit: { subreddits: ['r/astrophotography', 'r/telescopes', 'r/Astronomy'], title: 'M45 – the Pleiades under an 80% Moon, 2 h with a RedCat 51 [Bortle 4]' },
  pro: { title: 'Pro export', items: ['High resolution, no watermark', 'Layout templates — Classic · Poster · Minimal'] },
};
/** Generated text for the Markdown and Reddit previews (copied verbatim by “Copy to clipboard”). */
export const exportText = (f: ExportFormat) => (f === 'md' ? EX_MD : f === 'reddit' ? EX_REDDIT : '');
