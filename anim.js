/* Анимациялар: центрифуга роторы, тамшы, сұйық деңгейі, бояудың жайылуы.
   Бұл файл үш тілге ортақ, ішінде аударылатын мәтін жоқ. lab.js пен модульдерден кейін жүктеледі. */
(()=>{
const L=window.LAB,$=L.$;
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg';
const clamp=x=>x<0?0:x>1?1:x,ease=x=>1-Math.pow(1-x,3),smooth=x=>x*x*(3-2*x);

/* step(0..1) әр кадрда; false қайтарса, анимация тоқтайды және done шақырылмайды */
L.tween=(ms,step,done)=>{
  const t0=performance.now();
  const f=now=>{const t=clamp((now-t0)/ms);if(step(t)===false)return;if(t<1)requestAnimationFrame(f);else if(done)done()};
  requestAnimationFrame(f);
};

/* ---------- центрифуга: үдеу, тұрақты айналым, баяулау ---------- */
L.rotor=ms=>{
  const rot=$('#rotor'),led=$('#led'),disp=$('#cDisp'),blur=$('#blur'),slots=$('#slots'),gen=L.gen;
  if(!rot)return;
  const slow=calm(),top=slow?120:660;let a=0,last=performance.now();
  led.setAttribute('fill','#5fd49c');
  const rest=()=>{rot.removeAttribute('transform');blur.setAttribute('opacity',0);slots.setAttribute('opacity',1);led.setAttribute('fill','#59616c');disp.textContent='0000'};
  const t0=last,end=ms-80;
  const f=now=>{
    if(!rot.isConnected)return;
    const t=(now-t0)/end;
    if(gen!==L.gen||t>=1)return rest();
    const v=t<.28?smooth(clamp(t/.28)):t>.68?smooth(clamp((1-t)/.32)):1;
    a=(a+top*v*Math.min(.05,Math.max(0,now-last)/1000))%360;last=now;
    rot.setAttribute('transform',`rotate(${a.toFixed(1)})`);
    if(!slow){blur.setAttribute('opacity',(v*v*.6).toFixed(2));slots.setAttribute('opacity',(1-v*v*.55).toFixed(2))}
    disp.textContent=String(Math.round(v*1000/10)*10).padStart(4,'0');
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
};

/* ---------- құралдар ---------- */
const CLEAR='#cfe4f5';
const DROP={orcein:'#8d2fa3',giemsa:'#5a4fc4',dapi:'#4c66ff',fe:'#c98a2b',dnph:'#e3a13a',ben:'#3a7bd0',tol:'#3f74cc',phyto:'#bfe3cf',trypsin:'#efe3b8'};
const DIP=['spatula','gox'];              /* ыдысқа батырылады */
const SKIP=['sample','balance','cover'];  /* тамызылмайды */
const LAND=620;                           /* алғашқы тамшы жеткен сәт, мс */
let pour=null;

const layer=()=>{let e=$('.fx');if(!e){e=document.createElement('div');e.className='fx';e.setAttribute('aria-hidden','true');document.body.appendChild(e)}return e};
const at=(svg,x,y)=>{const p=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM());return {x:p.x+scrollX,y:p.y+scrollY}};
const targetSvg=b=>b==='sample'?$('#stage svg'):$(`#stage [data-drop="${b}"] svg`);

function lifted(svg){ /* қақпақ көтеріліп, қайта жабылады */
  svg.querySelectorAll('.capg').forEach(c=>c.animate([{transform:'none',opacity:1},{transform:'translate(46px,-14px) rotate(14deg)',opacity:0,offset:.18},{transform:'translate(46px,-14px) rotate(14deg)',opacity:0,offset:.8},{transform:'none',opacity:1}],{duration:1500,easing:'ease-in-out'}));
}
function showTool(p){
  const svg=targetSvg(p.b);if(!svg)return;
  const card=document.querySelector(`.it[data-item="${p.a}"] svg`);if(!card)return;
  const vb=svg.viewBox.baseVal,isSlide=vb.width===320,liq=svg.querySelector('.liq');
  const m=isSlide?at(svg,200,60):vb.width===160?at(svg,80,80):vb.width===40?at(svg,20,72):at(svg,vb.width/2,liq?+liq.dataset.lvl:190);
  const mouth=isSlide?{x:m.x,y:m.y-74}:at(svg,vb.width/2,vb.width===90?26:vb.width===120?20:vb.width===160?20:4);
  lifted(svg);
  const dip=DIP.includes(p.a),eppi=!!card.querySelector('path[d^="M26 54"]'),pip=p.a==='pipette'||eppi;
  const col=eppi?card.querySelector('path[d^="M26 54"]').getAttribute('fill'):DROP[p.a]||CLEAR;
  const box=layer(),k=.95,w=80*k,h=120*k,tool=document.createElement('div');
  if(pip)tool.innerHTML=L.pipette;else tool.innerHTML=card.outerHTML;
  const g=tool.firstElementChild;g.style.width=w+'px';g.style.height=h+'px';
  const put=(px,py)=>{g.style.left=mouth.x-px*k+'px';g.style.top=mouth.y-py*k+'px';g.style.transformOrigin=`${px*k}px ${py*k}px`};
  let kf;
  if(dip){put(40,104);kf=[{transform:'translateY(-60px)',opacity:0},{transform:'translateY(0)',opacity:1,offset:.25},{transform:'translate(-4px,14px)',offset:.45},{transform:'translate(4px,14px)',offset:.6},{transform:'translate(-3px,14px)',offset:.75},{transform:'translateY(-50px)',opacity:0}]}
  else if(p.a==='pipette'&&vb.width===40){ /* несепті алты пробиркаға кезекпен бөлу */
    put(39.5,116);const rack=[...document.querySelectorAll('#stage [data-drop^="t"] svg')].map(v=>at(v,20,4)),D=1500,n=rack.length;
    kf=[{transform:'translateY(-46px)',opacity:0}];
    rack.forEach((q,i)=>{const x=`translate(${q.x-rack[0].x}px,${q.y-rack[0].y}px)`;kf.push({transform:x,opacity:1,offset:(150+i*200)/D},{transform:x,opacity:1,offset:(260+i*200)/D});
      const e=document.createElement('i');e.style.cssText=`left:${q.x}px;top:${q.y+6}px;background:#d6c05f`;box.appendChild(e);
      e.animate([{transform:'scale(.3)',opacity:0},{transform:'scale(1)',opacity:1,offset:.2},{transform:`translateY(${m.y-mouth.y+30}px)`,opacity:1}],{duration:260,delay:170+i*200,fill:'both',easing:'ease-in'}).onfinish=()=>e.remove()});
    kf.push({transform:`translate(${rack[n-1].x-rack[0].x}px,-46px)`,opacity:0});
    box.appendChild(g);g.animate(kf,{duration:D,easing:'ease-in-out',fill:'both'}).onfinish=()=>g.remove();return}
  else if(pip){put(39.5,116);kf=[{transform:'translateY(-46px)',opacity:0},{transform:'none',opacity:1,offset:.25},{transform:'none',opacity:1,offset:.8},{transform:'translateY(-40px)',opacity:0}]}
  else{const cap=g.querySelector('rect');if(cap&&cap.getAttribute('y')==='4')cap.style.opacity=0;
    put(40,20);kf=[{transform:'translate(-26px,-26px) rotate(20deg)',opacity:0},{transform:'rotate(60deg)',opacity:1,offset:.2},{transform:'rotate(118deg)',opacity:1,offset:.36},{transform:'rotate(118deg)',opacity:1,offset:.76},{transform:'translate(-22px,-20px) rotate(40deg)',opacity:0}]}
  box.appendChild(g);
  g.animate(kf,{duration:1250,easing:'ease-in-out',fill:'both'}).onfinish=()=>g.remove();
  if(dip)return;
  [340,520,700].forEach(d=>{
    const i=document.createElement('i');i.style.cssText=`left:${mouth.x}px;top:${mouth.y+6}px;background:${col}`;box.appendChild(i);
    const fall=Math.max(20,m.y-mouth.y-6);
    i.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:1,offset:.25,easing:'cubic-bezier(.5,0,1,.6)'},{transform:`translateY(${fall}px) scale(.9,1.15)`,opacity:1}],{duration:LAND-340,delay:d,fill:'both'}).onfinish=()=>i.remove();
  });
  if(isSlide)puddle(svg,col,p);
}
/* шыныдағы тамшы: реактив әсер еткенше тұрады */
function puddle(svg,col,p){
  const e=document.createElementNS(NS,'ellipse');
  for(const [n,v] of [['class','pud'],['cx',200],['cy',60],['rx',0],['ry',0],['fill',col],['opacity',.5]])e.setAttribute(n,v);
  svg.insertBefore(e,svg.lastElementChild);
  setTimeout(()=>L.tween(700,t=>{const q=ease(t);e.setAttribute('rx',(74*q).toFixed(1));e.setAttribute('ry',(21*q).toFixed(1))},()=>dry(e)),LAND-40);
}
function dry(e){
  if(!e.isConnected)return;
  if(L.busy)return setTimeout(()=>dry(e),120);
  L.tween(500,t=>{e.setAttribute('opacity',(.5*(1-t)).toFixed(2))},()=>e.remove());
}

