{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
/* chromosome models: relative length (megabases), centromere position (share of the short arm) */
const LEN={1:248,2:242,3:198,4:190,5:181,6:171,7:159,8:145,9:138,10:134,11:135,12:133,13:114,14:107,15:102,16:90,17:83,18:80,19:59,20:64,21:47,22:51,X:156,Y:57};
const CI={1:.49,2:.39,3:.46,4:.28,5:.27,6:.39,7:.38,8:.32,9:.34,10:.30,11:.39,12:.27,13:.14,14:.15,15:.16,16:.41,17:.30,18:.23,19:.46,20:.44,21:.25,22:.27,X:.39,Y:.22};
const ACRO=new Set(['13','14','15','21','22']);
const NAMES=[...Array(22)].map((_,i)=>String(i+1)).concat(['X','Y']);
/* Denver groups; the sex pair is shown separately (X belongs to C, Y to G) */
const GROUPS=[['A',['1','2','3']],['B',['4','5']],['C',['6','7','8','9','10','11','12']],['D',['13','14','15']],['E',['16','17','18']],['F',['19','20']],['G',['21','22']],['',['X','Y']]];
const GINFO=[['A', '1–3', 'large: 1 and 3 metacentric, 2 submetacentric'], ['B', '4–5', 'large submetacentric'], ['C', '6–12, X', 'medium, mostly submetacentric'], ['D', '13–15', 'medium acrocentric, with satellites'], ['E', '16–18', 'short: 16 metacentric, 17 and 18 submetacentric'], ['F', '19–20', 'short metacentric'], ['G', '21–22, Y', 'shortest acrocentric; Y has no satellites']];
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const MODEL={};
NAMES.forEach((n,i)=>{const g=rng(i*977+13),b=[];let t=.03,dark=false;while(t<.97){const w=.03+g()*.07;b.push([t,Math.min(.97,t+w),dark?.5+g()*.45:0]);t+=w;dark=!dark}MODEL[n]={n,L:LEN[n],ci:CI[n],b:b.filter(x=>x[2])}});
let uid=0;
function chromSVG(n,k){
  const m=MODEL[n],len=m.L*k,w=11,c=len*m.ci,id='cl'+(uid++);
  const sh=`<rect x="1" y="4" width="${w}" height="${Math.max(3,c-1.2)}" rx="${Math.min(w/2,c/2)}"/><rect x="1" y="${4+c+1.2}" width="${w}" height="${len-c-1.2}" rx="${w/2}"/>`;
  return `<svg class="chrom" data-n="${n}" width="${w+2}" height="${len+6}" viewBox="0 0 ${w+2} ${len+6}"><clipPath id="${id}">${sh}</clipPath><g clip-path="url(#${id})"><rect width="${w+2}" height="${len+6}" fill="#ece6da"/>${m.b.map(b=>`<rect x="0" y="${4+b[0]*len}" width="${w+2}" height="${(b[1]-b[0])*len}" fill="#3a3046" opacity="${b[2].toFixed(2)}"/>`).join('')}</g><g fill="none" stroke="#3a3046" stroke-width=".8">${sh}</g>${ACRO.has(n)?`<circle cx="${1+w/2}" cy="2" r="1.6" fill="#3a3046"/>`:''}</svg>`;
}
function chromCtx(ctx,n,k,w,alpha){
  const m=MODEL[n],len=m.L*k,top=-len/2,c=len*m.ci;
  const sh=()=>{ctx.beginPath();rr(ctx,-w/2,top,w,Math.max(2,c-1.2),Math.min(w/2,c/2));rr(ctx,-w/2,top+c+1.2,w,len-c-1.2,w/2)};
  ctx.save();sh();ctx.clip();ctx.fillStyle=`rgba(225,215,232,${alpha})`;ctx.fillRect(-w,top,w*2,len);
  for(const b of m.b){ctx.fillStyle=`rgba(60,40,90,${b[2]*alpha})`;ctx.fillRect(-w,top+b[0]*len,w*2,(b[1]-b[0])*len)}
  ctx.restore();sh();ctx.strokeStyle=`rgba(60,40,90,${.7*alpha})`;ctx.lineWidth=.8;ctx.stroke();
  return len;
}
function rr(ctx,x,y,w,h,rad){rad=Math.max(0,Math.min(rad,w/2,h/2));ctx.moveTo(x+rad,y);ctx.arcTo(x+w,y,x+w,y+h,rad);ctx.arcTo(x+w,y+h,x,y+h,rad);ctx.arcTo(x,y+h,x,y,rad);ctx.arcTo(x,y,x+w,y,rad);ctx.closePath()}

const P=[
 {f:'46,XX',sex:['X','X'],ex:null,who:'Woman, 28',info:'Being tested with her husband to find the cause of infertility. Normal appearance.',syn:'Normal female karyotype. No numerical or structural changes.'},
 {f:'46,XY',sex:['X','Y'],ex:null,who:'Man, 30',info:'Being tested with her husband to find the cause of infertility. Normal appearance.',syn:'Normal male karyotype. No numerical or structural changes.'},
 {f:'47,XY,+21',sex:['X','Y'],ex:'21',who:'Boy, 2 months',info:'Low muscle tone, upslanting eyes, flat face, a single palmar crease, congenital heart defect.',syn:'Down syndrome: trisomy 21. It usually arises from nondisjunction in maternal meiosis; the risk rises with maternal age.'},
 {f:'47,XX,+18',sex:['X','X'],ex:'18',who:'Girl, 5 days',info:'Low birth weight, prominent occiput, clenched fists with overlapping fingers, rocker-bottom feet.',syn:'Edwards syndrome: trisomy 18. Most babies die within the first year.'},
 {f:'47,XY,+13',sex:['X','Y'],ex:'13',who:'Boy, 3 days',info:'Cleft lip and palate, six fingers on a hand (polydactyly), small eyes (microphthalmia).',syn:'Patau syndrome: trisomy 13. Severe malformations of the brain and internal organs are typical.'},
 {f:'45,X',sex:['X'],ex:null,who:'Girl, 15',info:'Short stature, webbed neck, broad chest, periods have not started yet.',syn:'Turner syndrome: monosomy X. The gonads do not develop and growth is slowed.'},
 {f:'47,XXY',sex:['X','X','Y'],ex:null,who:'Man, 19',info:'Tall, enlarged breasts, small testes, complains of infertility.',syn:'Klinefelter syndrome: a man with an extra X chromosome. Small testes and infertility are typical.'}
];
const STEPS=['Add the blood to culture medium with phytohemagglutinin','Culture in the incubator at 37 °C','Add colchicine 2 hours before the end of culture','Centrifuge and pour off the medium','Add hypotonic potassium chloride','Keep 15 minutes in the incubator at 37 °C','Centrifuge again','Fix with Carnoy’s fixative (methanol and acetic acid, 3:1)','Drop the suspension onto a cold slide with a pipette','Treat with trypsin','Stain with Giemsa','Find a metaphase and count the chromosomes','Build the karyogram and write the formula'];
const TRAY=[
 {id:'phyto',lab:'Phyto­hemagglutinin',svg:L.bottle('green','white',['PHYTOHEM-','AGGLUTININ'],'#0f3d2a')},
 {id:'colchicine',lab:'Colchicine',svg:L.bottle('amber','red',['COLCHI-','CINE'])},
 {id:'kcl',lab:'Potassium chloride 0.075 mol/l',svg:L.bottle('white','blue',['KCl','0,075'],'#2e7de0')},
 {id:'carnoy',lab:'Carnoy’s fixative',svg:L.bottle('white','black',['METHANOL','+ ACETIC 3:1'])},
 {id:'pipette',lab:'Pipette',svg:L.pipette},
 {id:'trypsin',lab:'Trypsin',svg:L.bottle('white','yellow',['TRYPSIN'],'#8a6a00')},
 {id:'giemsa',lab:'Giemsa stain',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')},
 {id:'balance',lab:'Balance tube',svg:L.balance},
 {id:'orcein',lab:'Aceto-orcein',svg:L.bottle('amber','red',['ACETO-','ORCEIN'],'#4a1f55')}
];
let s,pat,plate=[],spreads=[],nuclei=[],mag=10,size=500,view={x:0,y:0},kg;
const next=()=>'Next step: '+LAB.lc(STEPS[Math.min(s.k,12)])+'.';
function liquid(){
  const k=s.k;
  if(k===0)return {liq:'rgba(120,10,20,.85)',lvl:150,lab:['BLOOD','heparin']};
  if(k<=3)return {liq:'rgba(214,120,110,.75)',lvl:110,pel:k>=3,pelc:'#8a1d1d'};
  if(k===4)return {liq:'rgba(214,120,110,.35)',lvl:230,pel:1,pelc:'#d9b9b9'};
  if(k<=6)return {liq:'rgba(220,225,240,.5)',lvl:140,pel:k===7,pelc:'#efe'};
  return {liq:'rgba(235,238,245,.6)',lvl:150,pel:1,pelc:'#f6f6f6'};
}
const M={
 canDrag:id=>!(id==='sample'&&(s.inT||s.inC))&&!(id==='balance'&&s.balIn),
 render(){
  L.steps(STEPS,s.k);
  const st=$('#stage');st.classList.toggle('empty',!!(s.inT||s.inC));
  st.innerHTML=s.inT?'SAMPLE IN INCUBATOR':s.inC?'SAMPLE IN CENTRIFUGE':s.k<9?L.wrap(L.tube(liquid()),s.k===0?'Heparinized venous blood':s.k<=3?'Blood + culture medium':'Cell suspension'):L.wrap(L.slide({dots:s.k>=11?'#4b3f8f':'#bba9c4',fill:s.k>=11?'#6b5fb0':0,op:.35}),s.k>=11?'Stained slide':s.k===10?'Trypsin-treated':'Metaphase slide');
  st.setAttribute('aria-label',s.k>=9?'Microscope slide':'Tube');
  $('#tIn').setAttribute('opacity',s.inT?1:0);
  $('#slotA').setAttribute('fill',s.inC?'#e2452f':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#startC').disabled=L.busy||!s.inC;
  L.info('thermo',s.h?`Culture: ${s.h} / 72 h`:'');
  L.hilite();
  if(!L.busy)L.status(s.k>=12?'karyogram':s.k===11?'slide ready':'waiting for you');
 },
 act(a,b){
  if(L.busy)return L.msg('Please wait, the process is running…');
  if(a===b)return;const k=s.k;
  if(a==='orcein')return L.err('Aceto-orcein is for sex chromatin. In karyotyping, chromosomes are banded with trypsin and Giemsa stain.');
  if(a==='colchicine'){
    if(k<2)return L.err('Colchicine is not added at the start of culture: it stops division in metaphase, and the lymphocytes have not started dividing yet. It is added 1–2 hours before the end of culture.');
    if(k>2)return L.msg('Colchicine has already been added. '+next());
    if(b!=='thermo'&&b!=='sample')return L.err('Colchicine goes into the flask in the incubator.');
    L.msg('Colchicine added. The spindle breaks down and the cells stop in metaphase…');
    return grow(72,()=>{s.inT=0;s.k=3;L.msg('Culture finished (72 hours). Take the flask out of the incubator and put it in the centrifuge.','ok')});
  }
  if(a==='balance'&&b==='centrifuge'){if(s.balIn)return;s.balIn=1;return L.msg(s.inC?'The centrifuge is balanced. Press Start.':'The balance tube is in the opposite slot. It stays in the centrifuge.','ok')}
  switch(a+'>'+b){
  case 'phyto>sample': if(k>0)return L.msg('Phytohemagglutinin has already been added. '+next());
    s.k=1;return L.msg('The blood is in culture medium with phytohemagglutinin, which makes lymphocytes divide. Now put the flask in the incubator.','ok');
  case 'sample>thermo':
    if(k===0)return L.err('Without phytohemagglutinin lymphocytes do not divide, so culturing them is pointless. Add phytohemagglutinin first.');
    if(k===1){s.inT=1;L.msg('The flask is in the incubator at 37 °C. The lymphocytes have started dividing…');return grow(70,()=>{s.k=2;L.msg('70 hours of culture have passed, 2 hours to go: take the colchicine to the incubator.','ok')})}
    if(k===5){s.inT=1;L.msg('The cells are sitting in hypotonic solution at 37 °C…');return L.later(1800,'swelling',()=>{s.inT=0;s.k=6;L.msg('15 minutes have passed. The cells have swollen and the chromosomes have spread apart. Now centrifuge again.','ok')})}
    return L.err('The incubator is not needed now. '+next());
  case 'sample>centrifuge':
    if(k===3||k===6){s.inC=1;return L.msg(s.balIn?'The tube is in its slot and the centrifuge is balanced. Press Start.':'The tube is in its slot. Put the balance tube in the opposite slot.','ok')}
    if(k>=9)return L.err('A microscope slide cannot be centrifuged. '+next());
    return L.err('There is nothing to centrifuge now. '+next());
  case 'kcl>sample':
    if(k<4)return L.err('You need to centrifuge and pour off the medium first. Hypotonic solution is added to the cell pellet.');
    if(k>4)return L.msg('Hypotonic solution has already been added. '+next());
    s.k=5;return L.msg('Hypotonic potassium chloride added. Water enters the cells and makes them swell. Now keep them 15 minutes in the incubator.','ok');
  case 'carnoy>sample':
    if(k<7)return L.err(k<4?'First the lymphocytes must be cultured and stopped in metaphase. '+next():'If the hypotonic step is not finished, the cells will not swell enough and the chromosomes will stick together. '+next());
    if(k>7)return L.msg('The cells are already fixed. '+next());
    L.msg('Carnoy’s fixative added…');return L.later(2200,'fixing',()=>{s.k=8;L.msg('The fixative was changed three times and the cells are fixed. Now drop the suspension onto a cold slide with the pipette.','ok')});
  case 'pipette>sample':
    if(k<8)return L.err('An unfixed suspension is not dropped onto a slide. '+next());
    if(k>8)return L.msg('The slide has already been made. '+next());
    s.k=9;return L.msg('The suspension was dropped from a height onto a cold wet slide: the cells burst and the chromosomes spread across the glass. Now treat with trypsin.','ok');
  case 'trypsin>sample':
    if(k<9)return L.err('Trypsin is applied to the finished slide, that is, to the chromosomes on the glass. '+next());
    if(k>9)return L.msg('Already treated with trypsin. '+next());
    L.msg('Trypsin is partly digesting chromosomal proteins…');return L.later(1600,'treating',()=>{s.k=10;L.msg('Trypsin treatment finished. Now stain with Giemsa.','ok')});
  case 'giemsa>sample':
    if(k<9)return L.err('Giemsa stain is applied to the slide. '+next());
    if(k===9)return L.err('Without trypsin the chromosomes stain evenly and no bands show. Treat with trypsin first.');
    if(k>10)return L.msg('The slide is already stained. '+next());
    L.msg('Giemsa stain applied…');return L.later(1800,'staining',()=>{s.k=11;L.msg('Light and dark bands have appeared on the chromosomes. Take the slide to the microscope.','ok')});
  case 'sample>scope':
    if(k<11)return L.err(k<9?'A tube is not examined under the microscope. '+next():'The slide is not stained yet. '+next());
    return openScope();
  case 'balance>sample': return L.err('The balance tube goes in the opposite slot of the centrifuge.');
  default: return L.err('This step is not part of the protocol. '+next());
  }
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={k:0,h:0};kg=null;
  L.patient({...pat,task:'Determine the karyotype.'});
  L.closeModal();L.msg('To begin, drag the phytohemagglutinin to the blood tube in the middle.');M.render();
 },
 mount(root){
  L.shell(root,{title:'KARYOTYPING · CYTOGENETIC METHOD',reset:M.reset});
  L.tray(TRAY);
  L.apps([{id:'thermo',lab:'Incubator 37 °C',svg:L.thermoSvg},{id:'centrifuge',lab:'Centrifuge',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Start</button>'},{id:'scope',lab:'Microscope',svg:L.scopeSvg}]);
  $('#startC').onclick=()=>{if(L.busy)return;if(!s.inC)return L.err('There is no tube in the centrifuge.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('The centrifuge is not balanced! Put the balance tube in the opposite slot.')}
    L.spin(2600,'1000 rpm, 10 minutes (time sped up)…',()=>{s.inC=0;s.k++;L.msg(s.k===4?'The cells have settled and the medium above them was poured off. Add hypotonic potassium chloride to the pellet.':'The pellet was collected again and the hypotonic solution poured off. Now add Carnoy’s fixative.','ok')});
  };
  L.mod=M;M.reset();
 }
};
function grow(to,done){
  L.busy=true;L.status('culturing');M.render();const g=L.gen;
  const t=setInterval(()=>{if(g!==L.gen)return clearInterval(t);s.h=Math.min(to,s.h+2);L.info('thermo',`Culture: ${s.h} / 72 h`);
    if(s.h>=to){clearInterval(t);L.busy=false;done();M.render()}},45);
}

/* ---------- microscope ---------- */
function makePlate(){
  const list=[];for(let i=1;i<=22;i++){list.push(String(i),String(i))}
  pat.sex.forEach(x=>list.push(x));if(pat.ex)list.push(pat.ex);
  plate=[];
  for(const n of list){const len=MODEL[n].L*.3;let x,y,ok,tries=0;
    do{const a=r(0,Math.PI*2),q=Math.sqrt(Math.random())*215;x=Math.cos(a)*q;y=Math.sin(a)*q;ok=plate.every(c=>Math.hypot(c.x-x,c.y-y)>(c.len+len)/2*.5+11);tries++}while(!ok&&tries<400);
    plate.push({n,x,y,len,rot:r(0,Math.PI),m:0});
  }
  spreads=[{x:r(-700,-300),y:r(-500,500),good:0},{x:r(250,700),y:r(-600,-150),good:1},{x:r(-200,600),y:r(250,700),good:0}];
  nuclei=[];for(let i=0;i<170;i++){const x=r(-1250,1250),y=r(-1250,1250);if(spreads.every(p=>Math.hypot(p.x-x,p.y-y)>260))nuclei.push({x,y,rad:r(24,34)})}
  view={x:0,y:0};
}
function draw(){
  const cv=$('#cv');if(!cv)return;const ctx=cv.getContext('2d'),d=devicePixelRatio||1;size=cv.clientWidth;if(size<20)return;cv.width=size*d;cv.height=size*d;
  ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,size,size);
  ctx.save();ctx.beginPath();ctx.arc(size/2,size/2,size/2-1,0,Math.PI*2);ctx.clip();ctx.fillStyle='#eef0f4';ctx.fillRect(0,0,size,size);
  const k=size/560*(mag===10?.22:1);ctx.translate(size/2,size/2);ctx.scale(k,k);ctx.translate(-view.x,-view.y);
  for(const n of nuclei){ctx.beginPath();ctx.arc(n.x,n.y,n.rad,0,Math.PI*2);ctx.fillStyle='rgba(90,70,150,.55)';ctx.fill()}
  for(const sp of spreads){const sc=sp.good?1:.42;ctx.save();ctx.translate(sp.x,sp.y);
    for(const c of plate){ctx.save();ctx.translate(c.x*sc,c.y*sc);ctx.rotate(c.rot+(sp.good?0:1));chromCtx(ctx,c.n,.3,8,mag===10?.9:1);ctx.restore()}
    ctx.restore()}
  if(s.sp)for(const c of plate)if(c.m){ctx.beginPath();ctx.arc(s.sp.x+c.x,s.sp.y+c.y,4,0,Math.PI*2);ctx.fillStyle='#0f9d58';ctx.fill()}
  ctx.restore();
  const g=ctx.createRadialGradient(size/2,size/2,size*.3,size/2,size/2,size/2);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.4)');ctx.fillStyle=g;ctx.fillRect(0,0,size,size);
}
const counted=()=>plate.filter(c=>c.m).length;
function setMag(m){mag=m;$$('#mag [data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));
  if(m===10)view={x:0,y:0};else if(s.sp)view={x:s.sp.x,y:s.sp.y};
  $('#hint').textContent=m===10?(s.sp?'Spread selected. Add immersion oil and switch to the ×100 objective.':'At low power, find a metaphase spread with well-separated chromosomes. Tap the spread you find.'):'Mark each chromosome with one tap. A green dot appears on a marked chromosome.';
  $('#cnt').innerHTML=m===100?`Chromosomes marked: <b>${counted()}</b>`:'';
  $('#doneCount').hidden=m!==100;draw()}
function openScope(){
  if(s.scope){$('#modal').hidden=false;L.status('at the microscope');requestAnimationFrame(draw);return}
  s.scope=1;makePlate();L.status('at the microscope');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Microscope field of view"></canvas></div><div>
   <h2>Microscope</h2>
   <div class="row mag" id="mag"><button class="btn" data-m="10" aria-pressed="true">×10</button><button class="btn" data-m="100" aria-pressed="false" disabled>×100</button><button class="btn" id="oil" disabled>Add immersion oil</button></div>
   <p class="stat" id="hint"></p><p class="stat" id="cnt"></p>
   <div class="row"><button class="btn pri" id="doneCount" hidden>Finish counting</button><button class="btn" id="close">Back to the bench</button></div>
   <div class="fb" id="cres" hidden></div>
  </div></div>`);
  new ResizeObserver(draw).observe($('#cv'));
  $('#mag').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)setMag(+b.dataset.m)};
  $('#oil').onclick=()=>{$('#oil').disabled=true;$('#oil').textContent='Oil added';$('[data-m="100"]').disabled=false;setMag(100)};
  $('#close').onclick=L.closeModal;
  $('#cv').onclick=e=>{
    const b=$('#cv').getBoundingClientRect(),k=size/560*(mag===10?.22:1),x=(e.clientX-b.left-size/2)/k+view.x,y=(e.clientY-b.top-size/2)/k+view.y;
    if(mag===10){const sp=spreads.find(p=>Math.hypot(p.x-x,p.y-y)<(p.good?260:140));
      if(!sp)return $('#hint').textContent='Only interphase nuclei here: no chromosomes are visible. Find a metaphase spread.';
      if(!sp.good)return $('#hint').textContent='The chromosomes overlap on this spread, so it cannot be counted. Find a spread where they are well separated.';
      s.sp=sp;$('#oil').disabled=false;return setMag(10)}
    if(s.counted)return;
    for(const c of plate){const dx=x-(s.sp.x+c.x),dy=y-(s.sp.y+c.y),co=Math.cos(-c.rot),si=Math.sin(-c.rot),u=dx*co-dy*si,v=dx*si+dy*co;
      if(Math.abs(u)<9&&Math.abs(v)<c.len/2+5){c.m^=1;$('#cnt').innerHTML=`Chromosomes marked: <b>${counted()}</b>`;return draw()}}
  };
  $('#doneCount').onclick=()=>{s.counted=1;const n=counted(),t=plate.length,f=$('#cres');f.hidden=false;
    f.innerHTML=(n===t?`<b>Correct.</b> The spread has ${t} chromosomes.`:`You counted ${n} chromosomes, but the spread has ${t} chromosomes.`)+` A normal somatic cell has 46 chromosomes.<div class="row" style="margin-top:10px"><button class="btn pri" id="toKg">Build the karyogram</button></div>`;
    $('#doneCount').hidden=true;$('#toKg').onclick=()=>karyogram(false)};
  setMag(10);L.msg('The slide is on the microscope stage.','ok');
}

/* ---------- karyogram ---------- */
function karyogram(full){
  s.k=12;M.render();L.status('karyogram');
  const all=plate.map((c,i)=>({id:i,n:c.n}));
  const poolSet=new Set(['13','18','21','X','Y']);
  const extra=L.pick(['1','4','7','9','11','16','19']);
  kg={placed:[],pool:[],errs:0};
  all.forEach(c=>{if(full||poolSet.has(c.n)||(c.n===extra))kg.pool.push(c);else kg.placed.push(c)});
  kg.pool.sort(()=>Math.random()-.5);
  L.modal(`<h2>Karyogram</h2><p class="note" style="max-width:70ch">Drag the chromosomes below to their pair, or tap a chromosome and then a slot. Look at the length, the centromere position and the bands. Acrocentric chromosomes (13–15, 21, 22) have satellites on the short arm.</p>
   <label class="chk"><input type="checkbox" id="full" ${full?'checked':''}> Full mode: I will place every chromosome myself</label>
   <div class="kg" id="kg">${GROUPS.map(([g,ns],gi)=>`<div class="kgrp" role="group" aria-label="${g?`Group ${g}`:'Sex'}" style="--n:${ns.length}"><div class="gh">${g||'Sex'}</div><div class="gs">${ns.map(n=>`<div class="slot${gi>2?' small':''}" data-slot="${n}" tabindex="0" role="button" aria-label="${n} slot"><div class="ch"></div><div class="n">${n}${g?'':`<small>${n==='X'?'C':'G'} group</small>`}</div></div>`).join('')}</div></div>`).join('')}</div>
   <details class="ginfo"><summary>Groups in the Denver classification</summary><ul>${GINFO.map(([g,r,d])=>`<li><b>${g}</b> <span>${r}</span> ${d}</li>`).join('')}</ul><p>By size the X chromosome belongs to group C and the Y chromosome to group G, but a karyogram shows the sex pair separately.</p></details>
   <div class="pool" id="pool" aria-label="Unplaced chromosomes"></div>
   <p class="stat" id="kmsg"></p>
   <div id="form" hidden><h3>Karyotype formula</h3><div class="formula">
     <select class="btn" id="fc"><option>45</option><option selected>46</option><option>47</option></select>,
     <select class="btn" id="fs"><option>X</option><option selected>XX</option><option>XY</option><option>XXY</option><option>XXX</option></select>
     <select class="btn" id="fe"><option value="">no extra chromosome</option><option>+13</option><option>+18</option><option>+21</option></select>
     <button class="btn pri" id="fchk">Check</button></div><div class="fb" id="ffb" hidden></div></div>
   <div class="row" style="margin-top:14px"><button class="btn" id="close2">Back to the bench</button></div>`);
  $('#full').onchange=e=>karyogram(e.target.checked);
  $('#close2').onclick=L.closeModal;
  kgRender();
  let sel=null,dg=null;
  const pool=$('#pool'),box=$('#modal');
  const place=(id,slot)=>{const c=kg.pool.find(x=>x.id===id);if(!c)return;
    if(c.n!==slot){kg.errs++;$('#kmsg').innerHTML=`<span style="color:var(--err)">This chromosome does not belong in slot ${slot}. Compare its length, centromere position and bands with the neighbouring pairs.</span>`;return}
    kg.pool=kg.pool.filter(x=>x!==c);kg.placed.push(c);$('#kmsg').textContent='';kgRender();
  };
  box.onpointerdown=e=>{const ch=e.target.closest('#pool .chrom');if(!ch)return;dg={ch,id:+ch.dataset.id,x:e.clientX,y:e.clientY,moved:0};try{ch.setPointerCapture(e.pointerId)}catch(_){}};
  box.onpointermove=e=>{if(!dg)return;if(!dg.moved&&Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<6)return;
    if(!dg.moved){dg.moved=1;dg.g=document.createElement('div');dg.g.className='ghost';dg.g.innerHTML=dg.ch.outerHTML;document.body.appendChild(dg.g);dg.ch.style.opacity=.3}
    dg.g.style.transform=`translate(${e.clientX-8}px,${e.clientY-20}px)`;
    const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot');$$('.slot.over').forEach(x=>x!==t&&x.classList.remove('over'));if(t)t.classList.add('over')};
  box.onpointerup=e=>{if(!dg)return;const d=dg;dg=null;
    if(d.moved){d.g.remove();d.ch.style.opacity='';const t=$('.slot.over');$$('.slot.over').forEach(x=>x.classList.remove('over'));if(t)place(d.id,t.dataset.slot);return}
    sel=d.id;$$('#pool .chrom').forEach(x=>x.classList.toggle('sel',+x.dataset.id===sel));$('#kmsg').textContent='Chromosome selected. Now tap its slot.'};
  $('#kg').onclick=e=>{const t=e.target.closest('.slot');if(t&&sel!=null){const id=sel;sel=null;place(id,t.dataset.slot)}};
  $('#kg').onkeydown=e=>{const t=e.target.closest('.slot');if(t&&sel!=null&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const id=sel;sel=null;place(id,t.dataset.slot)}};
  $('#fchk').onclick=()=>{const f=$('#fc').value+','+$('#fs').value+($('#fe').value?','+$('#fe').value:''),ok=f===pat.f,fb=$('#ffb');fb.hidden=false;
    fb.innerHTML=(ok?`<b>Correct: ${pat.f}.</b> `:`<b>Incorrect.</b> Your answer: ${f}. Correct answer: ${pat.f}. `)+pat.syn+`<br><span class="note">Mistakes during preparation: ${L.errs}. Mistakes in the karyogram: ${kg.errs}.</span>`;
    L.msg(ok?'Done. The karyotype is correct.':'Done. Read the explanation.',ok?'ok':'err')};
}
function kgRender(){
  $$('#kg .slot').forEach(sl=>{const n=sl.dataset.slot;sl.querySelector('.ch').innerHTML=kg.placed.filter(c=>c.n===n).map(c=>chromSVG(c.n,.42)).join('')});
  $('#pool').innerHTML=kg.pool.map(c=>chromSVG(c.n,.42).replace('<svg class="chrom"',`<svg class="chrom" data-id="${c.id}" tabindex="0" role="button" aria-label="Unplaced chromosome"`)).join('')||'<span class="note">All chromosomes are placed.</span>';
  $('#form').hidden=kg.pool.length>0;
  $$('#pool .chrom').forEach(x=>x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));x.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}))}});
}
L.MODS.karyotype=M;L._k={get plate(){return plate},get spreads(){return spreads},get pat(){return pat}};
}
