{
const L=LAB,$=L.$,$$=L.$$,r=L.r;
const P=[
 {k:'46,XX',who:'Woman, 24',info:'No complaints, control sample.',rate:.32,two:0,ex:'In women one of the two X chromosomes is inactivated, so part of the nuclei show one Barr body.'},
 {k:'46,XY',who:'Man, 22',info:'No complaints, control sample.',rate:0,two:0,ex:'A man’s single X chromosome stays active, so no Barr body forms.'},
 {k:'45,X',who:'Female phenotype, 16',info:'Short stature, webbed neck, periods have not started yet.',rate:0,two:0,ex:'Female phenotype but no Barr body, so there is only one X chromosome. This is typical of Turner syndrome.'},
 {k:'47,XXY',who:'Male phenotype, 19',info:'Tall, enlarged breasts, small testes, complains of infertility.',rate:.28,two:0,ex:'Male phenotype but a Barr body is visible, so an extra X chromosome has been inactivated. This is typical of Klinefelter syndrome.'},
 {k:'47,XXX',who:'Woman, 21',info:'Normal appearance, had mild learning difficulties.',rate:.34,two:.45,ex:'Some nuclei have two Barr bodies: there are three X chromosomes and two are inactivated. This is trisomy X.'}
];
const STEPS=['Scrape cells from the cheek with a spatula into the tube','Put the tube in the centrifuge','Put the balance tube in the opposite slot','Start the centrifuge','Make a smear from the pellet with a pipette','Fix the smear with 96° alcohol','Stain with aceto-orcein','Examine under the microscope and count nuclei'];
const TRAY=[
 {id:'spatula',lab:'Spatula',svg:L.spatula},{id:'balance',lab:'Balance tube',svg:L.balance},{id:'pipette',lab:'Pipette',svg:L.pipette},
 {id:'ethanol',lab:'96° ethanol',svg:L.bottle('white','blue',['96°'],'#2e7de0')},
 {id:'orcein',lab:'Aceto-orcein',svg:L.bottle('amber','red',['ACETO-','ORCEIN'],'#4a1f55')},
 {id:'colchicine',lab:'Colchicine',svg:L.bottle('amber','red',['COLCHI-','CINE'])},
 {id:'giemsa',lab:'Giemsa stain',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}
];
let s,pat,tot,cells=[],mag=10,size=500;
const idx=()=>{if(!s.cells)return 0;if(!s.spun){if(!s.tubeIn)return 1;if(!s.balIn)return 2;return 3}if(!s.smear)return 4;if(!s.fixed)return 5;if(!s.stained)return 6;return s.done?8:7};
const next=()=>'Next step: '+LAB.lc(STEPS[Math.min(idx(),7)])+'.';
const M={
 canDrag:id=>!(id==='sample'&&s.tubeIn)&&!(id==='balance'&&s.balIn),
 render(){
  const i=idx();L.steps(STEPS,i);
  if(s.tubeIn&&!s.balIn){$$('#steps li')[2].className='cur';$$('#steps li')[1].className='done'}
  if(s.balIn&&!s.tubeIn&&!s.spun){$$('#steps li')[2].className='done'}
  const st=$('#stage');st.classList.toggle('empty',!!s.tubeIn);
  st.innerHTML=s.tubeIn?'SAMPLE IN CENTRIFUGE':!s.smear?L.tube({liq:s.cells&&!s.spun?'rgba(238,228,240,.82)':'rgba(170,210,240,.42)',pel:s.spun}):L.slide({fill:s.stained?'#7b2d8e':s.smear?'#ece2ea':0,op:s.stained?.85:.7});
  st.setAttribute('aria-label',s.smear?'Microscope slide':'Tube');
  $('.it[data-item=spatula] .scr').setAttribute('opacity',s.cells?0:1);
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#slotA').setAttribute('fill',s.tubeIn?'#e2452f':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('#startC').disabled=!!s.spun||L.busy;
  L.hilite();
  if(!L.busy)L.status(s.done?'count finished':s.stained?'slide ready':'waiting for you');
 },
 act(a,b){
  if(L.busy)return L.msg('Please wait, the process is running…');
  if(a===b)return;
  if(a==='colchicine')return L.err('Colchicine arrests cell division in metaphase. It is used in karyotyping, not for sex chromatin testing.');
  if(a==='giemsa')return L.err('Romanowsky–Giemsa stain is used for blood smears, for example to find drumsticks in neutrophils. Buccal epithelium is stained with aceto-orcein.');
  switch(a+'>'+b){
  case 'spatula>sample': if(s.smear)return L.err('The smear is ready, the spatula is no longer needed. '+next());
    if(s.cells)return L.msg('The cells are already in the tube. '+next());
    s.cells=1;return L.msg('Epithelial cells from the inner cheek have been rinsed into saline. Now take the tube to the centrifuge.','ok');
  case 'sample>centrifuge': if(s.smear)return L.err('A microscope slide cannot be centrifuged. '+next());
    if(!s.cells)return L.err('There are no cells in the tube yet. Move the spatula to the tube first.');
    if(s.spun)return L.err('The tube has already been centrifuged. '+next());
    s.tubeIn=1;return L.msg(s.balIn?'Both slots are filled. Start the centrifuge.':'The tube is in its slot. Remember to put the balance tube in the opposite slot.','ok');
  case 'balance>centrifuge': if(s.spun)return L.msg('Centrifugation finished. '+next());
    s.balIn=1;return L.msg(s.tubeIn?'The centrifuge is balanced. Now press Start.':'The balance tube is in. Now put in the tube with the cells.','ok');
  case 'balance>sample': return L.err('The balance tube is not mixed with the sample; it goes in the opposite slot of the centrifuge.');
  case 'pipette>sample': if(s.smear)return L.msg('The smear has already been made. '+next());
    if(!s.spun)return L.err(s.cells?'There is no pellet yet. Centrifuge the tube first.':'There are no cells in the tube.');
    s.smear=1;return L.msg('A drop of the pellet was taken with the pipette and spread thinly on the slide. Now fix the smear with alcohol.','ok');
  case 'ethanol>sample': if(!s.smear)return L.err(s.cells?'Alcohol does not go into the tube: it is for fixing the smear on the slide. '+next():'Collect the cells first.');
    if(s.fixed)return L.msg('The smear is already fixed. '+next());
    L.msg('96° ethanol has been applied to the smear…');return L.later(2200,'fixing',()=>{s.fixed=1;L.msg('The smear is fixed, so the cells will not wash off the slide. Stain with aceto-orcein.','ok')});
  case 'orcein>sample': if(!s.smear)return L.err('The stain is applied to the smear on the slide. '+next());
    if(!s.fixed)return L.err('An unfixed smear cannot be stained: the cells would wash off. Fix it with alcohol first.');
    if(s.stained)return L.msg('The smear is already stained. '+next());
    L.msg('Aceto-orcein applied…');return L.later(2000,'staining',()=>{s.stained=1;L.msg('The chromatin is stained violet. Take the slide to the microscope.','ok')});
  case 'sample>scope': if(!s.stained)return L.err(s.smear?'The slide is not ready yet. '+next():'A tube is not examined under the microscope. '+next());
    return openScope();
  default: return L.err('This step is not part of the protocol. '+next());
  }
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={};tot={n:0,t:0,u:0,tp:0,fp:0};
  L.patient({...pat,task:'The karyotype is unknown. Work it out from the sex chromatin.'});
  L.closeModal();L.msg('To begin, drag the spatula to the tube in the middle.');M.render();
 },
 mount(root){
  L.shell(root,{title:'RAPID METHOD · SEX CHROMATIN',reset:M.reset});
  L.tray(TRAY);
  L.apps([{id:'centrifuge',lab:'Centrifuge',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Start</button>'},{id:'scope',lab:'Microscope',svg:L.scopeSvg}]);
  $('#startC').onclick=()=>{if(L.busy||s.spun)return;
    if(!s.tubeIn)return L.err(s.cells?'There is no tube with cells in the centrifuge.':'The centrifuge is empty. Put the cells in the tube first.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('The centrifuge is not balanced! Like this it will shake hard and may break. Put the balance tube in the opposite slot.')}
    L.spin(3000,'1000 rpm, 5 minutes (time sped up)…',()=>{s.spun=1;s.tubeIn=0;s.balIn=0;L.msg('The cells have settled to the bottom of the tube. Take the pipette to the tube and make a smear from the pellet.','ok')});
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
  $('#cnt').innerHTML=mag===90&&!s.done?`Countable nuclei in this field: <b>${here.length}</b>, marked: <b>${mk}</b><br>Total examined: <b>${tot.n}</b> / ${goal}`:'';
  $('#next').disabled=mag!==90||!!s.done;
}
function setMag(m){mag=m;$$('#mag [data-m]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.m===m));
  $('#hint').textContent=m===10?'The smear is even and there are plenty of cells. Increase the magnification.':m===40?'Nuclei are visible, but you need the oil-immersion objective (×90) to make out Barr bodies.':'Tap to mark nuclei with a dense crescent-shaped body against the inner edge of the nuclear membrane. Only whole, fully visible nuclei count.';
  draw();counts()}
const pc=(a,b)=>b?Math.round(a/b*100):0;
function openScope(){
  if(s.scope){L.$('#modal').hidden=false;L.status('at the microscope');requestAnimationFrame(draw);return}
  s.scope=1;L.status('at the microscope');
  L.modal(`<div class="scope"><div class="eye"><canvas id="cv" aria-label="Microscope field of view"></canvas></div><div>
   <h2>Microscope</h2>
   <div class="row mag" id="mag"><button class="btn" data-m="10" aria-pressed="true">×10</button><button class="btn" data-m="40" aria-pressed="false">×40</button><button class="btn" data-m="90" aria-pressed="false" disabled>×90</button><button class="btn" id="oil">Add immersion oil</button></div>
   <p class="stat" id="hint"></p><p class="stat" id="cnt"></p>
   <div class="row"><button class="btn pri" id="next" disabled>Next field</button><label class="note">Goal: <select id="goal" class="btn"><option value="100">100 nuclei</option><option value="50">50 nuclei</option></select></label><button class="btn" id="close">Back to the bench</button></div>
   <div id="resBox" hidden><h2 style="margin-top:22px">Result</h2><div class="res" id="res"></div><p>Conclusion: what is the patient’s karyotype?</p><div class="row" id="kar"></div><div class="fb" id="fb" hidden></div><p class="note">The percentages in the sample are approximate and for learning only. Check normal values against your textbook.</p></div>
  </div></div>`);
  field();new ResizeObserver(draw).observe($('#cv'));
  $('#mag').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&!b.disabled)setMag(+b.dataset.m)};
  $('#oil').onclick=()=>{$('#oil').disabled=true;$('#oil').textContent='Oil added';$('[data-m="90"]').disabled=false;setMag(90)};
  $('#close').onclick=L.closeModal;$('#goal').onchange=counts;
  $('#cv').onclick=e=>{
    if(s.done)return;
    if(mag!==90){$('#hint').textContent='Counting is done only with the oil-immersion objective (×90).';return}
    const b=$('#cv').getBoundingClientRect(),k=size/560,x=(e.clientX-b.left-size/2)/k,y=(e.clientY-b.top-size/2)/k;
    for(const c of cells){const dx=x-c.nx,dy=y-c.ny,co=Math.cos(-c.rot),si=Math.sin(-c.rot),u=dx*co-dy*si,v=dx*si+dy*co;
      if((u/(c.rx+6))**2+(v/(c.ry+6))**2<=1){if(!c.c){$('#hint').textContent='This nucleus is at the edge of the field and not fully visible. We do not count it.';return}c.m^=1;draw();counts();return}}
  };
  $('#next').onclick=()=>{
    for(const c of cells.filter(c=>c.c)){tot.n++;if(c.b)tot.t++;if(c.m)tot.u++;if(c.m&&c.b)tot.tp++;if(c.m&&!c.b)tot.fp++}
    if(tot.n>=+$('#goal').value)return finish();
    field();draw();counts();
  };
  $('#kar').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;
    const ok=b.dataset.k===pat.k,f=$('#fb');f.hidden=false;
    f.innerHTML=(ok?'<b>Correct.</b> ':`<b>Incorrect.</b> Correct answer: ${pat.k}. `)+pat.ex+'<br><span class="note">Rule: the number of Barr bodies is one less than the number of X chromosomes. Mistakes during preparation: '+L.errs+'.</span>';
    $$('#kar .btn').forEach(x=>{x.disabled=true;if(x.dataset.k===pat.k)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Done. The karyotype is correct.':'Done. Read the explanation.',ok?'ok':'err');
  };
  setMag(10);L.msg('The slide is on the microscope stage.','ok');
}
function finish(){
  s.done=1;M.render();counts();$('#resBox').hidden=false;
  $('#res').innerHTML=`<div><b>${pc(tot.u,tot.n)}%</b><span>Your result (${tot.u} / ${tot.n} nuclei)</span></div><div><b>${pc(tot.t,tot.n)}%</b><span>True value in the sample (${tot.t} / ${tot.n})</span></div><div><b>${tot.tp} / ${tot.t}</b><span>Correctly found nuclei · extra marks: ${tot.fp}</span></div>`;
  $('#kar').innerHTML=P.map(p=>`<button class="btn" data-k="${p.k}">${p.k}</button>`).join('');
}
L.MODS.express=M;
}