/* ---------- үлгінің бір күйден екіншісіне өтуі ---------- */
const PATH={tube:y=>`M26 ${y}h38v${252-y}a19 19 0 0 1-38 0z`,micro:y=>`M33 ${y}H87V196l-20 78h-14l-20-78z`};
const EMPTY={tube:262,micro:262};
const micro=y=>{ /* конустың ішінде де дұрыс пішін */
  if(y<=196)return PATH.micro(y);const w=20*(y-196)/78;return `M${33+w} ${y}H${87-w}L67 274H53z`};
const dOf=(k,y)=>k==='micro'?micro(y):y>250?`M26 252h38a19 19 0 0 1-38 0z`:PATH.tube(y);
function look(st){
  const svg=st.querySelector('svg');if(!svg)return null;
  const q=svg.querySelector('.liq'),stn=svg.querySelector('.stn'),rack=[...st.querySelectorAll('[data-drop^="t"] svg')];
  return {vb:svg.getAttribute('viewBox'),rack,liq:q&&{k:q.dataset.k,lvl:+q.dataset.lvl,fill:q.getAttribute('fill')},pel:!!svg.querySelector('.pel'),
    stn,stnHtml:stn?stn.innerHTML:'',svg,cover:!!svg.querySelector('rect[x="120"][y="26"]')};
}
const fade=(el,from,to,ms,delay)=>from!==to&&el.animate([{fill:from},{fill:to}],{duration:ms,delay,fill:'backwards',easing:'ease-in-out'});
function morph(st,old,delay){
  const now=look(st);if(!now||!old)return now;
  const svg=st.querySelector('svg');
  if(now.rack.length){
    if(!old.rack.length){ /* несеп алты пробиркаға бөлінді */
      now.rack.forEach((v,i)=>{const p=v.querySelector('path[d^="M9.5"]');p.style.transformBox='fill-box';p.style.transformOrigin='50% 100%';p.animate([{transform:'scaleY(0)'},{transform:'none'}],{duration:450,delay:380+i*200,fill:'backwards',easing:'ease-out'})});
    }else now.rack.forEach((v,i)=>{
      const o=old.rack[i],sel='path[d^="M9.5"]',pad='rect[y="96"]';
      fade(v.querySelector(sel),o.querySelector(sel).getAttribute('fill'),v.querySelector(sel).getAttribute('fill'),1300,delay);
      const b=v.querySelector(pad),b0=o.querySelector(pad);if(b)fade(b,b0?b0.getAttribute('fill'):'#d8e6a0',b.getAttribute('fill'),1300,delay);
      const e=v.querySelector('ellipse');if(e&&!o.querySelector('ellipse'))settle(e,delay+300);
    });
    return now;
  }
  if(now.liq&&(!old.liq||old.liq.k===now.liq.k)){
    const q=svg.querySelector('.liq'),k=now.liq.k,y1=now.liq.lvl,same=old.vb===now.vb,y0=old.liq?old.liq.lvl:same?EMPTY[k]:y1;
    if(old.liq)fade(q,old.liq.fill,now.liq.fill,900,delay);
    if(y0!==y1){q.setAttribute('d',dOf(k,y0));setTimeout(()=>L.tween(650,t=>{q.setAttribute('d',dOf(k,+(y0+(y1-y0)*smooth(t)).toFixed(1)))}),delay)}
    const pel=svg.querySelector('.pel');
    if(pel&&!old.pel&&same){settle(pel,delay+500);sink(svg,pel,y1,delay)}
  }
  if(now.stn){
    if(old.stn){ if(old.stnHtml!==now.stnHtml)spread(svg,old,now.stn,delay) }
    else{ /* пробиркадан шыныға: жағынды жайылады */
      svg.animate([{opacity:0},{opacity:1}],{duration:260});spread(svg,null,now.stn,delay||120)}
    const c=svg.querySelector('rect[x="120"][y="26"]');
    if(c&&!old.cover&&old.stn)c.animate([{transform:'translateY(-90px) rotate(-6deg)',opacity:0},{transform:'translateY(-18px) rotate(-4deg)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:900,easing:'ease-in-out'});
  }
  return now;
}
function settle(e,delay){e.style.transformBox='fill-box';e.style.transformOrigin='50% 100%';e.animate([{transform:'scale(.15,0)',opacity:0},{transform:'none',opacity:1}],{duration:800,delay,fill:'backwards',easing:'ease-out'})}
/* жасушалар түбіне шөгеді */
function sink(svg,pel,top,delay){
  for(let i=0;i<16;i++){
    const c=document.createElementNS(NS,'circle'),x=31+(i*17)%28,y=Math.min(top+10,220)+(i*23)%Math.max(20,236-top);
    c.setAttribute('cx',x);c.setAttribute('cy',Math.min(y,246));c.setAttribute('r',2+(i%3)*.5);c.setAttribute('fill',pel.getAttribute('fill'));
    svg.insertBefore(c,pel);
    c.animate([{transform:'none',opacity:.95},{transform:`translate(${(45-x)*.7}px,${262-Math.min(y,246)}px)`,opacity:.6}],{duration:700+i*35,delay,fill:'both',easing:'ease-in'}).onfinish=()=>c.remove();
  }
}
/* бояу ортадан шетке қарай жайылады; ескі көрініс астында қалады */
let uid=0;
function spread(svg,old,stn,delay){
  const pud=old&&old.svg.querySelector('.pud'),r0=pud?+pud.getAttribute('rx')/96:0; /* тамшы бар болса, бояу соның шетінен жалғасады */
  const id='sp'+(++uid),cp=document.createElementNS(NS,'clipPath'),c=document.createElementNS(NS,'ellipse');
  cp.id=id;c.setAttribute('cx',200);c.setAttribute('cy',60);c.setAttribute('rx',96*r0);c.setAttribute('ry',34*r0);cp.appendChild(c);if(pud)stn.animate([{opacity:.55},{opacity:1}],{duration:900,delay,fill:'backwards'});svg.insertBefore(cp,stn);
  stn.setAttribute('clip-path',`url(#${id})`);
  let under=null;
  if(old&&old.stnHtml){under=old.stn.cloneNode(true);under.removeAttribute('clip-path');svg.insertBefore(under,cp)}
  setTimeout(()=>L.tween(1100,t=>{const q=r0+(1-r0)*smooth(t);c.setAttribute('rx',(96*q).toFixed(1));c.setAttribute('ry',(34*q).toFixed(1));if(under)under.setAttribute('opacity',(1-clamp((t-.35)/.65)).toFixed(2))},
    ()=>{stn.removeAttribute('clip-path');cp.remove();if(under)under.remove()}),delay);
}

/* ---------- модульдерге қосылу ---------- */
const clean=h=>h.replace(/ class="(sel)?"/g,'');
for(const id in L.MODS){
  const M=L.MODS[id];if(!M.act||!M.render)continue;
  const act=M.act,render=M.render,reset=M.reset;let html=null,seen=null,gen=-1;
  M.reset=function(){pour=null;html=null;seen=null;const f=$('.fx');if(f)f.innerHTML='';return reset.apply(M,arguments)};
  M.act=function(a,b){
    const was=L.busy,e=L.errs,r=act.call(M,a,b);
    /* қадам қабылданса ғана тамызамыз */
    if(!was&&L.errs===e&&!SKIP.includes(a)&&(b==='sample'||/^t\d$/.test(b))&&(L.busy||$('#msg')?.classList.contains('ok'))&&!calm())pour={a,b,t:performance.now(),shown:false};
    return r;
  };
  M.render=function(){
    const st=$('#stage');if(!st)return render.apply(M,arguments);
    if(gen!==L.gen){gen=L.gen;html=null;seen=null}
    const nodes=[...st.childNodes];nodes.forEach(n=>n.remove());
    render.apply(M,arguments);
    const h=clean(st.innerHTML),p=pour&&!pour.shown?pour:null;
    if(h===html){st.replaceChildren(...nodes);L.hilite()} /* өзгеріс жоқ: жүріп жатқан анимация үзілмейді */
    else{
      const left=pour?LAND-(performance.now()-pour.t):0;
      if(html!==null&&!calm()){const n=morph(st,seen,Math.max(0,left));if(n)seen=n}else seen=look(st)||seen;
      html=h;
    }
    if(p){p.shown=true;showTool(p)}
  };
}
})();
