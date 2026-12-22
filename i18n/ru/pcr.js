{
const L=LAB,$=L.$,$$=L.$$;
const CASES=[
 {id:'sry+',who:'Новорождённый, 3 дня',info:'Строение наружных половых органов неопределённое. Чтобы установить генетический пол, ищем ген SRY на Y-хромосоме.',target:'Ген SRY',tsize:250,has:1,
  q:'Что показывает результат?',opts:['Ген SRY выявлен: материал Y-хромосомы есть','Ген SRY не выявлен: материала Y-хромосомы нет','Реакция не удалась, нужно повторить'],ok:0,ex:'В дорожке пациента есть и внутренний контроль (500 пар нуклеотидов), и ген SRY (250 пар нуклеотидов). Значит, у новорождённого есть материал Y-хромосомы.'},
 {id:'sry-',who:'Новорождённый, 5 дней',info:'Строение наружных половых органов неопределённое. Чтобы установить генетический пол, ищем ген SRY на Y-хромосоме.',target:'Ген SRY',tsize:250,has:0,
  q:'Что показывает результат?',opts:['Ген SRY выявлен: материал Y-хромосомы есть','Ген SRY не выявлен: материала Y-хромосомы нет','Реакция не удалась, нужно повторить'],ok:1,ex:'Полоса внутреннего контроля (500 пар нуклеотидов) есть, значит, реакция прошла правильно. Полосы гена SRY нет, следовательно, материал Y-хромосомы не выявлен.'},
 {id:'dmd-',who:'Мальчик, 6 лет',info:'Часто падает, с трудом поднимается по лестнице, икроножные мышцы увеличены, вставая с пола, опирается руками на ноги (симптом Говерса). Исследуем 45-й экзон гена дистрофина.',target:'45-й экзон гена дистрофина',tsize:300,has:0,
  q:'Что показывает результат?',opts:['Выявлена делеция 45-го экзона','Делеция не выявлена','Реакция не удалась, нужно повторить'],ok:0,ex:'Полоса внутреннего контроля есть, а полосы 45-го экзона нет. У мальчика одна X-хромосома, поэтому отсутствие полосы означает делецию. Это характерно для миодистрофии Дюшенна.'},
 {id:'dmd+',who:'Мальчик, 5 лет',info:'Быстро устаёт при беге. В семье была миодистрофия Дюшенна, поэтому исследуем 45-й экзон гена дистрофина.',target:'45-й экзон гена дистрофина',tsize:300,has:1,
  q:'Что показывает результат?',opts:['Выявлена делеция 45-го экзона','Делеция не выявлена','Реакция не удалась, нужно повторить'],ok:1,ex:'Есть и полоса внутреннего контроля, и полоса 45-го экзона. Делеции этого экзона нет. Чтобы полностью исключить диагноз, нужно исследовать и другие экзоны.'}
];
const COMP=[['buffer','Буфер',L.eppi('#e8ecf1','БУФЕР')],['mg','Хлорид магния',L.eppi('#7fb2ff','MgCl₂')],['dntp','Нуклеотиды',L.eppi('#f0c419')],['primer','Праймеры',L.eppi('#5fd49c')],['taq','Taq-полимераза',L.eppi('#e2452f')],['tmpl','Матрица',L.eppi('#b77ce0')],['water','Вода без нуклеаз',L.eppi('#cfe6f7','H₂O')]];
const NEED=['mg','dntp','primer','taq','tmpl'];
const WHY={mg:'ионы магния: кофактор, необходимый для работы полимеразы',dntp:'без нуклеотидов новая цепь не строится',primer:'без праймеров полимераза не может начать синтез',taq:'без полимеразы новая цепь не синтезируется',tmpl:'без матрицы нечего копировать'};
const STEPS=['Добавить к крови лизирующий раствор','Центрифугировать и выделить ДНК','Собрать реакционную смесь','Поставить в амплификатор и выбрать программу','Перенести продукт в камеру для электрофореза','Внести образцы в лунки и включить ток','Прочитать результат в ультрафиолете'];
let s,cs;
const next=()=>'Следующий шаг: '+LAB.lc(STEPS[Math.min(s.k,6)])+'.';
const M={
 canDrag:id=>!(id==='sample'&&s.inC)&&!(id==='balance'&&s.balIn)&&!(id==='tmpl'&&s.k<2),
 render(){
  L.steps(STEPS,s.k);
  const st=$('#stage');st.classList.toggle('empty',!!s.inC);
  const chips=COMP.map(c=>`<span class="chip${s.mix.has(c[0])?' on':''}">${s.mix.has(c[0])?'✓ ':''}${c[1].split(' (')[0]}</span>`).join('');
  st.innerHTML=s.inC?'ОБРАЗЕЦ В ЦЕНТРИФУГЕ':s.k<2?L.wrap(L.tube({cap:'#7b4fd0',liq:s.k?'rgba(150,20,30,.7)':'rgba(120,10,20,.88)',lvl:150,lab:['КРОВЬ','']}),s.k?'Лизат':'Кровь в пробирке с антикоагулянтом'):
    `<div>${L.micro({liq:s.mix.size?(s.k>=4?'rgba(183,124,224,.55)':'rgba(200,220,240,.55)'):0,lvl:Math.max(150,200-s.mix.size*7)})}<div class="cap">${s.k>=4?'Продукт амплификации':'Реакционная пробирка, 0,2 мл'}</div>${s.k===2?`<div class="chips" style="justify-content:center">${chips}</div>`:''}</div>`;
  st.setAttribute('aria-label',s.k<2?'Пробирка с кровью':'Реакционная пробирка');
  $$('#tray .it').forEach(e=>{const id=e.dataset.item;e.hidden=(s.k<2&&COMP.some(c=>c[0]===id))||(s.k>=2&&(id==='lysis'||id==='balance'));e.classList.toggle('used',s.mix.has(id))});
  $('#slotA').setAttribute('fill',s.inC?'#7b4fd0':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#startC').disabled=L.busy||!s.inC;
  L.info('amp',s.k>=4?'Программа завершена':'');
  L.hilite();
  if(!L.busy)L.status(s.k>=6?'интерпретация результата':s.k>=4?'продукт готов':'ожидает действия');
 },
 act(a,b){
  if(L.busy)return L.msg('Подождите, идёт процесс…');
  if(a===b)return;const k=s.k;
  if(a==='giemsa')return L.err('Краска Гимзы предназначена для окрашивания хромосом. ДНК в геле выявляет флуоресцентный краситель, заранее добавленный в гель.');
  if(a==='balance'&&b==='centrifuge'){if(s.balIn)return;s.balIn=1;return L.msg(s.inC?'Центрифуга уравновешена. Нажмите кнопку «Пуск».':'Противовес установлен в противоположное гнездо.','ok')}
  const comp=COMP.find(c=>c[0]===a);
  if(comp&&b==='sample'){
    if(k<2)return L.err('Сначала нужно выделить ДНК из крови. '+next());
    if(k>2)return L.err('Реакционная смесь уже амплифицирована, в неё больше ничего не добавляют.');
    if(s.mix.has(a))return L.msg(comp[1]+' уже добавлен(а).');
    s.mix.add(a);const left=COMP.length-s.mix.size;
    return L.msg(comp[1]+' добавлен(а). '+(left?`Осталось компонентов: ${left} .`:'Все компоненты добавлены. Перенесите пробирку в амплификатор.'),'ok');
  }
  switch(a+'>'+b){
  case 'lysis>sample': if(k>0)return L.msg('Лизирующий раствор уже добавлен. '+next());
    s.k=1;return L.msg('Лизирующий раствор растворил оболочки клеток и ядер, ДНК вышла в раствор. Теперь центрифугируйте.','ok');
  case 'sample>centrifuge':
    if(k===0)return L.err('Клетки ещё не разрушены. Сначала добавьте лизирующий раствор.');
    if(k>1)return L.err('Реакционную пробирку на этом этапе центрифугировать не нужно. '+next());
    s.inC=1;return L.msg(s.balIn?'Пробирка в гнезде. Нажмите кнопку «Пуск».':'Пробирка в гнезде. Поставьте пробирку-противовес в противоположное гнездо.','ok');
  case 'sample>amp':
    if(k<2)return L.err('Кровь не ставят напрямую в амплификатор. '+next());
    if(k>3)return L.msg('Амплификация уже завершена. '+next());
    if(!s.mix.size)return L.err('Пробирка пуста. Сначала соберите реакционную смесь.');
    return openAmp();
  case 'sample>gel':
    if(k<4)return L.err(k<2?'Для электрофореза нужен продукт амплификации. '+next():'Сначала проведите амплификацию. '+next());
    return openGel();
  default: return L.err('Такого действия нет в протоколе. '+next());
  }
 },
 reset(){
  L.resetCore();cs=L.pick(CASES);s={k:0,mix:new Set(),gel:{}};
  L.patient({...cs,task:'Исследуемый участок: '+cs.target+' и ген бета-глобина в качестве внутреннего контроля.'});
  L.closeModal();L.msg('Для начала перетащите лизирующий раствор к пробирке с кровью в центре.');M.render();
 },
 mount(root){
  L.shell(root,{title:'ПОЛИМЕРАЗНАЯ ЦЕПНАЯ РЕАКЦИЯ',reset:M.reset});
  L.tray([{id:'lysis',lab:'Лизирующий раствор',svg:L.bottle('white','blue',['ЛИЗИРУЮЩИЙ','БУФЕР'],'#2e7de0')},{id:'balance',lab:'Пробирка-противовес',svg:L.balance},...COMP.map(c=>({id:c[0],lab:c[1],svg:c[2]})),{id:'giemsa',lab:'Краска Гимзы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}]);
  L.apps([{id:'centrifuge',lab:'Центрифуга',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Пуск</button>'},{id:'amp',lab:'Амплификатор',svg:L.ampSvg},{id:'gel',lab:'Камера для электрофореза',svg:L.gelSvg}]);
  $('#startC').onclick=()=>{if(L.busy)return;if(!s.inC)return L.err('В центрифуге нет пробирки.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('Центрифуга не уравновешена! Поставьте пробирку-противовес в противоположное гнездо.')}
    L.spin(2600,'Лизат центрифугируется через колонку и промывается (несколько этапов сокращены)…',()=>{s.inC=0;s.k=2;L.msg('ДНК выделена и очищена. Она стоит на полке как «Матрица». Теперь добавляйте компоненты в реакционную пробирку в центре.','ok')});
  };
  L.mod=M;M.reset();
 }
};

/* ---------- amplifier ---------- */
function openAmp(){
  L.status('выбор программы');
  const sel=(id,lab,opts)=>`<label>${lab}<select class="btn" id="${id}"><option value="">выберите</option>${opts.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
  L.modal(`<h2>Амплификатор</h2><p class="note" style="max-width:70ch">Один цикл состоит из трёх этапов. Выберите температуру каждого этапа и число циклов.</p>
   <div class="prog">${sel('den','Денатурация, °C',[55,72,95])}${sel('ann','Отжиг праймеров, °C',[40,58,95])}${sel('ext','Элонгация, °C',[58,72,95])}${sel('cyc','Число циклов',[10,30,60])}</div>
   <div class="gelbox"><svg id="prof" viewBox="0 0 600 200" aria-label="Температурный профиль"></svg></div>
   <div class="row" style="margin-top:12px;align-items:flex-end"><div><div class="note">Цикл</div><div class="cyc" id="cy">0</div></div><div style="margin-left:24px"><div class="note">Копий с одной молекулы</div><div class="cyc" id="cp">1</div></div></div>
   <p class="stat" id="amsg"></p>
   <div class="row"><button class="btn pri" id="run">Пуск</button><button class="btn" id="close">Вернуться к столу</button></div>`);
  $('#close').onclick=L.closeModal;
  const prof=()=>{const v=['den','ann','ext'].map(i=>+$('#'+i).value||25);const y=t=>180-(t-20)/80*160;
    let p=`M10 ${y(25)}`,x=10;for(let c=0;c<3;c++){[[v[0],50],[v[1],50],[v[2],50]].forEach(([t,w])=>{p+=` L${x+8} ${y(t)} L${x+w} ${y(t)}`;x+=w})}
    $('#prof').innerHTML=`<g stroke="rgba(255,255,255,.1)">${[20,40,60,80,100].map(t=>`<line x1="0" x2="600" y1="${y(t)}" y2="${y(t)}"/>`).join('')}</g>${[95,72,58,40].map(t=>`<text x="590" y="${y(t)-4}" text-anchor="end" font-size="11" fill="#6f7a96">${t} °C</text>`).join('')}<path d="${p}" fill="none" stroke="#ff9a5c" stroke-width="3"/><text x="10" y="196" font-size="11" fill="#6f7a96">Первые 3 цикла</text>`};
  $$('.prog select').forEach(x=>x.onchange=prof);prof();
  $('#run').onclick=()=>{
    const v={den:+$('#den').value,ann:+$('#ann').value,ext:+$('#ext').value,cyc:+$('#cyc').value};
    if(!v.den||!v.ann||!v.ext||!v.cyc)return $('#amsg').innerHTML='<span style="color:var(--err)">Выберите все параметры.</span>';
    $('#run').disabled=true;$('#close').disabled=true;$('#aDisp').textContent=v.den+' °C';$('#aLed').setAttribute('fill','#5fd49c');
    let c=0;const g=L.gen,t=setInterval(()=>{if(g!==L.gen)return clearInterval(t);c++;$('#cy').textContent=c;
      const ok=v.den===95&&v.ann!==95&&v.ext!==95,n=ok?2**c:1;$('#cp').textContent=n>=1e9?(n/1e9).toLocaleString(LAB.loc,{maximumFractionDigits:1})+' миллиарда':n>=1e6?(n/1e6).toLocaleString(LAB.loc,{maximumFractionDigits:1})+' миллиона':n.toLocaleString(LAB.loc);
      if(c>=v.cyc){clearInterval(t);finishAmp(v)}},Math.max(25,2400/v.cyc));
  };
}
function finishAmp(v){
  const notes=[];let q=1,extra=0,smear=0;
  if(v.den!==95){q=0;notes.push(`Денатурации при ${v.den} °C недостаточно: двойная цепь не расходится, праймеры не могут присоединиться. Цепи расходятся при 94–95 °C.`)}
  if(v.ann===95){q=0;notes.push('При 95 °C праймеры не могут присоединиться к матрице. Обычно температура отжига 55–65 °C.')}
  if(v.ann===40){extra=1;notes.push('Температура отжига слишком низкая: праймеры присоединяются и к неспецифическим участкам и дают лишние полосы.')}
  if(v.ext===95){q=0;notes.push('При 95 °C цепь не удлиняется. Оптимальная температура Taq-полимеразы 72 °C.')}
  if(v.ext===58&&q)q=Math.min(q,.45),notes.push('При 58 °C полимераза работает медленно, продукта будет мало. Эффективная температура 72 °C.');
  if(v.cyc===10&&q)q=Math.min(q,.3),notes.push('10 циклов мало: продукт на геле виден слабо. Обычно достаточно 25–35 циклов.');
  if(v.cyc===60&&q)smear=1,notes.push('Слишком много циклов: реагенты истощаются и накапливаются неспецифические продукты.');
  const miss=NEED.filter(x=>!s.mix.has(x));
  if(miss.length){q=0;notes.push('В смеси не хватает: '+miss.map(x=>LAB.lc(COMP.find(c=>c[0]===x)[1].split(' (')[0])+' ('+WHY[x]+')').join('; ')+'.')}
  if(!s.mix.has('buffer')&&q)q=Math.min(q,.5),notes.push('Буфер не добавлен: pH и солевой состав неподходящие, продукта мало.');
  s.res={q,extra,smear,notes};s.k=4;
  $('#aDisp').textContent='ГОТОВ';$('#aLed').setAttribute('fill','#59616c');
  $('#amsg').innerHTML='Программа завершена. Результат будет виден при гель-электрофорезе.';$('#close').disabled=false;
  L.msg('Амплификация завершена. Перенесите пробирку в камеру для электрофореза.','ok');M.render();
}

/* ---------- gel ---------- */
const Y=bp=>70+(Math.log10(1000)-Math.log10(bp))/1*250;
function openGel(){
  L.status('электрофорез');
  const g=s.gel;g.wells=g.wells||[null,null,null,null,null];g.pick=null;
  const items=[['marker','Маркер (100–1000 пар нуклеотидов)'],['patient','Образец пациента'],['neg','Отрицательный контроль (без матрицы)']];
  L.modal(`<h2>Гель-электрофорез</h2><p class="note" style="max-width:72ch">Выберите образец, затем нажмите на лунку. Внесите все три образца, проверьте расположение электродов и включите ток.</p>
   <div class="chips" id="smp">${items.map(i=>`<button class="chip" data-s="${i[0]}">${i[1]}</button>`).join('')}</div>
   <div class="gelbox"><svg id="gelv" viewBox="0 0 600 360" aria-label="Агарозный гель"></svg></div>
   <div id="pol" class="row" style="margin-top:12px"><span>У какого электрода должны быть лунки?</span><button class="btn" data-p="neg">Отрицательный электрод (катод, чёрный)</button><button class="btn" data-p="pos">Положительный электрод (анод, красный)</button></div>
   <p class="stat" id="gmsg"></p>
   <div class="row"><button class="btn pri" id="cur" disabled>Включить ток</button><button class="btn" id="uv" disabled>Посмотреть в ультрафиолете</button><button class="btn" id="close">Вернуться к столу</button></div>
   <div id="interp" hidden><h3 style="margin-top:16px">${cs.q}</h3><div class="row" id="opts">${cs.opts.map((o,i)=>`<button class="btn" data-o="${i}">${o}</button>`).join('')}</div><div class="fb" id="gfb" hidden></div></div>`);
  $('#close').onclick=L.closeModal;
  const lanes=(phase,t)=>{
    let out=`<rect x="20" y="20" width="560" height="320" rx="8" fill="rgba(170,200,230,.35)"/>${phase==='uv'?'<rect class="uvbg" x="20" y="20" width="560" height="320" rx="8" fill="#07060c"/>':''}<text x="26" y="16" font-size="12" fill="#ccc">− катод</text><text x="574" y="356" text-anchor="end" font-size="12" fill="#ff8a8a">+ анод</text>`;
    g.wells.forEach((w,i)=>{const x=80+i*105;out+=`<rect class="well" data-w="${i}" x="${x-26}" y="34" width="52" height="16" rx="2" fill="${w?'#2a3c8f':'#0d1524'}" stroke="${g.pick?'#ffd166':'none'}" style="cursor:pointer"/><text x="${x}" y="68" text-anchor="middle" font-size="11" fill="${phase==='uv'?'#888':'#223'}">${w?{marker:'Маркер',patient:'Пациент',neg:'Контроль'}[w]:i+1}</text>`;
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
  $('#smp').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||g.ran)return;g.pick=b.dataset.s;$$('#smp .chip').forEach(x=>x.classList.toggle('on',x===b));$('#gmsg').textContent='Теперь нажмите на пустую лунку.';draw()};
  $('#gelv').onclick=e=>{const w=e.target.closest('.well');if(!w||g.ran)return;if(!g.pick)return $('#gmsg').textContent='Сначала выберите образец.';
    const i=+w.dataset.w;g.wells=g.wells.map(x=>x===g.pick?null:x);g.wells[i]=g.pick;g.pick=null;$$('#smp .chip').forEach(x=>x.classList.remove('on'));
    const ready=['marker','patient','neg'].every(x=>g.wells.includes(x));$('#gmsg').textContent=ready?'Все образцы внесены.':'';$('#cur').disabled=!ready||!g.pol;draw()};
  $('#pol').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;
    if(b.dataset.p==='pos'){L.errs++;return $('#gmsg').innerHTML='<span style="color:var(--err)">ДНК заряжена отрицательно из-за фосфатных групп, поэтому движется к положительному электроду. Если лунки у положительного электрода, образец выйдет из геля.</span>'}
    g.pol=1;$$('#pol .btn').forEach(x=>{x.disabled=true;if(x===b)x.classList.add('good')});
    $('#gmsg').textContent='Верно: молекулы движутся от катода к аноду, мелкие фрагменты движутся быстрее.';
    $('#cur').disabled=!['marker','patient','neg'].every(x=>g.wells.includes(x))};
  $('#cur').onclick=()=>{g.ran=1;$('#cur').disabled=true;s.k=5;M.render();$('#gmsg').textContent='Светлые полосы схематично показывают разделение маркера. В настоящем геле они видны только в ультрафиолете.';const gen=L.gen;L.tween(3600,t=>{if(gen!==L.gen)return false;draw('run',t)},()=>{s.k=6;M.render();$('#uv').disabled=false;$('#gmsg').textContent='Электрофорез завершён (120 вольт, 30 минут, время ускорено).'})};
  $('#uv').onclick=()=>{draw('uv');$('#uv').disabled=true;$('#interp').hidden=false;$('#gmsg').textContent='Сравните положение полос с маркером. Полоса внутреннего контроля должна быть на уровне 500 пар нуклеотидов.'};
  $('#opts').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;
    const right=s.res.q?cs.ok:2,ok=+b.dataset.o===right,f=$('#gfb');f.hidden=false;
    const fail='В дорожке пациента нет даже полосы внутреннего контроля, значит, реакция не удалась и результат интерпретировать нельзя.';
    f.innerHTML=(ok?'<b>Верно.</b> ':'<b>Неверно.</b> ')+(s.res.q?cs.ex:fail)+(s.res.notes.length?'<br><br><b>Замечания по протоколу:</b><br>'+s.res.notes.join('<br>'):'')+`<br><span class="note">Ошибки при подготовке: ${L.errs}.</span>`;
    $$('#opts .btn').forEach(x=>{x.disabled=true;if(+x.dataset.o===right)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Работа завершена. Результат интерпретирован верно.':'Работа завершена. Прочитайте объяснение.',ok?'ok':'err')};
  if(g.ran){draw('uv');$('#interp').hidden=false;$('#cur').disabled=true;$('#pol').hidden=true}
}
L.MODS.pcr=M;L._p={get cs(){return cs},get s(){return s}};
}
