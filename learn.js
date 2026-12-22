/* Оқу модульдері: тест (#quiz), бақылау емтиханы (#exam), клиникалық есептер (#cases), терминдер сөздігі (#glossary).
   Мазмұны learn-data.js ішінде үш тілде. Бұл файл аударма құралымен өңделмейді: интерфейс мәтіндері U(kk,ru,en) арқылы берілген. */
(()=>{
const L=window.LAB,D=window.LEARN;if(!L||!D)return;
const ix={kk:0,ru:1,en:2}[L.lang]||0;
const T=x=>Array.isArray(x)?(x[ix]!=null?x[ix]:x[0]):x;
const U=(...a)=>a[ix];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('gen-learn-'+k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem('gen-learn-'+k,JSON.stringify(v))}catch(e){}}};
const ru=(n,a,b,c)=>{const t=n%10,h=n%100;return t===1&&h!==11?a:t>=2&&t<=4&&(h<12||h>14)?b:c};
const nQ=n=>n+' '+U('сұрақ',ru(n,'вопрос','вопроса','вопросов'),n===1?'question':'questions');

const M={
 express:{c:'#c07ae8',n:['Экспресс-әдіс','Экспресс-метод','Rapid sex chromatin test']},
 karyotype:{c:'#ef6aa6',n:['Кариотиптеу','Кариотипирование','Karyotyping']},
 pcr:{c:'#ff8a5c',n:['ПТР','ПЦР','PCR']},
 fish:{c:'#46dc8e',n:['FISH','FISH','FISH']},
 biochem:{c:'#f4bd45',n:['Биохимиялық әдіс','Биохимический метод','Biochemical tests']},
 pedigree:{c:'#6d8dff',n:['Генеалогиялық әдіс','Генеалогический метод','Pedigree analysis']},
 gen:{c:'#a7aed0',n:['Жалпы ұғымдар','Общие понятия','General terms']}
};
const ORDER=['express','karyotype','pcr','fish','biochem','pedigree'];
const COL={quiz:'#59d4f0',exam:'#ff7a7a',cases:'#a6e05a',glossary:'#e2c79a'};
const LV=[null,['Жеңіл','Лёгкий','Easy'],['Орта','Средний','Medium'],['Күрделі','Сложный','Hard']];
const BACK='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARR='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const OK='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NO='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

/* ---------- ортақ қабық ---------- */
let main=null,keys=null;
function frame(root,id,title,pill){
  root.innerHTML=L.bar(title,pill)+`<main class="lrn"><div class="lin" id="lin"></div></main>`;
  main=root.querySelector('#lin');keys=null;
}
function show(html,focus){
  main.innerHTML=html;window.scrollTo(0,0);
  const f=main.querySelector(focus||'h1');if(f){f.setAttribute('tabindex','-1');f.focus({preventScroll:true})}
}
const onKeys=(id,fn)=>{keys={id,fn}};
document.addEventListener('keydown',e=>{
  if(!keys||location.hash.slice(1)!==keys.id||e.ctrlKey||e.metaKey||e.altKey)return;
  const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'))return;
  const vm=document.getElementById('vmodal');if(vm&&!vm.hidden)return;
  keys.fn(e);
});
const keyIdx=e=>{const k=e.key.toLowerCase();const i='1234'.indexOf(k);return i>=0?i:'abcd'.indexOf(k)};
const prep=q=>({...q,opts:shuffle(q.a.map((x,i)=>({t:T(x),ok:i===0})))});
const chip=m=>`<span class="mchip" style="--mc:${M[m].c}"><i></i>${T(M[m].n)}</span>`;

