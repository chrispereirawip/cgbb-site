try{var _r=new URLSearchParams(location.search).get('ref');if(_r)sessionStorage.setItem('cgbb_ref',_r)}catch(e){}
(function(){
  var ACCESS_KEY = '72f93922-676c-4d18-affe-c5ecb4b6d602';
  var form = document.querySelector('form.app');
  var steps = [].slice.call(form.querySelectorAll('.step'));
  var prog = [].slice.call(document.querySelectorAll('.steps li'));
  var cat = form.querySelector('[data-category]');
  var back = form.querySelector('[data-back]'), next = form.querySelector('[data-next]'), submit = form.querySelector('[data-submit]');
  var savedEl = form.querySelector('[data-saved]'), fail = form.querySelector('[data-fail]'), botFail = form.querySelector('[data-botfail]');
  var TS = window.CGBBTS || {token:function(){return ''}, reset:function(){}, scan:function(){}};
  var KEY = 'cgbb-apply-draft';
  var LANG = document.documentElement.lang, HANS = /Hans/.test(LANG), ZHL = /^zh/.test(LANG);
  var PAY = LANG === 'en' ? { wait: 'Your application has been sent, and you are on the Advanced Membership waiting list. No payment is taken: once the Secretariat approves your application (usually within 1–3 working days) you are a free Basic member, and we will contact you when Advanced Membership opens.', paid: 'Payment received. Thank you: your CGBB Advanced Membership starts once the Secretariat approves your application, and we will then arrange your third-party assessment.', cancel: 'Your application has been sent, but the payment was not completed. Once the Secretariat approves your membership (usually within 1–3 working days), you can pay the annual fee from your member account.', later: 'Your application has been sent. Once the Secretariat approves your membership (usually within 1–3 working days), you can pay the annual fee from your member account.', btn: 'Submit and join the waiting list', btn0: null }
    : HANS ? { wait: '您的申请已送出，并已登记进阶会籍候补名单。现阶段不收取任何费用：秘书处批准申请后（一般于 1 至 3 个工作日内），您即成为免费基本会员；进阶会籍开放时，我们将与您联系。', paid: '已收到付款，谢谢。秘书处批准您的申请后，品信会进阶会籍即告生效，我们随后会为您安排第三方测评。', cancel: '您的申请已送出，但付款尚未完成。秘书处批准会籍后（一般于 1 至 3 个工作日内），您可在会员账户中缴付年费。', later: '您的申请已送出。秘书处批准会籍后（一般于 1 至 3 个工作日内），您可在会员账户中缴付年费。', btn: '提交并登记候补名单', btn0: null }
    : { wait: '您的申請已送出，並已登記進階會籍輪候名單。現階段不收取任何費用：秘書處批准申請後（一般於 1 至 3 個工作日內），您即成為免費基本會員；進階會籍開放時，我們將與您聯絡。', paid: '已收到付款，謝謝。秘書處批准您的申請後，品信會進階會籍即告生效，我們隨後會為您安排第三方測評。', cancel: '您的申請已送出，但付款尚未完成。秘書處批准會籍後（一般於 1 至 3 個工作日內），您可在會員帳戶中繳付年費。', later: '您的申請已送出。秘書處批准會籍後（一般於 1 至 3 個工作日內），您可在會員帳戶中繳付年費。', btn: '提交並登記輪候名單', btn0: null };
  function done(extra){ form.style.display='none'; var st=document.querySelector('.steps'); if (st) st.style.display='none'; var dn=document.querySelector('[data-done]'); if (extra){ var p=document.createElement('p'); p.className='pay-note'; p.textContent=extra; var h=dn.querySelector('h2'); h.parentNode.insertBefore(p, h.nextSibling); } dn.classList.add('on'); dn.focus(); window.scrollTo({top:0, behavior:'smooth'}); }
  try { var paid = new URLSearchParams(location.search).get('paid'); if (paid === 'success' || paid === 'cancel') { setTimeout(function(){ done(paid === 'success' ? PAY.paid : PAY.cancel); }, 0); } } catch(e){}

  var cur = 0;

  // a website already registered with CGBB by another member is refused before the application is sent (Chris, 8 Nov 2026)
  var TAKEN = LANG === 'en' ? 'This website is already registered with CGBB. If it belongs to your organisation, please contact secretariat@cgbb.org.'
    : HANS ? '此网站已在品信会登记。如网站属于贵机构，请联系 secretariat@cgbb.org。' : '此網站已在品信會登記。如網站屬於貴機構，請聯絡 secretariat@cgbb.org。';
  var site = form.querySelector('input[name="Website"]'), siteErr = site && site.closest('.q').querySelector('.err');
  var siteErrText = siteErr ? siteErr.textContent : '';
  function siteTaken(on){ if (!site) return; site.setCustomValidity(on ? TAKEN : ''); if (siteErr) siteErr.textContent = on ? TAKEN : siteErrText; site.closest('.q').classList.toggle('bad', !!on);
    if (on) { site.closest('.q').scrollIntoView({behavior:'smooth', block:'center'}); } }
  function checkSite(){ if (!site || !site.value.trim()) return; var em = form.querySelector('input[name="Email"]');
    fetch('https://api.cgbb.org/api/members/domain-check?d=' + encodeURIComponent(site.value.trim()) + '&email=' + encodeURIComponent(em ? em.value.trim() : ''))
      .then(function(r){ return r.json(); }).then(function(j){ if (j && j.registered) siteTaken(true); }).catch(function(){}); }
  if (site) { site.addEventListener('input', function(){ if (site.validationMessage === TAKEN) siteTaken(false); }); site.addEventListener('blur', checkSite); }

  // Applying for an organisation or as an individual (Chris, 18 Nov 2026: a member did not want to join in her company's name).
  // Individuals: company and job title are optional and no website is asked for.
  function catVal(){ var r = form.querySelector('input[name="Membership Category"]:checked'); return r ? r.value : (cat ? cat.value : ''); }
  function isOrg(){ var v = catVal(); return !v ? true : /Organizational|Corporate|Institutional/.test(v); }
  function syncCat(){ var ind = !isOrg();
    [].forEach.call(form.querySelectorAll('.q-cat .cat'), function(c){ var r = c.querySelector('input'); c.classList.toggle('on', !!(r && r.checked)); });
    [['Organization Name','ind-opt'],['Website','ind-hide']].forEach(function(p){ var el = form.querySelector('[name="'+p[0]+'"]'); if (!el) return; var q = el.closest('.q');
      el.required = !ind; q.classList.toggle(p[1], ind); if (ind) { q.classList.remove('bad'); if (p[1]==='ind-hide') { el.value=''; el.setCustomValidity(''); } } });
    // individuals: free membership only (no Advanced), and the newsletter is part of the membership (ticked, can be unticked)
    var pl = form.querySelector('.q-plan'), fr = form.querySelector('[data-plan="free"]'), nl = form.querySelector('[name="Email Updates"]'), nn = form.querySelector('[data-nlind]');
    if (pl) pl.classList.toggle('ind-hide', ind);
    // public member directory: organisations only (Chris, 22 Dec 2026)
    var dq = form.querySelector('.q-dir'); if (dq) { dq.classList.toggle('ind-hide', ind); var dc = dq.querySelector('input'); if (dc && ind) dc.checked = false; }
    if (ind && fr && !fr.checked) { fr.checked = true; fr.dispatchEvent(new Event('change', {bubbles:true})); }
    if (nn) nn.hidden = !ind;
    [].forEach.call(document.querySelectorAll('[data-orgonly]'), function(x){ x.hidden = ind; });
    if (nl && ind && !nl.dataset.indSet) { nl.checked = true; nl.dataset.indSet = '1'; }
    if (nl && !ind) delete nl.dataset.indSet; }
  function active(){ return steps.filter(function(s){ var k=s.dataset.step; if(k==='individual') return !isOrg(); if(k==='organization') return isOrg(); return true; }); }
  function show(i){
    var list = active(); cur = Math.max(0, Math.min(i, list.length-1));
    steps.forEach(function(s){ s.classList.toggle('on', s===list[cur]); s.disabled = list.indexOf(s) < 0; });
    prog.forEach(function(p){ var s = form.querySelector('[data-step="'+p.dataset.for+'"]'); var idx = list.indexOf(s);
      p.classList.toggle('skip', idx < 0); p.classList.toggle('on', idx === cur); p.classList.toggle('done', idx > -1 && idx < cur); });
    var n=1; prog.forEach(function(p){ if(!p.classList.contains('skip')) p.querySelector('.n').textContent = n++; });
    back.style.visibility = cur ? 'visible' : 'hidden';
    next.style.display = cur < list.length-1 ? '' : 'none';
    submit.style.display = cur === list.length-1 ? '' : 'none';
    if (window.CGBBTS) window.CGBBTS.scan();
  }
  function syncOther(){
    form.querySelectorAll('[data-other-for]').forEach(function(box){ var sel=document.getElementById(box.dataset.otherFor); var on=/^Other/.test(sel.value); box.classList.toggle('on', on); box.querySelector('input').required = on; });
    form.querySelectorAll('[data-other-group]').forEach(function(box){ var g=document.getElementById(box.dataset.otherGroup); var on=[].some.call(g.querySelectorAll('input[type=checkbox]'), function(c){ return c.checked && /^Other/.test(c.value); }); box.classList.toggle('on', on); box.querySelector('input').required = on; });
  }
  function fixUrl(el){ var v = el.value.trim(); if (v && !/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^\/+/, ''); el.value = v;
    // the website must look like one ("none", "没有" and company names are refused)
    var h = ''; try { h = v ? new URL(v).hostname : ''; } catch(e){} var ok = !v || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z][a-z0-9-]+$/i.test(h);
    var er = el.closest('.q') && el.closest('.q').querySelector('[data-urlerr]'); if (er) { if (!er.dataset.t) er.dataset.t = er.textContent; }
    if (el.validationMessage && !er) return; if (er) { if (!ok) { el.setCustomValidity(er.dataset.urlerr); er.textContent = er.dataset.urlerr; } else if (el.validationMessage === er.dataset.urlerr) { el.setCustomValidity(''); er.textContent = er.dataset.t; } } }
  form.addEventListener('blur', function(e){ if (e.target.matches && e.target.matches('[data-url]')) fixUrl(e.target); }, true);
  function validStep(step){
    step.querySelectorAll('[data-url]').forEach(fixUrl);
    var ok = true, first = null;
    step.querySelectorAll('.q').forEach(function(q){
      var bad = false;
      if (q.dataset.group){ if (q.dataset.required && !q.querySelector('.opts input:checked')) bad = true; }
      else if (q.dataset.radio){ if (!q.querySelector('input:checked')) bad = true; }
      q.querySelectorAll('input:not([type=checkbox]):not([type=radio]),select,textarea').forEach(function(el){ if (el.offsetParent !== null || el.closest('.other.on')) { if (!el.checkValidity()) bad = true; } });
      q.classList.toggle('bad', bad);
      if (bad){ ok = false; first = first || q; }
    });
    if (first){ var f = first.querySelector('input,select,textarea'); first.scrollIntoView({behavior:'smooth', block:'center'}); if (f) setTimeout(function(){ f.focus({preventScroll:true}); }, 300); }
    return ok;
  }
  function collect(){
    var data = {};
    active().forEach(function(step){
      step.querySelectorAll('.q').forEach(function(q){
        if (q.dataset.group){ var v=[].map.call(q.querySelectorAll('.opts input:checked'), function(c){ return c.value; }); if (v.length) data[q.dataset.group] = v.join('; '); }
        if (q.dataset.radio){ var c=q.querySelector('input:checked'); if (c) data[q.dataset.radio] = c.value; }
        q.querySelectorAll('[data-key]').forEach(function(el){ if (el.value.trim() && (el.offsetParent !== null || !el.closest('.other'))) data[el.dataset.key] = el.value.trim(); });
      });
    });
    return data;
  }
  function save(){
    try {
      var all = {}; form.querySelectorAll('input,select,textarea').forEach(function(el){ if (!el.name || el.name==='botcheck' || /^cf-turnstile/.test(el.name)) return; if (el.type==='checkbox'||el.type==='radio'){ all[el.name]=all[el.name]||[]; if (el.checked) all[el.name].push(el.value); } else all[el.name]=el.value; });
      localStorage.setItem(KEY, JSON.stringify(all)); savedEl.innerHTML = SAVED;
    } catch(e){}
  }
  function restore(){
    try {
      var all = JSON.parse(localStorage.getItem(KEY)||'null'); if (!all) return;
      form.querySelectorAll('input,select,textarea').forEach(function(el){ if (!(el.name in all)) return; var v=all[el.name]; if (el.type==='checkbox'||el.type==='radio') el.checked = v.indexOf(el.value) > -1; else el.value = v; });
    } catch(e){}
  }
  var SAVED = (document.documentElement.lang==='en'?'Progress saved on this device':/Hans/.test(document.documentElement.lang)?'进度已保存在此设备':'進度已保存在此裝置');

  form.querySelectorAll('textarea[maxlength]').forEach(function(t){ var c=form.querySelector('[data-count-for="'+t.id+'"]'); var u=function(){ c.textContent = t.value.length+' / '+t.maxLength; }; t.addEventListener('input', u); u(); });
  form.addEventListener('change', function(e){ syncOther(); if (e.target===cat) show(cur); if (e.target.name==='Membership Category') syncCat(); var q=e.target.closest('.q'); if (q) q.classList.remove('bad'); save(); });
  form.addEventListener('input', function(e){ var q=e.target.closest('.q'); if (q && q.classList.contains('bad')) validStep(q.parentNode) ; save(); });
  next.addEventListener('click', function(){ if (validStep(active()[cur])) { show(cur+1); window.scrollTo({top: form.offsetTop - 120, behavior:'smooth'}); } });
  back.addEventListener('click', function(){ show(cur-1); window.scrollTo({top: form.offsetTop - 120, behavior:'smooth'}); });
  form.addEventListener('submit', function(e){
    e.preventDefault(); fail.classList.remove('on'); botFail.classList.remove('on');
    if (!validStep(active()[cur])) return;
    if (form.botcheck.checked) return;
    var d = collect();
    var name = [d['First Name'], d['Last Name']].filter(Boolean).join(' ');
    var payload = Object.assign({ access_key: ACCESS_KEY, subject: 'New CGBB membership application: ' + name + (d['Organization Name'] ? ', ' + d['Organization Name'] : '') + ' (' + (d['Membership'] || (isOrg() ? 'Organizational' : 'Individual')) + ')', from_name: 'cgbb.org membership form', replyto: d['Email'], 'Page language': document.documentElement.lang }, d);
    if (!ACCESS_KEY) { fail.classList.add('on'); return; }
    submit.disabled = true; botFail.classList.remove('on');
    // 1) register the applicant as a member (Turnstile bot check), 2) send the application email to the Secretariat
    fetch('https://api.cgbb.org/api/members/register', {method:'POST', credentials:'include', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email: d['Email'], name: name, org: d['Organization Name'] || d['Current Organization'] || '', category: isOrg() ? 'Organizational' : 'Individual', lang: document.documentElement.lang, app: d, newsletter: !!(d['Email Updates'] && String(d['Email Updates']).length), directory: isOrg() && !!(d['Public Directory'] && String(d['Public Directory']).length), ref: (function(){try{var r=(new URLSearchParams(location.search).get('ref')||'');if(r)sessionStorage.setItem('cgbb_ref',r);return r||sessionStorage.getItem('cgbb_ref')||''}catch(e){return ''}})(), turnstileToken: TS.token(form)})})
      .then(function(r){ return r.json(); }).catch(function(){ return {}; })
      .then(function(rj){
        TS.reset(form);
        if (rj && rj.error === 'bot_check') { var e = new Error('bot'); e.bot = true; throw e; }
        if (rj && rj.error === 'domain_registered') { siteTaken(true); var t = new Error('taken'); t.taken = true; throw t; }
        return fetch('https://api.web3forms.com/submit', { method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body: JSON.stringify(payload) });
      })
      .then(function(r){ return r.json(); })
      .then(function(j){ if (!j.success) throw new Error(j.message||'failed'); try{ localStorage.removeItem(KEY); }catch(e){}
        // Advanced membership is not open yet: the applicant joins the waiting list, no payment (Chris, 9 Nov 2026)
        if (/^Advanced/.test(d['Membership'] || '')) { done(PAY.wait); return; }
        done(''); })
      .catch(function(e){ if (!(e && e.taken)) (e && e.bot ? botFail : fail).classList.add('on'); submit.disabled = false; });
  });

  (function(){
    var sel = form.querySelector('[data-countries]'); if (!sel) return;
    var codes = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ');
    var hans = /Hans/.test(document.documentElement.lang), enOnly = document.documentElement.lang === 'en';
    var fixed = hans ? { CN: ['China','中国'], HK: ['Hong Kong','香港'], MO: ['Macao','澳门'], TW: ['Taiwan','台湾'] } : { CN: ['China','中國'], HK: ['Hong Kong','香港'], MO: ['Macao','澳門'], TW: ['Taiwan','臺灣'] };
    var en = null, zh = null; try { en = new Intl.DisplayNames(['en'], {type:'region'}); zh = new Intl.DisplayNames([hans ? 'zh-Hans' : 'zh-Hant-HK'], {type:'region'}); } catch(e){}
    var pinned = ['CN','HK','MO','TW'];
    var list = codes.filter(function(c){ return pinned.indexOf(c) < 0; }).map(function(c){ var n = fixed[c] || [en ? en.of(c) : c, zh ? zh.of(c) : '']; return n[1] && n[1] !== n[0] ? n[0] + ' / ' + n[1] : n[0]; });
    list.sort(function(a,b){ return a.localeCompare(b, 'en'); });
    list.push(hans ? 'Other / 其他' : 'Other / 其他');
    // China, Hong Kong, Macao and Taiwan are pinned at the top (once only)
    var top = ['CN','HK','MO','TW'].map(function(c){ return fixed[c][0] + ' / ' + fixed[c][1]; });
    var g1 = document.createElement('optgroup'); g1.label = '\u00a0'; top.forEach(function(v){ var o = document.createElement('option'); o.value = v; o.textContent = enOnly ? v.split(' / ')[0] : (v.split(' / ')[1] || v); g1.appendChild(o); }); sel.appendChild(g1);
    var g2 = document.createElement('optgroup'); g2.label = 'A–Z'; list.forEach(function(v){ var o = document.createElement('option'); o.value = v; o.textContent = enOnly ? v.split(' / ')[0] : (v.split(' / ')[1] || v); g2.appendChild(o); }); sel.appendChild(g2);
  })();
  restore();
  (function(){
    var radios = [].slice.call(form.querySelectorAll('[data-plan]')); if (!radios.length) return;
    var note = form.querySelector('[data-adv-note]');
    try { var q = new URLSearchParams(location.search).get('plan'); if (q) radios.forEach(function(r){ r.checked = r.dataset.plan === q; }); } catch(e){}
    function sync(){ var c = radios.filter(function(r){ return r.checked; })[0]; if (PAY.btn0 === null) PAY.btn0 = submit.textContent; submit.textContent = c && c.dataset.plan === 'advanced' ? PAY.btn : PAY.btn0; radios.forEach(function(r){ r.closest('.pl').classList.toggle('on', r.checked); }); if (note) note.hidden = !(c && c.dataset.plan === 'advanced'); }
    // phones: Basic (free) is chosen to start with, so there is one tap fewer; the applicant can still change it
    try { if (window.matchMedia && matchMedia('(max-width:640px)').matches && !radios.some(function(r){ return r.checked; })) radios.forEach(function(r){ if (r.dataset.plan === 'free') r.checked = true; }); } catch(e){}
    radios.forEach(function(r){ r.addEventListener('change', sync); }); sync();
  })();
  syncOther(); syncCat(); show(0);
})();

// Homepage start box (23 Dec 2026): carry the website and work email into the form, then forget them.
(function(){try{var v=JSON.parse(sessionStorage.getItem('cgbb_start')||'null');if(!v)return;sessionStorage.removeItem('cgbb_start');var f=document.querySelector('form.app');if(!f)return;var w=f.querySelector('[name="Website"]'),e=f.querySelector('[name="Email"]');if(w&&v.w&&!w.value)w.value=v.w;if(e&&v.e&&!e.value)e.value=v.e;if(v.w){var o=f.querySelector('[data-cat="org"]');if(o&&!f.querySelector('[name="Membership Category"]:checked')){o.checked=true;o.dispatchEvent(new Event('change',{bubbles:true}))}}}catch(x){}})();

// /apply/?as=individual (home page link) opens the form for a person
(function(){if(!/[?&]as=individual/.test(location.search))return;var r=document.querySelector('form.app [data-cat="ind"]');if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}})();
