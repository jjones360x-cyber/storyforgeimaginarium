(()=>{const nav=document.querySelector('.sf-menu');if(!nav)return;
const button=nav.querySelector('.sf-switch'),groups=[...nav.querySelectorAll('details')];
const close=()=>{groups.forEach(g=>g.open=false);nav.classList.remove('sf-open');button?.setAttribute('aria-expanded','false')};
button?.addEventListener('click',()=>{if(nav.classList.contains('sf-open'))close();else{nav.classList.add('sf-open');button.setAttribute('aria-expanded','true')}});
groups.forEach(g=>g.addEventListener('toggle',()=>{if(g.open)groups.forEach(other=>{if(other!==g)other.open=false})}));
document.addEventListener('click',e=>{if(!nav.contains(e.target)||e.target.closest('a'))close()});
nav.addEventListener('keydown',e=>{if(e.key!=='Escape')return;
const group=groups.find(g=>g.open);if(group){group.open=false;group.querySelector('summary').focus();e.stopPropagation()}
else if(button){close();button.focus()}});
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))close()});
nav.classList.add('sf-ready')})();