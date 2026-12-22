{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
const P=[
 {k:'46,XX',who:'Әйел, 24 жаста',info:'Шағымы жоқ, бақылау үлгісі.',rate:.32,two:0,ex:'Әйелдерде екі X-хромосоманың біреуі белсенсізденеді, сондықтан ядролардың бір бөлігінде бір Барр денешігі көрінеді.'},
 {k:'46,XY',who:'Ер, 22 жаста',info:'Шағымы жоқ, бақылау үлгісі.',rate:0,two:0,ex:'Ер адамда жалғыз X-хромосома белсенді күйде болады, сондықтан Барр денешігі түзілмейді.'},
 {k:'45,X',who:'Әйел фенотипі, 16 жаста',info:'Бойы аласа, мойнында қанат тәрізді тері қатпары бар, етеккірі әлі басталмаған.',rate:0,two:0,ex:'Әйел фенотипі бар, бірақ Барр денешігі жоқ, яғни X-хромосома біреу ғана. Бұл Тернер синдромына тән.'},
 {k:'47,XXY',who:'Ер фенотипі, 19 жаста',info:'Бойы ұзын, сүт бездері ұлғайған, аталық бездері кішірейген, бедеулікке шағымданады.',rate:.28,two:0,ex:'Ер фенотипі бар, бірақ Барр денешігі көрінеді, яғни артық X-хромосома белсенсізденген. Бұл Клайнфельтер синдромына тән.'},
 {k:'47,XXX',who:'Әйел, 21 жаста',info:'Сыртқы белгілері қалыпты, оқуда аздап қиындықтар болған.',rate:.34,two:.45,ex:'Кейбір ядроларда екі Барр денешігі бар: X-хромосома үшеу, оның екеуі белсенсізденген. Бұл X-хромосома бойынша трисомия.'}
];
const STEPS=['Шпательмен ұрттан алынған жасушаларды пробиркаға салу','Пробирканы центрифугаға қою','Қарсы ұяға теңгергіш пробирка қою','Центрифуганы іске қосу','Тамшуырмен тұнбадан жағынды жасау','Жағындыны 96° спиртпен бекіту','Ацетоорсеинмен бояу','Микроскоппен қарап, ядроларды санау'];
const TRAY=[
 {id:'spatula',lab:'Шпатель',svg:L.spatula},{id:'balance',lab:'Теңгергіш пробирка',svg:L.balance},{id:'pipette',lab:'Тамшуыр',svg:L.pipette},
 {id:'ethanol',lab:'96° этил спирті',svg:L.bottle('white','blue',['96°'],'#2e7de0')},
 {id:'orcein',lab:'Ацетоорсеин',svg:L.bottle('amber','red',['ACETO-','ORCEIN'],'#4a1f55')},
 {id:'colchicine',lab:'Колхицин',svg:L.bottle('amber','red',['COLCHI-','CINE'])},
 {id:'giemsa',lab:'Гимза бояуы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}
];
let s,pat,tot,cells=[],mag=10,size=500;
const idx=()=>{if(!s.cells)return 0;if(!s.spun){if(!s.tubeIn)return 1;if(!s.balIn)return 2;return 3}if(!s.smear)return 4;if(!s.fixed)return 5;if(!s.stained)return 6;return s.done?8:7};
const next=()=>'Келесі қадам: '+LAB.lc(STEPS[Math.min(idx(),7)])+'.';
const M={
 canDrag:id=>!(id==='sample'&&s.tubeIn)&&!(id==='balance'&&s.balIn),
 render(){
  const i=idx();L.steps(STEPS,i);
  if(s.tubeIn&&!s.balIn){$$('#steps li')[2].className='cur';$$('#steps li')[1].className='done'}
  if(s.balIn&&!s.tubeIn&&!s.spun){$$('#steps li')[2].className='done'}
  const st=$('#stage');st.classList.toggle('empty',!!s.tubeIn);
  st.innerHTML=s.tubeIn?'ҮЛГІ ЦЕНТРИФУГАДА':!s.smear?L.tube({liq:s.cells&&!s.spun?'rgba(238,228,240,.82)':'rgba(170,210,240,.42)',pel:s.spun}):L.slide({fill:s.stained?'#7b2d8e':s.smear?'#ece2ea':0,op:s.stained?.85:.7});
  st.setAttribute('aria-label',s.smear?'Заттық шыны':'Пробирка');
  $('.it[data-item=spatula] .scr').setAttribute('opacity',s.cells?0:1);
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#slotA').setAttribute('fill',s.tubeIn?'#e2452f':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('#startC').disabled=!!s.spun||L.busy;
  L.hilite();
  if(!L.busy)L.status(s.done?'санау аяқталды':s.stained?'препарат дайын':'әрекетіңізді күтуде');
 },
 act(a,b){
  if(L.busy)return L.msg('Күте тұрыңыз, процесс жүріп жатыр…');
  if(a===b)return;
  if(a==='colchicine')return L.err('Колхицин жасушаның бөлінуін метафазада тоқтатады. Ол кариотиптеуде қолданылады, жыныстық хроматинді анықтауға керек емес.');
  if(a==='giemsa')return L.err('Романовский–Гимза бояуы қан жағындысына қолданылады, мысалы нейтрофилдердегі «барабан таяқшаларын» анықтауда. Ауыз қуысы эпителийін ацетоорсеинмен бояймыз.');
  switch(a+'>'+b){
  case 'spatula>sample': if(s.smear)return L.err('Жағынды дайын, шпатель енді керек емес. '+next());
    if(s.cells)return L.msg('Жасушалар пробиркада бар. '+next());
    s.cells=1;return L.msg('Ұрттың ішкі бетінен алынған эпителий жасушалары физиологиялық ерітіндіге шайылды. Енді пробирканы центрифугаға апарыңыз.','ok');
  case 'sample>centrifuge': if(s.smear)return L.err('Заттық шыныны центрифугалауға болмайды. '+next());
    if(!s.cells)return L.err('Пробиркада әлі жасуша жоқ. Алдымен шпательді пробиркаға апарыңыз.');
    if(s.spun)return L.err('Пробирка центрифугаланып қойылды. '+next());
    s.tubeIn=1;return L.msg(s.balIn?'Екі ұя толды. Центрифуганы іске қосыңыз.':'Пробирка ұяға қойылды. Қарсы ұяға теңгергіш пробирканы қоюды ұмытпаңыз.','ok');
  case 'balance>centrifuge': if(s.spun)return L.msg('Центрифугалау аяқталды. '+next());
    s.balIn=1;return L.msg(s.tubeIn?'Центрифуга теңгерілді. Енді «Іске қосу» батырмасын басыңыз.':'Теңгергіш қойылды. Енді жасушалары бар пробирканы қойыңыз.','ok');
  case 'balance>sample': return L.err('Теңгергіш пробирка үлгіге араластырылмайды, ол центрифуганың қарсы ұясына қойылады.');
  case 'pipette>sample': if(s.smear)return L.msg('Жағынды жасалып қойылды. '+next());
    if(!s.spun)return L.err(s.cells?'Тұнба әлі түзілмеген. Алдымен пробирканы центрифугалаңыз.':'Пробиркада жасуша жоқ.');
    s.smear=1;return L.msg('Тамшуырмен тұнбадан бір тамшы алынып, заттық шыныға жұқа етіп жағылды. Енді жағындыны спиртпен бекітіңіз.','ok');
  case 'ethanol>sample': if(!s.smear)return L.err(s.cells?'Спирт пробиркаға құйылмайды: ол заттық шыныдағы жағындыны бекітуге керек. '+next():'Алдымен жасушаларды алыңыз.');
    if(s.fixed)return L.msg('Жағынды бекітілген. '+next());
    L.msg('Жағындыға 96° этил спирті құйылды…');return L.later(2200,'бекітілуде',()=>{s.fixed=1;L.msg('Жағынды бекітілді, енді жасушалар шыныдан шайылмайды. Ацетоорсеинмен бояңыз.','ok')});
  case 'orcein>sample': if(!s.smear)return L.err('Бояғыш заттық шыныдағы жағындыға тамызылады. '+next());
    if(!s.fixed)return L.err('Бекітілмеген жағындыны бояуға болмайды: жасушалар шыныдан шайылып кетеді. Алдымен спиртпен бекітіңіз.');
    if(s.stained)return L.msg('Жағынды боялған. '+next());
    L.msg('Ацетоорсеин тамызылды…');return L.later(2000,'боялуда',()=>{s.stained=1;L.msg('Хроматин күлгін түске боялды. Заттық шыныны микроскопқа апарыңыз.','ok')});
  case 'sample>scope': if(!s.stained)return L.err(s.smear?'Препарат әлі дайын емес. '+next():'Пробирканы микроскоппен қарамаймыз. '+next());
    return openScope();
  default: return L.err('Бұл әрекет хаттамада жоқ. '+next());
  }
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={};tot={n:0,t:0,u:0,tp:0,fp:0};
  L.patient({...pat,task:'Кариотипі белгісіз. Оны жыныстық хроматин бойынша анықтаңыз.'});
  L.closeModal();L.msg('Бастау үшін шпательді ортадағы пробиркаға сүйреңіз.');M.render();
 },
 mount(root){
  L.shell(root,{title:'ЭКСПРЕСС-ӘДІС · ЖЫНЫСТЫҚ ХРОМАТИН',reset:M.reset});
  L.tray(TRAY);
  L.apps([{id:'centrifuge',lab:'Центрифуга',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Іске қосу</button>'},{id:'scope',lab:'Микроскоп',svg:L.scopeSvg}]);
  $('#startC').onclick=()=>{if(L.busy||s.spun)return;
    if(!s.tubeIn)return L.err(s.cells?'Центрифугада жасушалары бар пробирка жоқ.':'Центрифуга бос. Алдымен жасушаларды пробиркаға салыңыз.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('Центрифуга теңгерілмеген! Мұндай күйде ол қатты дірілдеп, бұзылуы мүмкін. Қарсы ұяға теңгергіш пробирканы қойыңыз.')}
    L.spin(3000,'Минутына 1000 айналым, 5 минут (уақыт жеделдетілген)…',()=>{s.spun=1;s.tubeIn=0;s.balIn=0;L.msg('Жасушалар пробирка түбіне тұнды. Тамшуырды пробиркаға апарып, тұнбадан жағынды жасаңыз.','ok')});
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
  $('#cnt').innerHTML=mag===90&&!s.done?`Осы өрісте санауға жарамды ядро: <b>${here.length}</b>, белгіленгені: <b>${mk}</b><br>Жалпы қаралғаны: <b>${tot.n}</b> / ${goal}`:'';
  $('#next').disabled=mag!==90||!!s.done;
}
function setMag(m){mag=m;$$('#mag [data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));
  $('#hint').textContent=m===10?'Жағынды біркелкі жағылған, жасушалар көп. Үлкейтуді арттырыңыз.':m===40?'Ядролар көрінеді, бірақ Барр денешігін ажырату үшін иммерсиялық объектив (×90) керек.':'Ядро қабықшасының ішкі жиегінде жатқан қою, жарты ай тәрізді денешігі бар ядроларды басып белгілеңіз. Тек толық көрінетін, бүтін ядролар саналады.';
  draw();counts()}
const pc=(a,b)=>b?Math.round(a/b*100):0;
function openScope(){
  if(s.scope){L.$('#modal').hidden=false;L.status('микроскоппен жұмыс');requestAnimationFrame(draw);return}
  s.scope=1;L.status('микроскоппен жұмыс');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Микроскоп өрісі"></canvas></div><div>
   <h2>Микроскоп</h2>
   <div class="row mag" id="mag"><button class="btn" data-m="10" aria-pressed="true">×10</button><button class="btn" data-m="40" aria-pressed="false">×40</button><button class="btn" data-m="90" aria-pressed="false" disabled>×90</button><button class="btn" id="oil">Иммерсиялық май тамызу</button></div>
   <p class="stat" id="hint"></p><p class="stat" id="cnt"></p>
   <div class="row"><button class="btn pri" id="next" disabled>Келесі өріс</button><label class="note">Мақсат: <select id="goal" class="btn"><option value="100">100 ядро</option><option value="50">50 ядро</option></select></label><button class="btn" id="close">Үстелге оралу</button></div>
   <div id="resBox" hidden><h2 style="margin-top:22px">Нәтиже</h2><div class="res" id="res"></div><p>Қорытынды: пациенттің кариотипі қандай?</p><div class="row" id="kar"></div><div class="fb" id="fb" hidden></div><p class="note">Үлгідегі пайыздар оқу үшін шамамен алынған. Қалыпты мәндерді оқулықпен салыстырыңыз.</p></div>
  </div></div>`);
  field();new ResizeObserver(draw).observe($('#cv'));
  $('#mag').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)setMag(+b.dataset.m)};
  $('#oil').onclick=()=>{$('#oil').disabled=true;$('#oil').textContent='Май тамызылды';$('[data-m="90"]').disabled=false;setMag(90)};
  $('#close').onclick=L.closeModal;$('#goal').onchange=counts;
  $('#cv').onclick=e=>{
    if(s.done)return;
    if(mag!==90){$('#hint').textContent='Санау тек иммерсиялық объективпен (×90) жүргізіледі.';return}
    const b=$('#cv').getBoundingClientRect(),k=size/560,x=(e.clientX-b.left-size/2)/k,y=(e.clientY-b.top-size/2)/k;
    for(const c of cells){const dx=x-c.nx,dy=y-c.ny,co=Math.cos(-c.rot),si=Math.sin(-c.rot),u=dx*co-dy*si,v=dx*si+dy*co;
      if((u/(c.rx+6))**2+(v/(c.ry+6))**2<=1){if(!c.c){$('#hint').textContent='Бұл ядро өрістің шетінде, толық көрінбейді. Оны санамаймыз.';return}c.m^=1;draw();counts();return}}
  };
  $('#next').onclick=()=>{
    for(const c of cells.filter(c=>c.c)){tot.n++;if(c.b)tot.t++;if(c.m)tot.u++;if(c.m&&c.b)tot.tp++;if(c.m&&!c.b)tot.fp++}
    if(tot.n>=+$('#goal').value)return finish();
    field();draw();counts();
  };
  $('#kar').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;
    const ok=b.dataset.k===pat.k,f=$('#fb');f.hidden=false;
    f.innerHTML=(ok?'<b>Дұрыс.</b> ':`<b>Қате.</b> Дұрыс жауабы: ${pat.k}. `)+pat.ex+'<br><span class="note">Ереже: Барр денешіктерінің саны X-хромосомалар санынан бір кем. Дайындық кезіндегі қателер: '+L.errs+'.</span>';
    $$('#kar .btn').forEach(x=>{x.disabled=true;if(x.dataset.k===pat.k)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Жұмыс аяқталды. Кариотип дұрыс анықталды.':'Жұмыс аяқталды. Түсіндірмені оқып шығыңыз.',ok?'ok':'err');
  };
  setMag(10);L.msg('Заттық шыны микроскоп үстелінде.','ok');
}
function finish(){
  s.done=1;M.render();counts();$('#resBox').hidden=false;
  $('#res').innerHTML=`<div><b>${pc(tot.u,tot.n)}%</b><span>Сіздің нәтижеңіз (${tot.u} / ${tot.n} ядро)</span></div><div><b>${pc(tot.t,tot.n)}%</b><span>Үлгідегі нақты мән (${tot.t} / ${tot.n})</span></div><div><b>${tot.tp} / ${tot.t}</b><span>Дұрыс табылған ядролар · артық белгіленгені: ${tot.fp}</span></div>`;
  $('#kar').innerHTML=P.map(p=>`<button class="btn" data-k="${p.k}">${p.k}</button>`).join('');
}
L.MODS.express=M;
}