/* ====================================================== ТЕСТ ====================================================== */
L.MODS.quiz={mount(root){frame(root,'quiz',U('Тест','Тест','Quiz'),nQ(D.Q.length));quizPick()}};
let QZ=null;
function quizPick(){
  const best=store.get('quiz',{});
  const card=(id,name,n,c)=>`<button type="button" class="topic" data-t="${id}" style="--mc:${c}"><span class="tdot"></span><b>${name}</b><span>${nQ(n)}</span>${best[id]?`<em>${U('Үздік нәтиже','Лучший результат','Best score')}: ${best[id]}</em>`:''}</button>`;
  show(`<h1>${U('Әдістер бойынша тест','Тест по методам','Quiz by method')}</h1>
   <p class="lead">${U('Тақырыпты таңдаңыз. Әр жауаптан кейін дұрыс нұсқа мен қысқа түсіндірме көрсетіледі.','Выберите тему. После каждого ответа покажем верный вариант и короткое объяснение.','Pick a topic. After each answer you will see the right option and a short explanation.')}</p>
   <div class="topics">${ORDER.map(m=>card(m,T(M[m].n),D.Q.filter(q=>q.m===m).length,M[m].c)).join('')}${card('mix',U('Барлық әдістер аралас','Все методы вперемешку','All methods mixed'),12,COL.quiz)}</div>`);
  main.querySelectorAll('.topic').forEach(b=>b.onclick=()=>quizStart(b.dataset.t));
}
function quizStart(t){
  const list=t==='mix'?shuffle(ORDER.flatMap(m=>shuffle(D.Q.filter(q=>q.m===m)).slice(0,2))):shuffle(D.Q.filter(q=>q.m===t));
  QZ={t,list:list.map(prep),i:0,score:0,wrong:[],done:false};quizQ();
}
function quizQ(){
  const q=QZ.list[QZ.i],n=QZ.list.length;QZ.done=false;
  show(`<div class="qtop">${chip(q.m)}<span class="qnum">${U('Сұрақ','Вопрос','Question')} ${QZ.i+1} / ${n}</span></div>
   <div class="meter" role="progressbar" aria-label="${U('Тест барысы','Ход теста','Quiz progress')}" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${QZ.i}"><i style="width:${QZ.i/n*100}%"></i></div>
   <h1 class="qq">${esc(T(q.q))}</h1>
   <ol class="opts">${q.opts.map((o,k)=>`<li><button type="button" class="opt" data-k="${k}"><span class="ol">${'ABCD'[k]}</span><span class="ot">${esc(o.t)}</span><span class="om"></span></button></li>`).join('')}</ol>
   <div class="fb" id="fb" role="status" aria-live="polite"></div>
   <div class="row act"><button type="button" class="btn pri" id="next" hidden>${QZ.i+1<n?U('Келесі сұрақ','Следующий вопрос','Next question'):U('Нәтижені көру','Посмотреть результат','See your result')}</button></div>
   <p class="khint">${U('Пернетақта: 1–4 жауап таңдайды, Enter келесі сұраққа өтеді.','Клавиатура: 1–4 выбирают ответ, Enter — следующий вопрос.','Keyboard: 1–4 pick an answer, Enter goes to the next question.')}</p>`,'.qq');
  main.querySelectorAll('.opt').forEach(b=>b.onclick=()=>quizAnswer(+b.dataset.k));
  main.querySelector('#next').onclick=quizNext;
  onKeys('quiz',e=>{const i=keyIdx(e);if(i>=0&&!QZ.done){e.preventDefault();quizAnswer(i)}else if(e.key==='Enter'&&QZ.done&&e.target.tagName!=='BUTTON'){e.preventDefault();quizNext()}});
}
function quizAnswer(k){
  if(QZ.done)return;QZ.done=true;
  const q=QZ.list[QZ.i],o=q.opts[k],right=q.opts.findIndex(x=>x.ok);
  main.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===right){b.classList.add('good');b.querySelector('.om').innerHTML=OK}else if(j===k){b.classList.add('bad');b.querySelector('.om').innerHTML=NO}});
  if(o.ok)QZ.score++;else QZ.wrong.push({q:T(q.q),you:o.t,ok:q.opts[right].t,e:T(q.e)});
  const fb=main.querySelector('#fb');fb.className='fb '+(o.ok?'ok':'no');
  fb.innerHTML=`<b>${o.ok?U('Дұрыс.','Верно.','Correct.'):U('Қате.','Неверно.','Not quite.')}</b> ${esc(T(q.e))}`;
  const nx=main.querySelector('#next');nx.hidden=false;nx.focus({preventScroll:true});
}
function quizNext(){QZ.i++;if(QZ.i<QZ.list.length)quizQ();else quizResult()}
function quizResult(){
  const n=QZ.list.length,s=QZ.score,p=Math.round(s/n*100),t=QZ.t;
  const best=store.get('quiz',{}),old=best[t]?+best[t].split('/')[0]:-1;
  if(s>old){best[t]=s+'/'+n;store.set('quiz',best)}
  const msg=p>=85?U('Өте жақсы, әдісті жақсы меңгергенсіз.','Отлично, метод освоен хорошо.','Excellent, you know this method well.'):p>=60?U('Жақсы. Төмендегі қателерді қарап шығыңыз.','Хорошо. Просмотрите ошибки ниже.','Good. Look through the mistakes below.'):U('Видеоны қайта көріп, зертханадан тағы бір рет өтіп көріңіз.','Пересмотрите видео и пройдите лабораторию ещё раз.','Rewatch the video and go through the lab once more.');
  show(`<h1>${U('Тест нәтижесі','Результат теста','Your result')}</h1>
   <div class="score" style="--mc:${t==='mix'?COL.quiz:M[t].c}"><b>${s} / ${n}</b><span>${p} %</span></div>
   <p class="lead">${msg}</p>
   ${QZ.wrong.length?`<h2>${U('Қателер','Ошибки','Mistakes')}</h2><ol class="mist">${QZ.wrong.map(w=>`<li><b>${esc(w.q)}</b><p class="you">${U('Сіздің жауабыңыз','Ваш ответ','Your answer')}: ${esc(w.you)}</p><p class="right">${U('Дұрыс жауап','Верный ответ','Right answer')}: ${esc(w.ok)}</p><p>${esc(w.e)}</p></li>`).join('')}</ol>`:`<p class="note">${U('Бірде-бір қате жоқ.','Ни одной ошибки.','Not a single mistake.')}</p>`}
   <div class="row act"><button type="button" class="btn pri" id="again">${U('Қайта өту','Пройти ещё раз','Try again')}</button><button type="button" class="btn" id="other">${U('Басқа тақырып','Другая тема','Another topic')}</button>${t!=='mix'?`<a class="btn" href="#${t}">${U('Зертханаға кіру','Перейти в лабораторию','Open the lab')}</a>`:''}</div>`);
  main.querySelector('#again').onclick=()=>quizStart(t);
  main.querySelector('#other').onclick=quizPick;
  keys=null;
}

