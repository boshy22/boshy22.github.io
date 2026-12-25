(()=>{
const base=pages.bank,ALL=[...CS213,...LOGIC,...STAT];let open=null,show=false,ans={},res='',end=0,tick;
const imgs=l=>l.map(src=>el('img',{src,loading:'lazy',alt:src,className:'um-pg'}));
const stop=()=>clearInterval(tick);
function view(v){
 if(open===null){let k=0;for(const [title,list] of [['امتحانات CS213 — OOP',CS213],['امتحانات Logic Design',LOGIC],['امتحانات الإحصاء 2',STAT]]){v.append(el('h3',{textContent:title}),el('div',{className:'um-row'},list.map(x=>{const i=k++;return btn(x.name,()=>{open=i;show=!x.q.length;ans={};res='';end=0;render()})})))}return}
 const x=ALL[open],clock=el('b',{className:'um-clock'});
 const grade=()=>{stop();const s=[...x.key].filter((k,i)=>ans[i]===k).length;res=`النتيجة ${s}/40 — ${s*2.5}%`;show=true;end=0;if(Object.keys(ans).length>=20)umAward(x.name);write('um-exams',[...read('um-exams',[]),{date:day(),score:s,of:40,pct:s*2.5,exam:x.name}]);render()};
 v.append(el('div',{className:'um-row'},btn('رجوع',()=>{stop();open=null;end=0;render()}),x.mins&&!res?btn(end?'المؤقت شغال':`ابدأ مؤقت ${x.mins} دقيقة`,()=>{if(!end){end=Date.now()+x.mins*6e4;render()}}):null,clock),el('h3',{dir:'auto',textContent:x.name}),...imgs(x.q));
 if(x.key){v.append(el('section',{className:'card um-q'},el('p',{textContent:'ورقة الإجابة'}),el('div',{dir:'ltr'},[...x.key].map((k,i)=>el('div',{className:'um-grid'},el('b',{textContent:(i+1)+'. '}),[...'abcde'].map(c=>btn(c,()=>{if(res)return;ans[i]=c;const r=event.target.parentNode;r.querySelectorAll('button').forEach(b=>b.className=b.textContent===c?'on':'')},ans[i]===c?'on':'')),res?el('span',{textContent:ans[i]===k?' ✓':' ✗ '+k}):null))),res?el('b',{textContent:res}):btn('تسليم',()=>{if(confirm(`فاضل ${40-Object.keys(ans).length} من غير إجابة. تسلّم؟`))grade()},'um-b')))}
 if((!x.key&&x.q.length&&x.a.length)||res)v.append(btn(show?'اخفي الحل':'اظهر الحل',()=>{show=!show;render()},'um-b'));
 if(!x.a.length&&!x.key)v.append(el('p',{textContent:'الحل غير متاح للامتحان ده.'}));
 if(!x.key)v.append(umDone().includes(x.name)?el('p',{textContent:'✓ متسجل كامتحان محلول'}):btn('خلصت حل الامتحان ده (+50 XP)',()=>{if(confirm('متأكد إنك حليته؟ النقاط بتتحسب مرة واحدة.')){umAward(x.name);render()}},'um-b'));
 if(show)v.append(...(x.note?[el('p',{textContent:x.note})]:[]),...imgs(x.a));
 stop();if(end){const f=()=>{const s=Math.max(0,Math.round((end-Date.now())/1000));clock.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;if(!s){stop();x.key?grade():alert('الوقت خلص')}};f();tick=setInterval(f,1000)}
}
pages.bank=(v,...r)=>{base(v,...r);if(!window.umTab)return;const box=el('div');v.children[0].after(box);view(box);if(open!==null)[...v.children].slice(2).forEach(c=>c.hidden=true)};
render();
})();
