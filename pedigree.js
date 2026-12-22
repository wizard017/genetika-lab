{
const L=LAB,$=L.$,$$=L.$$;
const TYPES={ad:'Аутосомды-доминантты',ar:'Аутосомды-рецессивті',xd:'X-хромосомамен тіркескен доминантты',xr:'X-хромосомамен тіркескен рецессивті',y:'Y-хромосомамен тіркескен (голандрлы)',mt:'Митохондриялық (аналық жолмен)'};
const RISK=[['0','0'],['1/4','1/4 (25%)'],['1/2','1/2 (50%)'],['3/4','3/4 (75%)'],['1','1 (100%)']];
const p=(id,g,x,sex,st)=>({id,g,x,sex,st});
const CASES=[
 {name:'Гемофилия',type:'xr',people:[p('I-1',1,1,'m','h'),p('I-2',1,2,'f','c'),p('II-1',2,0,'m','a'),p('II-2',2,1.5,'f','c'),p('II-3',2,2.5,'m','h'),p('II-4',2,3.6,'m','h'),p('III-1',3,1,'f','h'),p('III-2',3,2,'m','a'),p('III-3',3,3,'m','h')],
  couples:[['I-1','I-2'],['II-2','II-3']],kids:[[['I-1','I-2'],['II-1','II-2','II-4']],[['II-2','II-3'],['III-1','III-2','III-3']]],pro:'III-2',
  text:['Пробанд (III-2) — 8 жастағы ұл бала. Болмашы жарақаттан кейін ұзақ қан кетеді, буындарына қан құйылады; гемофилия анықталды.','Ата-анасы (II-2 мен II-3) сау. Әпкесі (III-1) мен інісі (III-3) сау.','Анасының ағасы (II-1) гемофилиямен ауырған, ал анасының інісі (II-4) сау. Атасы мен әжесі (I-1, I-2) сау.'],
  rq:'Пробандтың әпкесінің (III-1) гемофилия генін тасымалдаушы болу ықтималдығы қандай?',risk:'1/2',
  ex:'Ауру тек ер адамдарда кездеседі және сау анадан ұлға беріледі: бұл X-хромосомамен тіркескен рецессивті типке тән. Пробандтың анасы ауру ұл туғандықтан, міндетті түрде гетерозиготалы тасымалдаушы. Оның қызы X-хромосомасының бірін анасынан алады, сондықтан тасымалдаушы болу ықтималдығы 1/2.'},
 {name:'Фенилкетонурия',type:'ar',people:[p('I-1',1,.5,'m','h'),p('I-2',1,1.5,'f','h'),p('I-3',1,3.5,'m','h'),p('I-4',1,4.5,'f','h'),p('II-1',2,0,'f','h'),p('II-2',2,1.5,'m','h'),p('II-3',2,3,'f','h'),p('II-4',2,4.5,'m','a'),p('III-1',3,1.2,'m','h'),p('III-2',3,2.2,'f','a'),p('III-3',3,3.2,'f','h')],
  couples:[['I-1','I-2'],['I-3','I-4'],['II-2','II-3']],kids:[[['I-1','I-2'],['II-1','II-2']],[['I-3','I-4'],['II-3','II-4']],[['II-2','II-3'],['III-1','III-2','III-3']]],pro:'III-2',
  text:['Пробанд (III-2) — 1 жастағы қыз бала. Дамуы кешеуілдейді, терісі мен шашы ақшыл, денесінен «тышқан иісі» шығады; фенилкетонурия анықталды.','Ата-анасы (II-2 мен II-3) сау. Ағасы (III-1) мен сіңлісі (III-3) сау.','Анасының інісі (II-4) де фенилкетонуриямен ауырады. Әкесінің әпкесі (II-1) сау. Екі жақтағы ата-әжелері (I-1, I-2, I-3, I-4) сау.'],
  rq:'Пробандтың ата-анасының келесі баласының фенилкетонуриямен ауыру ықтималдығы қандай?',risk:'1/4',
  ex:'Сау ата-анадан ауру бала туған, ауру ұрпақтан ұрпаққа «секіріп» беріледі, ұлдар мен қыздар бірдей ауырады: бұл аутосомды-рецессивті типке тән. Ата-анасы гетерозиготалы тасымалдаушылар (Aa × Aa), сондықтан әр баланың ауыру ықтималдығы 1/4.'},
 {name:'Хантингтон хореясы',type:'ad',people:[p('I-1',1,1.5,'m','a'),p('I-2',1,2.5,'f','h'),p('II-1',2,0,'f','a'),p('II-2',2,1,'m','h'),p('II-3',2,2.3,'m','h'),p('II-4',2,3.5,'m','a'),p('II-5',2,4.5,'f','h'),p('III-1',3,0,'m','a'),p('III-2',3,1,'f','h'),p('III-3',3,3.5,'f','a'),p('III-4',3,4.5,'m','h')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-4','II-5']],kids:[[['I-1','I-2'],['II-1','II-3','II-4']],[['II-1','II-2'],['III-1','III-2']],[['II-4','II-5'],['III-3','III-4']]],pro:'III-3',
  text:['Пробанд (III-3) — 38 жастағы әйел. 35 жасынан бастап еріксіз қимылдар пайда болып, есте сақтау қабілеті төмендеген; Хантингтон хореясы анықталды.','Әкесі (II-4) де ауырады, анасы (II-5) сау. Інісі (III-4) әзірге сау.','Әкесінің әпкесі (II-1) ауырады, оның күйеуі (II-2) сау; олардың ұлы (III-1) ауырады, қызы (III-2) сау. Әкесінің інісі (II-3) сау. Атасы (I-1) осы аурумен ауырған, әжесі (I-2) сау.'],
  rq:'Пробандтың жұбайы сау. Олардың баласына ауру генінің берілу ықтималдығы қандай?',risk:'1/2',
  ex:'Ауру әр ұрпақта кездеседі, ер адамдар мен әйелдер бірдей ауырады, ауру әкеден ұлға да беріледі: бұл аутосомды-доминантты типке тән. Пробанд гетерозиготалы (Aa), жұбайы сау (aa), сондықтан әр баланың генді алу ықтималдығы 1/2.'},
 {name:'D дәруменіне төзімді рахит',type:'xd',people:[p('I-1',1,1.5,'m','a'),p('I-2',1,2.5,'f','h'),p('II-1',2,0,'f','a'),p('II-2',2,1.2,'m','h'),p('II-3',2,2.5,'f','a'),p('II-4',2,3.5,'m','h'),p('III-1',3,2.5,'m','a'),p('III-2',3,3.5,'f','h')],
  couples:[['I-1','I-2'],['II-3','II-4']],kids:[[['I-1','I-2'],['II-1','II-2','II-3']],[['II-3','II-4'],['III-1','III-2']]],pro:'III-1',
  text:['Пробанд (III-1) — 4 жастағы ұл бала. Аяқтары қисайған, бойы аласа, D дәруменімен емдеу көмектеспейді, қандағы фосфат деңгейі төмен.','Анасы (II-3) да осы аурумен ауырады, әкесі (II-4) сау. Әпкесі (III-2) сау.','Анасының әпкесі (II-1) ауырады, ал ағасы (II-2) сау. Атасы (I-1) ауырған, әжесі (I-2) сау.'],
  rq:'Ауру ер адамның (I-1) қыздарына ауру берілу ықтималдығы қандай?',risk:'1',
  ex:'Ауру әр ұрпақта кездеседі, ауру әкенің барлық қыздары ауырады, ал ұлдары сау: бұл X-хромосомамен тіркескен доминантты типке тән. Әке өзінің жалғыз X-хромосомасын барлық қызына береді, сондықтан ықтималдық 1 (100%), ал ұлдарына 0.'},
 {name:'Лебер нейропатиясы',type:'mt',people:[p('I-1',1,1.5,'m','h'),p('I-2',1,2.5,'f','a'),p('II-1',2,0,'m','a'),p('II-2',2,1,'f','h'),p('II-3',2,2.5,'f','a'),p('II-4',2,3.5,'m','h'),p('III-1',3,0,'f','h'),p('III-2',3,1,'m','h'),p('III-3',3,2.5,'m','a'),p('III-4',3,3.5,'f','a')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-3','II-4']],kids:[[['I-1','I-2'],['II-1','II-3']],[['II-1','II-2'],['III-1','III-2']],[['II-3','II-4'],['III-3','III-4']]],pro:'III-3',
  text:['Пробанд (III-3) — 20 жастағы жігіт. Екі көзінің көруі бірнеше айдың ішінде күрт төмендеген; Лебердің тұқым қуалайтын оптикалық нейропатиясы анықталды.','Анасы (II-3) мен қарындасы (III-4) ауырады, әкесі (II-4) сау.','Анасының ағасы (II-1) ауырады, бірақ оның әйелі (II-2) және балалары (III-1, III-2) сау. Әжесі (I-2) ауырған, атасы (I-1) сау.'],
  rq:'Ауру ер адамның (II-1) балаларына ауру берілу ықтималдығы қандай?',risk:'0',
  ex:'Ауру анадан барлық балаға беріледі, ал ауру әкеден балаларына берілмейді: бұл митохондриялық тұқым қуалауға тән. Митохондриялар зиготаға тек жұмыртқа жасушасы арқылы түседі, сондықтан ер адам митохондриялық ауруды балаларына бермейді.'},
 {name:'Құлақ қалқанының түктенуі',type:'y',people:[p('I-1',1,2,'m','a'),p('I-2',1,3,'f','h'),p('II-1',2,0,'m','a'),p('II-2',2,1,'f','h'),p('II-3',2,2.5,'f','h'),p('II-4',2,3.6,'m','a'),p('II-5',2,4.6,'f','h'),p('III-1',3,0,'m','a'),p('III-2',3,1,'f','h'),p('III-3',3,3.6,'m','a'),p('III-4',3,4.6,'f','h')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-4','II-5']],kids:[[['I-1','I-2'],['II-1','II-3','II-4']],[['II-1','II-2'],['III-1','III-2']],[['II-4','II-5'],['III-3','III-4']]],pro:'III-3',
  text:['Пробанд (III-3) — 25 жастағы жігіт, құлақ қалқанының жиегі қалың түктенген.','Бұл белгі әкесінде (II-4) бар; анасында (II-5) және әпкесінде (III-4) жоқ.','Атасында (I-1) белгі бар, әжесінде (I-2) жоқ. Әкесінің ағасында (II-1) және оның ұлында (III-1) белгі бар, ал әйелінде (II-2) және қызында (III-2) жоқ. Әкесінің әпкесінде (II-3) белгі жоқ.'],
  rq:'Пробандтың болашақ ұлына осы белгінің берілу ықтималдығы қандай?',risk:'1',
  ex:'Белгі тек ер адамдарда кездеседі және әкеден барлық ұлға беріледі, әйелдерде мүлде жоқ: бұл Y-хромосомамен тіркескен (голандрлы) типке тән. Ұл әкесінен Y-хромосоманы міндетті түрде алады, сондықтан ықтималдық 1 (100%).'}
];
let c,st,stage;
const X=x=>70+x*110,Yg=g=>60+(g-1)*150;
function board(){
  const pp=Object.fromEntries(c.people.map(q=>[q.id,q])),W=X(Math.max(...c.people.map(q=>q.x)))+90,H=Yg(3)+70;
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Шежіре"><g stroke="#1a1a1a" stroke-width="2.5" fill="none">`;
  for(const [a,b] of c.couples){const A=pp[a],B=pp[b];s+=`<line x1="${X(A.x)+22}" y1="${Yg(A.g)}" x2="${X(B.x)-22}" y2="${Yg(B.g)}"/>`}
  for(const [[a,b],kids] of c.kids){const A=pp[a],B=pp[b],mx=(X(A.x)+X(B.x))/2,y0=Yg(A.g),ys=y0+75,xs=kids.map(k=>X(pp[k].x));
    s+=`<line x1="${mx}" y1="${y0}" x2="${mx}" y2="${ys}"/><line x1="${Math.min(mx,...xs)}" y1="${ys}" x2="${Math.max(mx,...xs)}" y2="${ys}"/>`+xs.map(x=>`<line x1="${x}" y1="${ys}" x2="${x}" y2="${Yg(A.g+1)-22}"/>`).join('')}
  s+='</g>';
  ['I','II','III'].forEach((r,i)=>s+=`<text x="14" y="${Yg(i+1)+6}" font-size="18" font-weight="800" fill="#666">${r}</text>`);
  for(const q of c.people){const x=X(q.x),y=Yg(q.g),v=st[q.id],wrong=stage>0&&(v==='a')!==(q.st==='a');
    const fill=v==='a'?'#1a1a1a':'#fff',stroke=wrong?'#d32f2f':'#1a1a1a',sw=wrong?4:2.5;
    s+=`<g class="p" data-id="${q.id}" tabindex="0" role="button" aria-label="${q.id}: ${v==='a'?'ауру':v==='c'?'тасымалдаушы':'сау'}">`+(q.sex==='m'?`<rect class="shape" x="${x-20}" y="${y-20}" width="40" height="40" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`:`<circle class="shape" cx="${x}" cy="${y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`)+(v==='c'?`<circle cx="${x}" cy="${y}" r="6" fill="#1a1a1a"/>`:'')+`<text x="${x}" y="${y+40}" text-anchor="middle" font-size="13" font-weight="700" fill="#444">${q.id}</text></g>`;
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
  $('#pmsg').className='msg';$('#pmsg').textContent='Анамнезді оқып, ауру адамдардың белгісін басып бояңыз. Бір рет бассаңыз — ауру, екі рет — тасымалдаушы, үш рет — сау.';
  $('#q').innerHTML=`<h3>1. Тұқым қуалау типі қандай?</h3><div class="row" id="tq">${Object.entries(TYPES).map(([k,v])=>`<button class="btn" data-t="${k}">${v}</button>`).join('')}</div>
   <div id="rq" hidden><h3 style="margin-top:14px">2. ${c.rq}</h3><div class="row" id="rk">${RISK.map(([k,v])=>`<button class="btn" data-r="${k}">${v}</button>`).join('')}</div></div><div class="fb" id="pfb" hidden></div>`;
  $('#tq').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||stage>2)return;const ok=b.dataset.t===c.type;
    $$('#tq .btn').forEach(x=>{x.disabled=true;if(x.dataset.t===c.type)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    if(!ok)L.errs++;stage=3;$('#rq').hidden=false;
    $('#pmsg').className='msg '+(ok?'ok':'err');$('#pmsg').textContent=ok?'Тип дұрыс анықталды. Енді ықтималдықты есептеңіз.':'Тип қате анықталды. Дұрыс жауап белгіленді. Енді ықтималдықты есептеңіз.'};
  $('#rk').onclick=e=>{const b=e.target.closest('[data-r]');if(!b||stage>3)return;const ok=b.dataset.r===c.risk;if(!ok)L.errs++;stage=4;
    $$('#rk .btn').forEach(x=>{x.disabled=true;if(x.dataset.r===c.risk)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    const f=$('#pfb');f.hidden=false;f.innerHTML=(ok?'<b>Дұрыс.</b> ':'<b>Қате.</b> ')+c.ex+`<br><span class="note">Барлық қателер: ${L.errs}.</span>`;
    $('#pmsg').className='msg '+(ok?'ok':'err');$('#pmsg').textContent='Талдау аяқталды. Басқа жағдайды таңдап көріңіз.';L.status('аяқталды')};
  L.errs=0;L.status('шежірені толтыру');render();
}
const M={render(){},mount(root){
  root.innerHTML=L.bar('ГЕНЕАЛОГИЯЛЫҚ ӘДІС')+`<main class="lab" style="display:block"><div class="bg" aria-hidden="true">${L.BG}</div><div class="ped">
   <aside class="panel"><h3>Жағдайды таңдаңыз</h3><div class="cases" id="cases">${CASES.map((x,i)=>`<button class="btn" data-c="${i}">${i+1}</button>`).join('')}<button class="btn" id="rnd">Кездейсоқ</button></div>
    <h3>Анамнез</h3><div class="anam" id="anam"></div>
    <h3 style="margin-top:12px">Белгілер</h3><div class="leg">
     <svg width="30" height="26"><rect x="3" y="3" width="20" height="20" fill="#fff" stroke="#ccc" stroke-width="2"/></svg><span>Ер адам</span>
     <svg width="30" height="26"><circle cx="13" cy="13" r="10" fill="#fff" stroke="#ccc" stroke-width="2"/></svg><span>Әйел адам</span>
     <svg width="30" height="26"><rect x="3" y="3" width="20" height="20" fill="#ccc"/></svg><span>Ауру (белгісі бар)</span>
     <svg width="30" height="26"><circle cx="13" cy="13" r="10" fill="#fff" stroke="#ccc" stroke-width="2"/><circle cx="13" cy="13" r="3.5" fill="#ccc"/></svg><span>Тасымалдаушы (міндетті емес)</span>
     <svg width="30" height="26"><line x1="2" y1="24" x2="18" y2="8" stroke="#4c7dff" stroke-width="3"/></svg><span>Пробанд</span></div>
    <div class="row" style="margin-top:14px"><button class="btn pri" id="chk">Шежірені тексеру</button></div>
   </aside>
   <section><div class="board" id="board"></div><div class="msg" id="pmsg" role="status" aria-live="polite" style="margin:14px 0;max-width:none;text-align:start"></div><div class="panel qs" id="q" hidden></div></section>
  </div></main>`;
  $('#cases').onclick=e=>{const b=e.target.closest('[data-c]');if(b)load(+b.dataset.c)};
  $('#rnd').onclick=()=>load(Math.floor(Math.random()*CASES.length));
  const cyc=id=>{if(stage>=2)return;st[id]=st[id]==='h'?'a':st[id]==='a'?'c':'h';render()};
  $('#board').onclick=e=>{const g=e.target.closest('.p');if(g)cyc(g.dataset.id)};
  $('#board').onkeydown=e=>{const g=e.target.closest('.p');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const id=g.dataset.id;cyc(id);$(`.p[data-id="${id}"]`).focus()}};
  $('#chk').onclick=()=>{if(stage>=2)return;stage=1;const wrong=c.people.filter(q=>(st[q.id]==='a')!==(q.st==='a'));
    if(wrong.length){L.errs++;$('#pmsg').className='msg err';$('#pmsg').textContent=`Қате белгіленгендер: ${wrong.map(q=>q.id).join(', ')} (қызыл жиекпен көрсетілді). Анамнезді қайта оқып, түзетіңіз.`;render();return}
    stage=2;$('#pmsg').className='msg ok';$('#pmsg').textContent='Шежіре дұрыс толтырылды. Енді тұқым қуалау типін анықтаңыз.';render()};
  L.mod=M;load(Math.floor(Math.random()*CASES.length));
}};
L.MODS.pedigree=M;
}
