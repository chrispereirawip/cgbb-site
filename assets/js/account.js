(function(){
var API="https://api.cgbb.org", M={"vEmpty": "Please write your message.", "badEmail": "Please enter a valid email address.", "badCode": "That code isn’t right. Please check the email and try again.", "expired": "That code has expired or was entered wrongly too many times. Please request a new one.", "badPw": "Please use at least 8 characters.", "pwMismatch": "The passwords don’t match.", "badLogin": "The email or password isn’t right. If you haven’t set a password yet, choose Sign up below (or Forgot password?) to create one with a code sent to your member email.", "bot": "Please complete the security check, then try again.", "noPw": "You haven’t set a password yet. We’ve switched you to sign up: we’ll email you a code to create one.", "rate": "Too many attempts. For your security, please wait up to 30 minutes and try again.", "fail": "Something went wrong. Please try again, or email secretariat@cgbb.org.", "codeHint": "Sent to {email}. The code expires in 10 minutes and stops working after 3 wrong tries.", "st_active": "Active", "st_pending": "Pending approval", "st_expired": "Expired", "st_declined": "Not approved", "st_inactive": "Inactive", "inP": "Your membership is currently inactive. Email secretariat@cgbb.org if you’d like to reactivate it.", "pendB": "Membership pending approval", "pendP": "Thank you for applying. CGBB is reviewing your membership. We’ll email you once it’s approved, and your member services open then.", "expP": "Your membership has expired. Email secretariat@cgbb.org to renew it.", "decP": "Your membership application was not approved. If you think this is a mistake, email secretariat@cgbb.org.", "thDate": "Date", "thCo": "Company", "thScore": "Status", "thRep": "Report", "dlEn": "PDF (English)", "dlZh": "PDF (中文)", "processing": "Being prepared", "failed": "Not completed: email secretariat@cgbb.org", "noRep": "No self-test reports yet.", "locale": "en-GB", "refCopy": "Copy link", "copied": "Link copied", "refStat": "Successful referrals: {n}", "refMailSubj": "Join the Council for Global Brand Building (CGBB)", "refMsg": "I’m a member of the Council for Global Brand Building (CGBB) and I think you’d be a good fit. Basic membership is free. You can apply here: {link}", "nlOn": "Subscribed. Thank you.", "nlOff": "Unsubscribed. You won’t receive newsletters.", "upH": "Advanced membership", "upP": "A one-year membership that adds a third-party assessment and diagnosis of your brand against the Brand Trust Baseline. The result describes where the brand stands; it is not a certification, a rating or an endorsement.", "upPrice": "{p} per year", "upBtn": "Upgrade my membership", "upSoon": "Coming soon", "upSoonP": "Online card payment isn’t open yet. Request an upgrade and the Secretariat will send you the fee and next steps.", "upSecure": "Secure payment by Stripe. You enter your card on Stripe’s page; card details never reach CGBB.", "upActiveH": "You’re an Advanced member", "upRenews": "Renews automatically on {d}", "upEnds": "Ends on {d}. Automatic renewal is off.", "upPastDue": "Your last payment didn’t go through. Please update your card to keep your Advanced membership.", "upManage": "Manage billing", "upManageP": "Update your card, download invoices or cancel the renewal.", "upOpening": "Opening secure payment…", "upOk": "Thank you! Your payment went through. Your Advanced membership will appear here in a moment.", "upCancel": "Payment cancelled. Nothing was charged.", "tierAdv": "Advanced", "upReq": "Request upgrade", "upMore": "What’s included"}, LANG="en";
var demo=!API||/[?&]demo=1/.test(location.search);
if(demo){var db=document.querySelector('.demo');if(db)db.hidden=false;}
var TS=window.CGBBTS||{token:function(){return ''},reset:function(){},scan:function(){}};
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var hero=$('.ac-hero');
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(d){if(!d)return '—';try{return new Date(d).toLocaleDateString(M.locale,{year:'numeric',month:'long',day:'numeric'})}catch(e){return d.slice(0,10)}}
function say(k,t){var el=$('[data-m="'+k+'"]');el.textContent=t;el.classList.add('on')}
function clear(k){$('[data-m="'+k+'"]').classList.remove('on')}
function bad(el,on){var q=el.closest('.q');q.classList.toggle('bad',on);if(on)el.focus();return on}
document.addEventListener('input',function(e){var q=e.target.closest('.q');if(q)q.classList.remove('bad')});
var demoState={};
function call(method,path,body){
 if(demo)return new Promise(function(res){setTimeout(function(){
  if(path==='/api/account'){res(demoState.email?{status:'ok',member:{email:demoState.email,name:'Alex Chan',org:'Example Co.',category:'Organizational'},plan:demoState.adv?'advanced':'basic',memberNo:'CGBB-OM-2026-021',trust:/pending/i.test(demoState.email)?null:{domain:'example.com',verified:!/new/i.test(demoState.email),instructions:/new/i.test(demoState.email)?{options:[{record:{value:'cgbb-verify=3f9c1a7e'}},{url:'https://example.com/.well-known/cgbb-verify.txt',content:'cgbb-verify=3f9c1a7e'}]}:null,file_url:/new/i.test(demoState.email)?null:'https://api.cgbb.org/trust/example.com.json',verify_url:'https://cgbb.org/verify/?d=example.com',level:'member',published:{found:false}},membership:/pending/i.test(demoState.email)?{status:'pending',joined:new Date().toISOString()}:{status:'active',joined:'2026-10-02T00:00:00Z',approvedAt:'2026-10-05T00:00:00Z',validUntil:'2027-10-05T00:00:00Z'},referral:{code:'K7M2QX9',count:1,bonusMonths:3,months:3},billing:demoState.adv?{ready:true,price:{amount:31500,currency:'usd',list:59000,foundingUntil:'2027-01-05T16:00:00Z'},advanced:{status:'active',until:'2027-10-25T00:00:00Z',cancelAtPeriodEnd:false},canManage:true}:{ready:true,price:{amount:31500,currency:'usd',list:59000,foundingUntil:'2027-01-05T16:00:00Z'},advanced:null,canManage:false},reports:/pending/i.test(demoState.email)?[]:[{id:'CGBB-TD-20261012-A1B2C3',date:'2026-10-12T08:00:00Z',company:'Example Co.',status:'ready',score:64,band:{en:'Established',zh:'穩健'}}]}:{status:'signed_out'});return}
  if(path==='/api/auth/login'){demoState.email=body.email;res({status:'ok'});return}
  if(path==='/api/auth/logout'){demoState={};res({status:'ok'});return}
  if(path==='/api/account/newsletter'){res({status:'ok',newsletter:body.on});return}
  if(path==='/api/account/waitlist'){res({status:'ok'});return}
  if(path==='/api/account/upgrade'){demoState.adv=true;res({status:'ok',url:location.pathname+'?upgrade=success'});return}
  if(path==='/api/account/billing-portal'){res({status:'ok',url:location.pathname});return}
  if(path==='/api/account/contact'){res({status:'ok',id:'MSG-DEMO-1A2B3C'});return}
  if(path==='/api/auth/code'){res(/nonmember/i.test(body.email)?{status:'not_member'}:{status:'code_sent'});return}
  if(path==='/api/auth/set-password'){if(body.code!=='12345678'){res({status:'wrong_code'});return}demoState.email=body.email;res({status:'ok'});return}
 },400)});
 var o={method:method,credentials:'include',headers:{}};
 if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}
 return fetch(API+path,o).then(function(r){return r.json()});}
function busy(b,on){if(b)b.disabled=on}
// panels
function show(p){$$('.ac-panel').forEach(function(x){x.classList.toggle('on',x.dataset.p===p)});$('[data-dash]').classList.toggle('on',p==='dash');hero.hidden=p==='dash';TS.scan();
 var f=$('.ac-panel.on input:not([hidden])');if(f&&p!=='dash')setTimeout(function(){f.focus({preventScroll:true})},50);}
function route(){var h=(location.hash||'').slice(1);show(h==='signup'||h==='forgot'?h:'login')}
window.addEventListener('hashchange',function(){if(!$('[data-dash]').classList.contains('on'))route()});
// login
$('[data-loginform]').addEventListener('submit',function(ev){ev.preventDefault();clear('login');
 var em=$('#lem'),pw=$('#lpw'),b=$('button[type=submit]',this);
 if(bad(em,!em.value.trim()||!em.checkValidity()))return; if(bad(pw,!pw.value))return;
 busy(b,true);
 var lf=this;call('POST','/api/auth/login',{email:em.value.trim().toLowerCase(),password:pw.value,turnstileToken:TS.token(lf)}).then(function(j){TS.reset(lf);
  if(j.status==='ok'){pw.value='';load()}
  else if(j.status==='no_password'){var se=$('#signup-em');se.value=em.value.trim();location.hash='signup';say('signup',M.noPw)}
  else if(j.status==='rate_limited')say('login',M.rate);
  else if(j.status==='bot_check')say('login',M.bot);
  else{say('login',M.badLogin);['signup','forgot'].forEach(function(k){var x=$('#'+k+'-em');if(x&&!x.value)x.value=em.value.trim()})}
 }).catch(function(){say('login',M.fail)}).then(function(){busy(b,false)});});
// sign up / forgot
['signup','forgot'].forEach(function(mode){
 var P=$('[data-p="'+mode+'"]'), em=$('#'+mode+'-em'), s1=$('[data-s1]',P), s2=$('[data-s2]',P), nm=$('[data-nm]',P), code=$('#'+mode+'-code'), pw=$('#'+mode+'-pw'), pw2=$('#'+mode+'-pw2'), email='';
 function send(){clear(mode);nm.classList.remove('on');
  if(bad(em,!em.value.trim()||!em.checkValidity()))return;
  email=em.value.trim().toLowerCase();var b=$('[data-send]',P);busy(b,true);
  call('POST','/api/auth/code',{email:email,lang:LANG,turnstileToken:TS.token(s1)}).then(function(j){TS.reset(s1);
   if(j.status==='code_sent'){s1.hidden=true;s2.classList.add('on');$('[data-uname]',P).value=email;$('[data-codehint]',P).textContent=M.codeHint.replace('{email}',email);code.focus()}
   else if(j.status==='not_member'){s1.hidden=true;nm.classList.add('on')}
   else if(j.status==='rate_limited')say(mode,M.rate);
   else if(j.status==='bot_check')say(mode,M.bot);
   else if(j.status==='invalid_email')bad(em,true);
   else say(mode,M.fail);
  }).catch(function(){say(mode,M.fail)}).then(function(){busy(b,false)});}
 $('[data-send]',P).addEventListener('click',send);
 em.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send()}});
 $('[data-resend]',P).addEventListener('click',function(){s2.classList.remove('on');s1.hidden=false;send()});
 $$('[data-other]',P).forEach(function(b){b.addEventListener('click',function(){s2.classList.remove('on');nm.classList.remove('on');s1.hidden=false;em.value='';clear(mode);em.focus()})});
 s2.addEventListener('submit',function(ev){ev.preventDefault();clear(mode);
  var c=code.value.replace(/\D/g,'');
  if(bad(code,c.length<6||c.length>8))return; if(bad(pw,pw.value.length<8))return; if(bad(pw2,pw2.value!==pw.value))return;
  var b=$('button[type=submit]',s2);busy(b,true);
  call('POST','/api/auth/set-password',{email:email,code:c,password:pw.value,lang:LANG}).then(function(j){
   if(j.status==='ok'){pw.value='';pw2.value='';code.value='';load()}
   else if(j.status==='wrong_code')bad(code,true);
   else if(j.status==='expired')say(mode,M.expired);
   else if(j.status==='rate_limited')say(mode,M.rate);
   else if(j.status==='weak_password')bad(pw,true);
   else say(mode,M.fail);
  }).catch(function(){say(mode,M.fail)}).then(function(){busy(b,false)});});
});
// dashboard
function setD(k,v){var el=$('[data-d="'+k+'"]');if(el)el.textContent=v||'—'}
function render(j){
 if(j.staffHome&&!/[?&]member=1/.test(location.search)){location.replace('/admin/');return}var m=j.member, ms=j.membership; $('[data-admin]').hidden=!j.isAdmin;
 $('[data-d="hi"]').textContent=m.name?(LANG==='zh'?'，':', ')+m.name:'';setD('email',m.email);setD('name',m.name);setD('org',m.org);(function(){var o=$('[data-d="org"]');if(o&&o.parentNode)o.parentNode.style.display=(j.individual&&!m.org)?'none':''})();setD('plan',j.individual?'Individual · free':(PLN[j.plan||'basic']||''));var nf=$('[data-f="no"]');if(nf){nf.hidden=!j.memberNo;setD('no',j.memberNo)}
 setD('joined',fmt(ms.joined));setD('approved',fmt(ms.approvedAt));setD('valid',fmt(ms.validUntil));
 $('[data-f="approved"]').hidden=!ms.approvedAt;$('[data-f="valid"]').hidden=!ms.validUntil;$('[data-f="joined"]').hidden=!!ms.approvedAt;
 var bd=$('[data-badge]');bd.className='badge '+ms.status;bd.textContent=M['st_'+ms.status]||ms.status;
 var note=$('[data-note]'),nb=$('[data-noteb]'),np=$('[data-notep]');
 note.hidden=ms.status==='active';
 if(ms.status==='pending'){nb.textContent=M.pendB;np.textContent=M.pendP}
 else if(ms.status==='expired'){nb.textContent=M.st_expired;np.textContent=M.expP}
 else if(ms.status==='declined'){nb.textContent=M.st_declined;np.textContent=M.decP}
 else if(ms.status==='inactive'){nb.textContent=M.st_inactive;np.textContent=M.inP}
 $('[data-active]').hidden=ms.status!=='active';(function(){var A=$('[data-active]'),ic=$('[data-indc]'),ind=!!j.individual;if(A)A.classList.toggle('ind',ind);if(ic)ic.hidden=!ind})();
 var R=$('[data-reps]');
 if(!j.reports||!j.reports.length){R.innerHTML='<p class="empty">'+M.noRep+'</p>'}
 else{var h='<table class="reps"><thead><tr><th>'+M.thDate+'</th><th>'+M.thCo+'</th><th>'+M.thScore+'</th><th>'+M.thRep+'</th></tr></thead><tbody>';
  j.reports.forEach(function(r){var dl=API+'/api/account/report?id='+encodeURIComponent(r.id);
   var link=r.status==='ready'?'<a href="'+dl+'&lang=en">'+M.dlEn+'</a><br><a href="'+dl+'&lang=zh">'+M.dlZh+'</a>':(r.status==='failed'?M.failed:M.processing);
   h+='<tr><td>'+esc(fmt(r.date))+'</td><td>'+esc(r.company)+'<span class="id">'+esc(r.id)+'</span></td><td>'+(r.band&&r.status==='ready'?'<span class="sc" style="font-size:15px">'+esc(LANG==='zh'?r.band.zh:r.band.en)+'</span>':'—')+'</td><td>'+link+'</td></tr>'});
  R.innerHTML=h+'</tbody></table>'}
 renderRef(j.referral);renderUp(j.billing,ms);renderTj(j.trust);
 var rs=$('[data-repsec]');if(rs)rs.hidden=!(j.reports&&j.reports.length);
 var wp=j.whitepaper||{},wd=$('[data-wpdl]'),w2=$('[data-wpdl2]');if(w2)w2.hidden=!(wp.canDownload);if(wd){var can=!!(wp.canDownloadEn);wd.classList.toggle('wpd-off',!can);if(!can)wd.removeAttribute('href');var a1=$('[data-wpn]'),a2=$('[data-wpna]');if(a1)a1.hidden=!can;if(a2)a2.hidden=can}
 var sl=$('[data-stlast]'),lr=(j.reports||[]).filter(function(r){return r.status==='ready'&&r.band})[0];if(sl){sl.hidden=!lr;if(lr)sl.innerHTML=esc(sl.getAttribute('data-t')).replace('{s}','<b>'+esc(LANG==='zh'?lr.band.zh:lr.band.en)+'</b>').replace('{d}',esc(fmt(lr.date)))}
 var nl=$('[data-nl]');if(nl)nl.checked=!!j.newsletter;
 var dw=$('[data-dirwrap]'),di=$('[data-dir]'),nh=$('[data-nlh]'),hasDir=typeof j.directory==='boolean';if(dw){dw.hidden=!hasDir;if(di)di.checked=!!j.directory;if(nh)nh.textContent=nh.getAttribute(hasDir?'data-h1':'data-h0')}
 var ac=document.querySelector('[data-acct]');if(ac){ac.innerHTML='<a class="btn btn-red" href="'+ac.getAttribute('data-href')+'">'+esc(ac.getAttribute('data-mine'))+'</a>'}
 document.dispatchEvent(new CustomEvent('cgbb:member',{detail:m}));
 show('dash');window.scrollTo({top:0});
 if(location.hash)history.replaceState(null,'',location.pathname+location.search);
 upgPrefill();}
