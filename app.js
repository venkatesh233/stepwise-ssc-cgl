const subjects=['Mathematics','English','Reasoning','General awareness','Computer knowledge','Typing & DEST','Statistics','Finance & economics'],langs=['English','తెలుగు','हिन्दी'],languages=['English','Telugu','Hindi'],colors=['dceee7','ebe5fc','ffedd2','dceefa','fae1e3','e6ecfc','eaeae2','f9ecd8'],icons=['M5 3h14v18H5z M8 7h8M8 11h1m3 0h1m3 0h.1M8 15h1m3 0h1m3 0h.1','M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5Q17 2 12 6v14','M12 2l5 5-5 5-5-5zM6 12l5 5-5 5-5-5zM18 12l5 5-5 5-5-5z','M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0h20M12 2q-9 10 0 20 9-10 0-20','M2 4h20v13H2zM12 17v4m-5 0h10','M2 6h20v12H2zM6 10h1m3 0h1m3 0h1m3 0h.1M8 14h8','M4 20v-6m7 6V8m7 12V3','M2 8l10-6 10 6zM5 10v8m7-8v8m7-8v8M2 21h20']
const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+p+'"/></svg>'
const menuList=[['Dashboard','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],['Roadmap',icons[1]],['Study plan','M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15h3'],['Practice','M4 20l1-5L17 3l4 4L9 19zM14 6l4 4'],['Mock exams',icons[0]],['Typing lab',icons[5]],['Revision','M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2'],['Progress',icons[6]],['Library','M4 4v16m5-16v16m4-15 5 14'],['Lectures','M3 4h18v16H3zM10 9l5 3-5 3z'],['Exam guide',icons[3]],['Settings','M2 7h5m4 0h11M2 17h11m4 0h5M7 5h4v4H7zM13 15h4v4h-4z']]
const art=`<svg viewBox="0 0 550 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gl"><stop stop-color="#104c43"/><stop offset="1" stop-color="#104c43" stop-opacity="0"/></linearGradient><linearGradient id="sky" x2=".9" y2=".45"><stop stop-color="#104c43"/><stop offset="1" stop-color="#489881"/></linearGradient></defs><rect width="550" height="260" fill="url(#sky)"/><circle cx="406" cy="107" r="81" fill="#fbe19a" opacity=".11"/><circle cx="406" cy="107" r="61" fill="#ffdf96"/><path d="M60 185L217 85 282 128 334 76 399 138 514 67 570 100V270H0" fill="#75b199"/><path d="M20 172Q160 70 310 170L465 101 550 126V270H0" fill="#3a927d"/><path d="M0 125Q140 123 323 204Q475 137 550 155V270H0" fill="#1e7061"/><path d="M90 270Q230 193 320 172T470 100L560 127V270" fill="#144f47"/><path d="M460 105Q358 152 380 165C456 187 462 195 377 212Q293 232 343 270H240Q209 221 362 203C532 184 239 181 460 105" fill="#e9ca84"/><path stroke="#f8e9bf" stroke-width="3" d="M459 105V39"/><path d="M460 39q20 9 43 2l-8 12 8 12q-23 7-43-2" fill="#ffab60"/><path stroke="#113f39" stroke-width="2.5" fill="none" d="M280 58q8-2 13 5 2-9 12-10m-49 23q6-1 10 4 2-6 9-7m46-36q6-1 10 4 2-6 9-7"/>${[150,196,230,480,517,548].map((x,i)=>'<path transform="translate('+x+' '+(i<3?250:280)+') scale('+(i%3+2)/3+')" fill="#093e38" d="M0 0h5v-20h24L13-50h11L10-76h8L2-119-15-76h8l-15 26h12l-17 30H0z"/>').join('')}<rect width="260" height="270" fill="url(#gl)"/></svg>`
const $=id=>document.getElementById(id),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`,link=(t,p,a=0,c='text')=>btn(t,`go('${p}',${a})`,c),opt=(arr,v)=>arr.map((x,i)=>`<option value="${i}" ${i==v?'selected':''}>${esc(x)}</option>`).join(''),bar=(n,d)=>`<span class="bar"><i style="width:${100*n/(d||1)}%"></i></span>`,cards=a=>a.join('')||'<p>Nothing here yet.</p>',day=(t=Date.now())=>new Date(t-new Date(t).getTimezoneOffset()*60000).toISOString().slice(0,10),DAY=86400000
const lessons=[...core,...words].sort((a,b)=>a[0]-b[0]),ids=lessons.map((_,i)=>i),by=s=>ids.filter(i=>lessons[i][0]==s),bank=lessons.flatMap((l,i)=>l[7].map(([q,a,b,c,d,e],k)=>({i,k,q,a,opts:[a,b,c,d],e,s:l[0]})))
let D={version:1,last:0,goal:80,hours:1,lang:0,sub:{},local:{},notes:{},marks:{},scores:{},due:{},log:[],tests:[],typing:[],time:{},reviews:[],rest:[],pref:[0,1,2,3,4,5],size:16},db,page='Dashboard',arg=0,timer,exam,typing,filter=null,cardIndex=0
function save(){try{localStorage.setItem('stepwise1',JSON.stringify(D))}catch{}if(db)db.transaction('state','readwrite').objectStore('state').put(D,'me')}
function init(){try{D=JSON.parse(localStorage.getItem('stepwise1'))||D}catch{}render();try{let r=indexedDB.open('stepwise',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>{db=r.result;let g=db.transaction('state').objectStore('state').get('me');g.onsuccess=()=>{if(g.result&&!localStorage.getItem('stepwise1')){D=g.result;render()}}}}catch{}}
function setting(k,v){D[k]=v;save();if(k=='dark'){document.body.className=v?'dark':'';return}render()}
const done=i=>D.scores[i]>=D.goal,lang=i=>D.local[i]??D.sub[lessons[i][0]]??D.lang,due=()=>ids.filter(i=>D.due[i]?.at<=Date.now()).sort((a,b)=>D.due[a].at-D.due[b].at),count=s=>by(s).filter(done).length
function go(p,a=0){if(page=='Test'&&p!='Test'&&!confirm('Leave this test? Unsubmitted answers will be lost.'))return;clearInterval(timer);typing=null;page=p;arg=a;side.classList.remove('show');if(p=='Practice'&&a!==-1)P=selection(a);if(p=='Lesson'){D.last=a;save()}if(p=='Lectures')filter=null;render();scrollTo(0,0)}
function render(){
document.body.className=D.dark?'dark':'';document.documentElement.style.fontSize=D.size+'px'
where.textContent=page=='Dashboard'?'My dashboard':page
side.innerHTML=`<div class="brand"><svg viewBox="0 0 36 36"><rect width="36" height="36" rx="11" fill="#116457"/><path d="M7 26V20H14V14H21V8H29V26" fill="#b8ebcf"/><circle cx="10" cy="10" r="3" fill="#ffcf65"/></svg>Stepwise</div><nav>${menuList.map(([t,p],i)=>([0,3,8].includes(i)?'<small>'+({0:'Study',3:'Training',8:'Resources'}[i])+'</small>':'')+link(svg(p)+t,t,0,page==t?'on':'')).join('')}</nav>`
main.innerHTML=({'Dashboard':home,'Roadmap':road,'Subject':subject,'Lesson':lesson,'Study plan':planner,'Classic':classicPractice,'Practice':practice,'Mock exams':mocks,'Test':test,'Typing lab':lab,'Revision':revision,'Progress':progress,'Library':library,'Lectures':lectures,'Exam guide':()=>'<div class="card read">'+examHTML+'</div>','Settings':settings,'Search':search,'Results':results})[page]()
}
function tile(s){return `<button class="tile" onclick="go('Subject',${s})"><span class="badge" style="background:#${colors[s]};color:#294d49">${svg(icons[s])}</span><span><b>${subjects[s]}</b><small>${count(s)} of ${by(s).length} mastered</small>${bar(count(s),by(s).length)}</span>›</button>`}
function home(){let i=!D.pref.includes(lessons[D.last][0])&&nexts().length?nexts()[0]:done(D.last)?by(lessons[D.last][0]).find(j=>!done(j))??nexts()[0]??D.last:D.last,l=lessons[i]
return `<h1>Your study dashboard</h1><p>SSC CGL preparation &nbsp;·&nbsp; ${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</p>
<div class="hero">${art}<div class="cap">${subjects[l[0]]}　 /　 Lesson ${by(l[0]).indexOf(i)+1}</div><h2>${l[1]}</h2><p>${i===0?'Learn how digits become numbers with bundles of ten and single units.':esc(l[2].split('. ')[0])}</p>${link('Continue learning　 →','Lesson',i,'primary')}</div>
<div class="layout"><section><div class="row"><h2>My subjects</h2><span class="right"></span>${link('View roadmap →','Roadmap')}</div><div class="grid">${subjects.slice(0,6).map((_,s)=>tile(s)).join('')}</div></section><section><div class="card"><h3>Study activity</h3>${chart()}</div><div class="card"><h3>Revision queue</h3><p>${due().length?due().length+' topics ready to review':'Your reviews will appear here after practice.'}</p>${link('Open revision →','Revision')}</div></section></div>`}
function chart(){let n=0,b='';for(let j=6;j>=0;j--){let t=Date.now()-j*DAY,v=D.time[day(t)]||0;n+=v;b+=`<div title="${Math.round(v/60)} minutes"><i style="height:${Math.max(4,72*Math.min(1,v/(3600*D.hours)))}px;background:${v?'':'var(--line)'}"></i><small>${new Date(t).toLocaleDateString('en',{weekday:'short'}).slice(0,2)}</small></div>`}return '<span class="big">'+Math.floor(n/60)+'</span> min <small>· past 7 days</small><div class="chart">'+b+'</div><small>Daily goal · '+D.hours+' h of active study</small>'}
const stages=['Start with a familiar example','Learn the rule','Work through an example','Try guided practice','Check the trap and vary the example','Solve original questions','Practise under time limits','Review mistakes and retest']
function checklist(){return subjects.map((t,s)=>'<details><summary>'+t+' · '+by(s).filter(i=>D.marks['topic'+i]).length+'/'+by(s).length+'</summary>'+by(s).map(i=>'<label><input type=checkbox '+(D.marks['topic'+i]?'checked':'')+' onchange="D.marks[&quot;topic'+i+'&quot;]=this.checked;save();this.parentElement.parentElement.querySelector(&quot;summary&quot;).textContent=&quot;'+t+' · &quot;+this.parentElement.parentElement.querySelectorAll(&quot;input:checked&quot;).length+&quot;/'+by(s).length+'&quot;"> '+lessons[i][1]+'</label>').join('')+'</details>').join('')}
function road(){return `<h1>Learning roadmap</h1><p>${lessons.length} short lessons available. Mastery counts these lessons only. Use the exam guide to check the full syllabus.</p><details><summary>How to use the eight stages</summary>${stages.map((t,i)=>'<p>'+i+' · '+t+'</p>').join('')}</details><details><summary>Track the syllabus by topic</summary><p>Mark a topic after checking it against the official notice. This checklist is independent of quiz scores.</p>${checklist()}</details><h2>Core subjects</h2><div class="grid">${subjects.slice(0,6).map((_,i)=>tile(i)).join('')}</div><br><h2>Post-specific papers</h2><div class="grid">${tile(6)+tile(7)}</div>${link('Official syllabus & eligibility →','Exam guide')}`}
const row=i=>`<button class="tile" onclick="go('Lesson',${i})"><span class="tag">${done(i)?'✓':by(lessons[i][0]).indexOf(i)+1}</span><span><b>${esc(lessons[i][1])}</b><small>${subjects[lessons[i][0]]} · ${D.scores[i]==null?'Unassessed':D.scores[i]+'%'}</small></span>›</button>`
function subject(){let s=arg;return link('← Roadmap','Roadmap')+`<h1>${subjects[s]}</h1><div class="row">${count(s)} / ${by(s).length} mastered<select aria-label="Subject language" onchange="D.sub[arg]=+this.value;save();render()">${opt(langs,D.sub[s]??D.lang)}</select>${link('Lectures','Lectures',s)}${s==5?link('Typing lab','Typing lab'):btn('Chapter practice',"go('Practice',"+s+")")}</div><div class="grid">${by(s).map(row).join('')}</div>`}
function visual(i){let l=lessons[i]
if(!i)return `<div class="focus"><label>Build a number　<output id=num>24</output><br><input aria-label="Build a number" type=range min=0 max=99 value=24 oninput="bundles(+this.value)"></label><div id=dots>${bundles(24,true)}</div></div>`
if(i==2)return '<details><summary>Multiplication tables · 1 to 20</summary>'+Array.from({length:20},(_,n)=>'<p>'+(n+1)+' × 1 to 10 → '+Array.from({length:10},(_,k)=>(n+1)*(k+1)).join(' · ')+'</p>').join('')+'</details>'
if(l[1].includes('Mirror'))return '<div class="focus">↗　│　↖　 Vertical mirror<br>↗　→　↘　 Clockwise quarter turn</div>'
if(l[1].includes('counting')&&i)return '<svg width="180" height="60" role="img" aria-label="Three adjoining squares"><path d="M1 1H178V59H1ZM60 1V59M119 1V59" stroke="currentColor" fill="none"/></svg>'
return ''}
function bundles(n,r){let h='<b>'+Math.floor(n/10)+' tens + '+n%10+' ones</b><br>'+('●●●●● ●●●●●<br>').repeat(Math.floor(n/10))+'●'.repeat(n%10);if(r)return h;$('num').value=n;$('dots').innerHTML=h}
function videos(s,l,t=''){let keys=t.toLowerCase().split(/[^a-z]+/).filter(x=>x.length>3),score=x=>keys.filter(k=>x[3].toLowerCase().includes(k)).length
return cards(resources.filter(x=>x[0]==s&&x[1]==languages[l]).sort((a,b)=>score(b)-score(a)).slice(0,t?2:100).map(x=>`<div class="card"><small>${esc(x[2])} · ${x[1]} · ${x[6]}</small><br><a href="${x[4]}" target="_blank" rel=noopener>${esc(x[3])} ↗</a><br>${esc(x[5])}</div>`))}
function lectures(){let s=arg,l=filter??D.sub[s]??D.lang;return `<h1>Teacher & video library</h1><p>Public listings checked 26 Dec 2026. Language and playback may vary. External videos use data.</p><div class="row"><select aria-label="Subject" onchange="arg=+this.value;render()">${opt(subjects,s)}</select><select aria-label="Medium" onchange="filter=+this.value;render()">${opt(langs,l)}</select></div>${videos(s,l)}`}
function lesson(){let i=arg,[s,t,b,w,m,te,hi,qs]=lessons[i],a=by(s),j=a.indexOf(i),l=lang(i)
return `<div class="read"><div class="row">${link('← '+subjects[s],'Subject',s)}<span class="right"></span><select aria-label="Lesson language" onchange="D.local[arg]=+this.value;save();render()">${opt(langs,l)}</select>${btn(D.marks[i]?'★ Saved':'☆ Save','D.marks[arg]=!D.marks[arg];save();render()')}</div><small>Lesson ${j+1} / ${a.length} · ${D.scores[i]==null?'No assessment yet':D.scores[i]+'% last check'}</small><h1>${esc(t)}</h1>${l?'<p>'+[t,te,hi][l]+' · '+(l==1?'ఉదాహరణ చదివి మీరే ప్రయత్నించండి.':'उदाहरण पढ़कर खुद कोशिश करें।')+'</p>':''}
<div class="card"><small class="cap">0–1　Understand</small><p>Goal · Explain ${esc(t.toLowerCase())} in your own words and solve the practice questions.</p>${j?link('Review first · '+lessons[a[j-1]][1],'Lesson',a[j-1]):'<span class="tag">Start here · No prerequisites</span>'}<p>${esc(b)}</p>${visual(i)}<div class="focus"><b>2　Worked example</b><br>${esc(w)}</div>
<h3>3　Try it yourself</h3>${esc(qs[0][0])}<details><summary>Hint</summary>${esc(m)}</details><details><summary>Show answer</summary>${esc(qs[0][1])} · ${esc(qs[0][5])}</details><h3>4　Watch for this</h3>${esc(m)}</div>
<details><summary>Subject videos · ${langs[l]}</summary><p>Supplementary resources. Some cover other chapters.</p>${videos(s,l,t)}</details><details><summary>My notes</summary><textarea aria-label="Notes" oninput="D.notes[arg]=this.value;save()">${esc(D.notes[i])}</textarea></details>
<div class="card"><h3>5–7　Practice & review</h3><p>Original questions · Target ${D.goal}%. Try the untimed check first. Review errors before training for speed.</p><div class="row">${btn('Chapter practice','openBank(arg)')}${btn('Check understanding','topic(arg)','primary')}${btn('Timed round','topic(arg,true)')}${link('Review mistakes','Progress')}${s==5?link('Start typing','Typing lab'):''}</div></div>${j<a.length-1?link('Next · '+lessons[a[j+1]][1]+' →','Lesson',a[j+1]):link('Back to roadmap','Roadmap')}</div>`}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pick(s,n){let a=shuffle(by(s)).map(i=>shuffle(bank.filter(x=>x.i==i))),out=[];while(a.length&&out.length<n){for(let b of a)if(out.length<n)out.push(b.pop());a=a.filter(b=>b.length)}return out}
function topic(i,t=false){let q=shuffle(bank.filter(x=>x.i==i)).slice(0,5);start('Lesson check',[{q,min:t?q.length:0}],1,0,i)}
function drill(s){start('Practice',[{q:pick(s,10),min:0}],1,0)}
function classicPractice(){return `<h1>Practice bank</h1><p>${bank.length} original questions. Includes numerical variations. No copied or authenticated previous-year papers.</p><div class="card"><label>Subject <select id=ps onchange="fillTopics()">${opt([...subjects,'Mixed core subjects'],arg)}</select></label><label>Topic <select id=pt>${opt(['All topics',...by(arg).map(i=>lessons[i][1])],0)}</select></label><label>Question set <select id=pq><option>All</option><option>First examples</option><option>Follow-up questions</option><option>My mistakes</option><option>Saved questions</option></select></label><label><input id=timed type=checkbox> One minute per question</label><label><input id=numeric type=checkbox> Enter numerical answers without options</label>${btn('Start up to 10 questions','custom()','primary')}<p id=msg></p></div>${link('View SSC answer-key notice','Exam guide')}`}
function fillTopics(){$('pt').innerHTML=opt(['All topics',...by($('ps').value).map(i=>lessons[i][1])],0)}
function key(x){return x.i+'-'+x.k}
function custom(){let s=+$('ps').value,i=by(s)[$('pt').selectedIndex-1],k=$('pq').selectedIndex,q=shuffle(bank.filter(x=>(s==8?x.s<5:x.s==s)&&(i==null||x.i==i)&&[true,!x.k,!!x.k,D.log.some(r=>r.key==key(x)&&!r.ok),D.marks[key(x)]][k])).slice(0,10);if(!q.length){$('msg').textContent='No matching questions. Change the filters.';return}start('Practice',[{q,min:$('timed').checked?q.length:0}],1,0,null,$('numeric').checked)}
const patterns=[[[2,25,15],[3,25,15],[0,25,15],[1,25,15]],[[0,30,30],[2,30,30],[1,45,40],[3,25,20],[4,20,15]],[[6,100,120]],[[7,100,120]]],names=['Tier I','Tier II · Paper I','Tier II · Statistics','Tier II · Finance and economics']
function mocks(){return `<h1>Mock exams</h1><p>2026 section timers · Original training questions. Difficulty and topic mix differ from SSC. Finishing a section locks it. Keep this tab open.</p>`+patterns.map((a,k)=>`<div class="card"><h2>${names[k]}</h2><p>+${k==1?'3 / −1':'2 / −0.5'} · ${k==1?'Computer scored separately. Complete DEST in the typing lab.':''}</p>${a.map(([s,n,m],j)=>'<div class="row">'+subjects[s]+' · '+n+' Q · '+m+' min<span class="right"></span>'+btn('Section only','mock('+k+','+j+')')+'</div>').join('')}${btn('Start full paper','mock('+k+')','primary')}</div>`).join('')}
function mock(k,j){start(names[k],(j==null?patterns[k]:[patterns[k][j]]).map(([s,n,min])=>({q:examPool(s,n,k?2:1),min})),k==1?3:2,k==1?1:.5)}
function start(name,sections,pos,neg,i,num){exam={name,sections,pos,neg,i,num,part:0,all:[]};newPart();go('Test');timer=setInterval(tick,300);tick()}
function newPart(){let e=exam,a=e.sections[e.part];e.q=a.q.map(x=>({...x,opts:shuffle(x.opts),sec:0}));e.j=0;e.end=a.min?Date.now()+60000*a.min:0;e.since=Date.now()}
function stamp(){let e=exam;e.q[e.j].sec+=(Date.now()-e.since)/1000;e.since=Date.now()}
function tick(){let e=exam;if(!e.end)return;let left=Math.ceil((e.end-Date.now())/1000);if(left<=0)return finish();$('clock').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
function jump(j){stamp();exam.j=j;render();tick()}
function test(){let e=exam,x=e.q[e.j];return `<div class="read"><div class="row"><b>${e.name} · ${subjects[x.s]}</b><span class="right tag" id=clock>${e.end?'Timed':'Untimed'}</span></div><div class="card"><div class="row">Question ${e.j+1} / ${e.q.length}<span class="right"></span>${btn(x.flag?'Flagged':'Review later','exam.q[exam.j].flag=!exam.q[exam.j].flag;render()')}${btn(D.marks[key(x)]?'★ Saved':'☆ Save','markQ()')}</div>${tagQ(x)}<h2 style="white-space:pre-line;font-size:1.16rem;line-height:1.55">${esc(x.q)}</h2>${visualQ(x)}<div class="stack">${e.num&&isFinite(x.a)?'<input type=number aria-label="Answer" value="'+esc(x.answer)+'" oninput="exam.q[exam.j].answer=this.value">':x.opts.map((a,j)=>btn(esc(a),'exam.q[exam.j].answer=exam.q[exam.j].opts['+j+'];render()',x.answer===a?'on':'')).join('')}</div><div class="row">${e.j?btn('Previous','jump(exam.j-1)'):''}${btn('Clear','delete exam.q[exam.j].answer;render()')}${e.j<e.q.length-1?btn('Next →','jump(exam.j+1)','primary'):''}</div></div><div class="row numbers">${e.q.map((a,j)=>e.q.length>100&&j>0&&j<e.q.length-1&&Math.abs(j-e.j)>12?'':btn((a.flag?'⚑':'')+(j+1),'jump('+j+')',j==e.j?'primary':a.answer?'on':'')).join('')}</div>${btn(e.part<e.sections.length-1?'Submit section':'Submit answers',"if(confirm('Submit and lock these answers?'))finish()",'primary')}</div>`}
function markQ(){let k=key(exam.q[exam.j]);D.marks[k]=!D.marks[k];save();render()}
function visualQ(x){return lessons[x.i][1]=='Figure counting'&&x.k==0?visual(x.i):''}
function schedule(i,ok){let level=ok?Math.min(7,(D.due[i]?.level??-1)+1):0;D.due[i]={level,at:Date.now()+([0,1,3,7,15,30,60,90][level]*DAY||600000)}}
function finish(){stamp();let e=exam;e.all.push(...e.q);if(++e.part<e.sections.length){newPart();render();scrollTo(0,0);return}clearInterval(timer);let score=0,comp=0,correct=0
for(let x of e.all){x.ok=x.answer===x.a||!!(e.num&&x.answer&&isFinite(x.a)&&Number(x.answer)===Number(x.a));let v=x.ok?e.pos:x.answer?-e.neg:0;if(x.s===4&&e.pos===3&&e.name===names[1])comp+=v;else score+=v;if(x.ok)correct++;else schedule(x.i,false);D.log.push({key:key(x),ok:x.ok,i:x.i,sec:x.sec,day:day(),answer:x.answer})}
let pct=Math.floor(correct*100/e.all.length)
if(e.i!=null){D.scores[e.i]=pct;schedule(e.i,pct>=D.goal);D.last=e.i}
e.record={name:e.name,score,comp,correct,total:e.all.length,pct,date:day()};D.tests.push(e.record);save();page='Results';render();scrollTo(0,0)}
function results(){let e=exam,r=e.record;return `<h1>${r.correct} / ${r.total} correct</h1><p>${r.pct}% including skips · Score ${r.score}${e.name===names[1]?' · Computer separately '+r.comp:''}</p>${breakdown(e)}${e.i!=null?'<div class="focus">'+(done(e.i)?'Lesson target met. Review again when due.':'Review the worked example and the preceding lesson, then retry without a timer.')+link('Return to lesson','Lesson',e.i)+btn('Retry','topic(exam.i)')+'</div>':''}${e.all.map(x=>`<div class="card">${tagQ(x)}<b style="white-space:pre-line">${esc(x.q)}</b><p class="${x.ok?'':'bad'}">You · ${esc(x.answer||'Skipped')}　 Answer · ${esc(x.a)}</p><span style="white-space:pre-line">${esc(x.e)}</span> ${link('Review lesson','Lesson',x.i)}</div>`).join('')}`}
function nexts(){let a=D.pref.map(s=>by(s).filter(i=>!done(i))),out=[];while(a.some(x=>x.length))for(let x of a)if(x.length)out.push(x.shift());return out}
function planner(){let q=nexts(),now=Date.now(),todo=ids.filter(i=>D.due[i]).sort((a,b)=>D.due[a].at-D.due[b].at),rows=[]
if(D.level)q.sort((a,b)=>(D.scores[a]??101)-(D.scores[b]??101));for(let j=0;j<(arg||7);j++){let t=new Date(now+j*DAY),rest=D.rest.includes(t.getDay()),cap=rest?0:Math.max(0,D.hours*60-(j?0:Math.floor((D.time[day()]||0)/60))),a=[]
while(cap>=10&&todo.length&&day(D.due[todo[0]].at)<=day(t)){let i=todo.shift();a.push(link('Review · '+lessons[i][1],'Lesson',i));cap-=10}
while(cap>=30&&q.length){let i=q.shift();a.push(link(lessons[i][1],'Lesson',i));cap-=30}
rows.push('<div class="card"><h3>'+t.toLocaleDateString('en-IN',{weekday:'short',month:'short',day:'numeric'})+'</h3>'+(rest?'Rest day':a.join(' ')||'Rest or revisit a difficult example.')+'</div>')}
return '<h1>Study plan</h1><p>Each block allows 20 minutes to learn and 10 to practise or rest. Reviews take 10 minutes. The plan rebuilds from unfinished topics each day. New review dates appear after practice.</p><div class="row">'+[1,7,30].map((n,i)=>link(['Today','Week','30 days'][i],'Study plan',n,(arg||7)==n?'on':'')).join('')+link('Adjust plan','Settings')+'</div>'+rows.join('')}
function review(i,ok){schedule(i,ok);D.reviews.push({i,ok,date:day()});save();cardIndex++;render()}
function revision(){let a=due(),i=a[0]??ids[cardIndex%ids.length],l=lessons[i];return `<h1>Revision</h1><p>${a.length} due · ${D.reviews.length} flashcard reviews completed. Missed cards return in ten minutes.</p><div class="card"><small>${subjects[l[0]]} · ${l[1]}</small><h2>${esc(l[7][0][0])}</h2><details><summary>Reveal answer</summary>${esc(l[7][0][1])} · ${esc(l[7][0][5])}<div class="row">${btn('Again','review('+i+',false)')}${btn('Remembered','review('+i+',true)','primary')}</div></details>${link('Study lesson','Lesson',i)}</div><h2>Review calendar</h2>${cards(ids.filter(i=>D.due[i]).sort((a,b)=>D.due[a].at-D.due[b].at).map(i=>'<div class="card">'+new Date(D.due[i].at).toLocaleString()+' '+link(lessons[i][1],'Lesson',i)+btn('Retest','topic('+i+')')+'</div>'))}`}
function progress(){let r=D.log,n=r.length,hit=r.filter(x=>x.ok).length,groups=ids.map(i=>{let a=r.filter(x=>x.i==i);return {i,n:a.length,v:a.filter(x=>!x.ok).length}}).filter(a=>a.n).sort((a,b)=>b.v/b.n-a.v/a.n||b.v-a.v)
return `<h1>Progress</h1><div class="grid"><div class="card">${chart()}<p>All time · ${Math.floor(Object.values(D.time).reduce((a,b)=>a+b,0)/60)} min</p></div><div class="card"><h2>${ids.filter(done).length} / ${ids.length} mastered</h2><p>Latest topic check ≥ ${D.goal}%. Includes available lessons only.</p><b>${n?Math.round(100*hit/n)+'%':'—'} accuracy</b> · ${n} questions including skips<br>${n?Math.round(r.reduce((a,x)=>a+x.sec,0)/n):0} seconds per question on average.</div></div><h2>Topics by error rate</h2><p>Highest first. Start with the first lesson and retry it untimed.</p>${cards(groups.map(x=>'<div>'+link(lessons[x.i][1],'Lesson',x.i)+x.v+' errors / '+x.n+' attempts</div>'))}<details><summary>Mistake notebook</summary>${cards(r.filter(x=>!x.ok).reverse().map(x=>{let q=lookup(x.key);return '<p>'+esc(q.q)+'<br>Your answer · '+esc(x.answer||'Skipped')+'<br>Correct · '+esc(q.a)+' · '+esc(q.e)+'</p>'}))}</details><h2>Test history</h2>${cards([...D.tests].reverse().map(t=>'<p>'+t.date+' · '+t.name+' · '+t.correct+'/'+t.total+' correct · Score '+t.score+(t.name.includes('Paper I')?' + computer '+t.comp:'')+'</p>'))}`}
const vocab=['abundant|more than enough|సమృద్ధిగా|प्रचुर','brief|short in duration|క్లుప్తమైన|संक्षिप्त','cautious|careful to avoid risk|జాగ్రత్తగా|सावधान','decline|to decrease|తగ్గడం|घटना','eager|very keen|ఆత్రుతగా|उत्सुक','fragile|easily broken|పెళుసైన|नाज़ुक','genuine|real|నిజమైన|असली','halt|stop|ఆగు|रुकना','improve|make better|మెరుగుపరచు|सुधारना','justify|give a good reason|సమర్థించు|उचित ठहराना','keen|interested|ఆసక్తిగల|इच्छुक','liberty|freedom|స్వేచ్ఛ|स्वतंत्रता','modest|humble|వినయంగా|विनम्र','neglect|fail to take care of|నిర్లక్ష్యం|उपेक्षा','obtain|get|పొందు|प्राप्त करना'].map(x=>x.split('|'))
function library(){let tabs=['Study notes','Formula book','Vocabulary','Bookmarks','Personal notes','Current affairs'],a=arg==1?[...by(0),...by(6)]:arg==3?ids.filter(i=>D.marks[i]):arg==4?ids.filter(i=>D.notes[i]):ids
return '<h1>Library</h1><div class="row">'+tabs.map((x,i)=>link(x,'Library',i,i==arg?'on':'')).join('')+'</div>'+(arg==5?examHTML.slice(examHTML.indexOf('<h2 id="affairs"')):arg==2?'<p>Daily word first · Recall the meaning before opening.</p>'+vocab.map((_,j)=>{let [t,b,te,hi]=vocab[(j+new Date().getDate())%vocab.length];return '<details><summary>'+t+'</summary>'+b+' · '+te+' · '+hi+('speechSynthesis'in window?btn('Listen',"speechSynthesis.speak(new SpeechSynthesisUtterance('"+t+"'))"):'')+'</details>'}).join(''):cards(a.map(i=>'<details><summary>'+lessons[i][1]+'</summary>'+esc(arg==4?D.notes[i]:lessons[i][2]+' '+lessons[i][3])+link('Open','Lesson',i)+'</details>'))+(arg==3?savedItems().map(x=>'<p>'+esc(x.q)+link('Study','Lesson',x.i)+'</p>').join(''):''))}
function search(){return '<h1>Search</h1><input aria-label="Search" id=query style="width:100%" placeholder="Try fractions, articles or variance" oninput="findLessons(this.value)"><br><br><div id=matches class="grid">'+ids.map(row).join('')+'</div>'}
function findLessons(v){$('matches').innerHTML=cards(ids.filter(i=>JSON.stringify(lessons[i]).toLowerCase().includes(v.toLowerCase())).map(row))}
function toggle(k,i){D[k]=D[k].includes(i)?D[k].filter(x=>x!=i):[...D[k],i];save();render()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='Stepwise-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(f){if(!f)return;try{let x=JSON.parse(await f.text());if(!valid(x)||x.version!==1||Object.keys(D).some(k=>!(k in x)&&!['dark','target','level'].includes(k))||!Array.isArray(x.tests)||!lessons[x.last]||JSON.stringify({...x,notes:null}).match(/[<>]|__proto__/)||!x.log.every(r=>lookup(r.key)))throw Error();if(confirm('Replace this browser’s study data with the backup?')){D=x;save();render()}}catch{alert('Incompatible backup. Use a Stepwise JSON file.')}} 
function valid(x){
let int=Number.isInteger,id=i=>int(i)&&i>=0&&i<lessons.length,nums=a=>Array.isArray(a)&&a.every(int),str=v=>typeof v=='string',obj=v=>v&&typeof v==='object'&&!Array.isArray(v)
return obj(x)&&id(x.last)&&int(x.lang)&&int(x.goal)&&int(x.size)&&int(x.hours)&&nums(x.rest)&&nums(x.pref)&&x.pref.every(i=>i>=0&&i<8)&&['notes','local','sub','marks','scores','due','time'].every(k=>obj(x[k]))&&Object.values(x.notes).every(str)&&Object.values(x.scores).every(Number.isFinite)&&Object.values(x.due).every(y=>int(y.level)&&Number.isFinite(y.at))&&Array.isArray(x.typing)&&Array.isArray(x.reviews)&&Array.isArray(x.log)&&x.log.every(r=>id(r.i)&&Number.isFinite(r.sec))&&Array.isArray(x.tests)&&x.tests.every(t=>str(t.name)&&str(t.date)&&['correct','total','score','comp'].every(k=>Number.isFinite(t[k])))}
function settings(){let checks=(k,list)=>list.map((v,i)=>'<label><input type=checkbox '+(D[k].includes(i)?'checked':'')+' onchange="toggle(\''+k+'\','+i+')"> '+v+'</label>').join('')
return `<h1>Settings</h1><div class="card"><h2>Backup & restore</h2><p>Progress stays in this browser. Save a copy before moving devices or clearing storage.</p>${btn('Export JSON','backup()','primary')} <label>Restore <input type=file accept=".json" onchange="restore(this.files[0])"></label></div><div class="card"><label>Language for videos and key terms <select onchange="setting('lang',+this.value)">${opt(langs,D.lang)}</select></label><label>Study hours per day <select onchange="setting('hours',+this.value)">${[1,2,3,4,6,8].map(n=>'<option '+(D.hours==n?'selected':'')+'>'+n+'</option>').join('')}</select></label><label>Starting level <select onchange="setting('level',+this.value)">${opt(['Beginner · learn in order','Review · practise weak topics first'],D.level||0)}</select></label><label>Exam date <input type=date value="${esc(D.target)}" onchange="setting('target',this.value)"> ${D.target?Math.ceil((new Date(D.target+'T00:00')-Date.now())/DAY)+' days from today':''}</label><label>Mastery · ${D.goal}% <input type=range min=50 max=100 step=5 value=${D.goal} onchange="setting('goal',+this.value)"></label><label>Text size <input type=range min=15 max=22 value=${D.size} onchange="setting('size',+this.value)"></label>${btn('Toggle dark mode',"setting('dark',!D.dark)")}</div><div class="grid"><div class="card"><h2>Study subjects</h2>${checks('pref',subjects)}</div><div class="card"><h2>Rest days</h2>${checks('rest',['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'])}</div></div>`}
const passage=('A village library opened its doors at nine each morning. Students placed their notebooks on the long table near the window. The librarian kept a record of each book and the date it was due. Every Friday, a group of readers met to discuss a short story. They took turns reading aloud and writing a few lines about the characters. '+
'Across the road, a farmer watched the water flow into a narrow channel. He checked the gate and removed leaves from the opening. Later that day the farmers met to agree on a schedule for watering the fields. Each family received a copy of the plan. The next morning two volunteers visited the fields to check whether water had reached the last plot. ').repeat(4).slice(0,2000)
function lab(){return `<h1>Typing lab</h1><p>DEST training · 2,000 characters in 15 minutes. Practice counts typed characters, including spaces, and compares positions. This is a local estimate, not SSC grading.</p><div class="card"><div class="row">${btn('Short practice','beginType(200)')}${btn('15-minute DEST','beginType(2000)','primary')}</div><div id=passage>${passage.slice(0,200)}</div><textarea id=entry disabled placeholder="Select a session above" aria-label="Typing area" spellcheck=false onpaste="return false" ondrop="return false" onkeydown="if(typing&&!event.ctrlKey&&!event.metaKey&&(event.key.length==1||event.key=='Backspace'))typing.keys++" oninput="typeStats()"></textarea><div id=stats aria-live=polite></div>${btn('Finish session','stopType()')}</div><h2>Session history</h2>${cards([...D.typing].reverse().map(x=>'<p>'+esc(x)+'</p>'))}`}
function beginType(n){clearInterval(timer);typing={n,keys:0,start:Date.now()};let a=$('entry');a.disabled=false;a.maxLength=n;a.value='';a.focus();$('passage').innerText=passage.slice(0,n);timer=setInterval(typeStats,500);typeStats()}
function typeStats(end=false){if(!typing||!$('entry'))return;let s=$('entry').value,n=s.length,t=Math.max(1,Math.floor((Date.now()-typing.start)/1000)),err=[...s].filter((c,i)=>c!=passage[i]).length,txt=t+' s · '+typing.keys+' keystrokes · '+n+' characters · '+err+' mismatches · '+Math.round(100*(n-err)/(n||1))+'% accuracy · '+Math.round(n*12/t)+' WPM';$('stats').textContent=txt;let p=$('passage');p.innerHTML=esc(passage.slice(0,n))+'<mark>'+esc(passage[n])+'</mark>'+esc(passage.slice(n+1,typing.n));p.scrollTop=p.querySelector('mark').offsetTop-p.offsetTop-60;if(end||n>=typing.n||typing.n==2000&&t>=900){clearInterval(timer);D.typing.push(day()+' · '+typing.n+' target · '+txt);typing=null;save();render()}}
function stopType(){if(typing)typeStats(true)}
// Stable original practice variants. Each model returns a prompt, exact result and reasoning.
const drills={}
function series(i,names,make){drills[i]={names:names.split('|'),make}}
function num(i,m,z){
const [q,a,e]=drills[i].make(z+3,z%9+2,m,z)[m],d=Math.max(1,Math.floor(Math.abs(a)/10)),o=[a]
for(let v of [a-d,a+d,a-1,a+1,a+2*d,a+3*d,a+4*d])if(v>=0&&!o.includes(v)&&o.length<4)o.push(v)
return [q,String(a),e+' → '+a,o.map(String)]
}
series(0,'Build a number|Regroup tens|Compare place values',(n,b)=>[
['Write '+n+' tens and '+b%10+' ones as one number.',10*n+b%10,'Multiply the tens by 10 and add the ones'],
['How many full tens can you make from '+(n*10+b%10)+' beads?',n,'Divide by ten and discard the remainder of '+b%10],
['By how much does '+n+' hundreds exceed '+b+' tens?',100*n-10*b,'Subtract '+b*10+' from '+n*100]])
series(1,'Add quantities|Find the missing amount|Net change',(n,b)=>[
['A class has '+n*7+' books and receives '+(n+b)+' more. Total?',8*n+b,'Join the two amounts'],
['A wallet contains ₹'+12*n+' after ₹'+b*3+' was spent. Starting amount?',12*n+3*b,'Undo spending by adding it back'],
['A library has '+23*n+' books, lends '+n*3+' and gets '+b+' back. How many remain?',20*n+b,'Subtract loans, then add returns']])
series(2,'Equal groups|Division|Leftovers',(n,b)=>[
[n+' boxes contain '+b+' pens each. Total?',n*b,'Multiply group count by group size'],
['Share '+n*b+' cards equally among '+b+' people. Cards each?',n,'Divide the cards by '+b],
['Pack '+(n*13+b)+' eggs in cartons of 13. How many loose eggs?',b,'Subtract '+n+' complete cartons of 13']])
series(3,'Precedence|Brackets|Powers',(n,b)=>[
[n+' + '+b+' × 4 = ?',n+b*4,'Multiply first, then add '+n],
['('+n+' + '+b+') × 3 − 2 = ?',(n+b)*3-2,'Add inside the brackets, triple, subtract two'],
[n+' × 2 + '+b+'² = ?',2*n+b*b,'Square '+b+', then add '+2*n]])
series(4,'Part of a whole|Decimal products|Recover the whole',(n,b)=>[
['Find '+b+'/11 of '+11*n+'.',b*n,'Divide by 11 and multiply by '+b],
['Calculate 0.25 × '+4*n+'.',n,'One quarter means divide by four'],
['If 3/'+(b+2)+' of a sum is '+3*n+', find the sum.',n*(b+2),'Divide by 3 for one part then multiply by '+(b+2)]])
series(5,'Remainders|Next multiple|Divisor count',(n,b)=>[
['Find the remainder of '+(17*n+b)+' divided by 17.',b,'Remove '+n+' multiples of 17'],
['Least positive addition to '+(13*n+b)+' to reach a multiple of 13?',13-b,'Remainder '+b+' leaves a gap to 13'],
['Number of positive divisors of 2^'+n+' × 3²?',3*(n+1),'The exponent of 2 has '+(n+1)+' choices and that of 3 has three']])
series(6,'Greatest common factor|Repeating cycles|Product rule',n=>[
['HCF of '+3*n+' and '+5*n+'?',n,'After removing '+n+', 3 and 5 share no factor above one'],
['Bells ring every '+2*n+' and '+3*n+' minutes. Next joint ring after how many minutes?',6*n,'The LCM is 2 × 3 × '+n],
['Two numbers have product '+(6*n*n)+' and HCF '+n+'. LCM?',6*n,'Divide the product by the HCF']])
series(7,'Split a total|Unit cost|Changing ratios',(n,b)=>[
['Split ₹'+n*(b+3)+' in ratio '+b+':3. First share?',n*b,'Each part is '+n+'. Take '+b+' parts'],
['If '+b+' pens cost ₹'+b*n+', cost of '+(b+1)+' pens?',n*(b+1),'Unit cost is '+n+'. Multiply by '+(b+1)],
['Red and blue balls are in ratio 2:3. Adding '+n+' red balls makes counts equal. Original total?',5*n,'Difference is one part. Total is five parts']])
series(8,'Percentage of a value|Reverse percentage|Successive changes',(n,b)=>[
['Find '+b*5+'% of '+20*n+'.',b*n,'Divide by 100 and multiply by '+b*5],
['After a 20% increase, revenue is ₹'+12*n+'. Original revenue?',10*n,'Final amount is 120% of the original. Multiply by 5/6'],
['₹'+100*n+' rises 10% then falls 10%. Final amount?',99*n,'Multiply by 1.10 then 0.90, giving 99% of the base']])
series(9,'Profit rate|Marked price|Successive discounts',(n,b)=>[
['Cost ₹'+100*n+', sale ₹'+n*(100+b)+'. Profit percent?',b,'Divide profit '+n*b+' by cost and multiply by 100'],
['After 25% off, a bag costs ₹'+3*n+'. Marked price?',4*n,'The price paid is three quarters. Multiply by 4/3'],
['Two discounts of 20% and 10% on ₹'+100*n+'. Amount paid?',72*n,'Keep 80% and then 90% of that, or 72%']])
series(10,'Simple interest|Annual compounding|CI minus SI',(n,b)=>[
['Simple interest on ₹'+100*n+' at '+b+'% for 3 years?',3*n*b,'Principal × rate × years divided by 100'],
['Compound amount on ₹'+100*n+' for two years at 10% compounded annually?',121*n,'Multiply the starting amount by 1.1 twice'],
['At 10% annually on ₹'+100*n+', how much extra interest does annual compounding earn over simple interest in two years?',n,'Only the first year interest itself earns an extra 10%']])
series(11,'Arithmetic mean|Missing item|Weighted mean',(n,b)=>[
['Mean of '+[n,n+3,n+6].join(', ')+'?',n+3,'Equal spacing puts the mean at the middle number'],
['Average of four numbers is '+n+'. Three of them are '+(n-1)+', '+n+', '+(n+1)+'. Fourth?',n,'Subtract the first three from four times the mean'],
['Mix 2 kg at ₹'+n+'/kg with 3 kg at ₹'+(n+5*b)+'/kg. Cost per kg?',n+3*b,'Divide the sum of both costs by five']])
series(12,'Capital shares|Time weights|Unequal investments',(n,b)=>[
['Equal durations, capital ratio 3:5. Divide ₹'+8*n+'. First investor gets?',3*n,'Take three of eight equal parts'],
['Equal capital invested for '+b+' and 12 months. First share of ₹'+n*(b+12)+'?',n*b,'The profit ratio follows months invested'],
['A invests ₹'+n*100+' for 8 months, B ₹'+n*200+' for 6. B share of ₹'+n*5+'?',3*n,'Weights 8:12 reduce to 2:3. B gets three fifths']])
series(13,'Combined work|Inlet and leak|Workers and days',(n,b)=>[
['A finishes in '+3*n+' days, B in '+6*n+'. Days together?',2*n,'Add rates 2/'+6*n+' and 1/'+6*n+' then invert'],
['A tap fills in '+n+' hours. A leak drains in '+2*n+' hours. Net fill time?',2*n,'Subtract the leak rate from the fill rate, then invert'],
[b+' workers need '+2*n+' days. Days for '+2*b+' workers at the same rate?',n,'Twice as many workers halve the duration']])
series(14,'Distance|Train crossing|Boats and streams',(n,b)=>[
['Travel at '+(n+20)+' km/h for '+b+' hours. Distance in km?',(n+20)*b,'Multiply speed by time'],
['A '+10*n+' m train passes a '+10*b+' m platform at 36 km/h. Seconds?',n+b,'36 km/h is 10 m/s. Divide combined length by 10'],
['A boat goes downstream at '+(2*n+b)+' and upstream at '+b+' km/h. Current speed?',n,'Half the speed difference gives the current']])
series(15,'Linear equations|Square roots|Identities',(n,b)=>[
[b+'x + 7 = '+(b*n+7)+'. Find x.',n,'Subtract 7 then divide by '+b],
['Positive square root of '+n*n+'?',n,n+' × '+n+' gives the radicand'],
['If x + 1/x = '+n+', find x² + 1/x².',n*n-2,'Square the sum then subtract the cross term 2']])
series(16,'Angle sum|Similar lengths|Area scaling',(n,b)=>[
['Two angles measure '+n+'° and '+(b+20)+'°. Third angle in degrees?',160-n-b,'Subtract both angles from 180'],
['Similar triangles have length ratio 2:5. A side of '+2*n+' corresponds to what larger length?',5*n,'Multiply by 5/2'],
['Area '+n+' is enlarged by a length factor of '+b+'. New area?',n*b*b,'Area scales with the square of the length factor']])
series(17,'Circumference|Circle area|Tangent length',n=>[
['Radius '+n+' cm. Circumference in cm divided by π?',2*n,'Use 2πr and cancel π'],
['Diameter '+2*n+' cm. Area in square cm divided by π?',n*n,'Halve the diameter and square the radius'],
['Centre to external point '+5*n+' cm, radius '+3*n+' cm. Tangent length in cm?',4*n,'Radius and tangent are perpendicular. Use √(distance² − radius²)']])
series(18,'Triangle area|Cylinder|Cone',(n,b)=>[
['Triangle base '+2*n+' and perpendicular height '+b+'. Area?',n*b,'Half the product of base and height'],
['Cylinder radius '+b+' height '+n+'. Volume divided by π?',b*b*n,'Multiply radius squared by height'],
['Cone base area '+3*n+' and height '+b+'. Volume?',n*b,'One third of base area times height']])
series(19,'Tower height|Ratio of sides|Pythagorean identity',(n,b)=>[
['A 45° sight line from 2 m above level ground reaches a tower '+n+' m away. Tower height in metres?',n+2,'A 45° angle gives equal rise and run. Add 2 m'],
['A ladder makes angle θ with the floor. Length '+5*n+' m, sin θ = 3/5. Vertical height in metres?',3*n,'Height is ladder length times sine'],
[n+' sin² θ + '+n+' cos² θ + '+b+' = ?',n+b,'Factor the shared coefficient. Sine squared plus cosine squared equals one']])
series(20,'Bar comparisons|Pie shares|Simple probability',(n,b)=>[
['Bar totals for two days are '+(5*n+b)+' and '+2*n+'. Difference?',3*n+b,'Subtract the smaller value from the larger'],
['A sector spans '+4*n+'°. How many of 900 items does it represent?',10*n,'Multiply 900 by the sector angle over 360'],
['A bag has '+n+' red and '+(100-n)+' white beads. Random red draw probability in percent?',n,'Red count divided by total 100 then multiplied by 100']])
series(21,'Simplify radicals|Conjugates|Like surds',(n,b)=>[
['Find k in √'+(2*n*n)+' = k√2.',n,'Divide the radicand by two and take its positive square root'],
['Evaluate (√'+(n+4)+' + 2)(√'+(n+4)+' − 2).',n,'Difference of squares cancels cross terms'],
['Coefficient of √3 in '+n+'√3 + '+b+'√3?',n+b,'Add the coefficients sharing the same radical']])
series(22,'Slope|Intercept|Intersection',(n,b)=>[
['Slope through (1, 2) and (3, '+(2+2*n)+')?',n,'Divide rise by run of two'],
['x-intercept of y = '+b+'x − '+n*b+'?',n,'Set y to zero then divide by '+b],
['At what x do y = 3x + '+b+' and y = x + '+(2*n+b)+' intersect?',n,'Equate both expressions and solve 2x = '+2*n]])
series(23,'Centroid|Median recovery|Congruence',n=>[
['Median length '+3*n+'. Vertex to centroid?',2*n,'Take two thirds of the median'],
['Centroid to midpoint distance '+n+'. Entire median?',3*n,'The midpoint segment is one third of the median'],
['A triangle is congruent to one with sides '+[n,n+1,n+2].join(', ')+'. Perimeter?',3*n+3,'Congruence preserves each side. Add all three']])
series(24,'Chord length|Centre distance|Arc angle',n=>[
['Radius '+5*n+', perpendicular distance to chord '+3*n+'. Full chord length?',8*n,'Half chord equals √(radius² − distance²). Double it'],
['Radius '+5*n+', chord length '+6*n+'. Centre to chord distance?',4*n,'Use the right triangle with half the chord as a leg'],
['A minor arc has central angle '+2*n+'°. Inscribed angle on the opposite arc in degrees?',n,'The inscribed angle subtending that arc is half the central angle']])
series(25,'Angle totals|Diagonals|Trapezium',(n,b)=>[
['Interior angle sum in degrees for a convex '+n+'-gon?',180*(n-2),'Split into n − 2 triangles and multiply by 180'],
['Number of diagonals in a convex polygon with '+n+' sides?',n*(n-3)/2,'Each vertex connects to n − 3 non-neighbours. Divide by two for double counting'],
['Trapezium parallel sides '+n+' and '+(n+2*b)+', height 4. Area?',4*(n+b),'Multiply average parallel length by height']])
series(26,'Sphere surface|Hemisphere volume|Pyramid height',(n,b)=>[
['Sphere radius '+n+'. Surface area divided by π?',4*n*n,'Multiply squared radius by four'],
['Hemisphere radius '+3*n+'. Volume divided by π?',18*n**3,'Use two thirds of the radius cubed'],
['Pyramid volume '+n*b+' and base area '+3*b+'. Height?',n,'Divide three times the volume by the base area']])
series(27,'Degrees|Complements|Arc length',(n,b)=>[
['Convert '+n+'π/180 radians to degrees.',n,'Multiply by 180/π'],
['sin '+n+'° is the cosine of which acute angle in degrees?',90-n,'Complementary angles sum to 90°'],
['Arc subtends '+b+' radians at radius '+n+' (include repeated turns). Length?',n*b,'Multiply radius by angle in radians']])
series(28,'Class marks|Density|Class width',(n,b)=>[
['Find the midpoint of the class '+n+' to '+(n+2*b)+'.',n+b,'Average the two class limits'],
['Histogram frequency density '+n+', class width '+b+'. Frequency?',n*b,'Bar area is density times width'],
['Frequency '+n*b+', density '+b+'. Class width?',n,'Divide frequency by density']])
series(29,'Price balancing|Dilution|Target strength',(n,b)=>[
['Mix '+n+' kg at ₹50/kg with rice at ₹20/kg to average ₹30/kg. Cheaper kg required?',2*n,'₹20 surplus per costly kg balances two ₹10 shortfalls'],
['Water to add to '+n+' L of 30% solution for 10% strength in litres?',2*n,'Triple total volume to reduce concentration to one third. Subtract original volume'],
['Mix '+n+' L at 10% and '+2*n+' L at 40%. Litres of pure solute times 10?',9*n,'Add 0.1 times the first volume and 0.4 times the second, then multiply by ten']])
series(59,'Odd one out|Parity|Square test',(n,b)=>[
['Which number breaks the multiple-of-5 rule in '+[5*n,5*n+5,5*n+8,5*n+10].join(', ')+'?',5*n+8,'Only the value ending in 3 or 8 fails divisibility by 5'],
['How many even integers are there from 1 through '+(2*n+1)+'?',n,'One even number in each complete pair'],
['Which perfect square lies strictly between '+(n*n-1)+' and '+(n*n+b>=(n+1)**2?n*n+2:n*n+b)+'?',n*n,'The square of '+n+' is inside the interval']])
series(60,'Fixed gaps|Changing gaps|Alternating steps',(n,b)=>[
['Continue with equal jumps. '+[n,n+b,n+2*b,n+3*b].join(', '),n+4*b,'Add '+b+' once more'],
['Continue with consecutive even jumps. '+[n,n+2,n+6,n+12].join(', '),n+20,'After 2, 4 and 6, add 8'],
['Alternate +3 and doubling. '+[n,n+3,2*n+6,2*n+9].join(', ')+', ?',4*n+18,'The next operation doubles the last term']])
series(61,'Number analogy|Custom operator|Nested symbols',(n,b)=>[
['Use the rule double then add one. 5 maps to 11. What does '+n+' map to?',2*n+1,'Double the input, then add one'],
['If x ★ y = 4x − y, evaluate '+n+' ★ '+b+'.',4*n-b,'Subtract the second input from four times the first'],
['If x # y = 2x + y, find ('+n+' # '+b+') # 3.',4*n+2*b+3,'The inner result is '+(2*n+b)+'. Double it and add three']])
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ',codeWord=n=>letters[Math.floor(n/26)]+letters[n%26],alpha=w=>[...w].map(c=>letters.indexOf(c)+1)
series(62,'Letter sum|Cyclic shifts|Reverse alphabet',(n,b)=>{let w=codeWord(n*5),[a,c]=alpha(w);return [
['Using A = 1 through Z = 26, sum the letters of '+w+'.',a+c,'Add positions '+a+' and '+c],
['Advance each letter of '+w+' by '+b+' cyclically. Sum the new positions, A = 1.',(a+b-1)%26+(c+b-1)%26+2,'Wrap after 26, then add the two shifted positions'],
['Reverse numbering Z = 1 to A = 26. Find the total for '+w+'.',54-a-c,'Each reversed position is 27 minus its usual position']]})
series(63,'Opposite steps|Shortest path|Return journey',(n,b)=>[
['Travel '+(n+b)+' m east, then '+b+' m west. Distance from start?',n,'Cancel the westward distance'],
['Travel '+3*n+' m north and '+4*n+' m west. Direct distance back in metres?',5*n,'Use a 3–4–5 right triangle with scale factor '+n],
['Travel '+3*n+' m south and '+4*n+' m east then return directly. Total metres?',12*n,'Add both legs and the hypotenuse '+5*n]])
series(64,'Opposite ranks|Count between|Swap positions',(n,b)=>[
['A student is '+n+' from the front and '+b+' from the back. Total in line?',n+b-1,'Sum ranks and remove one duplicate'],
['How many strictly between ranks '+b+' and '+(n+b)+'?',n-1,'Subtract the ranks and exclude one endpoint'],
['A is at '+n+' from the left, B at '+(n+b)+' from the left, in a row of '+(3*n+b)+'. After swapping, A rank from right?',2*n+1,'Subtract the new left rank from total and add one']])
series(65,'Siblings|Family totals|Generation ages',(n,b)=>[
['There are '+n+' families each with two sisters and one brother. Total children?',3*n,'Each family has three children'],
['In '+n+' separate households each pair of parents has '+b+' children and one grandparent lives with them. Total people?',n*(3+b),'Count two parents, one grandparent and the children per home'],
['A child is '+n+' years old. The mother was 24 when the child was born. Her father was 28 when she was born. His age now?',n+52,'Add both generation gaps to the child’s age']])
series(66,'Set union|Neither group|Exclusive membership',(n,b)=>[
[n*3+' read A, '+n*2+' read B, '+n+' read both. How many read at least one?',4*n,'Subtract the intersection once from the sum'],
['Among '+n*6+' people, '+n*3+' swim, '+n*2+' run and '+n+' do both. How many do neither?',2*n,'Take the union away from the total'],
['Of '+(n+b)+' in chess and '+(n+2*b)+' in music, '+b+' do both. How many do exactly one?',2*n+b,'Subtract twice the overlap from the sum of group sizes']])
series(67,'Mirror clock|Quarter turns|Reflected coordinates',(n,b)=>[
['A clock reads '+Math.floor(n/60+1)+':'+String(n%60).padStart(2,'0')+'. How many minutes past 12 does its vertical mirror image show?',660-n,'Subtract the original minutes after 12 from 720'],
['An upward arrow makes '+n+' clockwise quarter turns. Final clockwise angle from up, 0 to 359 degrees?',n%4*90,'Keep the remainder on dividing by four, then multiply by 90'],
['Reflect ('+n+', '+b+') in the vertical axis. Distance between point and reflection?',2*n,'The horizontal coordinate changes sign. Double its magnitude']])
series(68,'Unfold a sheet|Several sheets|Count punches',(n,b)=>[
['Two exact half folds, '+n+' distinct off-crease punches through every layer. Holes after opening?',4*n,'Four layers per punch'],
['Stack '+n+' sheets, fold together in half, punch '+b+' distinct holes away from the fold. Total holes?',2*n*b,'Two layers per sheet per punch'],
['Three half folds gave '+8*n+' holes after opening. Number of separate off-crease punches through all layers?',n,'Eight layers per punch. Divide by eight']])
series(69,'Rectangles in a row|Squares in two rows|Grid rectangles',(n,b)=>[
['How many rectangles in a 1 × '+n+' grid, including squares?',n*(n+1)/2,'Choose two of the '+(n+1)+' vertical boundaries'],
['Total squares of any size in a 2 × '+n+' grid?',3*n-1,'Count '+2*n+' unit squares and '+(n-1)+' larger squares'],
['How many rectangles in a '+b+' × '+n+' grid including squares?',b*(b+1)*n*(n+1)/4,'Choose two horizontal and two vertical lines independently']])
series(70,'Fixed positions|Adjacent pairs|Ordered choices',(n,b)=>[
['There are '+n+' seats. A is two seats left of the last seat. Position from the left?',n-2,'Move two places back from '+n],
['Two friends must sit together in a row of '+n+' empty seats. Ways including either order?',2*(n-1),'There are '+(n-1)+' adjacent pairs and two orders'],
['Choose a chair and a different secretary from '+n+' people. Ordered choices?',n*(n-1),'Each chair has '+(n-1)+' possible partners']])
series(112,'Spaces|Capital letters|Characters',(n,b)=>[
['A line contains '+n+' words with a single space between consecutive words. Spaces?',n-1,'Each gap receives one space'],
[n+' lines each contain '+b+' uppercase initials. Number of uppercase characters?',n*b,'Multiply lines by initials per line'],
['Count characters in '+n+' five-letter words separated by one space, with no trailing space.',6*n-1,'Add five letters per word and one fewer space than words']])
series(113,'Accuracy|Speed|Remaining text',(n,b)=>[
['You type 100 characters with '+n+' mismatches. Accuracy in percent?',100-n,'Subtract errors from 100'],
['You type '+25*n+' characters in five minutes. WPM using five characters per word?',n,'Divide by five characters and then five minutes'],
['Of 2,000 characters, '+20*n+' are entered. Required characters per minute over the last 5 minutes?',400-4*n,'Subtract completed characters and divide by 5']])
series(114,'Frequency totals|Relative frequency|Missing class',(n,b)=>[
['Class counts '+n+', '+b+', '+2*n+'. Total?',3*n+b,'Add all three counts'],
['Frequency '+2*n+' in 200 observations. Relative frequency in percent?',n,'Divide by two to convert this count to percent'],
['Total '+(5*n+b)+', known frequencies '+2*n+' and '+b+'. Remaining count?',3*n,'Subtract known counts from total']])
series(115,'Odd sample|Even sample|Mode',(n,b)=>[
['Median of '+[n+2,n-1,n,n+3,n-2].join(', ')+'?',n,'Sort and take the third observation'],
['Median of '+[n+6,n,n+2,n+4].join(', ')+'?',n+3,'Average the middle pair '+(n+2)+' and '+(n+4)],
['Mode of '+[n,n+b,n+1,n+b,n-1].join(', ')+'?',n+b,'Only '+(n+b)+' appears twice']])
series(116,'Population variance|Standard deviation|Rescaling',(n,b)=>[
['Population variance of '+n+' and '+3*n+'?',n*n,'The mean is '+2*n+'. Both squared gaps equal '+n*n],
['Population standard deviation if variance is '+n*n+'?',n,'Take the nonnegative square root'],
['Var(X) = '+n+'. Find Var('+b+'X + 4).',n*b*b,'Translation leaves variance unchanged. Multiply by the squared scale']])
series(117,'Second moment|Third moment|Fourth moment',(n,b)=>[
['Second raw moment for equally likely 0 and '+2*n+'?',2*n*n,'Average their squared values'],
['Third raw moment of equally likely 0 and '+(2*n)+'?',4*n**3,'Cube both observations and average them'],
['Fourth central moment for equally likely ±'+n+'?',n**4,'Mean is zero. Both fourth powers are identical']])
series(118,'Prediction|Slope recovery|Covariance',(n,b)=>[
['Predict y at x = '+n+' if y = 2x + '+b+'.',2*n+b,'Double x then add the intercept'],
['The regression line through (0, 3) and (2, '+(2*n+3)+') has what slope?',n,'Divide change in y by two'],
['Correlation is 0.5, standard deviations are '+2*n+' and '+b+'. Covariance?',n*b,'Multiply correlation by both standard deviations']])
series(119,'Conditional share|Independent events|Union rule',(n,b)=>[
['Among 200 graduates, '+2*n+' are employed. Conditional employment percent?',n,'Divide the employed count by 200 then multiply by 100'],
['Independent events have probabilities '+n+'% and 50%. Joint probability per 1000?',5*n,'Multiply the probabilities then scale by 1000'],
['Event A has probability '+n+'%, B has 10% and both 2%. Union percent?',n+8,'Add the individual percentages and subtract the overlap']])
series(120,'Binomial mean|Binomial variance|Poisson sum',(n,b)=>[
['Expected successes in '+5*n+' independent trials with p = 0.2?',n,'Multiply n by p'],
['Binomial variance with '+4*n+' trials and success chance 1/2?',n,'Multiply trials by p(1 − p) = 1/4'],
['Two independent Poisson variables have means '+n+' and '+b+'. Variance of their sum?',n+b,'Each variance equals its mean and independent variances add']])
series(121,'Sampling step|Stratum allocation|Sampling fraction',(n,b)=>[
['Systematic sample of '+b+' from '+n*b+'. Step size?',n,'Divide population by sample size'],
['Take 20% of a stratum of '+5*n+'. Sample size?',n,'Divide the stratum size by five'],
['A sample has '+3*n+' out of 300 records. Sampling percentage?',n,'Divide sample size by three']])
series(122,'Confidence limits|Degrees of freedom|Standard error',(n,b)=>[
['Upper endpoint of estimate '+n+' ± '+b+'?',n+b,'Add the margin to the estimate'],
['One-sample t test, n = '+n+'. Degrees of freedom?',n-1,'Estimating one mean removes one degree of freedom'],
['Population SD '+n*b+' and '+b*b+' independent observations. Standard error of the mean?',n,'Divide SD by the square root of sample size']])
series(123,'F ratio|Between groups|Residual degrees',(n,b)=>[
['Between mean square '+n*b+', error mean square '+b+'. F ratio?',n,'Divide between by error mean square'],
['One-way ANOVA of '+n+' groups. Between-group degrees of freedom?',n-1,'Subtract one from group count'],
['One-way ANOVA, '+n+' groups of '+b+'. Residual degrees of freedom?',n*(b-1),'Subtract number of groups from total observations']])
series(124,'Moving mean|Trend line|Base comparison',(n,b)=>[
['Three-point moving mean of '+[n,n+b,n+2*b].join(', ')+'?',n+b,'Sum then divide by three'],
['Trend T = 30 + '+b+'t. Forecast for period '+n+'?',30+n*b,'Insert t in the trend equation'],
['Base output 25, current '+(25+n)+'. Index with base 100?',100+4*n,'Multiply current output by 100/25']])
series(125,'Posterior share|Competing sources|Expected true cases',(n,b)=>[
['Among 100 positive tests, '+n+' are true positives. Probability of disease given positive in percent?',n,'Use positive results as the denominator'],
['A produced '+n+' defective items and B produced '+(100-n)+'. Percent from B given a defective item?',100-n,'Divide B defects by combined defects and scale to 100'],
['Of '+100*b+' flagged records, '+n+'% are genuine. How many genuine records were flagged?',n*b,'Multiply the flagged count by the conditional fraction']])
series(126,'Z score|Normal symmetry|Exponential wait',(n,b)=>[
['Normal mean 20 and SD '+b+'. Standard score for '+(20+n*b)+'?',n,'Subtract the mean then divide by SD'],
['A normal distribution has mean '+(n+30)+'. Which value mirrors '+n+' around the mean?',n+60,'Reflect the 30-unit gap above the mean'],
['Exponential rate 1/'+n+' per minute. Mean wait in minutes?',n,'Mean is the reciprocal of the rate']])
series(127,'Laspeyres|Paasche|Fisher ideal',(n,b)=>[
['Base basket costs ₹200 at old prices and ₹'+(200+2*n)+' now. Laspeyres index?',100+n,'Price the same base basket twice and multiply the ratio by 100'],
['Current basket costs ₹50 at old prices and ₹'+(50+n)+' now. Paasche index?',100+2*n,'Use current quantities. Multiply current cost by two'],
['Laspeyres index '+n+', Paasche index '+4*n+'. Fisher ideal index?',2*n,'Take the geometric mean of both indices']])

const pairs={}
function deck(first,lines){lines.trim().split('\n').forEach((line,j)=>{let i=first+j;let extra=line.split('|').map(y=>y.split('~'))
pairs[i]=[...((i>=73&&i<=111)||i>=128?lessons[i][7].slice(0,2).map(x=>[x[1],x[0].split(' —')[0]]):[]),...extra]})}
deck(30,`
ship~Starts with the sound sh in shop|chair~Starts with the sound ch in cheese|knee~Starts with a silent k|hour~Begins with a silent h before the vowel sound in our|write~Starts with a silent w|phone~Letters ph give the initial f sound|thin~Begins with the voiceless th sound in thought|this~Begins with the voiced th sound in that
borrow~Take temporarily with a duty to return|lend~Give temporarily expecting return|arrive~Reach a destination|depart~Leave on a journey|purchase~Buy goods|repair~Fix something broken|request~Ask for something|refuse~Decline an offer
unhappy~Negative form of happy|rewrite~Write again|kindness~Noun describing the quality of being kind|teacher~Person who teaches|careless~Without care|useful~Of practical use|quickly~Adverb formed from quick|disagree~Have a different opinion, formed from agree
Rita~Subject in “Rita reads books.”|reads~Verb in “Rita reads books.”|books~Object in “Rita reads books.”|the boy~Subject in “The boy kicked a ball.”|kicked~Verb in “The boy kicked a ball.”|a ball~Object in “The boy kicked a ball.”|tea~Object in “We made tea.”|we~Subject in “We made tea.”
children~Plural of child|feet~Plural of foot|mice~Plural of mouse|women~Plural of woman|geese~Plural of goose|oxen~Plural of ox|leaves~Plural of leaf|teeth~Plural of tooth
me~Object form of I|them~Object form of they|us~Object form of we|hers~Independent possessive for she|himself~Reflexive form of he|yourselves~Reflexive for plural you|mine~Independent possessive for I|ours~Independent possessive for we
an hour~Indefinite article with hour|a university~Indefinite article with university|the Nile~Definite article with Nile|an umbrella~Indefinite article with umbrella|a European~Indefinite article with European|the Himalayas~Definite article with Himalayas|an honest man~Indefinite article with honest man|a one-way road~Indefinite article with one-way road
better~Comparative of good|worst~Superlative of bad|heavier~Comparative of heavy|most useful~Superlative of useful|less~Comparative of little in quantity|largest~Superlative of large|more careful~Comparative of careful|easiest~Superlative of easy
well~Adverb of manner corresponding to good|slowly~Adverb formed from slow|always~Frequency word meaning every time|never~Frequency word meaning at no time|yesterday~Adverb meaning the previous day|here~Adverb referring to this place|almost~Adverb meaning nearly|twice~On two occasions
does~Present simple auxiliary for he in a question with work|did~Past simple auxiliary in “___ you eat?” about yesterday|am~Present form of be with I|is~Present form of be with she|were~Past form of be with we|has~Present perfect auxiliary for it|have~Present perfect auxiliary for they|been~Past participle of be
walks~Simple present of walk with she|play~Simple present of play with they|is eating~Present continuous of eat with he|am reading~Present continuous of read with I|has gone~Present perfect of go with she|have seen~Present perfect of see with we|are waiting~Present continuous of wait with you|has been working~Present perfect continuous of work with he
wrote~Simple past of write|had eaten~Past perfect of eat|were talking~Past continuous of talk with they|saw~Simple past of see|had left~Past perfect of leave|was sleeping~Past continuous of sleep with she|bought~Simple past of buy|had been raining~Past perfect continuous of rain
will go~Simple future of go with will|will have left~Future perfect of leave|will be reading~Future continuous of read|rains~If it ___ tomorrow, we will stay home. Use rain in the first conditional|would travel~If I had the money now, I ___ more. Use travel with would|would have won~If we had trained, we ___. Use win with would|had known~If I ___ earlier, I would have called. Use know|arrives~Call when she ___. Use arrive for future time
at~Meet me ___ 6 pm. Exact time|on~We met ___ Monday. Weekday|in~She was born ___ 1999. Year|since~We have lived here ___ 2020. Starting point|for~They have waited ___ two hours. Duration|between~A road linking two villages runs ___ them|under~Directly below the table|through~From one end of a tunnel to the other, inside it
because~Introduces a reason, as in “I left ___ I was ill.”|although~Introduces a concession before a clause, meaning even though|and~Connects two added items|or~Presents a choice in either…|nor~Completes neither…|but~Completes not only… ___ also|unless~Means if not|while~Introduces simultaneous activity, meaning during the time that
is~Each of the boys ___ ready. Present of be|are~The scissors ___ sharp. Present of be|has~Everyone ___ a ticket. Present of have|have~Both players ___ time. Present of have|works~Neither answer ___. Simple present of work|play~Rani and Ravi ___ chess. Simple present of play|was~The news ___ welcome. Past of be|were~The police ___ nearby. Past of be
can~Present ability, three-letter modal|could~General ability in the past|must not~Strict prohibition using must|need not~No necessity using need|should~Advice in “You ___ rest.” using shall’s past form|may~Formal permission in “___ I enter?” beginning with m|would~Polite request in “___ you mind?”|shall~First-person suggestion in “___ we begin?” beginning with s
is written~Simple present passive of write with it|was built~Simple past passive of build with it|are cleaned~Simple present passive of clean with they|will be sent~Simple future passive of send|has been sold~Present perfect passive of sell with it|was being repaired~Past continuous passive of repair with it|can be done~Passive of can do|had been chosen~Past perfect passive of choose
then~Usual change of now in a later report|there~Usual change of here when reporting elsewhere|that day~Usual change of today in a later report|the next day~Usual change of tomorrow in a later report|the previous day~Usual change of yesterday in a later report|would~Backshift of will|could~Backshift of can|had seen~Full backshift of saw
goes~Correct go in “She go daily.”|wrote~Correct write in “He write yesterday.” Use simple past|children~Correct childrens in “The childrens ran.”|better~Remove redundancy in more better|an~Replace a before honest person|were~Correct was in “They was ready.”|seen~Replace saw in “I have saw it.”|does~Replace do in “He do not agree.”
discussed~Replace discussed about before the matter|returned~Remove redundancy in returned back|prefer tea to coffee~Correct prefer tea than coffee|senior to me~Correct senior than me|one of the boys~Correct one of the boy|fewer cars~Correct less cars in formal count usage|much water~Correct many water|has gone~Correct has went
scarce~Synonym of rare in supply|rapid~Synonym of swift|fragile~Synonym of easily broken|brief~Synonym of short in duration|expand~Antonym of shrink|ancient~Antonym of modern|accept~Antonym of reject|generous~Antonym of stingy
write~Put words on paper, sounds like right|their~Belonging to them|there~In that place|peace~Absence of war|piece~One part of a whole|flour~Powder used to make bread|flower~Bloom of a plant|hear~Perceive sound
spill the beans~Reveal a secret|break the ice~Start a friendly conversation in an awkward setting|once in a blue moon~Very rarely|under the weather~Feeling unwell|hit the nail on the head~Identify something exactly|call it a day~Stop work for now|cost an arm and a leg~Be very expensive|on the same page~In agreement
botanist~Scientist who studies plants|cartographer~Person who makes maps|polyglot~Person who knows many languages|optimist~Person expecting favourable outcomes|orphan~Child whose parents have died|biography~Account of another person’s life|autobiography~Writer’s account of their own life|library~Collection of books available for reading
accommodation~Correct accomodation|separate~Correct seperate|necessary~Correct neccessary|receive~Correct recieve|environment~Correct enviroment|government~Correct goverment|beginning~Correct begining|definitely~Correct definately
rose~The level ___ yesterday. Past of rise|risen~The river has ___. Participle of rise|closed~The road was ___ to traffic. Opposite of open|carefully~Read ___ before signing. Adverb of careful|because~We paused ___ it rained. Give the cause|until~We waited ___ the rain stopped. End point|resumed~We ___ our walk. Past of resume|safely~We arrived ___. Adverb of safe
BAC~Order by time. A noon, B dawn, C sunset|CAB~Order by time. A Tuesday, B Friday, C Monday of one week|ABC~Order by age. A infant, B teenager, C adult|CBA~Order the process. A harvest, B sow, C prepare soil|ACB~Order by calendar. A January, B June, C April|BCA~Order events. A arrive, B depart, C travel|ABDC~Order by year. A 1900, B 1920, C 2000, D 1950|DCAB~Order by time. A 9 pm, B 11 pm, C 5 pm, D 1 pm
rain~“Rain forced us indoors.” What caused the move?|Tuesday~“We arrived a day after Monday.” Which day?|two hours~“The shop now closes at 8 pm instead of 6 pm.” How much later?|bus~“The train was cancelled so Mira took the bus.” What did she use?|library~“Ravi returned a novel to the library.” Where?|four~“Of six chairs, two broke.” How many remained intact?|rising water~“The bridge was closed because the river rose.” What caused closure?|noon~“The meeting began at 11 am and lasted one hour.” When did it end?
`)
deck(71,`
Private check-in~A colleague seems upset and you want to offer discreet support|Compare original records~Two reports disagree on a quantity|Ask for consent~A friend’s photograph may be shared publicly|Invite quieter members~One person dominates a group discussion|Disclose the conflict~Your relative bids for a contract you assess|Correct the record~You discover your own published calculation error|Clarify the deadline~Two teams have different assumptions about the due date|Credit the contributor~A teammate’s idea is mistakenly attributed to you
saw~Carpenter’s tool for cutting timber|scissors~Tailor’s tool for cutting cloth|nest~Bird’s home|hive~Honeybee colony’s home|foal~Young horse|calf~Young cow|author~Person who writes a book|composer~Person who writes music
`)
deck(73,`
Harappa~Indus site on the Ravi in Punjab, Pakistan|Lothal~Gujarat site associated with a proposed dockyard|Kalibangan~Rajasthan site with evidence of a ploughed field|Rakhigarhi~Major Harappan settlement in Haryana’s Hisar district|Chanhudaro~Sindh settlement noted for bead making without a prominent citadel|Indus script~Still undeciphered writing on Harappan seals
Bindusara~Mauryan ruler between Chandragupta and Ashoka|Pataliputra~Main imperial capital of the Mauryas|Kalinga~War described in Major Rock Edict XIII|Megasthenes~Greek envoy at Chandragupta Maurya’s court|Kautilya~Traditional author associated with the Arthashastra|Sarnath~Original location of the lion capital used for India’s state emblem
Akbar~Emperor associated with Fatehpur Sikri|Shah Jahan~Emperor who commissioned the Taj Mahal|Sher Shah Suri~Sur ruler who defeated Humayun at Kannauj|Qutb al-Din Aibak~Founder of the Mamluk dynasty in Delhi|Razia~Woman who ruled Delhi from 1236|Krishnadevaraya~Tuluva ruler of Vijayanagara and author of Amuktamalyada
1765~Grant of Bengal Diwani to the Company|1793~Permanent Settlement introduced in Bengal|1858~Transfer of Company rule to the British Crown|1600~English East India Company royal charter|Lord Dalhousie~Governor-General associated with the Doctrine of Lapse|Lord Wellesley~Governor-General associated with the Subsidiary Alliance system
1885~First session of Indian National Congress|1905~Partition of Bengal under Curzon|1917~Gandhi’s Champaran satyagraha|1919~Jallianwala Bagh massacre|1920~Launch of Non-Cooperation|1929~Lahore Congress resolution for complete independence
1776~American Declaration of Independence|1917~Russian October Revolution|1918~Armistice ending fighting on the Western Front in World War I|1939~World War II begins in Europe|1945~United Nations comes into existence|1989~Fall of the Berlin Wall
Latitude~Angular distance north or south of Equator|Longitude~Angular distance east or west of Greenwich reference|Contour~Line joining equal elevations|Scale~Ratio of map distance to ground distance|Legend~Key explaining map symbols|North arrow~Map symbol indicating north
Ganga~Name taken by the combined Bhagirathi and Alaknanda|Yamuna~River joining Ganga at Prayagraj|Krishna~River rising near Mahabaleshwar|Kaveri~River rising at Talakaveri|Brahmaputra~River called Yarlung Tsangpo in Tibet|Tapi~West-flowing river rising near Multai
Dhaka~Capital of Bangladesh|Islamabad~Capital of Pakistan|Beijing~Capital of China|Naypyidaw~Capital of Myanmar|Malé~Capital of Maldives|Sri Jayawardenepura Kotte~Legislative capital of Sri Lanka
Weathering~Breakdown of rock in place|Magma~Molten rock below ground|Lava~Molten rock reaching the surface|Epicentre~Surface point directly above an earthquake focus|Delta~Sedimentary landform at a river mouth with distributaries|Meander~Bend in a river channel
Barometer~Instrument measuring atmospheric pressure|Rain gauge~Instrument collecting precipitation for measurement|Anemometer~Instrument measuring wind speed|Humidity~Water vapour content of air|Condensation~Water vapour becoming liquid|Monsoon~Seasonal reversal in prevailing winds
9 December 1946~First meeting of the Constituent Assembly|29 August 1947~Appointment of the Drafting Committee|24 January 1950~Members signed the Constitution|B. R. Ambedkar~Chairman of Drafting Committee|Rajendra Prasad~Permanent President of Constituent Assembly|Jawaharlal Nehru~Moved the Objectives Resolution
Article 14~Equality before law|Article 17~Abolition of untouchability|Article 21~Protection of life and personal liberty|Article 32~Right to constitutional remedies|Article 51A~Article listing fundamental duties|Part IV~Directive Principles of State Policy
Speaker~Presiding officer of Lok Sabha|Vice President~Ex officio Chairman of Rajya Sabha|President~Part of Parliament who summons each House|Article 110~Definition of Money Bill|Article 112~Annual financial statement|Article 108~Joint sitting of both Houses in certain cases
Part IX~Part dealing with Panchayats|Part IXA~Part dealing with municipalities|Eleventh Schedule~29 subjects associated with Panchayats|Twelfth Schedule~18 subjects associated with municipalities|Gram Sabha~Village body of registered voters|State Election Commission~Supervision of elections to local bodies
Deflation~Sustained fall in the general price level|Disinflation~Declining positive inflation rate|Real GDP~Domestic product at constant prices|Nominal GDP~Domestic product at current prices|CPI~Consumer price index abbreviation|Per capita output~Total output divided by population
Joule~SI unit of work|Watt~SI unit of power|Pascal~SI unit of pressure|Metre per second squared~SI unit of acceleration|Kilogram~SI base unit of mass|Second~SI base unit of time
Dispersion~Splitting white light into constituent colours by a prism|Diffraction~Spreading at a narrow opening|Concave mirror~Inward curved reflector|Convex mirror~Outward curved reflector used for a wider field|Convex lens~Thicker-centred lens converging light in air|Plane mirror~Flat reflector giving an equal-sized virtual image
Hydrogen~Element H|Sodium~Element Na|Iron~Element Fe|Carbon dioxide~Compound CO₂|Sodium chloride~Compound NaCl|Calcium carbonate~Compound CaCO₃
Mitochondrion~Organelle central to aerobic ATP production|Ribosome~Site of protein synthesis|Xylem~Plant tissue carrying water and minerals|Phloem~Plant tissue transporting sugars|Cell membrane~Selective boundary around cytoplasm|Cell wall~Rigid cellulose-rich outer layer in plants
Tiger~Secondary consumer in grass–deer–tiger|Decomposer~Organism breaking down dead organic matter|Herbivore~Animal feeding on plants|Omnivore~Animal eating both plants and animals|Food web~Network of feeding chains|Trophic level~Feeding position in a chain
Odissi~Classical dance of Odisha|Sattriya~Classical dance from Assamese monasteries|Bharatanatyam~Classical dance associated with Tamil Nadu|Manipuri~Classical dance from Manipur|Kathak~North Indian classical tradition associated with storytelling|Mohiniyattam~Kerala classical form known for graceful swaying
Badminton~Thomas Cup|Tennis~Davis Cup|Hockey~Sultan Azlan Shah Cup|Golf~Ryder Cup|Table tennis~Swaythling Cup|Chess~World Chess Federation’s sport
Premchand~Author of Godaan|George Orwell~Author of Animal Farm|R. K. Narayan~Author of Swami and Friends|Sarojini Naidu~Author of The Golden Threshold|B. R. Ambedkar~Author of Annihilation of Caste|M. K. Gandhi~Author of Hind Swaraj
PM-KISAN~Income support for eligible landholding farmer families|PMJDY~Jan Dhan financial inclusion programme|PMAY~Pradhan Mantri Awas housing programme|PMGSY~Rural road connectivity scheme|PMFBY~Pradhan Mantri crop insurance scheme|PM Ujjwala Yojana~LPG connections for women from eligible poor households
ICMR~Indian Council coordinating medical research|CSIR~Council of Scientific and Industrial Research|ICAR~Indian Council for agricultural research|DRDO~Defence Research and Development Organisation|BARC~Bhabha Atomic Research Centre|GSI~Geological Survey of India
`)
deck(99,`
ALU~Unit performing arithmetic and logic|Control unit~Processor unit coordinating instruction execution|Printer~Output device producing hard copies|Motherboard~Main board connecting components|Scanner~Device digitising paper documents|Speaker~Audio output device
Mouse~Hand-held pointer for clicking|Microphone~Sound input device|Webcam~Live video input device|HDMI~Digital audio and video display interface|Ethernet port~Socket for a wired local network cable|Touchscreen~Display accepting finger taps
ROM~Nonvolatile read-only memory|Cache~Fast memory holding frequently used data near a processor|HDD~Drive with magnetic spinning platters|Bit~Single binary digit|Byte~Group of eight bits|Optical disc~Removable medium read by a laser
Recycle Bin~Windows location for many recently deleted files|Folder~Container for organising files|Extension~Filename suffix indicating format|ZIP~Common compressed archive format|Restore~Recover data from a backup|Path~Address identifying a file location
Linux~Open source kernel used by Ubuntu|Android~Mobile operating system developed under Google’s leadership|Excel~Microsoft spreadsheet application|PowerPoint~Microsoft slide presentation application|Driver~Software enabling interaction with a device|Browser~Application for viewing web pages
Ctrl+X~Cut selected text|Ctrl+Z~Undo the last change|Ctrl+A~Select all in the active document|Ctrl+S~Save a document|Ctrl+P~Open the print dialog|Ctrl+F~Find text
Ctrl+U~Toggle underline in Word|Ctrl+L~Left align a paragraph in Word|Ctrl+R~Right align a paragraph in Word|Ctrl+E~Centre a paragraph in Word|Ctrl+J~Justify a paragraph in Word|Ctrl+Enter~Insert a manual page break in Word
MIN~Excel function for smallest numeric value|MAX~Excel function for largest numeric value|COUNT~Function counting numeric cells in a range|COUNTA~Function counting nonempty cells|IF~Choose between two results using a condition|SUMIF~Sum entries meeting a single criterion
F5~Start PowerPoint show from beginning in Windows|Shift+F5~Start show at current slide|Ctrl+M~Insert new PowerPoint slide|Slide sorter~View for rearranging slide thumbnails|Notes~Speaker reminders for individual slides|Slide master~Central control of common slide design
URL~Address of a web resource|Hyperlink~Clickable reference to another resource|Bookmark~Saved browser shortcut to a page|History~Browser record of visited pages|Cookie~Small site data item sent with matching requests|Search engine~Service indexing pages for searches
Cc~Visible carbon copy field|Subject~Short heading of an email|Attachment~File included with a message|Draft~Unsent saved message|Spam~Unsolicited bulk email|OTP~One-time password abbreviation
DNS~Resolves domain names to addresses|LAN~Network covering a local area|WAN~Network spanning a wide area|SMTP~Protocol used for sending email|IP~Internet Protocol abbreviation|Wi-Fi~Wireless local networking technology
Ransomware~Malware demanding payment after locking data|Spyware~Software secretly collecting user information|Keylogger~Program recording keystrokes|Antivirus~Tool for detecting malicious software|Firewall~Control filtering network traffic|Patch~Update correcting a software flaw
`)
deck(128,`
Accrual~Recognise income when earned rather than on cash receipt|Consistency~Apply comparable methods across periods|Prudence~Exercise caution under uncertainty|Materiality~Significance of information to decisions|Historical cost~Record initial acquisition at purchase cost|Matching~Recognise costs alongside related revenues
Debit purchases~Goods for resale bought for cash under periodic inventory, noncash side|Credit sales~Goods sold for cash, revenue side|Debit rent expense~Current rent paid, noncash side|Credit cash~Payment of wages in cash, cash side|Debit drawings~Proprietor withdraws cash personally, noncash side|Credit payable~Credit purchase from supplier, supplier side
Posting~Transfer journal amounts to individual accounts|Narration~Brief explanation beneath a journal entry|Cash book~Book for cash and bank transactions|Purchases book~Special book for credit purchases of resale goods|Sales book~Special book for credit sales of goods|Journal proper~Book for entries outside special journals
Error of principle~Machinery incorrectly charged to routine repairs|Compensating errors~Independent mistakes cancelling each other|Suspense account~Temporary account for an unexplained difference|Trial balance~Schedule comparing debit and credit totals|Wrong account~Correct amount debited to another customer|Reversal~Debits and credits fully interchanged
Bank charges~Fees deducted directly by the bank|Direct deposit~Customer pays into account without an initial cash book entry|Standing instruction~Authorisation for regular bank payment|Dishonoured cheque~Deposited instrument returned unpaid|Overdraft~Bank balance representing money owed to the bank|Reconciliation~Explanation of differences between book and bank balances
Direct materials~Raw inputs traceable to output|Prime cost~Direct material plus direct labour and direct expenses|Factory overhead~Indirect manufacturing costs|Work in progress~Partly completed units|Finished goods~Completed products awaiting sale|Gross profit~Net sales less cost of goods sold
Asset~Resource controlled by the business|Liability~Present obligation from past events|Equity~Residual interest after deducting liabilities|Gross margin~Gross profit as a percentage of sales|Net profit~Residual income after all expenses|Working capital~Current assets less current liabilities
Capital receipt~Proceeds from issuing shares|Revenue receipt~Cash from normal trading sales|Prepaid expense~Payment for a future period’s insurance|Accrued expense~Current wages owing at period end|Drawings~Proprietor’s personal cash withdrawal|Capitalisation~Adding directly attributable installation costs to machine cost
Residual value~Estimated net disposal value at end of useful life|Depreciable amount~Cost less residual value|Straight line~Equal periodic charge with unchanged estimates|Written down value method~Fixed rate applied to declining book amount|Carrying amount~Cost less accumulated depreciation and impairment under cost model|Useful life~Expected period of use by entity
FIFO~Oldest costs assigned first to issues|Weighted average~Total cost of available units divided by quantity|Net realisable value~Expected selling price less completion and selling costs|Closing inventory~Goods unsold at period end|Opening inventory~Goods on hand at period start|Cost of sales~Opening goods plus net purchases less closing goods for a trader
Subscription outstanding~Current membership dues not yet received|Subscription in advance~Dues collected for a future period|Capital fund~Nonprofit residual assets after liabilities|Surplus~Income above expenditure|Deficit~Expenditure above income|Restricted donation~Gift limited to a defined purpose
Payee~Party named to receive payment|Acceptor~Drawee after accepting the bill|Endorsement~Signed transfer of bill rights|Discounting~Obtaining cash from bank before maturity against a bill|Maturity~Date when payment becomes due|Dishonour~Failure to pay an accepted bill when due
General ledger~Main ledger containing nominal accounts and control accounts|Control account~Summary of individual balances in a subsidiary ledger|Sales returns~Goods returned by customers|Purchase returns~Goods returned to suppliers|Discount allowed~Reduction granted to a debtor on settlement|Discount received~Reduction obtained from a creditor on settlement
Article 112~Union annual financial statement|Article 110~Definition of Money Bill|Article 266~Consolidated Funds and public accounts|Article 267~Contingency Fund provision|Article 279A~GST Council|Article 151~Reports of the Comptroller and Auditor General
Scarcity~Resources limited relative to wants|Production frontier~Boundary of maximum feasible output combinations|Economic growth~Outward expansion of production capacity|Trade-off~Giving up some output to obtain more of another|Positive economics~Testable descriptive economic analysis|Normative economics~Value judgements about what ought to be
Equilibrium~Quantity demanded equals quantity supplied|Demand increase~Demand curve shifts right|Supply decrease~Supply curve shifts left|Price ceiling~Legal maximum price|Price floor~Legal minimum price|Complementary goods~Goods typically used together
Unit elasticity~Magnitude of own-price demand elasticity equals one|Perfectly inelastic demand~Vertical demand curve|Perfectly elastic demand~Horizontal demand curve|Income elasticity~Demand responsiveness to income|Cross elasticity~Demand responsiveness to another good’s price|Price elasticity of supply~Quantity supplied responsiveness to own price
Total utility~Overall satisfaction from consumption|Budget line~Bundles exhausting a fixed budget at given prices|Marginal rate of substitution~Trade between goods preserving satisfaction|Normal good~Demand rises with income, other factors fixed|Inferior good~Demand falls with income, other factors fixed|Consumer surplus~Willingness to pay less amount actually paid
Fixed cost~Cost unchanged by output in the short run|Variable cost~Total cost component changing with production|Marginal cost~Extra cost for one additional unit|Average cost~Total cost divided by output|Average product~Total product per unit of variable input|Marginal product~Added output from one extra input unit
Perfect competition~Many price takers selling identical goods|Monopolistic competition~Many firms selling differentiated products with free entry|Monopsony~Single buyer|Duopoly~Exactly two sellers|Cartel~Firms coordinating output or prices by agreement|Product differentiation~Distinguishing a product from rival offerings
Tertiary sector~Providing transport services|Public sector~Enterprise owned and controlled by government|Private sector~Enterprise owned by private individuals|Cooperative~Enterprise jointly owned by members for mutual benefit|Intermediate goods~Goods used up in producing other goods|Final goods~Goods bought for final use
Income method~Aggregates earnings generated in production|Output method~Aggregates value added across producers|Expenditure method~Adds final spending including net exports|Net exports~Exports less imports|NDP~GDP less consumption of fixed capital|GNI~GDP plus net primary income from abroad
Population density~Population per unit area|Birth rate~Annual live births per thousand people|Death rate~Annual deaths per thousand people|Natural increase~Births less deaths|Headcount ratio~Share below poverty line|Migration~Change in usual place of residence
Frictional unemployment~Short gap while searching between jobs|Structural unemployment~Mismatch between worker skills and available jobs|Cyclical unemployment~Joblessness caused by recession|Labour force~Employed plus unemployed seeking and available for work|Physical infrastructure~Roads and electric grids|Social infrastructure~Schools and hospitals
Liberalisation~Reduction of administrative restrictions|Globalisation~Increasing integration with world markets|Delicensing~Removal of industrial licensing requirements|Tariff reduction~Lowering import duties|FDI~Foreign direct investment abbreviation|Devaluation~Official reduction of currency value under a fixed exchange rate
Repo rate~Rate for central bank lending under repurchase agreements|CRR~Cash reserve ratio abbreviation|SLR~Statutory liquidity ratio abbreviation|Commercial bank~Institution accepting deposits and making loans|Open market operations~Central bank purchases or sales of government securities|Legal tender~Money recognised by law for settling debts
Revenue deficit~Revenue expenditure less revenue receipts|Primary deficit~Fiscal deficit less interest payments|Trade balance~Goods exports less goods imports|Current account~External account including goods, services and income flows|Capital expenditure~Government outlay creating assets or reducing liabilities|Direct tax~Tax imposed directly on income or profits
Digital signature~Cryptographic verification of signer and document integrity|Interoperability~Ability of different systems to exchange usable data|Accessibility~Design enabling people with disabilities to use services|Data minimisation~Collect only information needed for a specified purpose|Grievance portal~Online channel specifically for filing complaints|Open data~Public datasets available for reuse
`)

const levels=['Foundation','Intermediate','Advanced'],studyModels=i=>drills[i]?.names||['Match clues to terms','Match terms to clues','Check statements']
const combos={}
function groups(len,start=0){
 if(!len)return [[]]
 let result=[]
 for(let j=start;j<=8-len;j++)for(let tail of groups(len-1,j+1))result.push([j,...tail])
 return result
}
function stable(list,seed){
 let a=list.slice()
 for(let j=a.length-1;j>0;j--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let k=seed%(j+1);[a[j],a[k]]=[a[k],a[j]]}
 return a
}
function recall(i,m,z,tier){
 const set=pairs[i],size=(z<24?2:z<52?3:4)+(tier==2?1:0),seed=131*i+73*m+z*19+8
 const pool=combos[size]??=groups(size)
 const slots=stable(pool,i*37+m*71+23)
 let ranks=stable(slots[(z<24?Math.floor(z/2):z<52?12+Math.floor((z-24)/2):26+Math.floor((z-52)/2))%pool.length],seed)
 if(lessons[i][0]>=4)ranks=stable(slots[(z<24?z:z<52?z-24:z-52)%pool.length],seed)
 let rest=stable(set.map((_,k)=>k).filter(k=>!ranks.includes(k)),seed),sep='  •  '
 const explain=ranks.map(k=>set[k][0]+' — '+set[k][1]).join('\n')
 if(m<2){
 let prompt=(m?'Which clues fit these terms in order?':'Which answers fit these clues in order?')+'\n'+ranks.map((k,j)=>(j+1)+'. '+set[k][1-m]).join('\n')
 let out=r=>r.map(k=>set[k][m]).join(sep)
 let a=out(ranks),b=ranks.slice(),c=ranks.slice(),d=ranks.slice()
 b[z%size]=rest[0];c[(z+1)%size]=rest[1];d[z%size]=rest[0];d[(z+1)%size]=rest[1];if(size>2){let r=(z+2)%size;b[r]=c[r]=rest[2]}
 return [prompt,a,explain,[a,out(b),out(c),out(d)]]
 }
 let mask=stable([...Array(2**size).keys()],seed*3571),bits=mask[0],wrong=ranks.filter((k,j)=>!(bits>>j&1)),names=ranks.map((k,j)=>bits>>j&1?k:wrong.length===1?rest[0]:wrong[(wrong.indexOf(k)+1)%wrong.length])
 let prompt='Which numbered pairs are correct?\n'+ranks.map((k,j)=>(j+1)+'. '+set[names[j]][0]+' — '+set[k][1]).join('\n')
 let labels=mask.slice(0,4).map(n=>ranks.map((_,j)=>n>>j&1?j+1:0).filter(Boolean).join(', ')||'None')
 return [prompt,labels[0],explain,labels]
}
function problem(i,k){
 const s=lessons[i][0],m=Math.floor(k/80),z=k%80,tier=s<4?1+z%2:2,level=z<24?0:z<52?1:2
 let [q,a,e,opts]=drills[i]?num(i,m,z):recall(i,m,z,tier)
 if(drills[i]&&(tier===2&&level>0||level===2)){
 const other=m,[q2,a2,e2,opts2]=num(i,other,(z*17+13)%80)
 if(level===2&&tier===2){
 let factor=2+z%3,total=Number(a)*factor+Number(a2)
 q='Find '+factor+'A + B using the numerical answers below.\nA. '+q+'\nB. '+q2
 e='A. '+e+'\nB. '+e2+'\n'+factor+' × '+a+' + '+a2+' = '+total
 a=String(total);opts=[a,String(total+factor),String(total>0?total-1:1),String(total+factor+1)]
 }else{
 q='Solve both. Select the ordered pair (A, B).\nA. '+q+'\nB. '+q2
 let pair=(u,v)=>'('+u+', '+v+')'
 e='A. '+e+'\nB. '+e2
 opts=[pair(a,a2),pair(a,opts2[1]),pair(opts[1],a2),pair(opts[1],opts2[1])];a=opts[0]
 }}
 return {i,k:'v1.'+k,s,q,a,e,opts,m,tier,level}
}
function lookup(id){
 let [i,k]=id.split('-')
 if(/^v1\.\d+$/.test(k)&&+k.slice(3)<240&&ids.includes(+i))return problem(+i,+k.slice(3))
 return bank.find(x=>key(x)===id)
}
function savedItems(){return Object.keys(D.marks).filter(k=>k.includes('-')&&D.marks[k]).map(lookup).filter(Boolean)}
function selection(s,i=-1){return {s,i,m:-1,t:s<4?1:2,l:-1,mode:0,n:10,clock:false,number:false}}
let P=selection(0)
function openBank(i){P=selection(lessons[i][0],i);go('Practice',-1)}
function chooseStep(k,v){
 if(k=='s')P=selection(v)
 else if(k=='i'){P.i=v;P.m=-1}
 else P[k]=v
 render()
 if(k=='i'||k=='s')scrollTo(0,0)
}
function trail(i,last){let n=0,c=0;for(let j=0;j<240;j++){let r=last.get(i+'-v1.'+j);if(r){n++;if(r.ok)c++}}return [n,c]}
function catalog(){
 return (P.i<0?by(P.s):[P.i]).flatMap(i=>Array.from({length:240},(_,k)=>({i,k,m:Math.floor(k/80),tier:P.s<4?1+k%2:2,l:k%80<24?0:k%80<52?1:2,id:i+'-v1.'+k})))
}
function filtered(last){
 let arr=catalog().filter(x=>(P.m<0||x.m===P.m)&&(P.t===0||x.tier===P.t)&&(P.l<0||x.l===P.l))
 return arr.filter(x=>[true,!last.has(x.id),last.get(x.id)?.ok===false,D.marks[x.id]][P.mode])
}
function currentLog(){return new Map(D.log.map(x=>[x.key,x]))}
function segments(k,entries){return '<div class="row">'+entries.map(([v,t])=>btn(t,"chooseStep('"+k+"',"+v+")",P[k]===v?'primary':'')).join('')+'</div>'}
function practice(){
 const last=currentLog(),s=P.s,i=P.i,top=i===-1,wide=i===-2
 let h='<h1>Chapter practice</h1><div class="row"><label>Subject　<select onchange="chooseStep(\'s\',+this.value)">'+opt(subjects,s)+'</select></label>'+link('Original 567 questions','Classic')+'</div>'
 if(top)return h+'<div class="row"><h2>'+subjects[s]+'</h2><span class="right"></span>'+btn('Mix all chapters →',"chooseStep('i',-2)")+'</div><p>Choose a chapter, then practise one model or mix all three. Each chapter includes 240 generated variants. Counts show your submitted attempts.</p>'+(s===5?link('Open the timed typing lab','Typing lab'):'')+'<div class="grid">'+by(s).map((id,j)=>{let [n,c]=trail(id,last);return '<button class="tile" onclick="chooseStep(\'i\','+id+')"><span class="tag">'+(j+1)+'</span><span><b>'+esc(lessons[id][1])+'</b><small>'+n+' / 240 attempted · '+c+' correct</small>'+bar(n,240)+'</span>›</button>'}).join('')+'</div>'
 const q=filtered(last),n=Math.min(P.n||Math.min(240,q.length),q.length),fresh=q.filter(x=>!last.has(x.id)).length
 return h+btn('← '+subjects[s],"chooseStep('i',-1)",'text')+'<h2>'+(wide?'All chapters mixed':esc(lessons[i][1]))+'</h2>'+
 '<div class="card"><h3>1　Question model</h3>'+segments('m',[[-1,'All models mixed'],...(wide?[]:studyModels(i).map((x,j)=>[j,x]))])+
 '<h3>2　Exam tier</h3>'+segments('t',s<4?[[1,'Tier I · 120 per chapter'],[2,'Tier II · 120 per chapter']]:[[2,s===5?'Tier II · DEST theory':s===6?'Tier II · Statistics':s===7?'Tier II · Finance & economics':'Tier II · Computer']])+
 '<h3>3　Level</h3>'+segments('l',[[-1,'Mixed levels'],...levels.map((x,j)=>[j,x])])+
 '<h3>4　Practice set</h3>'+segments('mode',[[0,'All'],[1,'Unseen'],[2,'Retry mistakes'],[3,'Saved']])+
 '<div class="row"><label>Questions　<select onchange="chooseStep(\'n\',+this.value)">'+[5,10,20,25,50,100,0].map(v=>'<option value="'+v+'" '+(P.n===v?'selected':'')+'>'+(v||(wide?'Up to 240':'All matching'))+'</option>').join('')+'</select></label></div>'+
 '<label><input type=checkbox '+(P.clock?'checked':'')+' onchange="P.clock=this.checked"> Timed · one minute per question</label>'+
 '<label><input type=checkbox '+(P.number?'checked':'')+' onchange="P.number=this.checked"> Type single numerical answers</label>'+
 '<div class="focus"><b>'+q.length+' matching · '+fresh+' unseen</b><br>'+(s===5?'Typing theory · unpenalised':P.t===1||s>=6?'+2 correct · −0.5 incorrect':'+3 correct · −1 incorrect')+' · Skips score zero</div>'+
 (n?btn('Start '+n+' questions →','startSet()','primary'):'<p>No matches. Try All or Mixed levels.</p>')+
 (i>=0?link('Review lesson','Lesson',i):'')+'</div><p>Original exercises, not previous-year papers. Levels describe practice complexity. '+(wide?'Mixed sets rotate across chapters.':drills[i]?'Models use changing values. Higher levels combine calculations.':'These models recombine eight clue–answer pairs. Higher levels link more facts.')+' Tier labels indicate the training track, not a verified exam difficulty.</p>'
}
function balanced(a,n,last){
 let out=[]
 for(let seen of [false,true]){
 let buckets=new Map()
 for(let x of shuffle(a))if(last.has(x.id)===seen){let k=P.i<0?x.i:x.m;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(x)}
 while(out.length<n&&buckets.size)for(let [k,b] of buckets){out.push(b.pop());if(!b.length)buckets.delete(k);if(out.length>=n)break}
 }
 return out.map(x=>problem(x.i,x.k))
}
function startSet(){
 let last=currentLog(),arr=filtered(last),q=balanced(arr,P.n||Math.min(arr.length,240),last)
 if(!q.length)return
 let easy=P.t===1||P.s>=6,typing=P.s===5
 start('Tier '+(P.t===1?'I':'II')+' practice',[{q,min:P.clock?q.length:0}],typing?1:easy?2:3,typing?0:easy?0.5:1,null,P.number)
}
function tagQ(x){return x.m==null?'':'<p><span class="tag">'+esc(lessons[x.i][1])+'</span>　'+esc(studyModels(x.i)[x.m])+' · '+levels[x.level]+'</p>'}
function breakdown(e){
 if(e.all[0].m==null)return ''
 let rows=new Map()
 for(let x of e.all){let label=lessons[x.i][1]+' · '+studyModels(x.i)[x.m],r=rows.get(label)||[0,0];r[0]+=+x.ok;r[1]++;rows.set(label,r)}
 return '<div class="card"><h2>Model results</h2>'+[...rows].map(([k,[a,b]])=>'<p>'+esc(k)+' · '+a+'/'+b+'</p>').join('')+link('Return to practice','Practice',-1,'primary')+'</div>'
}
function examPool(s,n,tier){
 let chapters=by(s)
 function draw(indices,count){
 let bucket=shuffle(indices).map(i=>shuffle(Array.from({length:240},(_,k)=>k).filter(k=>s>=4||1+k%2===tier)).map(k=>[i,k])),out=[]
 while(out.length<count){for(let a of bucket){if(out.length===count)break;let [i,k]=a.pop();out.push(problem(i,k))}}
 return out}
 return s===7?[...draw(chapters.slice(0,13),40),...draw(chapters.slice(13),60)]:draw(chapters,n)
}

let active=Date.now();for(let ev of ['keydown','pointerdown','scroll'])addEventListener(ev,()=>active=Date.now())
setInterval(()=>{if(!document.hidden&&Date.now()-active<120000&&['Test','Lesson','Revision','Library','Typing lab'].includes(page)){D.time[day()]=(D.time[day()]||0)+5;save()}},5000)
if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
init()
