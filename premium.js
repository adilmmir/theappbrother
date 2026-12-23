document.documentElement.classList.add('js');
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const filters=[...document.querySelectorAll('[data-filter]')];
filters.forEach(button=>button.addEventListener('click',()=>{
 filters.forEach(b=>{const chosen=b===button;b.classList.toggle('active',chosen);b.setAttribute('aria-pressed',String(chosen));});
 let visible=0;
 document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)visible++;});
 const status=document.querySelector('.filter-result');if(status)status.textContent=visible+' '+(visible===1?'app':'apps')+' shown';
}));
const steps=[...document.querySelectorAll('[data-screen]')];
steps.forEach(button=>button.addEventListener('click',()=>{
 steps.forEach(b=>{const selected=b===button;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));});
 const image=document.getElementById('walkthrough-image');if(image){image.src=button.dataset.screen;image.alt=button.dataset.screenAlt;}
}));
const expand=document.getElementById('expand-history');
if(expand)expand.addEventListener('click',()=>{
 const shouldOpen=expand.getAttribute('aria-expanded')!=='true';
 document.querySelectorAll('.release').forEach(el=>el.open=shouldOpen);
 expand.setAttribute('aria-expanded',String(shouldOpen));expand.textContent=shouldOpen?'Collapse all versions':'Expand all versions';
});
const dialog=document.querySelector('.image-dialog');
if(dialog){
 document.querySelectorAll('[data-full-image]').forEach(button=>button.addEventListener('click',()=>{
  const image=dialog.querySelector('img');image.src=button.dataset.fullImage;image.alt=button.querySelector('img').alt;
  dialog.querySelector('p').textContent=button.dataset.caption;dialog.showModal();
 }));
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();}});
}