/* ====================================================== ЕМТИХАН ====================================================== */
const EXN=15,EXT=12*60;
const grade=p=>p>=90?U('Өте жақсы','Отлично','Excellent'):p>=75?U('Жақсы','Хорошо','Good'):p>=50?U('Қанағаттанарлық','Удовлетворительно','Satisfactory'):U('Қанағаттанарлықсыз','Неудовлетворительно','Unsatisfactory');
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
L.MODS.exam={mount(root){frame(root,'exam',U('Бақылау емтиханы','Контрольный экзамен','Final exam'),U(`${EXN} сұрақ, 12 мин`,`${EXN} вопросов, 12 мин`,`${EXN} questions, 12 min`));examIntro()}};
let EX=null;
function examIntro(){
  const last=store.get('exam',null);
  show(`<h1>${U('Бақылау емтиханы','Контрольный экзамен','Final exam')}</h1>
   <p class="lead">${U('Алты әдістің барлығы бойынша кездейсоқ сұрақтар. Дұрыс жауаптар мен түсіндірмелер тек емтихан соңында көрсетіледі.','Случайные вопросы по всем шести методам. Верные ответы и объяснения появятся только в конце экзамена.','Random questions on all six methods. Right answers and explanations appear only at the end.')}</p>
   <ul class="rules">
    <li><b>${EXN}</b><span>${U('сұрақ, әр әдістен кемінде екеу','вопросов, не меньше двух по каждому методу','questions, at least two per method')}</span></li>
    <li><b>12</b><span>${U('минут. Уақыт біткенде жауаптар өздігінен тапсырылады.','минут. Когда время выйдет, ответы сдадутся сами.','minutes. When time runs out, your answers are submitted automatically.')}</span></li>
    <li><b>↺</b><span>${U('Тапсырғанға дейін кез келген сұраққа оралып, жауапты өзгертуге болады.','До сдачи можно вернуться к любому вопросу и изменить ответ.','Until you submit, you can go back to any question and change your answer.')}</span></li>
   </ul>
   <table class="gtab"><caption>${U('Бағалау','Оценка','Grading')}</caption><tbody>
    <tr><td>90–100 %</td><td>${grade(95)}</td></tr><tr><td>75–89 %</td><td>${grade(80)}</td></tr><tr><td>50–74 %</td><td>${grade(60)}</td></tr><tr><td>0–49 %</td><td>${grade(10)}</td></tr></tbody></table>
   ${last?`<p class="note">${U('Соңғы нәтиже','Последний результат','Last result')}: ${last.s} / ${last.n} (${last.p} %), ${grade(last.p).toLowerCase()}</p>`:''}
   <div class="row act"><button type="button" class="btn pri big" id="go">${U('Емтиханды бастау','Начать экзамен','Start the exam')}</button></div>`);
  main.querySelector('#go').onclick=examStart;
}
function examStart(){
  const base=ORDER.flatMap(m=>shuffle(D.Q.filter(q=>q.m===m)).slice(0,2));
  const extra=shuffle(D.Q.filter(q=>!base.includes(q))).slice(0,EXN-base.length);
  EX={list:shuffle(base.concat(extra)).map(prep),ans:Array(EXN).fill(null),i:0,end:Date.now()+EXT*1000,start:Date.now(),g:L.gen,over:false};
  clearInterval(EX.tm);EX.tm=setInterval(examTick,500);
  examQ();
}
function examTick(){
  if(!EX||EX.over)return;
  if(EX.g!==L.gen){clearInterval(EX.tm);EX.over=true;return}
  const left=Math.max(0,Math.round((EX.end-Date.now())/1000)),el=document.getElementById('timer');
  if(el){el.textContent=mmss(left);el.classList.toggle('warn',left<=60)}
  if(left<=0)examFinish(true);
}
function examQ(){
  const q=EX.list[EX.i],a=EX.ans[EX.i],done=EX.ans.filter(x=>x!=null).length;
  show(`<div class="exbar"><div class="timer" id="timer" role="timer" aria-label="${U('Қалған уақыт','Осталось времени','Time left')}">${mmss(Math.max(0,Math.round((EX.end-Date.now())/1000)))}</div><span class="exans" id="exans">${U('Жауап берілді','Отвечено','Answered')}: ${done} / ${EXN}</span><button type="button" class="btn" id="sub">${U('Тапсыру','Сдать','Submit')}</button></div>
   <div id="confirm"></div>
   <nav class="qnav" aria-label="${U('Сұрақтар','Вопросы','Questions')}">${EX.list.map((x,j)=>`<button type="button" data-j="${j}" class="${EX.ans[j]!=null?'on':''}" ${j===EX.i?'aria-current="step"':''} aria-label="${U('Сұрақ','Вопрос','Question')} ${j+1}${EX.ans[j]!=null?', '+U('жауап берілді','отвечен','answered'):''}">${j+1}</button>`).join('')}</nav>
   <div class="qtop">${chip(q.m)}<span class="qnum">${U('Сұрақ','Вопрос','Question')} ${EX.i+1} / ${EXN}</span></div>
   <h1 class="qq">${esc(T(q.q))}</h1>
   <ol class="opts">${q.opts.map((o,k)=>`<li><button type="button" class="opt" data-k="${k}" aria-pressed="${a===k}"><span class="ol">${'ABCD'[k]}</span><span class="ot">${esc(o.t)}</span></button></li>`).join('')}</ol>
   <div class="row act"><button type="button" class="btn" id="prev" ${EX.i===0?'disabled':''}>${BACK}${U('Алдыңғы','Назад','Previous')}</button><button type="button" class="btn pri" id="nx">${EX.i+1<EXN?U('Келесі','Далее','Next'):U('Тапсыруға өту','Перейти к сдаче','Go to submit')}${ARR}</button></div>
   <p class="khint">${U('Пернетақта: 1–4 жауап, ← → сұрақтар арасында ауысу.','Клавиатура: 1–4 — ответ, ← → — переход между вопросами.','Keyboard: 1–4 answer, ← → move between questions.')}</p>`,'.qq');
  main.querySelectorAll('.opt').forEach(b=>b.onclick=()=>examPick(+b.dataset.k));
  main.querySelectorAll('.qnav button').forEach(b=>b.onclick=()=>{EX.i=+b.dataset.j;examQ()});
  main.querySelector('#prev').onclick=()=>{if(EX.i>0){EX.i--;examQ()}};
  main.querySelector('#nx').onclick=()=>{if(EX.i+1<EXN){EX.i++;examQ()}else examConfirm()};
  main.querySelector('#sub').onclick=examConfirm;
  onKeys('exam',e=>{if(EX.over)return;const i=keyIdx(e);
    if(i>=0){e.preventDefault();examPick(i)}
    else if(e.key==='ArrowRight'&&EX.i+1<EXN){e.preventDefault();EX.i++;examQ()}
    else if(e.key==='ArrowLeft'&&EX.i>0){e.preventDefault();EX.i--;examQ()}});
}
function examPick(k){
  if(EX.over)return;EX.ans[EX.i]=k;
  main.querySelectorAll('.opt').forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
  const nb=main.querySelector(`.qnav button[data-j="${EX.i}"]`);if(nb)nb.classList.add('on');
  main.querySelector('#exans').textContent=`${U('Жауап берілді','Отвечено','Answered')}: ${EX.ans.filter(x=>x!=null).length} / ${EXN}`;
}
function examConfirm(){
  const left=EX.ans.filter(x=>x==null).length,box=main.querySelector('#confirm');
  if(!left){examFinish(false);return}
  box.innerHTML=`<div class="confirm" role="alertdialog" aria-labelledby="cft"><p id="cft"><b>${U(`${left} сұраққа жауап берілмеген.`,`Без ответа ${left} ${ru(left,'вопрос','вопроса','вопросов')}.`,`${left} ${left===1?'question is':'questions are'} unanswered.`)}</b> ${U('Жауапсыз сұрақ қате деп саналады.','Вопрос без ответа засчитывается как ошибка.','An unanswered question counts as wrong.')}</p><div class="row"><button type="button" class="btn pri" id="cyes">${U('Иә, тапсыру','Да, сдать','Yes, submit')}</button><button type="button" class="btn" id="cno">${U('Жалғастыру','Продолжить','Keep going')}</button></div></div>`;
  box.querySelector('#cyes').onclick=()=>examFinish(false);
  box.querySelector('#cno').onclick=()=>{box.innerHTML='';const f=EX.ans.findIndex(x=>x==null);if(f>=0){EX.i=f;examQ()}};
  box.querySelector('#cno').focus();
}
function examFinish(timeout){
  if(EX.over)return;EX.over=true;clearInterval(EX.tm);keys=null;
  const res=EX.list.map((q,j)=>{const a=EX.ans[j];return{q,a,ok:a!=null&&q.opts[a].ok}});
  const s=res.filter(r=>r.ok).length,p=Math.round(s/EXN*100),used=Math.min(EXT,Math.round((Date.now()-EX.start)/1000));
  store.set('exam',{s,n:EXN,p});
  const by=ORDER.map(m=>{const r=res.filter(x=>x.q.m===m);return{m,n:r.length,s:r.filter(x=>x.ok).length}});
  show(`<h1>${U('Емтихан нәтижесі','Результат экзамена','Exam result')}</h1>
   ${timeout?`<p class="note warnline">${U('Уақыт бітті, жауаптар өздігінен тапсырылды.','Время вышло, ответы сданы автоматически.','Time ran out, so your answers were submitted automatically.')}</p>`:''}
   <div class="score" style="--mc:${p>=50?'#4fd8a0':'#ff8088'}"><b>${s} / ${EXN}</b><span>${p} %</span><span class="gr">${grade(p)}</span></div>
   <p class="note">${U('Жұмсалған уақыт','Затрачено времени','Time used')}: ${mmss(used)}</p>
   <h2>${U('Әдістер бойынша','По методам','By method')}</h2>
   <ul class="bym">${by.map(b=>`<li style="--mc:${M[b.m].c}"><span>${T(M[b.m].n)}</span><div class="meter"><i style="width:${b.n?b.s/b.n*100:0}%"></i></div><b>${b.s} / ${b.n}</b></li>`).join('')}</ul>
   <h2>${U('Жауаптарды талдау','Разбор ответов','Answer review')}</h2>
   <ol class="review">${res.map((r,j)=>{const right=r.q.opts.find(o=>o.ok).t;return `<li class="${r.ok?'ok':'no'}"><details ${r.ok?'':'open'}><summary><span class="rm">${r.ok?OK:NO}</span><span>${j+1}. ${esc(T(r.q.q))}</span></summary>
     ${r.a==null?`<p class="you">${U('Жауап берілмеген','Нет ответа','Not answered')}</p>`:r.ok?'':`<p class="you">${U('Сіздің жауабыңыз','Ваш ответ','Your answer')}: ${esc(r.q.opts[r.a].t)}</p>`}<p class="right">${U('Дұрыс жауап','Верный ответ','Right answer')}: ${esc(right)}</p><p>${esc(T(r.q.e))}</p></details></li>`}).join('')}</ol>
   <div class="row act"><button type="button" class="btn pri" id="again">${U('Қайта тапсыру','Сдать ещё раз','Retake the exam')}</button><a class="btn" href="#quiz">${U('Тақырыптар бойынша тест','Тест по темам','Quiz by topic')}</a></div>`);
  main.querySelector('#again').onclick=examStart;
}

