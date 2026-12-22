{
const L=LAB,$=L.$,$$=L.$$;
const CASES=[
 {id:'sry+',who:'Newborn, 3 days',info:'The external genitalia are ambiguous. To find the genetic sex we look for the SRY gene on the Y chromosome.',target:'SRY gene',tsize:250,has:1,
  q:'What does the result show?',opts:['SRY detected: Y chromosome material is present','SRY not detected: no Y chromosome material','The reaction failed and must be repeated'],ok:0,ex:'The patient lane shows both the internal control (500 bp) and SRY (250 bp). So the baby has Y chromosome material.'},
 {id:'sry-',who:'Newborn, 5 days',info:'The external genitalia are ambiguous. To find the genetic sex we look for the SRY gene on the Y chromosome.',target:'SRY gene',tsize:250,has:0,
  q:'What does the result show?',opts:['SRY detected: Y chromosome material is present','SRY not detected: no Y chromosome material','The reaction failed and must be repeated'],ok:1,ex:'The internal control band (500 bp) is present, so the reaction worked. There is no SRY band, so no Y chromosome material was detected.'},
 {id:'dmd-',who:'Boy, 6',info:'Falls often, struggles with stairs, enlarged calves, pushes on his legs with his hands to get up from the floor (Gowers’ sign). We test exon 45 of the dystrophin gene.',target:'Dystrophin gene exon 45',tsize:300,has:0,
  q:'What does the result show?',opts:['Exon 45 deletion detected','No deletion detected','The reaction failed and must be repeated'],ok:0,ex:'The internal control band is there but the exon 45 band is missing. A boy has one X chromosome, so a missing band means a deletion. This is typical of Duchenne muscular dystrophy.'},
 {id:'dmd+',who:'Boy, 5',info:'Tires quickly when running. Duchenne muscular dystrophy runs in the family, so we test exon 45 of the dystrophin gene.',target:'Dystrophin gene exon 45',tsize:300,has:1,
  q:'What does the result show?',opts:['Exon 45 deletion detected','No deletion detected','The reaction failed and must be repeated'],ok:1,ex:'Both the internal control band and the exon 45 band are present. This exon is not deleted. Other exons must be tested to rule the diagnosis out fully.'}
];
const COMP=[['buffer','Buffer',L.eppi('#e8ecf1','BUFFER')],['mg','Magnesium chloride',L.eppi('#7fb2ff','MgCl₂')],['dntp','Nucleotides',L.eppi('#f0c419')],['primer','Primers',L.eppi('#5fd49c')],['taq','Taq polymerase',L.eppi('#e2452f')],['tmpl','Template',L.eppi('#b77ce0')],['water','Nuclease-free water',L.eppi('#cfe6f7','H₂O')]];
const NEED=['mg','dntp','primer','taq','tmpl'];
const WHY={mg:'magnesium ions are a cofactor the polymerase needs',dntp:'without nucleotides no new strand can be built',primer:'without primers the polymerase cannot start synthesis',taq:'without polymerase no new strand is made',tmpl:'without template there is nothing to copy'};
const STEPS=['Add lysis solution to the blood','Centrifuge and extract the DNA','Assemble the reaction mix','Load the thermal cycler and choose the program','Take the product to the electrophoresis tank','Load the samples into the wells and switch on the current','Read the result under UV light'];
let s,cs;
const next=()=>'Next step: '+LAB.lc(STEPS[Math.min(s.k,6)])+'.';
const M={
 canDrag:id=>!(id==='sample'&&s.inC)&&!(id==='balance'&&s.balIn)&&!(id==='tmpl'&&s.k<2),
 render(){
  L.steps(STEPS,s.k);
  const st=$('#stage');st.classList.toggle('empty',!!s.inC);
  const chips=COMP.map(c=>`<span class="chip${s.mix.has(c[0])?' on':''}">${s.mix.has(c[0])?'✓ ':''}${c[1].split(' (')[0]}</span>`).join('');
  st.innerHTML=s.inC?'SAMPLE IN CENTRIFUGE':s.k<2?L.wrap(L.tube({cap:'#7b4fd0',liq:s.k?'rgba(150,20,30,.7)':'rgba(120,10,20,.88)',lvl:150,lab:['BLOOD','']}),s.k?'Lysate':'Blood in an anticoagulant tube'):
    `<div>${L.micro({liq:s.mix.size?(s.k>=4?'rgba(183,124,224,.55)':'rgba(200,220,240,.55)'):0,lvl:Math.max(150,200-s.mix.size*7)})}<div class="cap">${s.k>=4?'Amplification product':'Reaction tube, 0.2 ml'}</div>${s.k===2?`<div class="chips" style="justify-content:center">${chips}</div>`:''}</div>`;
  st.setAttribute('aria-label',s.k<2?'Blood tube':'Reaction tube');
  $$('#tray .it').forEach(e=>{const id=e.dataset.item;e.hidden=(s.k<2&&COMP.some(c=>c[0]===id))||(s.k>=2&&(id==='lysis'||id==='balance'));e.classList.toggle('used',s.mix.has(id))});
  $('#slotA').setAttribute('fill',s.inC?'#7b4fd0':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#startC').disabled=L.busy||!s.inC;
  L.info('amp',s.k>=4?'Program finished':'');
  L.hilite();
  if(!L.busy)L.status(s.k>=6?'reading the result':s.k>=4?'product ready':'waiting for you');
 },
 act(a,b){
  if(L.busy)return L.msg('Please wait, the process is running…');
  if(a===b)return;const k=s.k;
  if(a==='giemsa')return L.err('Giemsa stain is for staining chromosomes. DNA in the gel is shown by a fluorescent dye already added to the gel.');
  if(a==='balance'&&b==='centrifuge'){if(s.balIn)return;s.balIn=1;return L.msg(s.inC?'The centrifuge is balanced. Press Start.':'The balance tube is in the opposite slot.','ok')}
  const comp=COMP.find(c=>c[0]===a);
  if(comp&&b==='sample'){
    if(k<2)return L.err('You need to extract the DNA from the blood first. '+next());
    if(k>2)return L.err('The reaction mix has already been amplified; nothing more is added to it.');
    if(s.mix.has(a))return L.msg(comp[1]+' has already been added.');
    s.mix.add(a);const left=COMP.length-s.mix.size;
    return L.msg(comp[1]+' added. '+(left?`Components still to add: ${left} .`:'All components added. Take the tube to the thermal cycler.'),'ok');
  }
  switch(a+'>'+b){
  case 'lysis>sample': if(k>0)return L.msg('Lysis solution has already been added. '+next());
    s.k=1;return L.msg('The lysis solution dissolved the cell and nuclear membranes and the DNA was released. Now centrifuge.','ok');
  case 'sample>centrifuge':
    if(k===0)return L.err('The cells are not lysed yet. Add the lysis solution first.');
    if(k>1)return L.err('The reaction tube does not need centrifuging at this stage. '+next());
    s.inC=1;return L.msg(s.balIn?'The tube is in its slot. Press Start.':'The tube is in its slot. Put the balance tube in the opposite slot.','ok');
  case 'sample>amp':
    if(k<2)return L.err('Blood does not go straight into the thermal cycler. '+next());
    if(k>3)return L.msg('Amplification is already finished. '+next());
    if(!s.mix.size)return L.err('The tube is empty. Assemble the reaction mix first.');
    return openAmp();
  case 'sample>gel':
    if(k<4)return L.err(k<2?'Electrophoresis needs the amplification product. '+next():'Run the amplification first. '+next());
    return openGel();
  default: return L.err('This step is not part of the protocol. '+next());
  }
 },
 reset(){
  L.resetCore();cs=L.pick(CASES);s={k:0,mix:new Set(),gel:{}};
  L.patient({...cs,task:'Target region: '+cs.target+' plus the beta-globin gene as an internal control.'});
  L.closeModal();L.msg('To begin, drag the lysis solution to the blood tube in the middle.');M.render();
 },
 mount(root){
  L.shell(root,{title:'POLYMERASE CHAIN REACTION',reset:M.reset});
  L.tray([{id:'lysis',lab:'Lysis solution',svg:L.bottle('white','blue',['LYSIS','BUFFER'],'#2e7de0')},{id:'balance',lab:'Balance tube',svg:L.balance},...COMP.map(c=>({id:c[0],lab:c[1],svg:c[2]})),{id:'giemsa',lab:'Giemsa stain',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}]);
  L.apps([{id:'centrifuge',lab:'Centrifuge',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Start</button>'},{id:'amp',lab:'Thermal cycler',svg:L.ampSvg},{id:'gel',lab:'Electrophoresis tank',svg:L.gelSvg}]);
  $('#startC').onclick=()=>{if(L.busy)return;if(!s.inC)return L.err('There is no tube in the centrifuge.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('The centrifuge is not balanced! Put the balance tube in the opposite slot.')}
    L.spin(2600,'The lysate is spun through a column and washed (some steps skipped)…',()=>{s.inC=0;s.k=2;L.msg('The DNA is extracted and purified. It is on the shelf as Template. Now add the components to the reaction tube in the middle.','ok')});
  };
  L.mod=M;M.reset();
 }
};

/* ---------- amplifier ---------- */
function openAmp(){
  L.status('choosing the program');
  const sel=(id,lab,opts)=>`<label>${lab}<select class="btn" id="${id}"><option value="">choose</option>${opts.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
  L.modal(`<h2>Thermal cycler</h2><p class="note" style="max-width:70ch">One cycle has three stages. Choose the temperature of each stage and the number of cycles.</p>
   <div class="prog">${sel('den','Denaturation, °C',[55,72,95])}${sel('ann','Primer annealing, °C',[40,58,95])}${sel('ext','Extension, °C',[58,72,95])}${sel('cyc','Number of cycles',[10,30,60])}</div>
   <div class="gelbox"><svg id="prof" viewBox="0 0 600 200" aria-label="Temperature profile"></svg></div>
   <div class="row" style="margin-top:12px;align-items:flex-end"><div><div class="note">Cycle</div><div class="cyc" id="cy">0</div></div><div style="margin-left:24px"><div class="note">Copies from one molecule</div><div class="cyc" id="cp">1</div></div></div>
   <p class="stat" id="amsg"></p>
   <div class="row"><button class="btn pri" id="run">Start</button><button class="btn" id="close">Back to the bench</button></div>`);
  $('#close').onclick=L.closeModal;
  const prof=()=>{const v=['den','ann','ext'].map(i=>+$('#'+i).value||25);const y=t=>180-(t-20)/80*160;
    let p=`M10 ${y(25)}`,x=10;for(let c=0;c<3;c++){[[v[0],50],[v[1],50],[v[2],50]].forEach(([t,w])=>{p+=` L${x+8} ${y(t)} L${x+w} ${y(t)}`;x+=w})}
    $('#prof').innerHTML=`<g stroke="rgba(255,255,255,.1)">${[20,40,60,80,100].map(t=>`<line x1="0" x2="600" y1="${y(t)}" y2="${y(t)}"/>`).join('')}</g>${[95,72,58,40].map(t=>`<text x="590" y="${y(t)-4}" text-anchor="end" font-size="11" fill="#6f7a96">${t} °C</text>`).join('')}<path d="${p}" fill="none" stroke="#ff9a5c" stroke-width="3"/><text x="10" y="196" font-size="11" fill="#6f7a96">First 3 cycles</text>`};
  $$('.prog select').forEach(x=>x.onchange=prof);prof();
  $('#run').onclick=()=>{
    const v={den:+$('#den').value,ann:+$('#ann').value,ext:+$('#ext').value,cyc:+$('#cyc').value};
    if(!v.den||!v.ann||!v.ext||!v.cyc)return $('#amsg').innerHTML='<span style="color:var(--err)">Choose all the settings.</span>';
    $('#run').disabled=true;$('#close').disabled=true;$('#aDisp').textContent=v.den+' °C';$('#aLed').setAttribute('fill','#5fd49c');
    let c=0;const g=L.gen,t=setInterval(()=>{if(g!==L.gen)return clearInterval(t);c++;$('#cy').textContent=c;
      const ok=v.den===95&&v.ann!==95&&v.ext!==95,n=ok?2**c:1;$('#cp').textContent=n>=1e9?(n/1e9).toLocaleString(LAB.loc,{maximumFractionDigits:1})+' billion':n>=1e6?(n/1e6).toLocaleString(LAB.loc,{maximumFractionDigits:1})+' million':n.toLocaleString(LAB.loc);
      if(c>=v.cyc){clearInterval(t);finishAmp(v)}},Math.max(25,2400/v.cyc));
  };
}
function finishAmp(v){
  const notes=[];let q=1,extra=0,smear=0;
  if(v.den!==95){q=0;notes.push(`Denaturation at ${v.den} °C is not enough: the double strand does not separate and the primers cannot bind. Strands separate at 94–95 °C.`)}
  if(v.ann===95){q=0;notes.push('At 95 °C the primers cannot bind to the template. Annealing is usually at 55–65 °C.')}
  if(v.ann===40){extra=1;notes.push('The annealing temperature is too low: primers also bind to non-specific sites and give extra bands.')}
  if(v.ext===95){q=0;notes.push('At 95 °C the strand is not extended. The optimum for Taq polymerase is 72 °C.')}
  if(v.ext===58&&q)q=Math.min(q,.45),notes.push('At 58 °C the polymerase works slowly and there is little product. The effective temperature is 72 °C.');
  if(v.cyc===10&&q)q=Math.min(q,.3),notes.push('10 cycles is too few: the product is faint on the gel. 25–35 cycles is usually enough.');
  if(v.cyc===60&&q)smear=1,notes.push('Too many cycles: the reagents run out and non-specific products build up.');
  const miss=NEED.filter(x=>!s.mix.has(x));
  if(miss.length){q=0;notes.push('Missing from the mix: '+miss.map(x=>LAB.lc(COMP.find(c=>c[0]===x)[1].split(' (')[0])+' ('+WHY[x]+')').join('; ')+'.')}
  if(!s.mix.has('buffer')&&q)q=Math.min(q,.5),notes.push('No buffer added: the pH and salt content are wrong, so there is little product.');
  s.res={q,extra,smear,notes};s.k=4;
  $('#aDisp').textContent='READY';$('#aLed').setAttribute('fill','#59616c');
  $('#amsg').innerHTML='Program finished. The result shows up on gel electrophoresis.';$('#close').disabled=false;
  L.msg('Amplification finished. Take the tube to the electrophoresis tank.','ok');M.render();
}

/* ---------- gel ---------- */
const Y=bp=>70+(Math.log10(1000)-Math.log10(bp))/1*250;
function openGel(){
  L.status('electrophoresis');
  const g=s.gel;g.wells=g.wells||[null,null,null,null,null];g.pick=null;
  const items=[['marker','Marker (100–1000 bp)'],['patient','Patient sample'],['neg','Negative control (no template)']];
  L.modal(`<h2>Gel electrophoresis</h2><p class="note" style="max-width:72ch">Choose a sample, then tap a well. Load all three samples, check the electrodes and switch on the current.</p>
   <div class="chips" id="smp">${items.map(i=>`<button class="chip" data-s="${i[0]}">${i[1]}</button>`).join('')}</div>
   <div class="gelbox"><svg id="gelv" viewBox="0 0 600 360" aria-label="Agarose gel"></svg></div>
   <div id="pol" class="row" style="margin-top:12px"><span>Which electrode should the wells be next to?</span><button class="btn" data-p="neg">Negative electrode (cathode, black)</button><button class="btn" data-p="pos">Positive electrode (anode, red)</button></div>
   <p class="stat" id="gmsg"></p>
   <div class="row"><button class="btn pri" id="cur" disabled>Switch on current</button><button class="btn" id="uv" disabled>View under UV light</button><button class="btn" id="close">Back to the bench</button></div>
   <div id="interp" hidden><h3 style="margin-top:16px">${cs.q}</h3><div class="row" id="opts">${cs.opts.map((o,i)=>`<button class="btn" data-o="${i}">${o}</button>`).join('')}</div><div class="fb" id="gfb" hidden></div></div>`);
  $('#close').onclick=L.closeModal;
  const lanes=(phase,t)=>{
    let out=`<rect x="20" y="20" width="560" height="320" rx="8" fill="rgba(170,200,230,.35)"/>${phase==='uv'?'<rect class="uvbg" x="20" y="20" width="560" height="320" rx="8" fill="#07060c"/>':''}<text x="26" y="16" font-size="12" fill="#ccc">− cathode</text><text x="574" y="356" text-anchor="end" font-size="12" fill="#ff8a8a">+ anode</text>`;
    g.wells.forEach((w,i)=>{const x=80+i*105;out+=`<rect class="well" data-w="${i}" x="${x-26}" y="34" width="52" height="16" rx="2" fill="${w?'#2a3c8f':'#0d1524'}" stroke="${g.pick?'#ffd166':'none'}" style="cursor:pointer"/><text x="${x}" y="68" text-anchor="middle" font-size="11" fill="${phase==='uv'?'#888':'#223'}">${w?{marker:'Marker',patient:'Patient',neg:'Control'}[w]:i+1}</text>`;
      if(!w||!phase)return;
      if(phase==='run'){if(w==='marker')for(let bp=100;bp<=1000;bp+=100)out+=`<rect x="${x-24}" y="${(47+(Y(bp)-47)*t).toFixed(1)}" width="48" height="4" rx="2" fill="#fff" opacity="${(Math.min(1,t*5)*(bp===500?.6:.38)).toFixed(2)}"/>`;out+=`<rect x="${x-24}" y="${50+t*250}" width="48" height="6" fill="#3a56d4" opacity=".8"/>`;return}
      const band=(bp,o,h=7)=>`<rect x="${x-24}" y="${Y(bp)}" width="48" height="${h}" rx="2" fill="#ffb36b" opacity="${o}" filter="url(#glow)"/>`;
      out+='<g class="uvb">';if(w==='marker')for(let bp=100;bp<=1000;bp+=100)out+=band(bp,bp===500?.95:.65)+(phase==='uv'?`<text x="${x-30}" y="${Y(bp)+7}" text-anchor="end" font-size="10" fill="#888">${bp}</text>`:'');
      if(w==='patient'&&s.res.q){out+=band(500,s.res.q);if(cs.has)out+=band(cs.tsize,s.res.q);if(s.res.extra)out+=band(170,.45)+band(720,.35);if(s.res.smear)out+=`<rect x="${x-24}" y="${Y(900)}" width="48" height="${Y(120)-Y(900)}" fill="#ffb36b" opacity=".12"/>`}
      out+='</g>';
    });
    return `<defs><filter id="glow"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`+out;
  };
  const draw=(phase,t)=>{$('#gelv').innerHTML=lanes(phase,t)};draw();
  $('#smp').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||g.ran)return;g.pick=b.dataset.s;$$('#smp .chip').forEach(x=>x.classList.toggle('on',x===b));$('#gmsg').textContent='Now tap an empty well.';draw()};
  $('#gelv').onclick=e=>{const w=e.target.closest('.well');if(!w||g.ran)return;if(!g.pick)return $('#gmsg').textContent='Choose a sample first.';
    const i=+w.dataset.w;g.wells=g.wells.map(x=>x===g.pick?null:x);g.wells[i]=g.pick;g.pick=null;$$('#smp .chip').forEach(x=>x.classList.remove('on'));
    const ready=['marker','patient','neg'].every(x=>g.wells.includes(x));$('#gmsg').textContent=ready?'All samples loaded.':'';$('#cur').disabled=!ready||!g.pol;draw()};
  $('#pol').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;
    if(b.dataset.p==='pos'){L.errs++;return $('#gmsg').innerHTML='<span style="color:var(--err)">DNA is negatively charged because of its phosphate groups, so it moves towards the positive electrode. If the wells were next to the positive electrode, the sample would run out of the gel.</span>'}
    g.pol=1;$$('#pol .btn').forEach(x=>{x.disabled=true;if(x===b)x.classList.add('good')});
    $('#gmsg').textContent='Correct: molecules move from cathode to anode, and small fragments move faster.';
    $('#cur').disabled=!['marker','patient','neg'].every(x=>g.wells.includes(x))};
  $('#cur').onclick=()=>{g.ran=1;$('#cur').disabled=true;s.k=5;M.render();$('#gmsg').textContent='The pale bands show the marker separating, as a diagram. In a real gel they are visible only under ultraviolet light.';const gen=L.gen;L.tween(3600,t=>{if(gen!==L.gen)return false;draw('run',t)},()=>{s.k=6;M.render();$('#uv').disabled=false;$('#gmsg').textContent='Electrophoresis finished (120 volts, 30 minutes, time sped up).'})};
  $('#uv').onclick=()=>{draw('uv');$('#uv').disabled=true;$('#interp').hidden=false;$('#gmsg').textContent='Compare the band positions with the marker. The internal control band should be at 500 bp.'};
  $('#opts').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;
    const right=s.res.q?cs.ok:2,ok=+b.dataset.o===right,f=$('#gfb');f.hidden=false;
    const fail='The patient lane has no internal control band either, so the reaction failed and the result cannot be interpreted.';
    f.innerHTML=(ok?'<b>Correct.</b> ':'<b>Incorrect.</b> ')+(s.res.q?cs.ex:fail)+(s.res.notes.length?'<br><br><b>Protocol notes:</b><br>'+s.res.notes.join('<br>'):'')+`<br><span class="note">Mistakes during preparation: ${L.errs}.</span>`;
    $$('#opts .btn').forEach(x=>{x.disabled=true;if(+x.dataset.o===right)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Done. The result was read correctly.':'Done. Read the explanation.',ok?'ok':'err')};
  if(g.ran){draw('uv');$('#interp').hidden=false;$('#cur').disabled=true;$('#pol').hidden=true}
}
L.MODS.pcr=M;L._p={get cs(){return cs},get s(){return s}};
}
