{
const L=LAB,$=L.$,$$=L.$$;
const TYPES={ad:'Аутосомно-доминантный',ar:'Аутосомно-рецессивный',xd:'X-сцепленный доминантный',xr:'X-сцепленный рецессивный',y:'Y-сцепленный (голандрический)',mt:'Митохондриальный (по материнской линии)'};
const RISK=[['0','0'],['1/4','1/4 (25%)'],['1/2','1/2 (50%)'],['3/4','3/4 (75%)'],['1','1 (100%)']];
const p=(id,g,x,sex,st)=>({id,g,x,sex,st});
const CASES=[
 {name:'Гемофилия',type:'xr',people:[p('I-1',1,1,'m','h'),p('I-2',1,2,'f','c'),p('II-1',2,0,'m','a'),p('II-2',2,1.5,'f','c'),p('II-3',2,2.5,'m','h'),p('II-4',2,3.6,'m','h'),p('III-1',3,1,'f','h'),p('III-2',3,2,'m','a'),p('III-3',3,3,'m','h')],
  couples:[['I-1','I-2'],['II-2','II-3']],kids:[[['I-1','I-2'],['II-1','II-2','II-4']],[['II-2','II-3'],['III-1','III-2','III-3']]],pro:'III-2',
  text:['Пробанд (III-2) — мальчик 8 лет. После незначительных травм долго кровоточит, бывают кровоизлияния в суставы; выявлена гемофилия.','Родители (II-2 и II-3) здоровы. Старшая сестра (III-1) и младший брат (III-3) здоровы.','Старший брат матери (II-1) болел гемофилией, а младший брат матери (II-4) здоров. Дедушка и бабушка (I-1, I-2) здоровы.'],
  rq:'Какова вероятность того, что сестра пробанда (III-1) является носительницей гена гемофилии?',risk:'1/2',
  ex:'Болеют только мужчины, и болезнь передаётся сыну от здоровой матери: это характерно для X-сцепленного рецессивного типа. Мать пробанда родила больного сына, поэтому она облигатная гетерозиготная носительница. Дочь получает одну из X-хромосом от матери, поэтому вероятность носительства 1/2.'},
 {name:'Фенилкетонурия',type:'ar',people:[p('I-1',1,.5,'m','h'),p('I-2',1,1.5,'f','h'),p('I-3',1,3.5,'m','h'),p('I-4',1,4.5,'f','h'),p('II-1',2,0,'f','h'),p('II-2',2,1.5,'m','h'),p('II-3',2,3,'f','h'),p('II-4',2,4.5,'m','a'),p('III-1',3,1.2,'m','h'),p('III-2',3,2.2,'f','a'),p('III-3',3,3.2,'f','h')],
  couples:[['I-1','I-2'],['I-3','I-4'],['II-2','II-3']],kids:[[['I-1','I-2'],['II-1','II-2']],[['I-3','I-4'],['II-3','II-4']],[['II-2','II-3'],['III-1','III-2','III-3']]],pro:'III-2',
  text:['Пробанд (III-2) — девочка 1 года. Отстаёт в развитии, светлые кожа и волосы, «мышиный» запах тела; выявлена фенилкетонурия.','Родители (II-2 и II-3) здоровы. Старший брат (III-1) и младшая сестра (III-3) здоровы.','Младший брат матери (II-4) тоже болен фенилкетонурией. Старшая сестра отца (II-1) здорова. Бабушки и дедушки с обеих сторон (I-1, I-2, I-3, I-4) здоровы.'],
  rq:'Какова вероятность того, что следующий ребёнок родителей пробанда будет болен фенилкетонурией?',risk:'1/4',
  ex:'У здоровых родителей родился больной ребёнок, болезнь передаётся «через поколение», мальчики и девочки болеют одинаково: это характерно для аутосомно-рецессивного типа. Родители — гетерозиготные носители (Aa × Aa), поэтому вероятность болезни для каждого ребёнка 1/4.'},
 {name:'Хорея Гентингтона',type:'ad',people:[p('I-1',1,1.5,'m','a'),p('I-2',1,2.5,'f','h'),p('II-1',2,0,'f','a'),p('II-2',2,1,'m','h'),p('II-3',2,2.3,'m','h'),p('II-4',2,3.5,'m','a'),p('II-5',2,4.5,'f','h'),p('III-1',3,0,'m','a'),p('III-2',3,1,'f','h'),p('III-3',3,3.5,'f','a'),p('III-4',3,4.5,'m','h')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-4','II-5']],kids:[[['I-1','I-2'],['II-1','II-3','II-4']],[['II-1','II-2'],['III-1','III-2']],[['II-4','II-5'],['III-3','III-4']]],pro:'III-3',
  text:['Пробанд (III-3) — женщина 38 лет. С 35 лет появились непроизвольные движения, снизилась память; выявлена хорея Гентингтона.','Отец (II-4) тоже болен, мать (II-5) здорова. Младший брат (III-4) пока здоров.','Старшая сестра отца (II-1) больна, её муж (II-2) здоров; их сын (III-1) болен, дочь (III-2) здорова. Младший брат отца (II-3) здоров. Дедушка (I-1) болел этой болезнью, бабушка (I-2) здорова.'],
  rq:'Супруг пробанда здоров. Какова вероятность передачи гена болезни их ребёнку?',risk:'1/2',
  ex:'Болезнь встречается в каждом поколении, мужчины и женщины болеют одинаково, болезнь передаётся и от отца к сыну: это характерно для аутосомно-доминантного типа. Пробанд гетерозиготна (Aa), супруг здоров (aa), поэтому вероятность получить ген для каждого ребёнка 1/2.'},
 {name:'Витамин-D-резистентный рахит',type:'xd',people:[p('I-1',1,1.5,'m','a'),p('I-2',1,2.5,'f','h'),p('II-1',2,0,'f','a'),p('II-2',2,1.2,'m','h'),p('II-3',2,2.5,'f','a'),p('II-4',2,3.5,'m','h'),p('III-1',3,2.5,'m','a'),p('III-2',3,3.5,'f','h')],
  couples:[['I-1','I-2'],['II-3','II-4']],kids:[[['I-1','I-2'],['II-1','II-2','II-3']],[['II-3','II-4'],['III-1','III-2']]],pro:'III-1',
  text:['Пробанд (III-1) — мальчик 4 лет. Ноги искривлены, рост низкий, лечение витамином D не помогает, уровень фосфата в крови снижен.','Мать (II-3) тоже болеет, отец (II-4) здоров. Старшая сестра (III-2) здорова.','Старшая сестра матери (II-1) больна, а её старший брат (II-2) здоров. Дедушка (I-1) болел, бабушка (I-2) здорова.'],
  rq:'Какова вероятность передачи болезни дочерям больного мужчины (I-1)?',risk:'1',
  ex:'Болезнь встречается в каждом поколении, у больного отца болеют все дочери, а сыновья здоровы: это характерно для X-сцепленного доминантного типа. Отец передаёт свою единственную X-хромосому всем дочерям, поэтому вероятность 1 (100%), а для сыновей 0.'},
 {name:'Нейропатия Лебера',type:'mt',people:[p('I-1',1,1.5,'m','h'),p('I-2',1,2.5,'f','a'),p('II-1',2,0,'m','a'),p('II-2',2,1,'f','h'),p('II-3',2,2.5,'f','a'),p('II-4',2,3.5,'m','h'),p('III-1',3,0,'f','h'),p('III-2',3,1,'m','h'),p('III-3',3,2.5,'m','a'),p('III-4',3,3.5,'f','a')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-3','II-4']],kids:[[['I-1','I-2'],['II-1','II-3']],[['II-1','II-2'],['III-1','III-2']],[['II-3','II-4'],['III-3','III-4']]],pro:'III-3',
  text:['Пробанд (III-3) — юноша 20 лет. Зрение обоих глаз резко снизилось за несколько месяцев; выявлена наследственная оптическая нейропатия Лебера.','Мать (II-3) и младшая сестра (III-4) больны, отец (II-4) здоров.','Старший брат матери (II-1) болен, но его жена (II-2) и дети (III-1, III-2) здоровы. Бабушка (I-2) болела, дедушка (I-1) здоров.'],
  rq:'Какова вероятность передачи болезни детям больного мужчины (II-1)?',risk:'0',
  ex:'Болезнь передаётся от матери всем детям, а от больного отца детям не передаётся: это характерно для митохондриального наследования. Митохондрии попадают в зиготу только через яйцеклетку, поэтому мужчина не передаёт митохондриальную болезнь детям.'},
 {name:'Гипертрихоз ушной раковины',type:'y',people:[p('I-1',1,2,'m','a'),p('I-2',1,3,'f','h'),p('II-1',2,0,'m','a'),p('II-2',2,1,'f','h'),p('II-3',2,2.5,'f','h'),p('II-4',2,3.6,'m','a'),p('II-5',2,4.6,'f','h'),p('III-1',3,0,'m','a'),p('III-2',3,1,'f','h'),p('III-3',3,3.6,'m','a'),p('III-4',3,4.6,'f','h')],
  couples:[['I-1','I-2'],['II-1','II-2'],['II-4','II-5']],kids:[[['I-1','I-2'],['II-1','II-3','II-4']],[['II-1','II-2'],['III-1','III-2']],[['II-4','II-5'],['III-3','III-4']]],pro:'III-3',
  text:['Пробанд (III-3) — юноша 25 лет, край ушной раковины густо покрыт волосами.','Признак есть у отца (II-4); у матери (II-5) и старшей сестры (III-4) его нет.','У дедушки (I-1) признак есть, у бабушки (I-2) нет. У старшего брата отца (II-1) и его сына (III-1) признак есть, а у его жены (II-2) и дочери (III-2) нет. У старшей сестры отца (II-3) признака нет.'],
  rq:'Какова вероятность передачи этого признака будущему сыну пробанда?',risk:'1',
  ex:'Признак встречается только у мужчин и передаётся от отца всем сыновьям, у женщин его нет совсем: это характерно для Y-сцепленного (голандрического) типа. Сын обязательно получает Y-хромосому от отца, поэтому вероятность 1 (100%).'}
];
let c,st,stage;
const X=x=>70+x*110,Yg=g=>60+(g-1)*150;
function board(){
  const pp=Object.fromEntries(c.people.map(q=>[q.id,q])),W=X(Math.max(...c.people.map(q=>q.x)))+90,H=Yg(3)+70;
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Родословная"><g stroke="#1a1a1a" stroke-width="2.5" fill="none">`;
  for(const [a,b] of c.couples){const A=pp[a],B=pp[b];s+=`<line x1="${X(A.x)+22}" y1="${Yg(A.g)}" x2="${X(B.x)-22}" y2="${Yg(B.g)}"/>`}
  for(const [[a,b],kids] of c.kids){const A=pp[a],B=pp[b],mx=(X(A.x)+X(B.x))/2,y0=Yg(A.g),ys=y0+75,xs=kids.map(k=>X(pp[k].x));
    s+=`<line x1="${mx}" y1="${y0}" x2="${mx}" y2="${ys}"/><line x1="${Math.min(mx,...xs)}" y1="${ys}" x2="${Math.max(mx,...xs)}" y2="${ys}"/>`+xs.map(x=>`<line x1="${x}" y1="${ys}" x2="${x}" y2="${Yg(A.g+1)-22}"/>`).join('')}
  s+='</g>';
  ['I','II','III'].forEach((r,i)=>s+=`<text x="14" y="${Yg(i+1)+6}" font-size="18" font-weight="800" fill="#666">${r}</text>`);
  for(const q of c.people){const x=X(q.x),y=Yg(q.g),v=st[q.id],wrong=stage>0&&(v==='a')!==(q.st==='a');
    const fill=v==='a'?'#1a1a1a':'#fff',stroke=wrong?'#d32f2f':'#1a1a1a',sw=wrong?4:2.5;
    s+=`<g class="p" data-id="${q.id}" tabindex="0" role="button" aria-label="${q.id}: ${v==='a'?'болен':v==='c'?'носитель':'здоров'}">`+(q.sex==='m'?`<rect class="shape" x="${x-20}" y="${y-20}" width="40" height="40" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`:`<circle class="shape" cx="${x}" cy="${y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`)+(v==='c'?`<circle cx="${x}" cy="${y}" r="6" fill="#1a1a1a"/>`:'')+`<text x="${x}" y="${y+40}" text-anchor="middle" font-size="13" font-weight="700" fill="#444">${q.id}</text></g>`;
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
  $('#pmsg').className='msg';$('#pmsg').textContent='Прочитайте анамнез и закрасьте символы больных нажатием. Одно нажатие — болен, два — носитель, три — здоров.';
  $('#q').innerHTML=`<h3>1. Каков тип наследования?</h3><div class="row" id="tq">${Object.entries(TYPES).map(([k,v])=>`<button class="btn" data-t="${k}">${v}</button>`).join('')}</div>
   <div id="rq" hidden><h3 style="margin-top:14px">2. ${c.rq}</h3><div class="row" id="rk">${RISK.map(([k,v])=>`<button class="btn" data-r="${k}">${v}</button>`).join('')}</div></div><div class="fb" id="pfb" hidden></div>`;
  $('#tq').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||stage>2)return;const ok=b.dataset.t===c.type;
    $$('#tq .btn').forEach(x=>{x.disabled=true;if(x.dataset.t===c.type)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    if(!ok)L.errs++;stage=3;$('#rq').hidden=false;
    $('#pmsg').className='msg '+(ok?'ok':'err');$('#pmsg').textContent=ok?'Тип определён верно. Теперь рассчитайте вероятность.':'Тип определён неверно. Правильный ответ отмечен. Теперь рассчитайте вероятность.'};
  $('#rk').onclick=e=>{const b=e.target.closest('[data-r]');if(!b||stage>3)return;const ok=b.dataset.r===c.risk;if(!ok)L.errs++;stage=4;
    $$('#rk .btn').forEach(x=>{x.disabled=true;if(x.dataset.r===c.risk)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    const f=$('#pfb');f.hidden=false;f.innerHTML=(ok?'<b>Верно.</b> ':'<b>Неверно.</b> ')+c.ex+`<br><span class="note">Все ошибки: ${L.errs}.</span>`;
    $('#pmsg').className='msg '+(ok?'ok':'err');$('#pmsg').textContent='Анализ завершён. Попробуйте выбрать другой случай.';L.status('завершено')};
  L.errs=0;L.status('заполнение родословной');render();
}
const M={render(){},mount(root){
  root.innerHTML=L.bar('ГЕНЕАЛОГИЧЕСКИЙ МЕТОД')+`<main class="lab" style="display:block"><div class="bg" aria-hidden="true">${L.BG}</div><div class="ped">
   <aside class="panel"><h3>Выберите случай</h3><div class="cases" id="cases">${CASES.map((x,i)=>`<button class="btn" data-c="${i}">${i+1}</button>`).join('')}<button class="btn" id="rnd">Случайный</button></div>
    <h3>Анамнез</h3><div class="anam" id="anam"></div>
    <h3 style="margin-top:12px">Обозначения</h3><div class="leg">
     <svg width="30" height="26"><rect x="3" y="3" width="20" height="20" fill="#fff" stroke="#ccc" stroke-width="2"/></svg><span>Мужчина</span>
     <svg width="30" height="26"><circle cx="13" cy="13" r="10" fill="#fff" stroke="#ccc" stroke-width="2"/></svg><span>Женщина</span>
     <svg width="30" height="26"><rect x="3" y="3" width="20" height="20" fill="#ccc"/></svg><span>Болен (есть признак)</span>
     <svg width="30" height="26"><circle cx="13" cy="13" r="10" fill="#fff" stroke="#ccc" stroke-width="2"/><circle cx="13" cy="13" r="3.5" fill="#ccc"/></svg><span>Носитель (не обязательно)</span>
     <svg width="30" height="26"><line x1="2" y1="24" x2="18" y2="8" stroke="#4c7dff" stroke-width="3"/></svg><span>Пробанд</span></div>
    <div class="row" style="margin-top:14px"><button class="btn pri" id="chk">Проверить родословную</button></div>
   </aside>
   <section><div class="board" id="board"></div><div class="msg" id="pmsg" role="status" aria-live="polite" style="margin:14px 0;max-width:none;text-align:start"></div><div class="panel qs" id="q" hidden></div></section>
  </div></main>`;
  $('#cases').onclick=e=>{const b=e.target.closest('[data-c]');if(b)load(+b.dataset.c)};
  $('#rnd').onclick=()=>load(Math.floor(Math.random()*CASES.length));
  const cyc=id=>{if(stage>=2)return;st[id]=st[id]==='h'?'a':st[id]==='a'?'c':'h';render()};
  $('#board').onclick=e=>{const g=e.target.closest('.p');if(g)cyc(g.dataset.id)};
  $('#board').onkeydown=e=>{const g=e.target.closest('.p');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const id=g.dataset.id;cyc(id);$(`.p[data-id="${id}"]`).focus()}};
  $('#chk').onclick=()=>{if(stage>=2)return;stage=1;const wrong=c.people.filter(q=>(st[q.id]==='a')!==(q.st==='a'));
    if(wrong.length){L.errs++;$('#pmsg').className='msg err';$('#pmsg').textContent=`Отмечены неверно: ${wrong.map(q=>q.id).join(', ')} (показаны красной рамкой). Перечитайте анамнез и исправьте.`;render();return}
    stage=2;$('#pmsg').className='msg ok';$('#pmsg').textContent='Родословная заполнена верно. Теперь определите тип наследования.';render()};
  L.mod=M;load(Math.floor(Math.random()*CASES.length));
}};
L.MODS.pedigree=M;
}
