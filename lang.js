/* Тіл ауыстырғыш: қазақ / орыс / ағылшын. Бұл файл аударылмайды. */
(()=>{
const LS=[['kk','Қаз','Қазақша'],['ru','Рус','Русский'],['en','Eng','English']];
const cur=window.LANG||'kk';
const GL={kk:'Тіл',ru:'Язык',en:'Language'};
function save(l){
  try{localStorage.setItem('gen-lang',l)}catch(e){}
  try{window.name='gen-lang:'+l}catch(e){}
  location.reload();
}
function inject(){
  const bar=document.querySelector('#root .bar');if(!bar||bar.querySelector('.lsw'))return;
  const g=document.createElement('div');g.className='lsw';g.setAttribute('role','group');g.setAttribute('aria-label',GL[cur]);
  g.innerHTML=LS.map(([c,s,n])=>`<button type="button" lang="${c}" aria-pressed="${c===cur}" title="${n}">${s}</button>`).join('');
  g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const l=b.getAttribute('lang');if(l!==cur)save(l)});
  let right=bar.querySelector('.vgrp');
  if(!right){const pill=bar.querySelector('.pill');right=document.createElement('div');right.className='row vgrp';if(pill){pill.replaceWith(right);right.append(pill)}else bar.append(right)}
  right.prepend(g);
}
const r=document.querySelector('#root');if(r)new MutationObserver(inject).observe(r,{childList:true});
addEventListener('hashchange',inject);
inject();
})();
