// Public member directory on the Verify page (Chris, 22 Dec 2026). Organisations that chose to be listed:
// the choice is made on the application form and changed on the account page. Text comes from data- attributes
// on the section, so one script serves EN, 繁中 and 简中. Sortable by any column; a row opens that record above.
(function(){
var sec=document.querySelector('[data-directory]');if(!sec)return;
var tb=sec.querySelector('tbody'),q=sec.querySelector('[data-dirq]'),cnt=sec.querySelector('[data-dircount]'),empty=sec.querySelector('[data-dirempty]'),box=sec.querySelector('[data-dirbox]');
var rows=[],key='organisation',dir=1;
var tc=(document.documentElement.lang||'')==='zh-Hant';function nm(s){return tc?String(s||'').replace(/美讯/g,'美訊'):s} // names we know, in Traditional
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function draw(){
  var f=(q&&q.value||'').trim().toLowerCase();
  var list=rows.filter(function(r){return !f||(r.organisation+' '+r.domain+' '+(r.country||'')).toLowerCase().indexOf(f)>-1});
  list.sort(function(a,b){return String(a[key]||'').localeCompare(String(b[key]||''))*dir});
  tb.innerHTML=list.map(function(r){return '<tr><td><a href="?d='+encodeURIComponent(r.domain)+'" data-d="'+esc(r.domain)+'" title="'+esc(sec.getAttribute('data-open'))+'">'+esc(nm(r.organisation))+'</a><small>'+esc(r.domain)+'</small></td><td class="dc-site">'+esc(r.domain)+'</td><td>'+esc(r.country||'')+'</td><td class="dc-since">'+esc(r.member_since||'')+'</td></tr>'}).join('');
  if(cnt)cnt.textContent=sec.getAttribute('data-count').replace('{n}',list.length);
  [].forEach.call(sec.querySelectorAll('th[data-k]'),function(th){th.setAttribute('aria-sort',th.getAttribute('data-k')===key?(dir>0?'ascending':'descending'):'none')});
}
[].forEach.call(sec.querySelectorAll('th[data-k]'),function(th){th.tabIndex=0;function go(){var k=th.getAttribute('data-k');if(k===key)dir=-dir;else{key=k;dir=1}draw()}
  th.addEventListener('click',go);th.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
if(q)q.addEventListener('input',draw);
// a row opens that organisation's record in the Verify box at the top of this page
tb.addEventListener('click',function(e){var a=e.target.closest('a[data-d]');if(!a)return;var f=document.querySelector('[data-verify]');if(!f||!f.requestSubmit)return;e.preventDefault();
  f.querySelector('input').value=a.getAttribute('data-d');f.requestSubmit();f.scrollIntoView({behavior:'smooth',block:'start'})});
fetch('https://api.cgbb.org/api/directory').then(function(r){return r.json()}).then(function(j){
  if(!j||j.status!=='ok')return;rows=j.members||[];sec.hidden=false;
  if(!rows.length){if(box)box.hidden=true;if(empty)empty.hidden=false;return}
  draw();
}).catch(function(){});
})();
