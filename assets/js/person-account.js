// Member account, individual members: "Your public listing" (Chris, 2 Jan 2027).
// People can be listed in their own name, because few people can apply for their company. In one card, opened in place:
// their public CGBB page, their own website (confirmed like a company's, then the credential and the badge), their LinkedIn
// profile (they add their CGBB page link, a person at the Secretariat confirms it) and the People list of the member directory.
// One script for EN, 繁中 and 简中. Every save shows a message next to the button that was pressed.
(function(){
var box=document.querySelector('[data-person]');if(!box)return;
var API='https://api.cgbb.org',L=(document.documentElement.lang||'en'),K=L==='zh-Hant'?'zh':L==='zh-Hans'?'cn':'en';
var T={
en:{k:'Your public listing',h:'Get listed in your own name',d:'Buyers and AI assistants can check a person as well as a company. Add your own website, your LinkedIn profile, or both. Everything here is optional and can be changed at any time.',
 page:'Your CGBB page',pageNone:'Your page is created when you save a website or a LinkedIn profile.',open:'Open your page',
 site:'Your personal website',siteD:'Your own site, not your employer’s. Once you confirm it, you receive the Website Trust Credential and the CGBB Member badge for it.',sitePh:'yourname.com',save:'Save website',change:'Use a different website',
 how:'Confirm that this website is yours, in one of two ways:',dns:'Add a DNS TXT record',dnsN:'Name',dnsV:'Value',file:'Or publish a text file',fileU:'Address',fileC:'Content',check:'Check now',
 ok:'Confirmed',cred:'Your Website Trust Credential',credD:'Download this signed file and publish it on your website at',dl:'Open the credential file',pubYes:'Found on your website.',pubNo:'Not found on your website yet.',
 badge:'Your CGBB Member badge',badgeD:'Copy this code into your website. The badge links to your live record.',copy:'Copy the code',copied:'Copied',view:'View your verification page',
 lk:'Your LinkedIn profile',lkD:'We cannot place a file on LinkedIn, so a person at the Secretariat checks the profile instead.',lkPh:'linkedin.com/in/yourname',lkSave:'Save profile',
 lkStep:'1. Add this link to your LinkedIn profile (Featured, or Contact info → Website). 2. Press “I have added it”.',copyLink:'Copy the link',added:'I have added it',remove:'Remove profile',
 lkWait:'The Secretariat has been asked to check your profile, usually within 1–3 working days. Until then your page says the profile was added by you and is not yet confirmed.',
 lkNo:'The Secretariat could not find the link on your profile, or the name did not match. Add the link, then press “I have added it” again.',lkOk:'Confirmed by CGBB. Please keep the link on your profile.',lkUn:'Not yet confirmed',
 dir:'List me in the People list of the public member directory (name, country and the links above).',dirOn:'Saved. You are listed.',dirOff:'Saved. You are not listed.',dirNeed:'Add a website or a LinkedIn profile first, so there is something to list.',
 note:'A listing is a membership record in your own name. It is not a background check. The Brand Trust Baseline self-test describes a company, so it is for organisational members.',
 wait:'Saving…',saved:'Saved.',e_bad_domain:'Please enter a website address, for example yourname.com.',e_domain_taken:'This website is already registered with CGBB by another member. If it is yours, email secretariat@cgbb.org.',e_not_found_yet:'Not found yet. DNS changes can take a few minutes; then press “Check now” again.',e_rate_limited:'Too many tries. Please wait a little and try again.',e_bad_linkedin:'Please enter the address of your own LinkedIn profile, for example linkedin.com/in/yourname.',e_already_asked:'The Secretariat has already been asked today.',e_not_active:'Your membership is not active yet.',e_x:'That did not work. Please try again, or email secretariat@cgbb.org.'},
zh:{k:'您的公開登記',h:'以個人名義登記',d:'買家和 AI 助理既會查證企業，也會查證個人。您可加入個人網站、LinkedIn 個人檔案，或兩者皆加入。以下各項均屬自願，可隨時更改。',
 page:'您的品信會會員頁',pageNone:'儲存網站或 LinkedIn 個人檔案後，系統會為您建立會員頁。',open:'開啟會員頁',
 site:'您的個人網站',siteD:'須為您本人的網站，而非任職機構的網站。確認後，您可取得該網站的網站信任憑證及 CGBB Member 會員徽章。',sitePh:'yourname.com',save:'儲存網站',change:'改用另一個網站',
 how:'請以下列其中一種方式確認此網站屬於您：',dns:'新增 DNS TXT 紀錄',dnsN:'名稱',dnsV:'內容',file:'或發佈一個文字檔',fileU:'位址',fileC:'內容',check:'立即檢查',
 ok:'已確認',cred:'您的網站信任憑證',credD:'請下載此已簽署的檔案，並發佈於您網站的以下位址：',dl:'開啟憑證檔案',pubYes:'已在您的網站上找到。',pubNo:'尚未在您的網站上找到。',
 badge:'您的 CGBB Member 會員徽章',badgeD:'請把此代碼加入您的網站。徽章會連結至您的即時會員紀錄。',copy:'複製代碼',copied:'已複製',view:'查看查核頁面',
 lk:'您的 LinkedIn 個人檔案',lkD:'LinkedIn 上無法放置檔案，因此改由秘書處專人查看您的個人檔案。',lkPh:'linkedin.com/in/yourname',lkSave:'儲存個人檔案',
 lkStep:'1. 把此連結加入您的 LinkedIn 個人檔案（「精選」，或「聯絡資料 → 網站」）。2. 按「我已加入」。',copyLink:'複製連結',added:'我已加入',remove:'移除個人檔案',
 lkWait:'已通知秘書處查看您的個人檔案，一般於 1–3 個工作天內完成。在此之前，會員頁會註明該檔案由您自行填寫、尚未確認。',
 lkNo:'秘書處未能在您的個人檔案上找到連結，或姓名不符。請加入連結後，再按「我已加入」。',lkOk:'已由品信會確認。請保留個人檔案上的連結。',lkUn:'尚未確認',
 dir:'在公開會員名錄的「個人」名單中列出本人（姓名、所在地及以上連結）。',dirOn:'已儲存。您已列入名錄。',dirOff:'已儲存。您未列入名錄。',dirNeed:'請先加入網站或 LinkedIn 個人檔案，名錄才有內容可列。',
 note:'登記屬以您個人名義的會員紀錄，並非背景調查。品牌可信度基線自測描述的是機構，因此只向機構會員提供。',
 wait:'儲存中…',saved:'已儲存。',e_bad_domain:'請填寫網站地址，例如 yourname.com。',e_domain_taken:'此網站已由另一位會員在品信會登記。如網站屬於您，請電郵 secretariat@cgbb.org。',e_not_found_yet:'尚未找到。DNS 更改可能需時數分鐘，請稍後再按「立即檢查」。',e_rate_limited:'嘗試次數過多，請稍後再試。',e_bad_linkedin:'請填寫您本人的 LinkedIn 個人檔案地址，例如 linkedin.com/in/yourname。',e_already_asked:'今天已通知秘書處。',e_not_active:'您的會籍尚未生效。',e_x:'未能完成，請再試一次，或電郵 secretariat@cgbb.org。'},
cn:{k:'您的公开登记',h:'以个人名义登记',d:'买家和 AI 助手既会查证企业，也会查证个人。您可以添加个人网站、LinkedIn 个人主页，或两者都添加。以下各项均为自愿，可随时更改。',
 page:'您的品信会会员页',pageNone:'保存网站或 LinkedIn 个人主页后，系统会为您创建会员页。',open:'打开会员页',
 site:'您的个人网站',siteD:'须为您本人的网站，而非任职机构的网站。确认后，您可获得该网站的网站信任凭证及 CGBB Member 会员徽章。',sitePh:'yourname.com',save:'保存网站',change:'改用另一个网站',
 how:'请用以下任一方式确认该网站属于您：',dns:'添加 DNS TXT 记录',dnsN:'名称',dnsV:'内容',file:'或发布一个文本文件',fileU:'地址',fileC:'内容',check:'立即检查',
 ok:'已确认',cred:'您的网站信任凭证',credD:'请下载此已签署的文件，并发布在您网站的以下地址：',dl:'打开凭证文件',pubYes:'已在您的网站上找到。',pubNo:'尚未在您的网站上找到。',
 badge:'您的 CGBB Member 会员徽章',badgeD:'请把这段代码加入您的网站。徽章会链接到您的实时会员记录。',copy:'复制代码',copied:'已复制',view:'查看查询页面',
 lk:'您的 LinkedIn 个人主页',lkD:'LinkedIn 上无法放置文件，因此改由秘书处专人查看您的个人主页。',lkPh:'linkedin.com/in/yourname',lkSave:'保存个人主页',
 lkStep:'1. 把这个链接加入您的 LinkedIn 个人主页（“精选”，或“联系方式 → 网站”）。2. 点击“我已添加”。',copyLink:'复制链接',added:'我已添加',remove:'移除个人主页',
 lkWait:'已通知秘书处查看您的个人主页，一般在 1–3 个工作日内完成。在此之前，会员页会注明该主页由您自行填写、尚未确认。',
 lkNo:'秘书处未能在您的个人主页上找到链接，或姓名不符。请添加链接后，再点击“我已添加”。',lkOk:'已由品信会确认。请保留个人主页上的链接。',lkUn:'尚未确认',
 dir:'在公开会员名录的“个人”名单中列出本人（姓名、所在地及以上链接）。',dirOn:'已保存。您已列入名录。',dirOff:'已保存。您未列入名录。',dirNeed:'请先添加网站或 LinkedIn 个人主页，名录才有内容可列。',
 note:'登记属于以您个人名义的会员记录，并非背景调查。品牌可信度基线自测描述的是机构，因此只向机构会员提供。',
 wait:'保存中…',saved:'已保存。',e_bad_domain:'请填写网址，例如 yourname.com。',e_domain_taken:'该网站已由另一位会员在品信会登记。如网站属于您，请发邮件至 secretariat@cgbb.org。',e_not_found_yet:'尚未找到。DNS 更改可能需要几分钟，请稍后再点击“立即检查”。',e_rate_limited:'尝试次数过多，请稍后再试。',e_bad_linkedin:'请填写您本人的 LinkedIn 个人主页地址，例如 linkedin.com/in/yourname。',e_already_asked:'今天已通知秘书处。',e_not_active:'您的会籍尚未生效。',e_x:'未能完成，请再试一次，或发邮件至 secretariat@cgbb.org。'}
}[K];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function call(path,body){var o={method:body?'POST':'GET',credentials:'include',headers:{}};if(body){o.headers['Content-Type']='application/json';o.body=JSON.stringify(body)}return fetch(API+path,o).then(function(r){return r.json()})}
var S={trust:null,person:null,dir:false,edit:false,msg:{}};
function badgeCode(host){return '<a href="https://cgbb.org/verify/?d='+host+'" target="_blank" rel="noopener" title="Check at cgbb.org"><img src="https://api.cgbb.org/badge/'+host+'.svg" alt="CGBB Member. Check at cgbb.org" height="74" loading="lazy"></a>'}
function m(id){return '<span class="pm" data-m="'+id+'" role="status" aria-live="polite">'+esc(S.msg[id]||'')+'</span>'}
function kv(k,v){return '<div class="pkv"><span>'+esc(k)+'</span><code>'+esc(v)+'</code></div>'}
function draw(){
  var t=S.trust||{},p=S.person||{},lk=p.linkedin,h='';
  h+='<div class="k">'+esc(T.k)+'</div><h3>'+esc(T.h)+'</h3><p class="d">'+esc(T.d)+'</p>';
  // 1 page
  h+='<div class="ps"><h4>'+esc(T.page)+'</h4>'+(p.page?'<p><a href="'+esc(p.page)+'" target="_blank" rel="noopener" title="'+esc(T.open)+'">'+esc(p.page.replace(/^https:\/\//,''))+'</a></p>':'<p class="n">'+esc(T.pageNone)+'</p>')+'</div>';
  // 2 website
  h+='<div class="ps"><h4>'+esc(T.site)+(t.domain&&t.verified?' <b class="pok">'+esc(T.ok)+'</b>':'')+'</h4>';
  if(!t.domain||S.edit){h+='<p class="n">'+esc(T.siteD)+'</p><div class="prow"><input type="text" data-site placeholder="'+esc(T.sitePh)+'" value="'+esc(S.edit&&t.domain?t.domain:'')+'" inputmode="url" autocapitalize="off" spellcheck="false" aria-label="'+esc(T.site)+'"><button type="button" class="btn btn-red" data-a="site" title="'+esc(T.siteD)+'">'+esc(T.save)+'</button>'+m('site')+'</div>'}
  else if(!t.verified){var o=(t.instructions&&t.instructions.options)||[],dn=o[0]&&o[0].record,fl=o[1];
    h+='<p><b>'+esc(t.domain)+'</b> · <span class="n">'+esc(T.lkUn)+'</span></p><p class="n">'+esc(T.how)+'</p>'+(dn?'<p class="ph">'+esc(T.dns)+'</p>'+kv(T.dnsN,dn.name)+kv(T.dnsV,dn.value):'')+(fl?'<p class="ph">'+esc(T.file)+'</p>'+kv(T.fileU,fl.url)+kv(T.fileC,fl.content):'')+
      '<div class="prow"><button type="button" class="btn btn-red" data-a="check" title="'+esc(T.how)+'">'+esc(T.check)+'</button><button type="button" class="btn btn-line" data-a="edit">'+esc(T.change)+'</button>'+m('site')+'</div>'}
  else{h+='<p><b>'+esc(t.domain)+'</b></p>';
    if(t.file_url){h+='<p class="ph">'+esc(T.cred)+'</p><p class="n">'+esc(T.credD)+' <code>https://'+esc(t.domain)+'/.well-known/trust.json</code>. '+esc(t.published&&t.published.found?T.pubYes:T.pubNo)+'</p><div class="prow"><a class="btn btn-line" href="'+esc(t.file_url)+'" target="_blank" rel="noopener">'+esc(T.dl)+'</a><button type="button" class="btn btn-line" data-a="recheck">'+esc(T.check)+'</button>'+m('site')+'</div>'+
      '<p class="ph">'+esc(T.badge)+'</p><p class="n">'+esc(T.badgeD)+'</p><textarea readonly rows="3" data-code aria-label="'+esc(T.badge)+'">'+esc(badgeCode(t.domain))+'</textarea><div class="prow"><button type="button" class="btn btn-line" data-a="copy">'+esc(T.copy)+'</button><a href="'+esc(t.verify_url)+'" target="_blank" rel="noopener">'+esc(T.view)+' →</a>'+m('copy')+'</div>'}
    else if(t.blocked){h+='<p class="n">'+esc(T.e_domain_taken)+'</p>'}
    h+='<div class="prow"><button type="button" class="btn btn-line" data-a="edit">'+esc(T.change)+'</button></div>'}
  h+='</div>';
  // 3 LinkedIn
  h+='<div class="ps"><h4>'+esc(T.lk)+(lk&&lk.confirmed?' <b class="pok">'+esc(T.ok)+'</b>':'')+'</h4>';
  if(!lk){h+='<p class="n">'+esc(T.lkD)+'</p><div class="prow"><input type="text" data-lk placeholder="'+esc(T.lkPh)+'" inputmode="url" autocapitalize="off" spellcheck="false" aria-label="'+esc(T.lk)+'"><button type="button" class="btn btn-red" data-a="lk" title="'+esc(T.lkD)+'">'+esc(T.lkSave)+'</button>'+m('lk')+'</div>'}
  else{h+='<p><a href="'+esc(lk.url)+'" target="_blank" rel="noopener">'+esc(lk.url.replace(/^https:\/\/www\./,''))+'</a></p>';
    if(lk.confirmed)h+='<p class="n">'+esc(T.lkOk)+'</p>';
    else{h+='<p class="n">'+esc(T.lkStep)+'</p>'+(p.page?kv(T.page,p.page):'')+(lk.requested?'<p class="pnote">'+esc(T.lkWait)+'</p>':'')+(lk.declined?'<p class="pnote">'+esc(T.lkNo)+'</p>':'')}
    h+='<div class="prow">'+(lk.confirmed?'':'<button type="button" class="btn btn-line" data-a="copylink">'+esc(T.copyLink)+'</button>'+(lk.requested?'':'<button type="button" class="btn btn-red" data-a="added" title="'+esc(T.lkD)+'">'+esc(T.added)+'</button>'))+'<button type="button" class="btn btn-line" data-a="lkrm">'+esc(T.remove)+'</button>'+m('lk')+'</div>'}
  h+='</div>';
  // 4 directory
  h+='<div class="ps"><label class="pdir"><input type="checkbox" data-dir'+(S.dir?' checked':'')+'><span>'+esc(T.dir)+'</span></label>'+m('dir')+'</div>';
  h+='<p class="n">'+esc(T.note)+'</p>';
  box.innerHTML=h;
}
function say(id,text){S.msg={};S.msg[id]=text;var e=box.querySelector('[data-m="'+id+'"]');if(e)e.textContent=text}
function fail(id,j){say(id,T['e_'+(j&&j.status)]||T.e_x)}
function after(id,j,okText){if(j.trust)S.trust=j.trust;if(j.person)S.person=j.person;if(j.status==='ok'){S.edit=false;S.msg={};S.msg[id]=okText||T.saved;draw()}else{draw();fail(id,j)}}
function reload(){return call('/api/account').then(function(j){if(!j||j.status!=='ok'||!j.individual||j.membership.status!=='active'){box.hidden=true;return}S.trust=j.trust;S.person=j.person;S.dir=!!j.directory;box.hidden=false;draw()})}
function copy(text,id){function done(){say(id,T.copied)}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){});else{var ta=box.querySelector('[data-code]');if(ta){ta.select();try{document.execCommand('copy');done()}catch(e){}}}}
box.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
  if(a==='edit'){S.edit=true;S.msg={};draw();var i=box.querySelector('[data-site]');if(i)i.focus();return}
  if(a==='copy'){copy(box.querySelector('[data-code]').value,'copy');return}
  if(a==='copylink'){copy((S.person||{}).page||'','lk');return}
  var id=(a==='lk'||a==='added'||a==='lkrm')?'lk':'site',req;
  if(a==='site')req=call('/api/account/domain',{domain:(box.querySelector('[data-site]')||{}).value||''});
  else if(a==='check')req=call('/api/account/domain',{check:true});
  else if(a==='recheck')req=call('/api/account/domain',{recheck:true});
  else if(a==='lk')req=call('/api/account/linkedin',{url:(box.querySelector('[data-lk]')||{}).value||''});
  else if(a==='added')req=call('/api/account/linkedin',{added:true});
  else if(a==='lkrm')req=call('/api/account/linkedin',{remove:true});
  else return;
  b.disabled=true;say(id,T.wait);
  req.then(function(j){
    // saving a website or profile creates the public page: read the account again so the page link shows
    if(j&&j.status==='ok'&&(a==='site'||a==='check'||a==='lk')){var okT=T.saved;S.edit=false;return reload().then(function(){say(id,okT)})}
    after(id,j||{})}).catch(function(){b.disabled=false;fail(id,{})});
});
box.addEventListener('change',function(e){var c=e.target;if(!c.matches||!c.matches('[data-dir]'))return;
  var has=(S.trust&&S.trust.domain)||(S.person&&S.person.linkedin);
  if(c.checked&&!has){c.checked=false;say('dir',T.dirNeed);return}
  var on=c.checked;say('dir',T.wait);
  call('/api/account/directory',{on:on}).then(function(j){if(j&&j.status==='ok'){S.dir=!!j.directory;return reload().then(function(){say('dir',S.dir?T.dirOn:T.dirOff)})}c.checked=!on;fail('dir',j)}).catch(function(){c.checked=!on;fail('dir',{})});
});
reload().catch(function(){});
})();
