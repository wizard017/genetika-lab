{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
const COL={r:'#ff4b4b',g:'#45ff7a',y:'#ffe14a'},CN={r:'красный',g:'зелёный',y:'жёлтый'};
const pl=p=>['r','g','y'].filter(c=>p[c]!=null&&(c!=='y'||p.y)).map(c=>`${p[c]} ${CN[c]}`).join(' · ');
const key=p=>`${p.r}-${p.g}-${p.y||0}`;
const CASES=[
 {who:'Беременная, 39 лет, 16 недель',info:'На УЗИ утолщена шейная зона плода. Проведён амниоцентез, нужен срочный результат. Культивировать амниоциты не нужно: исследуются интерфазные ядра.',
  probes:'Красный зонд: 21-я хромосома · Зелёный зонд: 13-я хромосома',lab:['ЗОНД','21 / 13'],truth:{r:3,g:2},opts:[{r:2,g:2},{r:3,g:2},{r:2,g:3},{r:2,g:1}],
  concl:['Трисомия по 21-й хромосоме (синдром Дауна)','Трисомия по 13-й хромосоме (синдром Патау)','Нормальный результат: по две копии обеих хромосом'],ok:0,
  ex:'В большинстве ядер 3 красных и 2 зелёных сигнала: три копии 21-й хромосомы. Это соответствует синдрому Дауна. Экспресс-результат обычно подтверждают полным кариотипированием.'},
 {who:'Беременная, 31 год, 17 недель',info:'Скрининговый анализ крови показал высокий риск. Проведён амниоцентез, нужен срочный результат. Исследуются интерфазные ядра.',
  probes:'Красный зонд: 21-я хромосома · Зелёный зонд: 13-я хромосома',lab:['ЗОНД','21 / 13'],truth:{r:2,g:2},opts:[{r:2,g:2},{r:3,g:2},{r:2,g:3},{r:2,g:1}],
  concl:['Трисомия по 21-й хромосоме (синдром Дауна)','Трисомия по 13-й хромосоме (синдром Патау)','Нормальный результат: по две копии обеих хромосом'],ok:2,
  ex:'В большинстве ядер 2 красных и 2 зелёных сигнала. Единичные ядра с одним сигналом меньше возникают из-за наложения сигналов, по ним заключение не делают.'},
 {who:'Мужчина, 24 года',info:'Жалуется на бесплодие, высокий рост, яички уменьшены. Исследуются ядра лимфоцитов периферической крови.',
  probes:'Зелёный зонд: X-хромосома · Красный зонд: Y-хромосома',lab:['ЗОНД','X / Y'],truth:{r:1,g:2},opts:[{r:1,g:1},{r:1,g:2},{r:0,g:1},{r:0,g:2}],
  concl:['47,XXY: синдром Клайнфельтера','46,XY: нормальный мужской кариотип','45,X: синдром Тернера'],ok:0,
  ex:'В ядрах 2 зелёных (X) и 1 красный (Y) сигнал, то есть половые хромосомы XXY. Это соответствует синдрому Клайнфельтера.'},
 {who:'Мальчик, 1 месяц',info:'Врождённый порок сердца (тетрада Фалло), судороги из-за гипокальциемии, на рентгене не видна тень вилочковой железы.',
  probes:'Красный зонд: область 22q11.2 · Зелёный зонд: контрольная область 22q13',lab:['ЗОНД','22q11.2'],truth:{r:1,g:2},opts:[{r:2,g:2},{r:1,g:2},{r:0,g:2},{r:2,g:1}],
  concl:['Микроделеция области 22q11.2 (синдром Ди Джорджи)','Микроделеции нет, нормальный результат','Моносомия по 22-й хромосоме'],ok:0,
  ex:'Контрольный зонд даёт 2 сигнала, то есть обе 22-е хромосомы на месте. А сигнал области 22q11.2 только один: на одной хромосоме эта область отсутствует. Обычное кариотипирование такую микроделецию не видит, и в этом главное преимущество флуоресцентной гибридизации in situ.'},
 {who:'Мужчина, 45 лет',info:'Слабость, потливость, увеличена селезёнка. В крови очень много лейкоцитов, встречаются все стадии созревания гранулоцитов. Исследуются клетки костного мозга.',
  probes:'Зелёный зонд: ген BCR (22-я хромосома) · Красный зонд: ген ABL1 (9-я хромосома)',lab:['ЗОНД','BCR/ABL1'],truth:{r:1,g:1,y:2},opts:[{r:2,g:2,y:0},{r:1,g:1,y:2},{r:1,g:2,y:1},{r:2,g:1,y:1}],
  concl:['Выявлен химерный ген BCR-ABL1: филадельфийская хромосома, хронический миелолейкоз','Химерного гена нет, нормальный результат','Только делеция гена ABL1'],ok:0,
  ex:'В нормальном ядре 2 красных и 2 зелёных сигнала лежат отдельно. Здесь 1 красный, 1 зелёный и 2 жёлтых (слитых) сигнала: между 9-й и 22-й хромосомами произошла транслокация и образовался химерный ген BCR-ABL1. Это характерно для хронического миелолейкоза.'}
];
const STEPS=['Обработать препарат пепсином','Обезводить в серии спиртов (70%, 85%, 100%)','Нанести зонд','Накрыть покровным стеклом','Денатурация (75 °C) и гибридизация (37 °C) в гибридизаторе','Отмыть несвязавшийся зонд (72 °C)','Окрасить ядра синим флуоресцентным красителем','Подсчитать сигналы под флуоресцентным микроскопом','Сделать заключение'];
let s,cs,field=[],chan={b:1,r:1,g:1},size=500,selN=null;
const next=()=>'Следующий шаг: '+LAB.lc(STEPS[Math.min(s.k,8)])+'.';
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
  st.innerHTML=s.inH?'ПРЕПАРАТ В ГИБРИДИЗАТОРЕ':L.wrap(slideSvg(),['Стекло с фиксированными клетками','Обработан пепсином','Обезвожен','Зонд нанесён','Накрыт покровным стеклом','Гибридизация завершена','Отмыт','Ядра окрашены','Ядра окрашены'][s.k]);
  st.setAttribute('aria-label','Предметное стекло');
  $('#card-hyb').classList.toggle('glow',!!s.inH);
  L.hilite();
  if(!L.busy)L.status(s.k>=8?'заключение':s.k===7?'препарат готов':'ожидает действия');
 },
 act(a,b){
  if(L.busy)return L.msg('Подождите, идёт процесс…');
  if(a===b)return;const k=s.k;
  if(a==='giemsa')return L.err('Краска Гимзы предназначена для светового микроскопа. При флуоресцентной гибридизации in situ ядра окрашивают синим флуоресцентным красителем (DAPI).');
  if(a==='colchicine')return L.err('Колхицин нужен при приготовлении метафазных препаратов. В этом исследовании мы смотрим интерфазные ядра, культивировать клетки и останавливать деление не нужно.');
  const once=(need,txt)=>k<need?L.err(txt+' '+next()):k>need?L.msg('Этот шаг уже выполнен. '+next()):null;
  switch(a+'>'+b){
  case 'pepsin>sample': if(k!==0)return L.msg('Препарат уже обработан пепсином. '+next());
    L.msg('Нанесён раствор пепсина…');return L.later(1500,'обработка',()=>{s.k=1;L.msg('Пепсин расщепил остатки цитоплазмы и белков, теперь зонд легко проникнет в ядро. Обезводьте препарат в серии спиртов.','ok')});
  case 'ethanol>sample': {const e=once(1,'Сначала нужна обработка пепсином: иначе цитоплазма помешает проникновению зонда.');if(e!==null)return e;
    L.msg('Препарат последовательно выдерживается в 70%, 85% и 100% этаноле…');return L.later(1800,'обезвоживание',()=>{s.k=2;L.msg('Препарат обезвожен и высушен. Теперь нанесите флуоресцентный зонд.','ok')})}
  case 'probe>sample': {const e=once(2,'Зонд не наносят на неподготовленный препарат.');if(e!==null)return e;
    s.k=3;return L.msg('Зонд нанесён. Он помечен флуорохромом и выгорает на свету, поэтому дальше работаем в затемнённом месте. Теперь накройте покровным стеклом.','ok')}
  case 'cover>sample': {const e=once(3,'Покровное стекло кладут после нанесения зонда.');if(e!==null)return e;
    s.k=4;return L.msg('Препарат накрыт покровным стеклом, края заклеены. Теперь поставьте его в гибридизатор.','ok')}
  case 'sample>hyb':
    if(k<3)return L.err('На препарате ещё нет зонда. '+next());
    if(k===3)return L.err('Без покровного стекла зонд высохнет. Сначала накройте покровным стеклом.');
    if(k>4)return L.msg('Гибридизация уже завершена. '+next());
    s.inH=1;$('#aDisp').textContent='75 °C';$('#aLed').setAttribute('fill','#ff9a5c');
    L.msg('Денатурация: при 75 °C двойные цепи и препарата, и зонда расходятся…');
    L.mol.fish('den',4400);return L.later(4400,'денатурация',()=>{$('#aDisp').textContent='37 °C';$('#aLed').setAttribute('fill','#5fd49c');L.msg('Гибридизация: при 37 °C зонд присоединяется к комплементарному участку (всю ночь, время ускорено)…');
      L.mol.fish('hyb',6000);L.later(6000,'гибридизация',()=>{s.inH=0;s.k=5;$('#aDisp').textContent='ГОТОВ';$('#aLed').setAttribute('fill','#59616c');L.msg('Гибридизация завершена. Снимите покровное стекло и отмойте несвязавшийся зонд.','ok')})});
  case 'wash>sample': {const e=once(5,k<4?'Отмывать нечего: зонд ещё не гибридизован.':'Сначала нужно провести гибридизацию.');if(e!==null)return e;
    L.msg('Препарат промывается в растворе при 72 °C…');L.mol.fish('wash',5200,1350);return L.later(5200,'отмывка',()=>{s.k=6;L.msg('Несвязавшийся зонд отмыт, фон будет чистым. Теперь окрасьте ядра синим флуоресцентным красителем.','ok')})}
  case 'dapi>sample': {const e=once(6,'Если не отмыть несвязавшийся зонд, фон будет светиться и сигналы различить не удастся.');if(e!==null)return e;
    s.k=7;return L.msg('Ядра окрашены DAPI в синий цвет. Перенесите препарат к флуоресцентному микроскопу.','ok')}
  case 'sample>scope':
    if(k<7)return L.err(k<6?'Препарат ещё не готов. '+next():'Если ядра не окрашены, нельзя понять, к какому ядру относятся сигналы. '+next());
    return openScope();
  default: return L.err('Такого действия нет в протоколе. '+next());
  }
 },
 reset(){
  L.resetCore();cs=L.pick(CASES);s={k:0,rec:[]};
  L.patient({...cs,task:cs.probes});
  L.closeModal();L.msg('Для начала перетащите пепсин к предметному стеклу в центре.');M.render();
 },
 mount(root){
  L.shell(root,{title:'ФЛУОРЕСЦЕНТНАЯ ГИБРИДИЗАЦИЯ IN SITU',reset:M.reset});
  L.tray([
   {id:'pepsin',lab:'Пепсин',svg:L.bottle('white','white',['PEPSIN'])},
   {id:'ethanol',lab:'Серия спиртов',svg:`<svg viewBox="0 0 80 120">${[0,1,2].map(i=>`<g transform="translate(${4+i*25} ${18+i*6})"><rect x="2" y="0" width="18" height="10" rx="2" fill="#2e7de0"/><rect x="0" y="9" width="22" height="80" rx="4" fill="url(#gWhite)"/><text x="11" y="56" text-anchor="middle" font-size="8" font-weight="800" fill="#2e7de0">${[70,85,100][i]}</text></g>`).join('')}</svg>`},
   {id:'probe',lab:'Флуоресцентный зонд',svg:L.eppi('#ff6b6b')},
   {id:'cover',lab:'Покровное стекло',svg:`<svg viewBox="0 0 80 120"><g transform="rotate(-20 40 60)"><rect x="14" y="30" width="52" height="52" rx="2" fill="rgba(220,240,250,.25)" stroke="#e8f4ff" stroke-width="1.5"/><rect x="18" y="34" width="8" height="44" fill="#fff" opacity=".3"/></g></svg>`},
   {id:'wash',lab:'Промывочный раствор, 72 °C',svg:L.bottle('white','blue',['ОТМЫВКА','72 °C'],'#2e7de0')},
   {id:'dapi',lab:'Ядерный краситель (DAPI)',svg:L.bottle('amber','black',['ЯДЕРНЫЙ','КРАСИТЕЛЬ'],'#1f3fb0')},
   {id:'giemsa',lab:'Краска Гимзы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')},
   {id:'colchicine',lab:'Колхицин',svg:L.bottle('amber','red',['COLCHI-','CINE'])}
  ]);
  L.apps([{id:'hyb',lab:'Гибридизатор',svg:L.ampSvg},{id:'scope',lab:'Флуоресцентный микроскоп',svg:L.scopeSvg.replace('#f3f1d6','#7d8bff')}]);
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
  $('#fcnt').innerHTML=`Оценено ядер: <b>${scored()}</b> / 20`;
  $$('#pats .btn').forEach(b=>b.disabled=!selN||s.k>=8);
}
function openScope(){
  if(s.scope){$('#modal').hidden=false;L.status('работа с микроскопом');requestAnimationFrame(draw);return}
  s.scope=1;makeField();L.status('работа с микроскопом');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Поле флуоресцентного микроскопа"></canvas></div><div>
   <h2>Флуоресцентный микроскоп</h2>
   <p class="note">${cs.probes}</p>
   <div class="row mag" id="filt"><button class="btn" data-f="all" aria-pressed="true">Совмещённый</button><button class="btn" data-f="b" aria-pressed="false">Синий фильтр</button><button class="btn" data-f="r" aria-pressed="false">Красный фильтр</button><button class="btn" data-f="g" aria-pressed="false">Зелёный фильтр</button></div>
   <p class="stat">Нажмите на полностью видимое ядро, не слипшееся с другими, и выберите вариант, соответствующий числу сигналов в нём.${cs.truth.y?' Если красный и зелёный сигналы накладываются, они выглядят жёлтыми.':''}</p>
   <div class="row" id="pats">${cs.opts.map((o,i)=>`<button class="btn" data-p="${i}" disabled>${pl(o)}</button>`).join('')}</div>
   <p class="stat" id="fcnt"></p>
   <div class="row"><button class="btn pri" id="nextF">Следующее поле</button><button class="btn" id="close">Вернуться к столу</button></div>
   <div id="fres" hidden></div>
  </div></div>`);
  new ResizeObserver(draw).observe($('#cv'));
  $('#close').onclick=L.closeModal;
  $('#filt').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;chan=f==='all'?{b:1,r:1,g:1}:{b:f==='b',r:f==='r',g:f==='g'};$$('#filt .btn').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
  $('#cv').onclick=e=>{if(s.k>=8)return;const b=$('#cv').getBoundingClientRect(),k=size/560,x=(e.clientX-b.left-size/2)/k,y=(e.clientY-b.top-size/2)/k;
    const n=field.find(n=>{const dx=x-n.x,dy=y-n.y,co=Math.cos(-n.rot),si=Math.sin(-n.rot),u=dx*co-dy*si,v=dx*si+dy*co;return (u/(n.rx+6))**2+(v/(n.ry+6))**2<=1});
    if(!n){selN=null;draw();return upd()}
    if(n.edge){selN=null;draw();upd();return $('#fcnt').innerHTML='Это ядро на краю поля и видно не полностью. Его не оцениваем.'}
    selN=n;draw();upd()};
  $('#pats').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||!selN)return;const o=cs.opts[+b.dataset.p];
    if(selN.rec)s.rec=s.rec.filter(x=>x.n!==selN);selN.rec=o;s.rec.push({n:selN,o,ok:key(o)===key(selN.pat)});selN=null;draw();upd();
    if(scored()>=20)finish()};
  $('#nextF').onclick=()=>{makeField();draw();upd()};
  upd();L.msg('Препарат на столике флуоресцентного микроскопа.','ok');
}
function finish(){
  s.k=8;M.render();upd();
  const tally={};s.rec.forEach(x=>{tally[key(x.o)]=(tally[key(x.o)]||0)+1});
  const acc=s.rec.filter(x=>x.ok).length,f=$('#fres');f.hidden=false;
  f.innerHTML=`<h3 style="margin-top:18px">Распределение сигналов (${scored()} ядер)</h3><div style="margin:8px 0">${cs.opts.map(o=>{const n=tally[key(o)]||0,p=Math.round(n/scored()*100);return `<div class="row" style="gap:10px;margin:6px 0"><span style="width:240px">${pl(o)}</span><div style="flex:1;height:14px;background:rgba(255,255,255,.06);border-radius:7px;overflow:hidden"><div style="width:${p}%;height:100%;background:var(--acc)"></div></div><b style="width:46px;text-align:right;font-variant-numeric:tabular-nums">${p}%</b></div>`}).join('')}</div>
   <p class="note">Верно оценённые ядра: ${acc} / ${scored()}.</p>
   <h3>Заключение</h3><div class="row" id="conc">${cs.concl.map((c,i)=>`<button class="btn" data-c="${i}">${c}</button>`).join('')}</div><div class="fb" id="cfb" hidden></div>`;
  $('#conc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const ok=+b.dataset.c===cs.ok,fb=$('#cfb');fb.hidden=false;
    fb.innerHTML=(ok?'<b>Верно.</b> ':'<b>Неверно.</b> ')+cs.ex+`<br><span class="note">Ошибки при подготовке: ${L.errs}.</span>`;
    $$('#conc .btn').forEach(x=>{x.disabled=true;if(+x.dataset.c===cs.ok)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Работа завершена. Заключение верное.':'Работа завершена. Прочитайте объяснение.',ok?'ok':'err')};
}
L.MODS.fish=M;L._f={get cs(){return cs},get field(){return field}};
}
