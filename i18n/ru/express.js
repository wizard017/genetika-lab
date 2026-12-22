{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
const P=[
 {k:'46,XX',who:'Женщина, 24 года',info:'Жалоб нет, контрольный образец.',rate:.32,two:0,ex:'У женщин одна из двух X-хромосом инактивируется, поэтому в части ядер видно одно тельце Барра.'},
 {k:'46,XY',who:'Мужчина, 22 года',info:'Жалоб нет, контрольный образец.',rate:0,two:0,ex:'У мужчины единственная X-хромосома активна, поэтому тельце Барра не образуется.'},
 {k:'45,X',who:'Женский фенотип, 16 лет',info:'Низкий рост, крыловидная кожная складка на шее, менструации ещё не начались.',rate:0,two:0,ex:'Женский фенотип, но тельца Барра нет, то есть X-хромосома только одна. Это характерно для синдрома Тернера.'},
 {k:'47,XXY',who:'Мужской фенотип, 19 лет',info:'Высокий рост, увеличены молочные железы, уменьшены яички, жалуется на бесплодие.',rate:.28,two:0,ex:'Мужской фенотип, но тельце Барра видно, то есть лишняя X-хромосома инактивирована. Это характерно для синдрома Клайнфельтера.'},
 {k:'47,XXX',who:'Женщина, 21 год',info:'Внешних отклонений нет, были небольшие трудности в учёбе.',rate:.34,two:.45,ex:'В некоторых ядрах два тельца Барра: X-хромосом три, две из них инактивированы. Это трисомия по X-хромосоме.'}
];
const STEPS=['Шпателем взять клетки со щеки и поместить в пробирку','Поставить пробирку в центрифугу','Поставить пробирку-противовес в противоположное гнездо','Запустить центрифугу','Пипеткой приготовить мазок из осадка','Фиксировать мазок 96° спиртом','Окрасить ацетоорсеином','Рассмотреть под микроскопом и подсчитать ядра'];
const TRAY=[
 {id:'spatula',lab:'Шпатель',svg:L.spatula},{id:'balance',lab:'Пробирка-противовес',svg:L.balance},{id:'pipette',lab:'Пипетка',svg:L.pipette},
 {id:'ethanol',lab:'96° этиловый спирт',svg:L.bottle('white','blue',['96°'],'#2e7de0')},
 {id:'orcein',lab:'Ацетоорсеин',svg:L.bottle('amber','red',['ACETO-','ORCEIN'],'#4a1f55')},
 {id:'colchicine',lab:'Колхицин',svg:L.bottle('amber','red',['COLCHI-','CINE'])},
 {id:'giemsa',lab:'Краска Гимзы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}
];
let s,pat,tot,cells=[],mag=10,size=500;
const idx=()=>{if(!s.cells)return 0;if(!s.spun){if(!s.tubeIn)return 1;if(!s.balIn)return 2;return 3}if(!s.smear)return 4;if(!s.fixed)return 5;if(!s.stained)return 6;return s.done?8:7};
const next=()=>'Следующий шаг: '+LAB.lc(STEPS[Math.min(idx(),7)])+'.';
const M={
 canDrag:id=>!(id==='sample'&&s.tubeIn)&&!(id==='balance'&&s.balIn),
 render(){
  const i=idx();L.steps(STEPS,i);
  if(s.tubeIn&&!s.balIn){$$('#steps li')[2].className='cur';$$('#steps li')[1].className='done'}
  if(s.balIn&&!s.tubeIn&&!s.spun){$$('#steps li')[2].className='done'}
  const st=$('#stage');st.classList.toggle('empty',!!s.tubeIn);
  st.innerHTML=s.tubeIn?'ОБРАЗЕЦ В ЦЕНТРИФУГЕ':!s.smear?L.tube({liq:s.cells&&!s.spun?'rgba(238,228,240,.82)':'rgba(170,210,240,.42)',pel:s.spun}):L.slide({fill:s.stained?'#7b2d8e':s.smear?'#ece2ea':0,op:s.stained?.85:.7});
  st.setAttribute('aria-label',s.smear?'Предметное стекло':'Пробирка');
  $('.it[data-item=spatula] .scr').setAttribute('opacity',s.cells?0:1);
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#slotA').setAttribute('fill',s.tubeIn?'#e2452f':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('#startC').disabled=!!s.spun||L.busy;
  L.hilite();
  if(!L.busy)L.status(s.done?'подсчёт завершён':s.stained?'препарат готов':'ожидает действия');
 },
 act(a,b){
  if(L.busy)return L.msg('Подождите, идёт процесс…');
  if(a===b)return;
  if(a==='colchicine')return L.err('Колхицин останавливает деление клетки в метафазе. Он нужен при кариотипировании, а не для определения полового хроматина.');
  if(a==='giemsa')return L.err('Краска Романовского–Гимзы применяется для мазков крови, например для поиска «барабанных палочек» в нейтрофилах. Буккальный эпителий окрашиваем ацетоорсеином.');
  switch(a+'>'+b){
  case 'spatula>sample': if(s.smear)return L.err('Мазок готов, шпатель больше не нужен. '+next());
    if(s.cells)return L.msg('Клетки уже в пробирке. '+next());
    s.cells=1;return L.msg('Клетки эпителия с внутренней поверхности щеки смыты в физиологический раствор. Теперь перенесите пробирку в центрифугу.','ok');
  case 'sample>centrifuge': if(s.smear)return L.err('Предметное стекло центрифугировать нельзя. '+next());
    if(!s.cells)return L.err('В пробирке ещё нет клеток. Сначала перенесите шпатель в пробирку.');
    if(s.spun)return L.err('Пробирка уже отцентрифугирована. '+next());
    s.tubeIn=1;return L.msg(s.balIn?'Оба гнезда заняты. Запустите центрифугу.':'Пробирка в гнезде. Не забудьте поставить пробирку-противовес в противоположное гнездо.','ok');
  case 'balance>centrifuge': if(s.spun)return L.msg('Центрифугирование завершено. '+next());
    s.balIn=1;return L.msg(s.tubeIn?'Центрифуга уравновешена. Теперь нажмите кнопку «Пуск».':'Противовес установлен. Теперь поставьте пробирку с клетками.','ok');
  case 'balance>sample': return L.err('Пробирку-противовес не смешивают с образцом, её ставят в противоположное гнездо центрифуги.');
  case 'pipette>sample': if(s.smear)return L.msg('Мазок уже приготовлен. '+next());
    if(!s.spun)return L.err(s.cells?'Осадок ещё не образовался. Сначала отцентрифугируйте пробирку.':'В пробирке нет клеток.');
    s.smear=1;return L.msg('Пипеткой взята капля осадка и тонко нанесена на предметное стекло. Теперь фиксируйте мазок спиртом.','ok');
  case 'ethanol>sample': if(!s.smear)return L.err(s.cells?'Спирт не наливают в пробирку: он нужен для фиксации мазка на предметном стекле. '+next():'Сначала возьмите клетки.');
    if(s.fixed)return L.msg('Мазок уже фиксирован. '+next());
    L.msg('На мазок нанесён 96° этиловый спирт…');return L.later(2200,'фиксация',()=>{s.fixed=1;L.msg('Мазок фиксирован, теперь клетки не смоются со стекла. Окрасьте ацетоорсеином.','ok')});
  case 'orcein>sample': if(!s.smear)return L.err('Краситель наносят на мазок на предметном стекле. '+next());
    if(!s.fixed)return L.err('Нефиксированный мазок окрашивать нельзя: клетки смоются со стекла. Сначала фиксируйте спиртом.');
    if(s.stained)return L.msg('Мазок уже окрашен. '+next());
    L.msg('Нанесён ацетоорсеин…');return L.later(2000,'окрашивание',()=>{s.stained=1;L.msg('Хроматин окрасился в фиолетовый цвет. Перенесите предметное стекло к микроскопу.','ok')});
  case 'sample>scope': if(!s.stained)return L.err(s.smear?'Препарат ещё не готов. '+next():'Пробирку под микроскопом не рассматривают. '+next());
    return openScope();
  default: return L.err('Такого действия нет в протоколе. '+next());
  }
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={};tot={n:0,t:0,u:0,tp:0,fp:0};
  L.patient({...pat,task:'Кариотип неизвестен. Определите его по половому хроматину.'});
  L.closeModal();L.msg('Для начала перетащите шпатель к пробирке в центре.');M.render();
 },
 mount(root){
  L.shell(root,{title:'ЭКСПРЕСС-МЕТОД · ПОЛОВОЙ ХРОМАТИН',reset:M.reset});
  L.tray(TRAY);
  L.apps([{id:'centrifuge',lab:'Центрифуга',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Пуск</button>'},{id:'scope',lab:'Микроскоп',svg:L.scopeSvg}]);
  $('#startC').onclick=()=>{if(L.busy||s.spun)return;
    if(!s.tubeIn)return L.err(s.cells?'В центрифуге нет пробирки с клетками.':'Центрифуга пуста. Сначала поместите клетки в пробирку.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('Центрифуга не уравновешена! В таком состоянии она сильно вибрирует и может сломаться. Поставьте пробирку-противовес в противоположное гнездо.')}
    L.spin(3000,'1000 оборотов в минуту, 5 минут (время ускорено)…',()=>{s.spun=1;s.tubeIn=0;s.balIn=0;L.msg('Клетки осели на дно пробирки. Перенесите пипетку к пробирке и приготовьте мазок из осадка.','ok')});
  };
  L.mod=M;M.reset();
 }
};

/* microscope */
function field(){
  cells=[];const R=1250,sp=150;
  for(let x=-R;x<=R;x+=sp)for(let y=-R;y<=R;y+=sp){
    const cx=x+r(-45,45),cy=y+r(-45,45);if(Math.hypot(cx,cy)>R)continue;
    const rad=r(56,70),pts=[];for(let i=0;i<7;i++){const a=i*Math.PI*2/7+r(-.3,.3),q=rad*r(.8,1.15);pts.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}
    const nx=cx+r(-10,10),ny=cy+r(-10,10),rx=r(19,23),ry=rx*r(.78,.92),rot=r(0,Math.PI);
    const b=Math.random()<pat.rate?(Math.random()<pat.two?2:1):0,gr=[];
    for(let i=0;i<28;i++){const a=r(0,Math.PI*2),q=Math.sqrt(Math.random())*.85;gr.push([Math.cos(a)*q*rx,Math.sin(a)*q*ry,r(.9,1.8)])}
    cells.push({pts,nx,ny,rx,ry,rot,b,ba:r(0,Math.PI*2),gr,m:0,c:Math.hypot(nx,ny)+rx<268});
  }
}
function draw(){
  const cv=$('#cv');if(!cv)return;const ctx=cv.getContext('2d'),d=devicePixelRatio||1;size=cv.clientWidth;if(size<20)return;cv.width=size*d;cv.height=size*d;
  ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,size,size);
  ctx.save();ctx.beginPath();ctx.arc(size/2,size/2,size/2-1,0,Math.PI*2);ctx.clip();ctx.fillStyle='#f4eef4';ctx.fillRect(0,0,size,size);
  const k=size/560*(mag===10?.22:mag===40?.5:1);ctx.translate(size/2,size/2);ctx.scale(k,k);
  for(const c of cells){ctx.beginPath();c.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='rgba(185,140,195,.2)';ctx.fill();ctx.strokeStyle='rgba(120,70,140,.28)';ctx.lineWidth=.8/k;ctx.stroke()}
  for(const c of cells){
    ctx.save();ctx.translate(c.nx,c.ny);ctx.rotate(c.rot);
    ctx.beginPath();ctx.ellipse(0,0,c.rx,c.ry,0,0,Math.PI*2);ctx.fillStyle='rgba(138,79,158,.72)';ctx.fill();ctx.strokeStyle='rgba(80,30,100,.55)';ctx.lineWidth=1;ctx.stroke();
    if(mag>=40){ctx.fillStyle='rgba(82,28,104,.5)';for(const g of c.gr){ctx.beginPath();ctx.arc(g[0],g[1],g[2],0,Math.PI*2);ctx.fill()}}
    if(mag===90)for(let j=0;j<c.b;j++){const a=c.ba+j*2.3;ctx.save();ctx.translate(Math.cos(a)*(c.rx-3.4),Math.sin(a)*(c.ry-3.4));ctx.rotate(a+Math.PI/2);ctx.beginPath();ctx.ellipse(0,0,5,3,0,0,Math.PI*2);ctx.fillStyle='#2c0839';ctx.fill();ctx.restore()}
    ctx.restore();
    if(c.m){ctx.beginPath();ctx.ellipse(c.nx,c.ny,c.rx+7,c.ry+7,c.rot,0,Math.PI*2);ctx.strokeStyle='#0f9d58';ctx.lineWidth=3;ctx.stroke()}
  }
  ctx.restore();
  const g=ctx.createRadialGradient(size/2,size/2,size*.3,size/2,size/2,size/2);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=g;ctx.fillRect(0,0,size,size);
}
function counts(){
  const here=cells.filter(c=>c.c),mk=here.filter(c=>c.m).length,goal=+$('#goal').value;
  $('#cnt').innerHTML=mag===90&&!s.done?`Ядер, пригодных для подсчёта, в этом поле: <b>${here.length}</b>, отмечено: <b>${mk}</b><br>Всего просмотрено: <b>${tot.n}</b> / ${goal}`:'';
  $('#next').disabled=mag!==90||!!s.done;
}
function setMag(m){mag=m;$$('#mag [data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));
  $('#hint').textContent=m===10?'Мазок нанесён равномерно, клеток много. Увеличьте увеличение.':m===40?'Ядра видны, но чтобы различить тельце Барра, нужен иммерсионный объектив (×90).':'Отметьте нажатием ядра с плотным полулунным тельцем у внутреннего края ядерной оболочки. Считаются только целые, полностью видимые ядра.';
  draw();counts()}
const pc=(a,b)=>b?Math.round(a/b*100):0;
function openScope(){
  if(s.scope){L.$('#modal').hidden=false;L.status('работа с микроскопом');requestAnimationFrame(draw);return}
  s.scope=1;L.status('работа с микроскопом');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Поле зрения микроскопа"></canvas></div><div>
   <h2>Микроскоп</h2>
   <div class="row mag" id="mag"><button class="btn" data-m="10" aria-pressed="true">×10</button><button class="btn" data-m="40" aria-pressed="false">×40</button><button class="btn" data-m="90" aria-pressed="false" disabled>×90</button><button class="btn" id="oil">Нанести иммерсионное масло</button></div>
   <p class="stat" id="hint"></p><p class="stat" id="cnt"></p>
   <div class="row"><button class="btn pri" id="next" disabled>Следующее поле</button><label class="note">Цель: <select id="goal" class="btn"><option value="100">100 ядер</option><option value="50">50 ядер</option></select></label><button class="btn" id="close">Вернуться к столу</button></div>
   <div id="resBox" hidden><h2 style="margin-top:22px">Результат</h2><div class="res" id="res"></div><p>Заключение: какой кариотип у пациента?</p><div class="row" id="kar"></div><div class="fb" id="fb" hidden></div><p class="note">Проценты в образце приблизительны и даны для обучения. Сравните нормальные значения с учебником.</p></div>
  </div></div>`);
  field();new ResizeObserver(draw).observe($('#cv'));
  $('#mag').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)setMag(+b.dataset.m)};
  $('#oil').onclick=()=>{$('#oil').disabled=true;$('#oil').textContent='Масло нанесено';$('[data-m="90"]').disabled=false;setMag(90)};
  $('#close').onclick=L.closeModal;$('#goal').onchange=counts;
  $('#cv').onclick=e=>{
    if(s.done)return;
    if(mag!==90){$('#hint').textContent='Подсчёт ведётся только с иммерсионным объективом (×90).';return}
    const b=$('#cv').getBoundingClientRect(),k=size/560,x=(e.clientX-b.left-size/2)/k,y=(e.clientY-b.top-size/2)/k;
    for(const c of cells){const dx=x-c.nx,dy=y-c.ny,co=Math.cos(-c.rot),si=Math.sin(-c.rot),u=dx*co-dy*si,v=dx*si+dy*co;
      if((u/(c.rx+6))**2+(v/(c.ry+6))**2<=1){if(!c.c){$('#hint').textContent='Это ядро на краю поля и видно не полностью. Его не считаем.';return}c.m^=1;draw();counts();return}}
  };
  $('#next').onclick=()=>{
    for(const c of cells.filter(c=>c.c)){tot.n++;if(c.b)tot.t++;if(c.m)tot.u++;if(c.m&&c.b)tot.tp++;if(c.m&&!c.b)tot.fp++}
    if(tot.n>=+$('#goal').value)return finish();
    field();draw();counts();
  };
  $('#kar').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;
    const ok=b.dataset.k===pat.k,f=$('#fb');f.hidden=false;
    f.innerHTML=(ok?'<b>Верно.</b> ':`<b>Неверно.</b> Правильный ответ: ${pat.k}. `)+pat.ex+'<br><span class="note">Правило: число телец Барра на единицу меньше числа X-хромосом. Ошибки при подготовке: '+L.errs+'.</span>';
    $$('#kar .btn').forEach(x=>{x.disabled=true;if(x.dataset.k===pat.k)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Работа завершена. Кариотип определён верно.':'Работа завершена. Прочитайте объяснение.',ok?'ok':'err');
  };
  setMag(10);L.msg('Предметное стекло на столике микроскопа.','ok');
}
function finish(){
  s.done=1;M.render();counts();$('#resBox').hidden=false;
  $('#res').innerHTML=`<div><b>${pc(tot.u,tot.n)}%</b><span>Ваш результат (${tot.u} / ${tot.n} ядер)</span></div><div><b>${pc(tot.t,tot.n)}%</b><span>Истинное значение в образце (${tot.t} / ${tot.n})</span></div><div><b>${tot.tp} / ${tot.t}</b><span>Верно найденные ядра · отмечено лишних: ${tot.fp}</span></div>`;
  $('#kar').innerHTML=P.map(p=>`<button class="btn" data-k="${p.k}">${p.k}</button>`).join('');
}
L.MODS.express=M;
}