function upgPrefill(){if(!/[?&]upgrade=1/.test(location.search))return;if(UPREADY){history.replaceState(null,'',location.pathname);var u=$('#upgrade');if(u)setTimeout(function(){u.scrollIntoView({behavior:'smooth',block:'start'})},200);return}var t=$('#vtopic'),mm=$('#vmsg'),v=document.querySelector('.vip');if(!t||!mm||!v||v.offsetParent===null)return;t.value='membership';if(!mm.value)mm.value="I would like to upgrade to Advanced membership (minimum one year) and take the third-party assessment and diagnosis. Please send me the fee and next steps.";history.replaceState(null,'',location.pathname);setTimeout(function(){v.scrollIntoView({behavior:'smooth',block:'start'});mm.focus({preventScroll:true})},60)}
(function(){var nl=$('[data-nl]');if(!nl)return;nl.addEventListener('change',function(){var on=nl.checked,msg=$('[data-nlmsg]');nl.disabled=true;
 call('POST','/api/account/newsletter',{on:on}).then(function(j){if(j.status==='ok'){msg.style.color='';msg.textContent=on?M.nlOn:M.nlOff}else{nl.checked=!on;msg.style.color='var(--red)';msg.textContent=M.fail}}).catch(function(){nl.checked=!on;msg.style.color='var(--red)';msg.textContent=M.fail}).then(function(){nl.disabled=false})})})();
