{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
/* chromosome models: relative length (megabases), centromere position (share of the short arm) */
const LEN={1:248,2:242,3:198,4:190,5:181,6:171,7:159,8:145,9:138,10:134,11:135,12:133,13:114,14:107,15:102,16:90,17:83,18:80,19:59,20:64,21:47,22:51,X:156,Y:57};
const CI={1:.49,2:.39,3:.46,4:.28,5:.27,6:.39,7:.38,8:.32,9:.34,10:.30,11:.39,12:.27,13:.14,14:.15,15:.16,16:.41,17:.30,18:.23,19:.46,20:.44,21:.25,22:.27,X:.39,Y:.22};
const ACRO=new Set(['13','14','15','21','22']);
const NAMES=[...Array(22)].map((_,i)=>String(i+1)).concat(['X','Y']);
/* Denver groups; the sex pair is shown separately (X belongs to C, Y to G) */
const GROUPS=[['A',['1','2','3']],['B',['4','5']],['C',['6','7','8','9','10','11','12']],['D',['13','14','15']],['E',['16','17','18']],['F',['19','20']],['G',['21','22']],['',['X','Y']]];
const GINFO=[['A', '1–3', 'крупные: 1 и 3 метацентрические, 2 субметацентрическая'], ['B', '4–5', 'крупные субметацентрические'], ['C', '6–12, X', 'средние, в основном субметацентрические'], ['D', '13–15', 'средние акроцентрические, со спутниками'], ['E', '16–18', 'короткие: 16 метацентрическая, 17 и 18 субметацентрические'], ['F', '19–20', 'короткие метацентрические'], ['G', '21–22, Y', 'самые короткие акроцентрические; у Y спутников нет']];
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
 {f:'46,XX',sex:['X','X'],ex:null,who:'Женщина, 28 лет',info:'Обследуется вместе с мужем для выяснения причины бесплодия. Внешних отклонений нет.',syn:'Нормальный женский кариотип. Ни численных, ни структурных изменений нет.'},
 {f:'46,XY',sex:['X','Y'],ex:null,who:'Мужчина, 30 лет',info:'Обследуется вместе с мужем для выяснения причины бесплодия. Внешних отклонений нет.',syn:'Нормальный мужской кариотип. Ни численных, ни структурных изменений нет.'},
 {f:'47,XY,+21',sex:['X','Y'],ex:'21',who:'Мальчик, 2 месяца',info:'Мышечная гипотония, косой разрез глаз, плоское лицо, одна поперечная ладонная складка, врождённый порок сердца.',syn:'Синдром Дауна: трисомия по 21-й хромосоме. Чаще всего возникает из-за нерасхождения хромосом в мейозе у матери; риск растёт с возрастом матери.'},
 {f:'47,XX,+18',sex:['X','X'],ex:'18',who:'Девочка, 5 дней',info:'Малая масса тела, выступающий затылок, пальцы сжаты в кулак и перекрывают друг друга, стопы в виде «пресс-папье».',syn:'Синдром Эдвардса: трисомия по 18-й хромосоме. Большинство детей умирают на первом году жизни.'},
 {f:'47,XY,+13',sex:['X','Y'],ex:'13',who:'Мальчик, 3 дня',info:'Расщелина губы и нёба, шесть пальцев на руке (полидактилия), маленькие глазные яблоки (микрофтальмия).',syn:'Синдром Патау: трисомия по 13-й хромосоме. Характерны тяжёлые пороки развития мозга и внутренних органов.'},
 {f:'45,X',sex:['X'],ex:null,who:'Девушка, 15 лет',info:'Низкий рост, крыловидная кожная складка на шее, широкая грудная клетка, менструации ещё не начались.',syn:'Синдром Тернера: моносомия по X-хромосоме. Половые железы не развиваются, рост замедлен.'},
 {f:'47,XXY',sex:['X','X','Y'],ex:null,who:'Мужчина, 19 лет',info:'Высокий рост, увеличены молочные железы, уменьшены яички, жалуется на бесплодие.',syn:'Синдром Клайнфельтера: у мужчины лишняя X-хромосома. Характерны гипоплазия яичек и бесплодие.'}
];
const STEPS=['Внести кровь в питательную среду с фитогемагглютинином','Культивировать в термостате при 37 °C','Добавить колхицин за 2 часа до конца культивирования','Центрифугировать и слить питательную среду','Добавить гипотонический раствор хлорида калия','Выдержать 15 минут в термостате при 37 °C','Повторно центрифугировать','Фиксировать фиксатором Карнуа (метанол и уксусная кислота, 3:1)','Пипеткой накапать суспензию на холодное стекло','Обработать трипсином','Окрасить краской Гимзы','Найти метафазу и подсчитать хромосомы','Построить кариограмму и записать формулу'];
const TRAY=[
 {id:'phyto',lab:'Фитогемаг­глютинин',svg:L.bottle('green','white',['ФИТОГЕМАГ-','ГЛЮТИНИН'],'#0f3d2a')},
 {id:'colchicine',lab:'Колхицин',svg:L.bottle('amber','red',['COLCHI-','CINE'])},
 {id:'kcl',lab:'Хлорид калия 0,075 моль/л',svg:L.bottle('white','blue',['KCl','0,075'],'#2e7de0')},
 {id:'carnoy',lab:'Фиксатор Карнуа',svg:L.bottle('white','black',['МЕТАНОЛ','+ УКСУС 3:1'])},
 {id:'pipette',lab:'Пипетка',svg:L.pipette},
 {id:'trypsin',lab:'Трипсин',svg:L.bottle('white','yellow',['TRYPSIN'],'#8a6a00')},
 {id:'giemsa',lab:'Краска Гимзы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')},
 {id:'balance',lab:'Пробирка-противовес',svg:L.balance},
 {id:'orcein',lab:'Ацетоорсеин',svg:L.bottle('amber','red',['ACETO-','ORCEIN'],'#4a1f55')}
];
let s,pat,plate=[],spreads=[],nuclei=[],mag=10,size=500,view={x:0,y:0},kg;
const next=()=>'Следующий шаг: '+LAB.lc(STEPS[Math.min(s.k,12)])+'.';
function liquid(){
  const k=s.k;
  if(k===0)return {liq:'rgba(120,10,20,.85)',lvl:150,lab:['КРОВЬ','гепарин']};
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
  st.innerHTML=s.inT?'ОБРАЗЕЦ В ТЕРМОСТАТЕ':s.inC?'ОБРАЗЕЦ В ЦЕНТРИФУГЕ':s.k<9?L.wrap(L.tube(liquid()),s.k===0?'Гепаринизированная венозная кровь':s.k<=3?'Кровь + питательная среда':'Клеточная суспензия'):L.wrap(L.slide({dots:s.k>=11?'#4b3f8f':'#bba9c4',fill:s.k>=11?'#6b5fb0':0,op:.35}),s.k>=11?'Окрашенный препарат':s.k===10?'Обработан трипсином':'Метафазный препарат');
  st.setAttribute('aria-label',s.k>=9?'Предметное стекло':'Пробирка');
  $('#tIn').setAttribute('opacity',s.inT?1:0);
  $('#slotA').setAttribute('fill',s.inC?'#e2452f':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#startC').disabled=L.busy||!s.inC;
  L.info('thermo',s.h?`Культивирование: ${s.h} / 72 ч`:'');
  L.hilite();
  if(!L.busy)L.status(s.k>=12?'кариограмма':s.k===11?'препарат готов':'ожидает действия');
 },
 act(a,b){
  if(L.busy)return L.msg('Подождите, идёт процесс…');
  if(a===b)return;const k=s.k;
  if(a==='orcein')return L.err('Ацетоорсеин предназначен для выявления полового хроматина. Для дифференциального окрашивания хромосом при кариотипировании используют трипсин и краску Гимзы.');
  if(a==='colchicine'){
    if(k<2)return L.err('Колхицин не добавляют в начале культивирования: он останавливает деление в метафазе, а лимфоциты ещё не начали делиться. Его добавляют за 1–2 часа до конца культивирования.');
    if(k>2)return L.msg('Колхицин уже добавлен. '+next());
    if(b!=='thermo'&&b!=='sample')return L.err('Колхицин добавляют во флакон в термостате.');
    L.msg('Колхицин добавлен. Веретено деления разрушается, и клетки останавливаются в метафазе…');
    return grow(72,()=>{s.inT=0;s.k=3;L.msg('Культивирование завершено (72 часа). Выньте флакон из термостата и перенесите в центрифугу.','ok')});
  }
  if(a==='balance'&&b==='centrifuge'){if(s.balIn)return;s.balIn=1;return L.msg(s.inC?'Центрифуга уравновешена. Нажмите кнопку «Пуск».':'Противовес установлен в противоположное гнездо. Он остаётся в центрифуге.','ok')}
  switch(a+'>'+b){
  case 'phyto>sample': if(k>0)return L.msg('Фитогемагглютинин уже добавлен. '+next());
    s.k=1;return L.msg('Кровь внесена в питательную среду с фитогемагглютинином. Фитогемагглютинин стимулирует деление лимфоцитов. Теперь поставьте флакон в термостат.','ok');
  case 'sample>thermo':
    if(k===0)return L.err('Без фитогемагглютинина лимфоциты не делятся, культивировать их бессмысленно. Сначала добавьте фитогемагглютинин.');
    if(k===1){s.inT=1;L.msg('Флакон в термостате, 37 °C. Лимфоциты начали делиться…');return grow(70,()=>{s.k=2;L.msg('Прошло 70 часов культивирования. До конца осталось 2 часа: перенесите колхицин в термостат.','ok')})}
    if(k===5){s.inT=1;L.msg('Клетки в гипотоническом растворе выдерживаются при 37 °C…');return L.later(1800,'набухание',()=>{s.inT=0;s.k=6;L.msg('Прошло 15 минут. Клетки набухли, хромосомы разошлись друг от друга. Теперь повторно центрифугируйте.','ok')})}
    return L.err('Сейчас термостат не нужен. '+next());
  case 'sample>centrifuge':
    if(k===3||k===6){s.inC=1;return L.msg(s.balIn?'Пробирка в гнезде, центрифуга уравновешена. Нажмите кнопку «Пуск».':'Пробирка в гнезде. Поставьте пробирку-противовес в противоположное гнездо.','ok')}
    if(k>=9)return L.err('Предметное стекло центрифугировать нельзя. '+next());
    return L.err('Сейчас центрифугировать не нужно. '+next());
  case 'kcl>sample':
    if(k<4)return L.err('Сначала нужно центрифугировать и слить питательную среду. Гипотонический раствор добавляют к осадку клеток.');
    if(k>4)return L.msg('Гипотонический раствор уже добавлен. '+next());
    s.k=5;return L.msg('Добавлен гипотонический раствор хлорида калия. Вода поступает в клетку и вызывает её набухание. Теперь выдержите 15 минут в термостате.','ok');
  case 'carnoy>sample':
    if(k<7)return L.err(k<4?'Сначала нужно культивировать лимфоциты и остановить их в метафазе. '+next():'Если гипотоническая обработка не завершена, клетки набухнут недостаточно и хромосомы будут слипаться. '+next());
    if(k>7)return L.msg('Клетки уже фиксированы. '+next());
    L.msg('Добавлен фиксатор Карнуа…');return L.later(2200,'фиксация',()=>{s.k=8;L.msg('Фиксатор сменён трижды, клетки фиксированы. Теперь пипеткой накапайте суспензию на холодное стекло.','ok')});
  case 'pipette>sample':
    if(k<8)return L.err('Нефиксированную суспензию на стекло не наносят. '+next());
    if(k>8)return L.msg('Препарат уже приготовлен. '+next());
    s.k=9;return L.msg('Суспензия накапана с высоты на холодное влажное стекло: клетки лопнули, и хромосомы распластались по стеклу. Теперь обработайте трипсином.','ok');
  case 'trypsin>sample':
    if(k<9)return L.err('Трипсин наносят на готовый препарат, то есть на хромосомы на стекле. '+next());
    if(k>9)return L.msg('Уже обработан трипсином. '+next());
    L.msg('Трипсин частично расщепляет белки хромосом…');return L.later(1600,'обработка',()=>{s.k=10;L.msg('Обработка трипсином завершена. Теперь окрасьте краской Гимзы.','ok')});
  case 'giemsa>sample':
    if(k<9)return L.err('Краску Гимзы наносят на препарат на стекле. '+next());
    if(k===9)return L.err('Без трипсина хромосомы окрасятся равномерно и полосы не будут видны. Сначала обработайте трипсином.');
    if(k>10)return L.msg('Препарат уже окрашен. '+next());
    L.msg('Нанесена краска Гимзы…');return L.later(1800,'окрашивание',()=>{s.k=11;L.msg('На хромосомах появились светлые и тёмные полосы. Перенесите препарат к микроскопу.','ok')});
  case 'sample>scope':
    if(k<11)return L.err(k<9?'Пробирку под микроскопом не рассматривают. '+next():'Препарат ещё не окрашен. '+next());
    return openScope();
  case 'balance>sample': return L.err('Пробирку-противовес ставят в противоположное гнездо центрифуги.');
  default: return L.err('Такого действия нет в протоколе. '+next());
  }
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={k:0,h:0};kg=null;
  L.patient({...pat,task:'Определите кариотип.'});
  L.closeModal();L.msg('Для начала перетащите фитогемагглютинин к пробирке с кровью в центре.');M.render();
 },
 mount(root){
  L.shell(root,{title:'КАРИОТИПИРОВАНИЕ · ЦИТОГЕНЕТИЧЕСКИЙ МЕТОД',reset:M.reset});
  L.tray(TRAY);
  L.apps([{id:'thermo',lab:'Термостат 37 °C',svg:L.thermoSvg},{id:'centrifuge',lab:'Центрифуга',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Пуск</button>'},{id:'scope',lab:'Микроскоп',svg:L.scopeSvg}]);
  $('#startC').onclick=()=>{if(L.busy)return;if(!s.inC)return L.err('В центрифуге нет пробирки.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('Центрифуга не уравновешена! Поставьте пробирку-противовес в противоположное гнездо.')}
    L.spin(2600,'1000 оборотов в минуту, 10 минут (время ускорено)…',()=>{s.inC=0;s.k++;L.msg(s.k===4?'Клетки осели, надосадочная среда слита. Добавьте к осадку гипотонический раствор хлорида калия.':'Осадок снова собран, гипотонический раствор слит. Теперь добавьте фиксатор Карнуа.','ok')});
  };
  L.mod=M;M.reset();
 }
};
function grow(to,done){
  L.busy=true;L.status('культивирование');M.render();const g=L.gen;
  const t=setInterval(()=>{if(g!==L.gen)return clearInterval(t);s.h=Math.min(to,s.h+2);L.info('thermo',`Культивирование: ${s.h} / 72 ч`);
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
  $('#hint').textContent=m===10?(s.sp?'Пластинка выбрана. Нанесите иммерсионное масло и переключитесь на объектив ×100.':'На малом увеличении найдите метафазную пластинку с хорошо разошедшимися хромосомами. Нажмите на найденную пластинку.'):'Отметьте каждую хромосому одним нажатием. На отмеченной хромосоме появится зелёная точка.';
  $('#cnt').innerHTML=m===100?`Отмечено хромосом: <b>${counted()}</b>`:'';
  $('#doneCount').hidden=m!==100;draw()}
function openScope(){
  if(s.scope){$('#modal').hidden=false;L.status('работа с микроскопом');requestAnimationFrame(draw);return}
  s.scope=1;makePlate();L.status('работа с микроскопом');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Поле зрения микроскопа"></canvas></div><div>
   <h2>Микроскоп</h2>
   <div class="row mag" id="mag"><button class="btn" data-m="10" aria-pressed="true">×10</button><button class="btn" data-m="100" aria-pressed="false" disabled>×100</button><button class="btn" id="oil" disabled>Нанести иммерсионное масло</button></div>
   <p class="stat" id="hint"></p><p class="stat" id="cnt"></p>
   <div class="row"><button class="btn pri" id="doneCount" hidden>Завершить подсчёт</button><button class="btn" id="close">Вернуться к столу</button></div>
   <div class="fb" id="cres" hidden></div>
  </div></div>`);
  new ResizeObserver(draw).observe($('#cv'));
  $('#mag').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)setMag(+b.dataset.m)};
  $('#oil').onclick=()=>{$('#oil').disabled=true;$('#oil').textContent='Масло нанесено';$('[data-m="100"]').disabled=false;setMag(100)};
  $('#close').onclick=L.closeModal;
  $('#cv').onclick=e=>{
    const b=$('#cv').getBoundingClientRect(),k=size/560*(mag===10?.22:1),x=(e.clientX-b.left-size/2)/k+view.x,y=(e.clientY-b.top-size/2)/k+view.y;
    if(mag===10){const sp=spreads.find(p=>Math.hypot(p.x-x,p.y-y)<(p.good?260:140));
      if(!sp)return $('#hint').textContent='Здесь только интерфазные ядра: хромосом не видно. Найдите метафазную пластинку.';
      if(!sp.good)return $('#hint').textContent='На этой пластинке хромосомы накладываются друг на друга, считать нельзя. Найдите пластинку с хорошо разошедшимися хромосомами.';
      s.sp=sp;$('#oil').disabled=false;return setMag(10)}
    if(s.counted)return;
    for(const c of plate){const dx=x-(s.sp.x+c.x),dy=y-(s.sp.y+c.y),co=Math.cos(-c.rot),si=Math.sin(-c.rot),u=dx*co-dy*si,v=dx*si+dy*co;
      if(Math.abs(u)<9&&Math.abs(v)<c.len/2+5){c.m^=1;$('#cnt').innerHTML=`Отмечено хромосом: <b>${counted()}</b>`;return draw()}}
  };
  $('#doneCount').onclick=()=>{s.counted=1;const n=counted(),t=plate.length,f=$('#cres');f.hidden=false;
    f.innerHTML=(n===t?`<b>Верно.</b> На пластинке ${t} хромосом.`:`Вы насчитали ${n} хромосом, а на пластинке ${t} хромосом.`)+` В норме в соматической клетке 46 хромосом.<div class="row" style="margin-top:10px"><button class="btn pri" id="toKg">Построить кариограмму</button></div>`;
    $('#doneCount').hidden=true;$('#toKg').onclick=()=>karyogram(false)};
  setMag(10);L.msg('Препарат на столике микроскопа.','ok');
}

/* ---------- karyogram ---------- */
function karyogram(full){
  s.k=12;M.render();L.status('кариограмма');
  const all=plate.map((c,i)=>({id:i,n:c.n}));
  const poolSet=new Set(['13','18','21','X','Y']);
  const extra=L.pick(['1','4','7','9','11','16','19']);
  kg={placed:[],pool:[],errs:0};
  all.forEach(c=>{if(full||poolSet.has(c.n)||(c.n===extra))kg.pool.push(c);else kg.placed.push(c)});
  kg.pool.sort(()=>Math.random()-.5);
  L.modal(`<h2>Кариограмма</h2><p class="note" style="max-width:70ch">Перетащите хромосомы снизу к их паре или нажмите сначала на хромосому, затем на ячейку. Смотрите на длину, положение центромеры и полосы. У акроцентрических хромосом (13–15, 21, 22) на коротком плече есть спутники.</p>
   <label class="chk"><input type="checkbox" id="full" ${full?'checked':''}> Полный режим: расставлю все хромосомы сам</label>
   <div class="kg" id="kg">${GROUPS.map(([g,ns],gi)=>`<div class="kgrp" role="group" aria-label="${g?`Группа ${g}`:'Половые'}" style="--n:${ns.length}"><div class="gh">${g||'Половые'}</div><div class="gs">${ns.map(n=>`<div class="slot${gi>2?' small':''}" data-slot="${n}" tabindex="0" role="button" aria-label="${n}-я ячейка"><div class="ch"></div><div class="n">${n}${g?'':`<small>${n==='X'?'C':'G'} группа</small>`}</div></div>`).join('')}</div></div>`).join('')}</div>
   <details class="ginfo"><summary>Группы по Денверской классификации</summary><ul>${GINFO.map(([g,r,d])=>`<li><b>${g}</b> <span>${r}</span> ${d}</li>`).join('')}</ul><p>По размеру X-хромосома относится к группе C, а Y-хромосома к группе G, но в кариограмме половую пару располагают отдельно.</p></details>
   <div class="pool" id="pool" aria-label="Нерасставленные хромосомы"></div>
   <p class="stat" id="kmsg"></p>
   <div id="form" hidden><h3>Формула кариотипа</h3><div class="formula">
     <select class="btn" id="fc"><option>45</option><option selected>46</option><option>47</option></select>,
     <select class="btn" id="fs"><option>X</option><option selected>XX</option><option>XY</option><option>XXY</option><option>XXX</option></select>
     <select class="btn" id="fe"><option value="">без дополнительной хромосомы</option><option>+13</option><option>+18</option><option>+21</option></select>
     <button class="btn pri" id="fchk">Проверить</button></div><div class="fb" id="ffb" hidden></div></div>
   <div class="row" style="margin-top:14px"><button class="btn" id="close2">Вернуться к столу</button></div>`);
  $('#full').onchange=e=>karyogram(e.target.checked);
  $('#close2').onclick=L.closeModal;
  kgRender();
  let sel=null,dg=null;
  const pool=$('#pool'),box=$('#modal');
  const place=(id,slot)=>{const c=kg.pool.find(x=>x.id===id);if(!c)return;
    if(c.n!==slot){kg.errs++;$('#kmsg').innerHTML=`<span style="color:var(--err)">Эта хромосома не относится к ячейке ${slot}. Сравните её длину, положение центромеры и полосы с соседними парами.</span>`;return}
    kg.pool=kg.pool.filter(x=>x!==c);kg.placed.push(c);$('#kmsg').textContent='';kgRender();
  };
  box.onpointerdown=e=>{const ch=e.target.closest('#pool .chrom');if(!ch)return;dg={ch,id:+ch.dataset.id,x:e.clientX,y:e.clientY,moved:0};try{ch.setPointerCapture(e.pointerId)}catch(_){}};
  box.onpointermove=e=>{if(!dg)return;if(!dg.moved&&Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<6)return;
    if(!dg.moved){dg.moved=1;dg.g=document.createElement('div');dg.g.className='ghost';dg.g.innerHTML=dg.ch.outerHTML;document.body.appendChild(dg.g);dg.ch.style.opacity=.3}
    dg.g.style.transform=`translate(${e.clientX-8}px,${e.clientY-20}px)`;
    const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot');$$('.slot.over').forEach(x=>x!==t&&x.classList.remove('over'));if(t)t.classList.add('over')};
  box.onpointerup=e=>{if(!dg)return;const d=dg;dg=null;
    if(d.moved){d.g.remove();d.ch.style.opacity='';const t=$('.slot.over');$$('.slot.over').forEach(x=>x.classList.remove('over'));if(t)place(d.id,t.dataset.slot);return}
    sel=d.id;$$('#pool .chrom').forEach(x=>x.classList.toggle('sel',+x.dataset.id===sel));$('#kmsg').textContent='Хромосома выбрана. Теперь нажмите на её ячейку.'};
  $('#kg').onclick=e=>{const t=e.target.closest('.slot');if(t&&sel!=null){const id=sel;sel=null;place(id,t.dataset.slot)}};
  $('#kg').onkeydown=e=>{const t=e.target.closest('.slot');if(t&&sel!=null&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const id=sel;sel=null;place(id,t.dataset.slot)}};
  $('#fchk').onclick=()=>{const f=$('#fc').value+','+$('#fs').value+($('#fe').value?','+$('#fe').value:''),ok=f===pat.f,fb=$('#ffb');fb.hidden=false;
    fb.innerHTML=(ok?`<b>Верно: ${pat.f}.</b> `:`<b>Неверно.</b> Ваш ответ: ${f}. Правильный ответ: ${pat.f}. `)+pat.syn+`<br><span class="note">Ошибки при подготовке: ${L.errs}. Ошибки в кариограмме: ${kg.errs}.</span>`;
    L.msg(ok?'Работа завершена. Кариотип определён верно.':'Работа завершена. Прочитайте объяснение.',ok?'ok':'err')};
}
function kgRender(){
  $$('#kg .slot').forEach(sl=>{const n=sl.dataset.slot;sl.querySelector('.ch').innerHTML=kg.placed.filter(c=>c.n===n).map(c=>chromSVG(c.n,.42)).join('')});
  $('#pool').innerHTML=kg.pool.map(c=>chromSVG(c.n,.42).replace('<svg class="chrom"',`<svg class="chrom" data-id="${c.id}" tabindex="0" role="button" aria-label="Нерасставленная хромосома"`)).join('')||'<span class="note">Все хромосомы расставлены.</span>';
  $('#form').hidden=kg.pool.length>0;
  $$('#pool .chrom').forEach(x=>x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));x.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}))}});
}
L.MODS.karyotype=M;L._k={get plate(){return plate},get spreads(){return spreads},get pat(){return pat}};
}
