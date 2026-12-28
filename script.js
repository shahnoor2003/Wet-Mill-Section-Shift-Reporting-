// Field: [id, label, sample hint, default value]
// Empty lines are left out. [..] = optional part. @a,b|Heading = shown only if a or b is filled
const SHIFTS=['Morning','Evening','Night'];
const SECTIONS=[
{key:'merco',name:'Merco',fields:[
['s','PS supply Be','4.5 to 5.5'],['u','PS UF Be','17-19'],['ff','Fine fibers (ppm)','327'],['ph','Slurry pH','4.2'],
['be','12 stage U/F Be','22.7'],['so','Slurry SO2 (ppm)','93'],['gm','Gluten cake moisture (%)','61.6'],
['p1','Gluten protein 1 (%)','63.6'],['p2','Gluten protein 2 (%)','64.8'],['sa','Starch addition','1600'],['min','Addition time (minutes)','3'],['gw','G.T wash (times)','3']],
template:`Merco Section
{date}

{shift} Shift

PS supply Be= {s}

PS UF Be= {u}

Fine Fibers = {ff} ppm

Slurry PH = {ph}

12stage u/f Be {be}

Slurry SO2= {so} ppm

Gluten cake moisture= {gm}%

Gluten protein = [{p1}%][/{p2}%]

@sa,min|Starch Addition

[{sa}.] [{min} minutes]

G.t wash {gw} time in shift`},
{key:'grinding',name:'Steeping & Grinding',fields:[
['dt','Down time','Nill'],['gr','Shift grind (tons)','87'],['st','Remaining grind steep (name)','H'],['rt','Remaining (tons)','10'],['mm','Grinding maize moisture (%)','40.8'],
['sh','Steeping hours','46.5'],['tp','Temperature (°C)','50'],['ct','Circuit time (hrs)','2'],['ld','LSW draw','nill'],['lb','LSW Baume'],['so','Fresh acid SO2 (ppm)','1824'],
['fm','Wet fiber moisture (%)','61.2'],['fs','Wet fiber starch (%)','20'],['gm','Wet germ moisture (%)','46.2'],['gs','Wet germ starch (%)','6.8'],
['dw','Stone catcher drain dust/sand weight (g)','210'],['sp','Starch reprocess','Nill'],
['c1','All DSM screens sanitation with process water.','check'],
['c2','Cobs not found from the steep.','check'],
['c3','Wet Germ reprocess from the screw press area.','check'],
['c4','Housekeeping maintained.','check'],
['obs','Other observations']],
template:`Steeping & Grinding Section

{shift} SHIFT REPORT

Date: {date}

@dt,gr,st,rt,mm|1. Production Details

* Down Time: {dt}
* Shift Grind: {gr} Tons
* Remaining Grind Steep {st} – {rt} Tons
* Grinding Maize Moisture: {mm}%

@sh,tp,ct,ld,lb,so|2. Steeping & Process Parameters
* Steeping Hours: {sh} Hrs
* Temperature: {tp}°C
* Circuit Time: {ct} hrs
* LSW Draw: {ld}
* LSW Baume: {lb}
* Fresh Acid SO₂: {so} ppm

@fm,fs,gm,gs|3. Product Quality Parameters

@fm,fs,gm,gs|Parameter | Moisture | Starch
Wet Fiber | [{fm}%] | [{fs}%]
Wet Germ | [{gm}%] | [{gs}%]

* Stone catcher drain dust/sand weight {dw}g.
* Starch reprocess= {sp}
@c1|* All DSM screens sanitation with process water.
@c2|* Cobs not found from the steep.
@c3|* Wet Germ reprocess from the screw press area.
@c4|* Housekeeping maintained.
{obs}`},
{key:'evaporator',name:'250 Evaporator',fields:[
['ta','LSW Tank A (%)','44'],['ab','Tank A Baume'],['tb','LSW Tank B (%)','80'],['bb','Tank B Baume'],['csl','CSL (%)','90'],['dr','Draw (m³)','50'],
['dt','Down time','Nill'],
['cpv','CPV drain (m³)','66'],['cb','CSL Baume','25'],['lc','LSW consumption (m³)','59'],['sf','Steam flow (ton/hr)','2.19']],
template:`250 Evaporator Section

{date}
{shift} Shift

@ta,ab,tb,bb|Lsw
Tank A {ta}%
Baume. {ab}
Tank B {tb}%
Baume. {bb}

CSL {csl}%
Draw. {dr}m³
Cpv drain. {cpv} m³
CSL Boume. {cb}
Lsw consumption. {lc}m³
Steam Flow={sf}ton/hr
Down Time: {dt}`},
{key:'dryers',name:'Bundle Dryers',fields:[
['bn','Feed B#','754'],['b1','Feed B value 1 (%)','5.8'],['b2','Feed B value 2 (%)','23.14'],
['m1','Meal protein, 1st sample (%)','67.0'],['m2','Meal protein, 2nd sample (%)','60.7'],['m3','Meal protein, 3rd sample (%)','65.4'],
['f1','Feed protein, 1st sample (%)','24.2'],['f2','Feed protein, 2nd sample (%)','24.1'],['f3','Feed protein, 3rd sample (%)','22.9'],
['cf','CSL flow','5.5gpm to 6.0 gpm'],['rf','Reprocess bags: Feed','10'],['rb','Reprocess bags: Fiber','08']],
template:`Bundle Dryers

{date}
{shift} shift

[FeedB#{bn}][=({b1}%)][=({b2}%)]

@m1,m2,m3,f1,f2,f3|Inprocess Protein%
@m1,m2,m3|Meal=
@m1|1st sample
({m1}%)
@m2|2nd sample
({m2}%)
@m3|3rd sample
({m3}%)
@f1,f2,f3|Feed=
1st sample ({f1}%)
2nd sample ({f2}%)
3rd sample ({f3}%)

CSL flow={cf}

@rf,rb|Reprocess bags
Feed {rf} bags
Fiber {rb} bags`}
];
const $=id=>document.getElementById(id);
let cur=Math.max(0,SECTIONS.findIndex(s=>s.key===location.hash.slice(1)));
const now=new Date();
const today=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
const saved={}; // memory only: refresh clears everything
const load=k=>saved[k]||{};
let data={};
function add(labelText,el){const l=document.createElement('label');l.textContent=labelText;l.append(el);$('form').append(l);return el}
function show(i){
  cur=(i+SECTIONS.length)%SECTIONS.length;
  const s=SECTIONS[cur];
  history.replaceState(null,'','#'+s.key);
  data=load(s.key);
  [...$('tabs').children].forEach((b,n)=>b.classList.toggle('on',n===cur));
  $('tabs').children[cur].scrollIntoView({inline:'center',block:'nearest'});
  $('form').textContent='';
  const sel=document.createElement('select');
  SHIFTS.forEach(x=>sel.add(new Option(x)));
  sel.id='shift';sel.value=data.shift||'Morning';add('Shift',sel);
  const d=document.createElement('input');d.type='date';d.id='date';d.value=today;add('Date',d);
  s.fields.forEach(([id,label,hint,def])=>{
    const el=document.createElement(id==='obs'?'textarea':'input');
    if(id==='obs')el.rows=8;
    el.id=id;
    if(hint==='check'){
      el.type='checkbox';el.checked=data[id]==='1';
      const l=document.createElement('label');l.className='check';l.append(el,' '+label);$('form').append(l);
    }else{el.placeholder=hint||'';el.value=data[id]??def??'';add(label,el)}
  });
  update();
}
function build(t,v){
  const has=x=>[...x.matchAll(/\{(\w+)\}/g)].map(m=>v[m[1]]);
  const empty=x=>has(x).length>0&&has(x).every(y=>!y);
  return t.split('\n').map(line=>{
    const h=line.match(/^@([\w,]+)\|(.*)$/);
    if(h){if(h[1].split(',').every(k=>!v[k]))return null;line=h[2]}
    if(empty(line))return null;
    return line.replace(/\[([^\]]*)\]/g,(m,x)=>empty(x)?'':x).replace(/\{(\w+)\}/g,(m,k)=>v[k]??'');
  }).filter(l=>l!==null).join('\n').replace(/\n{3,}/g,'\n\n').trim();
}
function update(){
  const s=SECTIONS[cur];
  const v={};
  $('form').querySelectorAll('input,select,textarea').forEach(e=>v[e.id]=e.type==='checkbox'?(e.checked?'1':''):e.value.trim());
  saved[s.key]={...v};
  v.date=v.date.split('-').reverse().join('-');
  const msg=build(s.template,v);
  $('out').textContent=msg;
  $('wa').href='https://wa.me/?text='+encodeURIComponent(msg);
}
SECTIONS.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.name;b.onclick=()=>show(i);$('tabs').append(b)});
$('form').addEventListener('input',update);
$('clear').onclick=()=>{if($('clear').dataset.sure){delete saved[SECTIONS[cur].key];delete $('clear').dataset.sure;$('clear').textContent='Clear this section';show(cur)}else{$('clear').dataset.sure=1;$('clear').textContent='Tap again to clear';setTimeout(()=>{delete $('clear').dataset.sure;$('clear').textContent='Clear this section'},3000)}};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('out').textContent);$('copy').textContent='Copied'}
  catch(e){getSelection().selectAllChildren($('out'));$('copy').textContent='Text selected, long-press to copy'}
  setTimeout(()=>$('copy').textContent='Copy message',2500);
};
let x=null,y=0;
document.addEventListener('touchstart',e=>{x=e.target.closest('input,textarea,select,nav,pre')?null:e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(x===null)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>80&&Math.abs(dx)>2*Math.abs(dy))show(cur+(dx<0?1:-1))});
window.addEventListener('hashchange',()=>{const i=SECTIONS.findIndex(s=>s.key===location.hash.slice(1));if(i>=0)show(i)});
show(cur);
