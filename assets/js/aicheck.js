// Free AI trust check on the homepage (23 Dec 2026). Results open in place; texts come from data- attributes and the API.
(function(){var B=document.querySelector('[data-aic]');if(!B)return;var F=B.querySelector('form'),I=F.elements.website,M=B.querySelector('[data-aim]'),R=B.querySelector('[data-air]'),b=F.querySelector('button');
function g(k){return B.getAttribute('data-'+k)||''}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function say(x,bad){M.textContent=x;M.style.color=bad?'var(--red)':'';if(bad)I.setAttribute('aria-invalid','true');else I.removeAttribute('aria-invalid')}
function item(x){var li=el('li',x.result);li.appendChild(el('i','',(x.result==='found'?'✓ '+g('ok'):x.result==='not_found'?'✕ '+g('no'):g('nc'))));li.appendChild(el('b','',x.title));var s=x.how_to_fix||x.note;if(s)li.appendChild(el('small','',s));return li}
function draw(j){R.textContent='';var h=el('h3','',g('sum').replace('{n}',j.found).replace('{m}',j.checked).replace('{d}',j.domain));h.tabIndex=-1;R.appendChild(h);
 var ul=el('ul'),rec=null;j.items.slice().sort(function(a,b){var o={not_found:0,not_checked:1,found:2};return o[a.result]-o[b.result]}).forEach(function(x){if(x.id==='record')rec=x;else ul.appendChild(item(x))});R.appendChild(ul);
 if(rec){var t=el('div','tp');t.appendChild(el('b','',g('tp')));var u=el('ul');u.style.display='block';u.appendChild(item(rec));t.appendChild(u);if(rec.result!=='found'){var a=el('a','btn btn-red',g('cta'));a.href=g('apply');a.addEventListener('click',function(){try{sessionStorage.setItem('cgbb_start',JSON.stringify({w:j.domain,e:''}))}catch(x){}});t.appendChild(a)}R.appendChild(t)}
 R.appendChild(el('p','nt',j.note));h.focus({preventScroll:true})}
F.addEventListener('submit',function(e){e.preventDefault();var w=I.value.trim();R.textContent='';if(!/^(https?:\/\/)?[^\s\/]+\.[^\s]{2,}$/i.test(w)){say(g('bad'),true);I.focus();return}
 say(g('wait'));b.disabled=true;
 fetch('https://api.cgbb.org/api/ai-check?lang='+encodeURIComponent(g('lang'))+'&website='+encodeURIComponent(w)).then(function(r){return r.json()}).then(function(j){
  if(j.status==='ok'){say('');draw(j)}else if(j.status==='invalid_domain'){say(g('bad'),true)}else if(j.status==='unreachable'){say(g('unreach').replace('{d}',j.domain),true)}else if(j.status==='rate_limited'){say(g('rate'),true)}else say(g('fail'),true)
 }).catch(function(){say(g('fail'),true)}).then(function(){b.disabled=false})})})();
