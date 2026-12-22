{
const L=LAB,$=L.$,$$=L.$$;
/* reagent: id, full name, short label on tube, base colour after adding (negative) */
const RG=[
 {id:'fe',name:'Ferric chloride, 10% (Følling test)',sh:'Ferric chloride',svg:L.bottle('amber','black',['FeCl₃','10%'],'#6b3a12'),neg:['#d6c05f','no change']},
 {id:'dnph',name:'2,4-dinitrophenylhydrazine',sh:'Dinitrophenyl­hydrazine',svg:L.bottle('amber','red',['DINITRO-','PHENYL-','HYDRAZINE'],'#8a5a00'),neg:['#e6d27a','clear, no precipitate']},
 {id:'ben',name:'Benedict’s reagent (needs heating)',sh:'Benedict’s reagent',svg:L.bottle('blue','white',['BENEDICT'],'#173d6b'),neg:['#3a7bd0','blue, unchanged'],heat:1},
 {id:'gox',name:'Glucose oxidase test strip (detects glucose only)',sh:'Glucose test strip',svg:`<svg viewBox="0 0 80 120"><rect x="22" y="10" width="36" height="100" rx="6" fill="url(#gWhite)"/><rect x="26" y="4" width="28" height="10" rx="2" fill="#e8b923"/><g transform="rotate(14 40 60)"><rect x="36" y="20" width="8" height="80" fill="#fff" stroke="#ccc"/><rect x="36" y="84" width="8" height="10" fill="#d8e6a0"/></g></svg>`,neg:['#d8e6a0','strip colour unchanged'],strip:1},
 {id:'naoh',name:'Sodium hydroxide (alkali)',sh:'Sodium hydroxide',svg:L.bottle('white','blue',['NaOH','10%'],'#2e7de0'),neg:['#d6c05f','no change']},
 {id:'tol',name:'Toluidine blue (spot test on filter paper)',sh:'Toluidine blue',svg:L.bottle('blue','black',['TOLUIDINE','BLUE'],'#173d6b'),neg:['#4a7fd0','blue spot']}
];
const POS={
 pku_fe:['#1f8a73','blue-green colour'],alk_fe:['#1d2440','blue-black colour (fades fast)'],
 dnph:['#e3a51a','yellow precipitate',1],ben:['#b8452a','brick-red precipitate',1],alk_ben:['#4a2a18','brown-black colour'],
 gox:['#3f6b2f','strip turned green'],naoh:['#2a1a10','urine turned dark'],tol:['#8a3fa8','purple spot']
};
const DX=['Phenylketonuria','Alkaptonuria','Galactosemia','Maple syrup urine disease','Mucopolysaccharidosis (Hurler syndrome)','No metabolic disorder found'];
const P=[
 {dx:0,res:{fe:'pku_fe',dnph:'dnph'},who:'Boy, 8 months',info:'Delayed development, fair skin and hair, a mousy body odour, one seizure.',
  ex:'Phenylalanine hydroxylase deficiency. Phenylalanine builds up and its product, phenylpyruvic acid, is passed in the urine: it gives a blue-green colour with ferric chloride and a yellow precipitate with dinitrophenylhydrazine. Autosomal recessive. The diagnosis is confirmed by the blood phenylalanine level; treatment is a low-phenylalanine diet.'},
 {dx:1,res:{fe:'alk_fe',ben:'alk_ben',naoh:'naoh'},who:'Man, 42',info:'Pain in the spine and large joints, bluish-grey ear cartilage and sclerae. His mother says urine stains on his nappies used to turn dark.',
  ex:'Homogentisate oxidase deficiency. Homogentisic acid is passed in the urine and darkens as it oxidizes in air and alkali; it gives a blue-black colour with ferric chloride and also reduces Benedict’s reagent. It is deposited in cartilage and connective tissue, causing ochronosis and arthropathy. Autosomal recessive.'},
 {dx:2,res:{ben:'ben'},who:'Girl, 3 weeks',info:'Vomiting after feeds, prolonged jaundice, enlarged liver, the lenses are starting to cloud.',
  ex:'Galactose-1-phosphate uridylyltransferase deficiency. The urine contains a reducing sugar (Benedict positive) but the glucose strip is negative, so the sugar is galactose, not glucose. Autosomal recessive. Treatment: no milk or lactose at all.'},
 {dx:3,res:{dnph:'dnph'},who:'Boy, 7 days',info:'Feeding poorly, drowsy, fluctuating muscle tone. His urine and skin smell sweet, like maple syrup.',
  ex:'Deficiency of the enzyme complex that breaks down branched-chain keto acids. The keto acids of leucine, isoleucine and valine build up and give a yellow precipitate with dinitrophenylhydrazine. The ferric chloride test is negative, which tells it apart from phenylketonuria. Autosomal recessive.'},
 {dx:4,res:{tol:'tol'},who:'Boy, 2',info:'Coarse facial features, enlarged liver and spleen, stiff joints, cloudy corneas, delayed development.',
  ex:'Deficiency of the lysosomal enzyme alpha-L-iduronidase. Glycosaminoglycans (mucopolysaccharides) build up in cells and are passed in large amounts in the urine. Toluidine blue stains them purple (metachromasia). Autosomal recessive.'},
 {dx:5,res:{},who:'Girl, 1 month',info:'Retested after an equivocal newborn screening result. No complaints, developing well.',
  ex:'All tests are negative. The screening tests show no inherited metabolic disorder.'}
];
const STEPS=['Divide the urine into six tubes with the pipette','Add one reagent to each tube','Heat the Benedict test in the water bath','Record the results in the table','Make the diagnosis'];
let s,pat;
const out=(rid,tube)=>{const code=pat.res[rid];if(rid==='ben'&&!tube.heated)return {c:RG[2].neg[0],t:'blue (not heated yet)',pos:0};if(!code)return {c:RG.find(x=>x.id===rid).neg[0],t:RG.find(x=>x.id===rid).neg[1],pos:0};const p=POS[code];return {c:p[0],t:p[1],pos:1,ppt:p[2]}};
const idx=()=>!s.split?0:s.tubes.some(t=>!t.r)?1:s.tubes.some(t=>t.r==='ben'&&!t.heated)?2:s.done?5:s.table?4:3;
const next=()=>'Next step: '+LAB.lc(STEPS[Math.min(idx(),4)])+'.';
function tubeSvg(t){
  const o=t.r?out(t.r,t):{c:'#d6c05f'},ppt=o.ppt&&t.r?`<ellipse cx="20" cy="128" rx="9" ry="5" fill="${o.c}"/>`:'',liq=o.ppt?'#e6d58a':o.c;
  return `<svg viewBox="0 0 40 150" width="40" height="150"><path d="M8 10h24v112a12 12 0 0 1-24 0z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.8)" stroke-width="1.5"/><path d="M9.5 70h21v52a10.5 10.5 0 0 1-21 0z" fill="${liq}" opacity=".88"/>${ppt}${t.r==='gox'?`<rect x="17" y="2" width="6" height="110" fill="#fff"/><rect x="17" y="96" width="6" height="12" fill="${o.c}"/>`:''}<path d="M8 10h24v112a12 12 0 0 1-24 0z" fill="url(#gGlass)"/></svg>`;
}
const M={
 canDrag:id=>id==='sample'?false:/^t\d$/.test(id)?s.tubes[+id[1]-1].r==='ben'&&!s.tubes[+id[1]-1].heated:true,
 render(){
  L.steps(STEPS,idx());
  const st=$('#stage');
  st.innerHTML=!s.split?L.wrap(`<svg viewBox="0 0 160 220"><rect x="40" y="8" width="80" height="20" rx="4" fill="#e8b923"/><path d="M34 26h92v170a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.8)" stroke-width="2"/><path d="M37 80h86v116a13 13 0 0 1-13 13H50a13 13 0 0 1-13-13z" fill="#d6c05f" opacity=".85"/><rect x="50" y="110" width="60" height="40" fill="#f4f6f8"/><text x="80" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#333">URINE</text><path d="M34 26h92v170a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16z" fill="url(#gGlass)"/></svg>`,'Morning urine sample')
   :`<div><div class="row" style="justify-content:center;gap:14px;align-items:flex-start">${s.tubes.map((t,i)=>`<div data-drop="t${i+1}" data-item="t${i+1}" tabindex="0" role="button" aria-label="${i+1} (tube)${t.r?': '+RG.find(x=>x.id===t.r).sh:''}" style="text-align:center;border-radius:12px;padding:6px 4px;border:1.5px dashed ${t.r?'transparent':'var(--dash)'};width:74px">${tubeSvg(t)}<div class="cap" style="margin:2px 0 0">${i+1}</div><div class="note" style="font-size:11px;line-height:1.2;min-height:28px">${t.r?RG.find(x=>x.id===t.r).sh:'empty'}${t.r==='ben'?(t.heated?' · heated':' · needs heating'):''}</div></div>`).join('')}</div><div class="cap">Tube rack</div></div>`;
  st.setAttribute('aria-label',s.split?'Rack':'Urine sample');
  $$('#tray .it').forEach(e=>e.classList.toggle('used',s.tubes.some(t=>t.r===e.dataset.item)||(e.dataset.item==='pipette'&&s.split)));
  $('#tbl').disabled=idx()<3;
  L.hilite();
  if(!L.busy)L.status(s.done?'finished':idx()>=3?'result ready':'waiting for you');
 },
 act(a,b){
  if(L.busy)return L.msg('Please wait, the process is running…');
  if(a===b)return;
  if(a==='giemsa')return L.err('Giemsa stain is for cells and chromosomes. Metabolic products in urine are detected with chemical reagents.');
  if(a==='pipette'){if(b!=='sample')return L.err('First divide the urine sample into the tubes with the pipette.');if(s.split)return L.msg('The urine has already been divided. '+next());
    s.split=1;return L.msg('The urine is in six tubes, 2 ml each. Add one reagent to each tube: every test goes in its own tube.','ok')}
  const rg=RG.find(x=>x.id===a);
  if(rg){
    if(!s.split)return L.err('Reagent is not added to the whole sample, or the other tests are spoiled. First divide the urine into tubes with the pipette.');
    if(!/^t\d$/.test(b))return L.err('Take the reagent to an empty tube in the rack.');
    const t=s.tubes[+b[1]-1];
    if(t.r)return L.err(`This tube already has ${LAB.lc(RG.find(x=>x.id===t.r).sh)} in it. Each test needs its own tube.`);
    if(s.tubes.some(x=>x.r===a))return L.msg(rg.sh+' has already been added.');
    t.r=a;const o=out(a,t);
    if(a==='naoh'&&o.pos){L.msg('Sodium hydroxide added, watch…');return L.later(1500,'reacting',()=>L.msg(`${rg.sh}: ${o.t}.`,'ok'))}
    if(a==='ben')return L.msg('Benedict’s reagent added. This reaction only happens when heated: take the tube to the water bath.','ok');
    return L.msg(`${rg.sh} added: ${o.t}.`,'ok');
  }
  if(/^t\d$/.test(a)&&b==='bath'){const t=s.tubes[+a[1]-1];if(t.r!=='ben')return L.err('This test does not need heating.');
    L.msg('The tube is in the boiling water bath, 3 minutes…');return L.later(2000,'heating',()=>{t.heated=1;const o=out('ben',t);L.msg(`Benedict test: ${o.t}.`,'ok')})}
  if(b==='bath')return L.err('Only a test that needs heating goes in the water bath.');
  return L.err('This step is not part of the protocol. '+next());
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={split:0,tubes:[...Array(6)].map(()=>({r:null,heated:0}))};
  L.patient({...pat,task:'Detect metabolic products in the urine with screening tests.'});
  L.closeModal();L.msg('To begin, drag the pipette to the urine sample in the middle.');M.render();
 },
 mount(root){
  L.shell(root,{title:'BIOCHEMICAL METHOD · URINE SCREENING',reset:M.reset});
  L.tray([{id:'pipette',lab:'Pipette',svg:L.pipette},...RG.map(x=>({id:x.id,lab:x.sh,svg:x.svg})),{id:'giemsa',lab:'Giemsa stain',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}]);
  L.apps([{id:'bath',lab:'Water bath 100 °C',svg:`<svg viewBox="0 0 220 160"><ellipse cx="110" cy="152" rx="94" ry="7" fill="rgba(0,0,0,.35)"/><rect x="20" y="40" width="180" height="104" rx="10" fill="url(#gMetal)"/><rect x="30" y="48" width="160" height="60" rx="4" fill="#4a86c6" opacity=".8"/><g fill="#fff" opacity=".6"><circle cx="60" cy="70" r="4"/><circle cx="90" cy="62" r="3"/><circle cx="130" cy="74" r="4"/><circle cx="160" cy="64" r="3"/></g><rect x="70" y="116" width="80" height="20" rx="3" fill="#0b1328"/><text x="110" y="131" text-anchor="middle" font-family="JetBrains Mono" font-size="12" fill="#ff9a5c">100 °C</text><rect x="44" y="20" width="132" height="26" rx="4" fill="#9aa1ab"/>${[0,1,2,3,4].map(i=>`<circle cx="${62+i*24}" cy="33" r="7" fill="#2a2e35"/>`).join('')}</svg>`},{id:'log',lab:'Results log',svg:`<svg viewBox="0 0 220 160"><rect x="50" y="14" width="120" height="136" rx="6" fill="#f4f1ea"/><rect x="50" y="14" width="14" height="136" fill="#c9c2b2"/>${[0,1,2,3,4,5].map(i=>`<line x1="74" x2="158" y1="${40+i*18}" y2="${40+i*18}" stroke="#bbb" stroke-width="2"/>`).join('')}</svg>`,btn:'<button class="btn pri" id="tbl" style="margin-top:6px">Fill in the table</button>'}]);
  $('#tbl').onclick=table;
  L.mod=M;M.reset();
 }
};
function table(){
  if(idx()<3)return L.err('Finish all the tests first. '+next());
  s.table=1;M.render();L.status('recording results');
  const rows=s.tubes.map((t,i)=>{const rg=RG.find(x=>x.id===t.r),o=out(t.r,t);return {i,rg,o}});
  L.modal(`<h2>Results table</h2><p class="note" style="max-width:70ch">Mark each test positive or negative from the colour of its tube.</p>
   <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;margin-top:10px">${rows.map(x=>`<tr style="border-bottom:1px solid var(--ln)"><td style="padding:8px 6px">${tubeSvg(s.tubes[x.i]).replace('width="40" height="150"','width="24" height="90"')}</td><td style="padding:8px 6px"><b>${x.i+1}. ${x.rg.name}</b><div class="note">${x.o.t}</div></td><td style="padding:8px 6px;white-space:nowrap" data-row="${x.i}"><button class="btn" data-v="1">Positive</button> <button class="btn" data-v="0">Negative</button></td></tr>`).join('')}</table></div>
   <div class="row" style="margin-top:12px"><button class="btn pri" id="chkT">Check the table</button><button class="btn" id="close">Back to the bench</button></div><p class="stat" id="tmsg"></p>
   <div id="dxBox" hidden><h3>Diagnosis</h3><div class="row" id="dx">${DX.map((d,i)=>`<button class="btn" data-d="${i}">${d}</button>`).join('')}</div><div class="fb" id="dfb" hidden></div></div>`);
  const ans={};
  $('#close').onclick=L.closeModal;
  $('#modal').querySelector('table').onclick=e=>{const b=e.target.closest('[data-v]');if(!b||s.checked)return;const td=b.parentElement;ans[td.dataset.row]=+b.dataset.v;td.querySelectorAll('.btn').forEach(x=>x.classList.toggle('pri',x===b))};
  $('#chkT').onclick=()=>{if(Object.keys(ans).length<6)return $('#tmsg').textContent='Mark all six tests.';
    s.checked=1;let bad=0;rows.forEach(x=>{const ok=ans[x.i]===x.o.pos;if(!ok)bad++;$(`[data-row="${x.i}"]`).querySelectorAll('.btn').forEach(b=>{b.disabled=true;if(+b.dataset.v===x.o.pos)b.classList.add('good');else if(+b.dataset.v===ans[x.i])b.classList.add('bad')})});
    L.errs+=bad;$('#tmsg').innerHTML=bad?`<span style="color:var(--err)">${bad} test(s) marked wrongly. The correct answers are shown in green.</span>`:'<span style="color:var(--ok)">The table is correct.</span>';
    $('#chkT').disabled=true;$('#dxBox').hidden=false};
  $('#dx').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const ok=+b.dataset.d===pat.dx,f=$('#dfb');f.hidden=false;s.done=1;M.render();
    f.innerHTML=(ok?'<b>Correct.</b> ':`<b>Incorrect.</b> Correct answer: ${DX[pat.dx]}. `)+pat.ex+`<br><span class="note">Screening tests only point the way: the diagnosis is confirmed by measuring enzyme activity or blood metabolite levels and by genetic testing. All mistakes: ${L.errs}.</span>`;
    $$('#dx .btn').forEach(x=>{x.disabled=true;if(+x.dataset.d===pat.dx)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Done. The diagnosis is correct.':'Done. Read the explanation.',ok?'ok':'err')};
}
L.MODS.biochem=M;L._b={get pat(){return pat},get s(){return s}};
}
