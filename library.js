(function(){
'use strict';
var D=window.DT,esc=D.esc,bi=D.bi;
var DB=null,LIB=null,Q='',F='all',BK=null;
function lib(){var s=D.S();s.extra=s.extra||{};s.extra.lib=s.extra.lib||{folders:[],items:[]};return s.extra.lib;}
function db(){if(DB)return DB;DB=new Promise(function(res,rej){var r=indexedDB.open('digital-tutor-lib',1);r.onupgradeneeded=function(){r.result.createObjectStore('pdf');};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};});return DB;}
function putPdf(id,file){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction('pdf','readwrite');t.objectStore('pdf').put(file,id);t.oncomplete=res;t.onerror=function(){rej(t.error);};});});}
function getPdf(id){return db().then(function(d){return new Promise(function(res,rej){var q=d.transaction('pdf').objectStore('pdf').get(id);q.onsuccess=function(){res(q.result);};q.onerror=function(){rej(q.error);};});});}
function delPdf(id){return db().then(function(d){d.transaction('pdf','readwrite').objectStore('pdf').delete(id);});}
function safeUrl(u){if(!u)return null;try{var x=new URL(u,location.href);return /^https?:$/.test(x.protocol)?x.href:null;}catch(e){return null;}}
var HAVE={};
function keys(){return db().then(function(d){return new Promise(function(res){var q=d.transaction('pdf').objectStore('pdf').getAllKeys();q.onsuccess=function(){res(q.result||[]);};q.onerror=function(){res([]);};});}).catch(function(){return [];});}
function render(){return Promise.all([D.fetchJSON('data/books.json'),keys()]).then(function(r){LIB=r[0];HAVE={};r[1].forEach(function(k){HAVE[k]=1;});draw();});}
function draw(){
  var L=lib(),q=Q.trim().toLowerCase();
  var items=L.items.filter(function(i){return (F==='all'||i.folder===F)&&(!q||(i.title+' '+(i.note||'')+' '+(i.url||'')).toLowerCase().indexOf(q)>-1);});
  var h='<div class="wrap lib"><h1>'+bi('المكتبة','Library')+'</h1>';
  h+='<div class="panel notice">'+bi('الملفات تُحفظ على هذا الجهاز فقط ولا تدخل في النسخ الاحتياطي (لأنها كبيرة). الروابط والبطاقات تدخل فيه.','PDFs are stored on this device only and are not in the backup file (they can be large). Links and cards are in the backup.')+'</div>';
  h+='<div class="panel"><div class="row"><input id="lq" class="grow" type="search" placeholder="بحث في المكتبة · Search the library" value="'+esc(Q)+'"><span class="badge">'+L.items.length+'</span></div>'+
   '<div class="row"><button class="bt-b'+(F==='all'?' on':'')+'" data-f="all"><span lang="ar" dir="rtl">الكل</span><small>All</small></button>'+L.folders.map(function(f){return '<button class="bt-b'+(F===f.id?' on':'')+'" data-f="'+f.id+'">'+esc(f.name)+'</button>';}).join('')+
   '<button class="bt-b" data-l="folder"><span lang="ar" dir="rtl">إضافة مجلد</span><small>Add folder</small></button>'+(F!=='all'?'<button class="bt-b" data-l="delfolder"><span lang="ar" dir="rtl">حذف المجلد</span><small>Delete folder</small></button>':'')+'</div>'+
   '<div class="row"><button class="bt-b" data-l="pdf"><span lang="ar" dir="rtl">إضافة PDF</span><small>Add PDF</small></button><button class="bt-b" data-l="site"><span lang="ar" dir="rtl">إضافة موقع</span><small>Add site</small></button><button class="bt-b" data-l="card"><span lang="ar" dir="rtl">إضافة بطاقة</span><small>Add card</small></button><input type="file" id="lpdf" accept="application/pdf,.pdf" hidden><input type="file" id="lbk" hidden></div></div>';
  h+='<div class="libgrid">'+(items.length?items.map(function(i){
    var t={pdf:['PDF','book'],site:['موقع · Site','books'],card:['بطاقة · Card','pencil']}[i.kind];
    return '<div class="libcard"><div class="row"><span class="ic">'+({pdf:'📖',site:'📚',card:'🖍️'}[i.kind])+'</span><b class="grow" dir="auto">'+esc(i.title)+'</b></div><div class="muted small">'+t[0]+(i.folder?' · '+esc((L.folders.filter(function(f){return f.id===i.folder;})[0]||{}).name||''):'')+'</div>'+
     (i.note?'<p dir="auto" class="small">'+esc(i.note)+'</p>':'')+
     '<div class="row">'+(i.kind==='pdf'?'<button class="bt-b" data-open="'+i.id+'"><span lang="ar" dir="rtl">فتح</span><small>Open</small></button>':'')+(i.kind==='site'&&safeUrl(i.url)?'<a class="bt-b" href="'+esc(safeUrl(i.url))+'" target="_blank" rel="noopener noreferrer"><span lang="ar" dir="rtl">فتح</span><small>Open</small></a>':'')+
     (L.folders.length?'<select data-mv="'+i.id+'" aria-label="folder"><option value="">—</option>'+L.folders.map(function(f){return '<option value="'+f.id+'"'+(i.folder===f.id?' selected':'')+'>'+esc(f.name)+'</option>';}).join('')+'</select>':'')+
     '<button class="bt-b" data-del="'+i.id+'"><span lang="ar" dir="rtl">حذف</span><small>Delete</small></button></div></div>';}).join(''):'<p class="muted">'+(L.items.length?'لا نتائج · No results':'المكتبة فارغة. أضف ملفًا أو موقعًا أو بطاقة. · The library is empty. Add a PDF, a site or a card.')+'</p>')+'</div>';
  var bq=q,bk=LIB.books.filter(function(b){return !bq||(b.title+' '+b.author+' '+b.language+' '+b.licence).toLowerCase().indexOf(bq)>-1;});
  h+='<h2>'+bi('الكتب','Books')+'</h2><div class="panel notice" dir="ltr"><b>How to add a book</b><ol class="small"><li><b>On this device only:</b> press <i>Add file</i> on a title below and pick the file. It is stored in this browser and does not travel with the backup or the site.</li><li><b>For everyone who opens the site:</b> put the file in the <code>books/</code> folder, then in <code>data/books.json</code> set <code>"file": "name.pdf"</code> on that title, or add a new entry (title, author, language, size, licence, source, file). Upload the folder again to the host.</li></ol><p class="small" dir="rtl" lang="ar">لإضافة كتاب على هذا الجهاز فقط: اضغط «إضافة ملف» على الكتاب واختر الملف. وللجميع: ضع الملف في مجلد books وسجّله في data/books.json.</p></div>';
  h+='<p class="muted small" dir="ltr">'+esc(LIB.note)+' ('+bk.length+')</p><div class="libgrid">'+bk.map(function(b){
    var dev=!!HAVE['book:'+b.id],href=b.file?'books/'+encodeURI(b.file):(!dev?safeUrl(b.url||''):null);
    return '<div class="libcard"><b dir="auto">'+esc(b.title)+'</b><div dir="ltr" class="small">'+esc(b.author)+' · '+esc(b.language)+(b.size?' · '+esc(b.size):'')+'</div><p class="small" dir="ltr"><b>Licence:</b> '+esc(b.licence||'not recorded')+'</p>'+(b.checked?'<p class="muted small" dir="ltr">'+esc(b.checked)+'</p>':'')+(!b.file&&!b.url&&!dev?'<p class="muted small" dir="ltr">'+esc(b.note||'No file yet.')+'</p>':'')+
     '<div class="row">'+(href?'<a class="bt-b" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer"><span lang="ar" dir="rtl">فتح</span><small>Open</small></a>':'')+(dev?'<button class="bt-b" data-bopen="'+b.id+'"><span lang="ar" dir="rtl">فتح</span><small>Open</small></button><button class="bt-b" data-bdl="'+b.id+'"><span lang="ar" dir="rtl">تنزيل</span><small>Download</small></button><button class="bt-b" data-brm="'+b.id+'"><span lang="ar" dir="rtl">إزالة الملف</span><small>Remove file</small></button>':'')+(b.file?'<a class="bt-b" href="'+esc(href)+'" download><span lang="ar" dir="rtl">تنزيل</span><small>Download</small></a>':'')+
     (!b.file&&!dev?'<button class="bt-b" data-badd="'+b.id+'"><span lang="ar" dir="rtl">إضافة ملف</span><small>Add file</small></button>':'')+(safeUrl(b.source||'')?'<a class="bt-b" href="'+esc(safeUrl(b.source))+'" target="_blank" rel="noopener noreferrer"><span lang="ar" dir="rtl">المصدر</span><small>Source</small></a>':'')+'</div></div>';}).join('')+'</div>';
  D.app.innerHTML=h;
  var inp=document.getElementById('lq');inp.oninput=function(){Q=inp.value;var p=inp.selectionStart;draw();var n=document.getElementById('lq');n.focus();n.setSelectionRange(p,p);};
  D.app.onclick=function(e){var t=e.target,b;
    if(b=t.closest('[data-f]')){F=b.dataset.f;return draw();}
    if(b=t.closest('[data-l]')){var a=b.dataset.l;
      if(a==='folder'){var n=prompt('اسم المجلد · Folder name');if(n&&n.trim()){var f={id:D.uid('fd'),name:n.trim()};L.folders.push(f);F=f.id;D.save();draw();}}
      if(a==='delfolder'){if(confirm('حذف المجلد؟ تبقى العناصر.\nDelete the folder? Items stay.')){L.folders=L.folders.filter(function(f){return f.id!==F;});L.items.forEach(function(i){if(i.folder===F)i.folder='';});F='all';D.save();draw();}}
      if(a==='pdf')document.getElementById('lpdf').click();
      if(a==='site'){var u=prompt('الرابط · URL (https://…)');if(!u)return;var su=safeUrl(u.trim());if(!su){alert('رابط غير صالح · Invalid URL (http or https only)');return;}var tt=prompt('العنوان · Title',new URL(su).hostname);L.items.push({id:D.uid('li'),kind:'site',title:(tt||su).trim(),url:su,note:'',folder:F==='all'?'':F});D.save();draw();}
      if(a==='card'){var ct=prompt('عنوان البطاقة · Card title');if(!ct)return;var cn=prompt('المحتوى · Text','');L.items.push({id:D.uid('li'),kind:'card',title:ct.trim(),note:(cn||'').trim(),folder:F==='all'?'':F});D.save();draw();}
      return;}
    if(b=t.closest('[data-badd]')){BK=b.dataset.badd;return document.getElementById('lbk').click();}
    if(b=t.closest('[data-bopen]')||(t.closest('[data-bdl]'))){var dl=t.closest('[data-bdl]'),id=(b&&b.dataset.bopen)||dl.dataset.bdl;var w2=dl?null:window.open('','_blank');return getPdf('book:'+id).then(function(f){if(!f){if(w2)w2.close();return;}var u=URL.createObjectURL(f);if(dl){var a=document.createElement('a');a.href=u;a.download=f.name||id;document.body.appendChild(a);a.click();a.remove();}else if(w2)w2.location=u;else location.href=u;});}
    if(b=t.closest('[data-brm]')){if(confirm('إزالة الملف من هذا الجهاز؟\nRemove the file from this device?'))delPdf('book:'+b.dataset.brm).then(function(){delete HAVE['book:'+b.dataset.brm];draw();});return;}
    if(b=t.closest('[data-open]')){var w=window.open('','_blank');return getPdf(b.dataset.open).then(function(f){if(!f){if(w)w.close();alert('الملف غير موجود على هذا الجهاز · File not found on this device');return;}var u=URL.createObjectURL(f);if(w)w.location=u;else location.href=u;});}
    if(b=t.closest('[data-del]')){var it=L.items.filter(function(i){return i.id===b.dataset.del;})[0];if(it&&confirm('حذف «'+it.title+'»؟\nDelete this item?')){L.items=L.items.filter(function(i){return i!==it;});if(it.kind==='pdf')delPdf(it.id);D.save();draw();}}
  };
  D.app.onchange=function(e){var t=e.target;
    if(t.dataset.mv!==undefined){var it=L.items.filter(function(i){return i.id===t.dataset.mv;})[0];if(it){it.folder=t.value;D.save();draw();}}
    if(t.id==='lbk'&&t.files[0]&&BK){var bf=t.files[0],bid=BK;BK=null;putPdf('book:'+bid,bf).then(function(){HAVE['book:'+bid]=1;draw();}).catch(function(){alert('تعذر حفظ الملف. · Could not store the file.');});return;}
    if(t.id==='lpdf'&&t.files[0]){var f=t.files[0],id=D.uid('li');putPdf(id,f).then(function(){L.items.push({id:id,kind:'pdf',title:f.name.replace(/\.pdf$/i,''),note:Math.round(f.size/1024)+' KB',folder:F==='all'?'':F});D.save();draw();}).catch(function(){alert('تعذر حفظ الملف على هذا الجهاز. · Could not store the file on this device.');});}
  };
}
window.DTLibrary={render:render};
})();
