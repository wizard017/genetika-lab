{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
/* chromosome models: relative length (megabases), centromere position (share of the short arm) */
const LEN={1:248,2:242,3:198,4:190,5:181,6:171,7:159,8:145,9:138,10:134,11:135,12:133,13:114,14:107,15:102,16:90,17:83,18:80,19:59,20:64,21:47,22:51,X:156,Y:57};
const CI={1:.49,2:.39,3:.46,4:.28,5:.27,6:.39,7:.38,8:.32,9:.34,10:.30,11:.39,12:.27,13:.14,14:.15,15:.16,16:.41,17:.30,18:.23,19:.46,20:.44,21:.25,22:.27,X:.39,Y:.22};
const ACRO=new Set(['13','14','15','21','22']);
const NAMES=[...Array(22)].map((_,i)=>String(i+1)).concat(['X','Y']);
/* Denver groups; the sex pair is shown separately (X belongs to C, Y to G) */
const GROUPS=[['A',['1','2','3']],['B',['4','5']],['C',['6','7','8','9','10','11','12']],['D',['13','14','15']],['E',['16','17','18']],['F',['19','20']],['G',['21','22']],['',['X','Y']]];
const GINFO=[['A', '1–3', 'ірі: 1 және 3 метацентрлік, 2 субметацентрлік'], ['B', '4–5', 'ірі субметацентрлік'], ['C', '6–12, X', 'орташа, көбі субметацентрлік'], ['D', '13–15', 'орташа акроцентрлік, серіктері бар'], ['E', '16–18', 'қысқа: 16 метацентрлік, 17 және 18 субметацентрлік'], ['F', '19–20', 'қысқа метацентрлік'], ['G', '21–22, Y', 'ең қысқа акроцентрлік; Y-те серік жоқ']];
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
 {f:'46,XX',sex:['X','X'],ex:null,who:'Әйел, 28 жаста',info:'Жұбайымен бірге бедеулік себебін анықтау үшін тексеріліп жатыр. Сыртқы белгілері қалыпты.',syn:'Қалыпты әйел кариотипі. Сандық та, құрылымдық та өзгеріс жоқ.'},
 {f:'46,XY',sex:['X','Y'],ex:null,who:'Ер, 30 жаста',info:'Жұбайымен бірге бедеулік себебін анықтау үшін тексеріліп жатыр. Сыртқы белгілері қалыпты.',syn:'Қалыпты ер кариотипі. Сандық та, құрылымдық та өзгеріс жоқ.'},
 {f:'47,XY,+21',sex:['X','Y'],ex:'21',who:'Ер бала, 2 айлық',info:'Бұлшықет гипотониясы, көз саңылауы қиғаш, бет әлпеті жалпақ, алақанында бір көлденең қатпар, жүректің туа біткен ақауы.',syn:'Даун синдромы: 21-хромосома бойынша трисомия. Көбінесе аналық мейозда хромосомалардың ажырамауынан туындайды, ананың жасы ұлғайған сайын қаупі артады.'},
 {f:'47,XX,+18',sex:['X','X'],ex:'18',who:'Қыз бала, 5 күндік',info:'Дене салмағы аз, желкесі шығыңқы, саусақтары жұдырық күйінде бір-бірін жауып тұр, табаны «тербелме орындық» тәрізді.',syn:'Эдвардс синдромы: 18-хромосома бойынша трисомия. Балалардың көпшілігі бірінші жылы шетінейді.'},
 {f:'47,XY,+13',sex:['X','Y'],ex:'13',who:'Ер бала, 3 күндік',info:'Ерні мен таңдайы жырық, қолында алты саусақ (полидактилия), көз алмасы кішкентай (микрофтальмия).',syn:'Патау синдромы: 13-хромосома бойынша трисомия. Ми мен ішкі ағзалардың ауыр даму ақаулары тән.'},
 {f:'45,X',sex:['X'],ex:null,who:'Қыз, 15 жаста',info:'Бойы аласа, мойнында қанат тәрізді тері қатпары бар, кеудесі кең, етеккірі әлі басталмаған.',syn:'Тернер синдромы: X-хромосома бойынша моносомия. Жыныс бездері дамымайды, бой өсуі тежеледі.'},
 {f:'47,XXY',sex:['X','X','Y'],ex:null,who:'Ер, 19 жаста',info:'Бойы ұзын, сүт бездері ұлғайған, аталық бездері кішірейген, бедеулікке шағымданады.',syn:'Клайнфельтер синдромы: ер адамда артық X-хромосома бар. Аталық бездер гипоплазиясы мен бедеулік тән.'}
];
const STEPS=['Қанды фитогемагглютинині бар қоректік ортаға енгізу','Термостатта 37 °C-та өсіру','Өсіру аяқталарға 2 сағат қалғанда колхицин қосу','Центрифугалап, қоректік ортаны төгу','Калий хлоридінің гипотониялық ерітіндісін қосу','Термостатта 37 °C-та 15 минут ұстау','Қайта центрифугалау','Карнуа бекіткішімен бекіту (метанол мен сірке қышқылы, 3:1)','Суспензияны тамшуырмен суық шыныға тамызу','Трипсинмен өңдеу','Гимза бояуымен бояу','Метафазаны тауып, хромосомаларды санау','Кариограмма құрып, формуланы жазу'];
const TRAY=[
 {id:'phyto',lab:'Фитогемаг­глютинин',svg:L.bottle('green','white',['ФИТОГЕМАГ-','ГЛЮТИНИН'],'#0f3d2a')},
 {id:'colchicine',lab:'Колхицин',svg:L.bottle('amber','red',['COLCHI-','CINE'])},
 {id:'kcl',lab:'Калий хлориді 0,075 моль/л',svg:L.bottle('white','blue',['KCl','0,075'],'#2e7de0')},
 {id:'carnoy',lab:'Карнуа бекіткіші',svg:L.bottle('white','black',['МЕТАНОЛ','+ СІРКЕ 3:1'])},
 {id:'pipette',lab:'Тамшуыр',svg:L.pipette},
 {id:'trypsin',lab:'Трипсин',svg:L.bottle('white','yellow',['TRYPSIN'],'#8a6a00')},
 {id:'giemsa',lab:'Гимза бояуы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')},
 {id:'balance',lab:'Теңгергіш пробирка',svg:L.balance},
 {id:'orcein',lab:'Ацетоорсеин',svg:L.bottle('amber','red',['ACETO-','ORCEIN'],'#4a1f55')}
];
let s,pat,plate=[],spreads=[],nuclei=[],mag=10,size=500,view={x:0,y:0},kg;
const next=()=>'Келесі қадам: '+LAB.lc(STEPS[Math.min(s.k,12)])+'.';
function liquid(){
  const k=s.k;
  if(k===0)return {liq:'rgba(120,10,20,.85)',lvl:150,lab:['ҚАН','гепарин']};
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
  st.innerHTML=s.inT?'ҮЛГІ ТЕРМОСТАТТА':s.inC?'ҮЛГІ ЦЕНТРИФУГАДА':s.k<9?L.wrap(L.tube(liquid()),s.k===0?'Гепаринделген веноздық қан':s.k<=3?'Қан + қоректік орта':'Жасуша суспензиясы'):L.wrap(L.slide({dots:s.k>=11?'#4b3f8f':'#bba9c4',fill:s.k>=11?'#6b5fb0':0,op:.35}),s.k>=11?'Боялған препарат':s.k===10?'Трипсинмен өңделген':'Метафазалық препарат');
  st.setAttribute('aria-label',s.k>=9?'Заттық шыны':'Пробирка');
  $('#tIn').setAttribute('opacity',s.inT?1:0);
  $('#slotA').setAttribute('fill',s.inC?'#e2452f':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#startC').disabled=L.busy||!s.inC;
  L.info('thermo',s.h?`Өсіру: ${s.h} / 72 сағат`:'');
  L.hilite();
  if(!L.busy)L.status(s.k>=12?'кариограмма':s.k===11?'препарат дайын':'әрекетіңізді күтуде');
 },
 act(a,b){
  if(L.busy)return L.msg('Күте тұрыңыз, процесс жүріп жатыр…');
  if(a===b)return;const k=s.k;
  if(a==='orcein')return L.err('Ацетоорсеин жыныстық хроматинді анықтауға арналған. Кариотиптеуде хромосомаларды жолақтап бояу үшін трипсин мен Гимза бояуы қолданылады.');
  if(a==='colchicine'){
    if(k<2)return L.err('Колхицинді өсірудің басында қоспаймыз: ол бөлінуді метафазада тоқтатады, ал лимфоциттер әлі бөліне бастаған жоқ. Оны өсіру аяқталарға 1–2 сағат қалғанда қосады.');
    if(k>2)return L.msg('Колхицин қосылып қойылды. '+next());
    if(b!=='thermo'&&b!=='sample')return L.err('Колхицин термостаттағы флаконға қосылады.');
    L.msg('Колхицин қосылды. Бөлінудің ұршығы бұзылып, жасушалар метафазада тоқтайды…');
    return grow(72,()=>{s.inT=0;s.k=3;L.msg('Өсіру аяқталды (72 сағат). Флаконды термостаттан алып, центрифугаға апарыңыз.','ok')});
  }
  if(a==='balance'&&b==='centrifuge'){if(s.balIn)return;s.balIn=1;return L.msg(s.inC?'Центрифуга теңгерілді. «Іске қосу» батырмасын басыңыз.':'Теңгергіш қарсы ұяға қойылды. Ол центрифугада қала береді.','ok')}
  switch(a+'>'+b){
  case 'phyto>sample': if(k>0)return L.msg('Фитогемагглютинин қосылған. '+next());
    s.k=1;return L.msg('Қан фитогемагглютинині бар қоректік ортаға енгізілді. Фитогемагглютинин лимфоциттерді бөлінуге итермелейді. Енді флаконды термостатқа қойыңыз.','ok');
  case 'sample>thermo':
    if(k===0)return L.err('Фитогемагглютининсіз лимфоциттер бөлінбейді, оларды өсірудің мағынасы жоқ. Алдымен фитогемагглютинин қосыңыз.');
    if(k===1){s.inT=1;L.msg('Флакон термостатта, 37 °C. Лимфоциттер бөліне бастады…');return grow(70,()=>{s.k=2;L.msg('Өсіргеніне 70 сағат болды. Өсіру аяқталарға 2 сағат қалды: колхицинді термостатқа апарыңыз.','ok')})}
    if(k===5){s.inT=1;L.msg('Гипотониялық ерітіндідегі жасушалар 37 °C-та ұсталуда…');return L.later(1800,'ісінуде',()=>{s.inT=0;s.k=6;L.msg('15 минут өтті. Жасушалар ісініп, хромосомалар бір-бірінен алшақтады. Енді қайта центрифугалаңыз.','ok')})}
    return L.err('Қазір термостат керек емес. '+next());
  case 'sample>centrifuge':
    if(k===3||k===6){s.inC=1;return L.msg(s.balIn?'Пробирка ұяда, центрифуга теңгерілген. «Іске қосу» батырмасын басыңыз.':'Пробирка ұяда. Қарсы ұяға теңгергіш пробирка қойыңыз.','ok')}
    if(k>=9)return L.err('Заттық шыныны центрифугалауға болмайды. '+next());
    return L.err('Қазір центрифугалау керек емес. '+next());
  case 'kcl>sample':
    if(k<4)return L.err('Алдымен центрифугалап, қоректік ортаны төгу керек. Гипотониялық ерітінді жасушалар тұнбасына қосылады.');
    if(k>4)return L.msg('Гипотониялық ерітінді қосылған. '+next());
    s.k=5;return L.msg('Калий хлоридінің гипотониялық ерітіндісі қосылды. Су жасушаға еніп, оны ісіндіреді. Енді термостатта 15 минут ұстаңыз.','ok');
  case 'carnoy>sample':
    if(k<7)return L.err(k<4?'Алдымен лимфоциттерді өсіріп, метафазада тоқтату керек. '+next():'Гипотониялық өңдеу аяқталмаса, жасушалар жеткілікті ісінбейді де, хромосомалар бір-біріне жабысып жатады. '+next());
    if(k>7)return L.msg('Жасушалар бекітілген. '+next());
    L.msg('Карнуа бекіткіші қосылды…');return L.later(2200,'бекітілуде',()=>{s.k=8;L.msg('Бекіткіш үш рет жаңартылып, жасушалар бекітілді. Енді суспензияны тамшуырмен суық шыныға тамызыңыз.','ok')});
  case 'pipette>sample':
    if(k<8)return L.err('Бекітілмеген суспензияны шыныға тамызуға болмайды. '+next());
    if(k>8)return L.msg('Препарат жасалған. '+next());
    s.k=9;return L.msg('Суспензия суық әрі дымқыл шыныға биіктен тамызылды: жасушалар жарылып, хромосомалар шыныға жайылды. Енді трипсинмен өңдеңіз.','ok');
  case 'trypsin>sample':
    if(k<9)return L.err('Трипсин дайын препаратқа, яғни шыныдағы хромосомаларға қолданылады. '+next());
    if(k>9)return L.msg('Трипсинмен өңделген. '+next());
    L.msg('Трипсин хромосомалардағы белоктарды ішінара ыдыратуда…');return L.later(1600,'өңделуде',()=>{s.k=10;L.msg('Трипсинмен өңдеу аяқталды. Енді Гимза бояуымен бояңыз.','ok')});
  case 'giemsa>sample':
    if(k<9)return L.err('Гимза бояуы шыныдағы препаратқа тамызылады. '+next());
    if(k===9)return L.err('Трипсинсіз боясаңыз, хромосомалар біркелкі боялады, жолақтар көрінбейді. Алдымен трипсинмен өңдеңіз.');
    if(k>10)return L.msg('Препарат боялған. '+next());
    L.msg('Гимза бояуы тамызылды…');return L.later(1800,'боялуда',()=>{s.k=11;L.msg('Хромосомаларда ашық және қою жолақтар пайда болды. Препаратты микроскопқа апарыңыз.','ok')});
  case 'sample>scope':
    if(k<11)return L.err(k<9?'Пробирканы микроскоппен қарамаймыз. '+next():'Препарат әлі боялмаған. '+next());
    return openScope();
  case 'balance>sample': return L.err('Теңгергіш пробирка центрифуганың қарсы ұясына қойылады.');
  default: return L.err('Бұл әрекет хаттамада жоқ. '+next());
  }
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={k:0,h:0};kg=null;
  L.patient({...pat,task:'Кариотипті анықтаңыз.'});
  L.closeModal();L.msg('Бастау үшін фитогемагглютининді ортадағы қан пробиркасына сүйреңіз.');M.render();
 },
 mount(root){
  L.shell(root,{title:'КАРИОТИПТЕУ · ЦИТОГЕНЕТИКАЛЫҚ ӘДІС',reset:M.reset});
  L.tray(TRAY);
  L.apps([{id:'thermo',lab:'Термостат 37 °C',svg:L.thermoSvg},{id:'centrifuge',lab:'Центрифуга',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Іске қосу</button>'},{id:'scope',lab:'Микроскоп',svg:L.scopeSvg}]);
  $('#startC').onclick=()=>{if(L.busy)return;if(!s.inC)return L.err('Центрифугада пробирка жоқ.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('Центрифуга теңгерілмеген! Қарсы ұяға теңгергіш пробирка қойыңыз.')}
    L.spin(2600,'Минутына 1000 айналым, 10 минут (уақыт жеделдетілген)…',()=>{s.inC=0;s.k++;L.msg(s.k===4?'Жасушалар тұнды, үстіңгі қоректік орта төгілді. Тұнбаға калий хлоридінің гипотониялық ерітіндісін қосыңыз.':'Тұнба қайта жиналып, гипотониялық ерітінді төгілді. Енді Карнуа бекіткішін қосыңыз.','ok')});
  };
  L.mod=M;M.reset();
 }
};
function grow(to,done){
  L.busy=true;L.status('өсірілуде');M.render();const g=L.gen;
  const t=setInterval(()=>{if(g!==L.gen)return clearInterval(t);s.h=Math.min(to,s.h+2);L.info('thermo',`Өсіру: ${s.h} / 72 сағат`);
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
  $('#hint').textContent=m===10?(s.sp?'Пластинка таңдалды. Иммерсиялық май тамызып, ×100 объективке ауысыңыз.':'Кіші үлкейтумен хромосомалары жақсы таралған метафазалық пластинканы іздеңіз. Табылған пластинканы басыңыз.'):'Әр хромосоманы бір рет басып белгілеңіз. Белгіленген хромосомада жасыл нүкте пайда болады.';
  $('#cnt').innerHTML=m===100?`Белгіленген хромосомалар: <b>${counted()}</b>`:'';
  $('#doneCount').hidden=m!==100;draw()}
function openScope(){
  if(s.scope){$('#modal').hidden=false;L.status('микроскоппен жұмыс');requestAnimationFrame(draw);return}
  s.scope=1;makePlate();L.status('микроскоппен жұмыс');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Микроскоп өрісі"></canvas></div><div>
   <h2>Микроскоп</h2>
   <div class="row mag" id="mag"><button class="btn" data-m="10" aria-pressed="true">×10</button><button class="btn" data-m="100" aria-pressed="false" disabled>×100</button><button class="btn" id="oil" disabled>Иммерсиялық май тамызу</button></div>
   <p class="stat" id="hint"></p><p class="stat" id="cnt"></p>
   <div class="row"><button class="btn pri" id="doneCount" hidden>Санауды аяқтау</button><button class="btn" id="close">Үстелге оралу</button></div>
   <div class="fb" id="cres" hidden></div>
  </div></div>`);
  new ResizeObserver(draw).observe($('#cv'));
  $('#mag').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)setMag(+b.dataset.m)};
  $('#oil').onclick=()=>{$('#oil').disabled=true;$('#oil').textContent='Май тамызылды';$('[data-m="100"]').disabled=false;setMag(100)};
  $('#close').onclick=L.closeModal;
  $('#cv').onclick=e=>{
    const b=$('#cv').getBoundingClientRect(),k=size/560*(mag===10?.22:1),x=(e.clientX-b.left-size/2)/k+view.x,y=(e.clientY-b.top-size/2)/k+view.y;
    if(mag===10){const sp=spreads.find(p=>Math.hypot(p.x-x,p.y-y)<(p.good?260:140));
      if(!sp)return $('#hint').textContent='Бұл жерде интерфазалық ядролар ғана бар: хромосомалар көрінбейді. Метафазалық пластинканы іздеңіз.';
      if(!sp.good)return $('#hint').textContent='Бұл пластинкада хромосомалар бір-біріне қабаттасып жатыр, санауға жарамсыз. Хромосомалары жақсы таралған пластинканы іздеңіз.';
      s.sp=sp;$('#oil').disabled=false;return setMag(10)}
    if(s.counted)return;
    for(const c of plate){const dx=x-(s.sp.x+c.x),dy=y-(s.sp.y+c.y),co=Math.cos(-c.rot),si=Math.sin(-c.rot),u=dx*co-dy*si,v=dx*si+dy*co;
      if(Math.abs(u)<9&&Math.abs(v)<c.len/2+5){c.m^=1;$('#cnt').innerHTML=`Белгіленген хромосомалар: <b>${counted()}</b>`;return draw()}}
  };
  $('#doneCount').onclick=()=>{s.counted=1;const n=counted(),t=plate.length,f=$('#cres');f.hidden=false;
    f.innerHTML=(n===t?`<b>Дұрыс.</b> Пластинкада ${t} хромосома бар.`:`Сіз ${n} хромосома санадыңыз, ал пластинкада ${t} хромосома бар.`)+` Қалыпты жағдайда соматикалық жасушада 46 хромосома болады.<div class="row" style="margin-top:10px"><button class="btn pri" id="toKg">Кариограмма құру</button></div>`;
    $('#doneCount').hidden=true;$('#toKg').onclick=()=>karyogram(false)};
  setMag(10);L.msg('Препарат микроскоп үстелінде.','ok');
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
  L.modal(`<h2>Кариограмма</h2><p class="note" style="max-width:70ch">Төмендегі хромосомаларды өз жұбына сүйреңіз немесе алдымен хромосоманы, содан кейін ұяшықты басыңыз. Ұзындығына, центромераның орнына және жолақтарына қараңыз. Акроцентрлік хромосомалардың (13–15, 21, 22) қысқа иінінде серіктері бар.</p>
   <label class="chk"><input type="checkbox" id="full" ${full?'checked':''}> Толық режим: барлық хромосоманы өзім орналастырамын</label>
   <div class="kg" id="kg">${GROUPS.map(([g,ns],gi)=>`<div class="kgrp" role="group" aria-label="${g?`${g} тобы`:'Жыныстық'}" style="--n:${ns.length}"><div class="gh">${g||'Жыныстық'}</div><div class="gs">${ns.map(n=>`<div class="slot${gi>2?' small':''}" data-slot="${n}" tabindex="0" role="button" aria-label="${n}-ұяшық"><div class="ch"></div><div class="n">${n}${g?'':`<small>${n==='X'?'C':'G'} тобы</small>`}</div></div>`).join('')}</div></div>`).join('')}</div>
   <details class="ginfo"><summary>Денвер жіктемесі бойынша топтар</summary><ul>${GINFO.map(([g,r,d])=>`<li><b>${g}</b> <span>${r}</span> ${d}</li>`).join('')}</ul><p>X-хромосома өлшемі бойынша C тобына, Y-хромосома G тобына жатады, бірақ кариограммада жыныстық жұп бөлек қойылады.</p></details>
   <div class="pool" id="pool" aria-label="Орналастырылмаған хромосомалар"></div>
   <p class="stat" id="kmsg"></p>
   <div id="form" hidden><h3>Кариотип формуласы</h3><div class="formula">
     <select class="btn" id="fc"><option>45</option><option selected>46</option><option>47</option></select>,
     <select class="btn" id="fs"><option>X</option><option selected>XX</option><option>XY</option><option>XXY</option><option>XXX</option></select>
     <select class="btn" id="fe"><option value="">қосымша хромосома жоқ</option><option>+13</option><option>+18</option><option>+21</option></select>
     <button class="btn pri" id="fchk">Тексеру</button></div><div class="fb" id="ffb" hidden></div></div>
   <div class="row" style="margin-top:14px"><button class="btn" id="close2">Үстелге оралу</button></div>`);
  $('#full').onchange=e=>karyogram(e.target.checked);
  $('#close2').onclick=L.closeModal;
  kgRender();
  let sel=null,dg=null;
  const pool=$('#pool'),box=$('#modal');
  const place=(id,slot)=>{const c=kg.pool.find(x=>x.id===id);if(!c)return;
    if(c.n!==slot){kg.errs++;$('#kmsg').innerHTML=`<span style="color:var(--err)">Бұл хромосома ${slot}-ұяшыққа жатпайды. Ұзындығын, центромераның орнын және жолақтарын көрші жұптармен салыстырыңыз.</span>`;return}
    kg.pool=kg.pool.filter(x=>x!==c);kg.placed.push(c);$('#kmsg').textContent='';kgRender();
  };
  box.onpointerdown=e=>{const ch=e.target.closest('#pool .chrom');if(!ch)return;dg={ch,id:+ch.dataset.id,x:e.clientX,y:e.clientY,moved:0};try{ch.setPointerCapture(e.pointerId)}catch(_){}};
  box.onpointermove=e=>{if(!dg)return;if(!dg.moved&&Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<6)return;
    if(!dg.moved){dg.moved=1;dg.g=document.createElement('div');dg.g.className='ghost';dg.g.innerHTML=dg.ch.outerHTML;document.body.appendChild(dg.g);dg.ch.style.opacity=.3}
    dg.g.style.transform=`translate(${e.clientX-8}px,${e.clientY-20}px)`;
    const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot');$$('.slot.over').forEach(x=>x!==t&&x.classList.remove('over'));if(t)t.classList.add('over')};
  box.onpointerup=e=>{if(!dg)return;const d=dg;dg=null;
    if(d.moved){d.g.remove();d.ch.style.opacity='';const t=$('.slot.over');$$('.slot.over').forEach(x=>x.classList.remove('over'));if(t)place(d.id,t.dataset.slot);return}
    sel=d.id;$$('#pool .chrom').forEach(x=>x.classList.toggle('sel',+x.dataset.id===sel));$('#kmsg').textContent='Хромосома таңдалды. Енді оның ұяшығын басыңыз.'};
  $('#kg').onclick=e=>{const t=e.target.closest('.slot');if(t&&sel!=null){const id=sel;sel=null;place(id,t.dataset.slot)}};
  $('#kg').onkeydown=e=>{const t=e.target.closest('.slot');if(t&&sel!=null&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const id=sel;sel=null;place(id,t.dataset.slot)}};
  $('#fchk').onclick=()=>{const f=$('#fc').value+','+$('#fs').value+($('#fe').value?','+$('#fe').value:''),ok=f===pat.f,fb=$('#ffb');fb.hidden=false;
    fb.innerHTML=(ok?`<b>Дұрыс: ${pat.f}.</b> `:`<b>Қате.</b> Сіздің жауабыңыз: ${f}. Дұрыс жауабы: ${pat.f}. `)+pat.syn+`<br><span class="note">Дайындық кезіндегі қателер: ${L.errs}. Кариограммадағы қателер: ${kg.errs}.</span>`;
    L.msg(ok?'Жұмыс аяқталды. Кариотип дұрыс анықталды.':'Жұмыс аяқталды. Түсіндірмені оқып шығыңыз.',ok?'ok':'err')};
}
function kgRender(){
  $$('#kg .slot').forEach(sl=>{const n=sl.dataset.slot;sl.querySelector('.ch').innerHTML=kg.placed.filter(c=>c.n===n).map(c=>chromSVG(c.n,.42)).join('')});
  $('#pool').innerHTML=kg.pool.map(c=>chromSVG(c.n,.42).replace('<svg class="chrom"',`<svg class="chrom" data-id="${c.id}" tabindex="0" role="button" aria-label="Орналастырылмаған хромосома"`)).join('')||'<span class="note">Барлық хромосома орналастырылды.</span>';
  $('#form').hidden=kg.pool.length>0;
  $$('#pool .chrom').forEach(x=>x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));x.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}))}});
}
L.MODS.karyotype=M;L._k={get plate(){return plate},get spreads(){return spreads},get pat(){return pat}};
}