(function(){var di=$('[data-dir]');if(!di)return;di.addEventListener('change',function(){var on=di.checked,msg=$('[data-dirmsg]');di.disabled=true;
 call('POST','/api/account/directory',{on:on}).then(function(j){if(j.status==='ok'){msg.style.color='';msg.textContent=di.getAttribute(on?'data-on':'data-off')}else{di.checked=!on;msg.style.color='var(--red)';msg.textContent=M.fail}}).catch(function(){di.checked=!on;msg.style.color='var(--red)';msg.textContent=M.fail}).then(function(){di.disabled=false})})})();
var REFLINK='';
function money(p){try{return new Intl.NumberFormat(M.locale,{style:'currency',currency:p.currency.toUpperCase(),maximumFractionDigits:p.amount%100?2:0}).format(p.amount/100)}catch(e){return p.currency.toUpperCase()+' '+(p.amount/100)}}
function bgHtml(t){return '<details class="bgd"><summary>'+esc(BG.bgH)+'</summary><ul>'+BG.bg.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><p>'+esc(BG.lineL)+'</p><textarea readonly rows="2">'+esc('<p>✓ <a href="https://cgbb.org/verify/?d='+t.domain+'" target="_blank" rel="noopener">'+BG.lineTxt+'</a></p>')+'</textarea><p>'+esc(BG.headL)+'</p><textarea readonly rows="2">'+esc('<link rel="alternate" type="application/json" title="CGBB Website Trust Credential" href="/.well-known/trust.json">')+'</textarea><p>'+esc(BG.printL)+' <a href="/assets/badge/cgbb-member.png" download>cgbb-member.png</a> · <a href="/assets/badge/cgbb-member.svg" download>cgbb-member.svg</a></p></details>'}
function stepLi(n,cls,h,body){return '<li class="'+cls+'"><span class="n">'+(cls.indexOf('done')>=0?'✓':n)+'</span><div><h4>'+esc(h)+'</h4>'+body+'</div></li>'}
var BR={"title": "My brands", "hint": "Each brand is confirmed by the CGBB badge on its own website, and gets its own credential and self-test.", "add": "Add another brand", "addP": "Register another brand under this account. Enter its name and website; the Secretariat reviews it first, usually within 1–3 working days. Once it is approved, add the CGBB badge to that website to confirm that you control it. Each website, including a country site on its own domain, has its own record.", "orgL": "Brand name", "webL": "Brand website", "addBtn": "Add brand", "allSet": "All set", "left": "{m} steps to go", "left1": "1 step to go", "s3auto": "The badge you add in step 1 completes this step.", "pending": "Waiting for Secretariat approval", "s1todo": "Add the CGBB badge below to the homepage of {d}, then press Check. The badge confirms that this website is yours.", "check": "Check", "remove": "Remove this brand", "rmQ": "Remove {d} from your account? Its credential and badge will stop being valid.", "exists": "This website is already on your account.", "badOrg": "Please enter the brand name.", "main": "Main brand", "s1by": "Confirmed: {d} (badge on the website)"};
/* ---------- My brands: several brands under one account (8 Nov 2026) ---------- */
function brandCode(b){var vt=b.level==='verified_trusted';return '<a href="https://cgbb.org/verify/?d='+b.host+'" target="_blank" rel="noopener" title="Check at cgbb.org"><img src="https://api.cgbb.org/badge/'+b.host+'.svg" alt="'+(vt?ST.vtBadge:ST.memBadge)+'. Check at cgbb.org" height="74" loading="lazy"></a>'}
function badgeBlock(b){return '<p>'+esc(ST.s3p)+'</p><img class="bimg" src="https://api.cgbb.org/badge/'+esc(b.host)+'.svg" alt=""><textarea readonly rows="3" data-bcode>'+esc(brandCode(b))+'</textarea><div class="row"><button type="button" class="btn btn-line" data-bcopy>'+esc(ST.copy)+'</button><a href="'+esc(b.verify_url)+'" target="_blank" rel="noopener">'+esc(ST.view)+' →</a></div>'}
function brandSteps(b){var h=esc(b.host),bg=b.badge||{},bok=!!bg.ok,ok=!!(b.verified&&b.file_url),pub=b.published||{},pf=!!(pub.found&&pub.genuine),s1,s2,s3;
 var chk='<button type="button" class="btn btn-red" data-brchk="'+h+'">'+esc(BR.check)+'</button>';
 if(b.blocked)s1=stepLi(1,'',ST.s1,'<p class="warn">'+esc(TJ.taken)+'</p>');
 else if(b.pending)s1=stepLi(1,'',ST.s1,'<p class="muted">'+esc(BR.pending)+'</p>');
 else if(b.verified)s1=stepLi(1,'done',ST.s1,'<p class="ok">'+esc((b.method==='badge'?BR.s1by:ST.s1done).split('{d}').join(b.host))+'</p>');
 else s1=stepLi(1,'',ST.s1,'<p>'+esc(BR.s1todo.split('{d}').join(b.host))+'</p>'+badgeBlock(b)+'<div class="row" style="margin-top:8px">'+chk+'</div><p class="muted" data-brmsg="'+h+'"></p>');
 if(ok){s2=stepLi(2,pf?'done':'',ST.s2,'<p>'+esc(ST.s2p.split('{d}').join(b.host))+'</p>'+(pf?'<p class="ok">'+esc(ST.s2found)+'</p>':'<p class="muted">'+esc(ST.s2not)+'</p>')+'<div class="row"><a class="btn btn-red" href="'+esc(b.file_url)+'" download="trust.json">'+esc(TJ.dl)+'</a>'+(pf?'':'<button type="button" class="btn btn-line" data-brchk="'+h+'">'+esc(ST.s2check)+'</button>')+'</div>');
  s3=stepLi(3,bok?'done':'',ST.s3,(bok?'<p class="ok">'+esc(ST.s3found)+'</p>':'<p class="warn">'+esc(bg.found?ST.s3nolink:ST.s3not)+' <button type="button" class="linkbtn" data-brchk="'+h+'">'+esc(ST.s3chk)+'</button></p>')+(b.verified?badgeBlock(b):''))}
 else{s2=stepLi(2,'lock',ST.s2,'<p class="muted">'+esc(ST.lock)+'</p>');s3=stepLi(3,'lock',ST.s3,'<p class="muted">'+esc(b.verified||b.pending?ST.lock:BR.s3auto)+'</p>')}
 return '<ol class="ac-steps">'+s1+s2+s3+'</ol>'}
function brandCount(b){var ok=!!(b.verified&&b.file_url),pub=b.published||{};return (b.verified?1:0)+(ok&&pub.found&&pub.genuine?1:0)+(ok&&b.badge&&b.badge.ok?1:0)}
function addBrandBox(open){return '<details class="br-add"'+(open?' open':'')+'><summary>+ '+esc(BR.add)+'</summary><div class="br-addin"><p>'+esc(BR.addP)+'</p><div class="br-form"><label><span>'+esc(BR.orgL)+'</span><input type="text" data-brorg maxlength="160"></label><label><span>'+esc(BR.webL)+'</span><input type="text" data-brweb placeholder="brand.com" inputmode="url" autocapitalize="off" spellcheck="false"></label><button type="button" class="btn btn-red" data-bradd>'+esc(BR.addBtn)+'</button></div><p class="muted" data-bramsg></p></div></details>'}
var BROPEN={};
function renderBrands(t,sec,box){var L=t.brands||[],h3=$('h3',sec),hn=$('.hint',sec);if(h3){h3.hidden=false;h3.textContent=BR.title}if(hn){hn.hidden=false;hn.textContent=BR.hint}sec.classList.remove('tj-all');
 box.innerHTML=L.map(function(b){var n=brandCount(b),done=n===3,open=BROPEN[b.host]!==undefined?BROPEN[b.host]:!done;
  return '<details class="brand'+(done?' done':'')+'" data-brand="'+esc(b.host)+'"'+(open?' open':'')+'><summary><span class="tjck'+(done?'':' todo')+'" aria-hidden="true">'+(done?'✓':n+'/3')+'</span><span class="tjt"><b>'+esc(b.org||b.host)+(b.main?' <em>'+esc(BR.main)+'</em>':'')+'</b><small>'+esc(b.host)+' · '+esc(done?BR.allSet:(b.pending?BR.pending:(3-n===1?BR.left1:BR.left.replace('{m}',3-n))))+'</small></span></summary>'+brandSteps(b)+(b.main?'':'<p class="br-rm"><button type="button" class="linkbtn" data-brrm="'+esc(b.host)+'">'+esc(BR.remove)+'</button></p>')+'</details>'}).join('')+addBrandBox(false);
 stGate(L.some(function(b){return b.verified&&b.badge&&b.badge.ok}))}
function brandCall(body,btn,msg){if(btn)btn.disabled=true;if(msg)msg.textContent=TJ.wait;return call('POST','/api/account/brand',body).then(function(j){if(btn)btn.disabled=false;
  if(j.trust)renderTj(j.trust);var m2=msg&&document.body.contains(msg)?msg:null;
  if(j.status==='not_found_yet'){var k=$('[data-brmsg="'+body.check+'"]');if(k)k.textContent=TJ.notYet}
  else if(j.status==='bad_domain'&&m2)m2.textContent=TJ.bad;else if(j.status==='bad_org'&&m2)m2.textContent=BR.badOrg;else if(j.status==='domain_taken'&&m2)m2.textContent=TJ.taken;else if(j.status==='exists'&&m2)m2.textContent=BR.exists;else if(j.status==='rate_limited'&&m2)m2.textContent=M.rate;return j}).catch(function(){if(btn)btn.disabled=false;if(msg)msg.textContent=M.fail})}
document.addEventListener('click',function(e){var a=e.target.closest('[data-bradd]');if(a){var box=a.closest('.br-addin');brandCall({add:{org:($('[data-brorg]',box)||{}).value||'',domain:($('[data-brweb]',box)||{}).value||''}},a,$('[data-bramsg]',box)).then(function(j){if(j&&j.status==='ok'&&j.host){BROPEN[j.host]=true;if(LAST_T)renderTj(LAST_T);var el=$('[data-brand="'+j.host+'"]');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}});return}
 var c=e.target.closest('[data-brchk]');if(c){brandCall({check:c.dataset.brchk},c,null);return}
 var r=e.target.closest('[data-brrm]');if(r){if(!confirm(BR.rmQ.split('{d}').join(r.dataset.brrm)))return;brandCall({remove:r.dataset.brrm},r,null)}});
document.addEventListener('toggle',function(e){var d=e.target;if(d.matches&&d.matches('details.brand'))BROPEN[d.dataset.brand]=d.open},true);
var LAST_T=null;
function renderTj(t){var sec=$('[data-tj]'),box=$('[data-tjbody]');if(!sec||!box)return;if(!t){sec.hidden=true;return}sec.hidden=false;LAST_T=t;
 if((t.brands||[]).length>1)return renderBrands(t,sec,box);
 var h3x=$('h3',sec),hnx=$('.hint',sec);if(h3x&&h3x.dataset.t)h3x.textContent=h3x.dataset.t;else if(h3x)h3x.dataset.t=h3x.textContent;if(hnx&&hnx.dataset.t)hnx.textContent=hnx.dataset.t;else if(hnx)hnx.dataset.t=hnx.textContent;
 var ok=!!(t.verified&&t.file_url),s1,s2,s3;
 if(ok)s1=stepLi(1,'done',ST.s1,'<p class="ok">'+esc(ST.s1done.split('{d}').join(t.domain))+'</p>');
 else if(t.blocked)s1=stepLi(1,'',ST.s1,'<p class="warn">'+esc(TJ.taken)+'</p>');
 else if(t.domain&&!t.verified&&t.instructions){var o=t.instructions.options;s1=stepLi(1,'',ST.s1,'<p><b>'+esc(TJ.proveH.split('{d}').join(t.domain))+'</b><br>'+esc(TJ.proveP)+'</p><p><b>DNS</b> · '+esc(TJ.dns)+'<br><code>'+esc(o[0].record.value)+'</code></p><p><b>'+esc(TJ.fileL)+'</b> · '+esc(TJ.file)+'<br><code>'+esc(o[1].url)+'</code><br>'+esc(TJ.content)+' <code>'+esc(o[1].content)+'</code></p><div class="row"><button type="button" class="btn btn-red" data-tjcheck>'+esc(TJ.check)+'</button><button type="button" class="btn btn-line" data-tjchange>'+esc(TJ.change)+'</button></div><p class="muted" data-tjmsg></p>')}
 else s1=stepLi(1,'',ST.s1,'<p>'+esc(ST.s1p)+'</p><p class="tjrow"><input type="text" data-tjdomain placeholder="brand.com" value="'+esc(t.domain||'')+'" aria-label="'+esc(TJ.domainL)+'"><button type="button" class="btn btn-red" data-tjset>'+esc(TJ.set)+'</button></p><p class="muted" data-tjmsg></p>');
 if(ok){var pub=t.published||{},found=pub.found&&pub.genuine;
  s2=stepLi(2,found?'done':'',ST.s2,'<p>'+esc(ST.s2p.split('{d}').join(t.domain))+'</p>'+(found?'<p class="ok">'+esc(ST.s2found)+'</p>':'<p class="muted">'+esc(ST.s2not)+'</p>')+'<div class="row"><a class="btn btn-red" href="'+esc(t.file_url)+'" download="trust.json">'+esc(TJ.dl)+'</a>'+(found?'':'<button type="button" class="btn btn-line" data-tjrecheck>'+esc(ST.s2check)+'</button>')+'</div><p class="muted" data-tjmsg></p>');
  var vt=t.level==='verified_trusted',code='<a href="https://cgbb.org/verify/?d='+t.domain+'" target="_blank" rel="noopener" title="Check at cgbb.org"><img src="https://api.cgbb.org/badge/'+t.domain+'.svg" alt="'+(vt?ST.vtBadge:ST.memBadge)+'. Check at cgbb.org" height="74" loading="lazy"></a>';
  var bgk=t.badge||{},bok=!!bgk.ok;
  s3=stepLi(3,bok?'done':'',ST.s3,(bok?'<p class="ok">'+esc(ST.s3found)+'</p>':'<p class="warn">'+esc(bgk.found?ST.s3nolink:ST.s3not)+'<span class="qm" tabindex="0" role="note" aria-label="'+esc(ST.s3why)+'" data-tip="'+esc(ST.s3why)+'">?</span> <button type="button" class="linkbtn" data-tjrecheck>'+esc(ST.s3chk)+'</button></p>')+(vt?'<p class="ok">'+esc(ST.vt.replace('{s}',t.trust_score).replace('{d}',t.review_valid_until||''))+'</p>':'')+'<p>'+esc(ST.s3p)+'</p><img class="bimg" src="https://api.cgbb.org/badge/'+esc(t.domain)+'.svg" alt="'+esc(vt?ST.vtBadge:ST.memBadge)+'"><textarea readonly rows="3" data-bcode>'+esc(code)+'</textarea><div class="row"><button type="button" class="btn btn-line" data-bcopy>'+esc(ST.copy)+'</button><a href="'+esc(t.verify_url)+'" target="_blank" rel="noopener">'+esc(ST.view)+' →</a></div>'+bgHtml(t))}
 else{s2=stepLi(2,'lock',ST.s2,'<p class="muted">'+esc(ST.lock)+'</p>');s3=stepLi(3,'lock',ST.s3,'<p class="muted">'+esc(ST.lock)+'</p>')}
 var pf=!!(ok&&t.published&&t.published.found&&t.published.genuine),bk=!!(ok&&t.badge&&t.badge.ok),n=(ok?1:0)+(pf?1:0)+(bk?1:0),h3=$('h3',sec),hn=$('.hint',sec),ol='<ol class="ac-steps">'+s1+s2+s3+'</ol>';
 sec.classList.toggle('tj-all',n===3);if(h3)h3.hidden=n===3;if(hn)hn.hidden=n===3;
 if(n===3)box.innerHTML='<details class="tjdone"><summary><span class="tjck" aria-hidden="true">✓</span><span class="tjt"><b>'+esc(ST.allDone)+'</b><small>'+esc(ST.allDoneP)+' · '+esc(t.domain)+'</small></span></summary>'+ol+'</details>';
 else box.innerHTML='<div class="tjprog"><div class="tjbar"><i style="width:'+Math.round(n/3*100)+'%"></i></div><p>'+esc((3-n===1?ST.todo1:ST.todo).replace('{n}',n).replace('{m}',3-n))+'</p></div>'+ol;
 if(ok)box.insertAdjacentHTML('beforeend',addBrandBox(false));
 stGate(bk||!!(t&&t.selftest_email))}
function stGate(on){var g=$('[data-stgo]'),n=$('[data-stgate]');if(!g)return;g.classList.toggle('off',!on);if(on){g.removeAttribute('aria-disabled');g.removeAttribute('tabindex')}else{g.setAttribute('aria-disabled','true');g.setAttribute('tabindex','-1')}if(n)n.hidden=on}
document.addEventListener('click',function(e){var g=e.target.closest('[data-stgo].off');if(!g)return;e.preventDefault();var tj=$('[data-tj]');if(tj)tj.scrollIntoView({behavior:'smooth',block:'start'})});
document.addEventListener('click',function(e){var c=e.target.closest('[data-bcopy]');if(!c)return;var sc=c.closest('li')||document,ta=$('[data-bcode]',sc)||$('[data-bcode]');if(!ta)return;ta.select();try{navigator.clipboard.writeText(ta.value)}catch(er){document.execCommand('copy')}c.textContent=ST.copied;setTimeout(function(){c.textContent=ST.copy},2000)});
var ADV={"fnd": "Founding-member price until 5 Jan 2027, then {p} a year", "k": "Advanced · third-party assessment", "t": "CGBB Advanced Membership", "p": "Everything in Basic, plus a third-party assessment and diagnosis of your brand.", "per": "/ year", "b80": "The assessment comes with a diagnosis: your main gaps and what to work on first.", "ak": "Your plan", "at": "CGBB Advanced Membership", "ab80": "The assessment comes with a diagnosis: your main gaps and what to work on first."},BG={"bgH": "Badge guidelines", "bg": ["Footer of every page, next to your contact details or other recognitions.", "Optional: a short text line by a contact form, checkout or sign-up button, linking to your record.", "Not in the top banner, navigation, pop-ups or product images.", "Use the live badge at its own size (74px high; 60px on phones). Do not recolour, crop, stretch or add text to it.", "Always link it to your own record, opening in a new tab."], "lineL": "Text line next to a form or button:", "headL": "In your page’s <head>, so AI agents find your credential:", "printL": "For print and slides only:", "lineTxt": "CGBB Member: verify this site at cgbb.org"},ST={"s1": "Confirm your website", "s1done": "Confirmed: {d}", "s1p": "Enter your website domain. We give you a short code to add to the site, which proves it belongs to your organisation.", "s2": "Publish your credential", "s2p": "Download the file and publish it on your website at https://{d}/.well-known/trust.json, so AI agents can read it and check it against the CGBB registry. Not technical? Send the file and this address to whoever looks after your website. Some website builders do not let you add a file at this address; if so, skip this step: your live record at cgbb.org/verify is authoritative and can still be checked.", "s2found": "Found on your website ✓", "s2not": "Not found on your website yet.", "s2check": "Check again", "s3found": "Badge found on your website and linked to your record.", "s3not": "Not found on your homepage yet. The badge opens the Baseline self-test; a member email address at your company’s domain also does.", "s3nolink": "We found the badge, but it does not link to your verification page. Replace it with the code below.", "s3why": "Why? The badge on your website, or a member email address at your company’s domain, shows that you are part of the company. Only people from a company can run the self-test for it and receive its report.", "allDone": "You're all set up", "allDoneP": "Website confirmed · Credential published · Badge live", "todo": "{n} of 3 steps done. {m} more to finish setting up your account.", "todo1": "{n} of 3 steps done. 1 more to finish setting up your account.", "s3chk": "Check again", "s3": "Add the badge", "s3p": "Place the badge on your website, for example in the footer. CGBB draws it live and it links to your record, so anyone can check it. Copy this code:", "copy": "Copy code", "copied": "Copied", "lock": "Available once your website is confirmed.", "view": "View your live record", "vt": "Verified Trusted · {s}% · valid until {d}", "vtBadge": "CGBB Verified Trusted", "memBadge": "CGBB Member · Website Trust Credential"},PLN={"basic": "Basic · free", "advanced": "Advanced", "advanced_past_due": "Advanced · payment failed", "advanced_unpaid": "Basic · on the Advanced waiting list", "basic_waitlist": "Basic · on the Advanced waiting list"},UPB=["Third-party assessment: the evidence behind all 15 indicators is checked", "A full diagnosis report with your priorities", "Plus (optional): a deeper review for your industry and markets", "Further reviews once a quarter during your membership, each with a report on how to improve or maintain your rating"],UPTR="Your third-party assessment: the Secretariat arranges it with you once your website is confirmed.";
var TJ={"ready": "Your CGBB Website Trust Credential is ready", "readyP": "Publish it at https://{d}/.well-known/trust.json. AI agents can then read it and check it against the CGBB registry. Then show the CGBB Member badge on your website: see cgbb.org/badge/ for the code and where to place it.", "verify": "View your live record", "how": "How it works", "dl": "Download credential file", "taken": "This domain is already linked to another CGBB member. Please email secretariat@cgbb.org.", "proveH": "Confirm that you control {d}", "proveP": "Do one of these (your web team can help), then press Check.", "dns": "add a TXT record to the domain with this value:", "fileL": "File", "file": "publish a text file at:", "content": "containing:", "check": "Check now", "change": "Use another domain", "introP": "Get a free, signed CGBB Website Trust Credential for your website: a machine-readable record of your membership that AI agents can read. It confirms membership and domain control; it is not a trust rating. Enter your website domain to start.", "domainL": "Website domain", "set": "Get verification code", "wait": "Working…", "notYet": "Not found yet. DNS changes can take a few minutes; please try again shortly.", "bad": "Please enter your own website domain, e.g. brand.com (not a social media page).", "h": "Free CGBB Website Trust Credential"};
document.addEventListener('click',function(e){var s=e.target.closest('[data-tjset],[data-tjcheck],[data-tjchange],[data-tjrecheck]');if(!s)return;
 if(s.hasAttribute('data-tjchange')){renderTj({domain:'',verified:false});return}
 var msg=$('[data-tjmsg]'),body=s.hasAttribute('data-tjrecheck')?{recheck:true}:s.hasAttribute('data-tjcheck')?{check:true}:{domain:($('[data-tjdomain]')||{}).value||''};s.disabled=true;if(msg)msg.textContent=TJ.wait;
 call('POST','/api/account/domain',body).then(function(j){s.disabled=false;if(j.trust)renderTj(j.trust);var m2=$('[data-tjmsg]');
  if(j.status==='not_found_yet'&&m2)m2.textContent=TJ.notYet;else if(j.status==='bad_domain'&&m2)m2.textContent=TJ.bad;else if(j.status==='domain_taken'&&m2)m2.textContent=TJ.taken;else if(j.status==='rate_limited'&&m2)m2.textContent=M.rate}).catch(function(){s.disabled=false;if(msg)msg.textContent=M.fail})});
// Advanced Membership is not open yet (Chris, 9 Nov 2026): members join a waiting list, no payment
var WL={"k": "Advanced · opening soon", "t": "CGBB Advanced Membership", "p": "Advanced Membership will open after the CGBB white paper (first edition) has completed a trial period with independent expert review. No fees are charged before then.", "ul": ["Third-party assessment: the evidence behind each indicator is checked", "A full diagnosis report with your priorities", "Plus (optional): a deeper review for your industry and markets"], "btn": "Join the waiting list", "note": "No payment is taken. Members on the waiting list are invited first.", "onH": "You’re on the waiting list", "onP": "Thank you. We will contact you when Advanced Membership opens. No payment is taken in the meantime.", "saving": "Saving…"};
document.addEventListener('click',function(e){var go=e.target.closest('[data-upwait]');if(!go)return;go.disabled=true;go.textContent=WL.saving;
 call('POST','/api/account/waitlist',{lang:LANG}).then(function(j){if(j.status!=='ok')throw j;renderUp({waitlist:true},{})}).catch(function(){go.disabled=false;go.textContent=WL.btn;alert(M.fail)})});
var UPREADY=false;
function renderUp(b,ms){var box=$('[data-upbody]');if(!box)return;UPREADY=!!(b&&b.ready);var bd=$('[data-badge]');if(ms.tier==='advanced'&&bd&&!bd.querySelector('.tier'))bd.insertAdjacentHTML('beforeend','<span class="tier">'+esc(M.tierAdv)+'</span>');
 b=b||{};var a=b.advanced,h,li=function(x){return '<li>'+esc(x)+'</li>'};
 if(a&&(a.status==='active'||a.status==='past_due')){var pd=a.status==='past_due';
  h='<div class="advc on'+(pd?' warn':'')+'"><div class="advc-l"><span class="advc-k">'+esc(ADV.ak)+'</span><h4>'+esc(ADV.at)+'</h4><p>'+esc(pd?M.upPastDue:(a.cancelAtPeriodEnd?M.upEnds:M.upRenews).split('{d}').join(fmt(a.until)))+'</p><p>'+esc(UPTR)+'</p><p class="advc-80">'+esc(ADV.ab80)+'</p></div><div class="advc-r">'+(b.canManage?'<button type="button" class="btn '+(pd?'btn-red':'btn-line')+'" data-upportal>'+esc(M.upManage)+'</button><p class="secure">'+esc(M.upManageP)+'</p>':'')+'</div></div>'}
 else{var wl=!!b.waitlist;h='<div class="advc'+(wl?' on':'')+'"><div class="advc-l"><span class="advc-k">'+esc(WL.k)+'</span><h4>'+esc(WL.t)+'</h4><p>'+esc(wl?WL.onP:WL.p)+'</p>'+(wl?'':'<ul>'+WL.ul.map(li).join('')+'</ul>')+'</div><div class="advc-r">'+(wl?'<p class="secure"><b>'+esc(WL.onH)+'</b></p>':'<button type="button" class="btn btn-red" data-upwait>'+esc(WL.btn)+'</button><p class="secure">'+esc(WL.note)+'</p>')+'</div></div>'}
 box.innerHTML=h}
document.addEventListener('click',function(e){var go=e.target.closest('[data-upgo],[data-upportal]');if(!go)return;var portal=go.hasAttribute('data-upportal'),label=go.textContent;go.disabled=true;go.textContent=M.upOpening;
 call('POST',portal?'/api/account/billing-portal':'/api/account/upgrade',{lang:LANG}).then(function(j){if(j.status==='ok'&&j.url){location.href=j.url;return}throw j}).catch(function(){go.disabled=false;go.textContent=label;alert(M.fail)})});
(function(){var q=new URLSearchParams(location.search).get('upgrade');if(q!=='success'&&q!=='cancel')return;var el=$('[data-upmsg]');if(!el)return;el.hidden=false;el.className='upbanner'+(q==='success'?'':' off');el.textContent=q==='success'?M.upOk:M.upCancel;
 history.replaceState(null,'',location.pathname);if(q!=='success')return;var n=0;(function poll(){if(++n>10)return;setTimeout(function(){call('GET','/api/account').then(function(j){if(j.status==='ok'&&j.billing&&j.billing.advanced&&j.billing.advanced.status==='active'){renderUp(j.billing,j.membership);setD('valid',fmt(j.membership.validUntil))}else poll()}).catch(poll)},3000)})()})();
function renderRef(r){var box=$('[data-refer]');if(!box)return;box.hidden=!(r&&r.code);if(!r||!r.code)return;
 REFLINK='https://cgbb.org'+(LANG==='zh'?'/zh/apply/':'/apply/')+'?ref='+encodeURIComponent(r.code);
 $('[data-reflink]').value=REFLINK;var msg=M.refMsg.replace('{link}',REFLINK);
 $('[data-refmail]').href='mailto:?subject='+encodeURIComponent(M.refMailSubj)+'&body='+encodeURIComponent(msg);
 $('[data-refwa]').href='https://wa.me/?text='+encodeURIComponent(msg);
 $('[data-refshare]').hidden=!navigator.share;
 var st=$('[data-refstat]');st.hidden=!r.count;if(r.count)st.textContent=M.refStat.replace('{n}',r.count).replace('{m}',r.bonusMonths||r.count*3);}
(function(){var b=$('[data-refbtn]'),p=$('[data-refpanel]');if(!b)return;
 b.addEventListener('click',function(){p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden));if(!p.hidden)$('[data-reflink]').select()});
 function ok(){var o=$('[data-refok]');o.hidden=false;clearTimeout(ok.t);ok.t=setTimeout(function(){o.hidden=true},2500)}
 $('[data-refcopy]').addEventListener('click',function(){var i=$('[data-reflink]');
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(REFLINK).then(ok,function(){i.select();try{document.execCommand('copy');ok()}catch(e){}})}
  else{i.select();try{document.execCommand('copy');ok()}catch(e){}}});
 $('[data-refshare]').addEventListener('click',function(){if(navigator.share)navigator.share({title:M.refMailSubj,text:M.refMsg.replace('{link}',''),url:REFLINK}).catch(function(){})});
})();
(function(){var f=$('[data-vform]'),dn=$('[data-vdone]'),er=$('[data-verr]');if(!f)return;
 f.addEventListener('submit',function(ev){ev.preventDefault();er.classList.remove('on');var msg=$('#vmsg').value.trim();
  if(msg.length<5){er.textContent=M.vEmpty;er.classList.add('on');$('#vmsg').focus();return}
  var b=$('button[type=submit]',f);busy(b,true);
  call('POST','/api/account/contact',{topic:$('#vtopic').value,phone:$('#vphone').value.trim(),message:msg,lang:LANG}).then(function(j){
   if(j.status==='ok'){f.hidden=true;$('[data-vref]').textContent=j.id;dn.classList.add('on');dn.focus();$('#vmsg').value=''}
   else if(j.status==='rate_limited'){er.textContent=M.rate;er.classList.add('on')}
   else if(j.status==='empty'){er.textContent=M.vEmpty;er.classList.add('on')}
   else{er.textContent=M.fail;er.classList.add('on')}
  }).catch(function(){er.textContent=M.fail;er.classList.add('on')}).then(function(){busy(b,false)})});
 $('[data-vagain]').addEventListener('click',function(){dn.classList.remove('on');f.hidden=false;$('#vmsg').focus()});
})();
function load(){return call('GET','/api/account').then(function(j){if(j.status==='ok')render(j);else route()}).catch(function(){route()})}
$('[data-logout]').addEventListener('click',function(){var b=this;busy(b,true);call('POST','/api/auth/logout').then(function(){location.hash='login';route();var a=document.querySelector('[data-acct]');if(a&&a.dataset.orig)a.innerHTML=a.dataset.orig}).catch(function(){}).then(function(){busy(b,false)})});
var acct=document.querySelector('[data-acct]');if(acct)acct.dataset.orig=acct.innerHTML;
route();load();
})();
