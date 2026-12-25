const umDone=()=>{try{return JSON.parse(localStorage.getItem('um-done')||'[]')}catch(e){return []}};
function umAward(name){const a=umDone();if(a.includes(name))return;localStorage.setItem('um-done',JSON.stringify([...a,name]));mark(true)}
(()=>{
const A=(a,e)=>lg()?e:a;
I.bank=['بنك الأسئلة والتدريبات','Question Bank & Practice'];
for(const id of ['sheets','quiz']){const i=NAV.findIndex(x=>x[0]===id);if(i>-1)NAV.splice(i,1)}
const oldBank=pages.bank,oldQuiz=pages.quiz;let set='Final Spring 2021',tab=0,run=null,f={q:'',type:'',top:''};
const hello=()=>A('أهلاً، ','Welcome, ');
const field=(l,n)=>el('label',{className:'um-f'},l,n);
const sel=(o,v)=>{const s=el('select',{},o.map(([value,textContent])=>el('option',{value,textContent})));s.value=v||o[0][0];return s};
function profile(edit){
 const n=el('input',{required:true,value:pref.name||''}),fa=el('input',{required:true,value:pref.father||''}),
 y=sel([['1','الأولى'],['2','التانية'],['3','التالتة'],['4','الرابعة']],pref.year);
 const d=el('dialog',{className:'um-d'});
 const form=el('form',{},el('h2',{textContent:'أهلاً بيك في اتعلم بمزاج'}),field('الاسم الأول',n),field('اسم الأب',fa),field('السنة الدراسية',y),el('button',{className:'um-b',textContent:edit?'حفظ':'يلا نبدأ'}),edit?btn('إلغاء',()=>d.remove()):null);
 form.onsubmit=e=>{e.preventDefault();if(!n.value.trim()||!fa.value.trim())return;Object.assign(pref,{name:n.value.trim(),father:fa.value.trim(),year:y.value});savePref();d.remove();render()};
 d.append(form);d.oncancel=e=>{if(!edit)e.preventDefault()};document.body.append(d);d.showModal();
}
const oldShell=shell;
shell=p=>{oldShell(p);$('#hello').textContent=hello();
 const m=$('#mode'),label=pref.theme==='dark'?A('الوضع الفاتح','Light mode'):A('الوضع الداكن','Dark mode');m.title=label;m.setAttribute('aria-label',label);
m.onclick=()=>{pref.theme=pref.theme==='dark'?'light':'dark';savePref();render()};};
const hist=()=>read('um-exams',[]);
function card(x,extra){return el('article',{className:'card um-q'},el('small',{textContent:`سؤال ${x.number}${x.status?' · محتاج مراجعة':''}${TOPICS.w[x.id]>=0?' · '+TOPICS.names[3][TOPICS.w[x.id]]:''}`}),el('p',{dir:'auto',textContent:x.text}),extra)}
function bankList(v){
 const list=el('div'),s=el('input',{type:'search',placeholder:'ابحث في أسئلة الويب',value:f.q}),ty=sel([['','كل الأنواع'],['MCQ','MCQ'],['True/False','True/False']],f.type);
 const tp=sel([['',A('كل المواضيع (تقريبي)','All topics (approx.)')],...TOPICS.names[3].map((n,i)=>[String(i),n])],f.top);
 const draw=()=>{f={q:s.value,type:ty.value,top:tp.value};const r=WEBQ.filter(x=>(!f.type||x.type===f.type)&&(f.top===''||TOPICS.w[x.id]===+f.top)&&(x.text+x.options.join(' ')).toLowerCase().includes(f.q.toLowerCase()));
  const one=x=>card(x,el('details',{},el('summary',{textContent:'الاختيارات والإجابة'}),el('ol',{type:'A',dir:'auto'},x.options.map(o=>el('li',{textContent:o}))),el('p',{textContent:x.answer===null?'التصحيح غير متاح':'الإجابة (حل غير رسمي): '+x.options[x.answer]+(x.note?' — '+x.note:'')})));list.replaceChildren(el('p',{textContent:r.length+' سؤال'}),...[...new Set(r.map(x=>x.exam))].map(n=>{const q=r.filter(x=>x.exam===n);return el('details',{className:'card um-q',open:!!(f.q||f.type||f.top)},el('summary',{textContent:`${n} — ${q.length} سؤال (Web_Technology_Exams.pdf)`}),q.map(one))}))};
 s.oninput=ty.onchange=tp.onchange=draw;v.append(el('h3',{textContent:'Web Technology — Final 2021 + Midterm 2026'}),el('div',{className:'um-row'},s,ty,tp),list);draw();
}
function exam(v){
 const Z=WEBQ.filter(x=>x.exam===set);
 if(!run){v.append(el('section',{className:'card um-q'},el('h3',{textContent:'اختبار Web Technology'}),el('div',{className:'um-row'},[...new Set(WEBQ.map(x=>x.exam))].map(n=>btn(n,()=>{set=n;render()},n===set?'um-b':''))),el('p',{textContent:'اختار وتنقّل براحتك، ومفيش مؤقت لأن مدة الامتحان مش معروفة. التصحيح على حل غير رسمي.'}),btn('ابدأ الاختبار',()=>{run={i:0,a:{},m:{},done:false};render()},'um-b'),...hist().slice(-5).reverse().map(h=>el('p',{textContent:`${h.date}: ${h.score}/${h.of} (${h.pct}%)`}))));return}
 const graded=Z.filter(x=>x.answer!==null);
 if(run.done){const score=graded.filter(x=>run.a[x.id]===x.answer).length;
  v.append(el('h3',{textContent:`النتيجة ${score}/${graded.length} — ${Math.round(score/graded.length*100)}%`}),btn('اختبار جديد',()=>{run=null;render()},'um-b'),...Z.map(x=>card(x,el('p',{dir:'auto',textContent:`إجابتك: ${x.options[run.a[x.id]]??'—'} | ${x.answer===null?'التصحيح غير متاح':'الإجابة: '+x.options[x.answer]}`}))));return}
 const x=Z[run.i],left=Z.map((q,i)=>i).filter(i=>run.a[Z[i].id]===undefined);
 v.append(card(x,el('div',{},x.options.map((o,j)=>btn(o,()=>{run.a[x.id]=j;render()},'um-o'+(run.a[x.id]===j?' on':''))))),
 el('div',{className:'um-row'},btn('السابق',()=>{run.i=Math.max(0,run.i-1);render()}),btn('التالي',()=>{run.i=Math.min(Z.length-1,run.i+1);render()}),btn(run.m[x.id]?'إلغاء العلامة':'علّم للمراجعة',()=>{run.m[x.id]=!run.m[x.id];render()}),
 btn('تسليم',()=>{if(!confirm(`فاضل ${left.length} سؤال من غير إجابة. تسلّم؟`))return;const score=graded.filter(q=>run.a[q.id]===q.answer).length;write('um-exams',[...hist(),{date:day(),exam:'Web '+set,score,of:graded.length,pct:Math.round(score/graded.length*100)}]);if(Z.length-left.length>=Z.length/2)umAward('Web '+set);run.done=true;render()},'um-b')),
 el('p',{textContent:`غير مجاب: ${left.length}`}),el('div',{className:'um-grid'},Z.map((q,i)=>btn(String(i+1),()=>{run.i=i;render()},[run.a[q.id]!==undefined?'on':'',run.m[q.id]?'mark':'',i===run.i?'cur':''].join(' ')))));
}
pages.bank=(v,...r)=>{window.umTab=tab;v.append(el('div',{className:'um-row'},['بنك الأسئلة','الاختبارات والتدريب'].map((n,i)=>btn(n,()=>{tab=i;render()},tab===i?'um-b':''))));
 const box=el('div');v.append(box);if(tab){exam(box);if(!run)oldQuiz(box,...r)}else{bankList(box);oldBank(box,...r)}};
pages.quiz=(v,...r)=>{tab=1;pages.bank(v,...r)};
const KEYS=['oopq','oopq-pref','rt-extra','um-exams','um-done'];
const oldSet=pages.settings;
pages.settings=(v,...r)=>{oldSet(v,...r);
 const file=el('input',{type:'file',accept:'.json',onchange:async()=>{try{const d=JSON.parse(await file.files[0].text());if(d.app!=='atlam')throw 0;if(!confirm('الاستعادة هتستبدل بياناتك الحالية. تكمل؟'))return;KEYS.forEach(k=>d.data[k]!=null&&localStorage.setItem(k,d.data[k]));location.reload()}catch(e){alert('الملف مش نسخة احتياطية صالحة')}}});
 v.append(el('section',{className:'card um-q'},el('h3',{textContent:'الملف الشخصي والنسخ الاحتياطي'}),btn('تعديل بياناتي',()=>profile(true)),btn('إعادة ضبط الملف الشخصي',()=>{if(!confirm('تمسح بيانات ملفك؟'))return;Object.assign(pref,{name:'',father:'',year:'',gender:''});savePref();render();profile()}),
 btn('تصدير نسخة احتياطية',()=>{const data=Object.fromEntries(KEYS.map(k=>[k,localStorage.getItem(k)]));el('a',{href:URL.createObjectURL(new Blob([JSON.stringify({app:'atlam',data})])),download:'atlam-backup.json'}).click()}),field('استيراد نسخة (ملفات PDF المضافة مش داخلة فيها)',file)))};
const oldLib=pages.library;
pages.library=(v,...r)=>{oldLib(v,...r);v.querySelectorAll('select').forEach(s=>(s.closest('label')||s).style.display='none')};
const oldHome=pages.home;
pages.home=(v,...r)=>{oldHome(v,...r);v.querySelectorAll('*').forEach(n=>{if(!n.children.length&&/شيت وواجب|open (sheet|assignment)/i.test(n.textContent))n.parentElement.parentElement.style.display='none'});const h=read('um-exams',[]);const got=(st._log||{})[day()]||0,goal=+pref.goal||10,inp=el('input',{type:'number',min:1,max:200,value:goal,onchange:()=>{pref.goal=Math.max(1,Math.min(200,+inp.value||10));savePref();render()}});
 v.append(el('section',{className:'card um-q'},el('h3',{textContent:'هدفك النهارده'}),el('p',{textContent:`${got} من ${goal}`+(got>=goal?' ✓ حققت الهدف':'')}),el('progress',{max:goal,value:Math.min(got,goal),style:'width:100%'}),el('label',{className:'um-f'},'عدد الأنشطة المطلوبة في اليوم',inp)));
 v.append(el('section',{className:'card um-q'},el('h3',{textContent:'نتائج اختباراتك'}),el('p',{textContent:`امتحانات مكتملة: ${umDone().length} (+${umDone().length*50} XP)`}),
 el('p',{textContent:h.length?`محاولات: ${h.length} · أعلى نتيجة: ${Math.max(...h.map(x=>x.pct))}% · المتوسط: ${Math.round(h.reduce((s,x)=>s+x.pct,0)/h.length)}%`:'لسه مسلّمتش أي اختبار. ابدأ من بنك الأسئلة.'}),...h.slice(-5).reverse().map(x=>el('p',{dir:'auto',textContent:`${x.date} · ${x.exam||'Web Final 2021'} · ${x.pct}%`}))))};
render();if(!pref.name||!pref.father)profile();
})();
