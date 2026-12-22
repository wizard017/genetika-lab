{
const L=LAB,$=L.$,$$=L.$$;
/* reagent: id, full name, short label on tube, base colour after adding (negative) */
const RG=[
 {id:'fe',name:'Темір хлориді, 10% (Феллинг сынамасы)',sh:'Темір хлориді',svg:L.bottle('amber','black',['FeCl₃','10%'],'#6b3a12'),neg:['#d6c05f','өзгеріс жоқ']},
 {id:'dnph',name:'2,4-динитрофенилгидразин',sh:'Динитрофенил­гидразин',svg:L.bottle('amber','red',['ДИНИТРО-','ФЕНИЛ-','ГИДРАЗИН'],'#8a5a00'),neg:['#e6d27a','мөлдір, тұнба жоқ']},
 {id:'ben',name:'Бенедикт реактиві (қыздыру керек)',sh:'Бенедикт реактиві',svg:L.bottle('blue','white',['BENEDICT'],'#173d6b'),neg:['#3a7bd0','көк, өзгермеді'],heat:1},
 {id:'gox',name:'Глюкозаоксидаза тест-жолағы (тек глюкозаны анықтайды)',sh:'Глюкоза тест-жолағы',svg:`<svg viewBox="0 0 80 120"><rect x="22" y="10" width="36" height="100" rx="6" fill="url(#gWhite)"/><rect x="26" y="4" width="28" height="10" rx="2" fill="#e8b923"/><g transform="rotate(14 40 60)"><rect x="36" y="20" width="8" height="80" fill="#fff" stroke="#ccc"/><rect x="36" y="84" width="8" height="10" fill="#d8e6a0"/></g></svg>`,neg:['#d8e6a0','жолақ түсі өзгермеді'],strip:1},
 {id:'naoh',name:'Натрий гидроксиді (сілті)',sh:'Натрий гидроксиді',svg:L.bottle('white','blue',['NaOH','10%'],'#2e7de0'),neg:['#d6c05f','өзгеріс жоқ']},
 {id:'tol',name:'Толуидин көгі (сүзгі қағазындағы дақ сынамасы)',sh:'Толуидин көгі',svg:L.bottle('blue','black',['ТОЛУИДИН','КӨГІ'],'#173d6b'),neg:['#4a7fd0','көк дақ']}
];
const POS={
 pku_fe:['#1f8a73','жасыл-көк түс'],alk_fe:['#1d2440','көк-қара түс (тез жоғалады)'],
 dnph:['#e3a51a','сары тұнба',1],ben:['#b8452a','кірпіш-қызыл тұнба',1],alk_ben:['#4a2a18','қоңыр-қара түс'],
 gox:['#3f6b2f','жолақ жасылданды'],naoh:['#2a1a10','несеп қарайып кетті'],tol:['#8a3fa8','күлгін дақ']
};
const DX=['Фенилкетонурия','Алкаптонурия','Галактоземия','Лейциноз («үйеңкі шәрбаты» ауруы)','Мукополисахаридоз (Гурлер синдромы)','Зат алмасу ауруы анықталмады'];
const P=[
 {dx:0,res:{fe:'pku_fe',dnph:'dnph'},who:'Ұл бала, 8 айлық',info:'Дамуы кешеуілдейді, терісі мен шашы ақшыл, денесінен «тышқан иісі» шығады, бір рет құрысу болған.',
  ex:'Фенилаланингидроксилаза ферменті жетіспейді. Фенилаланин жиналып, оның өнімі фенилпирожүзім қышқылы несеппен шығады: ол темір хлоридімен жасыл-көк түс, динитрофенилгидразинмен сары тұнба береді. Аутосомды-рецессивті тұқым қуалайды. Диагнозды қандағы фенилаланин деңгейімен растайды, ем: фенилаланині аз диета.'},
 {dx:1,res:{fe:'alk_fe',ben:'alk_ben',naoh:'naoh'},who:'Ер, 42 жаста',info:'Омыртқасы мен ірі буындары ауырады, құлақ шеміршегі мен көз ағы көкшіл-сұр. Анасының айтуынша, бала кезінде жаялықтағы несеп дағы қарайып кететін болған.',
  ex:'Гомогентизат оксидазасы жетіспейді. Гомогентизин қышқылы несеппен шығып, ауада және сілтіде тотығып қараяды, темір хлоридімен көк-қара түс береді, Бенедикт реактивін де тотықсыздандырады. Ол шеміршек пен дәнекер тінге жиналып, охроноз бен артропатия тудырады. Аутосомды-рецессивті тұқым қуалайды.'},
 {dx:2,res:{ben:'ben'},who:'Қыз бала, 3 апталық',info:'Емізгеннен кейін құсады, сарғаюы кетпей жатыр, бауыры ұлғайған, көз бұршағы бұлыңғырлана бастаған.',
  ex:'Галактоза-1-фосфат уридилтрансферазасы жетіспейді. Несепте тотықсыздандырушы қант бар (Бенедикт сынамасы оң), бірақ глюкозаға тән тест-жолақ теріс: демек, бұл қант глюкоза емес, галактоза. Аутосомды-рецессивті тұқым қуалайды. Ем: сүт пен лактозадан толық бас тарту.'},
 {dx:3,res:{dnph:'dnph'},who:'Ұл бала, 7 күндік',info:'Емуі нашарлаған, ұйқышыл, бұлшықет тонусы өзгермелі. Несебі мен терісінен үйеңкі шәрбатына ұқсас тәтті иіс шығады.',
  ex:'Тармақталған тізбекті кетоқышқылдарды ыдырататын ферменттер кешені жетіспейді. Лейцин, изолейцин және валиннің кетоқышқылдары жиналып, динитрофенилгидразинмен сары тұнба береді. Темір хлориді сынамасы теріс, бұл оны фенилкетонуриядан ажыратады. Аутосомды-рецессивті тұқым қуалайды.'},
 {dx:4,res:{tol:'tol'},who:'Ұл бала, 2 жаста',info:'Бет әлпеті дөрекі, бауыры мен көкбауыры ұлғайған, буындарының қозғалысы шектеулі, мүйізгегі бұлыңғыр, дамуы кешеуілдейді.',
  ex:'Лизосомалық альфа-L-идуронидаза ферменті жетіспейді. Гликозаминогликандар (мукополисахаридтер) жасушаларда жиналып, несеппен көп мөлшерде шығады. Толуидин көгі оларды күлгін түске бояйды (метахромазия). Аутосомды-рецессивті тұқым қуалайды.'},
 {dx:5,res:{},who:'Қыз бала, 1 айлық',info:'Неонаталдық скринингте күмәнді нәтиже шыққандықтан қайта тексеріліп жатыр. Шағымы жоқ, жақсы дамып келеді.',
  ex:'Барлық сынама теріс. Скринингтік сынамалар бойынша зат алмасудың тұқым қуалайтын ауруы анықталмады.'}
];
const STEPS=['Несепті тамшуырмен алты пробиркаға бөлу','Әр пробиркаға бір реактивтен қосу','Бенедикт сынамасын су моншасында қыздыру','Нәтижелерді кестеге жазу','Диагноз қою'];
let s,pat;
const out=(rid,tube)=>{const code=pat.res[rid];if(rid==='ben'&&!tube.heated)return {c:RG[2].neg[0],t:'көк (әлі қыздырылмады)',pos:0};if(!code)return {c:RG.find(x=>x.id===rid).neg[0],t:RG.find(x=>x.id===rid).neg[1],pos:0};const p=POS[code];return {c:p[0],t:p[1],pos:1,ppt:p[2]}};
const idx=()=>!s.split?0:s.tubes.some(t=>!t.r)?1:s.tubes.some(t=>t.r==='ben'&&!t.heated)?2:s.done?5:s.table?4:3;
const next=()=>'Келесі қадам: '+LAB.lc(STEPS[Math.min(idx(),4)])+'.';
function tubeSvg(t){
  const o=t.r?out(t.r,t):{c:'#d6c05f'},ppt=o.ppt&&t.r?`<ellipse cx="20" cy="128" rx="9" ry="5" fill="${o.c}"/>`:'',liq=o.ppt?'#e6d58a':o.c;
  return `<svg viewBox="0 0 40 150" width="40" height="150"><path d="M8 10h24v112a12 12 0 0 1-24 0z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.8)" stroke-width="1.5"/><path d="M9.5 70h21v52a10.5 10.5 0 0 1-21 0z" fill="${liq}" opacity=".88"/>${ppt}${t.r==='gox'?`<rect x="17" y="2" width="6" height="110" fill="#fff"/><rect x="17" y="96" width="6" height="12" fill="${o.c}"/>`:''}<path d="M8 10h24v112a12 12 0 0 1-24 0z" fill="url(#gGlass)"/></svg>`;
}
const M={
 canDrag:id=>id==='sample'?false:/^t\d$/.test(id)?s.tubes[+id[1]-1].r==='ben'&&!s.tubes[+id[1]-1].heated:true,
 render(){
  L.steps(STEPS,idx());
  const st=$('#stage');
  st.innerHTML=!s.split?L.wrap(`<svg viewBox="0 0 160 220"><rect x="40" y="8" width="80" height="20" rx="4" fill="#e8b923"/><path d="M34 26h92v170a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.8)" stroke-width="2"/><path d="M37 80h86v116a13 13 0 0 1-13 13H50a13 13 0 0 1-13-13z" fill="#d6c05f" opacity=".85"/><rect x="50" y="110" width="60" height="40" fill="#f4f6f8"/><text x="80" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#333">НЕСЕП</text><path d="M34 26h92v170a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16z" fill="url(#gGlass)"/></svg>`,'Таңертеңгі несеп үлгісі')
   :`<div><div class="row" style="justify-content:center;gap:14px;align-items:flex-start">${s.tubes.map((t,i)=>`<div data-drop="t${i+1}" data-item="t${i+1}" tabindex="0" role="button" aria-label="${i+1}-пробирка${t.r?': '+RG.find(x=>x.id===t.r).sh:''}" style="text-align:center;border-radius:12px;padding:6px 4px;border:1.5px dashed ${t.r?'transparent':'var(--dash)'};width:74px">${tubeSvg(t)}<div class="cap" style="margin:2px 0 0">${i+1}</div><div class="note" style="font-size:11px;line-height:1.2;min-height:28px">${t.r?RG.find(x=>x.id===t.r).sh:'бос'}${t.r==='ben'?(t.heated?' · қыздырылды':' · қыздыру керек'):''}</div></div>`).join('')}</div><div class="cap">Пробиркалар штативі</div></div>`;
  st.setAttribute('aria-label',s.split?'Штатив':'Несеп үлгісі');
  $$('#tray .it').forEach(e=>e.classList.toggle('used',s.tubes.some(t=>t.r===e.dataset.item)||(e.dataset.item==='pipette'&&s.split)));
  $('#tbl').disabled=idx()<3;
  L.hilite();
  if(!L.busy)L.status(s.done?'аяқталды':idx()>=3?'нәтиже дайын':'әрекетіңізді күтуде');
 },
 act(a,b){
  if(L.busy)return L.msg('Күте тұрыңыз, процесс жүріп жатыр…');
  if(a===b)return;
  if(a==='giemsa')return L.err('Гимза бояуы жасушалар мен хромосомаларды бояуға арналған. Несептегі зат алмасу өнімдерін химиялық реактивтермен анықтаймыз.');
  if(a==='pipette'){if(b!=='sample')return L.err('Тамшуырмен алдымен несеп үлгісін пробиркаларға бөлеміз.');if(s.split)return L.msg('Несеп бөлініп қойылды. '+next());
    s.split=1;return L.msg('Несеп алты пробиркаға 2 миллилитрден бөлінді. Әр пробиркаға бір реактивтен қосыңыз: әр сынама бөлек пробиркада жасалады.','ok')}
  const rg=RG.find(x=>x.id===a);
  if(rg){
    if(!s.split)return L.err('Реактивті жалпы үлгіге қоспаймыз, әйтпесе қалған сынамалар бүлінеді. Алдымен несепті тамшуырмен пробиркаларға бөліңіз.');
    if(!/^t\d$/.test(b))return L.err('Реактивті штативтегі бос пробиркаға апарыңыз.');
    const t=s.tubes[+b[1]-1];
    if(t.r)return L.err(`Бұл пробиркада ${LAB.lc(RG.find(x=>x.id===t.r).sh)} бар. Әр сынамаға бөлек пробирка керек.`);
    if(s.tubes.some(x=>x.r===a))return L.msg(rg.sh+' қосылған.');
    t.r=a;const o=out(a,t);
    if(a==='naoh'&&o.pos){L.msg('Натрий гидроксиді қосылды, бақылап отырыңыз…');return L.later(1500,'реакция',()=>L.msg(`${rg.sh}: ${o.t}.`,'ok'))}
    if(a==='ben')return L.msg('Бенедикт реактиві қосылды. Бұл реакция қыздырғанда ғана жүреді: пробирканы су моншасына апарыңыз.','ok');
    return L.msg(`${rg.sh} қосылды: ${o.t}.`,'ok');
  }
  if(/^t\d$/.test(a)&&b==='bath'){const t=s.tubes[+a[1]-1];if(t.r!=='ben')return L.err('Бұл сынаманы қыздырудың қажеті жоқ.');
    L.msg('Пробирка қайнап тұрған су моншасында, 3 минут…');return L.later(2000,'қыздырылуда',()=>{t.heated=1;const o=out('ben',t);L.msg(`Бенедикт сынамасы: ${o.t}.`,'ok')})}
  if(b==='bath')return L.err('Су моншасына тек қыздыруды қажет ететін сынама салынады.');
  return L.err('Бұл әрекет хаттамада жоқ. '+next());
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={split:0,tubes:[...Array(6)].map(()=>({r:null,heated:0}))};
  L.patient({...pat,task:'Несептегі зат алмасу өнімдерін скринингтік сынамалармен анықтаңыз.'});
  L.closeModal();L.msg('Бастау үшін тамшуырды ортадағы несеп үлгісіне сүйреңіз.');M.render();
 },
 mount(root){
  L.shell(root,{title:'БИОХИМИЯЛЫҚ ӘДІС · НЕСЕПТІ СКРИНИНГ',reset:M.reset});
  L.tray([{id:'pipette',lab:'Тамшуыр',svg:L.pipette},...RG.map(x=>({id:x.id,lab:x.sh,svg:x.svg})),{id:'giemsa',lab:'Гимза бояуы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}]);
  L.apps([{id:'bath',lab:'Су моншасы 100 °C',svg:`<svg viewBox="0 0 220 160"><ellipse cx="110" cy="152" rx="94" ry="7" fill="rgba(0,0,0,.35)"/><rect x="20" y="40" width="180" height="104" rx="10" fill="url(#gMetal)"/><rect x="30" y="48" width="160" height="60" rx="4" fill="#4a86c6" opacity=".8"/><g fill="#fff" opacity=".6"><circle cx="60" cy="70" r="4"/><circle cx="90" cy="62" r="3"/><circle cx="130" cy="74" r="4"/><circle cx="160" cy="64" r="3"/></g><rect x="70" y="116" width="80" height="20" rx="3" fill="#0b1328"/><text x="110" y="131" text-anchor="middle" font-family="JetBrains Mono" font-size="12" fill="#ff9a5c">100 °C</text><rect x="44" y="20" width="132" height="26" rx="4" fill="#9aa1ab"/>${[0,1,2,3,4].map(i=>`<circle cx="${62+i*24}" cy="33" r="7" fill="#2a2e35"/>`).join('')}</svg>`},{id:'log',lab:'Нәтижелер журналы',svg:`<svg viewBox="0 0 220 160"><rect x="50" y="14" width="120" height="136" rx="6" fill="#f4f1ea"/><rect x="50" y="14" width="14" height="136" fill="#c9c2b2"/>${[0,1,2,3,4,5].map(i=>`<line x1="74" x2="158" y1="${40+i*18}" y2="${40+i*18}" stroke="#bbb" stroke-width="2"/>`).join('')}</svg>`,btn:'<button class="btn pri" id="tbl" style="margin-top:6px">Кестені толтыру</button>'}]);
  $('#tbl').onclick=table;
  L.mod=M;M.reset();
 }
};
function table(){
  if(idx()<3)return L.err('Алдымен барлық сынаманы аяқтаңыз. '+next());
  s.table=1;M.render();L.status('нәтижелерді жазу');
  const rows=s.tubes.map((t,i)=>{const rg=RG.find(x=>x.id===t.r),o=out(t.r,t);return {i,rg,o}});
  L.modal(`<h2>Нәтижелер кестесі</h2><p class="note" style="max-width:70ch">Әр пробирканың түсіне қарап, сынаманың оң немесе теріс екенін белгілеңіз.</p>
   <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;margin-top:10px">${rows.map(x=>`<tr style="border-bottom:1px solid var(--ln)"><td style="padding:8px 6px">${tubeSvg(s.tubes[x.i]).replace('width="40" height="150"','width="24" height="90"')}</td><td style="padding:8px 6px"><b>${x.i+1}. ${x.rg.name}</b><div class="note">${x.o.t}</div></td><td style="padding:8px 6px;white-space:nowrap" data-row="${x.i}"><button class="btn" data-v="1">Оң</button> <button class="btn" data-v="0">Теріс</button></td></tr>`).join('')}</table></div>
   <div class="row" style="margin-top:12px"><button class="btn pri" id="chkT">Кестені тексеру</button><button class="btn" id="close">Үстелге оралу</button></div><p class="stat" id="tmsg"></p>
   <div id="dxBox" hidden><h3>Диагноз</h3><div class="row" id="dx">${DX.map((d,i)=>`<button class="btn" data-d="${i}">${d}</button>`).join('')}</div><div class="fb" id="dfb" hidden></div></div>`);
  const ans={};
  $('#close').onclick=L.closeModal;
  $('#modal').querySelector('table').onclick=e=>{const b=e.target.closest('[data-v]');if(!b||s.checked)return;const td=b.parentElement;ans[td.dataset.row]=+b.dataset.v;td.querySelectorAll('.btn').forEach(x=>x.classList.toggle('pri',x===b))};
  $('#chkT').onclick=()=>{if(Object.keys(ans).length<6)return $('#tmsg').textContent='Барлық алты сынаманы белгілеңіз.';
    s.checked=1;let bad=0;rows.forEach(x=>{const ok=ans[x.i]===x.o.pos;if(!ok)bad++;$(`[data-row="${x.i}"]`).querySelectorAll('.btn').forEach(b=>{b.disabled=true;if(+b.dataset.v===x.o.pos)b.classList.add('good');else if(+b.dataset.v===ans[x.i])b.classList.add('bad')})});
    L.errs+=bad;$('#tmsg').innerHTML=bad?`<span style="color:var(--err)">${bad} сынама қате бағаланды. Дұрыс жауаптар жасыл түспен белгіленді.</span>`:'<span style="color:var(--ok)">Кесте дұрыс толтырылды.</span>';
    $('#chkT').disabled=true;$('#dxBox').hidden=false};
  $('#dx').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const ok=+b.dataset.d===pat.dx,f=$('#dfb');f.hidden=false;s.done=1;M.render();
    f.innerHTML=(ok?'<b>Дұрыс.</b> ':`<b>Қате.</b> Дұрыс жауабы: ${DX[pat.dx]}. `)+pat.ex+`<br><span class="note">Скринингтік сынамалар тек бағыт береді: диагнозды ферменттің белсенділігін немесе қандағы метаболиттердің мөлшерін өлшеу және генетикалық талдау арқылы растайды. Барлық қателер: ${L.errs}.</span>`;
    $$('#dx .btn').forEach(x=>{x.disabled=true;if(+x.dataset.d===pat.dx)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Жұмыс аяқталды. Диагноз дұрыс қойылды.':'Жұмыс аяқталды. Түсіндірмені оқып шығыңыз.',ok?'ok':'err')};
}
L.MODS.biochem=M;L._b={get pat(){return pat},get s(){return s}};
}