/* ====================================================== КЛИНИКАЛЫҚ ЕСЕПТЕР ====================================================== */
L.MODS.cases={mount(root){frame(root,'cases',U('Клиникалық есептер','Клинические задачи','Clinical cases'),U(`${D.CASES.length} есеп`,`${D.CASES.length} задач`,`${D.CASES.length} cases`));caseList(0)}};
let CS=null,CF=0;
const lvl=n=>`<span class="lvl l${n}"><i></i><i></i><i></i>${T(LV[n])}</span>`;
function caseList(f){
  CF=f;const sc=store.get('cases',{}),solved=D.CASES.filter(c=>sc[c.id]!=null).length,pts=D.CASES.reduce((a,c)=>a+(sc[c.id]||0),0);
  const list=D.CASES.filter(c=>!f||c.lv===f);
  show(`<h1>${U('Клиникалық есептер','Клинические задачи','Clinical cases')}</h1>
   <p class="lead">${U('Пациентпен танысып, тексеру әдісін таңдаңыз, нәтижені түсіндіріп, қорытынды жасаңыз. Әр қадамда бірінші әрекеттен дұрыс жауап берсеңіз, бір ұпай аласыз.','Познакомьтесь с пациентом, выберите метод обследования, истолкуйте результат и сделайте заключение. За верный ответ с первой попытки на каждом шаге — одно очко.','Read the patient’s story, choose a test, interpret the result and reach a conclusion. Each step answered right on the first try earns one point.')}</p>
   <p class="note">${U('Шешілді','Решено','Solved')}: ${solved} / ${D.CASES.length}. ${U('Ұпай','Очки','Points')}: ${pts} / ${D.CASES.length*2}.</p>
   <div class="chips" role="group" aria-label="${U('Қиындық деңгейі','Уровень сложности','Difficulty')}">${[0,1,2,3].map(n=>`<button type="button" class="chipb" data-f="${n}" aria-pressed="${n===f}">${n?T(LV[n]):U('Барлығы','Все','All')}</button>`).join('')}</div>
   <div class="cases">${list.map(c=>`<button type="button" class="case" data-id="${c.id}">${lvl(c.lv)}<b>${esc(T(c.who))}</b><p>${esc(T(c.txt).split(/(?<=\.)\s/)[0])}</p>${sc[c.id]!=null?`<em>${OK}${U('Шешілді','Решено','Solved')}, ${sc[c.id]} / 2</em>`:''}</button>`).join('')}</div>`);
  main.querySelectorAll('.chipb').forEach(b=>b.onclick=()=>{caseList(+b.dataset.f);const nb=main.querySelector(`.chipb[data-f="${b.dataset.f}"]`);if(nb)nb.focus()});
  main.querySelectorAll('.case').forEach(b=>b.onclick=()=>caseOpen(D.CASES.find(c=>c.id===b.dataset.id)));
}
function caseOpen(c){
  CS={c,step:1,f1:true,f2:true,opts:shuffle(c.d.map((x,i)=>({t:T(x),ok:i===0})))};
  show(`<button type="button" class="lback" id="toList">${BACK}${U('Барлық есептер','Все задачи','All cases')}</button>
   <div class="cgrid"><aside class="pcard">${lvl(c.lv)}<h1>${esc(T(c.who))}</h1><p>${esc(T(c.txt))}</p></aside>
   <section class="cmain"><ol class="stepper" id="stepper"><li>${U('Әдіс','Метод','Test')}</li><li>${U('Нәтиже','Результат','Result')}</li><li>${U('Қорытынды','Заключение','Conclusion')}</li></ol><div id="cbody"></div></section></div>`);
  main.querySelector('#toList').onclick=()=>caseList(CF);
  caseStep1();
}
function stepper(n){main.querySelectorAll('#stepper li').forEach((li,i)=>{li.className=i+1<n?'done':i+1===n?'cur':'';if(i+1===n)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')})}
function caseStep1(){
  const c=CS.c,b=main.querySelector('#cbody');stepper(1);
  b.innerHTML=`<h2>${U('Қай тексеру әдісін тағайындайсыз?','Какой метод обследования вы назначите?','Which test would you order?')}</h2>
   <div class="mgrid">${ORDER.map(m=>`<button type="button" class="mbtn" data-m="${m}" style="--mc:${M[m].c}"><i></i>${T(M[m].n)}<span class="om"></span></button>`).join('')}</div>
   <div class="fb" id="fb" role="status" aria-live="polite"></div>
   <div class="row act"><button type="button" class="btn pri" id="toRes" hidden>${U('Нәтижені алу','Получить результат','Get the result')}${ARR}</button></div>`;
  b.querySelectorAll('.mbtn').forEach(x=>x.onclick=()=>{
    const m=x.dataset.m,fb=b.querySelector('#fb'),good=m===c.best||(c.ok&&c.ok[m]);
    if(good){
      b.querySelectorAll('.mbtn').forEach(y=>y.disabled=true);x.classList.add('good');x.querySelector('.om').innerHTML=OK;
      fb.className='fb ok';fb.innerHTML=m===c.best?`<b>${U('Дұрыс таңдау.','Верный выбор.','Good choice.')}</b> ${esc(T(c.why))}`:`<b>${U('Жарайды.','Подходит.','That works.')}</b> ${esc(T(c.ok[m]))}`;
      const t=b.querySelector('#toRes');t.hidden=false;t.focus({preventScroll:true});t.onclick=caseStep2;
    }else{
      CS.f1=false;x.disabled=true;x.classList.add('bad');x.querySelector('.om').innerHTML=NO;
      fb.className='fb no';fb.innerHTML=`<b>${U('Бұл жолы емес.','Не в этот раз.','Not this one.')}</b> ${esc(T(D.SCOPE[m]))} ${U('Басқа әдісті таңдаңыз.','Выберите другой метод.','Choose another test.')}`;
    }
  });
}
function caseStep2(){
  const c=CS.c,r=c.res,b=main.querySelector('#cbody');stepper(2);
  b.innerHTML=`<h2>${T(r.cap)}</h2><div class="vis">${visual(r)}</div>
   ${r.lines?`<dl class="rep">${r.lines.map(l=>`<div><dt>${esc(T(l[0]))}</dt><dd>${esc(T(l[1]))}</dd></div>`).join('')}</dl>`:''}
   <h2>${esc(T(c.q2))}</h2>
   <ol class="opts">${CS.opts.map((o,k)=>`<li><button type="button" class="opt" data-k="${k}"><span class="ol">${'ABCD'[k]}</span><span class="ot">${esc(o.t)}</span><span class="om"></span></button></li>`).join('')}</ol>
   <div class="fb" id="fb" role="status" aria-live="polite"></div>
   <div class="row act"><button type="button" class="btn pri" id="toEnd" hidden>${U('Қорытындыны көру','Посмотреть заключение','See the conclusion')}${ARR}</button></div>`;
  const h=b.querySelector('h2');h.setAttribute('tabindex','-1');h.focus();
  b.querySelectorAll('.opt').forEach(x=>x.onclick=()=>{
    const o=CS.opts[+x.dataset.k],fb=b.querySelector('#fb');
    if(o.ok){
      b.querySelectorAll('.opt').forEach(y=>y.disabled=true);x.classList.add('good');x.querySelector('.om').innerHTML=OK;
      fb.className='fb ok';fb.innerHTML=`<b>${U('Дұрыс.','Верно.','Correct.')}</b>`;
      const t=b.querySelector('#toEnd');t.hidden=false;t.focus({preventScroll:true});t.onclick=caseStep3;
    }else{
      CS.f2=false;x.disabled=true;x.classList.add('bad');x.querySelector('.om').innerHTML=NO;
      fb.className='fb no';fb.innerHTML=`<b>${U('Бұл қорытынды нәтижеге сәйкес келмейді.','Это заключение не соответствует результату.','That conclusion does not fit the result.')}</b> ${U('Нәтижені қайта қарап, басқа нұсқаны таңдаңыз.','Посмотрите на результат ещё раз и выберите другой вариант.','Look at the result again and pick another option.')}`;
    }
  });
}
function caseStep3(){
  const c=CS.c,b=main.querySelector('#cbody'),pts=(CS.f1?1:0)+(CS.f2?1:0);stepper(3);
  const sc=store.get('cases',{});if(sc[c.id]==null||pts>sc[c.id]){sc[c.id]=pts;store.set('cases',sc)}
  const i=D.CASES.indexOf(c),nxt=D.CASES[(i+1)%D.CASES.length];
  b.innerHTML=`<h2>${U('Қорытынды','Заключение','Conclusion')}</h2><p class="concl">${esc(T(c.e))}</p>
   <div class="score sm" style="--mc:${pts===2?'#4fd8a0':pts?'#ffd166':'#ff8088'}"><b>${pts} / 2</b><span>${U('ұпай','очка','points')}</span></div>
   <ul class="ptl"><li class="${CS.f1?'ok':'no'}">${CS.f1?OK:NO}${U('Әдіс бірінші әрекеттен таңдалды','Метод выбран с первой попытки','Test chosen on the first try')}</li><li class="${CS.f2?'ok':'no'}">${CS.f2?OK:NO}${U('Қорытынды бірінші әрекеттен қойылды','Заключение сделано с первой попытки','Conclusion reached on the first try')}</li></ul>
   <div class="row act"><button type="button" class="btn pri" id="nxt">${U('Келесі есеп','Следующая задача','Next case')}${ARR}</button><button type="button" class="btn" id="all">${U('Барлық есептер','Все задачи','All cases')}</button><a class="btn" href="#${c.best}">${U('Зертханада жасап көру','Попробовать в лаборатории','Try it in the lab')}</a></div>`;
  const h=b.querySelector('h2');h.setAttribute('tabindex','-1');h.focus();
  b.querySelector('#nxt').onclick=()=>caseOpen(nxt);
  b.querySelector('#all').onclick=()=>caseList(CF);
}

/* ---------- нәтиже суреттері ---------- */
function visual(r){
  if(r.v==='big')return `<div class="vbig"><b>${esc(r.val)}</b></div>`;
  if(r.v==='tube')return `<div class="vtube">${L.tube({cap:'url(#gWhite)',liq:r.col,lvl:150,pel:!!r.pel,pelc:r.pel})}</div>`;
  if(r.v==='fish')return fishSvg(r.test,r.ctrl);
  if(r.v==='gel')return gelSvg();
  if(r.v==='ped')return pedSvg(r.ped);
  return '';
}
function fishSvg(t,c){
  const N=[[72,78],[182,70],[292,82]],R=[[-16,-6],[14,14],[-2,20]],G=[[12,-16],[-20,12],[22,-2]];
  const dot=(x,y,col)=>`<circle cx="${x}" cy="${y}" r="5" fill="${col}" style="filter:drop-shadow(0 0 4px ${col})"/>`;
  return `<svg class="vsvg" viewBox="0 0 364 156" role="img" aria-label="${U(`Үш ядро: әрқайсысында ${t} қызыл және ${c} жасыл сигнал`,`Три ядра: в каждом ${t} красный и ${c} зелёных сигнала`,`Three nuclei, each with ${t} red and ${c} green signals`)}"><rect width="364" height="156" rx="14" fill="#03040c"/>
   ${N.map(([x,y],k)=>`<ellipse cx="${x}" cy="${y}" rx="${50-k*3}" ry="${40+k*2}" fill="#2f47c9" opacity=".85"/><ellipse cx="${x}" cy="${y}" rx="${50-k*3}" ry="${40+k*2}" fill="url(#gGlass)" opacity=".25"/>${R.slice(0,t).map(([a,b])=>dot(x+a,y+b,'#ff4b4b')).join('')}${G.slice(0,c).map(([a,b])=>dot(x+a,y+b,'#45ff7a')).join('')}`).join('')}</svg>`;
}
function gelSvg(){
  const X=[52,132,212,292],band=(x,y,w,op)=>`<rect x="${x-22}" y="${y}" width="44" height="${w}" rx="2" fill="#ffb27a" opacity="${op}" style="filter:drop-shadow(0 0 5px #ff8a5c)"/>`;
  const lanes=[[[40,3,.55],[56,3,.55],[72,3,.55],[90,3,.6],[110,3,.6],[134,3,.6],[158,3,.55]],[[86,6,1],[124,6,1]],[[86,6,1]],[[86,6,1],[124,6,1]]];
  const lab=[U('Маркер','Маркер','Ladder'),U('Пациент','Пациент','Patient'),U('Әйел','Женщина','Female'),U('Ер','Мужчина','Male')];
  return `<svg class="vsvg" viewBox="0 0 404 196" role="img" aria-label="${U('Гель: пациентте бақылау және SRY жолақтары бар','Гель: у пациента есть полосы контроля и SRY','Gel: the patient lane shows both the control and SRY bands')}"><rect width="404" height="196" rx="14" fill="#140b1c"/>
   ${X.map((x,k)=>`<rect x="${x-22}" y="18" width="44" height="8" rx="2" fill="#05030a"/>${lanes[k].map(b=>band(x,b[0],b[1],b[2])).join('')}<text x="${x}" y="184" text-anchor="middle" font-size="12" font-weight="600" fill="#cfd5f0" font-family="Onest,sans-serif">${lab[k]}</text>`).join('')}
   <g font-size="12" font-weight="600" fill="#ffd1b0" font-family="Onest,sans-serif"><text x="326" y="93">${U('Бақылау','Контроль','Control')}</text><text x="326" y="131">SRY</text></g></svg>`;
}
function pedSvg(kind){
  const S='#e8ecf6',ln=p=>`<polyline points="${p}" fill="none" stroke="#a7aed0" stroke-width="2"/>`;
  const sq=(x,y,a)=>`<rect x="${x-12}" y="${y-12}" width="24" height="24" fill="${a?S:'#0f1330'}" stroke="${S}" stroke-width="2.5"/>`;
  const ci=(x,y,a,c)=>`<circle cx="${x}" cy="${y}" r="12" fill="${a?S:'#0f1330'}" stroke="${S}" stroke-width="2.5"/>${c?`<circle cx="${x}" cy="${y}" r="4.5" fill="${S}"/>`:''}`;
  const pr=(x,y)=>`<path d="M${x-32} ${y+26}L${x-16} ${y+12}" stroke="#59d4f0" stroke-width="2.5"/><path d="M${x-14} ${y+10}l-9 1 5 6z" fill="#59d4f0"/>`;
  const rom=(r,y)=>`<text x="14" y="${y+5}" font-size="13" font-weight="600" fill="#7c84aa" font-family="Onest,sans-serif">${r}</text>`;
  let body,h;
  if(kind==='ad'){h=236;body=rom('I',30)+rom('II',90)+rom('III',150)+rom('IV',210)+
    ln('182,30 238,30')+ln('210,30 210,62')+ln('130,62 290,62')+ln('130,62 130,78')+ln('290,62 290,78')+
    ln('72,90 118,90')+ln('95,90 95,138')+ln('107,150 163,150')+ln('135,150 135,182')+ln('70,182 200,182')+ln('70,182 70,198')+ln('135,182 135,198')+ln('200,182 200,198')+
    sq(170,30,1)+ci(250,30,0)+ci(60,90,0)+sq(130,90,1)+ci(290,90,1)+sq(95,150,1)+ci(175,150,0)+sq(70,210,1)+ci(135,210,1)+sq(200,210,0)+pr(95,150);}
  else{h=176;body=rom('I',30)+rom('II',90)+rom('III',150)+
    ln('172,30 228,30')+ln('200,30 200,62')+ln('130,62 270,62')+ln('130,62 130,78')+ln('270,62 270,78')+
    ln('62,90 118,90')+ln('90,90 90,122')+ln('60,122 120,122')+ln('60,122 60,138')+ln('120,122 120,138')+
    sq(160,30,0)+ci(240,30,0,1)+sq(50,90,0)+ci(130,90,0,1)+sq(270,90,1)+sq(60,150,1)+ci(120,150,0)+pr(60,150);}
  const leg=`<ul class="pleg"><li><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" fill="${S}"/></svg>${U('ауру','болен','affected')}</li><li><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" fill="none" stroke="${S}" stroke-width="2"/></svg>${U('сау','здоров','unaffected')}</li>${kind==='xr'?`<li><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="${S}" stroke-width="2"/><circle cx="10" cy="10" r="3" fill="${S}"/></svg>${U('тасымалдаушы','носительница','carrier')}</li>`:''}<li><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17L14 6" stroke="#59d4f0" stroke-width="2.5"/><path d="M16 4l-7 1 4 4z" fill="#59d4f0"/></svg>${U('пробанд','пробанд','proband')}</li><li>${U('Шаршы — ер адам, шеңбер — әйел','Квадрат — мужчина, круг — женщина','Square: male, circle: female')}</li></ul>`;
  return `<svg class="vsvg ped" viewBox="0 0 330 ${h}" role="img" aria-label="${U('Шежіре','Родословная','Pedigree')}">${body}</svg>${leg}`;
}

/* ====================================================== СӨЗДІК ====================================================== */
L.MODS.glossary={mount(root){frame(root,'glossary',U('Терминдер сөздігі','Словарь терминов','Glossary'),U(`${D.G.length} термин`,`${D.G.length} ${ru(D.G.length,'термин','термина','терминов')}`,`${D.G.length} terms`));gloss()}};
function gloss(){
  const locale=['kk','ru','en'][ix],other=[0,1,2].filter(i=>i!==ix),code=['Қаз','Рус','Eng'];
  const items=D.G.map(([m,t,d])=>({m,t,d,name:T(t)})).sort((a,b)=>a.name.localeCompare(b.name,locale));
  const filt=['all','gen',...ORDER];let f='all';
  show(`<h1>${U('Терминдер сөздігі','Словарь терминов','Glossary')}</h1>
   <p class="lead">${U('Әр термин үш тілде берілген. Іздеу қазақша, орысша және ағылшынша атаулар бойынша жүреді.','Каждый термин дан на трёх языках. Поиск работает по казахским, русским и английским названиям.','Every term is given in three languages. Search works on Kazakh, Russian and English names.')}</p>
   <div class="gtools"><label class="gsearch"><span>${U('Іздеу','Поиск','Search')}</span><input type="search" id="gq" autocomplete="off" spellcheck="false" placeholder="${U('мысалы, праймер','например, праймер','for example, primer')}"></label>
   <div class="chips" role="group" aria-label="${U('Әдіс бойынша сүзу','Фильтр по методу','Filter by method')}">${filt.map(k=>`<button type="button" class="chipb" data-f="${k}" aria-pressed="${k==='all'}" ${k!=='all'?`style="--mc:${M[k].c}"`:''}>${k==='all'?U('Барлығы','Все','All'):T(M[k].n)}</button>`).join('')}</div></div>
   <p class="gcount" id="gcount" aria-live="polite"></p><div class="glist" id="glist"></div>`);
  const q=main.querySelector('#gq'),list=main.querySelector('#glist'),cnt=main.querySelector('#gcount');
  const draw=()=>{
    const s=q.value.trim().toLowerCase();
    const r=items.filter(it=>(f==='all'||it.m===f)&&(!s||it.t.some(x=>x.toLowerCase().includes(s))||T(it.d).toLowerCase().includes(s)));
    cnt.textContent=U(`${r.length} термин`,`${r.length} ${ru(r.length,'термин','термина','терминов')}`,`${r.length} ${r.length===1?'term':'terms'}`);
    list.innerHTML=r.length?r.map(it=>{const alt=other.filter(i=>it.t[i]!==it.name).map(i=>`<span><abbr>${code[i]}</abbr>${esc(it.t[i])}</span>`).join('');
      return `<article class="gi" style="--mc:${M[it.m].c}"><h3>${esc(it.name)}</h3><span class="mchip"><i></i>${T(M[it.m].n)}</span><p>${esc(T(it.d))}</p>${alt?`<p class="galt">${alt}</p>`:''}</article>`}).join('')
      :`<p class="empty">${U('Ештеңе табылмады. Басқа сөзбен іздеп көріңіз немесе сүзгіні «Барлығы» деп ауыстырыңыз.','Ничего не найдено. Попробуйте другое слово или выберите фильтр «Все».','Nothing found. Try another word or switch the filter to “All”.')}</p>`;
  };
  q.oninput=draw;
  main.querySelectorAll('.chipb').forEach(b=>b.onclick=()=>{f=b.dataset.f;main.querySelectorAll('.chipb').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  draw();
}

/* ====================================================== БАСТЫ БЕТ ====================================================== */
const ICON={
 quiz:`<svg viewBox="0 0 160 130" aria-hidden="true"><rect x="34" y="10" width="92" height="110" rx="12" fill="#151a40" stroke="currentColor" stroke-width="3"/>${[0,1,2].map(i=>`<rect x="48" y="${30+i*28}" width="16" height="16" rx="4" fill="${i<2?'currentColor':'none'}" stroke="currentColor" stroke-width="2.5"/>${i<2?`<path d="M51 ${38+i*28}l4 4 7-8" fill="none" stroke="#151a40" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`:''}<rect x="72" y="${34+i*28}" width="${i===1?30:40}" height="7" rx="3.5" fill="#a7aed0" opacity=".55"/>`).join('')}</svg>`,
 exam:`<svg viewBox="0 0 160 130" aria-hidden="true"><rect x="72" y="8" width="16" height="12" rx="3" fill="currentColor"/><rect x="77" y="18" width="6" height="10" fill="currentColor"/><circle cx="80" cy="74" r="46" fill="#151a40" stroke="#2a3166" stroke-width="8"/><circle cx="80" cy="74" r="46" fill="none" stroke="currentColor" stroke-width="8" stroke-dasharray="210 290" transform="rotate(-90 80 74)" stroke-linecap="round"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${(80+Math.cos(a)*34).toFixed(1)}" y1="${(74+Math.sin(a)*34).toFixed(1)}" x2="${(80+Math.cos(a)*30).toFixed(1)}" y2="${(74+Math.sin(a)*30).toFixed(1)}" stroke="#a7aed0" stroke-width="2"/>`}).join('')}<path d="M80 74V48M80 74l16 10" stroke="#eef0fb" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="74" r="5" fill="currentColor"/></svg>`,
 cases:`<svg viewBox="0 0 160 130" aria-hidden="true"><rect x="38" y="16" width="84" height="106" rx="10" fill="#151a40" stroke="currentColor" stroke-width="3"/><rect x="60" y="8" width="40" height="18" rx="6" fill="currentColor"/><path d="M73 44h14v12h12v14H87v12H73V70H61V56h12z" fill="currentColor"/><rect x="54" y="94" width="52" height="6" rx="3" fill="#a7aed0" opacity=".55"/><rect x="54" y="106" width="34" height="6" rx="3" fill="#a7aed0" opacity=".55"/></svg>`,
 glossary:`<svg viewBox="0 0 160 130" aria-hidden="true"><path d="M80 30c-14-10-34-12-54-10v86c20-2 40 0 54 10z" fill="#151a40" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M80 30c14-10 34-12 54-10v86c-20-2-40 0-54 10z" fill="#151a40" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><text x="52" y="74" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor" font-family="Unbounded,sans-serif">Ә</text><text x="108" y="74" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor" font-family="Unbounded,sans-serif">A</text><rect x="38" y="88" width="30" height="5" rx="2.5" fill="#a7aed0" opacity=".55"/><rect x="94" y="88" width="30" height="5" rx="2.5" fill="#a7aed0" opacity=".55"/></svg>`
};
const H=L.MODS.home.mount;
L.MODS.home.mount=root=>{
  H(root);
  const mods=root.querySelector('#mods');if(!mods)return;
  const C=[
   ['quiz',U('Тест','Тест','Quiz'),U(`Әр әдіс бойынша 6 сұрақ. Әр жауаптан кейін дұрыс нұсқа мен түсіндірме көрсетіледі.`,`По 6 вопросов на каждый метод. После каждого ответа — верный вариант и объяснение.`,`Six questions per method, with the right answer and an explanation after each one.`),U('Тестті бастау','Начать тест','Start the quiz')],
   ['exam',U('Бақылау емтиханы','Контрольный экзамен','Final exam'),U(`Алты әдістен ${EXN} сұрақ, 12 минут, кеңессіз. Соңында баға мен әр әдіс бойынша талдау.`,`${EXN} вопросов по шести методам, 12 минут, без подсказок. В конце — оценка и разбор по методам.`,`${EXN} questions across all six methods, 12 minutes, no hints. You get a grade and a per-method breakdown.`),U('Емтиханға кіру','Перейти к экзамену','Go to the exam')],
   ['cases',U('Клиникалық есептер','Клинические задачи','Clinical cases'),U(`${D.CASES.length} пациент, үш қиындық деңгейі. Тексеру әдісін таңдап, нәтижені түсіндіріп, қорытынды жасаңыз.`,`${D.CASES.length} пациентов, три уровня сложности. Выберите метод, истолкуйте результат и сделайте заключение.`,`${D.CASES.length} patients at three levels. Choose a test, read the result and reach a conclusion.`),U('Есептерді ашу','Открыть задачи','Open the cases')],
   ['glossary',U('Терминдер сөздігі','Словарь терминов','Glossary'),U(`${D.G.length} термин қазақ, орыс және ағылшын тілдерінде, әдіс бойынша сүзгісі бар.`,`${D.G.length} терминов на казахском, русском и английском, с фильтром по методу.`,`${D.G.length} terms in Kazakh, Russian and English, filterable by method.`),U('Сөздікті ашу','Открыть словарь','Open the glossary')]
  ];
  const s=document.createElement('section');s.className='sec';s.id='learn';
  s.innerHTML=`<div class="sec-h"><h2>${U('Білімді тексеру','Проверка знаний','Check what you know')}</h2><p>${U('Зертханадан кейін өзіңізді тексеріңіз немесе ұмытқан терминді сөздіктен табыңыз.','После лаборатории проверьте себя или найдите забытый термин в словаре.','After the lab, test yourself or look up a term you have forgotten.')}</p></div>
   <div class="mods lmods">${C.map(([id,t,p,g])=>`<a class="mod" href="#${id}" style="--mc:${COL[id]}"><div class="pic lpic">${ICON[id]}</div><h3>${t}</h3><p>${p}</p><span class="go">${g} ${ARR}</span></a>`).join('')}</div>`;
  mods.after(s);
};
})();
