// Homepage start box (23 Dec 2026): carries the website and work email to the application form without putting them in the address.
// 2 Jan 2027 (Chris): a person can also be listed in their own name. The switch "A company / Myself" changes the labels,
// and "Myself" carries a LinkedIn profile or personal website to the individual form.
(function(){var f=document.querySelector('form[data-start]');if(!f)return;
function who(){var r=f.querySelector('input[name="who"]:checked');return r&&r.value==='ind'?1:0}
function sync(){var i=who();[].forEach.call(f.querySelectorAll('[data-sw]'),function(el){var p=el.getAttribute('data-sw').split('|');el.textContent=p[i]||p[0]});[].forEach.call(f.querySelectorAll('[data-ph]'),function(el){var p=el.getAttribute('data-ph').split('|');el.placeholder=p[i]||p[0]});[].forEach.call(f.querySelectorAll('.hw label'),function(l){l.classList.toggle('on',l.querySelector('input').checked)})}
[].forEach.call(f.querySelectorAll('input[name="who"]'),function(r){r.addEventListener('change',sync)});sync();
f.addEventListener('submit',function(e){e.preventDefault();var w=f.querySelector('[data-w]'),m=f.querySelector('[data-e]');try{sessionStorage.setItem('cgbb_start',JSON.stringify({w:w?w.value.trim():'',e:m?m.value.trim():'',who:who()?'ind':'org'}))}catch(x){}location.href=f.getAttribute('action')+(who()?'?as=individual':'')})})();
