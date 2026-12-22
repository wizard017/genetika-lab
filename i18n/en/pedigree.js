{
const L=LAB,$=L.$,$$=L.$$;
const TYPES={ad:'Autosomal dominant',ar:'Autosomal recessive',xd:'X-linked dominant',xr:'X-linked recessive',y:'Y-linked (holandric)',mt:'Mitochondrial (maternal line)'};
const RISK=[['0','0'],['1/4','1/4 (25%)'],['1/2','1/2 (50%)'],['3/4','3/4 (75%)'],['1','1 (100%)']];
const p=(id,g,x,sex,st)=>({id,g,x,sex,st});
const CASES=[
 {name:'Haemophilia',type:'xr',people:[p('I-1',1,1,'m','h'),p('I-2',1,2,'f','c'),p('II-1',2,0,'m','a'),p('II-2',2,1.5,'f','c'),p('II-3',2,2.5,'m','h'),p('II-4',2,3.6,'m','h'),p('III-1',3,1,'f','h'),p('III-2',3,2,'m','a'),p('III-3',3,3,'m','h')],
  couples:[['I-1','I-2'],['II-2','II-3']],kids:[[['I-1','I-2'],['II-1','II-2','II-4']],[['II-2','II-3'],['III-1','III-2','III-3']]],pro:'III-2',
  text:['The proband (III-2) is an 8-year-old boy. He bleeds for a long time after minor injuries and has bleeding into his joints; haemophilia was diagnosed.','His parents (II-2 and II-3) are healthy. His older sister (III-1) and younger brother (III-3) are healthy.','His mother’s older brother (II-1) had haemophilia, while her younger brother (II-4) is healthy. His grandparents (I-1, I-2) are healthy.'],
  rq:'What is the probability that the proband’s sister (III-1) carries the haemophilia gene?',risk:'1/2',
  ex:'Only males are affected and the disease passes from a healthy mother to her son: this is typical of X-linked recessive inheritance. The proband’s mother had an affected son, so she is an obligate heterozygous carrier. A daughter gets one of her mother’s X chromosomes, so the chance of being a carrier is 1/2.'},
 {name:'Phenylketonuria',type:'ar',people:[p('I-1',1,.5,'m','h'),p('I-2',1,1.5,'f','h'),p('I-3',1,3.5,'m','h'),p('I-4',1,4.5,'f','h'),p('II-1',2,0,'f','h'),p('II-2',2,1.5,'m','h'),p('II-3',2,3,'f','h'),p('II-4',2,4.5,'m','a'),p('III-1',3,1.2,'m','h'),p('III-2',3,2.2,'f','a'),p('III-3',3,3.2,'f','h')],
  couples:[['I-1','I-2'],['I-3','I-4'],['II-2','II-3']],kids:[[['I-1','I-2'],['II-1','II-2']],[['I-3','I-4'],['II-3','II-4']],[['II-2','II-3'],['III-1','III-2','III-3']]],pro:'III-2',
  text:['The proband (III-2) is a 1-year-old girl with delayed development, fair skin and hair and a mousy body odour; phenylketonuria was diagnosed.','Her parents (II-2 and II-3) are healthy. Her older brother (III-1) and younger sister (III-3) are healthy.','Her mother’s younger brother (II-4) also has phenylketonuria. Her father’s older sister (II-1) is healthy. All four grandparents (I-1, I-2, I-3, I-4) are healthy.'],
  rq:'What is the probability that the proband’s parents’ next child will have phenylketonuria?',risk:'1/4',
  ex:'Healthy parents had an affected child, the disease skips generations and boys and girls are equally affected: this is typical of autosomal recessive inheritance. The parents are heterozygous carriers (Aa × Aa), so each child has a 1/4 chance of being affected.'},
 {name:'Huntington’s disease',type:'ad',people:[p('I-1',1,1.5,'m','a'),p('I-2',1,2.5,'f','h'),p('II-1',2,0,'f','a'),p('II-2',2,1,'m','h'),p('II-3',2,2.3,'m','h'),p('II-4',2,3.5,'m','a'),p('II-5',2,4.5,'f','h'),p('III-1',3,0,'m','a'),p('III-2',3,1,'f','h'),p('III-3',3,3.5,'f','a'),p('III-4',3,4.5,'m','h')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-4','II-5']],kids:[[['I-1','I-2'],['II-1','II-3','II-4']],[['II-1','II-2'],['III-1','III-2']],[['II-4','II-5'],['III-3','III-4']]],pro:'III-3',
  text:['The proband (III-3) is a 38-year-old woman. Since 35 she has had involuntary movements and memory loss; Huntington’s disease was diagnosed.','Her father (II-4) is also affected, her mother (II-5) is healthy. Her younger brother (III-4) is healthy so far.','Her father’s older sister (II-1) is affected and her husband (II-2) is healthy; their son (III-1) is affected and their daughter (III-2) is healthy. Her father’s younger brother (II-3) is healthy. Her grandfather (I-1) had the disease and her grandmother (I-2) is healthy.'],
  rq:'The proband’s husband is healthy. What is the probability that their child inherits the disease gene?',risk:'1/2',
  ex:'The disease appears in every generation, men and women are equally affected and it passes from father to son as well: this is typical of autosomal dominant inheritance. The proband is heterozygous (Aa) and her husband is healthy (aa), so each child has a 1/2 chance of getting the gene.'},
 {name:'Vitamin D-resistant rickets',type:'xd',people:[p('I-1',1,1.5,'m','a'),p('I-2',1,2.5,'f','h'),p('II-1',2,0,'f','a'),p('II-2',2,1.2,'m','h'),p('II-3',2,2.5,'f','a'),p('II-4',2,3.5,'m','h'),p('III-1',3,2.5,'m','a'),p('III-2',3,3.5,'f','h')],
  couples:[['I-1','I-2'],['II-3','II-4']],kids:[[['I-1','I-2'],['II-1','II-2','II-3']],[['II-3','II-4'],['III-1','III-2']]],pro:'III-1',
  text:['The proband (III-1) is a 4-year-old boy with bowed legs and short stature; vitamin D treatment does not help and his blood phosphate is low.','His mother (II-3) is also affected, his father (II-4) is healthy. His older sister (III-2) is healthy.','His mother’s older sister (II-1) is affected and her older brother (II-2) is healthy. His grandfather (I-1) was affected and his grandmother (I-2) is healthy.'],
  rq:'What is the probability that the affected man (I-1) passes the disease to his daughters?',risk:'1',
  ex:'The disease appears in every generation, and an affected father has all daughters affected and all sons healthy: this is typical of X-linked dominant inheritance. A father passes his only X chromosome to every daughter, so the probability is 1 (100%), and 0 for sons.'},
 {name:'Leber’s optic neuropathy',type:'mt',people:[p('I-1',1,1.5,'m','h'),p('I-2',1,2.5,'f','a'),p('II-1',2,0,'m','a'),p('II-2',2,1,'f','h'),p('II-3',2,2.5,'f','a'),p('II-4',2,3.5,'m','h'),p('III-1',3,0,'f','h'),p('III-2',3,1,'m','h'),p('III-3',3,2.5,'m','a'),p('III-4',3,3.5,'f','a')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-3','II-4']],kids:[[['I-1','I-2'],['II-1','II-3']],[['II-1','II-2'],['III-1','III-2']],[['II-3','II-4'],['III-3','III-4']]],pro:'III-3',
  text:['The proband (III-3) is a 20-year-old man. Vision in both eyes dropped sharply over a few months; Leber’s hereditary optic neuropathy was diagnosed.','His mother (II-3) and younger sister (III-4) are affected, his father (II-4) is healthy.','His mother’s older brother (II-1) is affected, but his wife (II-2) and children (III-1, III-2) are healthy. His grandmother (I-2) was affected and his grandfather (I-1) is healthy.'],
  rq:'What is the probability that the affected man (II-1) passes the disease to his children?',risk:'0',
  ex:'The disease passes from the mother to all her children but never from an affected father: this is typical of mitochondrial inheritance. Mitochondria reach the zygote only through the egg, so a man does not pass a mitochondrial disease to his children.'},
 {name:'Hairy ears',type:'y',people:[p('I-1',1,2,'m','a'),p('I-2',1,3,'f','h'),p('II-1',2,0,'m','a'),p('II-2',2,1,'f','h'),p('II-3',2,2.5,'f','h'),p('II-4',2,3.6,'m','a'),p('II-5',2,4.6,'f','h'),p('III-1',3,0,'m','a'),p('III-2',3,1,'f','h'),p('III-3',3,3.6,'m','a'),p('III-4',3,4.6,'f','h')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-4','II-5']],kids:[[['I-1','I-2'],['II-1','II-3','II-4']],[['II-1','II-2'],['III-1','III-2']],[['II-4','II-5'],['III-3','III-4']]],pro:'III-3',
  text:['The proband (III-3) is a 25-year-old man with thick hair along the rims of his ears.','His father (II-4) has the trait; his mother (II-5) and older sister (III-4) do not.','His grandfather (I-1) has the trait, his grandmother (I-2) does not. His father’s older brother (II-1) and that brother’s son (III-1) have it, while the brother’s wife (II-2) and daughter (III-2) do not. His father’s older sister (II-3) does not have it.'],
  rq:'What is the probability that the proband’s future son will have this trait?',risk:'1',
  ex:'The trait is seen only in men and passes from father to every son, never in women: this is typical of Y-linked (holandric) inheritance. A son always gets his father’s Y chromosome, so the probability is 1 (100%).'}
];
let c,st,stage;
const X=x=>70+x*110,Yg=g=>60+(g-1)*150;
function board(){
  const pp=Object.fromEntries(c.people.map(q=>[q.id,q])),W=X(Math.max(...c.people.map(q=>q.x)))+90,H=Yg(3)+70;
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Pedigree"><g stroke="#1a1a1a" stroke-width="2.5" fill="none">`;
  for(const [a,b] of c.couples){const A=pp[a],B=pp[b];s+=`<line x1="${X(A.x)+22}" y1="${Yg(A.g)}" x2="${X(B.x)-22}" y2="${Yg(B.g)}"/>`}
  for(const [[a,b],kids] of c.kids){const A=pp[a],B=pp[b],mx=(X(A.x)+X(B.x))/2,y0=Yg(A.g),ys=y0+75,xs=kids.map(k=>X(pp[k].x));
    s+=`<line x1="${mx}" y1="${y0}" x2="${mx}" y2="${ys}"/><line x1="${Math.min(mx,...xs)}" y1="${ys}" x2="${Math.max(mx,...xs)}" y2="${ys}"/>`+xs.map(x=>`<line x1="${x}" y1="${ys}" x2="${x}" y2="${Yg(A.g+1)-22}"/>`).join('')}
  s+='</g>';
  ['I','II','III'].forEach((r,i)=>s+=`<text x="14" y="${Yg(i+1)+6}" font-size="18" font-weight="800" fill="#666">${r}</text>`);
  for(const q of c.people){const x=X(q.x),y=Yg(q.g),v=st[q.id],wrong=stage>0&&(v==='a')!==(q.st==='a');
    const fill=v==='a'?'#1a1a1a':'#fff',stroke=wrong?'#d32f2f':'#1a1a1a',sw=wrong?4:2.5;
    s+=`<g class="p" data-id="${q.id}" tabindex="0" role="button" aria-label="${q.id}: ${v==='a'?'affected':v==='c'?'carrier':'healthy'}">`+(q.sex==='m'?`<rect class="shape" x="${x-20}" y="${y-20}" width="40" height="40" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`:`<circle class="shape" cx="${x}" cy="${y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`)+(v==='c'?`<circle cx="${x}" cy="${y}" r="6" fill="#1a1a1a"/>`:'')+`<text x="${x}" y="${y+40}" text-anchor="middle" font-size="13" font-weight="700" fill="#444">${q.id}</text></g>`;
    if(q.id===c.pro)s+=`<g stroke="#4c7dff" stroke-width="3" fill="#4c7dff"><line x1="${x-48}" y1="${y+34}" x2="${x-27}" y2="${y+13}"/><path d="M${x-23} ${y+9} l-12 3 l9 9z"/></g>`;
  }
  return s+'</svg>';
}
function render(){
  $('#board').innerHTML=board();
  $('#anam').innerHTML=c.text.map(t=>`<p>${t}</p>`).join('');
  $('#q').hidden=stage<2;
}
function load(i){
  c=CASES[i];st=Object.fromEntries(c.people.map(q=>[q.id,'h']));stage=0;
  $$('#cases .btn').forEach((b,j)=>b.classList.toggle('pri',j===i));
  $('#pmsg').className='msg';$('#pmsg').textContent='Read the history and tap the symbols of affected people to fill them in. One tap: affected, two: carrier, three: healthy.';
  $('#q').innerHTML=`<h3>1. What is the mode of inheritance?</h3><div class="row" id="tq">${Object.entries(TYPES).map(([k,v])=>`<button class="btn" data-t="${k}">${v}</button>`).join('')}</div>
   <div id="rq" hidden><h3 style="margin-top:14px">2. ${c.rq}</h3><div class="row" id="rk">${RISK.map(([k,v])=>`<button class="btn" data-r="${k}">${v}</button>`).join('')}</div></div><div class="fb" id="pfb" hidden></div>`;
  $('#tq').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||stage>2)return;const ok=b.dataset.t===c.type;
    $$('#tq .btn').forEach(x=>{x.disabled=true;if(x.dataset.t===c.type)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    if(!ok)L.errs++;stage=3;$('#rq').hidden=false;
    $('#pmsg').className='msg '+(ok?'ok':'err');$('#pmsg').textContent=ok?'The mode is correct. Now work out the probability.':'The mode is wrong; the correct answer is marked. Now work out the probability.'};
  $('#rk').onclick=e=>{const b=e.target.closest('[data-r]');if(!b||stage>3)return;const ok=b.dataset.r===c.risk;if(!ok)L.errs++;stage=4;
    $$('#rk .btn').forEach(x=>{x.disabled=true;if(x.dataset.r===c.risk)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    const f=$('#pfb');f.hidden=false;f.innerHTML=(ok?'<b>Correct.</b> ':'<b>Incorrect.</b> ')+c.ex+`<br><span class="note">All mistakes: ${L.errs}.</span>`;
    $('#pmsg').className='msg '+(ok?'ok':'err');$('#pmsg').textContent='Analysis finished. Try another case.';L.status('finished')};
  L.errs=0;L.status('filling in the pedigree');render();
}
const M={render(){},mount(root){
  root.innerHTML=L.bar('PEDIGREE ANALYSIS')+`<main class="lab" style="display:block"><div class="bg" aria-hidden="true">${L.BG}</div><div class="ped">
   <aside class="panel"><h3>Choose a case</h3><div class="cases" id="cases">${CASES.map((x,i)=>`<button class="btn" data-c="${i}">${i+1}</button>`).join('')}<button class="btn" id="rnd">Random</button></div>
    <h3>History</h3><div class="anam" id="anam"></div>
    <h3 style="margin-top:12px">Key</h3><div class="leg">
     <svg width="30" height="26"><rect x="3" y="3" width="20" height="20" fill="#fff" stroke="#ccc" stroke-width="2"/></svg><span>Male</span>
     <svg width="30" height="26"><circle cx="13" cy="13" r="10" fill="#fff" stroke="#ccc" stroke-width="2"/></svg><span>Female</span>
     <svg width="30" height="26"><rect x="3" y="3" width="20" height="20" fill="#ccc"/></svg><span>Affected (has the trait)</span>
     <svg width="30" height="26"><circle cx="13" cy="13" r="10" fill="#fff" stroke="#ccc" stroke-width="2"/><circle cx="13" cy="13" r="3.5" fill="#ccc"/></svg><span>Carrier (optional)</span>
     <svg width="30" height="26"><line x1="2" y1="24" x2="18" y2="8" stroke="#4c7dff" stroke-width="3"/></svg><span>Proband</span></div>
    <div class="row" style="margin-top:14px"><button class="btn pri" id="chk">Check the pedigree</button></div>
   </aside>
   <section><div class="board" id="board"></div><div class="msg" id="pmsg" role="status" aria-live="polite" style="margin:14px 0;max-width:none;text-align:start"></div><div class="panel qs" id="q" hidden></div></section>
  </div></main>`;
  $('#cases').onclick=e=>{const b=e.target.closest('[data-c]');if(b)load(+b.dataset.c)};
  $('#rnd').onclick=()=>load(Math.floor(Math.random()*CASES.length));
  const cyc=id=>{if(stage>=2)return;st[id]=st[id]==='h'?'a':st[id]==='a'?'c':'h';render()};
  $('#board').onclick=e=>{const g=e.target.closest('.p');if(g)cyc(g.dataset.id)};
  $('#board').onkeydown=e=>{const g=e.target.closest('.p');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const id=g.dataset.id;cyc(id);$(`.p[data-id="${id}"]`).focus()}};
  $('#chk').onclick=()=>{if(stage>=2)return;stage=1;const wrong=c.people.filter(q=>(st[q.id]==='a')!==(q.st==='a'));
    if(wrong.length){L.errs++;$('#pmsg').className='msg err';$('#pmsg').textContent=`Marked wrongly: ${wrong.map(q=>q.id).join(', ')} (outlined in red). Reread the history and correct them.`;render();return}
    stage=2;$('#pmsg').className='msg ok';$('#pmsg').textContent='The pedigree is correct. Now determine the mode of inheritance.';render()};
  L.mod=M;load(Math.floor(Math.random()*CASES.length));
}};
L.MODS.pedigree=M;
}
