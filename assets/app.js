'use strict';
(()=>{
const root=document.documentElement;
const $=q=>document.querySelector(q);
const all=q=>[...document.querySelectorAll(q)];
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
const theme=$('#theme');
function applyTheme(){
  root.dataset.theme=theme.value;
  $('#themeLabel').textContent=theme.selectedOptions[0].textContent;
}
theme.value=['light','dark'].includes(root.dataset.theme)?root.dataset.theme:'system';
applyTheme();
theme.onchange=()=>{applyTheme();save('md-appearance',theme.value)};
const find=$('#find'),query=$('#query'),results=$('#results');
const clean=t=>t.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’\-]/g,' ');
function findMatches(){
  let terms=clean(query.value.trim()).split(/\s+/);
  results.replaceChildren();
  for(const [label,href,body] of window.catalog){
    const text=clean(label+' '+body);
    if(!terms.every(q=>text.includes(q)))continue;
    const i=Math.max(0,clean(body).indexOf(terms[0])-45);
    const a=document.createElement('a'),strong=document.createElement('strong'),sub=document.createElement('span');
    a.href=href;strong.textContent=label;sub.textContent=(i?'…':'')+body.slice(i,i+130).trim()+(i+130<body.length?'…':'');
    a.append(strong,sub);a.onclick=()=>find.close();results.append(a);
  }
  if(!results.children.length)results.textContent='Nessun risultato. Prova con un’altra parola.';
  results.scrollTop=0;
}
$('#search').onclick=()=>{query.value='';findMatches();find.showModal();query.focus()};
query.oninput=findMatches;
query.onkeydown=e=>{if(e.key==='Enter'&&results.firstElementChild)results.firstElementChild.click()};
all('[data-close]').forEach(x=>x.onclick=()=>x.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d&&d.id==='find')d.close()}));
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(!find.open&&e.key==='/'){e.preventDefault();$('#search').click()}
});
})();
