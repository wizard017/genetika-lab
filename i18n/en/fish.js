{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
const COL={r:'#ff4b4b',g:'#45ff7a',y:'#ffe14a'},CN={r:'red',g:'green',y:'yellow'};
const pl=p=>['r','g','y'].filter(c=>p[c]!=null&&(c!=='y'||p.y)).map(c=>`${p[c]} ${CN[c]}`).join(' · ');
const key=p=>`${p.r}-${p.g}-${p.y||0}`;
const CASES=[
 {who:'Pregnant woman, 39, 16 weeks',info:'Ultrasound shows increased nuchal thickness. Amniocentesis was done and a rapid result is needed. No need to culture amniocytes: interphase nuclei are examined.',
  probes:'Red probe: chromosome 21 · Green probe: chromosome 13',lab:['PROBE','21 / 13'],truth:{r:3,g:2},opts:[{r:2,g:2},{r:3,g:2},{r:2,g:3},{r:2,g:1}],
  concl:['Trisomy 21 (Down syndrome)','Trisomy 13 (Patau syndrome)','Normal result: two copies of both chromosomes'],ok:0,
  ex:'Most nuclei show 3 red and 2 green signals: three copies of chromosome 21. This fits Down syndrome. A rapid result is usually confirmed by full karyotyping.'},
 {who:'Pregnant woman, 31, 17 weeks',info:'The screening blood test showed a high risk. Amniocentesis was done and a rapid result is needed. Interphase nuclei are examined.',
  probes:'Red probe: chromosome 21 · Green probe: chromosome 13',lab:['PROBE','21 / 13'],truth:{r:2,g:2},opts:[{r:2,g:2},{r:3,g:2},{r:2,g:3},{r:2,g:1}],
  concl:['Trisomy 21 (Down syndrome)','Trisomy 13 (Patau syndrome)','Normal result: two copies of both chromosomes'],ok:2,
  ex:'Most nuclei show 2 red and 2 green signals. The odd nucleus with one signal fewer comes from overlapping signals; no conclusion is drawn from those.'},
 {who:'Man, 24',info:'Complains of infertility, tall, small testes. Nuclei of peripheral blood lymphocytes are examined.',
  probes:'Green probe: X chromosome · Red probe: Y chromosome',lab:['PROBE','X / Y'],truth:{r:1,g:2},opts:[{r:1,g:1},{r:1,g:2},{r:0,g:1},{r:0,g:2}],
  concl:['47,XXY: Klinefelter syndrome','46,XY: normal male karyotype','45,X: Turner syndrome'],ok:0,
  ex:'The nuclei show 2 green (X) and 1 red (Y) signal, so the sex chromosomes are XXY. This fits Klinefelter syndrome.'},
 {who:'Boy, 1 month',info:'Congenital heart defect (tetralogy of Fallot), seizures from low calcium, no thymus shadow on X-ray.',
  probes:'Red probe: 22q11.2 region · Green probe: 22q13 control region',lab:['PROBE','22q11.2'],truth:{r:1,g:2},opts:[{r:2,g:2},{r:1,g:2},{r:0,g:2},{r:2,g:1}],
  concl:['22q11.2 microdeletion (DiGeorge syndrome)','No microdeletion, normal result','Monosomy 22'],ok:0,
  ex:'The control probe gives 2 signals, so both chromosomes 22 are present. But the 22q11.2 signal appears only once: one chromosome has lost this region. Routine karyotyping cannot see such a microdeletion, which is the main advantage of fluorescence in situ hybridization.'},
 {who:'Man, 45',info:'Weakness, sweating, enlarged spleen. Very high white cell count with granulocytes at every stage of maturation. Bone marrow cells are examined.',
  probes:'Green probe: BCR gene (chromosome 22) · Red probe: ABL1 gene (chromosome 9)',lab:['PROBE','BCR/ABL1'],truth:{r:1,g:1,y:2},opts:[{r:2,g:2,y:0},{r:1,g:1,y:2},{r:1,g:2,y:1},{r:2,g:1,y:1}],
  concl:['BCR-ABL1 fusion gene detected: Philadelphia chromosome, chronic myeloid leukaemia','No fusion gene, normal result','ABL1 deletion only'],ok:0,
  ex:'A normal nucleus has 2 red and 2 green signals lying apart. Here there are 1 red, 1 green and 2 yellow (fused) signals: a translocation between chromosomes 9 and 22 has formed the BCR-ABL1 fusion gene. This is typical of chronic myeloid leukaemia.'}
];
const STEPS=['Treat the slide with pepsin','Dehydrate through an ethanol series (70%, 85%, 100%)','Apply the probe','Cover with a coverslip','Denature (75 °C) and hybridize (37 °C) in the hybridizer','Wash off unbound probe (72 °C)','Stain the nuclei with blue fluorescent dye','Count the signals under the fluorescence microscope','Make the conclusion'];
let s,cs,field=[],chan={b:1,r:1,g:1},size=500,selN=null;
const next=()=>'Next step: '+LAB.lc(STEPS[Math.min(s.k,8)])+'.';
function slideSvg(){
  let v=L.slide({dots:s.k>=7?'#5b7cff':'#c9b8d2',fill:s.k>=7?'#2a3cff':s.k>=3?'#b77ce0':0,op:s.k>=7?.35:.25});
  if(s.k===4||s.k===5)v=v.replace('</svg>','<rect x="120" y="26" width="164" height="68" rx="2" fill="rgba(230,245,255,.18)" stroke="#e8f4ff" stroke-width="1.5"/></svg>');
  return v;
}
const M={
 canDrag:id=>!(id==='sample'&&s.inH),
 render(){
  L.steps(STEPS,s.k);
  const st=$('#stage');st.classList.toggle('empty',!!s.inH);
  st.innerHTML=s.inH?'SLIDE IN HYBRIDIZER':L.wrap(slideSvg(),['Slide with fixed cells','Pepsin-treated','Dehydrated','Probe applied','Coverslipped','Hybridization finished','Washed','Nuclei stained','Nuclei stained'][s.k]);
  st.setAttribute('aria-label','Microscope slide');
  $('#card-hyb').classList.toggle('glow',!!s.inH);
  L.hilite();
  if(!L.busy)L.status(s.k>=8?'conclusion':s.k===7?'slide ready':'waiting for you');
 },
 act(a,b){
  if(L.busy)return L.msg('Please wait, the process is running…');
  if(a===b)return;const k=s.k;
  if(a==='giemsa')return L.err('Giemsa stain is for light microscopy. In fluorescence in situ hybridization the nuclei are stained with a blue fluorescent dye (DAPI).');
  if(a==='colchicine')return L.err('Colchicine is needed for metaphase preparations. Here we look at interphase nuclei, so there is no need to culture cells or stop division.');
  const once=(need,txt)=>k<need?L.err(txt+' '+next()):k>need?L.msg('This step is already done. '+next()):null;
  switch(a+'>'+b){
  case 'pepsin>sample': if(k!==0)return L.msg('The slide is already pepsin-treated. '+next());
    L.msg('Pepsin solution applied…');return L.later(1500,'treating',()=>{s.k=1;L.msg('Pepsin has digested leftover cytoplasm and proteins, so the probe will now get into the nucleus easily. Dehydrate the slide through the ethanol series.','ok')});
  case 'ethanol>sample': {const e=once(1,'Pepsin treatment comes first: otherwise the cytoplasm keeps the probe out.');if(e!==null)return e;
    L.msg('The slide goes through 70%, 85% and 100% ethanol in turn…');return L.later(1800,'dehydrating',()=>{s.k=2;L.msg('The slide is dehydrated and dried. Now apply the fluorescent probe.','ok')})}
  case 'probe>sample': {const e=once(2,'The probe does not go on an unprepared slide.');if(e!==null)return e;
    s.k=3;return L.msg('Probe applied. It carries a fluorochrome that fades in light, so from now on work in dim light. Now cover with a coverslip.','ok')}
  case 'cover>sample': {const e=once(3,'The coverslip goes on after the probe.');if(e!==null)return e;
    s.k=4;return L.msg('The slide is coverslipped and the edges sealed. Now put it in the hybridizer.','ok')}
  case 'sample>hyb':
    if(k<3)return L.err('There is no probe on the slide yet. '+next());
    if(k===3)return L.err('Without a coverslip the probe will dry out. Cover it first.');
    if(k>4)return L.msg('Hybridization is already finished. '+next());
    s.inH=1;$('#aDisp').textContent='75 °C';$('#aLed').setAttribute('fill','#ff9a5c');
    L.msg('Denaturation: at 75 °C the double strands of both slide and probe separate…');
    L.mol.fish('den',4400);return L.later(4400,'denaturing',()=>{$('#aDisp').textContent='37 °C';$('#aLed').setAttribute('fill','#5fd49c');L.msg('Hybridization: at 37 °C the probe binds to its complementary region (overnight, time sped up)…');
      L.mol.fish('hyb',6000);L.later(6000,'hybridizing',()=>{s.inH=0;s.k=5;$('#aDisp').textContent='READY';$('#aLed').setAttribute('fill','#59616c');L.msg('Hybridization finished. Remove the coverslip and wash off the unbound probe.','ok')})});
  case 'wash>sample': {const e=once(5,k<4?'There is nothing to wash: the probe has not hybridized yet.':'Hybridization has to come first.');if(e!==null)return e;
    L.msg('The slide is being washed in buffer at 72 °C…');L.mol.fish('wash',5200,1350);return L.later(5200,'washing',()=>{s.k=6;L.msg('Unbound probe washed off, so the background will be clean. Now stain the nuclei with the blue fluorescent dye.','ok')})}
  case 'dapi>sample': {const e=once(6,'If unbound probe is not washed off, the background glows and the signals cannot be told apart.');if(e!==null)return e;
    s.k=7;return L.msg('The nuclei are stained blue with DAPI. Take the slide to the fluorescence microscope.','ok')}
  case 'sample>scope':
    if(k<7)return L.err(k<6?'The slide is not ready yet. '+next():'Without stained nuclei you cannot tell which nucleus a signal belongs to. '+next());
    return openScope();
  default: return L.err('This step is not part of the protocol. '+next());
  }
 },
 reset(){
  L.resetCore();cs=L.pick(CASES);s={k:0,rec:[]};
  L.patient({...cs,task:cs.probes});
  L.closeModal();L.msg('To begin, drag the pepsin to the slide in the middle.');M.render();
 },
 mount(root){
  L.shell(root,{title:'FLUORESCENCE IN SITU HYBRIDIZATION',reset:M.reset});
  L.tray([
   {id:'pepsin',lab:'Pepsin',svg:L.bottle('white','white',['PEPSIN'])},
   {id:'ethanol',lab:'Ethanol series',svg:`<svg viewBox="0 0 80 120">${[0,1,2].map(i=>`<g transform="translate(${4+i*25} ${18+i*6})"><rect x="2" y="0" width="18" height="10" rx="2" fill="#2e7de0"/><rect x="0" y="9" width="22" height="80" rx="4" fill="url(#gWhite)"/><text x="11" y="56" text-anchor="middle" font-size="8" font-weight="800" fill="#2e7de0">${[70,85,100][i]}</text></g>`).join('')}</svg>`},
   {id:'probe',lab:'Fluorescent probe',svg:L.eppi('#ff6b6b')},
   {id:'cover',lab:'Coverslip',svg:`<svg viewBox="0 0 80 120"><g transform="rotate(-20 40 60)"><rect x="14" y="30" width="52" height="52" rx="2" fill="rgba(220,240,250,.25)" stroke="#e8f4ff" stroke-width="1.5"/><rect x="18" y="34" width="8" height="44" fill="#fff" opacity=".3"/></g></svg>`},
   {id:'wash',lab:'Wash buffer, 72 °C',svg:L.bottle('white','blue',['WASH','72 °C'],'#2e7de0')},
   {id:'dapi',lab:'Nuclear stain (DAPI)',svg:L.bottle('amber','black',['NUCLEAR','STAIN'],'#1f3fb0')},
   {id:'giemsa',lab:'Giemsa stain',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')},
   {id:'colchicine',lab:'Colchicine',svg:L.bottle('amber','red',['COLCHI-','CINE'])}
  ]);
  L.apps([{id:'hyb',lab:'Hybridizer',svg:L.ampSvg},{id:'scope',lab:'Fluorescence microscope',svg:L.scopeSvg.replace('#f3f1d6','#7d8bff')}]);
  L.mod=M;M.reset();
 }
};

/* ---------- fluorescence microscope ---------- */
function makeField(){
  field=[];let tries=0;
  while(field.length<8&&tries<600){tries++;
    const rx=r(44,54),ry=rx*r(.76,.9),a=r(0,Math.PI*2),q=Math.sqrt(Math.random())*(275-rx),x=Math.cos(a)*q,y=Math.sin(a)*q;
    if(field.some(n=>Math.hypot(n.x-x,n.y-y)<n.rx+rx+10))continue;
    const pat=Math.random()<.13?L.pick(cs.opts.filter(o=>key(o)!==key(cs.truth))):cs.truth,sig=[];
    ['r','g','y'].forEach(c=>{for(let i=0;i<(pat[c]||0);i++){let sx,sy,t=0;do{const b=r(0,Math.PI*2),d=Math.sqrt(Math.random())*.7;sx=Math.cos(b)*d*rx;sy=Math.sin(b)*d*ry;t++}while(sig.some(z=>Math.hypot(z.x-sx,z.y-sy)<15)&&t<80);sig.push({c,x:sx,y:sy})}});
    field.push({x,y,rx,ry,rot:r(0,Math.PI),pat,sig,rec:null});
  }
  for(let i=0;i<3;i++){const a=r(0,Math.PI*2);field.push({x:Math.cos(a)*300,y:Math.sin(a)*300,rx:50,ry:40,rot:r(0,3),pat:cs.truth,sig:[],rec:null,edge:1})}
  selN=null;
}
function draw(){
  const cv=$('#cv');if(!cv)return;const ctx=cv.getContext('2d'),d=devicePixelRatio||1;size=cv.clientWidth;if(size<20)return;cv.width=size*d;cv.height=size*d;
  ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,size,size);
  ctx.save();ctx.beginPath();ctx.arc(size/2,size/2,size/2-1,0,Math.PI*2);ctx.clip();ctx.fillStyle='#02030a';ctx.fillRect(0,0,size,size);
  const k=size/560;ctx.translate(size/2,size/2);ctx.scale(k,k);
  for(const n of field){ctx.save();ctx.translate(n.x,n.y);
    if(chan.b){const g=ctx.createRadialGradient(0,0,4,0,0,n.rx);g.addColorStop(0,'rgba(80,110,255,.75)');g.addColorStop(1,'rgba(40,60,200,.35)');ctx.save();ctx.rotate(n.rot);ctx.beginPath();ctx.ellipse(0,0,n.rx,n.ry,0,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.restore()}
    for(const z of n.sig){const on=z.c==='y'?(chan.r&&chan.g):chan[z.c];if(!on)continue;const col=z.c==='y'?COL.y:COL[z.c];ctx.shadowColor=col;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(z.x,z.y,4.2,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}
    ctx.shadowBlur=0;
    if(n===selN){ctx.save();ctx.rotate(n.rot);ctx.setLineDash([6,5]);ctx.beginPath();ctx.ellipse(0,0,n.rx+8,n.ry+8,0,0,Math.PI*2);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.restore()}
    if(n.rec){ctx.fillStyle='rgba(255,255,255,.9)';ctx.font='700 13px Inter';ctx.textAlign='center';ctx.fillText('✓',n.rx*.8,-n.ry*.8)}
    ctx.restore()}
  ctx.restore();
}
const scored=()=>s.rec.length;
function upd(){
  $('#fcnt').innerHTML=`Nuclei scored: <b>${scored()}</b> / 20`;
  $$('#pats .btn').forEach(b=>b.disabled=!selN||s.k>=8);
}
function openScope(){
  if(s.scope){$('#modal').hidden=false;L.status('at the microscope');requestAnimationFrame(draw);return}
  s.scope=1;makeField();L.status('at the microscope');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Fluorescence microscope field"></canvas></div><div>
   <h2>Fluorescence microscope</h2>
   <p class="note">${cs.probes}</p>
   <div class="row mag" id="filt"><button class="btn" data-f="all" aria-pressed="true">Merged</button><button class="btn" data-f="b" aria-pressed="false">Blue filter</button><button class="btn" data-f="r" aria-pressed="false">Red filter</button><button class="btn" data-f="g" aria-pressed="false">Green filter</button></div>
   <p class="stat">Tap a fully visible nucleus that does not touch any other, then choose the option that matches its signals.${cs.truth.y?' Overlapping red and green signals look yellow.':''}</p>
   <div class="row" id="pats">${cs.opts.map((o,i)=>`<button class="btn" data-p="${i}" disabled>${pl(o)}</button>`).join('')}</div>
   <p class="stat" id="fcnt"></p>
   <div class="row"><button class="btn pri" id="nextF">Next field</button><button class="btn" id="close">Back to the bench</button></div>
   <div id="fres" hidden></div>
  </div></div>`);
  new ResizeObserver(draw).observe($('#cv'));
  $('#close').onclick=L.closeModal;
  $('#filt').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;chan=f==='all'?{b:1,r:1,g:1}:{b:f==='b',r:f==='r',g:f==='g'};$$('#filt .btn').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
  $('#cv').onclick=e=>{if(s.k>=8)return;const b=$('#cv').getBoundingClientRect(),k=size/560,x=(e.clientX-b.left-size/2)/k,y=(e.clientY-b.top-size/2)/k;
    const n=field.find(n=>{const dx=x-n.x,dy=y-n.y,co=Math.cos(-n.rot),si=Math.sin(-n.rot),u=dx*co-dy*si,v=dx*si+dy*co;return (u/(n.rx+6))**2+(v/(n.ry+6))**2<=1});
    if(!n){selN=null;draw();return upd()}
    if(n.edge){selN=null;draw();upd();return $('#fcnt').innerHTML='This nucleus is at the edge of the field and not fully visible. We do not score it.'}
    selN=n;draw();upd()};
  $('#pats').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!selN)return;const o=cs.opts[+b.dataset.p];
    if(selN.rec)s.rec=s.rec.filter(x=>x.n!==selN);selN.rec=o;s.rec.push({n:selN,o,ok:key(o)===key(selN.pat)});selN=null;draw();upd();
    if(scored()>=20)finish()};
  $('#nextF').onclick=()=>{makeField();draw();upd()};
  upd();L.msg('The slide is on the fluorescence microscope stage.','ok');
}
function finish(){
  s.k=8;M.render();upd();
  const tally={};s.rec.forEach(x=>{tally[key(x.o)]=(tally[key(x.o)]||0)+1});
  const acc=s.rec.filter(x=>x.ok).length,f=$('#fres');f.hidden=false;
  f.innerHTML=`<h3 style="margin-top:18px">Signal distribution (${scored()} nuclei)</h3><div style="margin:8px 0">${cs.opts.map(o=>{const n=tally[key(o)]||0,p=Math.round(n/scored()*100);return `<div class="row" style="gap:10px;margin:6px 0"><span style="width:240px">${pl(o)}</span><div style="flex:1;height:14px;background:rgba(255,255,255,.06);border-radius:7px;overflow:hidden"><div style="width:${p}%;height:100%;background:var(--acc)"></div></div><b style="width:46px;text-align:right;font-variant-numeric:tabular-nums">${p}%</b></div>`}).join('')}</div>
   <p class="note">Nuclei scored correctly: ${acc} / ${scored()}.</p>
   <h3>Conclusion</h3><div class="row" id="conc">${cs.concl.map((c,i)=>`<button class="btn" data-c="${i}">${c}</button>`).join('')}</div><div class="fb" id="cfb" hidden></div>`;
  $('#conc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const ok=+b.dataset.c===cs.ok,fb=$('#cfb');fb.hidden=false;
    fb.innerHTML=(ok?'<b>Correct.</b> ':'<b>Incorrect.</b> ')+cs.ex+`<br><span class="note">Mistakes during preparation: ${L.errs}.</span>`;
    $$('#conc .btn').forEach(x=>{x.disabled=true;if(+x.dataset.c===cs.ok)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Done. The conclusion is correct.':'Done. Read the explanation.',ok?'ok':'err')};
}
L.MODS.fish=M;L._f={get cs(){return cs},get field(){return field}};
}
