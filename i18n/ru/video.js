/* Түсіндірме видеолар: әр модульдің жолағындағы батырма, басты беттегі белгі және ойнатқыш терезесі */
(()=>{
const LANG=window.LANG||'kk',L=window.LAB,$=q=>document.querySelector(q);
const V={
  express:{n:1,f:'1-ekspress-adis',t:'Экспресс-метод: половой хроматин',d:'1:18'},
  karyotype:{n:2,f:'2-karyotip',t:'Кариотипирование',d:'1:40'},
  pcr:{n:3,f:'3-ptr',t:'Полимеразная цепная реакция',d:'1:33'},
  fish:{n:4,f:'4-fish',t:'Флуоресцентная гибридизация in situ',d:'1:28'},
  biochem:{n:5,f:'5-biohimiyalyq-adis',t:'Биохимический метод',d:'1:10'},
  pedigree:{n:6,f:'6-genealogiyalyq-adis',t:'Генеалогический метод',d:'1:22'}
};
const COL={express:'#c07ae8',karyotype:'#ef6aa6',pcr:'#ff8a5c',fish:'#46dc8e',biochem:'#f4bd45',pedigree:'#6d8dff'};
const NOTE={ru:'Видео на казахском языке.',en:'The video is in Kazakh.'},KK='\u049a\u0430\u0437\u0430\u049b\u0448\u0430';
const PLAY='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg>';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=t=>{t=Math.floor(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
let last=null,keyH=null;

function close(){
  const m=$('#vmodal');if(!m||m.hidden)return;
  const v=m.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}
  m.hidden=true;m.innerHTML='';document.body.style.overflow='';
  document.removeEventListener('keydown',keyH,true);
  if(last&&document.contains(last))last.focus();
}

function open(id,fromHome){
  const v=V[id];if(!v)return;
  last=document.activeElement;
  let m=$('#vmodal');
  if(!m){m=document.createElement('div');m.id='vmodal';m.className='vmodal';document.body.appendChild(m)}
  m.innerHTML=`<div class="vbox" role="dialog" aria-modal="true" aria-labelledby="vtitle">
    <div class="vhead"><div><span class="vnum">Обучающее видео, ${v.d}</span><h2 id="vtitle">${v.t}</h2></div><button class="btn vx" aria-label="Закрыть видео">✕</button></div>
    <div class="vgrid">
      <div class="vplayer"><video controls playsinline preload="metadata" src="videos/${v.f}.mp4"><track kind="subtitles" srclang="kk" label="${KK}" src="videos/${v.f}.vtt"></video></div>
      <aside class="vtr"><div class="vtrh">Текст: нажмите на строку, и видео начнётся с этого места</div><ol id="vlines"></ol></aside>
    </div>
    <div class="vfoot">${NOTE[LANG]?`<p class="vnote2">${NOTE[LANG]}</p>`:''}${fromHome?`<a class="btn pri vgo" href="#${id}">Войти в лабораторию</a>`:`<button class="btn pri vgo">Вернуться в лабораторию</button>`}</div>
  </div>`;
  m.style.setProperty('--mc',COL[id]);m.hidden=false;document.body.style.overflow='hidden';m.scrollTop=0;

  const vid=m.querySelector('video'),te=m.querySelector('track'),tr=vid.textTracks[0],ol=m.querySelector('#vlines');
  m.querySelector('.vx').onclick=close;
  m.querySelector('.vgo').addEventListener('click',close);
  m.onclick=e=>{if(e.target===m)close()};
  keyH=e=>{if(e.key==='Escape'){e.preventDefault();close()}};
  document.addEventListener('keydown',keyH,true);

  /* Мәтін тізімі субтитрден құрылады */
  let built=false;
  const build=()=>{
    if(built||!tr||!tr.cues||!tr.cues.length)return;built=true;
    ol.innerHTML=[...tr.cues].map((c,i)=>`<li><button data-i="${i}"><span>${fmt(c.startTime)}</span>${esc(c.text)}</button></li>`).join('');
    ol.onclick=e=>{const b=e.target.closest('button');if(!b)return;vid.currentTime=tr.cues[+b.dataset.i].startTime+.01;vid.play()};
  };
  if(tr){
    tr.mode='hidden';
    te.addEventListener('load',build);build();
    tr.addEventListener('cuechange',()=>{
      build();const a=tr.activeCues&&tr.activeCues[0];if(!a)return;
      const i=[...tr.cues].indexOf(a);
      ol.querySelectorAll('button.on').forEach(b=>b.classList.remove('on'));
      const b=ol.querySelector(`button[data-i="${i}"]`);
      if(b){b.classList.add('on');const li=b.parentNode;ol.scrollTop=li.offsetTop-ol.clientHeight/3}
    });
  }
  m.querySelector('.vx').focus();
}

function inject(){
  const h=location.hash.slice(1),root=$('#root');if(!root)return;
  /* модуль беті: жолақтағы батырма */
  const bar=root.querySelector('.bar');
  if(bar&&V[h]&&!bar.querySelector('.vbtn')){
    const b=document.createElement('button');
    b.className='btn vbtn';b.type='button';b.setAttribute('aria-label','Обучающее видео, '+V[h].d);
    b.innerHTML=PLAY+'<span>Обучающее видео</span><small>'+V[h].d+'</small>';
    b.onclick=()=>open(h,false);
    const pill=bar.querySelector('.pill');
    const g=document.createElement('div');g.className='row vgrp';
    if(pill){pill.replaceWith(g);g.append(b,pill)}else bar.append(b);
  }
  /* басты бет: карточкалардағы белгі */
  root.querySelectorAll('.mods > a.mod').forEach(a=>{
    const id=(a.getAttribute('href')||'').slice(1);if(!V[id])return;
    const w=document.createElement('div');w.className='vcard';a.replaceWith(w);w.append(a);
    const b=document.createElement('button');b.type='button';b.className='vchip';
    b.setAttribute('aria-label',V[id].t+': обучающее видео, '+V[id].d);
    b.innerHTML=PLAY+'Видео '+V[id].d;b.onclick=()=>open(id,true);w.append(b);
  });
}

addEventListener('hashchange',()=>{close();inject()});
const r=$('#root');if(r)new MutationObserver(inject).observe(r,{childList:true});
inject();
L.video=open;
})();
