(function(){
'use strict';
var D=window.DT,esc=D.esc;
var W=1000,H=640;
var PAL_DAY=[['#14213d','كحلي','Navy'],['#111827','أسود','Black'],['#dc2626','أحمر','Red'],['#2563eb','أزرق','Blue'],['#16a34a','أخضر','Green'],['#7c3aed','بنفسجي','Purple'],['#ea580c','برتقالي','Orange'],['#b45309','ذهبي داكن','Dark Gold'],
['#0c3d22','أخضر الزمرد','Deep Green'],['#a8781f','ذهبي','Gold'],['#be185d','وردي غامق','Magenta'],['#0891b2','تركوازي','Teal'],['#65a30d','ليموني','Lime'],['#6b7280','رمادي','Gray'],['#92400e','بني','Brown'],['#e11d48','قرمزي','Rose'],
['#fecaca','وردي فاتح','Pastel Red'],['#fed7aa','خوخي','Pastel Orange'],['#fde68a','أصفر فاتح','Pastel Yellow'],['#bbf7d0','أخضر فاتح','Pastel Green'],['#bae6fd','أزرق فاتح','Pastel Blue'],['#ddd6fe','بنفسجي فاتح','Pastel Purple'],['#fbcfe8','زهري فاتح','Pastel Pink'],['#e5e7eb','رمادي فاتح','Pastel Gray'],
['#fff200','هايلايتر أصفر','Highlighter Yellow'],['#ff7ad9','هايلايتر وردي','Highlighter Pink'],['#5eead4','هايلايتر أخضر مائي','Highlighter Aqua'],['#a3e635','هايلايتر ليموني','Highlighter Lime']];
var PAL_NIGHT=[['#f8fafc','أبيض طباشيري','Chalk White'],['#facc15','أصفر ذهبي','Gold'],['#38bdf8','سماوي مضيء','Sky Blue'],['#4ade80','أخضر فاتح','Mint'],['#fb7185','وردي مرجاني','Coral'],['#c084fc','بنفسجي ناعم','Lavender'],['#fb923c','برتقالي دافئ','Peach'],['#94a3b8','رمادي فاتح','Light Gray'],
['#fef3c7','كريمي طباشيري','Cream Chalk'],['#fcd34d','عسلي','Honey'],['#f472b6','وردي','Pink'],['#22d3ee','سماوي','Cyan'],['#a3e635','ليموني','Lime'],['#d1d5db','فضي','Silver'],['#d6a77a','بني فاتح','Tan'],['#f43f5e','أحمر وردي','Rose'],
['#fecdd3','وردي باهت','Soft Red'],['#fed7aa','خوخي باهت','Soft Orange'],['#fef08a','أصفر باهت','Soft Yellow'],['#bbf7d0','أخضر باهت','Soft Green'],['#bfdbfe','أزرق باهت','Soft Blue'],['#e9d5ff','بنفسجي باهت','Soft Purple'],['#fbcfe8','زهري باهت','Soft Pink'],['#f1f5f9','أبيض ناعم','Soft White'],
['#fde047','هايلايتر أصفر','Highlighter Yellow'],['#f0abfc','هايلايتر وردي','Highlighter Pink'],['#2dd4bf','هايلايتر أخضر مائي','Highlighter Aqua'],['#bef264','هايلايتر ليموني','Highlighter Lime']];
var PAL_GROUPS=[['أساسية','Core',0,8],['إضافية','More',8,16],['فاتحة','Pastel',16,24],['هايلايتر','Highlighter',24,28]];
var WIDTHS=[[3,'رفيع','Thin'],[6,'متوسط','Medium'],[11,'عريض','Thick'],[18,'عريض جدًا','Extra thick']];
var SIZES=[[26,'صغير','Small'],[36,'متوسط','Medium'],[48,'كبير','Large'],[64,'عنوان','Title']];
var PAGES={day:['نهاري','Day','#ffffff'],night:['ليلي','Night','#15242b'],cream:['كريمي','Cream','#fdf6e3']};
var LAYOUTS={plain:['سادة','Plain'],grid:['مربعات','Grid'],lined:['أسطر','Lined'],dotted:['نقاط','Dotted']};
var NOTE={yellow:'#fef08a',mint:'#bbf7d0',sky:'#bae6fd',pink:'#fbcfe8',lavender:'#e9d5ff'};
var STK=[['تشجيع وتقييم','Praise & feedback',['⭐','🏆','🏅','👑','💎','🔥','✨','✓']],['شرح وتنبيه','Teaching & callouts',['🎯','🚩','⚡','📖','🖍️','🗣️','🚨','🛡️']]];
var T={tool:'pen',color:null,width:6,size:36,sel:null,cur:null,undo:[],redo:[],focus:false,stk:false,drag:null,note:'yellow'};
function boards(){var s=D.S();s.extra=s.extra||{};if(!s.extra.boards||!s.extra.boards.length){s.extra.boards=[mk('السبورة الأولى')];s.extra.boardId=s.extra.boards[0].id;}return s.extra.boards;}
function mk(name){return {id:D.uid('wb'),name:name,pageColor:'cream',pageLayout:'lined',objs:[],createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};}
function cur(){var b=boards(),id=D.S().extra.boardId;return b.filter(function(x){return x.id===id;})[0]||b[0];}
function night(){return cur().pageColor==='night';}
function col(){return T.color||(night()?PAL_NIGHT[0][0]:PAL_DAY[0][0]);}
function recolor(b,wasNight){
  var from=wasNight?PAL_NIGHT:PAL_DAY,to=wasNight?PAL_DAY:PAL_NIGHT;
  function m(c){for(var i=0;i<from.length;i++)if(from[i][0]===c)return to[i][0];return c;}
  b.objs.forEach(function(o){if(o.color&&o.t!=='note')o.color=m(o.color);});
}
function snap(){var b=cur();T.undo.push(JSON.stringify(b.objs));if(T.undo.length>40)T.undo.shift();T.redo=[];}
function commit(){cur().updatedAt=new Date().toISOString();D.save();}
function ico(k){return window.ico(k);}
function render(){
  var b=cur();T.sel=null;T.undo=[];T.redo=[];
  draw();
}
function bgCss(b){
  var n=b.pageColor,c=PAGES[n][2],l=b.pageLayout,line=n==='night'?'rgba(255,255,255,.09)':n==='cream'?'#e3d4b4':'#dbe6f4';
  var st='background-color:'+c+';';
  if(l==='grid')st+='background-image:linear-gradient('+line+' 1.2px,transparent 1.2px),linear-gradient(90deg,'+line+' 1.2px,transparent 1.2px);background-size:40px 40px;';
  if(l==='lined')st+='background-image:linear-gradient(transparent 46.6px,'+line+' 48px);background-size:100% 48px;background-position:0 8px;';
  if(l==='dotted')st+='background-image:radial-gradient('+(n==='night'?'rgba(255,255,255,.18)':n==='cream'?'#d6c5a0':'#cbd5e1')+' 2px,transparent 2.5px);background-size:34px 34px;background-position:15px 15px;';
  return st;
}
function objHtml(o){
  var sel=T.sel===o.id?' sel':'';
  if(o.t==='text')return '<div class="bo btxt'+sel+'" data-id="'+o.id+'" style="left:'+o.x+'px;top:'+o.y+'px;font-size:'+o.size+'px;color:'+o.color+'">'+esc(o.text).replace(/\n/g,'<br>')+'</div>';
  if(o.t==='image')return '<img class="bo bpic'+sel+'" data-id="'+o.id+'" src="'+o.src+'" style="left:'+o.x+'px;top:'+o.y+'px;width:'+o.w+'px;height:'+o.h+'px" alt="">'+(T.sel===o.id?'<span class="rz" data-rz="'+o.id+'" style="left:'+(o.x+o.w-14)+'px;top:'+(o.y+o.h-14)+'px"></span>':'');
  if(o.t==='sticker')return '<div class="bo bstk'+sel+'" data-id="'+o.id+'" style="left:'+o.x+'px;top:'+o.y+'px;width:'+o.w+'px;height:'+o.h+'px;color:'+o.color+';font-size:'+o.w+'px">'+ico(o.k)+'</div>'+(T.sel===o.id?'<span class="rz" data-rz="'+o.id+'" style="left:'+(o.x+o.w-14)+'px;top:'+(o.y+o.h-14)+'px"></span>':'');
  if(o.t==='note')return '<div class="bo bnote'+sel+'" data-id="'+o.id+'" style="left:'+o.x+'px;top:'+o.y+'px;width:'+o.w+'px;height:'+o.h+'px;background:'+NOTE[o.c]+'">'+(o.text?esc(o.text).replace(/\n/g,'<br>'):'<i>اضغط مرتين للكتابة · Double-click to write</i>')+'</div>'+(T.sel===o.id?'<span class="rz" data-rz="'+o.id+'" style="left:'+(o.x+o.w-14)+'px;top:'+(o.y+o.h-14)+'px"></span>':'');
  return '';
}
function svgObj(o){
  var sel=T.sel===o.id?' sel':'',a='data-id="'+o.id+'"',d='';
  if(o.t==='stroke'){d='M'+o.pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}).join('L');if(o.pts.length===1)d+='l.1 0';}
  if(o.t==='line')d='M'+o.x1+' '+o.y1+'L'+o.x2+' '+o.y2;
  if(d)return '<path '+a+' class="so'+sel+'" d="'+d+'" fill="none" stroke="'+o.color+'" stroke-width="'+(o.hl?o.w*2.5:o.w)+'" stroke-linecap="round" stroke-linejoin="round" '+(o.hl?'opacity=".38" ':'')+'/><path '+a+' d="'+d+'" fill="none" stroke="transparent" stroke-width="'+Math.max(24,o.w+14)+'" stroke-linecap="round" class="hit"/>';
  if(o.t==='circle'){var cx=(o.x1+o.x2)/2,cy=(o.y1+o.y2)/2,rx=Math.abs(o.x2-o.x1)/2,ry=Math.abs(o.y2-o.y1)/2;return '<ellipse '+a+' class="so'+sel+'" cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+o.color+'" fill-opacity=".12" stroke="'+o.color+'" stroke-width="'+o.w+'"/>';}
  if(o.t==='rect'){return '<rect '+a+' class="so'+sel+'" x="'+Math.min(o.x1,o.x2)+'" y="'+Math.min(o.y1,o.y2)+'" width="'+Math.abs(o.x2-o.x1)+'" height="'+Math.abs(o.y2-o.y1)+'" rx="6" fill="'+o.color+'" fill-opacity=".12" stroke="'+o.color+'" stroke-width="'+o.w+'"/>';}
  return '';
}
function stageHtml(b){
  // layer order = array order; svg shapes below DOM objects (acceptable simplification)
  return '<svg class="bsvg" viewBox="0 0 '+W+' '+H+'" id="bsvg">'+b.objs.map(svgObj).join('')+'<g id="live"></g></svg>'+b.objs.map(objHtml).join('');
}
function chk(sel,v,e,txt){return '<button class="bt-b'+(sel?' on':'')+'" '+e+' title="'+txt[1]+'"><span lang="ar" dir="rtl">'+txt[0]+'</span><small>'+txt[1]+'</small></button>';}
function draw(keepScroll){
  var b=cur(),bs=boards(),pal=night()?PAL_NIGHT:PAL_DAY,c=col();
  var tools=[['select','تحريك','Move'],['pen','قلم','Pen'],['hl','تحديد','Highlight'],['line','خط','Line'],['circle','دائرة','Circle'],['rect','مستطيل','Rectangle'],['text','نص','Text'],['eraser','ممحاة','Eraser']];
  var h='<div class="wrap board'+(T.focus?' focus':'')+'">';
  h+='<div class="panel btop"><div class="row"><select id="bsel" aria-label="boards">'+bs.map(function(x){return '<option value="'+x.id+'"'+(x.id===b.id?' selected':'')+'>'+esc(x.name)+' · '+x.objs.length+'</option>';}).join('')+'</select>'+
   '<button class="bt-b" data-b="new"><span lang="ar" dir="rtl">سبورة جديدة</span><small>New board</small></button><button class="bt-b" data-b="ren"><span lang="ar" dir="rtl">تغيير الاسم</span><small>Rename</small></button><button class="bt-b" data-b="dup"><span lang="ar" dir="rtl">نسخ</span><small>Duplicate</small></button><button class="bt-b" data-b="del"><span lang="ar" dir="rtl">حذف</span><small>Delete</small></button>'+
   '<button class="bt-b" data-b="tab"><span lang="ar" dir="rtl">تبويب جديد</span><small>New tab</small></button><button class="bt-b" data-b="png"><span lang="ar" dir="rtl">تحميل PNG</span><small>Export PNG</small></button><button class="bt-b" data-b="focus"><span lang="ar" dir="rtl">'+(T.focus?'إنهاء التركيز':'ملء الشاشة')+'</span><small>'+(T.focus?'Exit focus':'Fullscreen')+'</small></button></div></div>';
  h+='<div class="panel btools"><div class="row">'+tools.map(function(t){return '<button class="bt-b'+(T.tool===t[0]?' on':'')+'" data-tool="'+t[0]+'"><span lang="ar" dir="rtl">'+t[1]+'</span><small>'+t[2]+'</small></button>';}).join('')+
   '<button class="bt-b" data-b="img"><span lang="ar" dir="rtl">صورة</span><small>Image</small></button><button class="bt-b'+(T.stk?' on':'')+'" data-b="stk"><span lang="ar" dir="rtl">ملصقات</span><small>Stickers</small></button><button class="bt-b" data-b="note"><span lang="ar" dir="rtl">ملاحظة</span><small>Sticky note</small></button><input type="file" id="bimg" accept="image/*" hidden></div>';
  if(T.stk)h+='<div class="stkbox">'+STK.map(function(g){return '<div class="muted small"><span lang="ar" dir="rtl">'+g[0]+'</span> · '+g[1]+'</div><div class="row">'+g[2].map(function(k){return '<button class="stk" data-stk="'+STK.indexOf(g)+'-'+g[2].indexOf(k)+'" aria-label="sticker">'+ico(k)+'</button>';}).join('')+'</div>';}).join('')+'</div>';
  h+='<div class="row"><span class="bsw">'+PAL_GROUPS.map(function(g){return '<span class="pg"><small><span lang="ar" dir="rtl">'+g[0]+'</span> · '+g[1]+'</small><span class="pr">'+pal.slice(g[2],g[3]).map(function(p){return '<button class="cdot'+(p[0]===c?' on':'')+'" data-c="'+p[0]+'" style="background:'+p[0]+'" title="'+p[2]+'" aria-label="'+p[2]+'"></button>';}).join('')+'</span></span>';}).join('')+'</span>'+
   '<label class="sm">سُمك القلم · Width<select id="bw">'+WIDTHS.map(function(w){return '<option value="'+w[0]+'"'+(T.width===w[0]?' selected':'')+'>'+w[1]+' · '+w[2]+'</option>';}).join('')+'</select></label>'+
   '<label class="sm">حجم الخط · Font<select id="bsz">'+SIZES.map(function(w){return '<option value="'+w[0]+'"'+(T.size===w[0]?' selected':'')+'>'+w[1]+' · '+w[2]+'</option>';}).join('')+'</select></label></div>';
  h+='<div class="row"><label class="sm">لون الصفحة · Page<select id="bpc">'+Object.keys(PAGES).map(function(k){return '<option value="'+k+'"'+(b.pageColor===k?' selected':'')+'>'+PAGES[k][0]+' · '+PAGES[k][1]+'</option>';}).join('')+'</select></label>'+
   '<label class="sm">التخطيط · Layout<select id="bpl">'+Object.keys(LAYOUTS).map(function(k){return '<option value="'+k+'"'+(b.pageLayout===k?' selected':'')+'>'+LAYOUTS[k][0]+' · '+LAYOUTS[k][1]+'</option>';}).join('')+'</select></label>'+
   '<button class="bt-b" data-b="undo"'+(T.undo.length?'':' disabled')+'><span lang="ar" dir="rtl">تراجع</span><small>Undo</small></button><button class="bt-b" data-b="redo"'+(T.redo.length?'':' disabled')+'><span lang="ar" dir="rtl">إعادة</span><small>Redo</small></button><button class="bt-b" data-b="clear"><span lang="ar" dir="rtl">مسح الكل</span><small>Clear all</small></button></div>';
  if(T.sel){var so=b.objs.filter(function(o){return o.id===T.sel;})[0];h+='<div class="row selbar"><b class="small">العنصر المحدد · Selected</b><button class="bt-b" data-b="front"><span lang="ar" dir="rtl">للمقدمة</span><small>Front</small></button><button class="bt-b" data-b="fwd"><span lang="ar" dir="rtl">خطوة للأمام</span><small>Forward</small></button><button class="bt-b" data-b="bwd"><span lang="ar" dir="rtl">خطوة للخلف</span><small>Backward</small></button><button class="bt-b" data-b="back"><span lang="ar" dir="rtl">للخلف</span><small>Back</small></button>'+(so&&(so.color!==undefined&&so.t!=='note')?'<button class="bt-b" data-b="recolor"><span lang="ar" dir="rtl">لون الأداة الحالي</span><small>Use current colour</small></button>':'')+'<button class="bt-b" data-b="rm"><span lang="ar" dir="rtl">حذف العنصر</span><small>Delete</small></button></div>';}
  h+='</div>';
  h+='<div class="stagewrap" id="sw"><div class="stage" id="stage" style="width:'+W+'px;height:'+H+'px;'+bgCss(b)+'">'+stageHtml(b)+'</div></div>';
  h+='<p class="muted small">يُحفظ على هذا الجهاز ويدخل في النسخ الاحتياطي. · Saved on this device and included in the backup. Drag to draw; use Move to select, drag, resize (corner handle) or double-click text and notes to edit.</p></div>';
  D.app.innerHTML=h;fit();bind();
}
var K=1;
function fit(){var w=document.getElementById('sw'),s=document.getElementById('stage');if(!w)return;K=Math.min(1,w.clientWidth/W)||1;if(T.focus)K=Math.max(.2,Math.min(w.clientWidth/W,(window.innerHeight-160)/H));s.style.transform='scale('+K+')';s.style.transformOrigin='0 0';w.style.height=(H*K)+'px';w.style.width=(W*K)+'px';}
function pt(e){var r=document.getElementById('stage').getBoundingClientRect();return [Math.max(0,Math.min(W,(e.clientX-r.left)/K)),Math.max(0,Math.min(H,(e.clientY-r.top)/K))];}
function find(id){return cur().objs.filter(function(o){return o.id===id;})[0];}
function idAt(e){var el=document.elementFromPoint(e.clientX,e.clientY);el=el&&el.closest('[data-id]');return el?el.dataset.id:null;}
function eraseAt(e){var id=idAt(e);if(id&&find(id)){snap();var b=cur();b.objs=b.objs.filter(function(o){return o.id!==id;});commit();draw();}}
function liveDraw(o){var g=document.getElementById('live');g.innerHTML=svgObj(Object.assign({id:'live'},o));}
function addText(p){
  var txt=prompt('النص · Text');if(!txt)return;snap();cur().objs.push({id:D.uid('o'),t:'text',x:p[0],y:p[1],text:txt,size:T.size,color:col()});commit();draw();
}
function bind(){
  var A=D.app,st=document.getElementById('stage');
  A.onclick=function(e){
    var b=e.target.closest('[data-b]'),x;
    if(e.target.closest('[data-tool]')){T.tool=e.target.closest('[data-tool]').dataset.tool;T.sel=null;return draw();}
    if(x=e.target.closest('[data-c]')){T.color=x.dataset.c;return draw();}
    if(x=e.target.closest('[data-stk]')){snap();var bd=cur();bd.objs.push({id:D.uid('o'),t:'sticker',k:STK[+x.dataset.stk.split('-')[0]][2][+x.dataset.stk.split('-')[1]],x:420,y:240,w:90,h:90,color:night()?'#facc15':'#b45309'});T.stk=false;T.tool='select';T.sel=bd.objs[bd.objs.length-1].id;commit();return draw();}
    if(!b)return;var a=b.dataset.b,bd=cur();
    if(a==='undo'&&T.undo.length){T.redo.push(JSON.stringify(bd.objs));bd.objs=JSON.parse(T.undo.pop());T.sel=null;commit();return draw();}
    if(a==='redo'&&T.redo.length){T.undo.push(JSON.stringify(bd.objs));bd.objs=JSON.parse(T.redo.pop());T.sel=null;commit();return draw();}
    if(a==='clear'){if(bd.objs.length&&confirm('مسح السبورة بالكامل؟\nClear the entire board?')){snap();bd.objs=[];T.sel=null;commit();draw();}return;}
    if(a==='new'){var n=prompt('اسم السبورة · Board name','');if(n===null)return;var nb=mk(n.trim()||'سبورة '+(boards().length+1));nb.pageColor=bd.pageColor;nb.pageLayout=bd.pageLayout;boards().push(nb);D.S().extra.boardId=nb.id;D.save();return render();}
    if(a==='ren'){var rn=prompt('اسم السبورة · Board name',bd.name);if(rn&&rn.trim()){bd.name=rn.trim();commit();draw();}return;}
    if(a==='dup'){var cp=JSON.parse(JSON.stringify(bd));cp.id=D.uid('wb');cp.name=bd.name+' (نسخة)';boards().push(cp);D.S().extra.boardId=cp.id;D.save();return render();}
    if(a==='del'){if(confirm('حذف السبورة «'+bd.name+'» نهائيًا؟\nPermanently delete this board?')){var all=boards();all.splice(all.indexOf(bd),1);if(!all.length)all.push(mk('السبورة الأولى'));D.S().extra.boardId=all[0].id;D.save();render();}return;}
    if(a==='focus'){T.focus=!T.focus;return draw();}
    if(a==='stk'){T.stk=!T.stk;return draw();}
    if(a==='img')return document.getElementById('bimg').click();
    if(a==='note'){snap();var no={id:D.uid('o'),t:'note',x:380,y:200,w:220,h:160,c:T.note,text:''};bd.objs.push(no);T.note=['yellow','mint','sky','pink','lavender'][(['yellow','mint','sky','pink','lavender'].indexOf(T.note)+1)%5];T.tool='select';T.sel=no.id;commit();return draw();}
    if(a==='png')return exportPng();
    if(a==='tab'){window.open(location.href.split('#')[0]+'#/board?solo=1','_blank');return;}
    var ix=bd.objs.map(function(o){return o.id;}).indexOf(T.sel);
    if(a==='rm'&&ix>-1){snap();bd.objs.splice(ix,1);T.sel=null;commit();return draw();}
    if(ix>-1&&(a==='front'||a==='back'||a==='fwd'||a==='bwd')){snap();var o=bd.objs.splice(ix,1)[0];var ni=a==='front'?bd.objs.length:a==='back'?0:a==='fwd'?Math.min(ix+1,bd.objs.length):Math.max(ix-1,0);bd.objs.splice(ni,0,o);commit();return draw();}
    if(a==='recolor'&&ix>-1){snap();bd.objs[ix].color=col();commit();return draw();}
  };
  A.onchange=function(e){var t=e.target;
    if(t.id==='bsel'){D.S().extra.boardId=t.value;D.save();return render();}
    if(t.id==='bw'){T.width=+t.value;return;}
    if(t.id==='bsz'){T.size=+t.value;return;}
    if(t.id==='bpc'){var n0=night();cur().pageColor=t.value;if(night()!==n0){T.color=null;recolor(cur(),n0);}commit();return draw();}
    if(t.id==='bpl'){cur().pageLayout=t.value;commit();return draw();}
    if(t.id==='bimg'&&t.files[0])return addImage(t.files[0]);
  };
  A.ondblclick=function(e){var id=idAt(e);var o=id&&find(id);if(!o)return;
    if(o.t==='text'){var v=prompt('النص · Text',o.text);if(v!==null){snap();if(v==='')cur().objs=cur().objs.filter(function(x){return x!==o;});else o.text=v;commit();draw();}}
    if(o.t==='note'){var v2=prompt('الملاحظة · Note',o.text);if(v2!==null){snap();o.text=v2;commit();draw();}}};
  st.onpointerdown=function(e){
    var p=pt(e),tool=T.tool,bd=cur();
    var rz=e.target.closest&&e.target.closest('[data-rz]');
    if(rz){var ro=find(rz.dataset.rz);snap();T.drag={m:'rz',o:ro,p0:p,w:ro.w,h:ro.h};st.setPointerCapture(e.pointerId);e.preventDefault();return;}
    if(tool==='select'){var id=idAt(e);T.sel=id;if(id){var o=find(id);snap();T.drag={m:'mv',o:o,p0:p,orig:JSON.parse(JSON.stringify(o))};st.setPointerCapture(e.pointerId);document.getElementById('stage').innerHTML=stageHtml(cur());}else{draw();}e.preventDefault();return;}
    if(tool==='eraser'){T.drag={m:'er'};st.setPointerCapture(e.pointerId);eraseAt(e);e.preventDefault();return;}
    if(tool==='text'){addText(p);e.preventDefault();return;}
    if(tool==='pen'||tool==='hl'){T.drag={m:'draw',o:{t:'stroke',pts:[p],color:col(),w:T.width,hl:tool==='hl'}};}
    else T.drag={m:'shape',o:{t:tool,x1:p[0],y1:p[1],x2:p[0],y2:p[1],color:col(),w:T.width}};
    st.setPointerCapture(e.pointerId);liveDraw(T.drag.o);armSnap();e.preventDefault();
  };
  st.onpointermove=function(e){var d=T.drag;if(!d)return;var p=pt(e);
    if(d.m==='er'){eraseAt(e);return;}
    if(d.m==='draw'){d.snap=null;d.o.pts.push(p);liveDraw(d.o);armSnap();}
    else if(d.m==='shape'){d.o.x2=p[0];d.o.y2=p[1];liveDraw(d.o);}
    else if(d.m==='mv'){var dx=p[0]-d.p0[0],dy=p[1]-d.p0[1],o=d.o,g=d.orig;
      if(o.t==='stroke')o.pts=g.pts.map(function(q){return [q[0]+dx,q[1]+dy];});
      else if(o.x1!==undefined){o.x1=g.x1+dx;o.x2=g.x2+dx;o.y1=g.y1+dy;o.y2=g.y2+dy;}
      else{o.x=g.x+dx;o.y=g.y+dy;}
      var stg=document.getElementById('stage');stg.innerHTML=stageHtml(cur());}
    else if(d.m==='rz'){var o2=d.o;o2.w=Math.max(40,d.w+p[0]-d.p0[0]);o2.h=o2.t==='sticker'?o2.w:Math.max(40,d.h+p[1]-d.p0[1]);document.getElementById('stage').innerHTML=stageHtml(cur());}
  };
  st.onpointerup=st.onpointercancel=function(e){var d=T.drag;if(!d)return;T.drag=null;
    clearTimeout(snapT);if(d.m==='draw'&&d.snap)d.o=d.snap;
    if(d.m==='draw'||d.m==='shape'){var o=d.o;o.id=D.uid('o');if(o.t!=='stroke'&&Math.abs(o.x2-o.x1)<4&&Math.abs(o.y2-o.y1)<4){draw();return;}snap();cur().objs.push(o);commit();draw();}
    else if(d.m==='mv'||d.m==='rz'){commit();draw();}
  };
}
var snapT=null;
function armSnap(){clearTimeout(snapT);var d=T.drag;if(!d||d.m!=='draw'||d.o.hl)return;snapT=setTimeout(function(){var d2=T.drag;if(!d2||d2.m!=='draw')return;var sh=classify(d2.o);if(sh){d2.snap=sh;liveDraw(sh);}},650);}
function classify(o){
  var P=o.pts;if(P.length<8)return null;
  var xs=P.map(function(p){return p[0];}),ys=P.map(function(p){return p[1];});
  var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys),w=x1-x0,h=y1-y0,diag=Math.hypot(w,h);
  if(diag<30)return null;
  var a=P[0],z=P[P.length-1],L=Math.hypot(z[0]-a[0],z[1]-a[1]),base={color:o.color,w:o.w};
  if(L>0.6*diag){var dev=0;P.forEach(function(p){var d=Math.abs((z[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(z[1]-a[1]))/L;if(d>dev)dev=d;});if(dev<0.09*L)return Object.assign({t:'line',x1:a[0],y1:a[1],x2:z[0],y2:z[1]},base);return null;}
  if(L<0.3*diag&&w>25&&h>25){
    var cx=(x0+x1)/2,cy=(y0+y1)/2,rx=w/2,ry=h/2,ds=P.map(function(p){return Math.hypot((p[0]-cx)/rx,(p[1]-cy)/ry);}),mean=ds.reduce(function(s,v){return s+v;},0)/ds.length,sd=Math.sqrt(ds.reduce(function(s,v){return s+(v-mean)*(v-mean);},0)/ds.length);
    if(sd<0.12&&mean>.8)return Object.assign({t:'circle',x1:x0,y1:y0,x2:x1,y2:y1},base);
    var near=P.filter(function(p){return Math.max(Math.abs((p[0]-cx)/rx),Math.abs((p[1]-cy)/ry))>0.85;}).length/P.length;
    if(near>0.85)return Object.assign({t:'rect',x1:x0,y1:y0,x2:x1,y2:y1},base);
  }
  return null;
}
function addImage(f){
  var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
    var s=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    var src=c.toDataURL('image/jpeg',.82),w=Math.min(400,c.width),h=w*c.height/c.width;snap();var o={id:D.uid('o'),t:'image',src:src,x:300,y:150,w:w,h:h};cur().objs.push(o);T.sel=o.id;T.tool='select';commit();draw();};im.src=r.result;};r.readAsDataURL(f);
}
function exportPng(){
  var b=cur(),c=document.createElement('canvas');c.width=W*2;c.height=H*2;var x=c.getContext('2d');x.scale(2,2);
  x.fillStyle=PAGES[b.pageColor][2];x.fillRect(0,0,W,H);
  var line=b.pageColor==='night'?'rgba(255,255,255,.09)':b.pageColor==='cream'?'#e3d4b4':'#dbe6f4';x.strokeStyle=line;x.lineWidth=1.3;
  if(b.pageLayout==='grid'){for(var i=40;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke();}for(var j=40;j<H;j+=40){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke();}}
  if(b.pageLayout==='lined'){for(var k=56;k<H;k+=48){x.beginPath();x.moveTo(0,k);x.lineTo(W,k);x.stroke();}}
  if(b.pageLayout==='dotted'){x.fillStyle=line;for(var a=32;a<W;a+=34)for(var d=32;d<H;d+=34){x.beginPath();x.arc(a,d,2,0,7);x.fill();}}
  var pending=[];
  b.objs.forEach(function(o){
    x.save();x.lineCap='round';x.lineJoin='round';
    if(o.t==='stroke'||o.t==='line'){x.strokeStyle=o.color;x.lineWidth=o.hl?o.w*2.5:o.w;x.globalAlpha=o.hl?.38:1;x.beginPath();if(o.t==='line'){x.moveTo(o.x1,o.y1);x.lineTo(o.x2,o.y2);}else{o.pts.forEach(function(p,i){i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);});if(o.pts.length===1)x.lineTo(o.pts[0][0]+.1,o.pts[0][1]);}x.stroke();}
    if(o.t==='circle'||o.t==='rect'){x.strokeStyle=o.color;x.fillStyle=o.color;x.lineWidth=o.w;x.beginPath();if(o.t==='circle')x.ellipse((o.x1+o.x2)/2,(o.y1+o.y2)/2,Math.abs(o.x2-o.x1)/2,Math.abs(o.y2-o.y1)/2,0,0,7);else x.rect(Math.min(o.x1,o.x2),Math.min(o.y1,o.y2),Math.abs(o.x2-o.x1),Math.abs(o.y2-o.y1));x.globalAlpha=.12;x.fill();x.globalAlpha=1;x.stroke();}
    if(o.t==='text'){x.fillStyle=o.color;x.font=o.size+'px "DT Amiri",serif';x.textBaseline='top';x.direction='rtl';o.text.split('\n').forEach(function(l,i){x.fillText(l,o.x,o.y+i*o.size*1.3);});}
    if(o.t==='note'){x.fillStyle=NOTE[o.c];x.fillRect(o.x,o.y,o.w,o.h);x.fillStyle='#333';x.font='22px "DT Cairo",sans-serif';x.textBaseline='top';(o.text||'').split('\n').forEach(function(l,i){x.fillText(l,o.x+10,o.y+10+i*28,o.w-20);});}
    x.restore();
    if(o.t==='image'||o.t==='sticker')pending.push(new Promise(function(res){var im=new Image();im.onload=function(){x.drawImage(im,o.x,o.y,o.w,o.h);res();};im.onerror=res;
      if(o.t==='image')im.src=o.src;else{var sv=ico(o.k).replace(/currentColor/g,o.color).replace(/width="[^"]*" height="[^"]*"/,'width="'+o.w*2+'" height="'+o.h*2+'"').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv);}}));
  });
  Promise.all(pending).then(function(){c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='digital-tutor-board-'+new Date().toISOString().slice(0,10)+'.png';document.body.appendChild(a);a.click();a.remove();});});
}
window.addEventListener('resize',function(){fit();});
window.DTBoard={render:function(q){document.body.classList.toggle('solo',!!(q&&q.solo));D.setCleanup(function(){T.focus=false;clearTimeout(snapT);document.body.classList.remove('solo');});return render();}};
})();
