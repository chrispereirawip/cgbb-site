// Member account: "Edit my details" (name, job title, country, phone). Opens in place under the membership facts.
(function(){
var F=document.querySelector('[data-edf]');if(!F)return;var B=F.closest('details'),msg=F.querySelector('[data-edmsg]'),btn=F.querySelector('button'),C=F.elements.country,cur=null;
if(window.cgbbCountries)window.cgbbCountries(C);
function say(k,ok){msg.textContent=k?F.getAttribute('data-'+k):'';msg.style.color=ok?'':'var(--red)'}
function bad(n,on){var e=F.elements[n];if(on){e.setAttribute('aria-invalid','true');e.focus()}else e.removeAttribute('aria-invalid')}
function pick(v){v=v||'';var a=v.split(' / ')[0].trim().toLowerCase(),hit='';[].forEach.call(C.options,function(o){if(!hit&&o.value&&(o.value===v||(a&&o.value.split(' / ')[0].toLowerCase()===a)))hit=o.value});
 if(v&&!hit){var o=document.createElement('option');o.value=o.textContent=v;C.appendChild(o);hit=v}C.value=hit}
function fill(m){cur=m;F.elements.name.value=m.name||'';F.elements.jobTitle.value=m.jobTitle||'';F.elements.phone.value=m.phone||'';pick(m.country)}
document.addEventListener('cgbb:member',function(e){if('jobTitle' in e.detail){fill(e.detail);B.hidden=false}});
F.addEventListener('input',function(){say('');['name','phone'].forEach(function(n){bad(n,false)})});
F.addEventListener('submit',function(ev){ev.preventDefault();say('');
 if(!F.elements.name.value.trim()){bad('name',true);say('ename');return}
 btn.disabled=true;
 // an unchanged country is sent exactly as stored, so saving another field never rewrites it
 var c=C.value;if(cur&&c&&cur.country&&c.split(' / ')[0].toLowerCase()===cur.country.split(' / ')[0].trim().toLowerCase())c=cur.country;
 fetch('https://api.cgbb.org/api/account/details',{method:'POST',credentials:'include',headers:{'content-type':'application/json'},body:JSON.stringify({name:F.elements.name.value,jobTitle:F.elements.jobTitle.value,country:c,phone:F.elements.phone.value})}).then(function(r){return r.json()}).then(function(j){
  if(j.status==='ok'){fill(j.member);var n=document.querySelector('[data-d="name"]'),h=document.querySelector('[data-d="hi"]');if(n)n.textContent=j.member.name;if(h)h.textContent=(/^zh/.test(document.documentElement.lang)?'，':', ')+j.member.name;say('ok',true)}
  else if(j.status==='bad_name'){bad('name',true);say('ename')}
  else if(j.status==='bad_phone'){bad('phone',true);say('ephone')}
  else if(j.status==='signed_out')say('eout');
  else say('fail');
 }).catch(function(){say('fail')}).then(function(){btn.disabled=false})});
})();
