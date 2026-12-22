{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
const COL={r:'#ff4b4b',g:'#45ff7a',y:'#ffe14a'},CN={r:'қызыл',g:'жасыл',y:'сары'};
const pl=p=>['r','g','y'].filter(c=>p[c]!=null&&(c!=='y'||p.y)).map(c=>`${p[c]} ${CN[c]}`).join(' · ');
const key=p=>`${p.r}-${p.g}-${p.y||0}`;
const CASES=[
 {who:'Жүкті әйел, 39 жаста, 16 апта',info:'Ультрадыбыстық зерттеуде ұрықтың желке аймағы қалыңдаған. Амниоцентез жасалды, жедел нәтиже керек. Амниоциттерді өсірудің қажеті жоқ: интерфазалық ядролар зерттеледі.',
  probes:'Қызыл зонд: 21-хромосома · Жасыл зонд: 13-хромосома',lab:['ЗОНД','21 / 13'],truth:{r:3,g:2},opts:[{r:2,g:2},{r:3,g:2},{r:2,g:3},{r:2,g:1}],
  concl:['21-хромосома бойынша трисомия (Даун синдромы)','13-хромосома бойынша трисомия (Патау синдромы)','Қалыпты нәтиже: екі хромосоманың да екі көшірмесі бар'],ok:0,
  ex:'Ядролардың басым бөлігінде 3 қызыл және 2 жасыл сигнал бар: 21-хромосоманың үш көшірмесі. Бұл Даун синдромына сәйкес келеді. Жедел нәтижені әдетте толық кариотиптеумен растайды.'},
 {who:'Жүкті әйел, 31 жаста, 17 апта',info:'Скринингтік қан анализінде қауіп жоғары шықты. Амниоцентез жасалды, жедел нәтиже керек. Интерфазалық ядролар зерттеледі.',
  probes:'Қызыл зонд: 21-хромосома · Жасыл зонд: 13-хромосома',lab:['ЗОНД','21 / 13'],truth:{r:2,g:2},opts:[{r:2,g:2},{r:3,g:2},{r:2,g:3},{r:2,g:1}],
  concl:['21-хромосома бойынша трисомия (Даун синдромы)','13-хромосома бойынша трисомия (Патау синдромы)','Қалыпты нәтиже: екі хромосоманың да екі көшірмесі бар'],ok:2,
  ex:'Ядролардың басым бөлігінде 2 қызыл және 2 жасыл сигнал бар. Бір сигнал кем көрінетін жалғыз-жарым ядролар сигналдардың қабаттасуынан болады, оларға қарап қорытынды жасалмайды.'},
 {who:'Ер, 24 жаста',info:'Бедеулікке шағымданады, бойы ұзын, аталық бездері кішірейген. Шеткергі қан лимфоциттерінің ядролары зерттеледі.',
  probes:'Жасыл зонд: X-хромосома · Қызыл зонд: Y-хромосома',lab:['ЗОНД','X / Y'],truth:{r:1,g:2},opts:[{r:1,g:1},{r:1,g:2},{r:0,g:1},{r:0,g:2}],
  concl:['47,XXY: Клайнфельтер синдромы','46,XY: қалыпты ер кариотипі','45,X: Тернер синдромы'],ok:0,
  ex:'Ядроларда 2 жасыл (X) және 1 қызыл (Y) сигнал бар, яғни жыныс хромосомалары XXY. Бұл Клайнфельтер синдромына сәйкес келеді.'},
 {who:'Ұл бала, 1 айлық',info:'Жүректің туа біткен ақауы (Фалло тетрадасы), гипокальциемиядан құрысу болған, рентгенде айырша без көлеңкесі көрінбейді.',
  probes:'Қызыл зонд: 22q11.2 аймағы · Жасыл зонд: 22q13 бақылау аймағы',lab:['ЗОНД','22q11.2'],truth:{r:1,g:2},opts:[{r:2,g:2},{r:1,g:2},{r:0,g:2},{r:2,g:1}],
  concl:['22q11.2 аймағының микроделециясы (ДиДжордж синдромы)','Микроделеция жоқ, қалыпты нәтиже','22-хромосома бойынша моносомия'],ok:0,
  ex:'Бақылау зонды 2 сигнал береді, яғни 22-хромосоманың екеуі де бар. Ал 22q11.2 аймағының сигналы біреу ғана: бір хромосомада осы аймақ жоқ. Мұндай микроделецияны кәдімгі кариотиптеу көрмейді, флуоресценттік in situ гибридизацияның басты артықшылығы осында.'},
 {who:'Ер, 45 жаста',info:'Әлсіздік, тершеңдік, көкбауыр ұлғайған. Қанда лейкоциттер өте көп, гранулоциттердің барлық жетілу сатысы кездеседі. Сүйек кемігі жасушалары зерттеледі.',
  probes:'Жасыл зонд: BCR гені (22-хромосома) · Қызыл зонд: ABL1 гені (9-хромосома)',lab:['ЗОНД','BCR/ABL1'],truth:{r:1,g:1,y:2},opts:[{r:2,g:2,y:0},{r:1,g:1,y:2},{r:1,g:2,y:1},{r:2,g:1,y:1}],
  concl:['BCR-ABL1 қосылмалы гені анықталды: филадельфия хромосомасы, созылмалы миелолейкоз','Қосылмалы ген жоқ, қалыпты нәтиже','Тек ABL1 генінің делециясы'],ok:0,
  ex:'Қалыпты ядрода 2 қызыл және 2 жасыл сигнал бөлек жатады. Мұнда 1 қызыл, 1 жасыл және 2 сары (қосылған) сигнал бар: 9 және 22-хромосомалар арасында транслокация болып, BCR-ABL1 қосылмалы гені түзілген. Бұл созылмалы миелолейкозға тән.'}
];
const STEPS=['Препаратты пепсинмен өңдеу','Спирттер қатарында сусыздандыру (70%, 85%, 100%)','Зондты тамызу','Жабын шынымен жабу','Гибридизаторда денатурация (75 °C) және гибридизация (37 °C)','Байланыспаған зондты жуу (72 °C)','Ядроларды көк флуоресценттік бояғышпен бояу','Флуоресценттік микроскопта сигналдарды санау','Қорытынды жасау'];
let s,cs,field=[],chan={b:1,r:1,g:1},size=500,selN=null;
const next=()=>'Келесі қадам: '+LAB.lc(STEPS[Math.min(s.k,8)])+'.';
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
  st.innerHTML=s.inH?'ПРЕПАРАТ ГИБРИДИЗАТОРДА':L.wrap(slideSvg(),['Бекітілген жасушалар бар шыны','Пепсинмен өңделген','Сусыздандырылған','Зонд тамызылды','Жабын шынымен жабылған','Гибридизация аяқталды','Жуылған','Ядролар боялған','Ядролар боялған'][s.k]);
  st.setAttribute('aria-label','Заттық шыны');
  $('#card-hyb').classList.toggle('glow',!!s.inH);
  L.hilite();
  if(!L.busy)L.status(s.k>=8?'қорытынды':s.k===7?'препарат дайын':'әрекетіңізді күтуде');
 },
 act(a,b){
  if(L.busy)return L.msg('Күте тұрыңыз, процесс жүріп жатыр…');
  if(a===b)return;const k=s.k;
  if(a==='giemsa')return L.err('Гимза бояуы жарық микроскопына арналған. Флуоресценттік in situ гибридизацияда ядролар көк флуоресценттік бояғышпен (диамидинофенилиндол) боялады.');
  if(a==='colchicine')return L.err('Колхицин метафазалық препарат дайындағанда керек. Бұл зерттеуде интерфазалық ядроларға қараймыз, жасушаларды өсіріп, бөлінуін тоқтатудың қажеті жоқ.');
  const once=(need,txt)=>k<need?L.err(txt+' '+next()):k>need?L.msg('Бұл қадам орындалған. '+next()):null;
  switch(a+'>'+b){
  case 'pepsin>sample': if(k!==0)return L.msg('Препарат пепсинмен өңделген. '+next());
    L.msg('Пепсин ерітіндісі тамызылды…');return L.later(1500,'өңделуде',()=>{s.k=1;L.msg('Пепсин цитоплазма мен белоктардың қалдығын ыдыратты, енді зонд ядроға оңай енеді. Препаратты спирттер қатарында сусыздандырыңыз.','ok')});
  case 'ethanol>sample': {const e=once(1,'Алдымен пепсинмен өңдеу керек: әйтпесе цитоплазма зондтың енуіне кедергі жасайды.');if(e!==null)return e;
    L.msg('Препарат 70%, 85% және 100% этанолда кезекпен ұсталуда…');return L.later(1800,'сусыздандыру',()=>{s.k=2;L.msg('Препарат сусызданып, кептірілді. Енді флуоресценттік зондты тамызыңыз.','ok')})}
  case 'probe>sample': {const e=once(2,'Зондты дайындалмаған препаратқа тамызбаймыз.');if(e!==null)return e;
    s.k=3;return L.msg('Зонд тамызылды. Ол флуорохроммен белгіленген, жарықта өшіп қалады, сондықтан әрі қарай жұмысты қараңғылау жерде жүргіземіз. Енді жабын шынымен жабыңыз.','ok')}
  case 'cover>sample': {const e=once(3,'Жабын шыныны зонд тамызылғаннан кейін қоямыз.');if(e!==null)return e;
    s.k=4;return L.msg('Препарат жабын шынымен жабылып, шеттері желіммен бітелді. Енді оны гибридизаторға қойыңыз.','ok')}
  case 'sample>hyb':
    if(k<3)return L.err('Препаратта әлі зонд жоқ. '+next());
    if(k===3)return L.err('Жабын шынысыз зонд кеуіп кетеді. Алдымен жабын шынымен жабыңыз.');
    if(k>4)return L.msg('Гибридизация аяқталған. '+next());
    s.inH=1;$('#aDisp').textContent='75 °C';$('#aLed').setAttribute('fill','#ff9a5c');
    L.msg('Денатурация: 75 °C-та препараттың да, зондтың да қос тізбегі ажырауда…');
    L.mol.fish('den',4400);return L.later(4400,'денатурация',()=>{$('#aDisp').textContent='37 °C';$('#aLed').setAttribute('fill','#5fd49c');L.msg('Гибридизация: 37 °C-та зонд комплементарлы аймаққа қосылуда (түні бойы, уақыт жеделдетілген)…');
      L.mol.fish('hyb',6000);L.later(6000,'гибридизация',()=>{s.inH=0;s.k=5;$('#aDisp').textContent='ДАЙЫН';$('#aLed').setAttribute('fill','#59616c');L.msg('Гибридизация аяқталды. Жабын шыныны алып, байланыспаған зондты жуыңыз.','ok')})});
  case 'wash>sample': {const e=once(5,k<4?'Жуатын ештеңе жоқ: зонд әлі гибридизацияланбаған.':'Алдымен гибридизация жүргізу керек.');if(e!==null)return e;
    L.msg('Препарат 72 °C-тағы жуу ерітіндісінде шайылуда…');L.mol.fish('wash',5200,1350);return L.later(5200,'жуылуда',()=>{s.k=6;L.msg('Байланыспаған зонд жуылды, фон таза болады. Енді ядроларды көк флуоресценттік бояғышпен бояңыз.','ok')})}
  case 'dapi>sample': {const e=once(6,'Байланыспаған зонд жуылмаса, фон жарқырап, сигналдарды ажырату мүмкін болмайды.');if(e!==null)return e;
    s.k=7;return L.msg('Ядролар диамидинофенилиндолмен көк түске боялды. Препаратты флуоресценттік микроскопқа апарыңыз.','ok')}
  case 'sample>scope':
    if(k<7)return L.err(k<6?'Препарат әлі дайын емес. '+next():'Ядролар боялмаса, сигналдардың қай ядроға жататынын анықтау мүмкін емес. '+next());
    return openScope();
  default: return L.err('Бұл әрекет хаттамада жоқ. '+next());
  }
 },
 reset(){
  L.resetCore();cs=L.pick(CASES);s={k:0,rec:[]};
  L.patient({...cs,task:cs.probes});
  L.closeModal();L.msg('Бастау үшін пепсинді ортадағы заттық шыныға сүйреңіз.');M.render();
 },
 mount(root){
  L.shell(root,{title:'ФЛУОРЕСЦЕНТТІК IN SITU ГИБРИДИЗАЦИЯ',reset:M.reset});
  L.tray([
   {id:'pepsin',lab:'Пепсин',svg:L.bottle('white','white',['PEPSIN'])},
   {id:'ethanol',lab:'Этанол қатары',svg:`<svg viewBox="0 0 80 120">${[0,1,2].map(i=>`<g transform="translate(${4+i*25} ${18+i*6})"><rect x="2" y="0" width="18" height="10" rx="2" fill="#2e7de0"/><rect x="0" y="9" width="22" height="80" rx="4" fill="url(#gWhite)"/><text x="11" y="56" text-anchor="middle" font-size="8" font-weight="800" fill="#2e7de0">${[70,85,100][i]}</text></g>`).join('')}</svg>`},
   {id:'probe',lab:'Флуоресценттік зонд',svg:L.eppi('#ff6b6b')},
   {id:'cover',lab:'Жабын шыны',svg:`<svg viewBox="0 0 80 120"><g transform="rotate(-20 40 60)"><rect x="14" y="30" width="52" height="52" rx="2" fill="rgba(220,240,250,.25)" stroke="#e8f4ff" stroke-width="1.5"/><rect x="18" y="34" width="8" height="44" fill="#fff" opacity=".3"/></g></svg>`},
   {id:'wash',lab:'Жуу ерітіндісі, 72 °C',svg:L.bottle('white','blue',['ЖУУ','72 °C'],'#2e7de0')},
   {id:'dapi',lab:'Ядро бояғышы (диамидинофенилиндол)',svg:L.bottle('amber','black',['ЯДРО','БОЯҒЫШЫ'],'#1f3fb0')},
   {id:'giemsa',lab:'Гимза бояуы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')},
   {id:'colchicine',lab:'Колхицин',svg:L.bottle('amber','red',['COLCHI-','CINE'])}
  ]);
  L.apps([{id:'hyb',lab:'Гибридизатор',svg:L.ampSvg},{id:'scope',lab:'Флуоресценттік микроскоп',svg:L.scopeSvg.replace('#f3f1d6','#7d8bff')}]);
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
  $('#fcnt').innerHTML=`Бағаланған ядро: <b>${scored()}</b> / 20`;
  $$('#pats .btn').forEach(b=>b.disabled=!selN||s.k>=8);
}
function openScope(){
  if(s.scope){$('#modal').hidden=false;L.status('микроскоппен жұмыс');requestAnimationFrame(draw);return}
  s.scope=1;makeField();L.status('микроскоппен жұмыс');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Флуоресценттік микроскоп өрісі"></canvas></div><div>
   <h2>Флуоресценттік микроскоп</h2>
   <p class="note">${cs.probes}</p>
   <div class="row mag" id="filt"><button class="btn" data-f="all" aria-pressed="true">Біріктірілген</button><button class="btn" data-f="b" aria-pressed="false">Көк сүзгі</button><button class="btn" data-f="r" aria-pressed="false">Қызыл сүзгі</button><button class="btn" data-f="g" aria-pressed="false">Жасыл сүзгі</button></div>
   <p class="stat">Толық көрінетін, бір-біріне жабыспаған ядроны басыңыз да, ондағы сигналдар санына сәйкес нұсқаны таңдаңыз.${cs.truth.y?' Қызыл мен жасыл сигнал бір-біріне қабаттасса, сары болып көрінеді.':''}</p>
   <div class="row" id="pats">${cs.opts.map((o,i)=>`<button class="btn" data-p="${i}" disabled>${pl(o)}</button>`).join('')}</div>
   <p class="stat" id="fcnt"></p>
   <div class="row"><button class="btn pri" id="nextF">Келесі өріс</button><button class="btn" id="close">Үстелге оралу</button></div>
   <div id="fres" hidden></div>
  </div></div>`);
  new ResizeObserver(draw).observe($('#cv'));
  $('#close').onclick=L.closeModal;
  $('#filt').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;chan=f==='all'?{b:1,r:1,g:1}:{b:f==='b',r:f==='r',g:f==='g'};$$('#filt .btn').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
  $('#cv').onclick=e=>{if(s.k>=8)return;const b=$('#cv').getBoundingClientRect(),k=size/560,x=(e.clientX-b.left-size/2)/k,y=(e.clientY-b.top-size/2)/k;
    const n=field.find(n=>{const dx=x-n.x,dy=y-n.y,co=Math.cos(-n.rot),si=Math.sin(-n.rot),u=dx*co-dy*si,v=dx*si+dy*co;return (u/(n.rx+6))**2+(v/(n.ry+6))**2<=1});
    if(!n){selN=null;draw();return upd()}
    if(n.edge){selN=null;draw();upd();return $('#fcnt').innerHTML='Бұл ядро өрістің шетінде, толық көрінбейді. Оны бағаламаймыз.'}
    selN=n;draw();upd()};
  $('#pats').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!selN)return;const o=cs.opts[+b.dataset.p];
    if(selN.rec)s.rec=s.rec.filter(x=>x.n!==selN);selN.rec=o;s.rec.push({n:selN,o,ok:key(o)===key(selN.pat)});selN=null;draw();upd();
    if(scored()>=20)finish()};
  $('#nextF').onclick=()=>{makeField();draw();upd()};
  upd();L.msg('Препарат флуоресценттік микроскоп үстелінде.','ok');
}
function finish(){
  s.k=8;M.render();upd();
  const tally={};s.rec.forEach(x=>{tally[key(x.o)]=(tally[key(x.o)]||0)+1});
  const acc=s.rec.filter(x=>x.ok).length,f=$('#fres');f.hidden=false;
  f.innerHTML=`<h3 style="margin-top:18px">Сигналдардың таралуы (${scored()} ядро)</h3><div style="margin:8px 0">${cs.opts.map(o=>{const n=tally[key(o)]||0,p=Math.round(n/scored()*100);return `<div class="row" style="gap:10px;margin:6px 0"><span style="width:240px">${pl(o)}</span><div style="flex:1;height:14px;background:rgba(255,255,255,.06);border-radius:7px;overflow:hidden"><div style="width:${p}%;height:100%;background:var(--acc)"></div></div><b style="width:46px;text-align:right;font-variant-numeric:tabular-nums">${p}%</b></div>`}).join('')}</div>
   <p class="note">Дұрыс бағаланған ядролар: ${acc} / ${scored()}.</p>
   <h3>Қорытынды</h3><div class="row" id="conc">${cs.concl.map((c,i)=>`<button class="btn" data-c="${i}">${c}</button>`).join('')}</div><div class="fb" id="cfb" hidden></div>`;
  $('#conc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const ok=+b.dataset.c===cs.ok,fb=$('#cfb');fb.hidden=false;
    fb.innerHTML=(ok?'<b>Дұрыс.</b> ':'<b>Қате.</b> ')+cs.ex+`<br><span class="note">Дайындық кезіндегі қателер: ${L.errs}.</span>`;
    $$('#conc .btn').forEach(x=>{x.disabled=true;if(+x.dataset.c===cs.ok)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Жұмыс аяқталды. Қорытынды дұрыс.':'Жұмыс аяқталды. Түсіндірмені оқып шығыңыз.',ok?'ok':'err')};
}
L.MODS.fish=M;L._f={get cs(){return cs},get field(){return field}};
}
