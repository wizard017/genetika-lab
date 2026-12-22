/* Молекулалық көрініс: полимеразалық тізбекті реакция циклі және зондтың гибридизациясы.
   Файл үш тілге ортақ, мәтіндері төмендегі T кестесінде. anim.js файлынан кейін жүктеледі. */
(()=>{
const L=window.LAB,$=L.$;
const T={
kk:{skip:'Өткізіп жіберу',again:'Қайта көру',cyc:c=>c+'-цикл',
  idle:'«Іске қосу» батырмасын басыңыз: бірінші цикл осы жерде баяу көрсетіледі.',
  den:'Денатурация',ann:'Праймерлердің қосылуы',ext:'Тізбектің ұзаруы',amp:'Көбею',
  lg:['бастапқы тізбек','праймер','жаңа тізбек','полимераза'],
  denOk:'Негіздер арасындағы сутектік байланыстар үзіліп, қос тізбек екіге ажырайды.',
  denNo:t=>`${t} °C жеткіліксіз: қос тізбек ажыраған жоқ.`,
  noT:'Пробиркада матрица жоқ, көшіретін үлгі жоқ.',
  annOk:'Праймерлер екі тізбектің 3′ ұшындағы өзіне сәйкес аймаққа қосылады.',
  annHot:'95 °C-та праймерлер тізбекке тұрақты қосыла алмайды.',
  annCold:'40 °C тым төмен: бір праймер өзіне толық сәйкес емес жерге де қосылды (қызыл негіздер).',
  annShut:'Тізбек ажырамағандықтан праймерлер қосылатын орын жоқ.',
  noP:'Қоспада праймер жоқ: полимераза синтезді бастай алмайды.',
  extOk:'Полимераза праймердің 3′ ұшына нуклеотидтерді бір-бірлеп қосады. Жаңа тізбек 5′ → 3′ бағытында ұзарады.',
  extSlow:'58 °C-та полимераза баяу жұмыс істейді: ұзару кезеңі әрең жетеді.',
  extHot:'95 °C-та праймерлер қайта ажырап кетеді, тізбек ұзармайды.',
  extCold:'Бөгде жерге қосылған праймерден қысқа, артық өнім түзіледі.',
  noTaq:'Қоспада Taq полимеразасы жоқ: жаңа тізбекті құрайтын фермент жетіспейді.',
  noN:'Қоспада нуклеотидтер жоқ: жаңа тізбек құрайтын материал жоқ.',
  noMg:'Магний иондары жоқ: полимераза белсенді емес.',
  extNo:'Праймер қосылмаған, сондықтан полимераза синтезді бастай алмайды.',
  ampOk:'Әр циклде барлық қос тізбек қайта ажырап, көшірме саны екі еселенеді.',
  ampNo:'Көшірме саны өспейді: бірінші циклде жаңа тізбек түзілмеді.',
  f:{den:'Қос тізбек те, зонд та екі жалаң тізбекке ажырайды.',hyb:'Жарқырайтын зонд тек өзіне комплементарлы аймаққа берік қосылады, сәйкес келмейтін жерде тұрақтамайды.',wash:'Байланыспаған зонд шайылып кетеді, өз аймағына қосылған зонд қана қалады.'},
  target:'зерттелетін аймақ',note:'Сызба: нақты тізбектер бұдан әлдеқайда ұзын.'},
ru:{skip:'Пропустить',again:'Посмотреть ещё раз',cyc:c=>'Цикл '+c,
  idle:'Нажмите «Пуск»: первый цикл будет показан здесь медленно.',
  den:'Денатурация',ann:'Отжиг праймеров',ext:'Элонгация',amp:'Размножение',
  lg:['исходная цепь','праймер','новая цепь','полимераза'],
  denOk:'Водородные связи между основаниями рвутся, двойная цепь расходится на две.',
  denNo:t=>`${t} °C недостаточно: двойная цепь не разошлась.`,
  noT:'В пробирке нет матрицы, копировать нечего.',
  annOk:'Праймеры присоединяются к комплементарным участкам на 3′-концах обеих цепей.',
  annHot:'При 95 °C праймеры не могут прочно присоединиться к цепи.',
  annCold:'40 °C слишком мало: один праймер сел и на не полностью подходящее место (красные основания).',
  annShut:'Цепи не разошлись, праймерам некуда присоединиться.',
  noP:'В смеси нет праймеров: полимераза не может начать синтез.',
  extOk:'Полимераза по одному присоединяет нуклеотиды к 3′-концу праймера. Новая цепь растёт в направлении 5′ → 3′.',
  extSlow:'При 58 °C полимераза работает медленно: времени этапа едва хватает.',
  extHot:'При 95 °C праймеры снова отсоединяются, цепь не удлиняется.',
  extCold:'От праймера, севшего на чужое место, образуется лишний короткий продукт.',
  noTaq:'В смеси нет Taq-полимеразы: некому строить новую цепь.',
  noN:'В смеси нет нуклеотидов: новую цепь строить не из чего.',
  noMg:'Нет ионов магния: полимераза неактивна.',
  extNo:'Праймер не присоединился, поэтому полимераза не может начать синтез.',
  ampOk:'В каждом цикле все двойные цепи снова расходятся, и число копий удваивается.',
  ampNo:'Число копий не растёт: в первом цикле новая цепь не образовалась.',
  f:{den:'И двойная цепь препарата, и зонд расходятся на одиночные цепи.',hyb:'Светящийся зонд прочно присоединяется только к комплементарному участку, а на неподходящем месте не удерживается.',wash:'Несвязавшийся зонд смывается, остаётся только зонд на своём участке.'},
  target:'исследуемый участок',note:'Схема: настоящие цепи намного длиннее.'},
en:{skip:'Skip',again:'Watch again',cyc:c=>'Cycle '+c,
  idle:'Press Start: the first cycle will be shown here slowly.',
  den:'Denaturation',ann:'Primer annealing',ext:'Extension',amp:'Amplification',
  lg:['original strand','primer','new strand','polymerase'],
  denOk:'The hydrogen bonds between the bases break and the double strand separates into two.',
  denNo:t=>`${t} °C is not enough: the double strand has not separated.`,
  noT:'There is no template in the tube, so there is nothing to copy.',
  annOk:'The primers bind to their matching regions at the 3′ ends of both strands.',
  annHot:'At 95 °C the primers cannot stay bound to the strand.',
  annCold:'40 °C is too low: one primer also bound to a site that does not fully match (red bases).',
  annShut:'The strands have not separated, so the primers have nowhere to bind.',
  noP:'There are no primers in the mix: the polymerase cannot start.',
  extOk:'The polymerase adds nucleotides one by one to the 3′ end of the primer. The new strand grows in the 5′ → 3′ direction.',
  extSlow:'At 58 °C the polymerase works slowly: the stage is barely long enough.',
  extHot:'At 95 °C the primers come off again and the strand is not extended.',
  extCold:'The primer bound to the wrong site gives an extra short product.',
  noTaq:'There is no Taq polymerase in the mix: nothing can build the new strand.',
  noN:'There are no nucleotides in the mix: there is nothing to build the new strand from.',
  noMg:'There are no magnesium ions: the polymerase is inactive.',
  extNo:'No primer is bound, so the polymerase cannot start.',
  ampOk:'In every cycle all double strands separate again and the number of copies doubles.',
  ampNo:'The number of copies does not grow: no new strand was made in the first cycle.',
  f:{den:'Both the double strand on the slide and the probe separate into single strands.',hyb:'The glowing probe binds firmly only to its complementary region and does not stay where it does not match.',wash:'Unbound probe is washed away; only the probe on its own region remains.'},
  target:'region of interest',note:'Diagram: real strands are far longer.'}
}[L.lang]||null;
if(!T)return;

const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=x=>x<0?0:x>1?1:x,sm=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,n1=x=>x.toFixed(1);
const HUE={A:'#5fd49c',T:'#ff8f8f',G:'#ffd166',C:'#7fb2ff'},PAIR={A:'T',T:'A',G:'C',C:'G'};
const SEQ='ATGCCGTAGGCTTACGATCCGTAAGC',N=SEQ.length,X=i=>70+i*20;
const ORIG='#d5dcf3',NEW='#ffa266',PRIM='#4fe0a4',POL='#b47ae6',PRB='#ff5d5d';
/* тұрақты «кездейсоқ» сандар: кадрдан кадрға секірмейді */
const rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};

/* бір тізбек: омыртқа сызығы және негіздер. dir=1: негіздер төмен қарайды */
function strand(from,to,base,y,dir,col,o={}){
  if(to<=from)return '';
  let line='',ticks='';
  for(let i=from;i<to;i++){const x=X(i),yy=y(i);line+=`${i===from?`M${n1(x-8)} ${n1(yy)}L`:'L'}${n1(x)} ${n1(yy)}`;
    ticks+=`<rect x="${n1(x-3)}" y="${n1(dir>0?yy:yy-11)}" width="6" height="11" rx="1.5" fill="${o.bad&&o.bad(i)?'#ff3b3b':HUE[base(i)]}"/>`}
  line+=`L${n1(X(to-1)+8)} ${n1(y(to-1))}`;
  return `<g${o.t?` transform="${o.t}"`:''}${o.op!=null?` opacity="${n1(o.op*10)/10}"`:''}>${ticks}<path d="${line}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
const top=i=>SEQ[i],bot=i=>PAIR[SEQ[i]];
const ends=(y,a,b,op=1)=>`<g font-size="13" font-weight="600" fill="#a7aed0" opacity="${op.toFixed(2)}"><text x="${X(0)-32}" y="${n1(y+5)}">${a}</text><text x="${X(N-1)+18}" y="${n1(y+5)}">${b}</text></g>`;
/* ортадан шетке қарай ажырау */
const melt=t=>i=>sm(t*1.9-Math.abs(i-(N-1)/2)/((N-1)/2)*.9);
const breathe=(t,k)=>Math.sin(t*6.28+k*2.1);

/* ---------- полимеразалық тізбекті реакция ---------- */
const Y1=137,Y2=163,O1=66,O2=234,GAP=26,PL=6; /* PL: праймер ұзындығы */
function judge(v,has){
  const s={t:has('tmpl'),p:has('primer')};
  s.open=s.t&&v.den===95;s.bind=s.open&&s.p&&v.ann!==95;s.mis=s.bind&&v.ann===40;
  s.off=s.bind&&v.ext===95;s.enz=has('taq');s.nt=has('dntp');s.slow=v.ext===58;
  s.grow=s.bind&&!s.off&&s.enz&&s.nt&&has('mg');
  s.den=!s.t?T.noT:s.open?T.denOk:T.denNo(v.den);
  s.ann=!s.t?T.noT:!s.p?T.noP:!s.open?T.annShut:v.ann===95?T.annHot:s.mis?T.annCold:T.annOk;
  s.ext=!s.t?T.noT:!s.p?T.noP:!s.bind?T.extNo:s.off?T.extHot:!s.enz?T.noTaq:!s.nt?T.noN:!has('mg')?T.noMg:s.mis?T.extCold:s.slow?T.extSlow:T.extOk;
  return s;
}
function pcrFrame(s,ph,u,clock){
  const d=ph==='den'?u:ph==='idle'?0:1,m=s.open?melt(d):()=>0;
  const yt=i=>mix(Y1,O1,m(i)),yb=i=>mix(Y2,O2,m(i));
  let out='';
  if(s.t)out+=strand(0,N,top,yt,1,ORIG)+strand(0,N,bot,yb,-1,ORIG)+ends(yt(0),'5′','3′')+ends(yb(0),'3′','5′');
  if(ph==='idle')return out;
  /* бос нуклеотидтер */
  if(s.nt&&ph!=='den'){const f=ph==='ann'?sm(u*2):1;for(let i=0;i<18;i++){const mid=s.open||!s.t;
    const x=60+rnd(i)*520+breathe(clock*.13+rnd(i+50),i)*14,y=(mid?122+rnd(i+20)*56:(i%2?30+rnd(i+20)*60:210+rnd(i+20)*60))+breathe(clock*.17,i)*7;
    out+=`<rect x="${n1(x)}" y="${n1(y)}" width="6" height="9" rx="1.5" fill="${HUE['ATGC'[i%4]]}" opacity="${(.6*f).toFixed(2)}"/>`}}
  /* праймерлер: k=0 еркін, k=1 қосылған */
  const y2n=O2-GAP,y1n=O1+GAP;
  if(s.p&&(ph!=='den')){
    let k=ph==='ann'?(s.bind?sm((u-.25)/.55):.45*Math.sin(cl((u-.2)/.8)*Math.PI)):s.bind?(s.off?1-sm(u*1.6):1):0;
    const show=ph==='ann'?sm(u*5):1,w=(1-k)*6,mid=s.open||!s.t;
    const fx=mix(70,0,k),fy=mix(mid?168-y2n:268-y2n,0,k),rx=mix(-70,0,k),ry=mix(mid?132-y1n:30-y1n,0,k);
    out+=strand(0,PL,top,()=>y2n,1,PRIM,{op:show,t:`translate(${n1(fx+breathe(clock*.2,1)*w)} ${n1(fy+breathe(clock*.27,2)*w)}) rotate(${n1((1-k)*-9)} ${X(3)} ${y2n})`});
    out+=strand(N-PL,N,bot,()=>y1n,-1,PRIM,{op:show,t:`translate(${n1(rx+breathe(clock*.22,3)*w)} ${n1(ry+breathe(clock*.25,4)*w)}) rotate(${n1((1-k)*9)} ${X(N-3)} ${y1n})`});
    if(s.mis){const q=ph==='ann'?sm((u-.4)/.5):1,B=i=>'GTACTG'[i-8];
      out+=strand(8,14,B,()=>y1n,-1,PRIM,{op:Math.min(show,q*2),bad:i=>B(i)!==bot(i),t:`translate(${n1((1-q)*40)} ${n1((1-q)*58)}) rotate(${n1((1-q)*14)} ${X(11)} ${y1n})`})}
  }
  /* ұзару */
  if(ph==='ext'){
    const full=N-PL,p=s.grow?cl(u/(s.slow?1:.8))*full:0;
    const add=(count,at,base,y,dir,seed)=>{let g='',a=null;for(let j=0;j<count;j++){const e=p-j;if(e<=-2.5)break;const i=at(j);
        if(e<1){const q=sm((e+2.5)/3.5),sx=80+rnd(seed+j)*480,sy=128+rnd(seed+j+90)*44;g+=`<rect x="${n1(mix(sx,X(i)-3,q))}" y="${n1(mix(sy,dir>0?y:y-11,q))}" width="6" height="11" rx="1.5" fill="${HUE[base(i)]}"/>`}
        else a=j}
      if(a!==null){const i0=at(0),i1=at(a);g=strand(Math.min(i0,i1),Math.max(i0,i1)+1,base,()=>y,dir,NEW)+g}return g};
    if(s.grow){
      const lim=s.mis?N-PL-14:full;
      out+=add(full,j=>PL+j,top,y2n,1,1)+add(lim,j=>N-PL-1-j,bot,y1n,-1,200);
      if(s.mis)out+=add(8,j=>7-j,bot,y1n,-1,400);
    }
    if(s.enz){const f=sm(u*8)*(s.grow?1-sm((u-.88)/.12):1);
      const blob=(x,y)=>`<g opacity="${(f*.95).toFixed(2)}"><ellipse cx="${n1(x)}" cy="${n1(y)}" rx="27" ry="24" fill="${POL}" fill-opacity=".34" stroke="${POL}" stroke-width="2"/></g>`;
      if(s.bind&&!s.off){const q=s.grow?p:Math.sin(clock*9)*.06;
        out+=blob(X(Math.min(N-1,PL-.5+q)),O2-13)+blob(X(Math.max(s.mis?14:0,N-PL-.5-q)),O1+13);
        if(s.mis)out+=blob(X(Math.max(0,7.5-q)),O1+13)}
      else out+=blob(270+breathe(clock*.2,1)*16,s.open||!s.t?150:268)+blob(360+breathe(clock*.23,2)*16,s.open||!s.t?150:32)}
  }
  return out;
}
/* екі еселену: әр қос тізбектен екеуі шығады */
function grid(c,u){
  const cols=2**Math.floor(c/2),rows=2**Math.ceil(c/2),n=2**c,pc=2**Math.floor((c-1)/2),pr=2**Math.ceil((c-1)/2);
  const pos=(i,C,R)=>{const w=600/C,h=280/R,row=Math.floor(i/C),col=i%C;return {x:20+w*(col+.5),y:10+h*(row+.5),l:Math.min(500,w*.78)/2,g:Math.min(9,h*.17),s:Math.max(2.2,Math.min(5,h*.09))}};
  const k=sm(u/.6),born=sm((u-.45)/.45);let out='';
  for(let i=0;i<n;i++){
    const a=pos(i>>1,pc,pr),b=pos(i,cols,rows),up=i%2===0;
    const x=mix(a.x,b.x,k),l=mix(a.l,b.l,k),w=mix(a.s,b.s,k),yo=mix(a.y+(up?-a.g:a.g),b.y+(up?-b.g:b.g),k),yn=b.y+(up?b.g:-b.g);
    const old=i===0||i===n-1;
    out+=`<path d="M${n1(x-l)} ${n1(yo)}H${n1(x+l)}" stroke="${old?ORIG:NEW}" stroke-width="${n1(w)}" stroke-linecap="round"/><path d="M${n1(b.x-b.l)} ${n1(yn)}H${n1(b.x-b.l+2*b.l*born)}" stroke="${NEW}" stroke-width="${n1(w)}" stroke-linecap="round" opacity="${born.toFixed(2)}"/>`;
  }
  return out;
}

const panel=()=>`<div class="mol"><svg viewBox="0 0 640 300" aria-hidden="true"></svg><div class="mcap" aria-live="polite"></div></div>`;
L.mol={};
/* амплификатор терезесі: сызба қисықтың қасында тұрады */
L.mol.setup=()=>{
  const prof=$('#prof');if(!prof)return;const box=prof.closest('.gelbox');
  const g=document.createElement('div');g.className='molgrid';box.replaceWith(g);g.appendChild(box);
  const m=document.createElement('div');m.className='gelbox';m.id='molbox';m.innerHTML=panel()+`<div class="mlg">${T.lg.map((t,i)=>`<span><i style="background:${[ORIG,PRIM,NEW,POL][i]}"></i>${t}</span>`).join('')}</div>`;g.appendChild(m);
  m.querySelector('svg').innerHTML=pcrFrame({t:1},'idle',0,0);m.querySelector('.mcap').innerHTML=`<span>${T.idle}</span>`;
};
/* o: v (температуралар), mix (қоспадағы компоненттер), tick(цикл), done() */
L.mol.pcr=o=>{
  const box=$('#molbox'),svg=box.querySelector('svg'),cap=box.querySelector('.mcap'),prof=$('#prof'),run=$('#run'),gen=L.gen,v=o.v;
  const s=judge(v,x=>o.mix.has(x)),TV=[v.den,v.ann,v.ext],KEY=['den','ann','ext'];
  const btn=document.createElement('button');btn.className='btn';btn.type='button';run.after(btn);
  document.querySelectorAll('.prog select').forEach(x=>x.disabled=true);
  const dot=document.createElementNS('http://www.w3.org/2000/svg','g');dot.innerHTML='<circle r="13" fill="#ffd166" opacity=".25"/><circle r="6" fill="#ffd166"/>';prof.appendChild(dot);
  const Yp=t=>180-(t-20)/80*160;
  const place=(c,k,u)=>{const x0=10+(c*3+k)*50,from=k?TV[k-1]:c?TV[2]:25,r=cl(u/.16);dot.setAttribute('transform',`translate(${n1(x0+u*50)} ${n1(Yp(mix(from,TV[k],r)))})`)};
  const say=(h,t)=>{const x=`<b>${h}</b><span>${t}</span>`;if(cap.dataset.x!==x){cap.dataset.x=x;cap.innerHTML=x}};
  /* кезеңдер тізімі: [ұзақтығы, сурет(u)] */
  const seg=[];
  KEY.forEach((k,i)=>seg.push([[2400,2800,4200][i],(u,c)=>{place(0,i,u);svg.innerHTML=pcrFrame(s,k,u,c);say(`${T.cyc(1)} · ${T[k]}, ${TV[i]} °C`,s[k])}]));
  const loop=(c,u)=>{const q=Math.min(2.999,u*3);place(Math.min(c-1,2),Math.floor(q),q%1)};
  const show=Math.min(6,v.cyc);
  if(s.grow)for(let c=2;c<=show;c++)seg.push([c<4?1300:900,u=>{loop(c,u);svg.innerHTML=grid(c,u);say(`${T.cyc(c)} · ${T.amp}`,T.ampOk)},c]);
  const rest=s.grow?show:1;
  if(v.cyc>rest)seg.push([1700,u=>{const c=Math.min(v.cyc,rest+Math.ceil(u*(v.cyc-rest)));loop(3,(u*5)%1);o.tick(Math.max(rest,c),s.grow);if(!s.grow&&svg.dataset.f!=='1'){svg.dataset.f='1'}say(`${T.cyc(Math.max(rest,c))} · ${T.amp}`,s.grow?T.ampOk:T.ampNo)}]);
  const play=done=>{
    let i=0,t0=performance.now(),begin=t0,stop=false;o.tick(0,s.grow);btn.textContent=T.skip;
    const fin=()=>{stop=true;for(const x of seg.slice(i))x[1](1,3);place(2,2,1);o.tick(v.cyc,s.grow);btn.textContent=T.again;btn.onclick=()=>play(null);if(done)done()};
    btn.onclick=fin;
    const f=now=>{
      if(stop)return;if(gen!==L.gen||!svg.isConnected){stop=true;return}
      const q=seg[i],u=cl((now-t0)/q[0]);q[1](calm()?1:u,calm()?3:(now-begin)/1000);
      if(u>=1){i++;t0=now;if(i===3)o.tick(1,s.grow);else if(q[2])o.tick(q[2],s.grow);if(i>=seg.length)return fin()}
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  play(o.done);
};

/* ---------- флуоресценттік in situ гибридизация ---------- */
const S0=9,S1=17,FT=48,FB=252; /* зонд аймағы, ашық және жабық күйдегі биіктіктер */
const fluo=(x,y,p)=>`<circle cx="${x}" cy="${y}" r="${n1(12+p*5)}" fill="${PRB}" opacity="${(.2+p*.16).toFixed(2)}"/><circle cx="${x}" cy="${y}" r="5.5" fill="#ff8c8c"/>`;
function probe(kind,cx,cy,rot,op,p){ /* kind 1: төменгі тізбекке, -1: жоғарғы тізбекке сәйкес */
  const mid=(X(S0)+X(S1-1))/2;
  return `<g transform="translate(${n1(cx-mid)} ${n1(cy)}) rotate(${n1(rot)} ${mid} 0)" opacity="${op.toFixed(2)}">${strand(S0,S1,kind>0?top:bot,()=>0,kind,PRB)}${fluo(X(S0)-12,0,p)}${fluo(X(S1-1)+12,0,p)}</g>`;
}
function fishFrame(ph,u,clock){
  const m=ph==='den'?melt(u/.6):()=>1,yt=i=>mix(Y1,FT,m(i)),yb=i=>mix(Y2,FB,m(i)),mid=(X(S0)+X(S1-1))/2;
  let out='';
  const mark=ph==='den'?sm((u-.7)/.3):1;
  out+=`<g opacity="${(mark*.9).toFixed(2)}"><rect x="${X(S0)-14}" y="${FT-12}" width="${(S1-S0-1)*20+28}" height="28" rx="8" fill="${PRB}" fill-opacity=".14"/><rect x="${X(S0)-14}" y="${FB-16}" width="${(S1-S0-1)*20+28}" height="28" rx="8" fill="${PRB}" fill-opacity=".14"/><text x="${mid}" y="${FT-20}" text-anchor="middle" font-size="13" fill="#ffb3b3">${T.target}</text></g>`;
  out+=strand(0,N,top,yt,1,ORIG)+strand(0,N,bot,yb,-1,ORIG)+ends(yt(0),'5′','3′')+ends(yb(0),'3′','5′');
  const C=[120,mid,520],Y=[134,122,136],sp=ph==='den'?sm((u-.66)/.34):1,come=ph==='den'?sm((u-.42)/.22):1, /* зонд қос тізбек ашылған соң көрінеді */
    glow=.5+.5*Math.sin(clock*4);
  for(let i=0;i<3;i++)for(const kind of [1,-1]){
    const w=sp*7,bx=C[i]+(1-come)*50+breathe(clock*.16,i+kind)*w+kind*(i-1)*sp*6,by=Y[i]+(kind>0?-13:13)+sp*(kind>0?52:-8)+breathe(clock*.2,i*3+kind)*w,rt=sp*(kind*(i-1)*7+breathe(clock*.12,i+kind*2)*4);
    /* жұп күйде негіздер бір-біріне қарайды: 1 үстінде (төмен), -1 астында (жоғары) */
    if(i===1){
      const k=ph==='den'?0:ph==='hyb'?sm((u-(kind>0?.12:.3))/.42):1,ty=kind>0?FB-GAP:FT+GAP;
      const g=k>=1?glow:0;
      out+=probe(kind,mix(bx,mid,k),mix(by,ty,k),rt*(1-k),come,g*(ph==='wash'?1.4:1));
    }else{
      let x=bx,y=by,op=.9*come;
      if(ph==='hyb'&&i===0&&kind<0){const q=Math.sin(cl((u-.25)/.6)*Math.PI);y=mix(by,FT+GAP+4,q*.95);x=mix(bx,X(4.5),q)} /* сәйкес емес жерге жақындап, қайтады */
      if(ph==='wash'){const q=cl((u-.08*i-(kind>0?.1:0))/.7);x+=q*q*560;y+=Math.sin(q*7+i)*10;op=.9*(1-sm((q-.55)/.45))}
      if(op>.01)out+=probe(kind,x,y,rt,op,.1);
    }
  }
  if(ph==='wash')for(let i=0;i<7;i++){const x=-140+((u*1.5+rnd(i))%1.25)*800,y=96+i*18;out+=`<path d="M${n1(x)} ${y}q22 -9 44 0t44 0" fill="none" stroke="#8fc7ff" stroke-width="2" stroke-linecap="round" opacity="${(.4*(1-sm((u-.8)/.2))).toFixed(2)}"/>`}
  return out;
}
let token=0,box=null;
L.mol.fish=(ph,ms,wait=0)=>{
  const my=++token,gen=L.gen,temp={den:'75 °C',hyb:'37 °C',wash:'72 °C'}[ph],t0=performance.now();
  const f=now=>{
    const st=$('#stage');if(my!==token||gen!==L.gen||!st)return;
    const t=now-t0;if(t<wait)return requestAnimationFrame(f);
    if(!L.busy)return;
    if(!box||!box.isConnected){
      const d=document.createElement('div');d.innerHTML=panel();box=d.firstElementChild;
      box.insertAdjacentHTML('beforeend',`<div class="row" style="justify-content:center;margin-top:6px"><span class="note">${T.note}</span><button class="btn" type="button">${T.skip}</button></div>`);
      box.querySelector('button').onclick=()=>{L.skip();L.skip()};
      st.replaceChildren(box);
    }
    const u=cl((t-wait)/(ms-wait)),c=box.querySelector('.mcap'),x=`<b>${temp}</b><span>${T.f[ph]}</span>`;
    if(c.dataset.x!==x){c.dataset.x=x;c.innerHTML=x}
    box.querySelector('svg').innerHTML=fishFrame(ph,calm()?1:u,calm()?.4:now/1000);
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
};
/* күту кезеңін бірден аяқтауға болады */
let cur=null;
L.later=(ms,txt,fn)=>{L.busy=true;if(txt)L.status(txt);if(L.mod)L.mod.render();const g=L.gen;let id=0;
  const run=()=>{clearTimeout(id);if(cur===run)cur=null;if(g!==L.gen)return;L.busy=false;fn();if(L.mod)L.mod.render()};
  cur=run;id=setTimeout(run,ms)};
L.skip=()=>{if(cur)cur()};
})();
