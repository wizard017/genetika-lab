{
const L=LAB,$=L.$,$$=L.$$;
const CASES=[
 {id:'sry+',who:'Жаңа туған нәресте, 3 күндік',info:'Сыртқы жыныс мүшелерінің құрылысы анық емес. Генетикалық жынысын анықтау үшін Y-хромосомадағы SRY генін іздейміз.',target:'SRY гені',tsize:250,has:1,
  q:'Нәтиже нені көрсетеді?',opts:['SRY гені анықталды: Y-хромосома материалы бар','SRY гені анықталмады: Y-хромосома материалы жоқ','Реакция сәтсіз өтті, қайталау керек'],ok:0,ex:'Пациент жолағында ішкі бақылау (500 жұп негіз) да, SRY гені (250 жұп негіз) де бар. Демек, нәрестеде Y-хромосома материалы бар.'},
 {id:'sry-',who:'Жаңа туған нәресте, 5 күндік',info:'Сыртқы жыныс мүшелерінің құрылысы анық емес. Генетикалық жынысын анықтау үшін Y-хромосомадағы SRY генін іздейміз.',target:'SRY гені',tsize:250,has:0,
  q:'Нәтиже нені көрсетеді?',opts:['SRY гені анықталды: Y-хромосома материалы бар','SRY гені анықталмады: Y-хромосома материалы жоқ','Реакция сәтсіз өтті, қайталау керек'],ok:1,ex:'Ішкі бақылау жолағы (500 жұп негіз) бар, яғни реакция дұрыс өтті. SRY генінің жолағы жоқ, демек Y-хромосома материалы анықталмады.'},
 {id:'dmd-',who:'Ұл бала, 6 жаста',info:'Жиі құлайды, баспалдақпен көтерілуі қиын, балтыр бұлшықеттері ұлғайған, еденнен тұрғанда қолымен аяғына сүйенеді (Говерс белгісі). Дистрофин генінің 45-экзонын тексереміз.',target:'Дистрофин генінің 45-экзоны',tsize:300,has:0,
  q:'Нәтиже нені көрсетеді?',opts:['45-экзонның делециясы анықталды','Делеция анықталмады','Реакция сәтсіз өтті, қайталау керек'],ok:0,ex:'Ішкі бақылау жолағы бар, ал 45-экзонның жолағы жоқ. Ер баланың X-хромосомасы біреу, сондықтан жолақтың болмауы делецияны білдіреді. Бұл Дюшенн бұлшықет дистрофиясына тән.'},
 {id:'dmd+',who:'Ұл бала, 5 жаста',info:'Жүгіргенде тез шаршайды. Отбасында Дюшенн миодистрофиясы болған, сондықтан дистрофин генінің 45-экзонын тексереміз.',target:'Дистрофин генінің 45-экзоны',tsize:300,has:1,
  q:'Нәтиже нені көрсетеді?',opts:['45-экзонның делециясы анықталды','Делеция анықталмады','Реакция сәтсіз өтті, қайталау керек'],ok:1,ex:'Ішкі бақылау жолағы да, 45-экзонның жолағы да бар. Бұл экзонның делециясы жоқ. Диагнозды толық жоққа шығару үшін басқа экзондарды да тексеру керек.'}
];
const COMP=[['buffer','Буфер',L.eppi('#e8ecf1','БУФЕР')],['mg','Магний хлориді',L.eppi('#7fb2ff','MgCl₂')],['dntp','Нуклеотидтер',L.eppi('#f0c419')],['primer','Праймерлер',L.eppi('#5fd49c')],['taq','Taq полимеразасы',L.eppi('#e2452f')],['tmpl','Матрица',L.eppi('#b77ce0')],['water','Нуклеазасыз су',L.eppi('#cfe6f7','H₂O')]];
const NEED=['mg','dntp','primer','taq','tmpl'];
const WHY={mg:'магний иондары полимеразаның жұмысына қажет кофактор',dntp:'нуклеотидтерсіз жаңа тізбек құрылмайды',primer:'праймерлерсіз полимераза синтезді бастай алмайды',taq:'полимеразасыз жаңа тізбек синтезделмейді',tmpl:'матрицасыз көшіретін нысана жоқ'};
const STEPS=['Қанға лизис ерітіндісін қосу','Центрифугалап, дезоксирибонуклеин қышқылын бөліп алу','Реакциялық қоспаны жинау','Амплификаторға қойып, бағдарламаны таңдау','Өнімді электрофорез камерасына апару','Ұяшықтарға үлгілерді тамызып, ток қосу','Нәтижені ультракүлгін жарықта оқу'];
let s,cs;
const next=()=>'Келесі қадам: '+LAB.lc(STEPS[Math.min(s.k,6)])+'.';
const M={
 canDrag:id=>!(id==='sample'&&s.inC)&&!(id==='balance'&&s.balIn)&&!(id==='tmpl'&&s.k<2),
 render(){
  L.steps(STEPS,s.k);
  const st=$('#stage');st.classList.toggle('empty',!!s.inC);
  const chips=COMP.map(c=>`<span class="chip${s.mix.has(c[0])?' on':''}">${s.mix.has(c[0])?'✓ ':''}${c[1].split(' (')[0]}</span>`).join('');
  st.innerHTML=s.inC?'ҮЛГІ ЦЕНТРИФУГАДА':s.k<2?L.wrap(L.tube({cap:'#7b4fd0',liq:s.k?'rgba(150,20,30,.7)':'rgba(120,10,20,.88)',lvl:150,lab:['ҚАН','']}),s.k?'Лизат':'Антикоагулянты бар пробиркадағы қан'):
    `<div>${L.micro({liq:s.mix.size?(s.k>=4?'rgba(183,124,224,.55)':'rgba(200,220,240,.55)'):0,lvl:Math.max(150,200-s.mix.size*7)})}<div class="cap">${s.k>=4?'Амплификация өнімі':'Реакциялық пробирка, 0,2 мл'}</div>${s.k===2?`<div class="chips" style="justify-content:center">${chips}</div>`:''}</div>`;
  st.setAttribute('aria-label',s.k<2?'Қан пробиркасы':'Реакциялық пробирка');
  $$('#tray .it').forEach(e=>{const id=e.dataset.item;e.hidden=(s.k<2&&COMP.some(c=>c[0]===id))||(s.k>=2&&(id==='lysis'||id==='balance'));e.classList.toggle('used',s.mix.has(id))});
  $('#slotA').setAttribute('fill',s.inC?'#7b4fd0':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#startC').disabled=L.busy||!s.inC;
  L.info('amp',s.k>=4?'Бағдарлама аяқталды':'');
  L.hilite();
  if(!L.busy)L.status(s.k>=6?'нәтижені түсіндіру':s.k>=4?'өнім дайын':'әрекетіңізді күтуде');
 },
 act(a,b){
  if(L.busy)return L.msg('Күте тұрыңыз, процесс жүріп жатыр…');
  if(a===b)return;const k=s.k;
  if(a==='giemsa')return L.err('Гимза бояуы хромосомаларды бояуға арналған. Гельдегі дезоксирибонуклеин қышқылын флуоресценттік бояғыш көрсетеді, ол гельге алдын ала қосылған.');
  if(a==='balance'&&b==='centrifuge'){if(s.balIn)return;s.balIn=1;return L.msg(s.inC?'Центрифуга теңгерілді. «Іске қосу» батырмасын басыңыз.':'Теңгергіш қарсы ұяға қойылды.','ok')}
  const comp=COMP.find(c=>c[0]===a);
  if(comp&&b==='sample'){
    if(k<2)return L.err('Алдымен қаннан дезоксирибонуклеин қышқылын бөліп алу керек. '+next());
    if(k>2)return L.err('Реакциялық қоспа амплификацияланып қойды, оған енді компонент қосылмайды.');
    if(s.mix.has(a))return L.msg(comp[1]+' қосылған.');
    s.mix.add(a);const left=COMP.length-s.mix.size;
    return L.msg(comp[1]+' қосылды. '+(left?`Тағы ${left} компонент қалды.`:'Барлық компонент қосылды. Пробирканы амплификаторға апарыңыз.'),'ok');
  }
  switch(a+'>'+b){
  case 'lysis>sample': if(k>0)return L.msg('Лизис ерітіндісі қосылған. '+next());
    s.k=1;return L.msg('Лизис ерітіндісі жасуша мен ядро қабықшаларын ерітті, дезоксирибонуклеин қышқылы ерітіндіге шықты. Енді центрифугалаңыз.','ok');
  case 'sample>centrifuge':
    if(k===0)return L.err('Жасушалар әлі ыдырамаған. Алдымен лизис ерітіндісін қосыңыз.');
    if(k>1)return L.err('Реакциялық пробирканы бұл кезеңде центрифугалаудың қажеті жоқ. '+next());
    s.inC=1;return L.msg(s.balIn?'Пробирка ұяда. «Іске қосу» батырмасын басыңыз.':'Пробирка ұяда. Қарсы ұяға теңгергіш пробирка қойыңыз.','ok');
  case 'sample>amp':
    if(k<2)return L.err('Қанды тікелей амплификаторға салмаймыз. '+next());
    if(k>3)return L.msg('Амплификация аяқталған. '+next());
    if(!s.mix.size)return L.err('Пробирка бос. Алдымен реакциялық қоспаны жинаңыз.');
    return openAmp();
  case 'sample>gel':
    if(k<4)return L.err(k<2?'Электрофорезге амплификация өнімі керек. '+next():'Алдымен амплификация жүргізіңіз. '+next());
    return openGel();
  default: return L.err('Бұл әрекет хаттамада жоқ. '+next());
  }
 },
 reset(){
  L.resetCore();cs=L.pick(CASES);s={k:0,mix:new Set(),gel:{}};
  L.patient({...cs,task:'Зерттелетін аймақ: '+cs.target+' және ішкі бақылау ретінде бета-глобин гені.'});
  L.closeModal();L.msg('Бастау үшін лизис ерітіндісін ортадағы қан пробиркасына сүйреңіз.');M.render();
 },
 mount(root){
  L.shell(root,{title:'ПОЛИМЕРАЗАЛЫҚ ТІЗБЕКТІ РЕАКЦИЯ',reset:M.reset});
  L.tray([{id:'lysis',lab:'Лизис ерітіндісі',svg:L.bottle('white','blue',['ЛИЗИС','БУФЕРІ'],'#2e7de0')},{id:'balance',lab:'Теңгергіш пробирка',svg:L.balance},...COMP.map(c=>({id:c[0],lab:c[1],svg:c[2]})),{id:'giemsa',lab:'Гимза бояуы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}]);
  L.apps([{id:'centrifuge',lab:'Центрифуга',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Іске қосу</button>'},{id:'amp',lab:'Амплификатор',svg:L.ampSvg},{id:'gel',lab:'Электрофорез камерасы',svg:L.gelSvg}]);
  $('#startC').onclick=()=>{if(L.busy)return;if(!s.inC)return L.err('Центрифугада пробирка жоқ.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('Центрифуга теңгерілмеген! Қарсы ұяға теңгергіш пробирка қойыңыз.')}
    L.spin(2600,'Лизат колонка арқылы центрифугаланып, жуылуда (бірнеше кезең қысқартылған)…',()=>{s.inC=0;s.k=2;L.msg('Дезоксирибонуклеин қышқылы бөлініп, тазартылды. Ол сөреде «Матрица» болып тұр. Енді ортадағы реакциялық пробиркаға компоненттерді қосыңыз.','ok')});
  };
  L.mod=M;M.reset();
 }
};

/* ---------- amplifier ---------- */
function openAmp(){
  L.status('бағдарламаны таңдау');
  const sel=(id,lab,opts)=>`<label>${lab}<select class="btn" id="${id}"><option value="">таңдаңыз</option>${opts.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
  L.modal(`<h2>Амплификатор</h2><p class="note" style="max-width:70ch">Бір цикл үш кезеңнен тұрады. Әр кезеңнің температурасын және циклдар санын таңдаңыз.</p>
   <div class="prog">${sel('den','Денатурация, °C',[55,72,95])}${sel('ann','Праймерлердің қосылуы, °C',[40,58,95])}${sel('ext','Тізбектің ұзаруы, °C',[58,72,95])}${sel('cyc','Циклдар саны',[10,30,60])}</div>
   <div class="gelbox"><svg id="prof" viewBox="0 0 600 200" aria-label="Температура профилі"></svg></div>
   <div class="row" style="margin-top:12px;align-items:flex-end"><div><div class="note">Цикл</div><div class="cyc" id="cy">0</div></div><div style="margin-left:24px"><div class="note">Бір молекуладан алынатын көшірмелер</div><div class="cyc" id="cp">1</div></div></div>
   <p class="stat" id="amsg"></p>
   <div class="row"><button class="btn pri" id="run">Іске қосу</button><button class="btn" id="close">Үстелге оралу</button></div>`);
  $('#close').onclick=L.closeModal;
  const prof=()=>{const v=['den','ann','ext'].map(i=>+$('#'+i).value||25);const y=t=>180-(t-20)/80*160;
    let p=`M10 ${y(25)}`,x=10;for(let c=0;c<3;c++){[[v[0],50],[v[1],50],[v[2],50]].forEach(([t,w])=>{p+=` L${x+8} ${y(t)} L${x+w} ${y(t)}`;x+=w})}
    $('#prof').innerHTML=`<g stroke="rgba(255,255,255,.1)">${[20,40,60,80,100].map(t=>`<line x1="0" x2="600" y1="${y(t)}" y2="${y(t)}"/>`).join('')}</g>${[95,72,58,40].map(t=>`<text x="590" y="${y(t)-4}" text-anchor="end" font-size="11" fill="#6f7a96">${t} °C</text>`).join('')}<path d="${p}" fill="none" stroke="#ff9a5c" stroke-width="3"/><text x="10" y="196" font-size="11" fill="#6f7a96">Алғашқы 3 цикл</text>`};
  $$('.prog select').forEach(x=>x.onchange=prof);prof();
  $('#run').onclick=()=>{
    const v={den:+$('#den').value,ann:+$('#ann').value,ext:+$('#ext').value,cyc:+$('#cyc').value};
    if(!v.den||!v.ann||!v.ext||!v.cyc)return $('#amsg').innerHTML='<span style="color:var(--err)">Барлық параметрді таңдаңыз.</span>';
    $('#run').disabled=true;$('#close').disabled=true;$('#aDisp').textContent=v.den+' °C';$('#aLed').setAttribute('fill','#5fd49c');
    let c=0;const g=L.gen,t=setInterval(()=>{if(g!==L.gen)return clearInterval(t);c++;$('#cy').textContent=c;
      const ok=v.den===95&&v.ann!==95&&v.ext!==95,n=ok?2**c:1;$('#cp').textContent=n>=1e9?(n/1e9).toLocaleString(LAB.loc,{maximumFractionDigits:1})+' миллиард':n>=1e6?(n/1e6).toLocaleString(LAB.loc,{maximumFractionDigits:1})+' миллион':n.toLocaleString(LAB.loc);
      if(c>=v.cyc){clearInterval(t);finishAmp(v)}},Math.max(25,2400/v.cyc));
  };
}
function finishAmp(v){
  const notes=[];let q=1,extra=0,smear=0;
  if(v.den!==95){q=0;notes.push(`Денатурацияда ${v.den} °C жеткіліксіз: қос тізбек ажырамайды, праймерлер қосыла алмайды. Тізбектер 94–95 °C-та ажырайды.`)}
  if(v.ann===95){q=0;notes.push('Праймерлер 95 °C-та матрицаға қосыла алмайды. Әдетте қосылу температурасы 55–65 °C болады.')}
  if(v.ann===40){extra=1;notes.push('Қосылу температурасы тым төмен: праймерлер спецификалық емес жерлерге де қосылып, артық жолақтар береді.')}
  if(v.ext===95){q=0;notes.push('95 °C-та тізбек ұзармайды. Taq полимеразасының оптималды температурасы 72 °C.')}
  if(v.ext===58&&q)q=Math.min(q,.45),notes.push('58 °C-та полимераза баяу жұмыс істейді, өнім аз болады. Тиімді температура 72 °C.');
  if(v.cyc===10&&q)q=Math.min(q,.3),notes.push('10 цикл аз: өнім гельде әлсіз көрінеді. Әдетте 25–35 цикл жеткілікті.');
  if(v.cyc===60&&q)smear=1,notes.push('Циклдар тым көп: реагенттер таусылып, спецификалық емес өнімдер жиналады.');
  const miss=NEED.filter(x=>!s.mix.has(x));
  if(miss.length){q=0;notes.push('Қоспада жетіспейді: '+miss.map(x=>LAB.lc(COMP.find(c=>c[0]===x)[1].split(' (')[0])+' ('+WHY[x]+')').join('; ')+'.')}
  if(!s.mix.has('buffer')&&q)q=Math.min(q,.5),notes.push('Буфер қосылмаған: рН мен тұз құрамы қолайсыз, өнім аз.');
  s.res={q,extra,smear,notes};s.k=4;
  $('#aDisp').textContent='ДАЙЫН';$('#aLed').setAttribute('fill','#59616c');
  $('#amsg').innerHTML='Бағдарлама аяқталды. Нәтижесі гель-электрофорезде көрінеді.';$('#close').disabled=false;
  L.msg('Амплификация аяқталды. Пробирканы электрофорез камерасына апарыңыз.','ok');M.render();
}

/* ---------- gel ---------- */
const Y=bp=>70+(Math.log10(1000)-Math.log10(bp))/1*250;
function openGel(){
  L.status('электрофорез');
  const g=s.gel;g.wells=g.wells||[null,null,null,null,null];g.pick=null;
  const items=[['marker','Маркер (100–1000 жұп негіз)'],['patient','Пациент үлгісі'],['neg','Теріс бақылау (матрицасыз)']];
  L.modal(`<h2>Гель-электрофорез</h2><p class="note" style="max-width:72ch">Үлгіні таңдап, содан кейін ұяшықты басыңыз. Үш үлгінің бәрін тамызыңыз, электродтардың дұрыс орналасқанын тексеріп, ток қосыңыз.</p>
   <div class="chips" id="smp">${items.map(i=>`<button class="chip" data-s="${i[0]}">${i[1]}</button>`).join('')}</div>
   <div class="gelbox"><svg id="gelv" viewBox="0 0 600 360" aria-label="Агарозды гель"></svg></div>
   <div id="pol" class="row" style="margin-top:12px"><span>Ұяшықтар қай электрод жағында болуы керек?</span><button class="btn" data-p="neg">Теріс электрод (катод, қара)</button><button class="btn" data-p="pos">Оң электрод (анод, қызыл)</button></div>
   <p class="stat" id="gmsg"></p>
   <div class="row"><button class="btn pri" id="cur" disabled>Ток қосу</button><button class="btn" id="uv" disabled>Ультракүлгін жарықта қарау</button><button class="btn" id="close">Үстелге оралу</button></div>
   <div id="interp" hidden><h3 style="margin-top:16px">${cs.q}</h3><div class="row" id="opts">${cs.opts.map((o,i)=>`<button class="btn" data-o="${i}">${o}</button>`).join('')}</div><div class="fb" id="gfb" hidden></div></div>`);
  $('#close').onclick=L.closeModal;
  const lanes=(phase,t)=>{
    let out=`<rect x="20" y="20" width="560" height="320" rx="8" fill="rgba(170,200,230,.35)"/>${phase==='uv'?'<rect class="uvbg" x="20" y="20" width="560" height="320" rx="8" fill="#07060c"/>':''}<text x="26" y="16" font-size="12" fill="#ccc">− катод</text><text x="574" y="356" text-anchor="end" font-size="12" fill="#ff8a8a">+ анод</text>`;
    g.wells.forEach((w,i)=>{const x=80+i*105;out+=`<rect class="well" data-w="${i}" x="${x-26}" y="34" width="52" height="16" rx="2" fill="${w?'#2a3c8f':'#0d1524'}" stroke="${g.pick?'#ffd166':'none'}" style="cursor:pointer"/><text x="${x}" y="68" text-anchor="middle" font-size="11" fill="${phase==='uv'?'#888':'#223'}">${w?{marker:'Маркер',patient:'Пациент',neg:'Бақылау'}[w]:i+1}</text>`;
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
  $('#smp').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||g.ran)return;g.pick=b.dataset.s;$$('#smp .chip').forEach(x=>x.classList.toggle('on',x===b));$('#gmsg').textContent='Енді бос ұяшықты басыңыз.';draw()};
  $('#gelv').onclick=e=>{const w=e.target.closest('.well');if(!w||g.ran)return;if(!g.pick)return $('#gmsg').textContent='Алдымен үлгіні таңдаңыз.';
    const i=+w.dataset.w;g.wells=g.wells.map(x=>x===g.pick?null:x);g.wells[i]=g.pick;g.pick=null;$$('#smp .chip').forEach(x=>x.classList.remove('on'));
    const ready=['marker','patient','neg'].every(x=>g.wells.includes(x));$('#gmsg').textContent=ready?'Барлық үлгі тамызылды.':'';$('#cur').disabled=!ready||!g.pol;draw()};
  $('#pol').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;
    if(b.dataset.p==='pos'){L.errs++;return $('#gmsg').innerHTML='<span style="color:var(--err)">Дезоксирибонуклеин қышқылы фосфат топтарына байланысты теріс зарядталған, сондықтан ол оң электродқа қарай жылжиды. Ұяшықтар оң электрод жағында болса, үлгі гельден шығып кетеді.</span>'}
    g.pol=1;$$('#pol .btn').forEach(x=>{x.disabled=true;if(x===b)x.classList.add('good')});
    $('#gmsg').textContent='Дұрыс: молекулалар катодтан анодқа қарай жылжиды, ұсақ фрагменттер жылдамырақ жүреді.';
    $('#cur').disabled=!['marker','patient','neg'].every(x=>g.wells.includes(x))};
  $('#cur').onclick=()=>{g.ran=1;$('#cur').disabled=true;s.k=5;M.render();$('#gmsg').textContent='Ақшыл жолақтар маркердің ажырауын сызба түрінде көрсетеді. Нақты гельде олар тек ультракүлгін жарықта көрінеді.';const gen=L.gen;L.tween(3600,t=>{if(gen!==L.gen)return false;draw('run',t)},()=>{s.k=6;M.render();$('#uv').disabled=false;$('#gmsg').textContent='Электрофорез аяқталды (120 вольт, 30 минут, уақыт жеделдетілген).'})};
  $('#uv').onclick=()=>{draw('uv');$('#uv').disabled=true;$('#interp').hidden=false;$('#gmsg').textContent='Жолақтардың орнын маркермен салыстырыңыз. Ішкі бақылау жолағы 500 жұп негіз деңгейінде болуы керек.'};
  $('#opts').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;
    const right=s.res.q?cs.ok:2,ok=+b.dataset.o===right,f=$('#gfb');f.hidden=false;
    const fail='Пациент жолағында ішкі бақылау жолағы да жоқ, демек реакция сәтсіз өтті және нәтижені түсіндіруге болмайды.';
    f.innerHTML=(ok?'<b>Дұрыс.</b> ':'<b>Қате.</b> ')+(s.res.q?cs.ex:fail)+(s.res.notes.length?'<br><br><b>Хаттама бойынша ескертулер:</b><br>'+s.res.notes.join('<br>'):'')+`<br><span class="note">Дайындық кезіндегі қателер: ${L.errs}.</span>`;
    $$('#opts .btn').forEach(x=>{x.disabled=true;if(+x.dataset.o===right)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Жұмыс аяқталды. Нәтиже дұрыс түсіндірілді.':'Жұмыс аяқталды. Түсіндірмені оқып шығыңыз.',ok?'ok':'err')};
  if(g.ran){draw('uv');$('#interp').hidden=false;$('#cur').disabled=true;$('#pol').hidden=true}
}
L.MODS.pcr=M;L._p={get cs(){return cs},get s(){return s}};
}
