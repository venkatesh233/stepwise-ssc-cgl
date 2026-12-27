// Preserve every saved lesson ID while giving lessons, videos, tests and the planner one sequence.
const paths=[
 [
 ['Numbers & operations',[0,1,2,3,4,5,6]],
 ['Ratio, percentage & averages',[7,8,11,29]],
 ['Commercial maths',[9,10,12]],
 ['Work, speed & distance',[13,14]],
 ['Algebra & graphs',[15,21,22]],
 ['Geometry',[16,23,17,24,25]],
 ['Mensuration',[18,26]],
 ['Trigonometry',[19,27]],
 ['Data interpretation & probability',[28,20]]
 ],
 [
 ['Reading & word basics',[30,31,32,55]],
 ['Sentence structure & parts of speech',[33,34,35,36,37,39,38,43,44]],
 ['Tenses & agreement',[40,41,42,46,45]],
 ['Voice & reported speech',[47,48]],
 ['Vocabulary for the exam',[51,52,53,54]],
 ['Error spotting & correction',[49,50]],
 ['Passages & sentence order',[56,57,58]]
 ],
 [
 ['Classification, analogy & series',[59,61,60]],
 ['Letters, codes & words',[62,72]],
 ['Directions, rank & relationships',[63,64,65]],
 ['Logical reasoning & puzzles',[66,70,71]],
 ['Non-verbal reasoning',[67,68,69]]
 ],
 [
 ['Indian & world history',[73,74,75,76,77,78]],
 ['Geography & maps',[79,82,83,80,81]],
 ['Constitution & government',[84,85,86,87]],
 ['Economy & public schemes',[88,97]],
 ['Physics & chemistry',[89,90,91]],
 ['Biology & environment',[92,93]],
 ['Culture, sports & general knowledge',[94,95,96,98]]
 ],
 [
 ['Computer fundamentals',[99,100,101]],
 ['Windows, files & shortcuts',[103,102,104]],
 ['Word, Excel & PowerPoint',[105,106,107]],
 ['Internet, networks & security',[110,108,109,111]]
 ],
 [['Keyboard technique',[112]],['Speed & proofreading',[113]]],
 [
 ['Descriptive statistics',[114,115,116,117]],
 ['Correlation & regression',[118]],
 ['Probability & distributions',[119,125,120,126]],
 ['Sampling & inference',[121,122,123]],
 ['Time series & index numbers',[124,127]]
 ],
 [
 ['Accounting foundations',[128,129,130,131,132]],
 ['Adjustments & valuation',[135,136,137]],
 ['Financial statements',[133,134]],
 ['Special accounts',[138,139,140]],
 ['Microeconomics',[142,143,144,145,146,147]],
 ['Indian economy',[148,149,150,151,152]],
 ['Public finance, banking & governance',[141,153,154,155]]
 ]
]
const courseOrder=paths.map(units=>units.flatMap(u=>u[1]))
const paperOrder=[2,3,0,1,4,5,6,7]

const subjects=['Mathematics','English','Reasoning','General awareness','Computer knowledge','Typing & DEST','Statistics','Finance & economics'],langs=['English','తెలుగు','हिन्दी'],languages=['English','Telugu','Hindi'],colors=['dceee7','ebe5fc','ffedd2','dceefa','fae1e3','e6ecfc','eaeae2','f9ecd8'],icons=['M5 3h14v18H5z M8 7h8M8 11h1m3 0h1m3 0h.1M8 15h1m3 0h1m3 0h.1','M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5Q17 2 12 6v14','M12 2l5 5-5 5-5-5zM6 12l5 5-5 5-5-5zM18 12l5 5-5 5-5-5z','M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0h20M12 2q-9 10 0 20 9-10 0-20','M2 4h20v13H2zM12 17v4m-5 0h10','M2 6h20v12H2zM6 10h1m3 0h1m3 0h1m3 0h.1M8 14h8','M4 20v-6m7 6V8m7 12V3','M2 8l10-6 10 6zM5 10v8m7-8v8m7-8v8M2 21h20']
const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+p+'"/></svg>'
const menuList=[['Dashboard','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],['Roadmap',icons[1]],['Study plan','M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15h3'],['Practice','M4 20l1-5L17 3l4 4L9 19zM14 6l4 4'],['Mock exams',icons[0]],['Typing lab',icons[5]],['Revision','M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2'],['Progress',icons[6]],['Library','M4 4v16m5-16v16m4-15 5 14'],['Lectures','M3 4h18v16H3zM10 9l5 3-5 3z'],['Exam guide',icons[3]],['Settings','M2 7h5m4 0h11M2 17h11m4 0h5M7 5h4v4H7zM13 15h4v4h-4z']]
const art=`<svg viewBox="0 0 550 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gl"><stop stop-color="#104c43"/><stop offset="1" stop-color="#104c43" stop-opacity="0"/></linearGradient><linearGradient id="sky" x2=".9" y2=".45"><stop stop-color="#104c43"/><stop offset="1" stop-color="#489881"/></linearGradient></defs><rect width="550" height="260" fill="url(#sky)"/><circle cx="406" cy="107" r="81" fill="#fbe19a" opacity=".11"/><circle cx="406" cy="107" r="61" fill="#ffdf96"/><path d="M60 185L217 85 282 128 334 76 399 138 514 67 570 100V270H0" fill="#75b199"/><path d="M20 172Q160 70 310 170L465 101 550 126V270H0" fill="#3a927d"/><path d="M0 125Q140 123 323 204Q475 137 550 155V270H0" fill="#1e7061"/><path d="M90 270Q230 193 320 172T470 100L560 127V270" fill="#144f47"/><path d="M460 105Q358 152 380 165C456 187 462 195 377 212Q293 232 343 270H240Q209 221 362 203C532 184 239 181 460 105" fill="#e9ca84"/><path stroke="#f8e9bf" stroke-width="3" d="M459 105V39"/><path d="M460 39q20 9 43 2l-8 12 8 12q-23 7-43-2" fill="#ffab60"/><path stroke="#113f39" stroke-width="2.5" fill="none" d="M280 58q8-2 13 5 2-9 12-10m-49 23q6-1 10 4 2-6 9-7m46-36q6-1 10 4 2-6 9-7"/>${[150,196,230,480,517,548].map((x,i)=>'<path transform="translate('+x+' '+(i<3?250:280)+') scale('+(i%3+2)/3+')" fill="#093e38" d="M0 0h5v-20h24L13-50h11L10-76h8L2-119-15-76h8l-15 26h12l-17 30H0z"/>').join('')}<rect width="260" height="270" fill="url(#gl)"/></svg>`
const $=id=>document.getElementById(id),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`,link=(t,p,a=0,c='text')=>btn(t,`go('${p}',${a})`,c),opt=(arr,v)=>arr.map((x,i)=>`<option value="${i}" ${i==v?'selected':''}>${esc(x)}</option>`).join(''),bar=(n,d)=>`<span class="bar"><i style="width:${100*n/(d||1)}%"></i></span>`,cards=a=>a.join('')||'<p>Nothing here yet.</p>',day=(t=Date.now())=>new Date(t-new Date(t).getTimezoneOffset()*60000).toISOString().slice(0,10),DAY=86400000
const lessons=[...core,...words].sort((a,b)=>a[0]-b[0]),ids=lessons.map((_,i)=>i),by=s=>courseOrder[s]||[],bank=lessons.flatMap((l,i)=>l[7].map(([q,a,b,c,d,e],k)=>({i,k,q,a,opts:[a,b,c,d],e,s:l[0]})))
let D={version:1,last:0,goal:80,hours:1,lang:0,sub:{},local:{},notes:{},marks:{},scores:{},due:{},log:[],tests:[],typing:[],time:{},reviews:[],rest:[],pref:[0,1,2,3,4,5],size:16},db,page='Dashboard',arg=0,timer,exam,typing,filter=null,cardIndex=0
function save(){try{localStorage.setItem('stepwise1',JSON.stringify(D))}catch{}if(db)db.transaction('state','readwrite').objectStore('state').put(D,'me')}
function init(){try{D=JSON.parse(localStorage.getItem('stepwise1'))||D}catch{}render();try{let r=indexedDB.open('stepwise',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>{db=r.result;let g=db.transaction('state').objectStore('state').get('me');g.onsuccess=()=>{if(g.result&&!localStorage.getItem('stepwise1')){D=g.result;render()}}}}catch{}}
function setting(k,v){D[k]=v;save();if(k=='dark'){document.body.className=v?'dark':'';return}render()}
const done=i=>D.scores[i]>=D.goal,lang=i=>D.local[i]??D.sub[lessons[i][0]]??D.lang,due=()=>ids.filter(i=>D.due[i]?.at<=Date.now()).sort((a,b)=>D.due[a].at-D.due[b].at),count=s=>by(s).filter(done).length
function go(p,a=0,fromURL=false){if(page=='Test'&&p!='Test'&&!confirm('Leave this test? Unsubmitted answers will be lost.'))return;clearInterval(timer);typing=null;
if(p==='Roadmap')p='Dashboard';if(!fromURL)pushPath(p,a);
page=p;arg=a;if(p==='Maths models'){mathExample=0;mathPriority=0}side.classList.remove('show');if(p=='Practice'&&a!==-1)P=selection(a);if(pageName.includes(p)){D.last=a;D.courseLast??={};D.courseLast[lessons[a][0]]=a;D.resumeMode??={};D.resumeMode[a]=pageName.indexOf(p);save()}if(p=='Lectures')filter=null;render();scrollTo(0,0)}
function render(){
document.body.className=D.dark?'dark':'';document.documentElement.style.fontSize=D.size+'px'
where.textContent=page=='Dashboard'?'My dashboard':page
side.innerHTML=`<div class="brand"><svg viewBox="0 0 36 36"><rect width="36" height="36" rx="11" fill="#116457"/><path d="M7 26V20H14V14H21V8H29V26" fill="#b8ebcf"/><circle cx="10" cy="10" r="3" fill="#ffcf65"/></svg>Stepwise</div><nav>${menuList.map(([t,p],i)=>([0,4,9].includes(i)?'<small>'+({0:'Study',4:'Training',9:'Resources'}[i])+'</small>':'')+link(svg(p)+t,t,0,page==t?'on':'')).join('')}</nav>`
main.innerHTML=({'Maths models':mathScreen,'Video library':()=>subjectHub(true),'Dashboard':subjectHub,'Roadmap':subjectHub,'Subject':()=>syllabus(arg),'Lesson':()=>classView(arg,0),'Watch':()=>classView(arg,1),'Drill':()=>classView(arg,2),'Study plan':planner,'Classic':classicPractice,'Practice':practice,'Mock exams':mocks,'Test':test,'Typing lab':lab,'Revision':revision,'Progress':progress,'Library':library,'Lectures':()=>syllabus(arg,1),'Exam guide':()=>'<div class="card read">'+examHTML+'</div>','Settings':settings,'Search':classSearch,'Results':results})[page]();simpleShell()
}
function tile(s){return subjectTile(s)} function legacyTile(s){return `<button class="tile" onclick="go('Subject',${s})"><span class="badge" style="background:#${colors[s]};color:#294d49">${svg(icons[s])}</span><span><b>${subjects[s]}</b><small>${count(s)} of ${by(s).length} mastered</small>${bar(count(s),by(s).length)}</span>›</button>`}
function home(){let i=!D.pref.includes(lessons[D.last][0])&&nexts().length?nexts()[0]:done(D.last)?by(lessons[D.last][0]).find(j=>!done(j))??nexts()[0]??D.last:D.last,l=lessons[i]
return `<h1>Your study dashboard</h1><p>SSC CGL preparation &nbsp;·&nbsp; ${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</p>
<div class="hero">${art}<div class="cap">${subjects[l[0]]}　 /　 Lesson ${by(l[0]).indexOf(i)+1}</div><h2>${l[1]}</h2><p>${i===0?'Learn how digits become numbers with bundles of ten and single units.':esc(l[2].split('. ')[0])}</p>${link('Continue learning　 →','Lesson',i,'primary')}</div>
<div class="row">${courseNav()}${mathButton("Maths · 266 models, notes & tests →",0,"primary")}</div><div class="layout"><section><div class="row"><h2>My subjects</h2><span class="right"></span>${link('View roadmap →','Roadmap')}</div><div class="grid">${subjects.slice(0,6).map((_,s)=>tile(s)).join('')}</div></section><section><div class="card"><h3>Study activity</h3>${chart()}</div><div class="card"><h3>Revision queue</h3><p>${due().length?due().length+' topics ready to review':'Your reviews will appear here after practice.'}</p>${link('Open revision →','Revision')}</div></section></div>`}
function chart(){let n=0,b='';for(let j=6;j>=0;j--){let t=Date.now()-j*DAY,v=D.time[day(t)]||0;n+=v;b+=`<div title="${Math.round(v/60)} minutes"><i style="height:${Math.max(4,72*Math.min(1,v/(3600*D.hours)))}px;background:${v?'':'var(--line)'}"></i><small>${new Date(t).toLocaleDateString('en',{weekday:'short'}).slice(0,2)}</small></div>`}return '<span class="big">'+Math.floor(n/60)+'</span> min <small>· past 7 days</small><div class="chart">'+b+'</div><small>Daily goal · '+D.hours+' h of active study</small>'}
const stages=['Start with a familiar example','Learn the rule','Work through an example','Try guided practice','Check the trap and vary the example','Solve original questions','Practise under time limits','Review mistakes and retest']
function checklist(){return subjects.map((t,s)=>'<details><summary>'+t+' · '+by(s).filter(i=>D.marks['topic'+i]).length+'/'+by(s).length+'</summary>'+by(s).map(i=>'<label><input type=checkbox '+(D.marks['topic'+i]?'checked':'')+' onchange="D.marks[&quot;topic'+i+'&quot;]=this.checked;save();this.parentElement.parentElement.querySelector(&quot;summary&quot;).textContent=&quot;'+t+' · &quot;+this.parentElement.parentElement.querySelectorAll(&quot;input:checked&quot;).length+&quot;/'+by(s).length+'&quot;"> '+lessons[i][1]+'</label>').join('')+'</details>').join('')}
function road(){return `<h1>Learning roadmap</h1><p>${lessons.length} short lessons available. Mastery counts these lessons only. Use the exam guide to check the full syllabus.</p><details><summary>How to use the eight stages</summary>${stages.map((t,i)=>'<p>'+i+' · '+t+'</p>').join('')}</details><details><summary>Track the syllabus by topic</summary><p>Mark a topic after checking it against the official notice. This checklist is independent of quiz scores.</p>${checklist()}</details><h2>Core subjects</h2><div class="grid">${subjects.slice(0,6).map((_,i)=>tile(i)).join('')}</div><br><h2>Post-specific papers</h2><div class="grid">${tile(6)+tile(7)}</div>${link('Official syllabus & eligibility →','Exam guide')}`}
const row=i=>`<button class="tile" onclick="go('Lesson',${i})"><span class="tag">${done(i)?'✓':by(lessons[i][0]).indexOf(i)+1}</span><span><b>${esc(lessons[i][1])}</b><small>${subjects[lessons[i][0]]} · ${D.scores[i]==null?'Unassessed':D.scores[i]+'%'}</small></span>›</button>`
function subject(){let s=arg;return (s===0?mathButton('Explore 266 maths models →',0,'primary'):'')+link('← Roadmap','Roadmap')+`<h1>${subjects[s]}</h1><div class="row">${count(s)} / ${by(s).length} mastered<select aria-label="Subject language" onchange="D.sub[arg]=+this.value;save();render()">${opt(langs,D.sub[s]??D.lang)}</select>${link('Lectures','Lectures',s)}${s==5?link('Typing lab','Typing lab'):btn('Chapter practice',"go('Practice',"+s+")")}</div><div class="grid">${by(s).map(row).join('')}</div>`}
function visual(i){let l=lessons[i]
if(!i)return `<div class="focus"><label>Build a number　<output id=num>24</output><br><input aria-label="Build a number" type=range min=0 max=99 value=24 oninput="bundles(+this.value)"></label><div id=dots>${bundles(24,true)}</div></div>`
if(i==2)return '<details><summary>Multiplication tables · 1 to 20</summary>'+Array.from({length:20},(_,n)=>'<p>'+(n+1)+' × 1 to 10 → '+Array.from({length:10},(_,k)=>(n+1)*(k+1)).join(' · ')+'</p>').join('')+'</details>'
if(l[1].includes('Mirror'))return '<div class="focus">↗　│　↖　 Vertical mirror<br>↗　→　↘　 Clockwise quarter turn</div>'
if(l[1].includes('counting')&&i)return '<svg width="180" height="60" role="img" aria-label="Three adjoining squares"><path d="M1 1H178V59H1ZM60 1V59M119 1V59" stroke="currentColor" fill="none"/></svg>'
return ''}
function bundles(n,r){let h='<b>'+Math.floor(n/10)+' tens + '+n%10+' ones</b><br>'+('●●●●● ●●●●●<br>').repeat(Math.floor(n/10))+'●'.repeat(n%10);if(r)return h;$('num').value=n;$('dots').innerHTML=h}
function videos(s,l,t=''){let keys=t.toLowerCase().split(/[^a-z]+/).filter(x=>x.length>3),score=x=>keys.filter(k=>x[3].toLowerCase().includes(k)).length
return cards(resources.filter(x=>x[0]==s&&x[1]==languages[l]).sort((a,b)=>score(b)-score(a)).slice(0,t?2:100).map(x=>`<div class="card"><small>${esc(x[2])} · ${x[1]} · ${x[6]}</small><br><a href="${x[4]}" target="_blank" rel=noopener>${esc(x[3])} ↗</a><br>${esc(x[5])}</div>`))}
function lectures(){if(arg===0)return '<div class="row"><label>Subject <select aria-label="Subject" onchange="arg=+this.value;render()">'+opt(subjects,0)+'</select></label></div>'+courseIndex();let s=arg,l=filter??D.sub[s]??D.lang;return `<h1>Teacher & video library</h1><p>Public listings checked 26 Dec 2026. Language and playback may vary. External videos use data.</p><div class="row"><select aria-label="Subject" onchange="arg=+this.value;render()">${opt(subjects,s)}</select><select aria-label="Medium" onchange="filter=+this.value;render()">${opt(langs,l)}</select></div>${videos(s,l)}`}
function lesson(){let i=arg,[s,t,b,w,m,te,hi,qs]=lessons[i],a=by(s),j=a.indexOf(i),l=lang(i)
return `<div class="read"><div class="row">${link('← '+subjects[s],'Subject',s)}<span class="right"></span><select aria-label="Lesson language" onchange="D.local[arg]=+this.value;save();render()">${opt(langs,l)}</select>${btn(D.marks[i]?'★ Saved':'☆ Save','D.marks[arg]=!D.marks[arg];save();render()')}</div><small>Lesson ${j+1} / ${a.length} · ${D.scores[i]==null?'No assessment yet':D.scores[i]+'% last check'}</small><h1>${esc(t)}</h1>${l?'<p>'+[t,te,hi][l]+' · '+(l==1?'ఉదాహరణ చదివి మీరే ప్రయత్నించండి.':'उदाहरण पढ़कर खुद कोशिश करें।')+'</p>':''}
<div class="card"><small class="cap">0–1　Understand</small><p>Goal · Explain ${esc(t.toLowerCase())} in your own words and solve the practice questions.</p>${j?link('Review first · '+lessons[a[j-1]][1],'Lesson',a[j-1]):'<span class="tag">Start here · No prerequisites</span>'}<p>${esc(b)}</p>${visual(i)}<div class="focus"><b>2　Worked example</b><br>${esc(w)}</div>
<h3>3　Try it yourself</h3>${esc(qs[0][0])}<details><summary>Hint</summary>${esc(m)}</details><details><summary>Show answer</summary>${esc(qs[0][1])} · ${esc(qs[0][5])}</details><h3>4　Watch for this</h3>${esc(m)}</div>
${lessonFilms(i,l)}<details><summary>My notes</summary><textarea aria-label="Notes" oninput="D.notes[arg]=this.value;save()">${esc(D.notes[i])}</textarea></details>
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
function results(){let e=exam,r=e.record;return `<h1>${r.correct} / ${r.total} correct</h1><p>${r.pct}% including skips · Score ${r.score}${e.name===names[1]?' · Computer separately '+r.comp:''}</p>${breakdown(e)}${e.i!=null?'<div class="focus">'+(done(e.i)?'Lesson target met. Review again when due.':'Review the worked example and the preceding lesson, then retry without a timer.')+returnAfterTest()+'</div>':''}${e.all.map(x=>`<div class="card">${tagQ(x)}<b style="white-space:pre-line">${esc(x.q)}</b><p class="${x.ok?'':'bad'}">You · ${esc(x.answer||'Skipped')}　 Answer · ${esc(x.a)}</p><span style="white-space:pre-line">${esc(x.e)}</span> ${x.modelId?mathButton('Review model',x.modelId):link('Review lesson','Lesson',x.i)}</div>`).join('')}`}
function nexts(){let a=D.pref.map(s=>by(s).filter(i=>!done(i))),out=[];while(a.some(x=>x.length))for(let x of a)if(x.length)out.push(x.shift());return out}
function planner(){let q=nexts(),now=Date.now(),todo=ids.filter(i=>D.due[i]).sort((a,b)=>D.due[a].at-D.due[b].at),rows=[]
if(D.level)q.sort((a,b)=>(D.scores[a]??101)-(D.scores[b]??101));for(let j=0;j<(arg||7);j++){let t=new Date(now+j*DAY),rest=D.rest.includes(t.getDay()),cap=rest?0:Math.max(0,D.hours*60-(j?0:Math.floor((D.time[day()]||0)/60))),a=[]
while(cap>=10&&todo.length&&day(D.due[todo[0]].at)<=day(t)){let i=todo.shift();a.push(planLesson(i,true));cap-=10}
while(cap>=30&&q.length){let i=q.shift();a.push(planLesson(i));cap-=30}
rows.push('<div class="card"><h3>'+t.toLocaleDateString('en-IN',{weekday:'short',month:'short',day:'numeric'})+'</h3>'+(rest?'Rest day':a.join(' ')||'Rest or revisit a difficult example.')+'</div>')}
return '<h1>Study plan</h1><p>Each block allows 20 minutes to learn and 10 to practise or rest. Reviews take 10 minutes. The plan rebuilds from unfinished topics each day. New review dates appear after practice.</p><div class="row">'+[1,7,30].map((n,i)=>link(['Today','Week','30 days'][i],'Study plan',n,(arg||7)==n?'on':'')).join('')+link('Adjust plan','Settings')+'</div>'+rows.join('')}
function review(i,ok){schedule(i,ok);D.reviews.push({i,ok,date:day()});save();cardIndex++;render()}
function revision(){let a=due(),i=a[0]??ids[cardIndex%ids.length],l=lessons[i];return `<h1>Revision</h1><p>${a.length} due · ${D.reviews.length} flashcard reviews completed. Missed cards return in ten minutes.</p><div class="card"><small>${subjects[l[0]]} · ${l[1]}</small><h2>${esc(l[7][0][0])}</h2><details><summary>Reveal answer</summary>${esc(l[7][0][1])} · ${esc(l[7][0][5])}<div class="row">${btn('Again','review('+i+',false)')}${btn('Remembered','review('+i+',true)','primary')}</div></details>${link('Study lesson','Lesson',i)}</div><h2>Review calendar</h2>${cards(ids.filter(i=>D.due[i]).sort((a,b)=>D.due[a].at-D.due[b].at).map(i=>'<div class="card">'+new Date(D.due[i].at).toLocaleString()+' '+link(lessons[i][1],'Lesson',i)+btn('Retest','topic('+i+')')+'</div>'))}`}
function progress(){let r=D.log,n=r.length,hit=r.filter(x=>x.ok).length,groups=ids.map(i=>{let a=r.filter(x=>x.i==i);return {i,n:a.length,v:a.filter(x=>!x.ok).length}}).filter(a=>a.n).sort((a,b)=>b.v/b.n-a.v/a.n||b.v-a.v)
return `<h1>Progress</h1><div class="grid"><div class="card">${chart()}<p>All time · ${Math.floor(Object.values(D.time).reduce((a,b)=>a+b,0)/60)} min</p></div><div class="card"><h2>${ids.filter(done).length} / ${ids.length} mastered</h2><p>Latest topic check ≥ ${D.goal}%. Includes available lessons only.</p><b>${n?Math.round(100*hit/n)+'%':'—'} accuracy</b> · ${n} questions including skips<br>${n?Math.round(r.reduce((a,x)=>a+x.sec,0)/n):0} seconds per question on average.</div></div><h2>Topics by error rate</h2><p>Highest first. Start with the first lesson and retry it untimed.</p>${cards(groups.map(x=>'<div>'+link(lessons[x.i][1],'Lesson',x.i)+x.v+' errors / '+x.n+' attempts</div>'))}<details><summary>Mistake notebook</summary>${cards(r.filter(x=>!x.ok).reverse().map(x=>{let q=lookup(x.key);return '<p>'+esc(q.q)+'<br>Your answer · '+esc(x.answer||'Skipped')+'<br>Correct · '+esc(q.a)+' · '+esc(q.e)+'</p>'}))}</details><h2>Test history</h2>${cards([...D.tests].reverse().map(t=>'<p>'+t.date+' · '+t.name+' · '+t.correct+'/'+t.total+' correct · Score '+t.score+(t.name.includes('Paper I')?' + computer '+t.comp:'')+'</p>'))}`}
const vocab=['abundant|more than enough|సమృద్ధిగా|प्रचुर','brief|short in duration|క్లుప్తమైన|संक्षिप्त','cautious|careful to avoid risk|జాగ్రత్తగా|सावधान','decline|to decrease|తగ్గడం|घटना','eager|very keen|ఆత్రుతగా|उत्सुक','fragile|easily broken|పెళుసైన|नाज़ुक','genuine|real|నిజమైన|असली','halt|stop|ఆగు|रुकना','improve|make better|మెరుగుపరచు|सुधारना','justify|give a good reason|సమర్థించు|उचित ठहराना','keen|interested|ఆసక్తిగల|इच्छुक','liberty|freedom|స్వేచ్ఛ|स्वतंत्रता','modest|humble|వినయంగా|विनम्र','neglect|fail to take care of|నిర్లక్ష్యం|उपेक्षा','obtain|get|పొందు|प्राप्त करना'].map(x=>x.split('|'))
function library(){let tabs=['Study notes','Formula book','Vocabulary','Bookmarks','Personal notes','Current affairs'],a=arg==1?[...by(0),...by(6)]:arg==3?ids.filter(i=>D.marks[i]):arg==4?ids.filter(i=>D.notes[i]):ids
return '<h1>Library</h1>'+(arg===4?mathOrder.filter(i=>D.notes['math'+i]).map(i=>'<details><summary>'+esc(mathName(i))+'</summary>'+esc(D.notes['math'+i])+mathButton('Open model',i)+'</details>').join(''):'')+'<div class="row">'+tabs.map((x,i)=>link(x,'Library',i,i==arg?'on':'')).join('')+'</div>'+(arg==5?examHTML.slice(examHTML.indexOf('<h2 id="affairs"')):arg==2?'<p>Daily word first · Recall the meaning before opening.</p>'+vocab.map((_,j)=>{let [t,b,te,hi]=vocab[(j+new Date().getDate())%vocab.length];return '<details><summary>'+t+'</summary>'+b+' · '+te+' · '+hi+('speechSynthesis'in window?btn('Listen',"speechSynthesis.speak(new SpeechSynthesisUtterance('"+t+"'))"):'')+'</details>'}).join(''):cards(a.map(i=>'<details><summary>'+lessons[i][1]+'</summary>'+esc(arg==4?D.notes[i]:lessons[i][2]+' '+lessons[i][3])+link('Open','Lesson',i)+'</details>'))+(arg==3?savedItems().map(x=>'<p>'+esc(x.q)+link('Study','Lesson',x.i)+'</p>').join(''):''))}
function search(){return '<h1>Search</h1><input aria-label="Search" id=query style="width:100%" placeholder="Try fractions, articles or variance" oninput="findLessons(this.value)"><br><br><div id=matches class="grid">'+ids.map(row).join('')+'</div>'}
function findLessons(v){$('matches').innerHTML=cards(ids.filter(i=>JSON.stringify(lessons[i]).toLowerCase().includes(v.toLowerCase())).map(row))}
function toggle(k,i){D[k]=D[k].includes(i)?D[k].filter(x=>x!=i):[...D[k],i];save();render()}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='Stepwise-'+day()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
async function restore(f){if(!f)return;try{let x=JSON.parse(await f.text());if(!valid(x)||x.version!==1||['version','last','goal','hours','lang','sub','local','notes','marks','scores','due','log','tests','typing','time','reviews','rest','pref','size'].some(k=>!(k in x))||!Array.isArray(x.tests)||!lessons[x.last]||JSON.stringify({...x,notes:null}).match(/[<>]|__proto__/)||!x.log.every(r=>lookup(r.key)))throw Error();if(confirm('Replace this browser’s study data with the backup?')){D=x;save();render()}}catch{alert('Incompatible backup. Use a Stepwise JSON file.')}} 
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
 if(String(id).includes("-deep."))return examCases.find(x=>key(x)===id)
 const hit=/^([0-9]+)-mp\.([0-9]+)\.([0-9]+)$/.exec(id)
 if(hit){let [,i,m,j]=hit;return models[+m]?.chapter.i===+i&&+j<(+m>266?240:120)?mathItem(+m,+j):null}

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
function tagQ(x){if(x.ref)return mathRun?.timed?'':'<small>Stepwise · exam practice</small>';if(x.modelId)return '<p class="tag">'+esc(mathName(x.modelId))+'</p>'+ (mathRun?.help?'<details><summary>Hint</summary>'+esc(models[x.modelId].note)+'</details>':'');return x.m==null?'':'<p><span class="tag">'+esc(lessons[x.i][1])+'</span>　'+esc(studyModels(x.i)[x.m])+' · '+levels[x.level]+'</p>'}
function breakdown(e){if(e.all.every(x=>x.modelId))return mathResults(e);
 if(e.all[0].m==null&&!e.all[0].modelId)return ''
 let rows=new Map()
 for(let x of e.all){let label=x.modelId?mathName(x.modelId):lessons[x.i][1]+' · '+studyModels(x.i)[x.m],r=rows.get(label)||[0,0];r[0]+=+x.ok;r[1]++;rows.set(label,r)}
 return '<div class="card"><h2>Model results</h2>'+[...rows].map(([k,[a,b]])=>'<p>'+esc(k)+' · '+a+'/'+b+'</p>').join('')+link('Return to practice','Practice',-1,'primary')+'</div>'
}
function examPool(s,n,tier){
 if(s===0&&n===(tier===1?25:30)){mathRun={timed:true};return shuffle(examCases.slice(tier===1?0:25,tier===1?25:55))}
 if(s===0){mathRun=null;return shuffle(mathOrder).slice(0,n).map(mid=>mathItem(mid,2*Math.floor(Math.random()*60)+tier-1))}

 let chapters=by(s)
 function draw(indices,count){
 let bucket=shuffle(indices).map(i=>shuffle(Array.from({length:240},(_,k)=>k).filter(k=>s>=4||1+k%2===tier)).map(k=>[i,k])),out=[]
 while(out.length<count){for(let a of bucket){if(out.length===count)break;let [i,k]=a.pop();out.push(problem(i,k))}}
 return out}
 return s===7?[...draw(chapters.slice(0,13),40),...draw(chapters.slice(13),60)]:draw(chapters,n)
}

const models={}
function model(id,title,note,generate){if(models[id])throw Error('Duplicate '+id);models[id]={id,title,note,generate}}

model(1,"Reduce a ratio","Convert both quantities to the same unit. Divide both terms by their greatest common factor to keep their relative size unchanged.",(n,b)=>[`A tank contains ${n*b} L and a second contains ${n*(b+1)} L. In the simplest ratio of first to second, what is the first term?`,b,`Divide both by ${n} to get ${b}:${b+1}. Consecutive integers share no larger divisor.`])
model(2,"Cross multiplication","Equal ratios are equal fractions. Multiplying both sides by both denominators removes them without changing the equality.",(n,b)=>[`If ${b}:7 = x:${7*n}, find x.`,b*n,`The cross products give 7x = ${b} × ${7*n}. Divide by 7 to get ${b*n}.`])
model(3,"Equal fractions","When two fractions match, their numerators scale like their denominators. Identify the shared multiplier before expanding.",(n,b)=>[`If A/4 = B/9 and A = ${4*n}, find B.`,9*n,`The common value is ${4*n} ÷ 4 = ${n}. Thus B = 9 × ${n} = ${9*n}.`])
model(4,"Equal products","With equal products, a larger multiplier requires a smaller variable. Reverse the coefficients to get the ratio of the variables.",(n,b)=>[`If 3p = 5q and p + q = ${8*n}, find p.`,5*n,`p:q = 5:3. Each part is ${8*n} ÷ 8 = ${n}, so p = ${5*n}.`])
model(5,"Several equal multiples","Choose a common product divisible by every coefficient. Divide it by each coefficient to get a whole-number ratio.",(n,b)=>[`2P = 3Q = 4R = 5S and P + Q + R + S = ${77*n}. Find R.`,15*n,`Use 60 as a trial product. The parts are 30, 20, 15, 12 and total 77. Each part represents ${n}, so R = ${15*n}.`])
model(6,"Link two ratios","A shared term must represent the same number in both ratios. Scale until that term matches before combining.",(n,b)=>[`A:B = 2:3 and B:C = 4:5. If A = ${8*n}, what is C?`,15*n,`Match B at 12. A:B:C = 8:12:15. One part is ${8*n} ÷ 8 = ${n}, so C = ${15*n}.`])
model(7,"Numerator and denominator","Write both terms as multiples of one unknown. A given difference fixes the scale even if the fraction is not reduced.",(n,b)=>[`A fraction equals 3/7. Its written denominator exceeds its numerator by ${4*n}. What is the written numerator?`,3*n,`Write 3k and 7k. Then 4k = ${4*n} and k = ${n}. The numerator is ${3*n}.`])
model(8,"Continued proportion","In a continued proportion a:x = x:c. The middle term squared equals the product of the outer terms. Use the positive root for lengths.",(n,b)=>[`Find the positive mean proportional between ${4*n} and ${9*n}.`,6*n,`x² = (4 × ${n})(9 × ${n}) = 36 × ${n}². Hence x = 6 × ${n} = ${6*n}.`])
model(9,"Third and fourth proportionals","A fourth proportional solves a:b = c:x. Set c equal to b for a third proportional.",(n,b)=>[`Find the fourth proportional to ${b}, ${b+3} and ${n*b}, in that order.`,(b+3)*n,`x = ${b+3} × ${n*b} ÷ ${b}. Cancel ${b} to obtain ${n*(b+3)}.`])
model(10,"Ratio from a sum of squares","If two numbers are ak and bk, their squares add to (a² + b²)k². Recover k with a square root.",(n,b)=>[`Two positive numbers are in ratio 3:4. Their squares total ${25*n*n}. Find the larger number.`,4*n,`9k² + 16k² = ${25*n*n}. Thus k² = ${n*n}, so k = ${n}. The larger is 4k = ${4*n}.`])
model(11,"Direct and inverse variation","For equal machines, time grows with output but shrinks with the machine count. Multiply by the output ratio and the inverse machine ratio.",(n,b)=>[`Six machines make 120 units in ${n} hours. How many hours will four identical machines need for 240 units at the same rate?`,3*n,`Doubling output doubles time. Changing six machines to four multiplies it by 6/4. Time = ${n} × 2 × 6/4 = ${3*n} h.`])
model(12,"Coins and denominations","The ratio describes counts, not rupee values. Multiply each count by its denomination to price one complete group.",(n,b)=>[`₹1, ₹2 and ₹5 coins are in the count ratio 2:3:4. Total value is ₹${28*n}. How many ₹5 coins are there?`,4*n,`One group is worth 2 + 6 + 20 = ₹28. There are ${n} groups and 4 × ${n} = ${4*n} five-rupee coins.`])
model(13,"Ages after a time shift","Elapsed time adds the same amount to each age. The age difference never changes, even when the ratio changes.",(n,b)=>[`Two cousins have ages in ratio 2:3. After ${n} months the ratio will be 3:4. What is the younger age now in months?`,2*n,`Let the ages be 2k and 3k. Then 4(2k + ${n}) = 3(3k + ${n}). Hence k = ${n} and the younger age is ${2*n} months.`])
model(14,"Income ratios with equal savings","Use different scale factors for income and spending ratios. Equal savings imply that the difference between incomes equals the difference between expenses.",(n,b)=>[`Incomes of A and B are in ratio 5:4 and expenses in ratio 3:2. Both save ₹${200*n} each. Find A’s income in rupees.`,500*n,`Write incomes 5x,4x and expenses 3y,2y. Equal savings give x = y. Thus 2x = ${200*n}, so A earns 5x = ₹${500*n}.`])
model(15,"Changing expenses with known savings","Income equals spending plus savings. If income is fixed, each rupee saved on expenses increases savings by one rupee.",(n,b)=>[`A family spends ₹${500*n} and saves ₹${100*n} per month. Expenses fall in ratio 5:4, with income unchanged. New monthly savings in rupees?`,200*n,`New expenses are ${500*n} × 4/5 = ₹${400*n}. Subtract this from income ₹${600*n} to get ₹${200*n}.`])
model(16,"Income changes across years","Link successive income ratios by making the middle year equal. Never treat two consecutive changes as if they used the same base.",(n,b)=>[`Income in year 1 to year 2 was 3:4 and year 2 to year 3 was 2:3. Year 1 income was ₹${300*n}. Find year 3 income in rupees.`,600*n,`Year 2 income = ${300*n} × 4/3 = ${400*n}. Year 3 income = ${400*n} × 3/2 = ₹${600*n}.`])
model(17,"Changing just one term","Keep the unchanged quantity fixed in both ratios. The change in the other term tells you how many real units correspond to one part.",(n,b)=>[`Red and blue counters are in ratio 3:5. Adding ${2*n} red counters makes the numbers equal. How many blue counters were there?`,5*n,`The gap was 5 − 3 = 2 parts. These equal ${2*n} counters, so one part is ${n}. Blue counters = ${5*n}.`])
model(18,"Reversed allocation","Work out the intended and actual shares against the same total. The difference measures the gain or shortfall.",(n,b)=>[`₹${9*n} was meant to be shared by A and B in ratio 4:5 but was shared in ratio 5:4. How many extra rupees did A get?`,n,`A got ${5*n} instead of ${4*n}. Subtracting gives ₹${n} extra.`])
model(19,"Fractional group divisions","Each fraction acts on its stated group. Draw a branch for each stage so you do not take the second fraction of the original total.",(n,b)=>[`Of ${20*n} students, 3/5 join sports. One quarter of those play tennis. How many students play tennis?`,3*n,`Sports group = ${20*n} × 3/5 = ${12*n}. Tennis players = ${12*n} ÷ 4 = ${3*n}.`])
model(20,"Add the same amount","Adding the same quantity to all four terms changes both ratios. Cross multiplication cancels the squared unknown, leaving a linear equation.",(n,b)=>[`What positive number x must be added to each of ${n}, ${3*n}, ${2*n}, ${5*n} so the first two and last two form equal ratios in order?`,n,`Expand (${n}+x)(${5*n}+x) = (${3*n}+x)(${2*n}+x). Cancel x² on both sides. This gives ${n}x = ${n*n}, hence x = ${n}.`])
model(21,"Arithmetic mean","The mean is the equal share of the total. Count every observation, including repeated ones.",(n,b)=>[`What is the average of ${n}, ${n+b}, ${n+2*b} and ${n+5*b}?`,n+2*b,`The total is ${4*n+8*b}. Dividing by four gives ${n+2*b}.`])
model(22,"Missing observation","A given mean fixes the required total. Subtract all known entries to recover the missing value.",(n,b)=>[`Four baskets average ${n+b} fruits. Three hold ${n}, ${n+b} and ${n+2*b}. How many are in the last basket?`,n+b,`Required total = 4 × ${n+b} = ${4*(n+b)}. Known total = ${3*(n+b)}. The difference is ${n+b}.`])
model(23,"Count from total and mean","Total equals mean times count. When the mean is nonzero, divide the total by it to find the count.",(n,b)=>[`A shop sold ${n*b} notebooks at an average of ${b} per day. How many days did it trade?`,n,`Divide total by sales per day. ${n*b} ÷ ${b} = ${n} days.`])
model(24,"Averages of number sequences","In an arithmetic sequence, opposite ends pair to the same total. Half the sum of the first and last terms is the mean.",(n,b)=>[`Find the average of the first ${n} positive odd integers.`,n,`First term = 1. Last term = 2 × ${n} − 1 = ${2*n-1}. Their mean is (1 + ${2*n-1}) ÷ 2 = ${n}.`])
model(25,"Repeated values in groups","Multiply each value by how often it occurs. A plain average of two group means only works when group sizes match or the means coincide.",(n,b)=>[`${2*n} items cost ₹${b} each and ${3*n} cost ₹${b+5} each. Average cost per item in rupees?`,b+3,`Total cost = ₹${2*n*b+3*n*(b+5)} over ${5*n} items. Divide to get ₹${b+3}.`])
model(26,"Future mean age from a ratio","Two people with mean age M have total age 2M. Use the ratio to divide that total, then add the future interval to the requested age.",(n,b)=>[`Two children average ${3*n} months old. Their ages are in ratio 2:4. How old in months will the older child be after ${b} months?`,4*n+b,`Their total is ${6*n} months. The older child has 4/6 of that, or ${4*n} months. Add ${b} for ${4*n+b}.`])
model(27,"A new member joins","A change in membership changes both the total and the divisor. Find the old and new totals separately.",(n,b)=>[`Five bags average ${n} kg. A sixth bag raises the average to ${n+2} kg. Weight of the new bag in kg?`,n+12,`New total = 6 × ${n+2} = ${6*n+12}. Old total = ${5*n}. The added bag weighs ${n+12} kg.`])
model(28,"Target average in a match","A target after one more innings uses the new number of completed innings. Subtract runs already scored from the target total.",(n,b)=>[`A batter averages ${n} runs across six completed innings, with no not-outs. How many runs in a seventh completed innings will raise this average by ${b}?`,n+7*b,`Target total = 7 × ${n+b} = ${7*(n+b)}. Subtract ${6*n} runs to get ${n+7*b}.`])
model(29,"Daily shared expenses","First reduce the whole bill to a daily bill. Divide again by the number of people sharing it.",(n,b)=>[`A mess bill for ${b} members over 30 days is ₹${30*b*n}. Find the average daily expense per member in rupees.`,n,`Daily bill = ${30*b*n} ÷ 30 = ₹${b*n}. Share this among ${b} members for ₹${n} each.`])
model(30,"One observation replaced","When the count stays fixed, a change in mean of d changes the total by count × d. This is also the difference between incoming and outgoing entries.",(n,b)=>[`Replacing a ${n} kg box in a set of eight raises the mean by ${b} kg. New box weight in kg?`,n+8*b,`Total rises by 8 × ${b} = ${8*b} kg. Add this to ${n} kg to get ${n+8*b} kg.`])
model(31,"First and last groups","If two groups overlap, their shared observations enter both totals. Subtract the full total once to isolate the overlap.",(n,b)=>[`Seven values average ${n+4}. The first four average ${n+3} and the last four average ${n+5}. Find the fourth value.`,n+4,`The fourth value appears in both groups. Compute 4 × ${n+3} + 4 × ${n+5} − 7 × ${n+4} = ${n+4}.`])
model(32,"Best possible individual value","With a fixed total, maximise one entry by minimising the others. Check that the minimum can actually be reached.",(n,b)=>[`Five nonnegative integer scores average ${n+b}. Each is at least ${n}. What is the largest possible single score?`,n+5*b,`Give four scores their minimum, totalling ${4*n}. The remaining score is ${5*(n+b)} − ${4*n} = ${n+5*b}.`])
model(33,"Correct a wrong entry","Replace the mistaken entry by adding the difference between the true and recorded values. Divide that correction by the count to adjust the mean.",(n,b)=>[`A mean of ${n+10} for ten entries used ${n} instead of ${n+20}. Find the correct mean.`,n+12,`The recorded total is short by 20. Add 20 ÷ 10 = 2 to the mean for ${n+12}.`])
model(34,"Alligation for group averages","A high group's excess above the overall mean offsets the low group's deficit. The number of members is inversely related to that difference.",(n,b)=>[`One group of ${n} people averages 70 marks. Another averages 40. Their combined average is 50. How many are in the lower group?`,2*n,`High group excess = ${n} × 20. Each low score contributes an average deficit of 10, so the low group has ${2*n} people.`])
model(35,"Compare overlapping means","Keep common members together when subtracting group totals. Their contributions cancel, leaving a relationship between the remaining members.",(n,b)=>[`A and B average ${n} points. B and C average ${n+b} points. If A scores ${n+1}, what does C score?`,n+1+2*b,`Subtract the two pair totals. C − A = 2 × ${b} = ${2*b}. Add this to A’s ${n+1} for ${n+1+2*b}.`])
model(36,"Equal amounts of two liquids","Equal volumes give equal weights to the concentrations. Compute their mean only if volumes are equal and additive.",(n,b)=>[`Equal ${5*n} L portions of 20% and 40% juice are mixed. How many litres of pure juice are present in total?`,3*n,`Mean concentration = 30%. Total volume = ${10*n} L. Pure juice = 30% of ${10*n} = ${3*n} L.`])
model(37,"Unequal mixture volumes","Track the pure ingredient contributed by each portion. Divide its combined amount by the total volume to get concentration.",(n,b)=>[`Mix ${4*n} L of ${b}% syrup and ${6*n} L of ${b+10}% syrup. Final syrup percentage?`,b+6,`The second portion is 6/10 of the total and is 10 points stronger. Add 6 to ${b} for ${b+6}%.`])
model(38,"Mixing ratio from a target","For low and high concentrations, the lower quantity times its deficit must equal the higher quantity times its surplus. Match differences to opposite quantities.",(n,b)=>[`How many litres of 40% solution must join ${2*n} L of 10% solution to give 20% strength?`,n,`Low to high ratio = (40 − 20):(20 − 10) = 2:1. Half of ${2*n} is ${n} L.`])
model(39,"Dilute by adding water","Adding only water leaves the pure ingredient unchanged. Use that conserved amount to calculate the required final volume.",(n,b)=>[`How many litres of water must be added to ${3*n} L of a 40% solution to obtain a 30% solution?`,n,`Final volume = ${3*n} × 40/30 = ${4*n} L. Water added = ${4*n} − ${3*n} = ${n} L.`])
model(40,"Repeated replacement","After each well-mixed withdrawal, the fraction of original liquid retained is one minus the fraction removed. Multiply the retention factors across rounds.",(n,b)=>[`A tank contains ${16*n} L of milk. A quarter is withdrawn and replaced with water twice, mixing thoroughly each time. Litres of original milk remaining?`,9*n,`Each round keeps 3/4. First ${12*n} L remains, then ${12*n} × 3/4 = ${9*n} L.`])
model(41,"Three liquids in a ratio","Divide the total into parts using the ratio. Multiply each assigned volume by its concentration and add the pure amounts.",(n,b)=>[`A total of ${25*n} L combines 10%, 20% and 40% juice in volume ratio 2:3:5. How many litres of pure juice are in the mixture?`,7*n,`The weighted strength is (2 × 10 + 3 × 20 + 5 × 40) ÷ 10 = 28%. ${25*n} × 28/100 = ${7*n} L.`])
model(42,"Profit on a blended product","A selling price includes the gain. Recover the target cost before balancing the two purchase prices.",(n,b)=>[`A seller mixes ${2*n} kg at ₹20/kg with a second grade at ₹50/kg. The blend sells at ₹36/kg for 20% profit. How many kg of the second grade are needed?`,n,`Target cost = 36 ÷ 1.2 = ₹30/kg. The cheap to dear ratio is (50 − 30):(30 − 20) = 2:1. Dear grade = ${n} kg.`])
model(43,"Percentage of a quantity","Percent means per hundred. Divide the quantity by 100 before multiplying if the division is easy.",(n,b)=>[`Find ${5*b}% of ${20*n}.`,b*n,`Multiply ${20*n} by ${5*b}/100. Cancelling gives ${n} × ${b} = ${n*b}.`])
model(44,"An equation involving percentages","Translate each percentage into a fraction of the same unknown. Combine like terms before solving.",(n,b)=>[`A number plus 25% of itself is ${5*n}. Find the original number.`,4*n,`The total is 125% or 5/4 of the number. Multiply ${5*n} by 4/5 to get ${4*n}.`])
model(45,"Percentage rise or fall","The reference value is the original amount. Divide the magnitude of the change by this starting value before multiplying by 100.",(n,b)=>[`Production falls from ${100*n} to ${n*(100-2*b)} units. Find the percentage decrease.`,2*b,`Fall = ${2*n*b}. Divide by ${100*n} and multiply by 100 to obtain ${2*b}%.`])
model(46,"Complement of a percentage","The whole is 100%. Subtract the part already used before finding what remains.",(n,b)=>[`A school has ${100*n} books. If ${3*b}% are on loan and all others are on shelves, how many are on shelves?`,n*(100-3*b),`The remaining share is ${100-3*b}%. Multiply ${100*n} by ${100-3*b}/100 for ${n*(100-3*b)} books.`])
model(47,"Recover the total","If p% of a total is known, first find 1% by dividing by p. Multiply by 100 to recover the whole.",(n,b)=>[`${b*4}% of a fund is ₹${4*b*n}. What is the full fund in rupees?`,100*n,`1% equals ${4*b*n} ÷ ${4*b} = ₹${n}. The full 100% equals ₹${100*n}.`])
model(48,"Chained comparisons","A relative increase changes the base for the next comparison. Work outward from the known amount using multipliers.",(n,b)=>[`A earns 25% more than B. B earns 20% more than C. C earns ₹${200*n}. How much more than C does A earn in rupees?`,100*n,`B earns ₹${240*n}. A earns 125% of that, or ₹${300*n}. Subtract C’s income to get ₹${100*n}.`])
model(49,"Ratio to percentage","For a share of the total, use the sum of ratio parts as denominator. For one group relative to another, use only the comparison group.",(n,b)=>[`A and B share ${100*n} points in ratio ${b}:${20-b}. What percentage of all points belongs to A?`,5*b,`A receives ${b} of 20 parts. ${b} ÷ 20 × 100 = ${5*b}%.`])
model(50,"Change a fraction","Scaling the numerator multiplies a fraction, while scaling its denominator divides it. Use the quotient of both multipliers.",(n,b)=>[`A fraction has value ${4*n}. Its numerator increases by 50% while its denominator doubles. Find the new value.`,3*n,`Multiply by 1.5 and divide by 2. The factor is 3/4, giving ${4*n} × 3/4 = ${3*n}.`])
model(51,"Percentage error","Absolute error is the positive gap between observed and true values. Divide by the true value to measure relative error.",(n,b)=>[`A scale shows ${n*(100+b)} g for an object of true mass ${100*n} g. What is the absolute percentage error?`,b,`Error = ${b*n} g. Divide by the true mass ${100*n} g and multiply by 100 to get ${b}%.`])
model(52,"Successive percentage changes","After the first change, the second applies to a new amount. Equal percentage rises and falls therefore leave a net loss.",(n,b)=>[`A price of ₹${100*n} increases 20% then falls 20%. How many rupees below its initial price does it finish?`,4*n,`After the rise the price is ₹${120*n}. After the fall it is ₹${96*n}. The gap is ₹${4*n}.`])
model(53,"Change in area or volume","Area is a product of two lengths. Multiply their scale factors rather than adding the percentage changes.",(n,b)=>[`A rectangle of area ${100*n} m² grows 20% longer and 10% narrower. Find the new area in m².`,108*n,`The area multiplier is 1.20 × 0.90 = 1.08. The new area is ${108*n} m².`])
model(54,"Depreciating commodity prices","A constant annual fall removes a fraction of the latest value. Repeated depreciation therefore uses powers of the retention factor.",(n,b)=>[`A machine worth ₹${100*n} loses 10% of its remaining value each year. Value in rupees after two years?`,81*n,`Keep 9/10 each year. First year ₹${90*n}, then ₹${81*n}.`])
model(55,"Population change","Calculate each year's increase using that year's starting population. For a percentage rise use a multiplier above one.",(n,b)=>[`A town starts with ${10000*n} people. Population grows 5% in year one and 4% in year two. Find the final population.`,10920*n,`After one year there are ${10500*n} people. Add 4% of that, or ${420*n}, to obtain ${10920*n}.`])
model(56,"Price versus consumption","With a fixed budget, price and quantity vary inversely. Divide the old quantity by the new price multiplier.",(n,b)=>[`A family buys ${5*n} kg of grain monthly. The price rises by 25%. How many kg can it now buy for exactly the same amount?`,4*n,`New price is 5/4 of the old. Multiply quantity by 4/5 to obtain ${4*n} kg.`])
model(57,"Income, expenditure and savings","Compute spending and savings from the correct income base. Different growth rates for pay and spending must be applied separately.",(n,b)=>[`Income is ₹${1000*n} and spending ₹${600*n}. Income rises 10% and spending 20%. New savings in rupees?`,380*n,`Income becomes ₹${1100*n}. Spending becomes ₹${720*n}. Savings = ${1100*n} − ${720*n} = ₹${380*n}.`])
model(58,"Compare two savers","Savings depend on both the saving rate and the income. Calculate the amounts in rupees before comparing them.",(n,b)=>[`A saves 20% of ₹${1000*n} and B saves 30% of ₹${800*n}. By how many rupees do B’s savings exceed A’s?`,40*n,`A saves ₹${200*n} and B saves ₹${240*n}. The difference is ₹${40*n}.`])
model(59,"Changing income ratios","Assign a shared value to one part of last year's ratio. Apply each growth factor to the corresponding income, then compare.",(n,b)=>[`Last year incomes A:B were 2:3 with a total ₹${500*n}. A gains 20%, B gains 10%. Current income gap in rupees?`,90*n,`Old incomes were ₹${200*n} and ₹${300*n}. New incomes are ₹${240*n} and ₹${330*n}. Subtract to get ₹${90*n}.`])
model(60,"Exam pass marks","The gap between two scores can be measured in marks or percentage points. Use both to recover the full marks.",(n,b)=>[`At 35% a candidate fails by ${n} marks. At 45% another exceeds the pass mark by ${n}. Find the pass mark.`,8*n,`10 percentage points equal ${2*n} marks. The threshold is halfway at 40%, so the pass mark is 4 × ${2*n} = ${8*n}.`])
model(61,"Election margins","For two candidates, their vote shares total 100% of valid votes. The margin is the difference between these shares, applied only to valid votes.",(n,b)=>[`Two candidates share all valid votes. The winner gets 60% and leads by ${2*n} votes. How many valid votes were cast?`,10*n,`The loser gets 40%, so the margin is 20%. Valid votes = ${2*n} × 5 = ${10*n}.`])
model(62,"Sales commission","Separate the eligible sales from any exempt amount. Apply the percentage only to the eligible portion.",(n,b)=>[`A seller earns ${b}% commission only on sales above ₹1,000. Sales are ₹${1000+100*n}. Commission in rupees?`,n*b,`Eligible sales = ${1000+100*n} − 1,000 = ₹${100*n}. Multiply by ${b}/100 to get ₹${n*b}.`])
model(63,"Two overlapping groups","Adding percentages counts anyone in both groups twice. Subtract that overlap once to obtain the union.",(n,b)=>[`Of ${100*n} students, 60% play cricket, 45% football and 25% both. How many play neither?`,20*n,`At least one = 60 + 45 − 25 = 80%. The other 20% account for ${20*n} students.`])
model(64,"Branching distributions","Follow one path at a time. A percentage at the second branch refers to its parent group, not the entire starting population.",(n,b)=>[`A school sends 40% of its ${100*n} books to branch A. Branch A gives 25% of its allocation to a class. How many books reach that class?`,10*n,`Branch A receives ${40*n}. The class gets one quarter of that, or ${10*n}.`])
model(65,"Weighted percentages","A combined success rate balances the difference from each group's rate. Translate the target into a weighted count, not a simple mean.",(n,b)=>[`A class of ${15*n} students has two groups with pass rates of 20% and 80%. The overall pass rate is 40%. How many students are in the 80% group?`,5*n,`Group sizes are in ratio (80 − 40):(40 − 20) = 2:1. The higher-rate group has one third of ${15*n}, or ${5*n}.`])
model(66,"Profit and loss rate","Subtract buying cost from selling price to see whether there is a gain. Measure the gain or loss against the buying cost.",(n,b)=>[`An item costs ₹${100*n} and sells for ₹${n*(100+3*b)}. Find profit percent.`,3*b,`Profit = ₹${3*n*b}. Divide by ${100*n} and multiply by 100 to obtain ${3*b}%.`])
model(67,"Recover cost after profit","A profit of p% makes the selling price (100 + p)% of cost. Divide by the growth multiplier to work backwards.",(n,b)=>[`Selling an item for ₹${n*(100+2*b)} earns ${2*b}% profit. Find its cost in rupees.`,100*n,`The sale represents ${100+2*b}% of cost. Cost = ${n*(100+2*b)} × 100/${100+2*b} = ₹${100*n}.`])
model(68,"Selling price after loss","A loss removes a percentage of cost. The amount received is the remaining fraction of that original cost.",(n,b)=>[`An item bought for ₹${100*n} is sold at ${2*b}% loss. Selling price in rupees?`,n*(100-2*b),`The seller receives ${100-2*b}% of ₹${100*n}, giving ₹${n*(100-2*b)}.`])
model(69,"Successive gains and losses","When an item changes hands, each buyer pays the previous selling price. Multiply sequential factors to follow its value.",(n,b)=>[`A buys for ₹${50*n}, sells to B at 20% gain and B sells at 10% loss. Final price in rupees?`,54*n,`B pays ₹${60*n}. B receives 90% of that, or ₹${54*n}.`])
model(70,"Compare counts at cost and sale","Compare prices per unit. If sales of x articles equal cost of y, the selling-to-cost price ratio is y:x.",(n,b)=>[`The sale of ${5*n} identical pens pays exactly for ${5*n+b} pens at cost. If each costs ₹${5*n}, what is the selling price per pen in rupees?`,5*n+b,`The total cost covered is ${5*n+b} × ${5*n}. Divide by ${5*n} pens sold to obtain ₹${5*n+b} each.`])
model(71,"Gain measured in cost units","When profit is stated as the cost of extra items, add those cost units to the count sold. Divide by the sold count to find unit selling price.",(n,b)=>[`On selling ${n} pens, the profit equals the cost of ${b} pens. Each costs ₹${n}. Find the selling price per pen in rupees.`,n+b,`Total cost = ₹${n*n}. Profit = ₹${n*b}. Divide their sum ₹${n*n+n*b} by ${n} to get ₹${n+b}.`])
model(72,"Gain measured in sale units","Profit equals revenue less cost. If the gain is the selling price of some items, the remaining sale units exactly cover all costs.",(n,b)=>[`Selling ${n+b} books earns profit equal to the selling price of ${b} books. Unit cost is ₹${n}. Selling price per book in rupees?`,n+b,`Sales of ${n} books cover the cost of all ${n+b} books. Divide ₹${n*(n+b)} by ${n} for ₹${n+b}.`])
model(73,"Loss measured in cost units","A loss expressed in cost units reduces the number of units paid for by the sale. Keep cost per item separate from total cost.",(n,b)=>[`A seller loses the cost of ${b} pens when selling ${n+b} pens costing ₹${n+b} each. Find selling price per pen in rupees.`,n,`Sale proceeds equal the cost of ${n} pens, or ₹${n*(n+b)}. Divide by ${n+b} to get ₹${n}.`])
model(74,"Loss measured in sale units","If a loss equals the revenue of extra items, add those extra units to the count sold to recover the total cost in sale units.",(n,b)=>[`On selling ${n} books the loss equals the selling price of ${b} books. Each costs ₹${n+b}. Selling price per book in rupees?`,n,`Cost of ${n} books equals selling price of ${n+b} books. Divide ₹${n*(n+b)} by ${n+b} to get ₹${n}.`])
model(75,"Find the quantity sold","Convert a gain percentage into profit per item. Total profit divided by unit profit gives the number sold.",(n,b)=>[`Each notebook costs ₹${10*b} and earns 20% profit. Total gain is ₹${2*b*n}. How many were sold?`,n,`Each earns 20% of ₹${10*b}, or ₹${2*b}. Quantity = ${2*b*n} ÷ ${2*b} = ${n}.`])
model(76,"Blended goods at a common price","Add purchase costs across batches. Compare that total with revenue from the full blended quantity.",(n,b)=>[`A trader buys ${2*n} kg at ₹30/kg and ${n} kg at ₹60/kg and sells all at ₹45/kg. Total profit in rupees?`,15*n,`Cost = ₹${60*n} + ₹${60*n} = ₹${120*n}. Revenue = ${3*n} × 45 = ₹${135*n}. Profit = ₹${15*n}.`])
model(77,"Equal costs with unequal returns","If two articles have equal costs, the same percentage on either represents the same rupee amount. Subtract loss from gain before comparing with total cost.",(n,b)=>[`Two articles cost ₹${100*n} each. One gains 25% and the other loses 10%. Find total gain in rupees.`,15*n,`Gain = ₹${25*n} and loss = ₹${10*n}. Subtracting leaves ₹${15*n}.`])
model(78,"Recover combined buying cost","Undo each gain or loss separately because each selling price uses its own multiplier. Add the original costs afterwards.",(n,b)=>[`Two articles sell for ₹${12*n} at 20% gain and ₹${8*b} at 20% loss respectively. Combined original cost in rupees?`,10*(n+b),`Costs are ${12*n} ÷ 1.2 = ₹${10*n} and ${8*b} ÷ 0.8 = ₹${10*b}. Total = ₹${10*(n+b)}.`])
model(79,"Overall return from totals","Use total revenue minus total cost, then divide by total cost. Individual rates need not be averaged.",(n,b)=>[`A consignment costs ₹${500*n} in total and earns ₹${n*(500+5*b)} from all sales. Find overall profit percent.`,b,`Net gain = ₹${5*n*b}. Divide by ₹${500*n} and multiply by 100 for ${b}%.`])
model(80,"Equal sale price, different rates","Equal receipts can hide unequal costs. Divide each receipt by its own gain or loss factor, then combine.",(n,b)=>[`Two bags sell for ₹${40*n} each. One gains 25% and the other loses 20%. Total loss in rupees?`,2*n,`The bags cost ₹${32*n} and ₹${50*n}. Combined cost ₹${82*n} exceeds the ₹${80*n} received by ₹${2*n}.`])
model(81,"Equal sales with opposite equal rates","Equal gain and loss rates cancel only on equal cost bases. At equal selling prices the loss-making item originally costs more.",(n,b)=>[`Two items sell for ₹${24*n} each. One gains 20% and one loses 20%. Find the total loss in rupees.`,2*n,`Original costs are ${24*n} ÷ 1.2 = ${20*n} and ${24*n} ÷ 0.8 = ${30*n}. Total cost ₹${50*n} less receipts ₹${48*n} gives ₹${2*n}.`])
model(82,"Compensate across two sales","For a break-even pair, one gain must equal the other loss in rupees. Use the shared price to link both deals.",(n,b)=>[`Item A costs ₹${4*n} and sells at 25% profit. Item B costs that selling price. At what price in rupees must B sell for no net profit or loss?`,4*n,`A sells for ₹${5*n} and gains ₹${n}. B must lose ₹${n} from its ₹${5*n} cost. It sells for ₹${4*n}.`])
model(83,"Fraction of an intended sale price","A reduction from the intended selling price is applied after the original markup. The two percentages act on different amounts.",(n,b)=>[`An item costs ₹${20*n}. Its intended selling price gives 50% profit but only 80% of that price is collected. Actual profit in rupees?`,4*n,`Intended price = ₹${30*n}. Collecting 80% gives ₹${24*n}. Subtract ₹${20*n} to obtain ₹${4*n}.`])
model(84,"Cost from a rupee gain","A gain of p% is p hundredths of the cost. Divide the cash gain by that fraction to recover the buying price.",(n,b)=>[`A profit of ₹${b*n} equals ${b}% of the cost. Find the cost in rupees.`,100*n,`1% of cost is ₹${b*n} ÷ ${b} = ₹${n}. Multiply by 100 to obtain ₹${100*n}.`])
model(85,"Changed sale price","A shift from loss to profit spans both rates on the same cost. Divide the price difference by the combined rate.",(n,b)=>[`Increasing an item's selling price by ₹${30*n} changes a 10% loss into a 20% profit. Original selling price in rupees?`,90*n,`The increase is 30% of cost, so cost is ₹${100*n}. The old price was 90% of cost, or ₹${90*n}.`])
model(86,"Both cost and price change","Apply each change to its own starting figure. Compute the new margin only after finding both revised prices.",(n,b)=>[`An item originally costs ₹${100*n} and sells for ₹${150*n}. Cost rises 10% and sale price falls 10%. New profit in rupees?`,25*n,`New cost = ₹${110*n}. Revised sale price = ₹${135*n}. Their difference is ₹${25*n}.`])
model(87,"Common price across unequal costs","When quantities differ, weight each unit cost by the number purchased. For break-even, common selling price equals weighted mean cost.",(n,b)=>[`A shop buys ${n} pens for ₹${b} each and ${2*n} pens for ₹${b+6} each. Common selling price per pen in rupees for no gain or loss?`,b+4,`Total cost = ₹${n*b+2*n*(b+6)}. Divide by ${3*n} pens to obtain ₹${b+4}.`])
model(88,"Pack price versus unit price","Convert purchase and sale packs to the same unit before finding the margin. Multiply that margin by the actual item count.",(n,b)=>[`A shop buys pens in packs of four for ₹${4*b} and sells packs of three for ₹${3*(b+2)}. Profit on ${12*n} pens in rupees?`,24*n,`Each costs ₹${b} and sells for ₹${b+2}. Profit = ${12*n} × 2 = ₹${24*n}.`])
model(89,"Discount then compare with cost","A discount uses the marked price. Profit is the sale proceeds after that discount minus the original cost.",(n,b)=>[`An item costs ₹${70*n} and is marked ₹${100*n}. After 20% discount, what is the profit in rupees?`,10*n,`The seller receives ₹${80*n}. Subtracting ₹${70*n} leaves ₹${10*n}.`])
model(90,"Set a marked price for target profit","First increase cost by the required gain. Divide this selling price by the fraction retained after discount to find the marked price.",(n,b)=>[`A shop wants 20% profit on a ₹${20*n} cost while giving 25% discount. Required marked price in rupees?`,32*n,`Target selling price = ₹${24*n}. This is 75% of the marked price, so divide by 0.75 to get ₹${32*n}.`])
model(91,"Two successive discounts","The second discount acts on the reduced bill. Multiply the retained fractions to determine what the buyer pays.",(n,b)=>[`A ₹${100*n} item is discounted first by 20% and then by 15%. Final price in rupees?`,68*n,`After the first discount ₹${80*n} remains. Pay 85% of that, or ₹${68*n}.`])
model(92,"Free items as a discount","A free-item offer spreads the bill over all the units received. Include free units in the denominator of the effective price.",(n,b)=>[`Under buy four get one free, each paid item is ₹${5*n}. Effective cost in rupees per item in a five-item bundle?`,4*n,`Four paid items cost ₹${20*n}. Divide by the five received to get ₹${4*n} per item.`])
model(93,"Short weight and effective profit","The buyer pays for a quoted unit while the seller supplies less. Compare money collected against the actual cost of the supplied weight.",(n,b)=>[`A dealer buys grain at ₹${5*n}/kg and charges the same per nominal kg but supplies 800 g. Profit in rupees on one nominal kg?`,n,`800 g costs 4/5 × ₹${5*n} = ₹${4*n}. Revenue is ₹${5*n}, so profit is ₹${n}.`])
model(94,"Split costs by alligation","The overall profit rate is a weighted mean of individual rates using purchase cost as weight. Match each cost share to the opposite rate difference.",(n,b)=>[`A trader splits ₹${300*n} between two lots earning 10% and 25% profit. Overall profit is 20%. How many rupees were invested at 25%?`,200*n,`Low-rate to high-rate costs = (25 − 20):(20 − 10) = 1:2. Two thirds of ₹${300*n} is ₹${200*n}.`])

model(172,'Choose the correct sides','In a right triangle, the hypotenuse faces the right angle. Sine uses the side opposite your chosen angle divided by the hypotenuse.',(n,b)=>[`The hypotenuse measures ${5*n} cm. For acute angle A, sin A = 3/5. How many cm long is the opposite side?`,3*n,`Opposite = hypotenuse × sin A. Divide ${5*n} by 5 to obtain ${n}, then multiply by 3 to obtain ${3*n} cm.`])
model(173,'Convert between ratios','Tangent compares the opposite and adjacent legs. Draw the legs in that ratio and find the hypotenuse before switching to cosine or sine.',(n,b)=>[`For acute A, tan A = 5/12. Find ${13*n} cos A.`,12*n,`Use legs 5 and 12. Their hypotenuse is √(25 + 144) = 13, so cos A = 12/13. Multiply by ${13*n} to get ${12*n}.`])
model(174,'Recover an acute angle','The standard acute angles 30°, 45° and 60° have tangents 1/√3, 1 and √3. Check the permitted angle range before choosing a solution.',(n,b)=>[`The angle (x + ${n})° is acute and its tangent is 1. Find x + ${2*n}.`,45+n,`The acute angle is 45°, so x + ${n} = 45. Add ${n} to get x + ${2*n} = ${45+n}.`])
model(175,'Use the Pythagorean identities','Dividing the right triangle identity by the square of the adjacent leg gives sec² A = 1 + tan² A. Use this when secant and tangent appear together.',(n,b)=>[`For acute A, simplify ${n} sec² A − ${n} tan² A + ${b}.`,n+b,`Factor out ${n} from the first two terms. Since sec² A − tan² A = 1, the result is ${n} + ${b} = ${n+b}.`])
model(176,'Quadratic in sine','Replace sin A by one variable and solve the quadratic. Reject any value outside the sine range or forbidden by the angle restriction.',(n,b)=>[`For acute A, 2 sin² A + ${2*n-1} sin A − ${n} = 0. Evaluate ${2*n} sin A.`,n,`Put u = sin A. Factor as (2u − 1)(u + ${n}) = 0. An acute angle has positive sine, so u = 1/2. The answer is ${2*n}/2 = ${n}.`])
model(177,'Cancel trigonometric factors','Replace tangent with sin A / cos A. Cancellation is valid only when the cancelled factor is nonzero.',(n,b)=>[`For acute A, evaluate (${n} tan A cos A + ${b} sin A) / sin A.`,n+b,`Since tan A cos A = sin A, the numerator becomes ${n+b} sin A. Cancel sin A to obtain ${n+b}.`])
model(178,'Greatest and least values','Sine lies between −1 and 1. A positive multiplier makes the expression largest at sine 1, and a negative multiplier reverses this.',(n,b)=>[`For real A, what is the maximum of ${b} − ${n} sin A?`,b+n,`Choose sin A = −1, attainable at A = 270°. The maximum is ${b} + ${n} = ${b+n}.`])
model(179,'Elevation and depression','Elevation is measured up from the horizontal, depression down from it. Parallel horizontals make the angle of depression equal to the corresponding angle of elevation.',(n,b)=>[`A lighthouse lamp is ${n} m above a boat on level water. Its angle of depression to the boat is 45°. Horizontal distance in metres?`,n,`At the boat, tan 45° = ${n}/distance = 1. The distance is ${n} m.`])
model(180,'Move towards the foot','For a vertical tower, horizontal distance equals height divided by the tangent of the elevation. A movement along the ground changes distance but leaves the height fixed.',(n,b)=>[`From a ground point ${n+b} m from a tower on level ground, walk ${b} m directly towards it. The angle of elevation from ground level is now 45°. Tower height in metres?`,n,`New distance = ${n+b} − ${b} = ${n} m. Height = ${n} × tan 45° = ${n} m.`])
model(181,'Two observers on one side','Express the same height using both sight lines. When both ground points lie on the same side of the foot, their distances differ by the separation.',(n,b)=>[`Two ground points on the same side of a tower are ${2*n} m apart on a straight line through its foot. Their elevation tangents are 1 and 1/3. Find the height in metres.`,n,`At height h, the distances are h and 3h. Subtract to get 2h = ${2*n}, hence h = ${n} m.`])
model(182,'Observe the top and bottom','When the top is above eye level and the bottom below it, add the vertical rise and drop. Both triangles share the same horizontal distance.',(n,b)=>[`From a balcony ${2*n} m horizontally from a building, the tangent of elevation to its roof is 1 and that of depression to its base is 1/2. Building height in metres?`,3*n,`Rise = ${2*n} × 1 = ${2*n}. Drop = ${2*n} × 1/2 = ${n}. Total = ${3*n} m.`])
model(183,'Between equal towers','For a ground point between two towers on level ground, the distances to their feet add to the separation. When heights match, use one unknown for both.',(n,b)=>[`Two equal towers stand ${3*n} m apart. From a ground point on the segment between them, the elevation tangents are 1 and 1/2. Find each height in metres.`,n,`For common height h the distances are h and 2h. Their sum gives 3h = ${3*n}, so h = ${n} m.`])
model(184,'Between unequal towers','For unequal heights, calculate each horizontal distance separately. Add the distances only when the observation point lies between the two feet.',(n,b)=>[`From a point between two vertical towers on the line of their feet, the elevation tangents to the ${n} m and ${n+b} m towers are 1 and 2 respectively. Find twice the distance between their feet in metres.`,3*n+b,`The two distances are ${n} and ${n+b}/2 m. Double their sum to get ${2*n} + ${n+b} = ${3*n+b} m.`])
model(185,'Lines and angles','Two adjacent angles whose outside arms make a straight line sum to 180°. Vertically opposite angles are equal.',(n,b)=>[`Two angles form a linear pair. One is ${n}°. Find the other in degrees.`,180-n,`Subtract from a straight angle. 180 − ${n} = ${180-n}°.`])
model(186,'Possible third sides','A triangle needs any two sides to sum to more than the third. The unknown side must lie strictly between the difference and sum of the known sides.',(n,b)=>[`A triangle has sides ${n} cm and ${n+b} cm. What is the greatest possible integer length in cm of its third side?`,2*n+b-1,`The third side x satisfies ${b} < x < ${2*n+b}. One less than the upper limit is ${2*n+b-1} cm.`])
model(187,'Equilateral altitude','An equilateral triangle has three equal sides. Its altitude halves the base, making two right triangles, so altitude = side × √3/2.',(n,b)=>[`An equilateral triangle has perimeter ${6*n} cm. Its altitude is k√3 cm. Find k.`,n,`Side = ${6*n}/3 = ${2*n}. Multiply by √3/2 to obtain ${n}√3 cm. Thus k = ${n}.`])
model(188,'Isosceles base angles','The two equal sides in an isosceles triangle face equal angles. Subtract the vertex angle from 180° before halving the remainder.',(n,b)=>[`An isosceles triangle has vertex angle ${n}°. What is the sum in degrees of its equal base angles?`,180-n,`The vertex and both base angles total 180°. The base angles together give 180 − ${n} = ${180-n}°.`])
model(189,'Inradius and circumradius','In a right triangle the circumradius is half the hypotenuse. The inradius equals half the sum of the legs minus half the hypotenuse, from equal tangent lengths.',(n,b)=>[`A right triangle has legs ${6*n} and ${8*n} cm. Find the sum of its inradius and circumradius in cm.`,7*n,`Hypotenuse = ${10*n}. Then R = ${5*n} and r = (${6*n} + ${8*n} − ${10*n})/2 = ${2*n}. Sum = ${7*n}.`])
model(190,'Right triangle and hypotenuse','The square of the hypotenuse equals the sum of the squared legs. If a leg is missing, subtract its companion’s square from the hypotenuse squared.',(n,b)=>[`One leg of a right triangle is ${5*n} cm and the hypotenuse is ${13*n} cm. Other leg in cm?`,12*n,`The missing leg is √(${13*n}² − ${5*n}²). This is a 5–12–13 triangle scaled by ${n}, giving ${12*n} cm.`])
model(191,'Apollonius and median length','A median connects a vertex to the midpoint of the opposite side. Apollonius gives median² = (sum of squares of adjacent sides)/2 − (half the opposite side)².',(n,b)=>[`Sides AB and AC measure ${5*n} and ${13*n} cm. BC is ${14*n} cm. Find the square of the median from A in cm².`,48*n*n,`Use Apollonius. Median² = (${5*n}² + ${13*n}²)/2 − ${7*n}² = (97 − 49) × ${n}² = ${48*n*n}.`])
model(192,'Similar triangles','Matching angles give triangles of the same shape. Their lengths follow one scale factor and their areas follow its square.',(n,b)=>[`Similar triangles have areas in ratio 9:16. A matching side in the smaller one is ${3*n} cm. Find the corresponding larger side in cm.`,4*n,`Take square roots of 9:16 to get 3:4. Multiply ${3*n} by 4/3 to get ${4*n} cm.`])
model(193,'Use congruence order','Congruent triangles have identical corresponding lengths and angles. The order of the letters tells you which vertices match.',(n,b)=>[`Triangle ABC is congruent to triangle PQR in the order shown. AB = ${n+1}, BC = ${n+2} and CA = ${n+3}. Find RP.`,n+3,`A matches P, B matches Q and C matches R. RP matches CA, so RP = ${n+3}.`])
model(194,'Divide a triangular base','Triangles sharing an altitude have areas proportional to their bases. When a base is split, divide the total area in the same ratio.',(n,b)=>[`D lies on BC with BD:DC = 2:3. Area of ABC is ${5*n} cm². Find area of ADC in cm².`,3*n,`Both triangles share the altitude from A. ADC takes 3 of 5 equal area parts, or ${5*n} × 3/5 = ${3*n}.`])
model(195,'Parallelogram angles','Opposite angles in a parallelogram are equal. Adjacent angles add to 180° because opposite sides are parallel.',(n,b)=>[`In parallelogram ABCD, angle A is ${n}°. Find angle C plus angle D plus angle B in degrees.`,360-n,`The four angles sum to 360°. The three requested angles sum to 360 − ${n} = ${360-n}°.`])
model(196,'Rhombus side from diagonals','The diagonals of a rhombus bisect each other at right angles. Half of each diagonal forms a leg of a right triangle whose hypotenuse is a side.',(n,b)=>[`The diagonals of a rhombus are ${6*n} and ${8*n} cm. Find its perimeter in cm.`,20*n,`Half-diagonals are ${3*n} and ${4*n}. By Pythagoras the side is ${5*n}. Four sides total ${20*n} cm.`])
model(197,'Trapezium midline','The segment joining the midpoints of the nonparallel sides is parallel to both bases. Its length is the arithmetic mean of the parallel side lengths.',(n,b)=>[`A trapezium has midline ${n+b} cm and shorter parallel side ${n} cm. Find the longer parallel side in cm.`,n+2*b,`Twice the midline equals the sum of the bases. The longer base is ${2*(n+b)} − ${n} = ${n+2*b} cm.`])
model(198,'Rectangle diagonals','Both diagonals in a rectangle are equal and bisect each other. A corner is half a diagonal away from the intersection.',(n,b)=>[`In rectangle ABCD, diagonals meet at O. AO = ${n} cm. Find BD in cm.`,2*n,`AC is twice AO, so AC = ${2*n} cm. The diagonals are equal, hence BD = ${2*n} cm.`])
model(199,'Square and diagonal','A diagonal of a square makes a right triangle with two equal legs. Therefore diagonal² is twice side², which is twice the area.',(n,b)=>[`The diagonal of a square is ${2*n} cm. Find the area in cm².`,2*n*n,`Area = diagonal²/2 = ${2*n}²/2 = ${2*n*n} cm².`])
model(200,'Relate circumference and area','A circle has circumference 2πr and area πr². Recover the radius from a perimeter before calculating an area.',(n,b)=>[`A circular garden has boundary length ${2*n}π metres. Find its area in square metres divided by π.`,n*n,`Radius = ${2*n}π/(2π) = ${n}. Area divided by π is ${n}² = ${n*n}.`])
model(201,'Midpoints and basic proportionality','A line parallel to one side of a triangle cuts the other sides in equal ratios. Joining two midpoints gives a segment half as long as the third side.',(n,b)=>[`D and E lie on AB and AC of triangle ABC, with DE parallel to BC. AD = DB, and DE = ${n} cm. Find BC in cm.`,2*n,`AD/AB = 1/2. The smaller and larger triangles are similar, so DE/BC = 1/2. Thus BC = 2 × ${n} = ${2*n} cm.`])
model(202,'Cosine and sine rules','For sides a and b enclosing angle C, the third side satisfies c² = a² + b² − 2ab cos C. With a known opposite side and angle pair, the sine rule instead compares side/sine of opposite angle.',(n,b)=>[`Two sides of a triangle measure ${n} and ${2*n} cm and enclose 60°. Find the square of the remaining side in cm².`,3*n*n,`Since cos 60° = 1/2, subtract the product of the two sides from the sum of their squares. ${n*n} + ${4*n*n} − ${2*n*n} = ${3*n*n}.`])
model(203,'Internal angle bisector','An internal angle bisector divides the opposite side in proportion to the adjacent sides. Keep the order of the endpoints consistent.',(n,b)=>[`AD bisects angle A of triangle ABC and meets BC at D. AB:AC = 3:4 and BC = ${7*n} cm. Find DC in cm.`,4*n,`BD:DC = AB:AC = 3:4. Therefore DC = ${7*n} × 4/7 = ${4*n} cm.`])
model(204,'Regular polygon diagonals','From each vertex, ignore the vertex itself and the two neighbouring vertices. Counting from all vertices counts every diagonal twice.',(n,b)=>[`How many distinct diagonals does a regular polygon with ${n+3} sides have?`,n*(n+3)/2,`Each of ${n+3} vertices has ${n} diagonal choices. Divide their product by two to get ${n*(n+3)/2}.`])
model(205,'Regular hexagon','Connect the centre of a regular hexagon to its six vertices. Each central angle is 60°, making six equilateral triangles, so the circumradius equals one side.',(n,b)=>[`A regular hexagon has longest diagonal ${2*n} cm. Find its perimeter in cm.`,6*n,`The longest diagonal is a diameter, so the radius is ${n}. The side equals the radius. Perimeter = 6 × ${n} = ${6*n} cm.`])
model(206,'Arc length and sector area','The central angle divided by 360° gives the same fraction of circumference and of area. Use 2πr for arc calculations and πr² for sector calculations.',(n,b)=>[`A sector of radius ${6*n} cm subtends 60°. Find its arc length in cm divided by π.`,2*n,`Take 60/360 of the circumference ${12*n}π. Arc length = ${2*n}π, so the requested number is ${2*n}.`])
model(207,'Common chord of two circles','For intersecting circles of equal radius, symmetry puts their common chord on the perpendicular bisector of the line between centres. Use a right triangle for the half-chord.',(n,b)=>[`Two circles each have radius ${5*n} cm. Their centres are ${6*n} cm apart. Find the common chord length in cm.`,8*n,`Half the centre gap is ${3*n}. Half-chord = √(${5*n}² − ${3*n}²) = ${4*n}. Double this for ${8*n} cm.`])
model(208,'Exterior angle of a triangle','An exterior angle and its adjacent interior angle form a straight line. The exterior angle equals the sum of the two non-adjacent interior angles.',(n,b)=>[`The two remote interior angles of a triangle are ${n}° and ${b+10}°. Find the corresponding exterior angle in degrees.`,n+b+10,`The exterior angle is the sum of the remote interior angles. Add ${n} + ${b+10} = ${n+b+10}°.`])
model(209,'Centroid and median segments','The three medians meet at the centroid. The part from vertex to centroid is twice the part from centroid to side midpoint.',(n,b)=>[`G is the centroid on median AD of a triangle. AG is ${n} cm longer than GD. Find AD in cm.`,3*n,`AG:GD = 2:1. The difference is one part, ${n} cm. All three parts make AD = ${3*n} cm.`])
model(210,'Perpendicular from centre to chord','A perpendicular from the centre bisects a chord. The perpendicular distance and half the chord are the legs, while the radius is the hypotenuse.',(n,b)=>[`A circle of radius ${13*n} cm has a chord ${24*n} cm long. Find its distance from the centre in cm.`,5*n,`Half-chord = ${12*n}. Distance = √(${13*n}² − ${12*n}²) = ${5*n} cm.`])
model(211,'Separation of parallel chords','Measure both distances from the centre along the same perpendicular. Add distances for chords on opposite sides and subtract the smaller from the larger on the same side.',(n,b)=>[`Two parallel chords lie on ${b%2?'opposite sides':'the same side'} of the centre, at distances ${n} and ${2*n} cm. Find their separation in cm.`,b%2?3*n:n,`${b%2?'Add the two distances':'Subtract the nearer distance from the farther one'}. The separation is ${2*n} ${b%2?'+':'−'} ${n} = ${b%2?3*n:n} cm.`])
model(212,'Angles in the same segment','For a fixed chord, points on the same arc see it under equal angles. Crossing the chord puts the observer in the other segment, where the angle is supplementary.',(n,b)=>[`A, B, C and D are distinct points on a circle. C and D are on the same side of chord AB. If angle ACB is ${n}°, find angle ADB in degrees.`,n,`Both angles stand on chord AB in the same segment. Their measures coincide at ${n}°.`])
model(213,'Intersecting chords','Two chords meeting inside a circle have equal products of their two segment lengths. For an external point use the outside segment multiplied by the entire secant.',(n,b)=>[`Chords AB and CD intersect at P inside a circle. PA = ${n}, PB = ${3*b}, PC = ${b}. Find PD.`,3*n,`PA × PB = PC × PD. Divide ${n} × ${3*b} by ${b} to get PD = ${3*n}.`])
model(214,'Tangent and secant','From an external point, tangent length squared equals the outside secant segment times the entire secant. The entire length includes the outside portion.',(n,b)=>[`An external secant has outside segment ${n} cm and inside segment ${8*n} cm. Find the tangent length from the same point in cm.`,3*n,`Entire secant = ${9*n}. Tangent = √(${n} × ${9*n}) = ${3*n} cm.`])
model(215,'Cyclic and tangential quadrilaterals','When all four corners lie on one circle, opposite angles sum to 180°. A separate rule applies to four sides touching one incircle, where the sums of opposite side lengths agree.',(n,b)=>[`ABCD is a cyclic quadrilateral in order. If angle A = ${n}°, find angle C in degrees.`,180-n,`A and C are opposite angles of an inscribed quadrilateral. Subtract ${n} from 180 to get ${180-n}°.`])
model(216,'Intersection of lines','The intersection belongs to both lines. If both equations give y in terms of x, equate the two expressions to recover x.',(n,b)=>[`Find the x-coordinate of the intersection of y = ${b+1}x + 3 and y = ${b}x + ${n+3}.`,n,`Equate the right sides. Subtract ${b}x from both sides, giving x + 3 = ${n+3}. Thus x = ${n}.`])
model(217,'Internal division and reflection','A point dividing AB in ratio 1:2 travels one third of the way from A to B. Reflection in the x-axis leaves the horizontal coordinate unchanged.',(n,b)=>[`Point P divides A(${n}, 2) and B(${n+3*b}, 8) internally in ratio AP:PB = 1:2. Find the x-coordinate of its reflection in the x-axis.`,n+b,`The horizontal change from A to B is ${3*b}. Travel one third of this to get ${n} + ${b} = ${n+b}. Reflection changes only y.`])
model(218,'Triangle area from coordinates','When two vertices share a y-coordinate their connecting side is horizontal. Use their x-difference for the base and the vertical distance of the third vertex as height.',(n,b)=>[`Find the area in square units of the triangle with vertices (1, 2), (${2*n+1}, 2) and (3, ${b+2}).`,n*b,`Horizontal base = ${2*n+1} − 1 = ${2*n}. Height = ${b+2} − 2 = ${b}. Half the product gives ${n*b}.`])
model(219,'Circle centre and point power','In (x − h)² + (y − k)² = r² the centre is (h,k). Subtract r² from a point’s squared distance to the centre to find its power.',(n,b)=>[`For the circle (x − 2)² + (y − 3)² = ${n*n}, find the power of point (${2*n+2}, 3).`,3*n*n,`The centre is (2, 3) and the point lies ${2*n} units horizontally away. Power = ${4*n*n} − ${n*n} = ${3*n*n}.`])
model(220,'Centroid and incentre coordinates','The centroid averages the three vertex coordinates. The incentre instead weights each vertex by the length of the side opposite it.',(n,b)=>[`A triangle has vertices (${n}, 1), (${n+3}, 4) and (${n+6}, 1). Find the x-coordinate of its centroid.`,n+3,`Add the x-coordinates and divide by 3. The result is ${3*n+9}/3 = ${n+3}.`])
model(221,'Area of a right triangle','The two perpendicular legs are already a base and its height. Halve their product, using consistent length units.',(n,b)=>[`A right triangle has hypotenuse ${5*n} cm and one leg ${4*n} cm. Find the area in cm².`,6*n*n,`By Pythagoras the other leg is ${3*n}. Half of ${4*n} × ${3*n} gives ${6*n*n} cm².`])
model(222,'Area with equal sides','Drop a perpendicular from the vertex where the equal sides meet. This halves the base and lets you recover the height by Pythagoras.',(n,b)=>[`An isosceles triangle has sides ${5*n}, ${5*n} and ${6*n} cm. Find its area in cm².`,12*n*n,`Half-base = ${3*n}. Height = √(${5*n}² − ${3*n}²) = ${4*n}. Half the base times height is ${12*n*n} cm².`])
model(223,'Scalene triangle with Heron’s formula','If all three side lengths are given, first halve their sum to obtain s. The area is √[s(s − a)(s − b)(s − c)].',(n,b)=>[`A triangular plot has sides ${13*n}, ${14*n} and ${15*n} m. Find its area in m².`,84*n*n,`Semiperimeter = ${21*n}. The three gaps are ${8*n}, ${7*n} and ${6*n}. Take √(${21*n} × ${8*n} × ${7*n} × ${6*n}) = ${84*n*n} m².`])
model(224,'Area of a parallelogram','Cut a triangular corner and slide it to the other side to form a rectangle. This shows why area equals base times perpendicular height, even when a side slopes.',(n,b)=>[`A parallelogram has base ${n} cm, sloping side ${b+3} cm and perpendicular height ${b} cm. Find area in cm².`,n*b,`The sloping length is unnecessary. Multiply base ${n} by height ${b} to obtain ${n*b} cm².`])
model(225,'Area of a rhombus','The diagonals make four right triangles. Summing their areas gives half the product of the diagonals, also equal to side² × sine of the included angle.',(n,b)=>[`A rhombus of area ${n*b} cm² has one diagonal ${2*b} cm. Find the other diagonal in cm.`,n,`Twice the area equals the diagonal product. Divide ${2*n*b} by ${2*b} to get ${n} cm.`])
model(226,'Reshape a rectangular wire','Bending a wire preserves perimeter. A new width and length can change the enclosed area, so first solve for the missing length from half the wire length.',(n,b)=>[`A wire ${4*n+2*b} cm long forms a rectangle of width ${n} cm. Find the enclosed area in cm².`,n*(n+b),`Length plus width = ${2*n+b}. Subtract ${n} to get length ${n+b}. Area = ${n} × ${n+b} = ${n*(n+b)} cm².`])
model(227,'Square wire and area','A square has four equal sides. Divide the perimeter by four before squaring, because lengths and areas scale differently.',(n,b)=>[`A wire that formed a rectangle with sides ${n} and ${n+2*b} cm is reshaped into a square. Find the area in cm².`,(n+b)**2,`Wire length = 2 × (${n} + ${n+2*b}) = ${4*(n+b)}. New side = ${n+b}. Squaring gives ${(n+b)**2} cm².`])
model(228,'Trapezium with sloping legs','In an isosceles trapezium the difference of the parallel sides splits equally into two horizontal offsets. Recover the height from a sloping leg, then multiply it by the mean parallel length.',(n,b)=>[`An isosceles trapezium has parallel sides ${8*n} and ${2*n} cm. Each sloping leg is ${5*n} cm. Find area in cm².`,20*n*n,`The offset is ${3*n}. Height = √(${5*n}² − ${3*n}²) = ${4*n}. Mean base = ${5*n}, giving area ${20*n*n} cm².`])
model(229,'Regular polygon and apothem','The apothem is the perpendicular from the centre to a side. Summing the equal central triangles gives half the perimeter times the apothem.',(n,b)=>[`A regular hexagon has side ${2*n} cm. Its area equals k√3 cm². Find k.`,6*n*n,`Six equilateral triangles have apothem ${n}√3. Half the perimeter is ${6*n}. Multiplying gives ${6*n*n}√3 cm², so k = ${6*n*n}.`])
model(230,'Circle from a measured boundary','The circumference equals π times the diameter. Divide the diameter by two before using the area formula.',(n,b)=>[`A circular field has circumference ${44*n} m. Using π = 22/7, find the area in m².`,154*n*n,`Radius = ${44*n} × 7/44 = ${7*n}. Area = (22/7) × ${7*n}² = ${154*n*n} m².`])
model(231,'Minor segment within a sector','A sector lies between two radii and an arc. Subtract the triangle formed by the radii and chord to obtain the minor segment for angles below 180°.',(n,b)=>[`A circle has radius ${14*n} cm. Find the area in cm² of the minor segment cut by a 90° sector. Use π = 22/7.`,56*n*n,`Quarter-circle area = ${154*n*n}. The right triangle has area ${98*n*n}. Subtract to get ${56*n*n} cm².`])
model(232,'Circular border','An annulus is the ring between two concentric circles. Subtract their areas using π(R² − r²) = π(R − r)(R + r).',(n,b)=>[`A circular pond of radius ${n} m has an outer path ${b} m wide. Find the path area in m² divided by π.`,b*(2*n+b),`Outer radius = ${n+b}. Use the difference of squares. (${n+b} − ${n})(${n+b} + ${n}) = ${b*(2*n+b)}.`])
model(233,'Path around a rectangle','A uniform border on all four sides adds twice its width to each dimension. Subtract the inner area from the outer area to count the corners once.',(n,b)=>[`A ${n} m by ${n+b} m garden gets a 1 m path all around the outside with square corners. Path area in m²?`,(n+2)*(n+b+2)-n*(n+b),`The outer dimensions become ${n+2} and ${n+b+2}. Subtract the inner area, ${(n+2)*(n+b+2)} − ${n*(n+b)} = ${4*n+2*b+4} m².`])
model(234,'Surface area of a box','A closed cuboid has three pairs of identical faces. Add the three different face areas and double the sum. For a cube this reduces to 6a².',(n,b)=>[`A closed rectangular box measures ${n} cm × ${b} cm × 3 cm. Find total surface area in cm².`,2*(n*b+3*n+3*b),`Face areas are ${n*b}, ${3*n} and ${3*b}. Double their sum to obtain ${2*(n*b+3*n+3*b)} cm².`])
model(235,'Volume and capacity','Multiply the internal base area by the height. A cubic metre holds 1,000 litres, while a cube 10 cm on each side holds one litre.',(n,b)=>[`A tank has internal dimensions ${10*n} cm × ${10*b} cm × 20 cm. How many litres does it hold?`,2*n*b,`Volume = ${10*n} × ${10*b} × 20 = ${2000*n*b} cm³. Divide by 1,000 to get ${2*n*b} litres.`])
model(236,'Space diagonal of a cuboid','First find a face diagonal by Pythagoras. Use that diagonal and the remaining perpendicular side in a second right triangle to get √(l² + w² + h²).',(n,b)=>[`Find the length in cm of the longest internal diagonal of a cuboid of sides ${3*n}, ${4*n}, ${12*n} cm.`,13*n,`The first two sides give a face diagonal ${5*n}. Combine with ${12*n} using Pythagoras to obtain ${13*n} cm.`])
model(237,'Total area of a cone','A right cone has slant height ℓ = √(r² + h²). Curved surface area is πrℓ, and adding the circular base gives πr(ℓ + r).',(n,b)=>[`A right cone has radius ${3*n} cm and vertical height ${4*n} cm. Find total surface area in cm² divided by π.`,24*n*n,`Slant height = ${5*n}. Multiply ${3*n} by (${5*n} + ${3*n}) to obtain ${24*n*n}.`])
model(238,'Cone dimensions from volume','A cone has one third the volume of a cylinder with the same base and vertical height. Recover vertical height using h = 3V/(πr²).',(n,b)=>[`A right cone has volume ${3*n*b*b}π cm³ and radius ${3*b} cm. Find vertical height in cm.`,n,`Multiply the volume by 3 and divide by the base area. The π factors cancel, giving ${9*n*b*b}/${9*b*b} = ${n} cm.`])
model(239,'Hemisphere with a flat base','The curved surface of a hemisphere is half the surface area of a sphere. Include the flat base to obtain total area 3πr². Volume is 2πr³/3.',(n,b)=>[`A closed hemisphere has diameter ${2*n} cm. Find its total area in cm² divided by π.`,3*n*n,`Radius = ${n}. Curved part divided by π gives ${2*n*n} and flat base gives ${n*n}. Total = ${3*n*n}.`])
model(240,'Sphere volume and surface area','A sphere has volume 4πr³/3 and surface area 4πr². Dividing volume by area cancels the common factors and gives r/3.',(n,b)=>[`A sphere of radius ${3*n} cm has volume V and surface area S. Find V/S in cm.`,n,`Cancel 4πr² from (4πr³/3)/(4πr²). The ratio is ${3*n}/3 = ${n} cm.`])
model(241,'Melt and recast solids','When material is recast with no loss and constant density, the original and final volumes agree. Divide by the volume of one new solid to count the pieces.',(n,b)=>[`A solid block measuring ${2*n} cm × ${2*b} cm × 4 cm is melted into cubes of side 2 cm without waste. How many cubes result?`,2*n*b,`Block volume = ${16*n*b} cm³. Each cube uses 2³ = 8 cm³. The quotient is ${2*n*b} cubes.`])
model(242,'Four walls and floor','Imagine unfolding the four walls into one rectangle of width equal to the room perimeter. Multiply by height, then add only the additional faces specified.',(n,b)=>[`A room is ${n} m long, ${b} m wide and 3 m high. Find the area of all four walls and the floor in m², ignoring openings.`,6*(n+b)+n*b,`Walls = 2 × (${n} + ${b}) × 3 = ${6*(n+b)}. Floor = ${n*b}. Together they cover ${6*(n+b)+n*b} m².`])
model(243,'Hollow cylinder','The material in an open pipe occupies the space between two cylinders of equal length. Subtract their volumes using πh(R² − r²).',(n,b)=>[`A pipe is ${n} cm long with inner radius ${b} cm and outer radius ${b+1} cm. Find the volume of material in cm³ divided by π.`,n*(2*b+1),`Cross-section divided by π is ${b+1}² − ${b}² = ${2*b+1}. Multiply by length ${n} to obtain ${n*(2*b+1)}.`])
model(244,'Frustum of a cone','A parallel cut across a cone leaves a frustum. Its slant length uses the difference of the radii, ℓ = √(h² + (R − r)²). Curved area is π(R + r)ℓ.',(n,b)=>[`A right circular frustum has radii ${4*n} and ${n} cm, and vertical height ${4*n} cm. Find the curved surface area in cm² divided by π.`,25*n*n,`Radius difference = ${3*n}. Slant length = ${5*n} by Pythagoras. Multiply by the radius sum ${5*n} for ${25*n*n}.`])
model(245,'Right prism','A prism has the same cross-section throughout. Volume equals base area times length, while lateral surface area equals base perimeter times length for a right prism.',(n,b)=>[`A right triangular prism of length ${n} cm has a right-angled base with perpendicular sides ${2*b} and 3 cm. Find its volume in cm³.`,3*b*n,`Triangle area = ${2*b} × 3/2 = ${3*b}. Multiply by ${n} to get ${3*b*n} cm³.`])
model(246,'Square pyramid','A pyramid occupies one third of a prism with the same base area and height. Use the perpendicular height for volume and the face slant height for lateral area.',(n,b)=>[`A square pyramid has base side ${b} cm and vertical height ${3*n} cm. Find volume in cm³.`,n*b*b,`Base area = ${b*b}. Multiply by ${3*n} and divide by three to get ${n*b*b} cm³.`])
model(247,'Compare volumes','A cone and cylinder sharing a base and height have volumes in ratio 1:3. The difference equals two cone volumes.',(n,b)=>[`A cylinder has volume ${3*n} cm³. A cone has the same base and perpendicular height. How much greater is the cylinder volume in cm³?`,2*n,`Cone volume = ${3*n}/3 = ${n}. The excess is ${3*n} − ${n} = ${2*n} cm³.`])
model(248,'Recover a missing dimension','Identify whether the unknown length occurs once, twice or three times in the volume formula. Reverse multiplication with division and a square with a positive square root.',(n,b)=>[`A cylinder of height ${b} cm has volume ${b*n*n}π cm³. Find its radius in cm.`,n,`From V = πr²h, divide by ${b}π to obtain r² = ${n*n}. Take the positive root, ${n} cm.`])
model(249,'Spherical shell thickness','Separate the outer and inner spheres. Each radius follows from surface area S as √(S/(4π)). Subtract the inner radius from the outer radius to get wall thickness.',(n,b)=>[`A spherical shell has outer area ${4*(n+b)**2}π cm² and inner area ${4*n*n}π cm². Find the wall thickness in cm.`,b,`Divide each area by 4π, then take square roots. Outer radius = ${n+b}, inner radius = ${n}. Difference = ${b} cm.`])

model(95,"Capital in rupees","For equal periods divide according to cash invested. The share is total profit times individual capital over total capital.",(n,b)=>[`A invests ₹${200*n}, B ₹${300*n} for one year. How much of ₹${50*n} profit belongs to B?`,30*n,`Cancel the common factor ${100*n}. Capital ratio is 2 to 3, so B takes 3/5 × ${50*n} = ${30*n}.`])
model(96,"Investment percentages","Treat 100% as the whole. A percentage share of capital carries the same share of profit when durations match.",(n,b)=>[`A supplies ${5*b}% of capital and B the rest for equal periods. How much of ₹${200*n} goes to B?`,10*n*(20-b),`B owns ${100-5*b}%. Multiply ${200*n} by ${100-5*b}/100 to get ${10*n*(20-b)}.`])
model(97,"Changing capital","Divide each contribution into time segments. Add capital × months before comparing partners.",(n,b)=>[`A invests ₹${100*n} and doubles it after six months. B keeps ₹${100*n} invested all year. A’s share of ₹${50*n}?`,30*n,`A has 6 + 12 = 18 units of capital-months. B has 12. A gets 18/30 × ${50*n} = ${30*n}.`])
model(98,"Late entry","Count only months actually invested. A late arrival reduces time weight, even if the deposit is equal.",(n,b)=>[`A invests in January and B joins on 1 July with the same capital. At year end profit is ₹${300*n}. Find B’s share.`,100*n,`B participates for 6 of the combined 18 investor-months. Divide ${300*n} by 3.`])
model(99,"Reserve before sharing","Deduct any charity or reserve first. Apply the partnership ratio to what remains.",(n,b)=>[`Partners share 3 to 2 after giving 10% of ₹${100*n} to charity. What does the second receive?`,36*n,`Distribute ₹${90*n}. The second share is 2/5 × ${90*n} = ${36*n}.`])
model(100,"Recover an investment","Profit ratios equal the ratios of capital multiplied by duration. Divide each weight by its own duration to recover the capital ratio.",(n,b)=>[`A invests ₹${300*n} for 8 months. B invests for 6 months. Profit ratio A to B is 2 to 1. B’s capital?`,200*n,`B needs half the weight of A. Divide ${300*n} × 8 by 2 × 6 to get ${200*n}.`])
model(101,"Working partner payment","Pay the working partner first when the contract says so. Add that payment back to their share of residual profit.",(n,b)=>[`A receives ₹${20*n} salary out of ₹${100*n} profit. A and B split the balance equally. Total for A?`,60*n,`Balance = ${80*n}. Add half of it to ${20*n} to obtain ${60*n}.`])
model(102,"Simple interest","Interest for one year is principal × annual rate / 100. Under simple interest the original principal stays fixed.",(n,b)=>[`Find simple interest on ₹${100*n} for 3 years at ${b}% per year.`,3*n*b,`Yearly interest is ₹${n*b}. Multiply by 3 to get ₹${3*n*b}.`])
model(103,"Interest as a fraction","If interest is a fraction of principal, multiply by the reciprocal to recover the principal. Do not confuse interest with final amount.",(n,b)=>[`Simple interest is one fifth of principal and equals ₹${10*n}. Principal?`,50*n,`One part is ₹${10*n}. Five parts make ₹${50*n}.`])
model(104,"Variable simple rates","Every simple rate applies to the same starting sum. Add the annual percentages rather than compounding them.",(n,b)=>[`On ₹${100*n}, year one pays ${b}% and year two pays 8% simple interest. Total interest?`,n*(b+8),`Combined rate = ${b+8}%. Multiply by ₹${100*n}/100.`])
model(105,"Compare investments","Work out each interest separately. Compare the same time window and distinguish the difference from the total.",(n,b)=>[`A earns 8% simple interest on ₹${300*n}, B earns 10% on ₹${200*n}. How much more does A earn in 2 years?`,8*n,`Annual gap = ${24*n} − ${20*n} = ${4*n}. Double it to get ${8*n}.`])
model(106,"Time gap under SI","Amounts measured at two dates differ by the interest for the interval. Subtract the dates before dividing.",(n,b)=>[`An SI balance rises from ₹${120*n} in year 2 to ₹${150*n} in year 5. Interest per year?`,10*n,`The increase of ${30*n} spans 3 years. Divide by 3.`])
model(107,"Equal interest","For equal times, equal interest requires capitals inversely proportional to rates. The larger rate needs less capital.",(n,b)=>[`Split ₹${50*n} at 6% and 9% for equal SI over one year. How much at 6%?`,30*n,`Capitals are 9 to 6, or 3 to 2. Take 3/5 of ${50*n}.`])
model(108,"Principal multiplier","An amount of k times principal includes one original principal. Interest alone is (k − 1) times principal.",(n,b)=>[`At 10% simple interest ₹${100*n} becomes three times itself. How many rupees of interest were earned?`,200*n,`Final balance = ₹${300*n}. Subtract ₹${100*n} to get ₹${200*n}.`])
model(109,"Find the time to reach a target","Under SI each year adds an equal amount. Divide the extra amount needed by one year’s interest.",(n,b)=>[`A balance of ₹${100*n} must reach ₹${100*n+5*n*b} at 5% SI. How many years?`,b,`Required gain = ${5*n*b}. Each year adds ${5*n}, so time = ${b}.`])
model(110,"Rate from two balances","Use the difference of the balances to get annual interest. Work backwards to time zero before computing the percentage rate.",(n,b)=>[`At SI a loan amounts to ₹${(100+2*b)*n} in 2 years and ₹${(100+5*b)*n} in 5 years. Annual rate in percent?`,b,`Annual interest = ${3*n*b}/3 = ${n*b}. Subtract two years’ interest from the first amount to get ${100*n}. Rate = ${b}%.`])
model(111,"Annual compounding","Compound growth multiplies the running balance by 1 + r/100 each year. Subtract the original capital for interest alone.",(n,b)=>[`Find interest on ₹${100*n} compounded annually at 10% for 2 years.`,21*n,`Year 1 ends at ${110*n}, year 2 at ${121*n}. Interest = ${121*n} − ${100*n} = ${21*n}.`])
model(112,"Half-yearly interest","Halve a nominal annual rate for each half-year and double the number of periods. Quarterly compounding similarly divides the rate by four.",(n,b)=>[`₹${400*n} earns 10% nominal per year compounded half-yearly. Balance after 1 year?`,441*n,`Apply 5% twice. ${400*n} × 21/20 × 21/20 = ${441*n}.`])
model(113,"Compounding every four months","There are three four-month periods in a year. Divide the nominal annual rate by three and count completed periods.",(n,b)=>[`₹${100*n} earns 30% nominal per year compounded every 4 months. Balance after 8 months?`,121*n,`Two periods at 10% each give ${100*n} × 1.1² = ${121*n}.`])
model(114,"CI rate from successive years","Divide adjacent balances to find the annual growth factor. Subtract one and convert to a percentage.",(n,b)=>[`An investment grows from ₹${100*n} to ₹${(100+b)*n} in one year without deposits. Annual compound rate in percent?`,b,`Increase = ${n*b}. Divide by ${100*n} and multiply by 100.`])
model(115,"Repeated doubling","Use equal time blocks. If the balance doubles in each block, two blocks multiply it by four, not three.",(n,b)=>[`₹${50*n} doubles every 4 years under CI. Amount after 12 years?`,400*n,`Three doublings give ${50*n} × 2³ = ${400*n}.`])
model(116,"Compare compounding periods","More frequent compounding earns interest on the earlier interest. Compare both balances at the same date.",(n,b)=>[`For ₹${400*n} at 10% nominal for one year, how much extra does half-yearly compounding earn over annual?`,n,`Half-yearly gives ₹${441*n}. Annual gives ₹${440*n}. Difference = ₹${n}.`])
model(117,"Changing compound rates","Successive growth factors multiply. The second rate applies to the increased balance.",(n,b)=>[`Invest ₹${100*n} at 10% in year 1 and 20% in year 2, compounded annually. Final amount?`,132*n,`Multiply by 11/10 then 6/5. ${110*n} becomes ${132*n}.`])
model(118,"Two-year CI and SI gap","Only the first year’s interest earns extra interest in year two. The difference is P × (r/100)².",(n,b)=>[`Find CI minus SI after two years at 20% annually on ₹${100*n}.`,4*n,`First year interest = ${20*n}. Interest on that amount is ${4*n}.`])
model(119,"SI and CI on separate portions","Split principal before calculating. Add interest amounts and exclude the returned principal.",(n,b)=>[`Invest ₹${100*n} at SI and ₹${100*n} at annual CI, both at 10% for 2 years. Combined interest?`,41*n,`Simple interest is ${20*n}. Compound interest is ${21*n}. Their sum is ${41*n}.`])
model(120,"Instalments under SI","Compare all payments on one date. Under simple interest, carry each earlier payment forward for the time remaining.",(n,b)=>[`A debt of ₹${21*n} is due at end of year 2. Two equal payments at ends of years 1 and 2 settle it at 10% SI using year 2 as focal date. Each payment?`,10*n,`The first payment grows to 1.1 times itself. The other stays unchanged. Divide ${21*n} by 2.1.`])
model(121,"Instalments under CI","Grow the loan to the last payment date. Earlier instalments also earn interest until that date.",(n,b)=>[`A loan ₹${210*n} at 10% annual CI is cleared by equal year-end payments over 2 years. Each payment?`,121*n,`The final value of debt is ${210*n} × 1.21. The instalments have value 2.1x. Divide to get ${121*n}.`])
model(122,"Equal future shares","Discount the share with the longer investment period. One extra year of growth needs a smaller starting investment.",(n,b)=>[`Split ₹${21*n} between A and B so their final amounts match. A earns 10% annual CI for 3 years and B for 2. A’s initial share?`,10*n,`Cancel the two shared years. 1.1A = B. A takes 10/21 of ${21*n}.`])
model(123,"Fixed work","For a fixed job and equal productivity, workers × days stays constant. More workers need fewer days.",(n,b)=>[`${n} people finish a job in 18 days. How many equally productive workers finish in 6 days?`,3*n,`Divide ${18*n} worker-days by 6.`])
model(124,"Output and efficiency","For fixed hours and headcount, output changes directly with efficiency. Multiply the old output by the productivity factor.",(n,b)=>[`A crew produces ${10*n} parts daily. Its efficiency rises 20% with the same hours. New output?`,12*n,`Add ${2*n} parts to the old output of ${10*n}.`])
model(125,"Combined daily rates","A person finishing in d days completes 1/d per day. Add independent rates, then invert.",(n,b)=>[`A finishes in ${3*n} days, B in ${6*n}. Days needed together?`,2*n,`Use ${6*n} units of work. A does 2 units per day and B does 1. Divide by 3.`])
model(126,"Equivalent work teams","If either group alone completes a task in the same time, their total rates match. Convert both kinds of workers to one unit.",(n,b)=>[`Either 6 adults or 12 trainees complete a job in ${2*n} days. How long for 6 adults and 12 trainees together?`,n,`Each full team works at the same rate. Combined output doubles, halving ${2*n} days.`])
model(127,"Two mixed crews","When different crews finish the same job in equal time, their rates are equal. Cancel shared workers to compare the rest.",(n,b)=>[`4 experts and 2 helpers work as fast as 3 experts and 5 helpers. How many helpers equal ${n} experts?`,3*n,`Cancel 3 experts and 2 helpers. One expert equals 3 helpers, so multiply ${n} by 3.`])
model(128,"Workers join midway","Subtract work already completed before recalculating duration. Keep worker-days separate from calendar days.",(n,b)=>[`6 workers could finish in ${3*n} days. After ${n} days 6 more join. How many additional days are needed?`,n,`Remaining work = 6 × ${2*n} worker-days. Divide by 12.`])
model(129,"Three productivity groups","Convert each worker into a shared unit of daily output. Multiply by headcount, then add.",(n,b)=>[`Two workers produce 5 units each daily, three produce 3 each and one produces 1. Days for ${20*n} units?`,n,`Daily output = 10 + 9 + 1 = 20. Divide ${20*n} by 20.`])
model(130,"Alternate days","Count work done in a complete cycle, then handle any unfinished part in the correct order.",(n,b)=>[`A makes 3 units and B makes 2 per day. They alternate starting with A. Days to complete ${5*n+3} units?`,2*n+1,`Each pair of days gives 5 units. After ${2*n} days A completes the final 3.`])
model(131,"Efficiency comparison","Time is inversely proportional to rate. A 50% efficiency increase means multiplying time by 2/3.",(n,b)=>[`A needs ${3*n} days. B is 50% more efficient. Days for B alone?`,2*n,`Divide ${3*n} by 1.5.`])
model(132,"Extra days alone","Express both solo times using a common unknown. Add reciprocal rates to check the joint time.",(n,b)=>[`A and B take ${2*n} days together. B alone takes ${3*n} days more than A alone. Find A’s solo days.`,3*n,`Let A take x. Then 1/x + 1/(x + ${3*n}) = 1/${2*n}. The positive solution is ${3*n}, with B taking ${6*n}. Their rates sum to 1/${2*n}.`])
model(133,"Wages by output","For equal hours, divide wages according to efficiency. Equal time need not mean equal pay.",(n,b)=>[`A and B work equally long with efficiency ratio 4 to 3. A’s share of ₹${70*n}?`,40*n,`A supplies 4 of 7 output parts. Multiply ${70*n} by 4/7.`])
model(134,"Wages with late joining","Multiply each daily rate by actual days worked. Allocate total wages in proportion to the two contributions.",(n,b)=>[`A works 6 days at 2 units daily, B joins for the final 4 days at 3 units daily. B’s share of ₹${20*n}?`,10*n,`Each completes 12 units. Split the wages equally.`])
model(135,"Filling together","Treat tank capacity as one. Add the fractions filled per hour and invert.",(n,b)=>[`Taps fill a tank separately in ${4*n} and ${4*n} hours. Time together in hours?`,2*n,`Two equal rates double the flow. Divide ${4*n} by two.`])
model(136,"Inlet against leak","Use positive inflow and negative outflow. Filling is possible only when the net rate is positive.",(n,b)=>[`One pipe fills in ${n} hours and another drains in ${2*n} hours. Hours to fill from empty with both open?`,2*n,`Net flow = 2/${2*n} − 1/${2*n} tank per hour. Invert to get ${2*n}.`])
model(137,"Two inlets and an outlet","Choose a common capacity so all three hourly rates are integers. Subtract the outlet only once.",(n,b)=>[`Two inlets take ${3*n} and ${6*n} hours. An outlet drains in ${6*n} hours. All open, hours to fill?`,3*n,`The second inlet cancels the outlet. Only the first inlet contributes net flow.`])
model(138,"Staggered pipe operation","Track volume after each time interval. When a tap closes its earlier contribution remains.",(n,b)=>[`A fills 3 L/min for ${n} minutes. Then B alone fills 2 L/min until the ${7*n} L tank is full. Minutes B runs?`,2*n,`A adds ${3*n} L. Divide the remaining ${4*n} L by 2.`])
model(139,"Fixed distance","Distance stays constant, so speed and time vary inversely. Multiply old hours by old speed divided by new speed.",(n,b)=>[`A trip takes ${3*n} hours at 40 km/h. Hours at 60 km/h?`,2*n,`Distance = ${120*n} km. Divide by 60.`])
model(140,"Average speed","Use total distance divided by total travel time. For equal distances the shortcut is twice the product of speeds over their sum.",(n,b)=>[`A vehicle travels equal distances at ${3*n} and ${6*n} km/h. Average km/h?`,4*n,`Take each leg as ${6*n} km. Total ${12*n} km takes 2 + 1 hours, so average = ${4*n}.`])
model(141,"Delay from lower speed","Time saved equals distance times the difference in reciprocal speeds. Keep units consistent.",(n,b)=>[`For ${60*n} km, how many hours are saved by travelling at 60 instead of 30 km/h?`,n,`Time falls from ${2*n} to ${n} hours. Subtract.`])
model(142,"Train clears a platform","The rear must pass the far end. Add train and platform lengths, then divide by speed in metres per second.",(n,b)=>[`A train ${10*n} m long at 36 km/h crosses a 100 m platform. Seconds to clear it?`,n+10,`36 km/h = 10 m/s. Divide ${10*n+100} metres by 10.`])
model(143,"Two trains crossing","Add the lengths. Use the sum of speeds for opposite directions, or the difference for overtaking.",(n,b)=>[`Trains of lengths ${12*n} m and ${8*n} m approach at 12 and 8 m/s. Seconds from first contact to complete crossing?`,n,`Total length ${20*n} m. Closing speed 20 m/s. Divide.`])
model(144,"Passing a moving person","A person has negligible length. Work in the moving person’s frame and subtract speeds if going the same way.",(n,b)=>[`A ${15*n} m train at 18 m/s passes a runner at 3 m/s in the same direction. Seconds?`,n,`Relative speed = 18 − 3 = 15 m/s. Divide ${15*n} by 15.`])
model(145,"Time after meeting","For two travellers starting together at opposite ends, time before meeting is the geometric mean of the two remaining times. This follows by comparing distances at constant speed.",(n,b)=>[`After meeting, two riders take ${4*n} and ${9*n} minutes to reach opposite ends. They started simultaneously. Minutes before meeting?`,6*n,`Multiply ${4*n} by ${9*n}. Take √${36*n*n} = ${6*n}.`])
model(146,"Split a journey","Let one leg take x hours. The other takes total time minus x. Add the distances from both legs.",(n,b)=>[`A driver covers ${130*n} km in ${3*n} hours at 30 and 50 km/h. Hours at 30?`,n,`30x + 50(${3*n} − x) = ${130*n}. Therefore 20x = ${20*n}, giving x = ${n}.`])
model(147,"Stops per journey","Elapsed time includes stops. Subtract actual driving time from elapsed time, then convert hours to minutes.",(n,b)=>[`A bus travels ${60*n} km at 60 km/h while moving. Its average including stops is 48 km/h. Total stopped minutes?`,15*n,`Moving time is ${n} h. Total time is ${60*n}/48 h. Difference × 60 = ${15*n} min.`])
model(148,"Catch-up after late start","First calculate the lead at the later departure. Divide that lead by the faster traveller’s extra speed.",(n,b)=>[`A cyclist at 12 km/h starts ${n} minutes before another at 18 km/h from the same point. Minutes after the second starts to catch up?`,2*n,`The lead is 12 × ${n}/60 km. Divide by 6 km/h and convert back to minutes.`])
model(149,"Delayed opposite departures","Subtract the early traveller’s distance first. Once both move towards each other, add speeds.",(n,b)=>[`Towns are ${90*n} km apart. A at 30 km/h starts ${n} hours before B at 30 km/h from the opposite end. Hours after B starts until meeting?`,n,`Remaining gap = ${60*n} km. Divide by 60 km/h.`])
model(150,"Circular track","A faster runner catches a slower one after gaining one full lap. Use relative speed, not the faster runner’s speed alone.",(n,b)=>[`Runners at 7 and 5 m/s start together in the same direction on a ${20*n} m loop. Seconds to next meeting?`,10*n,`Gain required = ${20*n} m. Gain per second = 2 m.`])
model(151,"Race margins","Compare distances covered in the same time interval. At the winner’s finish, subtract the slower runner’s distance.",(n,b)=>[`A and B have speeds in ratio 5 to 4. In a ${50*n} m race, by how many metres does A win?`,10*n,`B runs 4/5 of ${50*n} = ${40*n} m while A finishes. Gap = ${10*n}.`])
model(152,"Travel time on a river","Downstream speed is boat plus current. Upstream speed is boat minus current. Compute each time separately.",(n,b)=>[`A boat travels ${12*n} km each way. Still-water speed 9 km/h and current 3 km/h. Total hours?`,3*n,`Downstream takes ${n} h at 12 km/h. Upstream takes ${2*n} h at 6 km/h.`])
model(153,"Recover boat speed","Adding the two directional speeds cancels the current. Half their difference gives the current instead.",(n,b)=>[`Downstream speed is ${n+b+2} km/h and upstream speed is ${n+2} km/h. Find twice the still-water speed.`,2*n+b+4,`Add ${n+b+2} and ${n+2}. The current cancels leaving twice the boat speed.`])
model(154,"Distance against the current","Subtract current from boat speed before multiplying by upstream time. A negative speed would mean upstream travel is impossible.",(n,b)=>[`A boat makes ${n+4} km/h in still water against a 4 km/h current for ${b} hours. Distance upstream in km?`,n*b,`Net speed is ${n} km/h. Multiply by ${b}.`])
model(155,"Classify integers","An even number is divisible by two. A composite positive integer has a factor besides one and itself. Two is the only even prime.",(n,b)=>[`How many even composite numbers are in 1 through ${2*n}?`,n-1,`There are ${n} even numbers. Remove 2, the only even prime.`])
model(156,"Divisibility tests","A number is divisible by 9 when its digit sum is divisible by 9. Equivalently add the gap to the next multiple.",(n,b)=>[`Smallest nonnegative integer to add to ${10*n+1} to make it divisible by 9?`,(9-(10*n+1)%9)%9,`Remainder is ${(10*n+1)%9}. The gap to a multiple of 9 is ${(9-(10*n+1)%9)%9}.`])
model(157,"Remainder after division","The dividend equals divisor × quotient plus remainder. Stop with a remainder from zero to one less than the divisor.",(n,b)=>[`Find the remainder when ${17*n+b} is divided by 17.`,b,`Subtract 17 × ${n} = ${17*n}. What remains is ${b}.`])
model(158,"Remainders of products and sums","Reduce each factor before multiplying. Reduce again after adding any extra term.",(n,b)=>[`Remainder of (${11*n+b} × 7 + 3) on division by 11?`,(7*b+3)%11,`First term reduces to ${b}. Now divide ${7*b+3} by 11 and keep the remainder.`])
model(159,"Last-digit cycles","The units digit of powers of 2 repeats every four exponents. A zero remainder corresponds to the fourth digit.",(n,b)=>[`Units digit of 2 raised to ${n}?`,[6,2,4,8][n%4],`Cycle is 2, 4, 8, 6. The exponent leaves ${n%4} on division by 4, giving ${[6,2,4,8][n%4]}.`])
model(160,"Arithmetic progression","From term 1 to term n there are n − 1 equal jumps. Multiply that count by the common difference.",(n,b)=>[`Find term number ${n} of 7, 11, 15, 19, …`,7+4*(n-1),`Start at 7. Add ${n-1} jumps of 4 to obtain ${7+4*(n-1)}.`])
model(161,"Prime remainder theorems","For prime p and a not divisible by p, Fermat gives a^(p−1) remainder 1. Wilson gives (p−1)! remainder p−1. Euler uses the count of coprime residues for a coprime base.",(n,b)=>[`Find the remainder of 3^${6*n+b} divided by 7.`,(3**(b%6))%7,`Since 3⁶ leaves 1, reduce the exponent to ${b%6}. The remaining power leaves ${(3**(b%6))%7}.`])
model(162,"Perfect squares and factors","A square has even prime exponents. Count its square divisors by counting the allowed even exponents, including zero. Cubes use multiples of three.",(n,b)=>[`How many positive square divisors does 2^${2*n} × 3⁴ have?`,3*(n+1),`There are ${n+1} even exponents for 2 and three for 3. Multiply.`])
model(163,"Factorial trailing zeros","Each terminal zero needs a factor 10. Factorials contain more twos than fives, so count multiples of 5, 25, 125 and higher powers.",(n,b)=>[`Trailing zeros of ${n} factorial?`,Math.floor(n/5)+Math.floor(n/25)+Math.floor(n/125),`Count ${Math.floor(n/5)} + ${Math.floor(n/25)} + ${Math.floor(n/125)} factors of five, including repeated contributions.`])
model(164,"Prime powers in a quotient","Divide powers of a common prime by subtracting exponents. Each independent prime contributes one more than its exponent to the divisor count.",(n,b)=>[`How many positive divisors does (2^${n+1} × 3²) ÷ 2 have?`,3*(n+1),`After division the exponents are ${n} and 2. Multiply ${n+1} by 3.`])
model(165,"HCF of fractions","Reduce each fraction first. HCF uses the numerator HCF divided by the denominator LCM. For the LCM use the reverse pairing.",(n,b)=>[`The HCF of 1/${2*n} and 1/${3*n} is 1/k. Find k.`,6*n,`The numerator HCF is one. The denominator LCM of ${2*n} and ${3*n} is ${6*n}.`])
model(166,"Product of two numbers","For two positive integers, HCF times LCM equals their product. Each prime’s smaller and larger exponents add to the original sum.",(n,b)=>[`HCF = ${n}, LCM = ${6*n}. One number is ${2*n}. Find the other.`,3*n,`Divide ${n} × ${6*n} by ${2*n}.`])
model(167,"Find a number with given remainders","When remainders are equal, subtract that common remainder first. Find a common multiple and put the remainder back.",(n,b)=>[`Smallest integer greater than 1 leaving remainder 1 on division by both ${2*n} and ${3*n}?`,6*n+1,`The LCM is ${6*n}. Add 1 for the required common remainder.`])
model(168,"Solve a linear equation","Undo additions and subtractions before dividing by the coefficient. Do the same operation to both sides.",(n,b)=>[`Solve ${b}x − 7 = ${b*n-7}.`,n,`Add 7 to get ${b}x = ${b*n}. Divide by ${b}.`])
model(169,"Combine like terms","Combine only terms with identical variables and exponents. A minus outside a bracket reverses every sign inside.",(n,b)=>[`Coefficient of x in (${n+5}x + 3) − (4x − 2)?`,n+1,`Expand the second bracket. Subtract 4 from ${n+5}. The constant 5 is separate.`])
model(170,"Polynomial remainder","Division by x − a leaves f(a). A zero remainder means x − a is a factor.",(n,b)=>[`Remainder of x² + ${n}x − 3 on division by x − 2?`,2*n+1,`Substitute 2. The result is 4 + ${2*n} − 3 = ${2*n+1}.`])
model(171,"Algebraic identities","Squaring a sum creates a cross term. Rearrange (a + b)² = a² + 2ab + b² to recover the sum of the squares.",(n,b)=>[`If x + y = ${n+1} and xy = ${n}, find x² + y².`,n*n+1,`Subtract ${2*n} from ${n+1}² to get ${n*n+1}.`])
model(250,"Mean, median and mode","Mean spreads the total evenly. Median is the middle ordered value and mode is the most frequent. For grouped means use class midpoints weighted by frequencies.",(n,b)=>[`Classes ${n}–${n+10} and ${n+10}–${n+20} have frequencies 2 and 3. Find the estimated mean.`,n+11,`Midpoints are ${n+5} and ${n+15}. Divide 2 × ${n+5} + 3 × ${n+15} by 5 to get ${n+11}.`])
model(251,"Standard deviation and variance","Population variance is the average squared gap from the mean. Take its square root for standard deviation. A sample estimate may instead divide by n − 1.",(n,b)=>[`Population variance of ${n} and ${3*n}?`,n*n,`Mean = ${2*n}. Each deviation has magnitude ${n}. Average the two equal squares.`])
model(252,"Coefficient of variation","Compare spread relative to the mean using 100 × standard deviation / mean. Avoid using a zero mean.",(n,b)=>[`Mean 200 and standard deviation ${2*n}. Coefficient of variation in percent?`,n,`100 × ${2*n} / 200 gives ${n}%.`])
model(253,"Range","The range compares the largest and smallest values only. Sort the data or identify the extremes before subtracting.",(n,b)=>[`Range of ${n+2}, 2, ${2*n+5}, ${n}?`,2*n+3,`Largest = ${2*n+5}. Subtract the smallest value 2.`])
model(254,"Mean absolute deviation","Find the centre first. Use absolute distances so positive and negative gaps cannot cancel.",(n,b)=>[`Find the mean absolute deviation about the mean for 0, ${3*n}, ${6*n}.`,2*n,`Mean = ${3*n}. Absolute gaps are ${3*n}, 0 and ${3*n}. Divide their sum by 3.`])
model(255,"Reading an ogive","A less-than ogive shows cumulative counts below successive upper boundaries. Subtract two heights for the frequency in the interval.",(n,b)=>[`An ogive shows ${2*n} observations below 20 and ${5*n} below 30. How many are at least 20 but below 30?`,3*n,`Subtract the cumulative count at 20 from the count at 30.`])
model(256,"Karl Pearson’s skewness","Pearson’s first coefficient is (mean − mode) / standard deviation. A positive result places the mean above the mode.",(n,b)=>[`Mean ${n+b}, mode ${n}, standard deviation 10. Find 10 times Pearson’s first coefficient of skewness.`,b,`Mean minus mode is ${b}. Divide by 10 for the coefficient. Multiplying by ten gives ${b}.`])
model(257,"Quartiles and spread","The middle half of the data runs from Q1 to Q3. The interquartile range is Q3 − Q1. Quartile deviation is half that.",(n,b)=>[`Q1 = ${n}, Q3 = ${5*n}. Find quartile deviation.`,2*n,`Half of ${5*n} − ${n} is ${2*n}.`])
model(258,"Complement rule","An event and its complement exhaust all outcomes. Their probabilities add to one. For percentages subtract from 100.",(n,b)=>[`Of ${100*n} equally likely tickets, ${n*b} win. What percent do not win?`,100-b,`Win rate is ${b}%. Subtract from 100%.`])
model(259,"Fair coin outcomes","For k independent fair tosses there are 2^k equally likely ordered strings. Exactly one head can occupy any of the k positions.",(n,b)=>[`For ${n} fair tosses the chance of exactly one head is k/2^${n}. Find k before cancellation.`,n,`Choose the head position in ${n} ways. Every other toss must be a tail.`])
model(260,"Dice and expected count","List the six equally likely faces and count favourable ones. Expected count equals trials times probability, not a guarantee.",(n,b)=>[`A fair die is rolled ${6*n} times. Expected number of results greater than 4?`,2*n,`Faces 5 and 6 qualify. Multiply ${6*n} by 2/6.`])
model(261,"Drawing playing cards","A standard deck has 52 cards, four suits, 13 per suit and 12 face cards. Replacement restores the original probabilities.",(n,b)=>[`A card is drawn and replaced ${52*n} times from a well-shuffled deck. Expected face-card draws?`,12*n,`Jacks, queens and kings total 12 cards. Multiply ${52*n} by 12/52.`])
model(262,"Permutation or combination","Order matters for different posts. A two-person committee has no internal order, so divide the ordered count by 2.",(n,b)=>[`How many unordered pairs can be chosen from ${n} people?`,n*(n-1)/2,`There are ${n} choices followed by ${n-1}. Halve the product to remove duplicate orders.`])
model(263,"Draws without replacement","After one ball is removed, the total drops by one. With replacement the starting fraction stays unchanged.",(n,b)=>[`A bag has ${n} red and ${n} blue balls. One red was removed. Probability next is red is k/${2*n-1}. Find k without reducing.`,n-1,`Red balls fall to ${n-1} and total balls to ${2*n-1}.`])
model(264,"Independent selection events","For at least one success, subtract the probability that both fail from one. Multiply failure chances only for independent events.",(n,b)=>[`A has ${b*5}% chance and B 60% chance of selection independently. In ${100*n} such pairs, expected pairs with at least one selected?`,n*(60+2*b),`Both fail with probability ${40-2*b}%. Subtract from 100%, then multiply by ${100*n}/100.`])
model(265,"Bayes by counts","Restrict attention to the observed group. The posterior share for a source is its contribution to that group divided by the group total.",(n,b)=>[`Line A contributes ${n*b} faulty parts and B contributes ${n*(10-b)}. Among faulty parts what percentage came from A?`,10*b,`Of ${10*n} faulty items, ${n*b} come from A. Multiply that fraction by 100.`])
model(266,"Monty Hall switching","Under the standard rules the informed host always opens an unchosen losing door and offers a switch. Switching wins whenever the initial choice was wrong.",(n,b)=>[`In ${3*n} standard three-door Monty Hall games with random initial choices, expected wins by always switching?`,2*n,`The initial pick loses with probability 2/3. Switch wins = ${3*n} × 2/3.`])
model(267,"Surds and indices","Extract complete square factors first. Only like radicals combine. When multiplying powers of one base, add their exponents.",(n,b)=>[`If √${2*n*n} + √8 = k√2, find k.`,n+2,`Extract ${n}√2 and 2√2. Add coefficients to get ${n+2}.`])
model(268,"Simplification","Start with brackets and powers. Multiplication and division share precedence and are read from left to right, then addition and subtraction.",(n,b)=>[`Evaluate (${n*4+8} − 8) ÷ 4 + ${b} × 3.`,n+3*b,`The bracket gives ${n*4}. Divide by four to get ${n}. Add ${b*3}.`])
model(269,"Age problems","A fixed age difference never changes. Convert each age to the same year before comparing ratios.",(n,b)=>[`A parent is ${20+Math.floor(n/9)} years older than a child. Their combined age is ${20+Math.floor(n/9)+2*(b+3)}. How old is the child?`,b+3,`Subtract the age gap ${20+Math.floor(n/9)} from the sum, leaving twice the child’s age. Divide by two.`])
model(270,"Read a data table","Check the column headings and units. To compare totals, sum the requested entries first. For a percentage change divide the difference by the original total.",(n,b)=>[`Sales table (units) — East: Mon ${n}, Tue ${2*n}. West: Mon ${n+b}, Tue ${n}. Total Tuesday sales?`,3*n,`Read only Tuesday. East ${2*n} plus West ${n} gives ${3*n}.`])

const planPriority="011111111111222222222111111222333333111223311122222222222222223333111222222222222222233333333331122333111222223111222233333111222223333112311111222233331231111223331112112211122331112221111111111111111222222233333333113331111111122233111111122222223311111333111112233"

// Public YouTube metadata checked 26 Dec 2026. Subject language inferred from listing. No videos copied.
const planVideos = [
[1,1,"Simplifying Ratios Explained | How to Simplify a Ratio | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=SJyNCvU6EUA"],
[2,2,"Fractions & Proportions : How to Cross Multiply Proportions","ehow","English","https://www.youtube.com/watch?v=Uv_hPQfJE4g"],
[3,3,"Equivalent Fractions | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=dBZ2QGZBH6M"],
[6,6,"Combining Ratios & Three Part Ratios (Part 2) | Grade 5+ Series | GCSE Maths Tutor","The GCSE Maths Tutor","English","https://www.youtube.com/watch?v=7-vNSuzBcp8"],
[8,8,"What is Geometric mean? | Sequence and Series | Grade 11 | Math | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=AepkiRvIA54"],
[17,17,"Changing Ratios | Mr Mathematics","Jonathan Robinson","English","https://www.youtube.com/watch?v=vLsu1XUb7ME"],
[21,21,"How to Find the Average | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=dPmQS4eSsBw"],
[25,25,"How to Calculate the Combined Average _ Middle School and High School Mathematics","I-Math Tutorial","English","https://www.youtube.com/watch?v=mFrJ6fPxpjI"],
[37,37,"Math Calculations & Conversions : How to Calculate Weighted Average","ehow","English","https://www.youtube.com/watch?v=Iu0iS8igtAk"],
[38,38,"Mixture Word Problem: Mixing 10% and 35% Salt Solutions | Algebra","MathTV","English","https://www.youtube.com/watch?v=cxxdTshrM3k"],
[43,43,"Math Basics : How to Find the Percent of a Number","eHowEducation","English","https://www.youtube.com/watch?v=pOrQ2hEoRPA"],
[45,45,"Increase/Decrease by a Percentage - GCSE Maths","1st Class Maths","English","https://www.youtube.com/watch?v=UULJ9_7peZU"],
[47,47,"Percent Problem - Use a Percent to Find the Whole","Math with Ms. M","English","https://www.youtube.com/watch?v=voDhj3Z9YyA"],
[49,49,"Ratio to Percentage | Comparing Quantities | NCERT Math Class 7 | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=HSh2Oyp_dzc"],
[51,51,"How to Calculate Percentage Error","Maths at Home","English","https://www.youtube.com/watch?v=F-r74eCYouw"],
[55,55,"Algebra - Exponential Growth and Decay Word Problems (3 of 7) Population Growth","Michel van Biezen","English","https://www.youtube.com/watch?v=li83cMkbe48"],
[67,67,"Find Sale Price when Profit Percentage and Cost Price is given","MathsSmart","English","https://www.youtube.com/watch?v=S_cIRSM5bQE"],
[81,81,"Find Profit or Loss Percentage when two articles are sold at same Sale Price","MathsSmart","English","https://www.youtube.com/watch?v=NThMiISU_ww"],
[89,89,"Profit and Loss | Basic Model 8 - Marked Price and Discount | Quantitative Aptitude | TalentSprint","TalentSprint Aptitude Prep","English","https://www.youtube.com/watch?v=So02BxHOHgM"],
[102,102,"How to calculate Simple Interest","MooMooMath and Science","English","https://www.youtube.com/watch?v=iYbsY-sQXXA"],
[112,112,"MATHS | Ep.3 Compound Interest | Finding Matured Value compounded monthly, quarterly, half yearly","Learning With Shirley","English","https://www.youtube.com/watch?v=bSkXN_cTytg"],
[116,116,"Interest compounded Half yearly | Comparing Quantities using Proportion | TG 8 | Math | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=CjJLhTR2iv8"],
[123,123,"Worker Maths Problem On Inverse Proportion (Builder, Painter Problem).","Maths Mark","English","https://www.youtube.com/watch?v=CxUERUSzyPA"],
[140,140,"Average Speed isn't what you think | How to find average speed (Step by Step)","Practicle Math - Singapore Primary School Math","English","https://www.youtube.com/watch?v=DHrUCSWaj7s"],
[30,30,"Problems Based on  Replacement - Average | Quantitative Aptitude | SSC/RRB/Bank/Insurance Exam","Magnet Brains Competition","Hindi","https://www.youtube.com/watch?v=U8IQ7Ko8Hek"],
[52,52,"Successive Concept in Maths | Successive Maths Concepts & Tricks for CGL, CHSL & CPO Exams 2026","Adda247 SSC Exams","Hindi","https://www.youtube.com/watch?v=VkXuolBV_iY"],
[62,62,"Percentage | Commission Based Question | Maths By Rakesh Sir #maths #ssc","Rakesh Yadav","Hindi","https://www.youtube.com/watch?v=I4dHxq0WEmY"],
[12,12,"Ratio & Proportion | Coin Related Questions | All Concept in One Video | By Aakash Sir","Rojgar with Ankit","Hindi","https://www.youtube.com/watch?v=pr7RU48pUvM"],
[14,14,"RATIO INCOME EXPENDITURE SAVING","AzuCATion : CAT Prep By Amiya Sir","Hindi","https://www.youtube.com/watch?v=yiFQ_bAoTIQ"],
[28,28,"Average Cricket Question | Average Problems Tricks and shortcuts | Aptitude Test Preparation | Math","AK Education and Motivation By Adnan Khan","Hindi","https://www.youtube.com/watch?v=kdtUDFXr6Kc"],
[33,33,"Averages हिंदी में | Model 5 - Discrepancy in Averages Due to a Wrong Entry | Quantitative Aptitude","TalentSprint Aptitude Prep","Hindi","https://www.youtube.com/watch?v=zEmHq8r0dkM"],
[40,40,"MULTIPLE TIMES REMOVAL & REPLACEMENT | SOLVE WITHOUT FORMULA | MIXTURE & ALLIGATION |  Sumit Sir","Maths by Sumit Verma","Hindi","https://www.youtube.com/watch?v=M_HqN3Bp-Co"],
[57,57,"Percentage (Income Expense & Saving) | Full Concept + Tricks | Daily Dose Maths by Shivam Sir","ScaleUp Selections","Hindi","https://www.youtube.com/watch?v=qMfz_9cgVJk"],
[63,63,"Percentage (प्रतिशत) : Venn Diagram Based Questions 📝 by Aditya Ranjan Sir Maths | Short Tricks","Maths WIZARD Aditya Ranjan","Hindi","https://www.youtube.com/watch?v=AHNG80ZM1DU"],
[92,92,"Effective Discount Tricks 🔥 | Buy X Get Y Free Questions | Fast Maths Trick for SSC | Shivam Sir","ScaleUp Selections","Hindi","https://www.youtube.com/watch?v=PTocXqwJrpI"],
[93,93,"Dishonest Shopkeeper (बईमान दुकानदार) by Aditya Ranjan Sir Maths | Concepts + Tricks","Maths WIZARD Aditya Ranjan","Hindi","https://www.youtube.com/watch?v=UEnc1268vkU"],
[120,120,"🔥 Installment Concept & Trick in Simple & Compound Interest | Maths By Sumit Sir","Maths by Sumit Verma","Hindi","https://www.youtube.com/watch?v=o1ZMeSKOuME"],
[130,130,"TIME & WORK TRICKS | ALTERNATE DAYS | All Exams Maths","Adda247 Banking Exams","Hindi","https://www.youtube.com/watch?v=Pff0E1rt1Uo"],
[133,133,"Time and Work & Wages for UPSC CSAT | Basic to Advanced Concepts & Questions","Sleepy Classes IAS","Hindi","https://www.youtube.com/watch?v=OPSHMoSsc4M"],
[142,142,"Complete Train Maths in One Class | Platform, Bridge, Pole Questions | Basic to Advance by Rahul Sir","RWA SSC EXAMS","Hindi","https://www.youtube.com/watch?v=INC-C0MH_VE"],
[155,155,"Basic Math - Types of numbers","MySecretMathTutor","English","https://www.youtube.com/watch?v=7irMXsdO5Sk"],
[160,160,"Worked example: arithmetic series (sum expression) | High School Math | Khan Academy","Khan Academy","English","https://www.youtube.com/watch?v=0-wa7voc0uM"],
[162,162,"Perfect Squares & Perfect Cubes","GajdosMath","English","https://www.youtube.com/watch?v=055jIJ9QLRY"],
[163,163,"065 - Trailing Zeros in a Factorial","Greg Mat","English","https://www.youtube.com/watch?v=V8xKB0eQNfQ"],
[164,164,"Prime Factorization | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=XBnUWjo3TgM"],
[166,166,"Relation Between HCF and LCM | Class 10 Math | Chapter 1 Real Numbers | IIT JEE + CBSE","AhaGuru Foundation for IIT JEE-CBSE-NEET","English","https://www.youtube.com/watch?v=8dAsg9W8YeQ"],
[168,168,"The Maths Prof: Solving Linear Equations (part 1)","The Maths Prof","English","https://www.youtube.com/watch?v=7GShZYevLGU"],
[169,169,"An Intro to Combining Like Terms | Simplifying Expressions by Combining Like Terms | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=eNv4fHb7OvU"],
[170,170,"Polynomial remainder theorem | Polynomial and rational functions | Algebra II | Khan Academy","Khan Academy","English","https://www.youtube.com/watch?v=MwG6QD352yc"],
[172,172,"Let’s Learn Basic Trigonometry (anyone can learn this)","TabletClass Math","English","https://www.youtube.com/watch?v=eqde2Ez276k"],
[173,173,"Trigonometric Ratios","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=9-eHMMpQC2k"],
[174,174,"Let’s Find the ANGLE – Basic Trig Functions (sin, cos, tan)","TabletClass Math","English","https://www.youtube.com/watch?v=5G77hjmASrE"],
[176,176,"5.4 Solving Quadratic Trig Equations (full lesson) | MHF4U","JensenMath","English","https://www.youtube.com/watch?v=NqxLu7E00uE"],
[177,177,"Math tutorial for simplifying trigonometric expressions","Brian McLogan","English","https://www.youtube.com/watch?v=btr228q7MCA"],
[179,179,"Angle of Elevation and Angle of Depression What They Are and Exam Question | IB Mathematicss","Radford Mathematics","English","https://www.youtube.com/watch?v=05uKP8CKTsI"],
[186,186,"Triangle inequality theorem | Perimeter, area, and volume | Geometry | Khan Academy","Khan Academy","English","https://www.youtube.com/watch?v=KlKYvbigBqs"],
[187,187,"What is an Equilateral Triangle? | Types of Triangles | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=SLqN2gwY5yc"],
[188,188,"What is an Isosceles Triangle? | Types of Triangles | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=7x8tElEJ1pk"],
[189,189,"Incenter, Circumcenter, Centroid, Orthocenter (Properties & Diagrams)","Mario's Math Tutoring","English","https://www.youtube.com/watch?v=p52H7YcoDO8"],
[190,190,"The Maths Prof: Pythagoras","The Maths Prof","English","https://www.youtube.com/watch?v=Hm7Qjw8BGN0"],
[192,192,"Similar Triangles","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=YiFwvAFk-xs"],
[195,195,"Properties of a Parallelogram","MatholiaChannel","English","https://www.youtube.com/watch?v=wK1cBxPXTCY"],
[196,196,"14 Properties of a Rhombus","MooMooMath and Science","English","https://www.youtube.com/watch?v=rzfIxKAMWUo"],
[198,198,"Properties of a rectangle","MooMooMath and Science","English","https://www.youtube.com/watch?v=MzYcUogRC5E"],
[200,200,"How to Find Area and Circumference of a Circle","Mashup Math","English","https://www.youtube.com/watch?v=4z0Fb_sm9kc"],
[201,201,"Midpoint theorem | Quadrilaterals | NCERT Grade 9 | MATH | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=gutMr88XPcE"],
[203,203,"Angle Bisector Theorem","Mario's Math Tutoring","English","https://www.youtube.com/watch?v=05ol2vinGkI"],
[204,204,"Angles in Polygons - GCSE Maths","1st Class Maths","English","https://www.youtube.com/watch?v=FZw0XTHA2Eo"],
[206,206,"Sectors - GCSE Maths","1st Class Maths","English","https://www.youtube.com/watch?v=Pyegtuzo5OU"],
[210,210,"Proof: Radius is Perpendicular to a Chord it Bisects","Wrath of Math","English","https://www.youtube.com/watch?v=gs7JL2ecLfc"],
[212,212,"Inscribed angle theorem proof | High School Geometry | High School Math | Khan Academy","Khan Academy","English","https://www.youtube.com/watch?v=MyzGVbCHh5M"],
[213,213,"Intersecting Chords Theorem PROOF | (AP)(PD)=(BP)(PC) | Step-by-Step Tutorial","PreMath","English","https://www.youtube.com/watch?v=lw70CyiEpmM"],
[216,216,"Finding the equation of a line given a point and a slope","Brian McLogan","English","https://www.youtube.com/watch?v=vSXHkE6UXlA"],
[217,217,"Algebra 1 - The Distance Formula and Midpoint Formula","iteachalgebra","English","https://www.youtube.com/watch?v=e7d0wbDCwjk"],
[218,218,"W2_L15: Area of a triangle - formula derivation using coordinates","IIT Madras - B.S. Degree Programme","English","https://www.youtube.com/watch?v=x62fodF7ezk"],
[219,219,"Find the Radius, Center, and Equation of a Circle -- Part 1","Math with Mister A","English","https://www.youtube.com/watch?v=rmy5hZJCcl0"],
[220,220,"Coordinates of the centroid | Coordinate Geometry | TG Grade 10 | Math | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=mRJEpieqrU4"],
[221,221,"Area and Perimeter of a Right Triangle | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=Dw_jDAadrWU"],
[222,222,"Area of an Equilateral Triangle","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=vIlWlauZV7E"],
[223,223,"Heron’s formula: What is the hidden meaning of 1 + 2 + 3 = 1 x 2 x 3 ?","Mathologer","English","https://www.youtube.com/watch?v=IguNXoCjBEk"],
[228,228,"Area of a Trapezoid (Trapezium) | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=-_SIZw5H4dA"],
[231,231,"Area of a Segment of a Circle","MooMooMath and Science","English","https://www.youtube.com/watch?v=rVawFjUyhDg"],
[232,232,"Compound Area - Area of an Annulus","Mr. Kruger's Mathematics","English","https://www.youtube.com/watch?v=RbI6DUOwj-g"],
[233,233,"Area of Rectangular Paths | Area and Perimeter | TG Grade 7 | Math | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=7iA7agY_1C0"],
[237,237,"Volume of a Cone | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=KhObCvV73go"],
[238,238,"Calculate the Height of a Cone Given Its Volume and Radius","Mike Buboltz","English","https://www.youtube.com/watch?v=FOmvhmVVitc"],
[239,239,"Surface area of a hemisphere | Surface Areas and Volumes | TG Grade 9 | Math | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=Uwnuy5HwYZs"],
[240,240,"Volume of a Sphere","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=eAwc8rwMRnI"],
[243,243,"Volume and Surface Area of Cylinders - GCSE Maths","1st Class Maths","English","https://www.youtube.com/watch?v=WJ9EIMcfOhM"],
[244,244,"How to Find the Volume of a Frustum","Cognito","English","https://www.youtube.com/watch?v=j06P-oKn094"],
[245,245,"Volume of a Prism - Corbettmaths","corbettmaths","English","https://www.youtube.com/watch?v=rGc00WJaqV0"],
[246,246,"Volume of a Pyramid | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=JQD__LQTrYA"],
[250,250,"Math Antics - Mean, Median and Mode","mathantics","English","https://www.youtube.com/watch?v=B1HEzNTGeZ4"],
[251,251,"How to calculate Standard Deviation and Variance","statisticsfun","English","https://www.youtube.com/watch?v=qqOyy_NjflU"],
[253,253,"Statistics - Find the range","MySecretMathTutor","English","https://www.youtube.com/watch?v=estOLtAfUQ8"],
[254,254,"Mean Absolute Deviation (MAD) | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=AQsmbvsictA"],
[255,255,"Ogive | Statistics | Maths | Class 9 | CBSE | NCERT | ICSE","DeltaStep","English","https://www.youtube.com/watch?v=sBK_oE8KDx8"],
[257,257,"Quartiles | Lower Quartile, Median, and Upper Quartile | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=oPw2OpIZ4DY"],
[258,258,"Complementary events | Probability | Grade 11 | Math | Khan Academy","Khan Academy India - English","English","https://www.youtube.com/watch?v=vQQhebBIJmM"],
[259,259,"Coin flipping probability | Probability and Statistics | Khan Academy","Khan Academy","English","https://www.youtube.com/watch?v=mkyZ45KQYi4"],
[260,260,"Probability | Rolling a Die | Basic Probability | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=7PexM-QD3Mc"],
[261,261,"Probability Examples with Cards","Mario's Math Tutoring","English","https://www.youtube.com/watch?v=CAtUFfkbKjY"],
[262,262,"Permutations and Combinations Explained | Step-by-Step Math Tutorial","TabletClass Math","English","https://www.youtube.com/watch?v=_LTVRDqUKA4"],
[263,263,"How to Calculate Probability With and Without Replacement V2","statisticsfun","English","https://www.youtube.com/watch?v=uKTjh-6PFjo"],
[265,265,"Bayes theorem, the geometry of changing beliefs","3Blue1Brown","English","https://www.youtube.com/watch?v=HZGCoVF3YvM"],
[266,266,"Monty Hall Problem - Numberphile","Numberphile","English","https://www.youtube.com/watch?v=4Lb-6rxZxx0"],
[268,268,"Order of Operations: A Step-By-Step Guide | PEMDAS | Math with Mr. J","Math with Mr. J","English","https://www.youtube.com/watch?v=x41BCrYh8Kc"],
[147,147,"🔥 Time Speed Distance | Stoppage वाले सवालों को करने का ज़बरदस्त तरीक़ा | Maths By Sumit Sir","Maths by Sumit Verma","Hindi","https://www.youtube.com/watch?v=uCb-tzsZMYY"],
[156,156,"Divisibility Rules:- Number System By Pawan Rao Sir | SSC CGL, CHSL, CPO Maths Classes","Maths with Pawan Rao","Hindi","https://www.youtube.com/watch?v=ZxanQKfFLBY"],
[181,181,"Two observers are stationed due north of a tower (of height x metre) at a distance y metre from ...","Doubtnut","Hindi","https://www.youtube.com/watch?v=oQG4PZbyO58"],
[185,185,"LINES & ANGLES in 1 Shot: FULL CHAPTER | Class 9th Math","PW Class 9 - NEEV","Hindi","https://www.youtube.com/watch?v=_2A9vbVsfCc"],
[61,61,"Election questions using percentages","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=5272m3BKNUo"],
[159,159,"Unit digit tricks","Win With Us Maths Tricks and Logic","Telugu","https://www.youtube.com/watch?v=LH17Mv2NN0o"],
[230,230,"Circle formulae and shortcuts","Anil Nair Classes","Telugu","https://www.youtube.com/watch?v=uHMPFc-0a40"],
[80,81,"Equal cost prices or equal selling prices","Bhutesh Sir","Hindi","https://www.youtube.com/watch?v=PTA7SisAEQY"],
[1,20,"Ratio and proportion (Part-1) for SSC CGL, Bank PO,  RRB NTPC, Group D, CHSL, CPO Tier 1 and tier 2","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=VX_7DGezc0s"],
[21,35,"Average || LIVE SESSION || for SSC CGL, Bank po and all competitive exams","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=O4rkXanBNp8"],
[36,42,"Complete Mixture and Alligation topic for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=eB6r-HrPeb0"],
[43,65,"Complete Percentage for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=7MgG2vrt758"],
[66,94,"🔴Profit & Loss | Class 25 | Daftar Series for for SSC CGL 2026 | By Aditya Ranjan Sir🔥","Vidyagram","Hindi","https://www.youtube.com/watch?v=J2SXyKBqEOk"],
[95,101,"COMPLETE PARTNERSHIP IN A SINGLE VIDEO || BEST APPROACH BY ADITYA RANJAN SIR. (CGL 2019-190/200)","SelectionWay","Hindi","https://www.youtube.com/watch?v=TA6Gilb2Fw0"],
[102,110,"Complete Simple Interest topic for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=MglHly8UDdc"],
[111,122,"Complete Compound Interest topic for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=JZIH9WMouCs"],
[123,134,"Time and Work for SSC CGL, CHSL, IBPS, RRB, NTPC, CDS Best questions with concept Short tricks","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=J6ifOCHwEj8"],
[135,138,"Pipe And Cistern SSC CGL 2024 | Best Approach to Solve Pipe & Cistern Questions | SSC CGL Maths 2024","Abhinay Maths","Hindi","https://www.youtube.com/watch?v=HghZ2EDoBCM"],
[139,151,"Complete Time and Distance for SSC CGL, CHSL, MTS || Problems on trains, boats and streams, races","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=Bix2TtufCF4"],
[152,154,"Complete Boats and streams questions for SSC CGL, CHSL, MTS || Quick Revision Batch, Time & Distance","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=LHoEXcHi31Y"],
[155,164,"Number system || LIVE SESSION | Part-1|| for SSC CGL, RRB NTPC, Group D, Bank PO","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=YrQe3_YbCqg"],
[165,167,"HCF and LCM - Part 1 || HCF LCM for SSC CGL, CHSL, CPO, BANK PO and state exams (Hindi and English)","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=XmTK-baxOKg"],
[168,171,"Complete Algebra for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=vQJXGFOyX9A"],
[172,178,"Complete Trigonometry for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=sucJgFbXIf4"],
[179,184,"🔴COMPLETE HEIGHT & DISTANCE ONE SHOT VIDEO | SSC CGL MAINS Maths | Concept + Practice🔥|Aditya sir","Vidyagram","Hindi","https://www.youtube.com/watch?v=5FoGSG-HMe8"],
[185,215,"Complete Geometry for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=2qXvCCqA9QA"],
[216,220,"Complete Co-ordinate geometry topic for SSC CGL, CHSL, CPO, MTS || Quick Revision Batch 🛑","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=xlTS9YlfNm0"],
[221,233,"Mensuration 2D |Area and perimeter| (Part 1) for SSC CGL Tier 1 and tier 2 and  Bank PO","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=WCLg1y29NwE"],
[234,249,"Mensuration 3D (क्षेत्रमिति) | All concepts and Formulas for SSC CGL, CHSL, CPO, MTS Aspirants","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=niG7WOooHcc"],
[250,257,"COMPLETE  STATISTICS  / सांख्यिकी | 3 घंटे में खत्म 🔥 By Aditya Ranjan Sir","Vidyagram","Hindi","https://www.youtube.com/watch?v=fz-Ldy6PaFc"],
[258,266,"Complete Probability for SSC CGL, CHSL, MTS, CPO, Railway exams","Bhutesh Sir Maths","Hindi","https://www.youtube.com/watch?v=t3N6qRNlyTU"],
[267,267,"Surds and Indices (Part 2) For SSC CGL Tier 1 and Tier 2 and BANK PO","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=TsehkbZNbxs"],
[268,268,"Simplification for SSC CGL Tier 1 and Tier 2 and all competitive exams","Bhutesh Sir · e1 coaching","Hindi","https://www.youtube.com/watch?v=-AmxoCo9egk"],
[269,269,"Ratio and ages are very dangerous questions in SSC || BEST APPROACH BY ADITYA RANJAN SIR. (CGL 20...","SelectionWay SSC (RANKERS GURUKUL)","Hindi","https://www.youtube.com/watch?v=0u_JDnbS70Y"],
[270,270,"Complete Data Interpretation : DI का डर खत्म! Basic to High 🔥 by Aditya Ranjan Sir Maths","Maths WIZARD Aditya Ranjan","Hindi","https://www.youtube.com/watch?v=zaW8vHmMEao"],
[1,20,"Ratio and Proportion Word Problems - Math","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=JOZSFwuyqok"],
[21,35,"C2: P1 Average | Quantitative Aptitude Classes For Competitive Exam | In English Language | Ranjan","The Mann Maker","English","https://www.youtube.com/watch?v=h_yTVruNONM"],
[36,42,"Introduction to Mixture and Alligation | Quantitative Aptitude | Banking SSC RRB PSC | In English","Bank - Exampov","English","https://www.youtube.com/watch?v=vuct_GFb5zY"],
[43,65,"Percentages Made Easy!","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=WYWPuG-8U5Q"],
[66,94,"Maths - Profit and Loss - English","Bodhaguru","English","https://www.youtube.com/watch?v=_GeABnIiCqs"],
[95,101,"PARTNERSHIP | SSC CGL MATHS | TRICKS IN ENGLISH | BY MOHIT GOYAL SIR","Inspector Mohit Goyal Maths","English","https://www.youtube.com/watch?v=QcLUjO442RE"],
[102,110,"Simple Interest Formula","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=NCYNXkbTTUo"],
[111,122,"Compound Interest","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=Hn0eLcOSQGw"],
[123,134,"Time and Work Problems - Shortcuts and Tricks","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=zUE59CNlFsI"],
[135,138,"pipes and cisterns problems tricks | Part-01| Pratik Shrivastava","Education 4u","English","https://www.youtube.com/watch?v=aaQ4chqXQoY"],
[139,151,"Complete Time, Speed and Distance | समय चाल और दूरी | RS Agarwal in English | Digital Tyari","Digital Tyari","English","https://www.youtube.com/watch?v=CKiT4AXffno"],
[152,154,"Trains, Boats and Streams | Concepts & Questions | Quant for Bank Exams in English Medium","Bank Exams English Medium Oliveboard","English","https://www.youtube.com/watch?v=50WSWn3yw4I"],
[155,164,"Quantitative Aptitude in English | Number System | Class 1 | Classification of Numbers | SSC CGL","KHASIM MATHS","English","https://www.youtube.com/watch?v=xvaDVY40DLw"],
[165,167,"How To Find The LCM and HCF Quickly!","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=fjdeo6anRY4"],
[168,171,"Algebra For Beginners - Basic Introduction","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=MHeirBPOI6w"],
[172,178,"Trigonometry For Beginners!","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=PUB0TaZ7bhA"],
[179,184,"Find the Height of a Tower | Height and Distance by Jogi And You in English","Jogi And You","English","https://www.youtube.com/watch?v=CvKKy2FC0Fw"],
[185,215,"Geometry Introduction - Basic Overview - Review For SAT, ACT, EOC, Midterm Final Exam","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=KtZai86htng"],
[216,220,"Coordinate Geometry, Basic Introduction, Practice Problems","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=PXnAKcBipKM"],
[221,233,"2D Shapes","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=o_NfbGXX3Ks"],
[234,249,"3D Shapes - Basic Introduction","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=wWL03U_BgvU"],
[250,257,"Introduction to Statistics","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=XZo4xyJXCak"],
[258,266,"Probability Explained!","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=UORztmWGY6Q"],
[267,267,"Multiplying and Simplifying Composite Radicals with Different Indices","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=g2BiyNYpTOQ"],
[268,268,"Pre-Algebra - Basic Introduction!","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=vhm8ri0XNBM"],
[269,269,"Age Word Problems In Algebra - Past, Present, Future","The Organic Chemistry Tutor","English","https://www.youtube.com/watch?v=7x7Hl9ztYbk"],
[270,270,"Data Interpretation Tabular, Bar, Line, Pie | Line Graph Based DI | Quant for Bank Exams in English","Bank Exams English Medium Oliveboard","English","https://www.youtube.com/watch?v=fcsgd5pObW0"],
[1,20,"Ratio and Proportion Part 1 | Ratio Basics, Parts Method & A:B:C Shortcut | Aptitude in Telugu","SKY Academy Telugu","Telugu","https://www.youtube.com/watch?v=X3sk21rM6rg"],
[21,35,"Average In Telugu |Average for SSC CHSL CGL MTS In Telugu|All Average Concept & Tricks for SSC Exams","SSB Study Point","Telugu","https://www.youtube.com/watch?v=zR6-Ty0q8gU"],
[36,42,"Mixture and Alligation in Telugu || Aptitude","RR BANKING ADDA","Telugu","https://www.youtube.com/watch?v=agm0fdZhzpg"],
[43,65,"Complete Percentage in One Video | Concept + Tricks | Basic to Advanced Percentage in Telugu","Adda247 Telugu : Bank, SSC & Railway","Telugu","https://www.youtube.com/watch?v=X9wW9hxHYzc"],
[66,94,"ఈ వక్క Video తో Profit and Loss పూర్తిగా నేర్చుకోండి (4.5hrs) | Useful for all competitive exams |","SSC Telugu - Telugu Exams Prep","Telugu","https://www.youtube.com/watch?v=M-73Nl3265Q"],
[95,101,"Partnership- Concept, Shortcuts & Tricks in Telugu | Maths by Sudheer Sir","SREEDHAR'S CCE","Telugu","https://www.youtube.com/watch?v=2XsNtpiQlZ0"],
[102,110,"Simple Interest In Telugu | Part 1|For All Govt Exams|SI షార్ట్‌కట్స్ – Exams లో Time Save 🚀","Jayanth Tutorials","Telugu","https://www.youtube.com/watch?v=8Q2sBIy8_6Y"],
[111,122,"Simple Interest and Compound Interest In Telugu | Arithmetic Classes In Telugu | Tricks In Telugu","Adda247 Telugu","Telugu","https://www.youtube.com/watch?v=ZMbW_XpPST0"],
[123,134,"Aptitude Test Preparation in Telugu - Time and Work Problems","Learn2Score Telugu","Telugu","https://www.youtube.com/watch?v=QZK4LXkP_Jo"],
[135,138,"Pipes And Cisterns Problems In Telugu Part 1 || Aptitude In Telugu","RR BANKING ADDA","Telugu","https://www.youtube.com/watch?v=T_AD1UuO9Yw"],
[139,151,"Aptitude Test Preparation in Telugu - Time and Distance Problems","Learn2Score Telugu","Telugu","https://www.youtube.com/watch?v=VAPHbnzkpLk"],
[152,154,"BOATS AND STREAMS ONE SHOT | TIME AND DISTANCE | FULL TOPIC IN ONE HOUR | తెలుగు లో","ADARI INSTITUTE","Telugu","https://www.youtube.com/watch?v=Sev296Nlve8"],
[155,164,"Number System Basics in Telugu by manavidya","manavidya","Telugu","https://www.youtube.com/watch?v=Felx-k4UD6U"],
[165,167,"LCM AND HCF Tricks And Basic Concept In Telugu | Banks | Rrb | postal | SSC","competitive exams library","Telugu","https://www.youtube.com/watch?v=NWM817HGXWA"],
[168,171,"Algebra In Telugu |Algebra for SSC CHSL CGL MTS In Telugu|All Algebra Concept & Tricks for SSC Exams","SSB Study Point","Telugu","https://www.youtube.com/watch?v=4TIoQcFSCeE"],
[172,178,"Trigonometry for all competitive exams | Trigonometry for Beginners | Trigonometry in Telugu","Competitive exams 2026 - 27","Telugu","https://www.youtube.com/watch?v=5jYpknSvZxQ"],
[179,184,"Practice Session on Heights and Distances | Math in Telugu | తెలుగు | Class 10 |CBSE | Gujjeti Ma'am","CBSE Class 9 and 10 - JEE NEET and NTSE","Telugu","https://www.youtube.com/watch?v=R4Hl8-gc1eU"],
[185,215,"GEOMETRY In Telugu | Complete Geometry Classes For SSC CHSL/ MTS/ CGL/Railways | Median, Centroid","SSB Study Point","Telugu","https://www.youtube.com/watch?v=_aoCNhEP3Sk"],
[216,220,"Coordinate Geometry: Full Chapter in తెలుగు | TS/AP Class 10 Maths | Chapter 7 | Sreenath Academy","Sreenath Academy","Telugu","https://www.youtube.com/watch?v=xT_ElkkhOjY"],
[221,233,"Mensuration Areas Class In Telugu | Mensuration Maths Tricks In Telugu | for all competitive exams","competitive exams library","Telugu","https://www.youtube.com/watch?v=YEq6_sb-16Y"],
[234,249,"Mensuration Introduction to 3D | Maths In Telugu | AP SI","Adda247 Telugu","Telugu","https://www.youtube.com/watch?v=vs25gvY2v_Q"],
[250,257,"Statistics in 1 Shot | Maths | AP 10th Class in Telugu | All Topics Covered","PW Andhra Pradesh 9th & 10th","Telugu","https://www.youtube.com/watch?v=U_Vubwzqqe8"],
[258,266,"Probability In Telugu | Maths | SI | Constable | APPSC | TSPSC","Adda247 Telugu","Telugu","https://www.youtube.com/watch?v=xgjia9B2Mfo"],
[267,267,"Surds & Indices Explained in Telugu | Aptitude Series","BhargaviExplains","Telugu","https://www.youtube.com/watch?v=uOVTuACqLxQ"],
[268,268,"Simplification Maths Shortcut Tricks In Telugu | Simplification By Anil Nair | SSC CGL","Anil Nair Classes","Telugu","https://www.youtube.com/watch?v=K4xs8khCy0U"],
[269,269,"Problems On Ages in Telugu - వయస్సులు Aptitude Questions & Answers","Freshersnow Telugu","Telugu","https://www.youtube.com/watch?v=ghYxwuaeuCI"],
[270,270,"Data Interpretation shortcut techniques in telugu || aptitude data interpretation basics in telugu","Competitive exams 2026 - 27","Telugu","https://www.youtube.com/watch?v=FvxeosJmCXo"]
];

const planSections=[
['Surds & indices','1',267,267,21],['Simplification','2',268,268,3],['Ratio & proportion','3–5',1,20,7],['Averages','6–7',21,35,11],['Age','8',269,269,15],['Mixture & alligation','9–11',36,42,29],['Percentages','12–15',43,65,8],['Profit, loss & discount','16–20',66,94,9],['Partnership','21',95,101,12],['Simple & compound interest','22–27',102,122,10],['Time & work','28–31',123,134,13],['Pipes & cisterns','32–33',135,138,13],['Time, speed & distance','34–38',139,151,14],['Boats & streams','39–40',152,154,14],['Number system','41–45',155,164,5],['HCF & LCM','41–45',165,167,6],['Algebra','46–50',168,171,15],['Trigonometry','51–56',172,178,19],['Heights & distances','57–58',179,184,19],['Geometry','59–68',185,215,16],['Coordinate geometry','69–70',216,220,22],['Mensuration 2D','71–75',221,233,18],['Mensuration 3D','75–80',234,249,18],['Statistics','81–82',250,257,20],['Probability','83–85',258,266,20],['Data interpretation','Extra',270,270,20]
].map(([title,days,lo,hi,i],idx)=>({title,days,lo,hi,i,idx,list:Array.from({length:hi-lo+1},(_,j)=>lo+j)}))
const mathOrder=planSections.flatMap(c=>c.list)
for(let c of planSections)for(let id of c.list)models[id].chapter=c
let mathTier=1,mathLevel=0,mathPriority=0,mathLang=null,mathExample=0,mathStep=0,mathRun=null
const priority=id=>+planPriority[id]||0
const mathName=id=>(id<=266?'M'+String(id).padStart(3,'0')+' · ':'')+models[id].title
const mathButton=(t,id,c='text')=>link(t,'Maths models',id,c)
function mathKey(id,j){return models[id].chapter.i+'-mp.'+id+'.'+j}
function mathItem(id,j){
 let item=models[id],n=12+j,b=2+(n*7)%9,[q,a,e]=item.generate(n,b)
 let d=Math.max(1,Math.round(Math.abs(a)/10)),values=[a]
 for(let off of stable([1,-1,2,-2,3,-3,d,-d,2*d,-2*d,4,5],id*317+j*103))if((a<0||a+off>=0)&&!values.includes(a+off)&&values.length<4)values.push(a+off)
 return {i:item.chapter.i,k:'mp.'+id+'.'+j,s:0,modelId:id,q,a:String(a),opts:values.map(String),e,tier:j%2+1}
}
function mathProgress(id,last){
 let n=0,ok=0
 for(let j=0;j<(id>266?240:120);j++){
 let r=last.get(mathKey(id,j))
 if(r){n++;if(r.ok)ok++}
 }
 return {n,ok}
}
function mathBadge(id){let p=priority(id);return p?'<span class="tag" style="background:'+['','#ceefd6','#fff0b3','#ffd8d7'][p]+';color:#253934">Priority '+p+'</span>':'<span class="tag">Extra topic</span>'}
function mathSettings(){
 let group=(labels,active,field)=>labels.map((l,i)=>btn(l,field+'='+(field==='mathTier'?i+1:i)+';render()',i===active?'primary':'')).join(' ')
 return '<div class="row"><b>Tier</b>'+group(['Tier I','Tier II'],mathTier-1,'mathTier')+'</div><div class="row"><b>Support</b>'+group(['Foundation · hints','Standard · MCQ','Recall · type answer'],mathLevel,'mathLevel')+'</div><small>Support changes untimed practice. Timed mocks always use four choices. Tier I scores +2 / −0.5. Tier II scores +3 / −1.</small>'
}
function mathLaunch(id,kind){
 const list=id>0?[id]:id<0?planSections[-1-id].list:mathOrder
 let timed=kind==='mock',size=timed?(id>0?10:mathTier===1?25:30):kind==='all'?120:kind==='quick'?5:10
 const last=currentLog(),buckets=shuffle(list).map(mid=>{
 let a=[]
 for(let j=mathTier-1;j<(mid>266?240:120);j+=2){let rec=last.get(mathKey(mid,j));if(kind!=='errors'||rec&&!rec.ok)a.push({mid,j,old:!!rec})}
 return shuffle(a).sort((a,b)=>Number(a.old)-Number(b.old))
 })
 let q=[]
 while(q.length<size&&buckets.some(a=>a.length)){
 for(let a of buckets)if(a.length&&q.length<size){let x=a.shift();q.push(mathItem(x.mid,x.j))}
 }
 if(!q.length){alert('No mistakes recorded for this tier yet.');return}
 mathRun={id,kind,timed,help:!timed&&mathLevel===0}
 let title=(id>0?mathName(id):id<0?planSections[-1-id].title:'Mixed maths')+' · Tier '+(mathTier===1?'I':'II')
 start(title+(timed?' mock':' practice'),[{q,min:timed?q.length*(mathTier===1?0.6:1):0}],mathTier===1?2:3,mathTier===1?0.5:1,null,!timed&&mathLevel===2)
}
function mathActions(id){
 const play=(label,kind,c='')=>btn(label,'mathLaunch('+id+',\''+kind+'\')',c)
 return '<div class="card"><h3>'+(id>0?'Practise this model':id===0?'Mixed model drills':'Mix all models in this chapter')+'</h3>'+mathSettings()+'<div class="row" style="margin-top:16px">'+play('Try 5','quick','primary')+play('Practise 10','set')+(id<0?play('All 120 in this tier','all'):'')+play('Retry mistakes','errors')+play('Mock · '+(id>0?(mathTier===1?'10 Q / 6 min':'10 Q / 10 min'):(mathTier===1?'25 Q / 15 min':'30 Q / 30 min')),'mock','primary')+'</div><small>New variants come first. A repeated set may reuse earlier questions. Submit to save results.</small></div>'
}
function mathIndex(){
 let last=currentLog(),stats=Object.fromEntries(mathOrder.map(id=>[id,mathProgress(id,last)]))
 return '<h1>Maths by model</h1><div class="row">'+courseNav()+paperJump()+'</div>'+'<p>Follow the 120-day SIMPLICRACK plan by Jyotiprakash Mohanty (SSC Monk) at your own pace. The 266 numbered models follow pages 3–8. Surds, simplification and age are unnumbered. Data interpretation is an extra from the opening table.</p><div class="card"><div class="row"><b>Find a model</b><input placeholder="Try 52, ratio or chord" aria-label="Search maths models" oninput="mathFind(this.value)"></div><div id="mathFound"></div><small>Choose a chapter to read notes, try a worked example and open videos. The priority colours reflect the author’s plan, not official SSC weightage.</small></div>'+
 planSections.map((c,j)=> (j===0?'<h2>Days 1–40 · Arithmetic</h2>':j===14?'<br><h2>Days 41–85 · Number system & advanced maths</h2>':j===25?'<br><h2>Additional practice</h2>':'')+
 '<button class="tile" style="margin:8px 0" onclick="go(\'Maths models\','+(-j-1)+')"><span class="tag">'+(j+1)+'</span><span><b>'+c.title+'</b><small>'+(j===25?'Supplement':'Day '+c.days)+' · '+(c.hi>266?'Topic practice':c.list.length+' models · M'+c.lo+'–'+c.hi)+' · '+c.list.filter(id=>stats[id].n).length+' / '+c.list.length+' attempted</small></span>›</button>').join('')+'<br><h2>Days 86–120 · Revision</h2>'+mathActions(0)+'<p>Original numerical drills with changing values. No SSC past-paper attribution. Tier settings change the set, time and marking. They do not certify exam difficulty.</p><a href="https://youtu.be/mGGbdOXHj1k" target="_blank" rel="noopener">Study strategy video from your PDF ↗</a>'
}
function mathFind(v){
 let a=v.trim().toLowerCase().replace(/^m0*(?=\d)/,'')
 $('mathFound').innerHTML=a?cards(mathOrder.filter(id=>/^\d+$/.test(a)?id===Number(a):(mathName(id)+' '+models[id].chapter.title+' '+models[id].note).toLowerCase().includes(a)).map(id=>'<div>'+mathButton(esc(mathName(id)),id)+'</div>')):''
}
function mathLesson(id){
 let item=models[id],c=item.chapter,n=2+mathExample,[q,a,e]=item.generate(n,2+(n*7)%9),j=mathOrder.indexOf(id),note='math'+id,r=mathProgress(id,currentLog())
 return '<div class="read">'+mathButton('← '+c.title,-1-c.idx)+'<div class="row">'+mathBadge(id)+'<small>'+r.ok+' correct · '+r.n+' attempted</small></div><h1>'+esc(mathName(id))+'</h1>'+studioClips(id)+'<div class="card"><h3>How to solve it</h3><p>'+esc(item.note)+'</p><div class="focus"><b>Worked example '+(mathExample+1)+' / 10</b><p>'+esc(q)+'</p><details><summary>Show the working</summary>'+esc(e)+'<br><b>Answer · '+esc(a)+'</b></details>'+btn('Another example','mathExample=(mathExample+1)%10;render()')+'</div><details><summary>My notes</summary><textarea aria-label="My model notes" oninput="D.notes[\''+note+'\']=this.value;save()">'+esc(D.notes[note])+'</textarea></details></div>'+mathActions(id)+'<div class="card"><h3>Ready to move on?</h3><p>Explain the method without notes and solve a fresh question. Mark this model complete when you can do both.</p><div class="row">'+btn(lessonCompleted(id)?'✓ Completed · undo':'Mark complete','completeModel('+id+',false)')+btn(id===c.hi?'Finish & review chapter':'Finish & next model','completeModel('+id+',true)','primary')+'</div></div>'+'<div class="row">'+(j?mathButton('← Previous',mathOrder[j-1]):'')+(id<c.hi?mathButton('Next · '+esc(mathName(id+1)),id+1):mathButton('Chapter review',-1-c.idx))+'</div></div>'
}
function mathScreen(){return arg===998?syllabus(0,1):arg===999?examCentre():arg===0?modelDesk():arg<0?chapterDesk(planSections[-1-arg]):modelDeskItem(arg)}
function mathResults(e){
 let a=new Map()
 if(e.all[0].ref){
 let weak=e.all.filter(x=>!x.ok)
 return '<div class="card"><h2>Review your method</h2><p>'+weak.filter(x=>!x.answer).length+' skipped · '+weak.filter(x=>x.answer).length+' incorrect</p>'+[...e.all].sort((a,b)=>Number(a.ok)-Number(b.ok)||b.sec-a.sec).map(x=>'<p>'+(x.ok?'✓':x.answer?'✗':'—')+' '+Math.round(x.sec)+' s · '+mathButton(esc(mathName(x.modelId)),x.modelId)+' · '+(x.index<55?readExternal(examLinks[x.index<25?0:1],x.ref):'Extension')+'</p>').join('')+paperJump()+'</div>'
 }
 for(let x of e.all){if(!x.modelId)continue;let numbers=a.get(x.modelId)||[0,0];numbers[1]++;numbers[0]+=Number(x.ok);a.set(x.modelId,numbers)}
 return '<div class="card"><h2>Model results</h2>'+[...a].map(([id,[right,total]])=>'<div>'+mathButton(esc(mathName(id)),id)+' '+right+' / '+total+'</div>').join('')+mathButton('Return to maths',mathRun?.id??0,'primary')+'</div>'
}
menuList.splice(2,0,['Maths models',icons[0]])

// Stepwise original parallel problems. Row order follows the linked source question numbers.
const paperRows=`56|A canteen spends ₹720 on fruit and ₹480 on milk. Milk prices rise 15% and the quantity bought stays fixed. Fruit prices fall 10%. How must fruit quantity change to hold the budget?|No change|10% less|5% less|5% more|Milk now costs ₹552, leaving ₹648. That is exactly 90% of the old fruit budget. At 90% of the unit price it buys the original quantity. Compare the change in spending with the change in price before reducing quantity.
138|P fills a tank in 24 minutes, Q in 36. A drain empties it in 72. P and the drain start together. After 9 minutes Q joins. The drain shuts 6 minutes before the tank fills. Find the total time.|21 min|19 min|22.5 min|24 min|Use 72 units, giving rates +3, +2 and −1. Over t minutes the balance is 3t + 2(t−9) − (t−6) = 72. Thus 4t = 84. Check by stages, 18 + 24 + 30 = 72. The last six minutes are already inside t.
168|A ₹600 budget buys five more notebooks after a ₹4 reduction per book. How many could be bought before the cut?|25|20|30|24|If the old count is x, the price drop is 600/x − 600/(x+5) = 4. So x(x+5) = 750. Look for factors five apart, 25 and 30. Check ₹24 and ₹20. The larger count belongs to the lower price.
37|A dye is 3 parts pigment to 2 parts water. Another is 5 parts pigment to 3 parts water. What is the ratio of pigment quantities in 10 L of the first and 16 L of the second?|3∶5|24∶25|5∶8|6∶5|Pigment fractions are 3/5 and 5/8. Multiply each by its actual volume to obtain 6 and 10 litres. Comparing concentrations alone gives 24∶25, valid only for equal sample volumes.
211|Two parallel chords of lengths 16 and 30 cm lie on the same side of the centre, 7 cm apart. Find the radius.|17 cm|34 cm|15 cm|8 cm|The longer chord is closer. Let its distance be d. Equal squared radii give d² + 15² = (d+7)² + 8². Hence 14d = 112 and d = 8. The radius is √(64+225) = 17. On opposite sides the distances would add.
165|A floor measures 5.04 m by 7.92 m. Use identical square tiles with no cutting or gaps and edges parallel to the walls. How many tiles are needed at minimum?|77|72|154|99|In centimetres the sides are 504 and 792. Euclid gives remainders 288, 216, 72, 0. The largest admissible edge is 72 cm. Count rows times columns, 7 × 11. The HCF is the tile edge, not the count.
12|A total of 36 coins of ₹1, ₹2 and ₹5 is worth ₹90. There are twice as many ₹2 coins as ₹5 coins. How many ₹1 coins are there?|9|6|12|18|Start all 36 coins at ₹1. The extra ₹54 comes in groups of one ₹5 and two ₹2 coins, each adding 4 + 2 = ₹6. Nine groups use 27 coins, leaving nine singles. Without the extra count relation the answer could vary.
153|A launch travels 45 km upstream in 5 hours. The current then doubles, changing its downstream speed to 18 km/h. How long would 90 km downstream take in the original current at the same engine speed?|6 h|5 h|7.5 h|10 h|Write v−u = 9 and v+2u = 18. Subtraction gives 3u = 9. The original downstream speed was 9+2u = 15. Divide 90 by 15. Averaging 9 and 18 would assume an unchanged current.
120|Three equal year-end payments settle ₹33,600 due at the end of year 3. Earlier payments earn 12% simple interest until that date. Find each payment.|₹10,000|₹11,200|₹9,600|₹10,500|Move every payment to the same date. The first grows for two years, the second for one, the third for zero. The multipliers total 1.24 + 1.12 + 1 = 3.36. Divide ₹33,600 by 3.36. Compounding here changes the contract.
61|In a two-candidate election with 25,000 registered voters, 4% of votes cast are rejected. The winner gets 56.25% of valid votes and leads by 2,400. What percentage stayed home?|20%|16%|23.2%|12.5%|The winning margin is 56.25 − 43.75 = 12.5% of valid votes. Valid votes = 19,200. Undo rejection by dividing by 0.96 to get 20,000 cast. The missing 5,000 are 20% of the register. Rejected ballots still count as turnout.
89|An old invoice of ₹7,500 earns a 4% settlement discount. A new cash invoice of ₹4,500 earns 8%. A 2% fee applies to the combined discounted bill. What is payable?|₹11,566.80|₹11,340|₹11,580|₹11,505.60|Compute separately, 7,500 × 0.96 = 7,200 and 4,500 × 0.92 = 4,140. The fee is 0.02 × 11,340 = 226.80. Adding ₹240 uses the pre-discount amount. Averaging the discounts ignores invoice sizes.
171|For x = 31 evaluate (x⁴ + x² + 1)/(x² + x + 1) without expanding x⁴.|931|961|993|930|Complete a difference of squares, (x²+1)² − x². The two factors are x²+1+x and x²+1−x. Cancel the first. The remainder is 961−31+1. Check the sign of the linear term.
175|Angles are in degrees. Evaluate sin²17 + sin²73 + cos²28 + cos²62 − 2sin²45.|1|0|2|1/2|Pair 17 with 73 and 28 with 62. Each pair sums to one by complementary angles. The last term is 2 × 1/2. Do not square a sum of sines.
150|Two joggers leave the same mark together in opposite directions at 7 and 5 laps per hour. How often do they meet strictly after starting and strictly before 45 minutes have elapsed?|8|9|10|1|Together they gain 12 laps per hour, one meeting every 5 minutes. List 5, 10, …, 40. The ninth meeting is exactly at 45 minutes, which is excluded. Rounding down alone fails at an exact endpoint.
206|A sector has radius 21 cm and perimeter 64 cm. Use π = 22/7. What is its area?|231 cm²|462 cm²|672 cm²|154 cm²|Remove both straight sides to get arc length 22. Area and arc are the same fraction of πr² and 2πr, so area = r × arc/2 = 231. Using 64 as the arc incorrectly includes both radii.
193|Triangles ABC and DEF have AB = DE and BC = EF. Which extra condition always proves congruence in the stated order?|∠B = ∠E|∠A = ∠D|∠C = ∠F|AB/BC = DE/EF|The angle between the known sides fixes the third side by the cosine rule. This is SAS. A non-included angle can allow two triangles. The ratio condition adds no new information.
57|A family saves 30% of income. Next year income rises by 12% and savings rise by 40%. What happens to spending?|Unchanged|Rises 12%|Falls 28%|Rises 4%|Choose income 100. Savings move from 30 to 42 and income moves to 112. Both increases are 12 units, so spending remains 70. The percentages use different bases even though the increases match.
210|Two circles have radii 16 and 9 cm. The segment between contact points on a direct common tangent is 24 cm. Find the centre distance.|25 cm|31 cm|√1201 cm|17 cm|Draw radii perpendicular to the same tangent. Their tips differ in height by 7, while the horizontal gap is 24. Hence √(24²+7²) = 25. The sum of radii would apply to a transverse tangent.
270|At three centres the counts registered/present were A 800/680, B 600/480 and C 1,000/850. If 24 more had attended at B, what would be the overall absence rate, to two decimals?|15.25%|16.25%|15.33%|14.25%|The absences become 120, 96 and 150. Use 366/2400 × 100. A simple mean of the centre percentages gives 15.33%, which weights the small centre too heavily.
93|A trader quotes 20% above cost per kg, offers a 10% discount and supplies 900 g for every billed kg. Find the actual gain percentage.|20%|8%|18%|22%|For ₹100 per real kg, revenue is 120 × 0.9 = ₹108. Actual cost is ₹90. The gain of ₹18 is 20% of that cost. The discount and the short weight cancel as factors in the revenue-to-cost ratio.
270|Factories X, Y and Z have capacities 200, 250 and 150 units. Their utilisation rates are 80%, 72% and 60%. What share of actual output is made by Y, rounded to two decimals?|41.86%|41.67%|30%|72%|Actual outputs are 160, 180 and 90. Y contributes 180/430. Dividing 250 by 600 gives its capacity share. The word actual determines both numerator and denominator.
60|A candidate scores 432 marks, which is 18 percentage points below a target of 90% of full marks. By what percentage must the score increase to reach that target?|25%|18%|20%|22.5%|Current score is 72% of full marks. The increase relative to this score is 18/72 = 25%. Check by computing full marks 600 and target 540. The 108-mark gap is 18% of the full marks.
173|For acute θ, (5sinθ + 3cosθ)/(3sinθ − cosθ) = 3. Find (tan²θ + 1)/(tan²θ − 1).|13/5|5/13|−13/5|3/2|Divide by cosθ and put t = tanθ. Then 5t+3 = 9t−3 so t = 3/2. Its square is 9/4. The result is (9+4)/(9−4). The original denominator at t = 3/2 is nonzero.
78|Two items sell for ₹1,800 and ₹1,700 at a gain of 20% and a loss of 15% respectively. What is the combined return?|Break-even|2.5% gain|5% gain|2.5% loss|Reverse each multiplier. Costs are 1,800/1.2 = 1,500 and 1,700/0.85 = 2,000. Total cost and sales both equal ₹3,500. Averaging rates would require equal costs.
270|A company has 2,400 staff. Operations employs 35% with a male-to-female ratio of 4∶3. Sales employs 25% with a ratio of 2∶3. What percentage of employees in those two teams combined are women?|50%|30%|45%|60%|Team sizes are 840 and 600. Female counts are 840 × 3/7 = 360 and 600 × 3/5 = 360. Divide 720 by the two-team total 1,440. Dividing by all staff answers a different question.
189|A triangle with sides 7, 24 and 25 cm is inscribed in a circle. How far apart are its circumcentre and the midpoint of its shortest side?|12 cm|12.5 cm|3.5 cm|24 cm|Since 7²+24² = 25², the hypotenuse is a diameter. Join its midpoint to the midpoint of the 7 cm leg. This midline is parallel to the 24 cm leg and half as long. The radius 12.5 would reach a vertex.
150|Riders start together in opposite directions on a 1.8 km loop at 18 and 12 km/h. How far has the faster rider travelled by their third meeting after departure?|3.24 km|5.4 km|1.08 km|2.16 km|Together they cover three circuits, 5.4 km. Equal times imply distances in the speed ratio 3∶2. The faster rider covers 3/5 of 5.4. Check by multiplying 18 by the common time 5.4/30 hours.
188|In triangle ABC, AB = AC. D lies inside segment AB and AD = DC = CB. Find ∠BAC.|36°|72°|54°|45°|Call the apex angle x. Equal sides AD and DC give ∠ACD = x, so exterior ∠CDB = 2x. Since DC = CB, ∠CBD is also 2x. Both base angles of ABC are therefore 2x. Solve 5x = 180°. Check that D lies between A and B.
102|A deposit of ₹14,600 earns 7.5% simple interest per year from 18 February to 10 April 2025. Exclude the first day, include the last and use 365 days. What interest accrues?|₹153|₹156|₹150|₹165|February contributes 10 days, March 31 and April 10. Annual interest is ₹1,095 or ₹3 per day. Multiply by 51. Counting both endpoints would add one day.
55|A population grows at 10% annually. At the end of 2022 it was 36,300. How many more people were there at the end of 2024 than at the end of 2020?|13,923|14,520|7,623|6,300|Use the known middle year as an anchor. Divide 36,300 by 1.21 to get 30,000 and multiply it by 1.21 to get 43,923. Subtract the endpoints. Subtracting 21% to run time backwards uses the wrong base.
192|Two similar triangular parks have areas in the ratio 49∶81. Their perimeters differ by 32 m. Find the smaller perimeter.|112 m|144 m|49 m|98 m|A length multiplier affects both base and height, so area scales with its square. Take square roots for perimeter ratio 7∶9. The two-part gap is 32, giving 16 per part. The smaller uses seven parts.
168|Given x−2y+2z = 19, x−y+z = 12 and 2x−3y−z = 15, find y.|−3|3|−7|4|Subtract equation two from one to get z−y = 7. Then x = 5. Equation three gives 3y+z = −5. Replace z with y+7 to obtain 4y = −12. Check (5,−3,4) in the first equation.
130|A can finish a job in 10 days and B in 15 days. They alternate full days, A first, stopping as soon as work ends. After day four the remaining work increases by 10% of the original job. When do they finish?|13 days|12 days|13.2 days|14 days|Use 30 units. A does 3 and B does 2 per day. The new total is 33 units. Six full pairs complete 30 units, leaving exactly one A day. Averaging the rates for a partial pair would give 13.2 days.
264|Two independent shooters hit with probabilities 3/5 and 2/3. Given at least one hit, what is the chance of exactly one hit?|7/13|7/15|6/13|13/15|Only the first hits with probability 3/15 and only the second with 4/15. Both miss with 2/15. Restrict the sample space to the 13/15 where somebody hits, then divide 7/15 by 13/15. Check that both-hit probability on this restricted space is 6/13.
91|A store offers 20% off followed by 12.5% off the reduced bill. A customer saves ₹1,080. Find the marked price.|₹3,600|₹3,240|₹3,780|₹4,320|The buyer pays 0.8 × 0.875 = 0.7 of the list price. The saving is the other 30%, so divide ₹1,080 by 0.30. Adding discounts gives 32.5%, because it wrongly gives the second discount on the original price.
38|A solution with acid and water in ratio 3∶5 is blended with a second in ratio 7∶3. How many litres of the second are needed for 65 L of a 55% acid solution?|35 L|30 L|25 L|40 L|Convert both ratios to acid fractions, 37.5% and 70%. The target lies 17.5 points above the weak end of a 32.5-point interval. The strong fraction is 17.5/32.5 = 7/13. Check 30 × 0.375 + 35 × 0.70 = 35.75 L acid.
24|From the first 60 positive even integers, remove every multiple of 6. What is the mean of those left?|60|61|63|59|Original sum = 60 × 61. The 20 multiples of 6 have mean (6+120)/2 = 63. Remaining sum = 3,660 − 1,260 = 2,400. Divide by 40. The shortcut is pairing 2 with 118, 4 with 116 and so on.
238|A cone of base diameter 14 cm and height 24 cm is sliced parallel to its base halfway from the vertex. Find the volume of the larger remaining piece. Use π = 22/7.|1,078 cm³|616 cm³|924 cm³|154 cm³|Full volume = (22/7) × 49 × 24/3 = 1,232. The removed cone is similar with length scale 1/2, so its volume is 1/8. The remaining 7/8 gives 1,078. Half-height alone does not mean half-volume.
267|Simplify (∛13824 ÷ ∜2401) × (49 ÷ √144).|14|7|28|98|Recognise 24³ = 13,824 and 7⁴ = 2,401. The expression becomes (24/7) × (49/12). Cancel 12 against 24 and 7 against 49. A fourth root requires taking two square roots.
171|Let a = 6 + √7 and b = 6 − √7. Evaluate a³ + b³.|684|432|516|1,728|Conjugates give a+b = 12 and ab = 29. The sum of cubes is (a+b)³ − 3ab(a+b) = 1,728 − 1,044. Cross-check by expansion, 2(216 + 3 × 6 × 7). Odd radical terms cancel.
6|A∶B = 4∶7 and B∶C = 3∶5. If C gets ₹2,760 more than A, what is B’s share?|₹2,520|₹1,440|₹4,200|₹2,760|Equalise B at 21 parts. The three shares become 12∶21∶35. The difference C−A is 23 parts, so one part is ₹120. Multiply by 21. Check that ₹4,200 − ₹1,440 matches the gap.
174|Both (2x+y)° and (2x−y)° are acute. The product of their tangents is 1. Find x.|22.5°|45°|30°|15°|For acute angles the reciprocal tangent is the tangent of the complement. The two angles therefore sum to 90°. The y terms cancel, giving 4x = 90°. The acute condition rules out other periods.
250|Use the empirical relation between mean, median and mode to estimate the mode of 4, 5, 6, 9, 9, 10, 13.|11|9|8|10|Sum = 56, so mean = 8. The fourth value is 9. Estimated mode = 3 × median − 2 × mean = 27 − 16. The observed mode is 9. The empirical relation is an estimate and can differ from the actual mode.
175|For acute θ, (secθ − tanθ)/(secθ + tanθ) = 1/16. Find sinθ.|15/17|8/17|15/8|1/4|Multiply both parts by cosθ. With s = sinθ, 16(1−s) = 1+s, so 17s = 15. Alternatively the secant factors multiply to one, giving secθ+tanθ = 4 and secθ−tanθ = 1/4. Divide their difference by their sum.
267|For positive a and b, simplify [(a⁵b⁻²)/(a⁻¹b⁴)]^(−1/3).|b²/a²|a²/b²|b⁶/a⁶|1/(a²b²)|Subtract the lower exponents first, giving a⁶b⁻⁶. Multiply both exponents by −1/3 to get a⁻²b². For a = 2 and b = 1 the original expression is 64^(−1/3) = 1/4, confirming the direction.
43|By what percentage is 45% of 160 greater than 30% of 180?|33⅓%|25%|18%|15%|The quantities are 72 and 54. The difference is 18. The comparison is against the second quantity, so compute 18/54 = 1/3. Using 72 underneath would answer how much smaller the second is.
26|Three people average 38 years today. Six years ago their ages were in ratio 2∶5∶9. Find the current age of the youngest.|18|12|20|24|Total age today is 114. Subtract 6 for each person to get 96. The earlier ratio contains 16 parts of 6 years each. The youngest was 12 then. Restore six years only once for that person.
237|A cone of height 12 cm is joined to a hemisphere of radius 5 cm along their equal circular bases. What is the external area?|115π cm²|140π cm²|165π cm²|110π cm²|The slant height is √(12²+5²) = 13. Exposed cone area is 65π and hemisphere area is 50π. The common disk is internal. Adding it once gives 140π and twice gives 165π.
269|B is 6 years older than A. C is half B’s age and D is three times A’s age. D is 42 years older than C. How old will C and D be altogether in four years?|74|70|66|68|Write A = x. Then 3x − (x+6)/2 = 42, so 5x = 90. A is 18, B is 24, C is 12 and D is 54. Add 4 twice to their current combined age of 66.
237|The curved area of a right cone is three times its base area. Its height is 12√2 cm. Find its volume.|144√2π cm³|432√2π cm³|48√2π cm³|72√2π cm³|Divide πrℓ by πr² to get ℓ/r = 3. Pythagoras gives 8r² = 288, hence r² = 36. Keep r² intact in πr²h/3. A missing factor of one third gives the cylinder volume.
88|A dealer buys 15 pens for ₹120 and sells packs of 4 for ₹40. One pen in every 25 purchased is discarded. All others sell. What is the effective gain?|20%|25%|21%|16%|Work with 25 pens at ₹8 each. Cost ₹200 includes the discarded pen. Sell six packs for ₹240, giving ₹40 gain. The apparent 25% ignores wastage.
250|Continuous classes [0,10), [10,20), [20,30), [30,40), [40,50) have frequencies 5, 9, 12, 8, 6. Estimate the median by linear interpolation.|25|24|26|20|Cumulative counts are 5, 14, 26, 34, 40. The halfway count is 20, six into the third class. Travel 6/12 of its width above 20. Using the cumulative count 26 as the class frequency is incorrect.
175|A and C are the acute angles of a right triangle. If tan A = 2, evaluate (sin A cos C + cos A sin C)² + (cos A cos C − sin A sin C).|1|0|2|4/5|Read this as sin²(A+C) + cos(A+C). Since A+C = 90°, the value is 1 + 0. The tangent is unnecessary. Check by replacing cos C with sin A and sin C with cos A.
171|If x²+y² = 13, evaluate (3x−4y)² + (4x+3y)².|325|169|91|25|The cross terms −24xy and +24xy cancel. Both squares have coefficient 9+16 = 25 after collection. Multiply by 13. Quick check with x = 2 and y = 3 gives 36+289.
268|Evaluate 6² − 3³ + (18 ÷ 3)² − 5 × (8 − 11) + 12 ÷ 4.|63|33|51|45|Powers and brackets give 36 − 27 + 36 − 5 × (−3) + 3. Multiplication comes before the outer subtraction. The negative product adds 15. A sign reversal would produce 33.
97|A invests ₹24,000 for a year but withdraws one quarter after four months. B joins after three months with ₹28,000. After a 10% reserve, how much of ₹41,000 profit goes to A?|₹18,000|₹20,000|₹18,900|₹16,400|In thousand-rupee months A contributes 24 × 4 + 18 × 8 = 240. B contributes 28 × 9 = 252. Divide the remaining ₹36,900 in ratio 20∶21. A receives 20 × ₹900. The reserve never enters the split.
180|From level ground a tower subtends an elevation of 30°. After moving 40 m directly towards it the elevation is 60°. Find its height.|20√3 m|40√3 m|20 m|60 m|For height h the two horizontal distances are h√3 and h/√3. Their difference is 40, giving 2h/√3 = 40. Check that the distances are 60 and 20. Adding would place the observers on opposite sides.
157|Find the smallest positive integer leaving remainder 3 when divided by 8 and 5 when divided by 12, or decide if it exists.|No such integer|29|53|77|The first condition forces remainder 3 modulo 4, the second forces remainder 1 modulo 4. They cannot both hold. Before listing multiples, check whether the difference of the remainders is divisible by the HCF.
217|P internally divides A(−4,7) and B(11,−3) in ratio 2∶3. What is the distance between P and its reflection across y = x?|√2|2√2|1|√13|Take two fifths of displacement (15,−10) from A to get (2,3). Reflection swaps coordinates to (3,2). The squared distance is 1² + (−1)² = 2. Reflection across an axis would change a sign instead.
232|A circular track has an outer circumference 44 m greater than its inner circumference. Its area is 1,386 m². Using π = 22/7, find the outer radius.|35 m|28 m|63 m|31.5 m|The circumference gap gives R−r = 7. Factor area as π(R−r)(R+r). Thus 22(R+r) = 1,386 and R+r = 63. Add the equations and halve. The radius difference alone is only the track width.`.split('\n')
const examFilms=[["x0hfcLqu-KU","Algebra SSC CGL MAINS questions from 2011 to 2018 tier 2 Simplification, Surds and Indices, Equation"],["x0hfcLqu-KU","Algebra SSC CGL MAINS questions from 2011 to 2018 tier 2 Simplification, Surds and Indices, Equation"],["G33S-aEIfds","Ratio & Proportion best questions asked by TCS (2018 - 2023) in SSC CGL, CHSL, CPO, MTS || with pdf"],["KJDu6qfvnPk","SSC CGL 2026 | AVERAGE QUESTIONS THAT SLOW YOU DOWN"],["DDVFNwc52r8","Maths :Age (आयु) | CGL MAINS Question Paper | SSC 2020, 21, 22 Questions | By Nishit Sir"],["VPRC6yrKsyg","MIXTURE AND ALLIGATION ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"],["5272m3BKNUo","Percentage (प्रतिशत) | Election Based Questions & Concept for SSC CGL, CHSL, CPO, MTS Aspirants"],["Z0WE1akKo7I","PROFIT AND LOSS | MISSING DISCOUNT | MATHS CONCEPT SERIES FOR SSC & RAILWAY EXAMS | BY BHUTESH SIR"],["bCBvFnu7jXQ","SSC CGL प्री परीक्षा में पूछे गए Partnership के समय लेने वाले प्रश्नों को हल करने की तेज़ विधि"],["UsEA18GmBqg","Simple and Compound interest SSC CGL Tier 2 questions from 2011 to 2018 Mains for SSC CGL, CHSL, CET"],["UhFof5oxyoc","Time and Work SSC CGL Tier 2 questions from 2011 to 2018 Mains for SSC CGL, CHSL, CET, RRB, NTPC"],["0JwcuXWAdak","🔥PIPE & CISTERN PYQs One-Shot🔥| 2018–2024 SSC PYQs | CGL • CHSL • CPO • MTS • Phase XIII • D.P"],["HqbZ5frx9tQ","Time and Distance for SSC CGL, CHSL, Tier 1, Tier 2, CPO, MTS, CDS Best questions"],["vntJDZkjYB0","BOAT AND STREAMS | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"],["DGleuOXe9gI","Number System, HCF and LCM SSC CGL MAINS questions from 2011 to 2018 tier 2, Tier 1 CHSL, CPO, CDS"],["DGleuOXe9gI","Number System, HCF and LCM SSC CGL MAINS questions from 2011 to 2018 tier 2, Tier 1 CHSL, CPO, CDS"],["x0hfcLqu-KU","Algebra SSC CGL MAINS questions from 2011 to 2018 tier 2 Simplification, Surds and Indices, Equation"],["M4Z99TB-fgg","Trigonometry Height and Distance SSC CGL Tier 2 questions from 2011 to 2018 Mains for SSC CGL, CHSL,"],["M4Z99TB-fgg","Trigonometry Height and Distance SSC CGL Tier 2 questions from 2011 to 2018 Mains for SSC CGL, CHSL,"],["vZxMUczvQQY","SSC CGL Mains 2026 Geometry (ज्यामिति) | Important Maths Questions | Aditya Ranjan Sir"],["KQx71LAecnc","SSC CGL 2026 | COORDINATE GEOMETRY | PYQs + LATEST EXAMS"],["eZrpEYIcdnM","Complete Mensuration best questions asked by TCS (2018 - 2023) in SSC CGL, CHSL, CPO, MTS with PDF"],["qCwjzaJgh_E","Mensuration 3D SSC CGL Tier 2 questions from 2011 to 2018 Mains for SSC CGL, CHSL, CPO, NTPC, RRB"],["VT2Rg79bK84","ALL STATISTICS PYQs ASKED IN SSC CGL & CHSL MAINS 2022-2025"],["0o1JNFw3sQw","PROBABILITY FULL CONCEPT | TOP 15 QUESTIONS | LATEST PYQ MUST FOR CHSL MAINS AND CGL MAINS #sscmaths"],["O6kBwWhFUYs","SSC CGL 2026 | MEAN, MEDIAN AND MODE IN DI | MATHS HOTSHOT"],["bjswtaLv124","SSC CGL | MATH | PREVIOUS YEAR QUESTIONS | DAY-31 | SHEKHAR | ADDA247 TELUGU"],["iPbNTGsnsSo","Complete SSC CGL 2025 PYQ's Series (తెలుగు) | P-2 | 25 ప్రశ్నలకు 25 స్మార్ట్ అప్రోచెస్ | SSC 2026 🎯"],["xZY3R-vTdcw","SSC CGL 2025 TOUGHEST SHIFT OF MATHS | 25 QUES. IN 15 MIN. | BHUTESH SIR | PARMAR SSC"],["lXqjrJ8CbXQ","COMPOUND INTEREST ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"]]
const deepTips=`Nested roots|For √(a+2√b), seek two nonnegative numbers with sum a and product b. Squaring √m+√n proves both conditions. For subtraction use the larger root first because √(x²) = |x|.|√(11−6√2) = √(9+2−2√18) = 3−√2. The reversed difference is negative and cannot be a principal root.
Simplify before multiplying|Look for a factor that occurs in both numerator and denominator. You can cancel a factor of the entire numerator. You cannot cross out one term in a sum.|At x = 99, (x²−1)/(x+1) = x−1 = 98. But (x²+1)/(x+1) = x−1+2/(x+1). The tiny remainder changes the answer.
Two ratios, two unknown scales|When amounts change, label the old and new parts separately. If both balances rise by the same amount, their difference stays fixed. If money moves from one person to another, their sum stays fixed instead.|Balances in ratio 3∶5 become 5∶7 after each gets ₹80. The gap is two parts in both, so a part is unchanged and two parts equal ₹80. The old balances were ₹120 and ₹200. If ₹80 moved between them, this reasoning would fail.
Overlapping groups|Convert each mean to a total. If two groups cover everybody and overlap once, their combined totals equal the full total plus the repeated observation.|Nine scores average 40. The first five average 36 and the last five 46. Score five is 180+230−360 = 50. With two shared scores this would give only their sum.
Ratios across time|Everybody ages at the same rate. The difference between two ages stays constant. Equalise the differences of the two ratios before comparing parts.|Ages 2∶3 become 4∶5 in 12 years. The gap is one part both times. Two parts equal 12, so today they are 12 and 18. Check 24∶30.
Alligation from balance|For weak concentration w, strong s and target t, each litre of weak solution falls short by t−w. Each strong litre supplies s−t extra. Equal shortfall and surplus imply weak∶strong = (s−t)∶(t−w).|To reach 32% from 20% and 50%, mix 18∶12 = 3∶2. A target above 50% is impossible without adding a stronger liquid.
Price, quantity and a fixed budget|Hold the unchanged spending aside first. In the flexible part, new quantity divided by old quantity equals the spending multiplier divided by the price multiplier.|With spending down 10% and price up 20%, the quantity factor is 0.90/1.20 = 0.75. The cut is 25%. Adding the percentage changes would predict 30%.
Equal selling prices|Sales are known, so reverse each profit multiplier before adding costs. For equal sales at +p and −p, total cost is S/(1+p) + S/(1−p) = 2S/(1−p²), with p a decimal.|Sell each for ₹960 at ±20%. Costs ₹800 and ₹1,200 give ₹80 loss on ₹2,000, or 4%. With equal costs the same rates would cancel.
Capital over time|Split the year at every capital change. Sum amount × months for each person. Pay any fixed salary first and split only the residual profit by these weights.|₹10,000 for six months followed by ₹5,000 for six produces 90,000 rupee-months. ₹9,000 for ten months matches it, so the residual is shared equally.
Instalments at one date|Choose a valuation date. Earlier simple-interest payments earn a linear factor 1+rt. Compound-interest payments use (1+r) raised to the number of periods. Never mix payments valued at different dates.|Two year-end payments of ₹1,000 at 10% cover ₹2,100 at year two. If paid at the start of each year under compounding they cover ₹1,210+₹1,100 instead.
Partial cycles|Scale the job to the LCM of completion times. Use complete cycles only while work remains. Simulate the final cycle in the actual order, because the faster worker might finish alone.|A does 4 units and B does 3 on alternate days. For 17 units, two cycles give 14. A needs 3/4 day more, making 4.75 days. Reversing the order gives 5 days.
Unknown closing time|Use a signed rate and actual operating time for each pipe. A pipe open from minute a until b minutes before the end runs t−a−b minutes. Verify every interval is nonnegative.|An inlet delivers 5 units/min and a drain removes 2, shutting 4 minutes early. For 38 units, 5t−2(t−4)=38 gives t=10. First 6 minutes add 18 and the final 4 add 20.
Circular meetings|Measure relative movement in laps. Add speeds for opposite directions and subtract for the same direction. A meeting occurs at every positive integer relative lap if both start together.|At 8 relative laps per hour, 30 minutes means four laps. Count 3 meetings strictly before the cutoff or 4 including it. The initial coincidence counts only if specified.
Changing currents|Still-water speed is the average of upstream and downstream speeds only when both use the same current. If flow changes, keep a separate current multiplier in each equation.|Upstream 8 with original flow and downstream 17 with twice that flow imply v−u=8 and v+2u=17. So u=3 and v=11. Their direct average 12.5 is wrong.
Remainder consistency|If a number gives two remainders, their difference must be divisible by the HCF of the divisors. This follows by subtracting the two representations of that number.|Remainders 2 on division by 6 and 5 on division by 9 are compatible since 3 divides the gap. Testing 2,8,14 gives 14. All solutions repeat every LCM of 18.
HCF or LCM|Ask which way divisibility runs. A largest piece must divide every length. A next simultaneous event must be a multiple of every period. A common offset must first be removed.|Bells ring every 12 and 18 minutes from 9:05. The next joint ring is 36 minutes later at 9:41. Six minutes is a common measuring unit, not a full cycle.
Eliminate a reciprocal|When x+1/x is known, square and subtract the cross term 2. For a difference, squaring loses the sign, so check whether the question specifies x greater than one.|If x+1/x=5 then x²+1/x²=23 and (x−1/x)²=21. Either sign of √21 works until a range for x is supplied.
Conjugate trig factors|The product (secθ+tanθ)(secθ−tanθ) equals 1. If their sum-form is u, the other factor is 1/u. Add to isolate secant and subtract to isolate tangent.|For u=3, secθ = 5/3 and tanθ = 4/3. Hence sinθ = tanθ/secθ = 4/5. The ratio 4/3 would exceed the range of sine.
Two observation points|Write horizontal distance as h cotθ, using height above eye level. On the same side subtract distances, on opposite sides add. Restore the observer’s eye height last.|Angles 45° and 30° on the same side with separation 20 m give h(√3−1)=20 and h=10(√3+1). At eye level 1.5 m add 1.5 to this result.
Parallel chords|From the centre draw perpendiculars to both chords. Half a chord, its centre distance and a radius form a right triangle. Subtract the two squared equations to remove the radius.|For half-chords 5 and 12 the squared distances differ by 119. If the chords are 7 apart on one side, the distances sum to 17. They are 12 and 5, so the radius is 13.
Internal division|For AP∶PB=m∶n, start at A and move m/(m+n) of the displacement B−A. This avoids reversing the endpoint weights. Check that each coordinate stays between the endpoints.|From (2,−1) to (12,14) at ratio 2∶3 add 2/5 of (10,15). The point is (6,5). Its reflection across y=x is (5,6).
Area of a border|Subtract the original area from the expanded one. For a rectangle with external width w the difference is 2w(L+B)+4w². The extra square term accounts for the corners.|A 2 m path around a 20 by 10 m garden adds 24×14−200 = 136 m². Perimeter times width gives only 120 and misses 16 at the corners.
Cutting and joining solids|For a scale factor k, lengths change by k, areas by k² and volumes by k³. When solids join, subtract twice the common face from the sum of their total areas because neither copy remains visible.|A cone cut at one third of its height from the apex loses 1/27 of its volume, but its new circular face is 1/9 the original base area.
Grouped median|Use cumulative frequencies to locate N/2. Subtract the count strictly before that class, divide by the class frequency, then move that fraction of a class width from its lower boundary.|If N=60 and the 20–30 class takes the total from 24 to 39, the median is 20+10(30−24)/15=24. This assumes uniform spread within the class.
Exactly one versus at least one|For independent successes p and q, exactly one has probability p(1−q)+(1−p)q. At least one also includes pq. Conditional probability divides the favourable part by the allowed total.|For two fair coins the outcomes HH, HT, TH, TT are equally likely. Given at least one head, only three remain. Exactly one head now has chance 2/3, rather than 1/2.
Weighted rates|Write a numerator and denominator for every rate. Add counts first. An average of percentages is valid for an overall rate only with appropriate weights or equal bases.|A centre passes 90 of 100 and another 120 of 200. The pooled rate is 210/300=70%. A simple average of 90% and 60% gives the smaller centre too much influence.`.split('\n')
const examLinks=['https://cdn.testbook.com/1743169754866-SSC%20CGL%202024%20PYP%20Maths%20Difficult%20Questions.pdf/1743169756.pdf','https://download.oliveboard.in/pdf/SSC-CGL-Tier-2-Paper-1-18th-January-2025.pdf','https://www.kiranprepare.com/SSC-Maths-Chapterwise-%26-Typewise-PYQs-Eduquity-Pattern-Ready-with-Smart-Solutions-PYQs-%2B-SSC-All-Time-Hit-%26-Test-Yourself-Total-7500%2B-Questions-%28English-Medium%29-%286012%29/ebook-details?bookId=46359&preview=true&publisher=Kiran-Institute-of-Career-Excellence&siteName=kiranprepare','https://ebooks.ssccglpinnacle.com/view-all']
const readExternal=(url,t)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(t)+' ↗</a>'
const filmLink=i=>readExternal('https://www.youtube.com/watch?v='+examFilms[i][0],examFilms[i][1])
const examCases=paperRows.map((row,index)=>{
 const [mid,q,...rest]=row.split('|'),modelId=Number(mid),e=rest.pop(),ref=index<25?'Testbook · difficult maths Q'+(index+1):index<55?'Oliveboard · 18 Jan 2025 Q'+(index-24):'Stepwise · extension'
 return {index,modelId,ref,q,opts:rest,a:rest[0],e:e+'\n\nRelated skill · '+ref+'. This is an original Stepwise exercise.',s:0,i:models[modelId].chapter.i,k:'deep.'+index}
})
const paperJump=()=>mathButton('Exam practice & past papers →',999,'primary')
function runExamSet(lo,hi,timed=false,chapter=-1,errors=false){
 const log=currentLog()
 let q=examCases.slice(lo,hi).filter(x=>(chapter<0||models[x.modelId].chapter.idx===chapter)&&(!errors||log.get(key(x))?.ok===false))
 if(!q.length)return alert('No mistakes to review yet. Submit a set first.')
 let mains=lo===25&&hi===55
 mathRun={id:999,timed,help:false}
 start('Stepwise · '+(timed?(mains?'Tier II':'Tier I')+' maths mock':'exam practice'),[{q:timed?shuffle(q):q,min:timed?(mains?30:15):0}],mains?3:2,mains?1:0.5,null,false)
}
function chapterExam(c){
 let [heading,method,example]=deepTips[c.idx].split('|'),items=examCases.filter(x=>models[x.modelId].chapter===c)
 return '<div class="card"><small>CHAPTER WORKSHOP · '+esc(c.title)+'</small><h3>'+esc(heading)+'</h3><p>'+esc(method)+'</p><div class="focus">'+esc(example)+'</div><p>'+filmLink(c.idx)+'</p><div class="row">'+btn('Exam practice · '+items.length+' Q','runExamSet(0,60,false,'+c.idx+')','primary')+paperJump()+'</div><small>Chapter-level video and problems. These may combine several models.</small></div>'
}
function bookGrade(){
 const clean=id=>$(id).value.toUpperCase().replace(/[\s,]/g,'').replace(/[ABCD]/g,c=>String('ABCD'.indexOf(c)+1))
 let a=clean('bookAttempt'),k=clean('bookKey'),m=$('bookTier').value==='2',out=$('bookReport')
 if(!/^[1-4-]{1,300}$/.test(a)||!/^[1-4]+$/.test(k)||a.length!==k.length){out.textContent='Use one choice per question. Include a dash for every skip. The key must have the same length and no skips.';return}
 let correct=0,skips=0,review=[]
 for(let i=0;i<k.length;i++){if(a[i]===k[i])correct++;else{if(a[i]==='-')skips++;review.push('Q'+(i+1)+' · '+a[i]+' → '+k[i])}}
 let bad=k.length-correct-skips
 out.textContent=correct+' right · '+bad+' wrong · '+skips+' skipped. Score '+(correct*(m?3:2)-bad*(m?1:0.5))+' / '+k.length*(m?3:2)+'. '+(review.length?'Review in book order, counting from 1. '+review.join('   '):'All correct.')
}
function examCentre(){
 let log=currentLog(),attempts=examCases.filter(x=>log.has(key(x))),right=attempts.filter(x=>log.get(key(x)).ok)
 return mathButton('← Maths by model',0)+'<h1>Exam practice & past papers</h1><p>Try the questions before watching the solutions. These two fixed maths sets follow the skills in the linked papers. Stepwise uses its own wording, values, options and explanations. The original PDFs may show answers.</p><div class="focus">'+attempts.length+' / 60 attempted · '+right.length+' correct on latest attempt '+btn('Retry mistakes','runExamSet(0,60,false,-1,true)')+'</div>'+
 [['Tier I · Difficult maths','Testbook · SSC CGL 2024 difficult maths, Q1–25','25 questions · 15 min · +2 / −0.5',0,25,'Track which quantity stays fixed. Watch for multiple percentage bases, pipes that shut early and unnecessary chart data.'],['Tier II · Mathematical abilities','Oliveboard · SSC CGL Tier II, 18 January 2025, Q1–30','30 questions · 30 min · +3 / −1',25,55,'Check for equal lengths, conjugate factors and conditional sample spaces before expanding an equation.']].map(([title,src,meta,a,b,tip],j)=>'<div class="card"><h2>'+title+'</h2><b>'+meta+'</b><p>'+tip+'</p><div class="row">'+btn('Start timed mock','runExamSet('+a+','+b+',true)','primary')+btn('Untimed practice','runExamSet('+a+','+b+')')+'</div><p>'+readExternal(examLinks[j],src)+'</p><details><summary>Study by source question number</summary><small>Numbers refer to related questions in the source. Open a parallel exercise below.</small>'+examCases.slice(a,b).map((x,k)=>'<p>'+btn('Q'+(k+1)+' · '+esc(mathName(x.modelId)),'runExamSet('+x.index+','+(x.index+1)+')')+'</p>').join('')+'</details></div>').join('')+
 '<small>Timers are practice targets. The same exercises appear in chapter practice and the timed sets. Repeating them tests recall, so use an unseen paper to judge readiness.</small><p>'+btn('Extra challenges · 5 Q','runExamSet(55,60)')+'</p>'+
 '<div class="card"><h2>Kiran & Pinnacle practice</h2><p>'+readExternal('https://www.kiranprepare.com/SSC%2BCGL%2BTier-2%2BComplete%2BMock%2BTest%2BFree/ebook-details?bookId=72386&siteName=kiranprepare','Kiran · Tier II complete mock, Try for Free')+'<br>'+readExternal('https://testportal.ssccglpinnacle.com/','Pinnacle · test portal')+'<br>'+readExternal('https://ssccglpinnacle.com/admin/pdfs/SSC%20Math%205000%20MCQ%20TCS%20preview5.pdf','Pinnacle · geometry solutions preview')+'</p><small>External sites may require an account or payment. Check the edition before matching question numbers.</small><h3>Book walkthroughs on YouTube</h3><p>'+readExternal('https://www.youtube.com/watch?v=4DIqqVWBMHo','Kiran · ratio and proportion, part 1')+'<br>'+readExternal('https://www.youtube.com/watch?v=QzJSbys50vM','Kiran · percentage, type VII')+'<br>'+readExternal('https://www.youtube.com/watch?v=VjIfPaBi82s','Pinnacle · ratio Q1–18, 5th edition')+'<br>'+readExternal('https://www.youtube.com/watch?v=NPLVjjPNdYs','Pinnacle · ratio and proportion, part 2')+'</p><h3>Score your own book questions</h3><p>'+readExternal(examLinks[2],'Kiran · chapterwise and typewise PYQs')+'<br>'+readExternal(examLinks[3],'Pinnacle · SSC Maths 6800 catalogue')+'</p><p>Use your own edition. Pick consecutive questions from one type in Kiran, then try unseen questions on the same concept in Pinnacle. Skip duplicates by checking the exam date and shift. The books are sold separately.</p><p>Enter A–D or 1–4 in order, with a dash for each skip. Enter the printed key after solving. Up to 300 answers. This check stays on this screen.</p><label>Marking <select id="bookTier"><option value="1">Tier I</option><option value="2">Tier II</option></select></label><p><label>Your choices <input id="bookAttempt" placeholder="A C - B D"></label></p><p><label>Book answer key <input id="bookKey" placeholder="A B A B D"></label></p>'+btn('Check book answers','bookGrade()','primary')+'<p id="bookReport" aria-live="polite"></p></div>'+
 '<div class="card"><h2>Exam walkthroughs</h2><p>Pause before the calculation. Write the first equation and identify the quantity used as the denominator. Compare after solving.</p>'+[28,26,27,29].map(i=>'<p>'+filmLink(i)+'</p>').join('')+'</div><h2>Chapter workshops</h2>'+planSections.map(c=>'<p>'+mathButton(esc(c.title)+' · '+esc(deepTips[c.idx].split('|')[0]),-1-c.idx)+'</p>').join('')
}

// Indexed YouTube listings. Class tracks are ordered by chapter. Times are from public chapter markers.
const starterFilms=[["I1u3pM9g9o8","What Are Fractions? - Math Antics","mathantics"],["-zUmvpkhvW8","Math Antics - Intro To Exponents (aka Indices)","mathantics"],["B4zejSI8zho","Math Antics - Exponents and Square Roots","mathantics"],["2TGwzHqL_mU","Intro to fractions (Telugu)| Fractions and Decimals | 6th Class | Maths | Khan Academy","Khan Academy India Telugu"],["l5gYJK2YqbE","Intro to exponents (Telugu)| Exponents and Powers | 8th Class | Maths | Khan Academy","Khan Academy India Telugu"],["7Uzz4XxC9DM","Finding Square Root Value with Long Division Method | స్క్వేర్ రూట్ విలువ | Basic Maths Concepts","Nivas Info"],["V8e7G0jkyRg","Divide Fractions: Basics [Hindi] | Rational Numbers | Grade 8 | Maths | Khan Academy","Khan Academy India - Hindi medium"],["RyXtzG1tqZg","Intro to Exponents [Hindi] | Exponents | Grade 7 | Maths | Khan Academy","Khan Academy India - Hindi medium"],["KMFngeCmbzg","Square Root Algebra with Basics For #SSC_CGL_2019 (LESSON -16) In Hindi & English - By Pawan Rao","Maths with Pawan Rao"]]
const classTracks=[[[["jAbpPTpz2bQ","Surds and Indices - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams","CareerRide"]],[["ZuMJFleXmiw","Simplification - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams","CareerRide"]],[["jfoJBivWlnQ","Ratio and Proportion - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["rhSxQ4ieAYc","Averages - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["tJHl73PBnwY","Problems on Ages - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["OKSJDDAyqP0","Mixture and Alligation - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams","CareerRide"]],[["RWdNhJWwzSs","Percentage -  Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["T2odvmxqi1I","Profit and Loss - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["hn9TKnr8L_8","Partnership - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["jvRq87ZWzIk","Simple Interest - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"],["PbUZnzncmR4","Compound Interest - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams","CareerRide"]],[["KE7tQf9spPg","Time and Work - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["iohMfPzU8t8","Aptitude Made Easy – Problems on Pipes and Cistern– Part 1, Basics and Methods,Tricks","Jobs & Careers"],["mBtBD1N7ywQ","Pipes and Cisterns - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams","CareerRide"]],[["jzNxXm5twx4","Speed, Distance & Time - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"],["78b4Jn4rw44","Problems on Trains - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["-EdJ4kAW-j4","Boats and Streams - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams","CareerRide"]],[["vsBpWgNYjtQ","Problems on Numbers - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams","CareerRide"]],[["xyyejJYeILM","HCF and LCM - Shortcuts & Tricks for 2026 - 2027 Placement Tests, Job Interviews & Exams","CareerRide"]],[["TV9rQm15sWo","Algebra - Shortcuts & Tricks for 2026 Placement Tests, Jobs & Exams","CareerRide"]],[null,["m1OitPmkydY","Trig Identities","The Organic Chemistry Tutor"]],[["uRA-QqVI3ec","Height and Distance - Shortcuts & Tricks for Placement Tests, Job Interviews & Exams | Trigonometry","CareerRide"]],[["KtZai86htng","Geometry Introduction - Basic Overview - Review For SAT, ACT, EOC, Midterm Final Exam","The Organic Chemistry Tutor"]],[["PXnAKcBipKM","Coordinate Geometry, Basic Introduction, Practice Problems","The Organic Chemistry Tutor"]],[["xwqUyOT-cmU","Area & Perimeter - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams | Mensuration","CareerRide"]],[["2rp_-h6PnFo","Volume & Surface Area -Shortcuts & Tricks 2026 Placement Tests, Job Interviews & Exams | Mensuration","CareerRide"]],[["6Jrb4wEloCQ","Statistics - Shortcuts & Tricks for Placement Tests, Jobs & Exams","CareerRide"]],[["ximxxERGSUc","Probability - Shortcuts & Tricks for 2026 Placement Tests, Job Interviews & Exams","CareerRide"]],[["wLTYn8MVIrA","Line Graph & Table Data -Shortcuts & Tricks for Placement Tests, Jobs & Exams | Data Interpretation","CareerRide"]]],[[null],[null],[null,["YsNSmVs2Eqs","Ratio & Proportion Complete Marathon | తెలుగు | Full Chapter in One Shot | SSC RRB & All Govt Exams!","Jayanth Tutorials"]],[["OqPbwNqiH_o","AVERAGE | Complete Concept from Basic to Advance Level | All Latest Pattern Questions 2025","Chandan Logics - TELUGU"]],[["4Tecl-21Jlg","Problems on ages | AGES అర్థమేటిక్ ట్రిక్స్ Ages Problems Shortcut Tricks | Anil Nair Maths Tricks","Anil Nair Classes"]],[["2i9ZwJ_BLvo","MIXTURES – మిశ్రమాలు | Full Chapter in One Shot Basic to Advanced | AP & TG SI | SSC | RAILWAYS","Amrutha's Academy (Charan Sir)"],["zZNOeyXA7DY","Mixture & Replacement Complete Class | అన్ని Models ఒకే Video 🔥 | SSC CGL & Railway","SSC Telugu - Telugu Exams Prep"]],[null],[["bAaBcYjE_uo","Profit and Loss Complete Concept and Best Tricks In Telugu By Raj Sir","Rajkumar Maths"]],[["9-l-Pt9MuH0","Partnership Part - 1 I భాగస్వామ్యం I All Concepts and Tricks I For All Exams I Ramesh Sir","Ramesh Sir Maths Class"]],[["E-ZdGhGziFk","Complete Simple Interest & Compound Interest in One Video| Telugu | Maha Marathon |‪@JayanthTutorials‬","Jayanth Tutorials"]],[["fGySyuppoGE","Time And Work Concept & Tricks Part 1 | Time & Work తెలుగులో | Arithmetic Full Course | Day - 12","Competitive Exams India Telugu"]],[["SaGAwuT9R3w","🚰 Pipes & Cisterns – Part 1| Telugu | Basics & Introduction | Foundation Class | For All Govt Exams","Jayanth Tutorials"]],[["g1ORsCUAC-s","Complete Time Speed & Distance Marathon Class In Telugu | SSC RRB UPSC BANKS & For All Govt Exams ✅","Jayanth Tutorials"]],[["ri5sKeRyCQk","Boats & Streams In Telugu | Maths For All Competitive Exams","Adda247 Telugu"]],[["1fbXsOB1Z_w","తెలుగులో వివరణ | NUMBER SYSTEM COMPLETE CONCEPT BY RAJ SIR |","Rajkumar Maths"]],[null,["nRhQjnokcsA","LCM & HCF ALL LATEST PYQ'S WITH BEST SHORT TRICKS | USEFULL FOR SSC, RRB, BANK, POLICE & OTHER EXAMS","Chandan Logics - TELUGU"]],[null],[null,["egY5Ecfw7aM","🔥 TRIGONOMETRY  CLASS -1 (Basic Identities) | Quant 2.0 | SSC CGL, GD, CPO, CHSL Railway Exams |","SSC Telugu - Telugu Exams Prep"],["RZpydLEUwZY","🔥TRIGONOMETRY | CLASS -2 (Basic Identities) | Quant 2.0 | SSC CGL, GD, CPO, CHSL Railway Exams |","SSC Telugu - Telugu Exams Prep"]],[["0RkrK6FISuM","Intro to heights and distances (Telugu) | Trigonometry | 10th class | Maths | Khan Academy","Khan Academy India Telugu"],null],[["7X4WVo4k884","🔥Geometry Made Super Easy | Lines & Angles Full Class by KK Sir | SSC, RRB & All Competitive Exams","Focus40 Academy"],["So3SH4HIpaE","Class - 5 | Triangle Part - 1 | Complete Geometry for free in Telugu | SSC Telugu","SSC Telugu - Telugu Exams Prep"],["Rfv_QeeI0gg","Class - 18 | Centers of Triangle - 1 | Complete Geometry for free in Telugu | SSC Telugu","SSC Telugu - Telugu Exams Prep"]],[null],[null,["uHMPFc-0a40","2d Mensuration - Circle Concept + Shortcut Tricks In Telugu | Mensuration Explained By Anil Nair","Anil Nair Classes"]],[null,["VMFti_irrq4","MENSURATION 3D | EXPLANATION OF COMPLETE CONCEPT OF CYLINDER IN MENSURATION 3D | ADDA247 TELUGU","Adda247 Telugu"]],[null],[null],[["oVOEA3BX4Uk","Data Interpretation Part - 1 I దత్తాంశ విశ్లేషణ I All useful concepts along with tips & Tricks","Ramesh Sir Maths Class"]]],[[["GDxc40-XtX8","Surds and Indices (Part 1) For SSC CGL Tier 1 and Tier 2 and BANK PO","e1 coaching center"],["TsehkbZNbxs","Surds and Indices (Part 2) For SSC CGL Tier 1 and Tier 2 and BANK PO","Bhutesh Sir Maths (e1 coaching)"]],[["-AmxoCo9egk","Simplification for SSC CGL Tier 1 and Tier 2 and all competitive exams","Bhutesh Sir Maths (e1 coaching)"]],[["VX_7DGezc0s","Ratio and proportion (Part-1) for SSC CGL, Bank PO,  RRB NTPC, Group D, CHSL, CPO Tier 1 and tier 2","e1 coaching center (Bhutesh Sir Maths)"],["IvnQsG9HuQM","Ratio and proportion (Part-2) for SSC CGL, Bank PO,  RRB NTPC, Group D, CHSL, CPO Tier 1 and tier 2","e1 coaching center (Bhutesh Sir Maths)"],["QXBdlEcApO4","Ratio and proportion (Part-3) for SSC CGL, Bank PO,  RRB NTPC, Group D, CHSL, CPO Tier 1 and tier 2","e1 coaching center"]],[["O4rkXanBNp8","Average || LIVE SESSION || for SSC CGL, Bank po and all competitive exams","Bhutesh Sir Maths (e1 coaching)"]],[["rt-jOy6ELu8","Problems on Ages | CGL Tier-1, 2025 | Complete FREE Classes | Mathematics | Drishti SSC","SSC Exams by Drishti IAS"]],[["dMQoloYC2WQ","Mixture & Alligation Complete One Shot 2026 | Basic to Advanced | TCS + Eduquity Pattern","Maths Mania"]],[["G2d7bD09spE","Percentage for SSC CGL Tier 1 and Tier 2 , Bank PO and all competitive exams Shortcut tricks Part 1","Bhutesh Sir Maths (e1 coaching)"]],[["_67LnO46iU0","Profit and Loss (Part 1) for SSC CGL, CHSL, RRB NTPC, Group D, CPO Tier 1 and Tier 2, Bank PO","e1 coaching center (Bhutesh Sir Maths)"],["fHgAOc7cd7c","Profit and Loss (Part 2) for SSC CGL, CHSL, RRB NTPC, Group D, CPO Tier 1 and Tier 2, Bank PO","e1 coaching center (Bhutesh Sir Maths)"],["yNpaUFdl8Cw","Discount (बट्टा) : Basic Concepts + 4 IMP Types 🔥 by Aditya Ranjan Sir Maths | Profit and Loss","Maths WIZARD Aditya Ranjan"]],[["fxy9Iy0Rv-I","Partnership (साझेदारी) : Basic Concept + Typewise Questions 🔥 by Aditya Ranjan Sir Maths","Maths WIZARD Aditya Ranjan"]],[["i-D_BEIV64E","SIMPLE INTEREST (SI) ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC","PARMAR SSC"],["zgxufJt-lvw","Compound Interest For SSC CGL, CHSL, Railway Group d, Bank PO, MTS, CDS","e1 coaching center (Bhutesh Sir Maths)"]],[["Aykuz2qVoyA","TIME AND WORK ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC","PARMAR SSC"]],[["LrAodonNQqA","Pipe and Cistern | Important Concepts and Tricks | Pipe & Cistern SSC CGL One Shot by Abhinay Sharma","SSC - Abhinay Maths"]],[["LKLLCqsWpIo","TIME AND DISTANCE | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC","PARMAR SSC"]],[["vntJDZkjYB0","BOAT AND STREAMS | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC","PARMAR SSC"]],[["YrQe3_YbCqg","Number system || LIVE SESSION | Part-1|| for SSC CGL, RRB NTPC, Group D, Bank PO","Bhutesh Sir Maths (e1 coaching)"]],[["XmTK-baxOKg","HCF and LCM - Part 1 || HCF LCM for SSC CGL, CHSL, CPO, BANK PO and state exams (Hindi and English)","Bhutesh Sir Maths (e1 coaching)"]],[["TIpIV7AmjzI","Algebra | SSC Exams 2027 | Prahar 4.0 Batch | SSC Maths Algebra Lecture 1 | By Aditya Ranjan Sir","Vidyagram"],["rl2tsSEPu-o","Complete Algebra for SSC CGL, CHSL, MTS, GD 2024 Tier 1 & Tier 2 || For competitive exams (Part - 1)","THE PUNDITS"]],[["nOH3AOZGExo","🚨 Trigonometry Part 1 | Daftar Series for SSC CGL 2026 | Aditya Ranjan Sir","Vidyagram"],["sLr56_CfQpg","Complete Trigonometry One Shot 🔥 | SSC 2026 | @bhutesh_sir × THE PUNDITS #ssc","THE PUNDITS"]],[["Im3GomYf7So","Height and Distances for SSC CGL Tier 1 and tier 2 and all competitive exams","e1 coaching center"]],[["i5tC2J_cSEg","GEOMETRY (TRIANGLE) ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC","PARMAR SSC"],["PUngRAlGje8","SSC MATHS FRB 2026 | GEOMETRY (QUADRILATERALS, POLYGONS, LINES & ANGLES) | BY BHUTESH SIR","PARMAR SSC"],["miEC2CUvAgc","GEOMETRY (CIRCLE) ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC","PARMAR SSC"]],[["zHK55N20jeA","Coordinate Geometry for SSC CGL Tier 1 and Tier 2 and all competitive exams (Part 1)","e1 coaching center (Bhutesh Sir Maths)"]],[["WCLg1y29NwE","Mensuration 2D |Area and perimeter| (Part 1) for SSC CGL Tier 1 and tier 2 and  Bank PO","Bhutesh Sir Maths (e1 coaching)"],["gJk1DrxgWCU","Mensuration 2D |Area and perimeter| (Part 2) for SSC CGL Tier 1 and tier 2 and  Bank PO","e1 coaching center (Bhutesh Sir Maths)"]],[["niG7WOooHcc","Mensuration 3D (क्षेत्रमिति) | All concepts and Formulas for SSC CGL, CHSL, CPO, MTS Aspirants","e1 coaching center (Bhutesh Sir Maths)"]],[["fz-Ldy6PaFc","COMPLETE  STATISTICS  / सांख्यिकी | 3 घंटे में खत्म 🔥 By Aditya Ranjan Sir","Vidyagram"]],[["t3N6qRNlyTU","Complete Probability for SSC CGL, CHSL, MTS, CPO, Railway exams","Bhutesh Sir Maths"]],[["BpKd7s6Sb0g","Data Interpretation (Part 1) for SSC CGL Tier 1 and tier 2, Bank PO and all competitive exams","e1 coaching center (Bhutesh Sir Maths)"]]]]
const workedClips={"4":["szlsHhWyN3g","Q119 | If 2A = 3B = 4C then A : B : C is | Ratio and Proportion","GRAVITY COACHING CENTRE"],"5":["szlsHhWyN3g","Q119 | If 2A = 3B = 4C then A : B : C is | Ratio and Proportion","GRAVITY COACHING CENTRE"],"7":["sgkVlt-d09o","Complete Fraction Increase Decrease Concept of Ratio in One Shot | SSC Railway & All Govt Exams","Maths Mania Concepts"],"9":["CiGP59JWv6o","Ratio and Proportion 🔥 | Third, Fourth & Mean Proportional | Cross Multiply Method | Shivam Sir","ScaleUp Selections"],"10":["3NnmeWdmx50","Find three numbers in ratio 1:2:3, so that sum of their squares is equal to 224 | Maths | Ratios","Solve Maths with Ease"],"11":["Gp6kCLgbYpo","Direct and Inverse Variation Explained Step by Step | Algebra 1 Word Problems","MathByTV"],"13":["_7JjWOF-JA8","The ratio of present ages of Ajay and Vijay is 2:3:4 years ago the rat...? (#SSCCGL Maths Questions)","Undoubt"],"15":["xnAl-gAbIkI","CAT/SSC TIER 2/Bank PO advanced ratio question.Income = Exp + Saving","Kamal Hitesh Bajaj Aptitude"],"16":["w4hMxpNpbcc","Class-10- Linear Equations in two Variables- Applications-RATIO OF INCOME  EXPENDITURE AND SAVING","CHITRANG MATHS CLASSES"],"18":["7ZIAtoPmE3U","Some amount of money has to be distributed among A, B and C in the ratio 9:8:6 but by mistake it...","Doubtnut"],"19":["Aq2lXpEhCT0","Q79. If Rs 7,800 is to be divided between A, B and C in the ratio ....? (#SSCCGL Maths Questions)","Undoubt"],"22":["w9QpgBuawlw","How To Work Out The Missing Number If You Are Given The Mean.","Maths Mark"],"23":["E-GClQSNahA","Averages | Questions 1 to 3 | LOD 2 | Quantitative Aptitude | Cat | Arun Sharma","Great Minds"],"24":["8zeT6LYvg3k","Q84. Average of all even numbers between 104 and 148 is __________. (#SSCCGL Maths Questions)","Undoubt"],"27":["LsyxClzu4D8","Average Calculative Questions with Quick Approach - Missing Average - AMIYA SIR","AzuCATion : CAT Prep By Amiya Sir"],"29":["zAcoplN5ARU","Q22-There were 42 students in a hostel. If the number of students increases by 7, the expenses of...","MockoPedia"],"31":["ycwlX-f8n4Y","Averages for SSC CGL (Part 02) | Maths for SSC CGL Full Course | OpenCourse","The Concept Tree"],"32":["8i5hIclfFiU","CAT Preparation - Averages Question 1","2IIM CAT Preparation"],"33":["fcQESMxWdQ8","AVERAGE | Best Trick to find correct average from wrong average 🔥 By Gagan Pratap Sir #ssc #railw...","SelectionWay Maths"],"34":["FXFv9ZJAzrs","Average || Alligation method || औसत मिश्रण विधि Part - 3","Target Naukri"],"35":["RjoejaA1F-E","The average of 9 numbers is 15. If the average of the first five numbers is 13 and the","Exampix"],"36":["u1OzWJh8Y6g","Alligations and Mixtures | Advanced Example - 10 | TalentSprint Aptitude Prep","TalentSprint Aptitude Prep"],"39":["gwoGN15_B6o","Aptitude Day 13 | Mixture & Alligation | Milk & Water Problem | Easy Shortcut | Pathway Brain IQ","Pathway Brain IQ"],"41":["1M0mni378K8","Mixture and Allegation - Easy Level - Explained using animation","VERANDA RACE - BANK"],"44":["PwT6Y6PZi5E","Equations with percentages  - pre-algebra lesson","Math Mammoth"],"46":["J-Alrfs-S_g","Solving Percentage Word Problems - 6.RP.A.3c","MooMooMath and Science"],"48":["pi5mwe97HN8","Percentage Comparison Trick | A is R% More Than B | SSC CGL CHSL Maths 2026","Learnwithkanika"],"50":["8HEbUpyrklw","If the numerator of a fraction is increased by 25% and denominator decreased by 20%, the new.. 👇","IMPETUS GURUKUL"],"53":["Nc-NsYqHOj4","🔥 25% Increase in Length, Breadth & Height = 95.31% Volume Increase? 😱 | SSC CGL PYQ Maths Trick #yt","Focus40 Academy"],"54":["9WCzBjXnS9A","Word Problem: Percentage Decrease (Neco 2021 OBJ) Question 7","Tambuwal Maths Class"],"58":["w4hMxpNpbcc","Class-10- Linear Equations in two Variables- Applications-RATIO OF INCOME  EXPENDITURE AND SAVING","CHITRANG MATHS CLASSES"],"60":["Se9pSJxyxVg","PERCENTAGE(प्रतिशतता): Pass/Fail concept with Venn Diagram (Union & Intersection) #ssc #cgl","EDUCARE CENTER"],"65":["NweqJoQZQLg","WEIGHTED AVERAGE - SOLVED EXERCISES","Saber Matemática"],"66":["oCjAZ-5gvTM","Concept of Profit and Loss - Part I - Concept of Cost Price and Selling Price - Basic Concepts Math","Math Solutions Foundation"],"67":["X-gUc8Qmf1U","Concept 3 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2024","1EQ"],"68":["ku79Moo-qmY","Find Selling Price when Cost Price and Profit%/Loss % are Given | Profit & Loss Basics","Education Wiz"],"69":["7-fmguTFM8Q","A sold an article to B at 20% profit and B sold to C at 15% loss","Revo Classes"],"71":["nIgMf_872UU","The cost price of 20 articles is the same as the selling price of x articles. If the profit is 2...","Doubtnut"],"72":["SrQ2lXwhJ1k","By selling 55 articles, A shopkeeper makes a profit equal to selling price of 11 articles Find gain%","ICSE PRUDENCE COACHING"],"73":["S6yqhXoshqI","Loss equal to the cost price of 5 balls on selling 17 balls for 720 rupees","SAHNI MATHS"],"74":["YlNQNkkNwvo","Concept 12 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2024","1EQ"],"75":["4w6JVf7ffDw","Concept 13 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2024","1EQ"],"76":["RvN3jy9Dr9s","Concept 15 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2024","1EQ"],"77":["90LTCGooovk","A shop owner has 120 articles each of the same cost price. He sells 25% of them at a profit of 25%,","The Ankit Journey"],"78":["EphXGXTmUM4","Concept 16 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2024","1EQ"],"80":["YugQFD0gRkI","Concept 18 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2023","1EQ"],"82":["fxMPw6m-Z64","During a sale 50% of the goods are sold at 45% profit, 30% of the remaining goods are sold at 27%","Maths by Arpit"],"83":["3mJFT9NpAC4","By selling an article at 𝟒/𝟏𝟒 of its actual selling price, Akash incurs a loss of 30%. If he sells","Quick witted math"],"84":["oCjAZ-5gvTM","Concept of Profit and Loss - Part I - Concept of Cost Price and Selling Price - Basic Concepts Math","Math Solutions Foundation"],"85":["188Lrp3OO1s","A shopkeeper sold an article for Rs. 540 at some profit. Had he sold it for Rs. 470, then there ...","Doubtnut"],"86":["iNESWDbkdrM","If the selling price is tripled and cost price doubled ...................?(#SSCCGL Maths Questions)","Undoubt"],"87":["YugQFD0gRkI","Concept 18 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2023","1EQ"],"88":["4w6JVf7ffDw","Concept 13 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2024","1EQ"],"90":["YJMY-RyB0BY","Mark-up & Discount: Cost, Marked Price & Selling Price | SSC CGL Quantitative Aptitude | Lesson 2","Abhyas SSC CGL"],"91":["_o3LxVlfAG8","यही है वो सवाल Successive Discount || Discount by Gagan Pratap sir #mathsshorts #ssc #chsl #cgl #mts","Maths Concept King"],"94":["EphXGXTmUM4","Concept 16 | Profit & Loss | 1EQ SSC Maths Complete Revision Book | SSC CGL CHSL CPO GD MTS 2024","1EQ"],"95":["l8suvc5GwDA","Partnership (साझेदारी) | Partnership Basic To Advance | Bank Foundation 2026 | Quant By Shantanu Sir","Adda247 Bank Exams"],"96":["l8suvc5GwDA","Partnership (साझेदारी) | Partnership Basic To Advance | Bank Foundation 2026 | Quant By Shantanu Sir","Adda247 Bank Exams"],"97":["ug7wk7Kh9Kg","A and B enter into a partnership with capital in the ratio 5 : 6. After 4 months, A withdraws 1...","Doubtnut"],"98":["PnNMe0ycabs","A and B started a partnership business investing in the ratio of ........? (#SSCCGL Maths Questions)","Undoubt"],"99":["onh3iwqrq6Q","Q19-A and B invested in the ratio 5 : 3 in a business. If 10% of the total profit goes to cha......","MockoPedia"],"100":["1blYBFflEiI","#5 Partnership Problems👉Very IMP 4 Exam || Profit Percent is given & Investment /Time period asked","Aptitude360"],"101":["L3BPlVeqIfI","WORKING & SLEEPING PARTNERS|COMPLETE PARTNERSHIP for SSC CGL/CHSL/BANK PO/CLERK Part3","SSC Maths by I.G Tutorials"],"103":["pv60voLJpgI","Simple interest on a certain amount is (9)/(16) of the principal.If the numbers representing the...","Doubtnut"],"104":["O4pkXMnHqA0","The rate of interest for the first 2 years is 6% p.a, for next 3 years is 10% p.a, and for the p...","Doubtnut"],"106":["xnQzT5Z_LFY","simple interest Questions based on the difference and equality of Simple interest ,SI PEN FREE TRICK","PEN FREE MATHS WITH SANDEEP SIR"],"107":["5wB5Fsajx8g","SI Important type when interest is equal and time is different and rate is same","Kamal Hitesh Bajaj Aptitude"],"108":["NZUL-7RWZQA","A sum of money at simple interest doubles itself in 5 years 6 months . In how much time will it ...","Doubtnut"],"109":["ipgEL6F9Acg","Simple Interest Formula I = PRT | Solve Word Problems | Examples | Eat Pi","Eat Pi"],"110":["xeTCfC97Q4c","A certain sum was invested at simple interest. The amount it grew to in five years,","praveshsirclases"],"113":["JhZfWVmT_k8","Compound Interest Formula | Periodic and Continuous Compounding","Understand The Math"],"114":["uIFO6Rm2ztU","If compound interest received on a certain amount in the 2...............? (#SSCCGL Maths Questions)","Undoubt"],"117":["rzG7osQPNOA","A sum of money was invested for 3 years, interest being compounded annually. The rates for succe...","Doubtnut"],"118":["7Bp-rvUPLH4","Difference Of Simple And Compound Interest Of Two And Three Years By Abhinay Sharma | Abhinay Maths","Abhinay Maths"],"119":["1ZYO5fQ-5mU","Vinay invested a total of ₹25,000, part of it at simple interest and the rest at compound interest.","ssc maths by sanjay"],"121":["HMykmQ6zYLU","CI INSTALLMENT (चक्रवृद्धि ब्याज की किस्तें) | SSC CGL 2026| MATHS CONCEPT SERIES BY BHUTESH SIR","PARMAR CLIPS"],"122":["TeqYYRpI750","Ashish has ₹1617 with him. He divided it amongst his sons Arun and Mahesh and asked","MKB ONLINE GURUKUL"],"124":["yl3y0wAI7j0","Time and Work by RAJA SIR : Best Method, Concept, Approach to Solve Time and Work Questions","NEON CLASSES"],"125":["1ltthGqcOsQ","Algebra 1 Practice - Work Word Problems","Math Teacher GOAT"],"127":["bWh_kA1Z3sM","Men and women question | Men and women question | Time and Work","Focus Naukri"],"128":["DpWaKihdfMI","A and B can finish a piece of work in 16 days and 12 days respectively. A started the work and work","cbsemathsbyanurag"],"129":["sDqwihcYIH8","🔥(Part - 1) Complete TIME AND WORK ONE SHOT |  | SSC CGL,CHSL | Viren Sir","Viren Sir Maths - Unlocked SSC"],"131":["yl3y0wAI7j0","Time and Work by RAJA SIR : Best Method, Concept, Approach to Solve Time and Work Questions","NEON CLASSES"],"134":["SE4ugqeGFXw","Time and Work | Basic Model  6 - Distribution of Wages | Quantitative Aptitude | TalentSprint","TalentSprint Aptitude Prep"],"135":["i7ewhN7ies0","Pipes and Cisterns  Part-03 (31-44)  -Dr. R.S. Aggarwal","Math Helpline"],"136":["QvfMfd92HP4","Pipes and Cistern Questions with Leak | Bank Exam Arithmetic | IBPS PO, SBI Clerk | Tarun Sir","Whiteboard classes"],"137":["QvfMfd92HP4","Pipes and Cistern Questions with Leak | Bank Exam Arithmetic | IBPS PO, SBI Clerk | Tarun Sir","Whiteboard classes"],"138":["1jVj_FnZBds","एक टंकी दो पाइपों द्वारा स्वतंत्र रूप से 8 मिनट और 10 मिनट में भरी जा सकती है दोनों पाइपों को एक साथ","Quick witted math"],"139":["T-QE4_q8_T0","#6 Time, Speed & Distance || Distance is Constant - How to deal with such problems | SOLVE in 10 SEC","Aptitude360"],"141":["A71oklOOEJc","TIME, SPEED & DISTANCE – Solve Without Equations! | Shortcut Tricks | SSC CGL 2026","Parcham Classes"],"143":["YNor0aQxy7U","When two trains are moving in same direction and opposite directions | Train related problems |","Gyandarshan Knowledge Points"],"144":["vlWF04qXmTQ","Train Problems on  Relative Speed | Type - 3 | రైలు సమస్యలు | Quantitative Aptitude | Nivas Info","Nivas Info"],"145":["KGhHD1S9DXs","Time after Meeting Special Question in Time, Speed and Distance","iQueDigital"],"148":["1fTK_VL2_xw","🔥 Policeman & Thief Chase Trick! Solve Time & Distance in 5 Seconds  SSC CGL, WBCS, RRB NTPC","ICSE PRUDENCE COACHING"],"149":["MQjxTxhmCFc","Two Trains Word Problem","mahalodotcom"],"150":["MIg624iyOIo","CIRCULAR RACE FOR SSC CGL 10+2 MTS RRB NTPC GROUP-D || DAY 1 || SPEED TIME DISTANCE BY SUBRATA SIR","COMPETITIVE EDGE Smart Learning"],"151":["6_uxNSxGzQk","In a 150-m race  if R gets a 5 metre head start then he would beat S by 35 metres #ssc phase 12","SSC Spartanz Malayalam"],"152":["oR-9WhTt9zA","Upstream Downstream 🚣 2026 Board, 5 Marks | Boat & Stream Speed | Class 10 Maths Step by Step","Fluence"],"153":["8T6G_cMITp4","Upstream and Downstream| Concept Clarification| Boats and Streams| Helpful in Competitive Exams","Nand Kishore Classes"],"157":["9nmvvnMVx0s","SSC Remainder Theorem (शेषफल प्रमेय) All Latest TCS Questions l CGL l CHSL l MTS l Selection Post","Clarity with Narendra"],"158":["waW8OLnT7Rs","Remainder Theorem for SSC CGL part-3|Complete Number system for SSC|Short Trick|Best Trick[IN HINDI]","SSC Maths by I.G Tutorials"],"161":["xnf2WWafzLI","Fermat's Little Theorem: Finding Remainder Problems for JEE","Expmaths"],"164":["CgkZs3DceHY","Power of Prime Number in a Factorial","Neso Academy"],"165":["i82jv7Zqanc","HCF & LCM Aptitude Tricks, Concept|HCF/LCM of Fractions & Decimals|Math Class By Chinmaya Sir Part-1","Chinmaya Panda"],"167":["szTyRwWsUSk","LCM tough question IIM ROHTAK/IIM INDORE/CAT/SSC CGL explained with basics and concepts.","Kamal Hitesh Bajaj Aptitude"],"171":["mHCK1ttrvDc","SSC CGL 2023 Maths Questions 03 — Algebraic Identities","Scoristo"],"175":["UD4gE52ozAo","Proving the Pythagorean Trig Identities (MathAngel369)","MathAngel369"],"178":["deCzbB-L6XU","Maxima and Minima Trigonometry SSC CGL 2021 | SSC CGL Maxima and Minima | Maxima Minima Tricks","The Concept Tree"],"180":["ZL2dzcve_PA","The angle of elevation of a tower from a point on the same level as the foot of the tower is 30°. On","padhai.Online"],"182":["4WInWCrG7Jo","Ex 6 The angles of depression of the top and the bottom of an 8 m tall building from the top of..","SREP Govinda Rao Classes"],"183":["xcxHucpAgRw","Two Poles Problem | 60° & 30° Elevations | Find Height & Distance #Trigonometry","Abhi Garg Classes"],"184":["VCqL6k5z-dY","The horizontal distance between two towers is 140 m | Height & Distance | Trigonometry | Class 10.","Disciple Nurture Point"],"191":["DlJaAcKx6jQ","Geometry #13, Appollunius Theorem, Concept & Questions for SSC, CAT, CDS","NEON CLASSES"],"193":["6tj6C23kaGY","How To Write the Congruent Parts of a Triangle - Congruent Triangles","Brian McLogan"],"194":["Ns7E4m3qyfA","Area Ratios of Triangles [Super Clear! High School Math I/A] ~Lesson~ Properties of Figures #3","超わかる！授業動画"],"197":["_HEF49sraFg","Proof: Trapezoid midsegment length | Geometry (FL B.E.S.T.) | Khan Academy","Khan Academy"],"199":["y1mL1oJPESw","Find the Diagonal of a Square from Area | Geometry","Wrath of Math"],"202":["j3VLbjsWdHo","Sine Or Cosine Rule? | Trigonometry | Maths | FuseSchool","FuseSchool - Global Education"],"204":["FZR1GJLRCfs","Number of Diagonals in a Polygon - Solved Exercises","Matemóvil"],"205":["ziwRumkePxI","How to Derive the Area of a Regular Hexagon | Geometry Explained","Math and Physics Learning Channel"],"207":["BFoNssYsZLQ","Two circles of radii 10 cm and 8 cm intersect each other, and the length of the common chord is ...","Doubtnut"],"208":["9JpWist1u1U","Theorem of the exterior angle of a triangle","Matemática no Papel"],"209":["cmEkvFvqxrQ","Geometry - Lesson 32 - On the intersection of triangle medians","Programa de Iniciação Cientifica da OBMEP"],"210":["hGWUq9SuSNM","Line drawn from centre perpendicular to chord bisects the chord (Hindi)","Khan Academy India"],"211":["Dur-Neg1Cz8","Let O be the centre of the circle and AB and CD are two parallel chords on the same side of the","Maths by Arpit"],"214":["Lj_b1Fn92HE","secant-secant and secant-tangent Power Theorems / 10.6B","Jeffrey Bannish"],"215":["aaWliFVj1eU","Circle Theorem Proof That The Opposite Angles In A Cyclic Quadrilateral Add Up To 180 Degrees.","Maths Mark"],"216":["JYGVruMn508","FIND THE INTERSECTION POINT OF TWO LINES","Mathematics with Juan"],"217":["JcmtxMKAlyo","Coordinate Geometry- Section Formula Derivation (Internally and Externally)","NMC-Normal Mathematics Clarification"],"222":["2M1_7UlBLJM","Use the Pythagorean Theorem to Find the Area of an Isosceles Triangle | Khan Academy","Khan Academy Brasil"],"224":["GXaAQmVPy88","1.2 AREA OF THE PARALLELOGRAM (TEXTBOOK)","rugamath"],"225":["3FManXv4mZM","Proof: Rhombus area half product of diagonal length | Quadrilaterals | Geometry | Khan Academy","Khan Academy"],"226":["LoY3RgJQeVI","A wire in the form of a circle of radius 3.5 m is bent in the form of a rectangle, whose length ...","Doubtnut"],"227":["0GKVoXubJpg","A wire, bent in the form of a square, encloses an area of 121 cm^2. If the same wire is bent in ...","Doubtnut"],"229":["9LlgG6l5eXU","Area of regular polygon given radius | Geometry (TX TEKS) | Khan Academy","Khan Academy"],"234":["g2aA5q7itcM","Surface area of a box (cuboid) (Hindi) | Class 8 (India) | Khan Academy","Khan Academy India"],"235":["c3lM-RQtkQc","Find the capacity of the tanks with the following internal dimensions. Express the capacity in cubic","Chavan Rahul eStudy circle"],"236":["WbdZAdY-3og","3D Geometry: Rectangular Prisms: Calculating the Length of Space Diagonals (8th Grade Math Lesson...","Yufid EDU"],"237":["JUgRPUSxoEc","Surface Area of a Cone | Math with Mr. J","Math with Mr. J"],"241":["ekP5L9CtvFw","A solid metal cylinder of 12 cm height and 7 cm radius is melted and recast into two cones in #ssc","Maths by Arpit"],"242":["FfiDWICuaqg","Cost of carpeting floor & painting four walls& rates are given Mensuration-Part 26 Brain Teasers- 5","Learn With Gizla"],"243":["PJ2eB1_7Fmo","Finding the volume of a hollow cylinder","GYAN KA SAGAR"],"244":["Axamc8kdH7g","How to Find Curved Surface Area of Frustum of a Cone","IMA Videos"],"247":["u5KGgLdQb1s","Fun with Volume | English | Cone and Cylinder Volume comparison with Sand","Arvind Gupta"],"248":["YajMm1IvZHQ","Find Radius of a Cylinder from Volume and Height | Geometry","Wrath of Math"],"249":["F5dr9AIbCKo","Volume of a hollow sphere is 11352/7... #Volumes #Mensuration L381","Maths Pulse"],"252":["ep_alSKZdZM","Find Coefficient of Variation | Statistics","Wrath of Math"],"256":["3NJ5Y655KtM","Karl Pearson's Coefficient of Skewness | CMA Foundation Paper 3 | Statistics Concept 17 | MPA","Masters Professional Academy | CMA Coaching"],"264":["eUYNeK60ql8","Multiplication Rule of Probability | Probability Theory, Intersection of Two Events","Wrath of Math"],"268":["dzwDTEej8MU","Order of Operations with Parentheses and Exponents | PEMDAS | Math with Mr. J","Math with Mr. J"],"270":["BNnhJ5vQlDw","Data Interpretation Table chart | Data Interpretation Tabulation","Raghav Maths"]}
const lessonMarkers={"6":[["jfoJBivWlnQ","23:09"]],"8":[["jfoJBivWlnQ","17:31"]],"9":[["jfoJBivWlnQ","16:16"]],"15":[["jfoJBivWlnQ","19:47"]],"17":[["jfoJBivWlnQ","55:58"]],"19":[["jfoJBivWlnQ","52:43"]],"20":[["jfoJBivWlnQ","31:23"]],"22":[["tJHl73PBnwY","16:09"]],"26":[["tJHl73PBnwY","11:54"]],"36":[["OKSJDDAyqP0","8:11"]],"37":[["OKSJDDAyqP0","24:46"]],"38":[["OKSJDDAyqP0","28:09"]],"39":[["OKSJDDAyqP0","31:17"]],"40":[["OKSJDDAyqP0","16:49"]],"41":[["OKSJDDAyqP0","33:12"]],"42":[["OKSJDDAyqP0","9:49"]],"43":[["RWdNhJWwzSs","9:08"]],"44":[["RWdNhJWwzSs","15:26"]],"46":[["RWdNhJWwzSs","42:42"]],"47":[["RWdNhJWwzSs","42:42"]],"48":[["RWdNhJWwzSs","16:44"]],"52":[["RWdNhJWwzSs","20:55"]],"54":[["RWdNhJWwzSs","34:39"]],"56":[["RWdNhJWwzSs","34:39"]],"59":[["RWdNhJWwzSs","43:42"]],"60":[["RWdNhJWwzSs","25:48"]],"61":[["RWdNhJWwzSs","37:39"]],"64":[["RWdNhJWwzSs","39:42"]],"66":[["T2odvmxqi1I","0:44"]],"67":[["T2odvmxqi1I","8:00"]],"69":[["T2odvmxqi1I","30:57"]],"70":[["T2odvmxqi1I","49:27"]],"75":[["T2odvmxqi1I","11:23"]],"79":[["T2odvmxqi1I","26:46"]],"81":[["T2odvmxqi1I","22:53"]],"82":[["T2odvmxqi1I","36:57"]],"85":[["T2odvmxqi1I","35:08"]],"88":[["T2odvmxqi1I","51:19"]],"90":[["T2odvmxqi1I","46:42"]],"93":[["T2odvmxqi1I","33:40"]],"105":[["jvRq87ZWzIk","24:21"],["jvRq87ZWzIk","17:41"]],"108":[["jvRq87ZWzIk","10:26"],["jvRq87ZWzIk","36:47"]],"111":[["PbUZnzncmR4","22:50"]],"112":[["PbUZnzncmR4","11:47"]],"114":[["PbUZnzncmR4","28:41"]],"115":[["PbUZnzncmR4","25:53"]],"118":[["jvRq87ZWzIk","29:32"],["PbUZnzncmR4","41:46"]],"123":[["KE7tQf9spPg","6:42"]],"124":[["KE7tQf9spPg","3:30"]],"125":[["KE7tQf9spPg","10:04"]],"126":[["KE7tQf9spPg","19:29"]],"127":[["KE7tQf9spPg","13:07"]],"128":[["KE7tQf9spPg","23:05"]],"131":[["KE7tQf9spPg","16:31"]],"132":[["KE7tQf9spPg","28:04"]],"139":[["jzNxXm5twx4","5:21"]],"141":[["jzNxXm5twx4","37:13"]],"142":[["78b4Jn4rw44","14:19"]],"143":[["78b4Jn4rw44","10:03"]],"144":[["78b4Jn4rw44","31:48"]],"145":[["jzNxXm5twx4","15:52"]],"146":[["jzNxXm5twx4","30:17"]],"147":[["78b4Jn4rw44","37:14"]],"148":[["jzNxXm5twx4","8:32"],["78b4Jn4rw44","28:15"]],"151":[["jzNxXm5twx4","12:47"]],"152":[["-EdJ4kAW-j4","11:27"]],"153":[["-EdJ4kAW-j4","5:59"]],"154":[["-EdJ4kAW-j4","18:31"]],"166":[["xyyejJYeILM","39:53"]],"167":[["xyyejJYeILM","30:20"]],"179":[["uRA-QqVI3ec","0:46"]],"180":[["uRA-QqVI3ec","15:15"]],"181":[["uRA-QqVI3ec","39:00"]],"200":[["xwqUyOT-cmU","9:43"]],"223":[["xwqUyOT-cmU","40:17"]],"233":[["xwqUyOT-cmU","30:57"]],"234":[["2rp_-h6PnFo","0:51"]],"235":[["2rp_-h6PnFo","10:47"]],"236":[["2rp_-h6PnFo","23:36"]],"239":[["2rp_-h6PnFo","8:51"]],"240":[["2rp_-h6PnFo","8:51"]],"241":[["2rp_-h6PnFo","44:20"]],"247":[["2rp_-h6PnFo","12:41"]],"260":[["ximxxERGSUc","44:04"]],"261":[["ximxxERGSUc","13:02"]],"263":[["ximxxERGSUc","55:24"]],"264":[["ximxxERGSUc","24:15"]],"267":[["jAbpPTpz2bQ","3:08"],["jAbpPTpz2bQ","11:14"]],"269":[["tJHl73PBnwY","23:11"]]}

const studyBlocks=[
 [[267,'Powers, roots and simplification','Rewrite roots as fractional powers. Check the sign before cancelling a square root.']],
 [[268,'Order of operations','Circle brackets, mark powers and work multiplication and division from left to right.']],
 [[5,'Build equivalent ratios','Start with one unit. Compare 2x = 3y with x/2 = y/3 and explain why the order changes.'],[11,'Link quantities and scale them','Match the shared term before joining ratios. Distinguish a fixed product from a fixed quotient.'],[16,'Translate money and age problems','Draw two columns. Label a separate multiplier for each ratio until the question connects them.'],[20,'Change and redistribution','Decide what stays fixed. Equal additions preserve the difference. Transfers preserve the total.']],
 [[25,'Turn means into totals','Write a count and a total for each group. Check whether the groups are equal in size.'],[30,'People joining, leaving and changing','Track changes to both the sum and the number of people. A replacement leaves the count unchanged.'],[35,'Overlaps, errors and limits','Mark repeated observations. For a maximum, make every other value as small as the conditions allow.']],
 [[269,'Age timelines','Draw one row per person and one column per date. Test the age gap in each column.']],
 [[38,'Concentration and alligation','Write the actual amount of the ingredient, then divide by the total liquid. Check the target lies between the strengths.'],[42,'Dilution, replacement and price','Which ingredient survives unchanged? For repeated removal, multiply the retained fractions instead of adding them.']],
 [[51,'Identify the base','Write the quantity that means 100% on a separate line. Reverse comparisons have a different base.'],[56,'Successive changes and fixed budgets','Multiply growth factors. If the budget is fixed, quantity follows the reciprocal price multiplier.'],[65,'Applications and changing populations','Separate eligible, participating and valid groups. Apply each percentage to the correct group.']],
 [[69,'Cost and sale price','Set cost to 100 only when the rate is measured on cost. Undo a gain by dividing by the multiplier.'],[75,'Compare article counts','Write total sales and total cost in one unit. Label whether the extra articles are valued at cost or selling price.'],[82,'Combine two transactions','Reconstruct both costs before averaging rates. Compare the equal-cost and equal-sale cases.'],[88,'Recover a missing price','Keep the original cost fixed while testing alternative offers. Convert bundles to price per article.'],[94,'Discounts and false weights','Follow marked price to invoice price, then compare the bill with the cost of what was actually delivered.']],
 [[98,'Capital multiplied by time','Draw a timeline at each entry, withdrawal and deposit. Add rupee-months across the intervals.'],[101,'Special payments and reverse calculations','Separate salary or reserve first. Divide only the balance, then check the total payout.']],
 [[110,'Simple interest','Start with one year of interest. Separate principal from amount before calculating a rate.'],[119,'Compound interest','Mark every compounding date. Convert both the rate and number of periods together.'],[122,'Instalments and future values','Move every payment to one comparison date. Count the periods for each separately.']],
 [[127,'Work rates and teams','Choose a job size divisible by the solo times. Convert days into units per day before adding.'],[132,'Changing teams and partial days','Split the timeline at each change. For alternating workers, check who starts the final cycle.'],[134,'Share wages by output','Multiply individual rates by time actually worked. Confirm that all shares add up to the wage pool.']],
 [[138,'Inlets, drains and closing times','Assign signed rates. Mark which pipes run in each interval before writing the balance.']],
 [[141,'Speed, time and distance','Write a distance and a time for every leg. Total distance divided by total time gives the average.'],[145,'Trains and meetings','Mark the front and back of each train. Compute relative speed and the full distance needed to clear.'],[151,'Stops, delayed starts and races','Draw the head start before comparing speeds. For circular tracks decide whether the endpoint counts.']],
 [[154,'Boat speed and current','Label downstream as boat plus current. Averaging both directions requires the same current speed.']],
 [[159,'Divisibility and remainders','Reduce each term before combining. List one complete last-digit cycle and test the zero remainder case.'],[164,'Sequences, factors and factorials','Separate the count of factors from the count of multiples. Include every extra copy inside higher powers.']],
 [[167,'Divisors and common multiples','Ask whether the unknown divides each given number or is divisible by them. Remove a shared remainder first.']],
 [[171,'Equations and identities','Write the unknown once where possible. Check a factorisation by multiplying back and substituting a small value.']],
 [[174,'Sides, angles and ratios','Mark the reference angle. Opposite and adjacent may switch, while the hypotenuse stays fixed.'],[178,'Identities, equations and bounds','Convert to sine and cosine. Mark every forbidden denominator before cancelling terms.']],
 [[181,'One tower and moving observers','Use height above eye level. Decide whether horizontal distances add or subtract.'],[184,'Two sight lines and two towers','Label a separate triangle for each sight line and identify the common segment.']],
 [[190,'Angle facts and triangle constraints','Mark equal sides and opposite angles. Check whether a right angle is given or has to be proved.'],[194,'Medians, similarity and area','Compare corresponding sides in the same order. Square the scale only for areas.'],[199,'Quadrilaterals','Mark what each diagonal bisects. Test each claim against a rectangle and a rhombus.'],[205,'Circles, triangles and polygons','Sketch the auxiliary line which exposes a familiar triangle. Record equal angles before calculating.'],[215,'Arcs, chords and tangents','Join the centre to chord midpoints or contact points. Distinguish an outside segment from an entire secant.']],
 [[220,'Points, lines and centres','Plot the endpoints first. Check that an internal division point lies between them and that reflected distances agree.']],
 [[225,'Triangle and quadrilateral areas','Draw the perpendicular height. If it is missing, recover it from a right triangle or use all three sides.'],[229,'Wire, perimeter and regular shapes','Identify the conserved length. Draw one central triangle to find the apothem.'],[233,'Circles, segments and borders','Shade the requested region. Subtract inner areas and count each corner once.']],
 [[236,'Boxes and capacity','Use one length unit before taking products. Distinguish a face diagonal from a space diagonal.'],[241,'Cones, spheres and recasting','Separate slant height from vertical height. Identify exposed faces and preserve volume when recasting.'],[249,'Composite and hollow solids','Sketch an axial section. Mark inner and outer dimensions and check whether the power should be two or three.']],
 [[250,'Central tendency','Sort the observations. Compare the observed mode with an empirical estimate.'],[257,'Spread, graphs and skewness','Write the units of each statistic. Read cumulative counts before finding a quartile or interpolating.']],
 [[261,'Count outcomes','Define one equally likely outcome. Check whether a complement is easier to count.'],[266,'Selection and conditional probability','Check whether order matters, whether items are replaced and what information changes the sample space.']],
 [[270,'Read, compare and interpret','Write the chart units and denominator. For a combined percentage, add counts before dividing.']]
]
const courseLang=()=>D.sub[0]??D.lang
function setCourseLang(l){D.sub[0]=l;filter=null;save();render()}
const courseNav=()=>mathButton('Video classes →',998,'primary')
const mediumButtons=()=>'<div class="row" style="margin:12px 0"><b>Class language</b>'+langs.map((l,i)=>btn(l,'setCourseLang('+i+')',courseLang()===i?'primary':'')).join('')+'</div>'
function courseTracks(c,l=courseLang()){
 return classTracks[l][c.idx].map(v=>{
 if(v)return v
 let match=planVideos.find(x=>x[0]===c.lo&&x[4]===languages[l]&&(x[1]>x[0]||c.lo>266))
 return [match[5].split('v=')[1],match[2],match[3]]
 })
}
const videoDone=k=>Boolean(D.classDone?.[k])
function checkClass(k){
 D.classDone??={};D.classDone[k]=!videoDone(k);save()
 let b=$('watch-'+k);if(b){b.textContent=videoDone(k)?'✓ Watched':'Mark watched';b.className=videoDone(k)?'on':''}
}
function loadClass(el,code,t){
 if(!/^[\w-]{11}$/.test(code))return
 let area=el.parentElement.nextElementSibling
 let open=area.childNodes.length
 document.querySelectorAll('.classPlayer').forEach(x=>{x.replaceChildren();x.previousElementSibling.firstElementChild.textContent='▶ Play here'})
 if(open)return
 let f=document.createElement('iframe')
 f.style='display:block;aspect-ratio:16/9;width:100%;border:0;border-radius:12px;margin-top:12px'
 f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
 f.title='YouTube lecture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin'
 f.src='https://www.youtube-nocookie.com/embed/'+code+'?start='+t+'&autoplay=1&rel=0'
 area.append(f);el.textContent='Close player'
}
function classCard([code,title,channel],label,time='',mark=false){
 let sec=time?time.split(':').reduce((n,x)=>60*n+Number(x),0):0
 let url='https://www.youtube.com/watch?v='+code+(sec?'&t='+sec+'s':'')
 return '<div style="border-top:1px solid var(--line);padding:15px 0;overflow-wrap:anywhere"><small>'+esc(label)+(time?' · Start at '+time:'')+'</small><div><strong>'+esc(title)+'</strong></div><small>'+esc(channel)+'</small><div class="row" style="margin-top:10px">'+btn('▶ Play here',"loadClass(this,'"+code+"',"+sec+")",'primary')+readExternal(url,'Open YouTube')+(mark?'<button id="watch-'+code+'" onclick="checkClass(\''+code+'\')" class="'+(videoDone(code)?'on':'')+'">'+(videoDone(code)?'✓ Watched':'Mark watched')+'</button>':'')+'</div><div class="classPlayer"></div></div>'
}
function moduleHeader(c){
 let tracks=courseTracks(c)
 return '<div class="card"><h2>1 · Watch the chapter class</h2>'+mediumButtons()+'<p>Watch these in order once. Return for a particular model when you need it.</p>'+tracks.map((v,i)=>classCard(v,'Class '+(i+1)+' of '+tracks.length+' · '+languages[courseLang()],'',true)).join('')+'<small>If the player is unavailable, use Open YouTube. Opening the player connects to YouTube. Watched status is manual and saved in this browser.</small></div>'
}
function modelClips(id){
 let list=[]
 for(let [code,t] of lessonMarkers[id]||[])list.push([[code,models[id].title+' · related example','CareerRide · English'],t])
 let old=planVideos.filter(x=>x[0]===id&&x[1]===id&&id<=266&&![164,204,210,216,217,222,237,244].includes(id)).map(x=>[[x[5].split('v=')[1],x[2],x[3]+' · '+x[4]],'',x[4]])
 let more=workedClips[id]
 if(more)list.push([more,''])
 list.push(...old)
 let pref=languages[courseLang()]
 return list.sort((a,b)=>Number(b[2]===pref)-Number(a[2]===pref))
}
function modelVideos(id){
 let c=models[id].chapter,step=studyBlocks[c.idx].find(b=>id<=b[0]),clips=modelClips(id)
 return '<div class="card"><small>MODEL '+(id-c.lo+1)+' OF '+c.list.length+' · '+esc(step[1])+'</small><h2>Watch & solve</h2><p>'+esc(step[2])+'</p>'+mediumButtons()+'<details><summary>Chapter classes · '+languages[courseLang()]+'</summary>'+courseTracks(c).map((v,i)=>classCard(v,'Class '+(i+1),'',true)).join('')+'</details><p>Focus on this method. Pause and write the first equation before the teacher solves it. The chapter menu above uses your chosen language. Individual examples below may use another language.</p>'+clips.map(([v,t],i)=>classCard(v,t?'Timed example':i?'Extra explanation':'Related lesson or problem',t)).join('')+'<small>Some clips cover the underlying method through a related problem. Timestamps come from published video descriptions. If playback fails, open YouTube.</small></div>'
}
function lessonCompleted(id){return Boolean(D.modelStudy?.[id])}
function completeModel(id,next){
 D.modelStudy??={};D.modelStudy[id]=next?true:!lessonCompleted(id);save()
 if(!next)return render()
 let c=models[id].chapter
 if(id<c.hi)go('Maths models',id+1)
 else {go('Maths models',-1-c.idx);$('endClass')?.scrollIntoView({block:'start'})}
}
function courseIndex(){
 let todo=planSections.find(c=>c.list.some(id=>!lessonCompleted(id)))||planSections[0],mid=todo.list.find(id=>!lessonCompleted(id))||todo.lo
 return '<h1>Maths video classes</h1><p>Follow the maths plan from the first lesson, or search by model number. Open a chapter, watch its classes once, then solve the models in order. Keep the exam review for last.</p>'+mediumButtons()+'<div class="focus"><small>'+mathOrder.filter(lessonCompleted).length+' / 270 study entries complete · saved on this browser</small><h2>'+esc(todo.title)+'</h2><div class="row">'+mathButton('Open chapter '+(todo.idx+1),-1-todo.idx,'primary')+mathButton('Continue · '+esc(mathName(mid)),mid)+'</div></div><div class="card"><label>Find a model　<input type="search" placeholder="6, election or chord" aria-label="Find a model" oninput="mathFind(this.value)"></label><div id="mathFound"></div></div><details class="card" open><summary>Before day 1 · arithmetic warm-up</summary>'+starterFilms.slice(3*courseLang(),3*courseLang()+3).map((v,i)=>classCard(v,['1 · Fractions','2 · Exponents','3 · Square roots'][i],'',true)).join('')+'</details>'+
 planSections.map((c,i)=>{
 let seq=courseTracks(c),n=seq.filter(x=>videoDone(x[0])).length
 return (i===0?'<h2>Arithmetic · Days 1–40</h2>':i===14?'<h2>Advanced maths · Days 41–85</h2>':i===25?'<h2>Data practice</h2>':'')+'<button class="tile" style="margin:10px 0;text-align:left;width:100%" onclick="go(\'Maths models\','+(-1-i)+')"><span class="tag">'+(i+1)+'</span><span style="min-width:0;overflow-wrap:anywhere"><strong>'+esc(c.title)+'</strong><small>'+esc(seq[0][2])+' · '+n+'/'+seq.length+' classes watched</small><small>'+(c.lo<=266?'M'+c.lo+'–'+c.hi:'Extra topic')+' · '+c.list.filter(lessonCompleted).length+'/'+c.list.length+' complete</small></span>›</button>'
 }).join('')+'<h2>Revision · Days 86–120</h2>'+paperJump()+'<p>External lectures are organised by their public titles and descriptions. Chapter classes follow your selected language. Individual examples may use a different language. Some models share a lesson.</p>'
}
function courseChapter(c){
 let last=currentLog(),blocks=studyBlocks[c.idx],after=planSections[c.idx+1]
 return courseNav()+'<h1>'+(c.idx+1)+' · '+esc(c.title)+'</h1>'+moduleHeader(c)+'<h2>2 · Work through the models</h2><p>Each model opens a video or a related example, notes and practice. Try five questions before moving on.</p><div class="row">'+['All models','Priority 1','Priority 2','Priority 3'].map((v,k)=>btn(v,'mathPriority='+k+';render()',k===mathPriority?'primary':'')).join('')+'</div>'+
 blocks.map(([end,name,tip],j)=>{
 let ids=c.list.filter(id=>id>(j?blocks[j-1][0]:0)&&id<=end&&(!mathPriority||priority(id)===mathPriority||c.lo===c.hi))
 if(!ids.length)return ''
 return '<div class="card"><small>STEP '+(j+1)+' / '+blocks.length+'</small><h3>'+esc(name)+'</h3><p>'+esc(tip)+'</p>'+ids.map(id=>{
 let r=mathProgress(id,last),t=lessonMarkers[id]?.[0]?.[1]
 return '<button class="tile" style="margin:7px 0;width:100%;text-align:left" onclick="go(\'Maths models\','+id+')">'+mathBadge(id)+'<span><strong>'+(lessonCompleted(id)?'✓ ':'')+esc(mathName(id))+'</strong><small>'+(t?'Video at '+t:'Related video')+' · '+(r.n?r.ok+'/'+r.n+' correct':'Notes & practice')+'</small></span>›</button>'
 }).join('')+'</div>'
 }).join('')+'<small>Priority only filters the list. Clear the filter to see every lesson.</small><h2 id="endClass" style="scroll-margin-top:90px">3 · Review and test yourself</h2>'+chapterExam(c)+mathActions(-1-c.idx)+'<div class="row">'+courseNav()+(after?mathButton('Next chapter · '+esc(after.title),-1-after.idx,'primary'):paperJump())+'</div>'
}

// YouTube listing dates. 0 English, 1 Telugu, 2 Hindi or bilingual, 3 unconfirmed.
const recentSources={
 "Ase66Bko1PM": [
  "2026-04-11",
  "Vidyagram",
  "Surds and Indices / घातांक एवं करणी | Class 13 | Daftar Series for SSC CGL 2026 | Aditya Ranjan Sir"
 ],
 "2h_HNlcmkJM": [
  "2026-07-02",
  "PARMAR RAILWAY",
  "SURDS AND INDICES (घातांक और करणी) | MATHS | RAILWAY PYQ SERIES BY BHUTESH SIR"
 ],
 "jdwpG_7QN2Q": [
  "2026-05-27",
  "Adda247 SSC Exams",
  "SSC CGL 2026 | SSC CGL Maths Classes | Surds and Indices One Shot | Day 4 | Maths By Pushpendra Sir"
 ],
 "rtT_Jj3LcZ8": [
  "2026-02-02",
  "SSC Testbook",
  "SSC Foundation 2026 | SSC Maths Foundation | Simplification for SSC Exams | Maths by Akshay Awasthi"
 ],
 "xCmXeF0yQ2Y": [
  "2026-06-04",
  "Parcham Classes",
  "Simplification Short Tricks Explained | VBODMAS, Surds & More | SSC CGL 2026"
 ],
 "vHC5OkvmPgI": [
  "2026-04-13",
  "Vidyagram",
  "Ratio / अनुपात | Class 14 | Daftar Series for SSC CGL 2026 | Maths By Aditya Ranjan Sir 🔥"
 ],
 "CWho6v0rTT8": [
  "2026-04-15",
  "Vidyagram",
  "Ratio / अनुपात | Class 15 | Daftar Series for SSC CGL 2026 | Maths By Aditya Ranjan Sir 🔥"
 ],
 "hNyBe8qTcZI": [
  "2026-10-30",
  "Adda247 SSC Exams",
  "Complete Ratio and Proportion | Maths Ratio & Proportion All Types Concepts for CGL, CHSL, CPO Exams"
 ],
 "GwPnGTU0sHc": [
  "2026-05-29",
  "Maths Mania",
  "Ratio and Proportion Full Chapter in One Video | SSC CGL 2026 | Basic to Advanced Level"
 ],
 "bDcKWgMEH5g": [
  "2026-09-04",
  "Abhishek Ojha Maths",
  "COMPLETE RATIO AND PROPORTION || By - Abhishek Ojha Sir || #ssc #ssccgl2026"
 ],
 "Xikf0JWkhRM": [
  "2026-04-27",
  "Vidyagram",
  "🔴Average / औसत | Class 19 | Daftar Series for SSC CGL 2026 | By Aditya Ranjan Sir🔥"
 ],
 "KJDu6qfvnPk": [
  "2026-09-25",
  "PARMAR SSC",
  "SSC CGL 2026 | AVERAGE QUESTIONS THAT SLOW YOU DOWN"
 ],
 "kefJGCQkZiQ": [
  "2026-06-25",
  "Maths Mania",
  "Complete Age Problems in One Shot 🔥 | SSC Railway Maths | TCS + Eduquity Pattern | Full Revision"
 ],
 "VPRC6yrKsyg": [
  "2026-07-15",
  "PARMAR SSC",
  "MIXTURE AND ALLIGATION ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "dMQoloYC2WQ": [
  "2026-06-05",
  "Maths Mania",
  "Mixture & Alligation Complete One Shot 2026 | Basic to Advanced | TCS + Eduquity Pattern"
 ],
 "Q_0Gzd-26ik": [
  "2026-03-31",
  "Vidyagram",
  "Percentage / प्रतिशत Part 01 | Class 06 | Daftar Series for SSC CGL 2026 | By Aditya Ranjan Sir 🔥"
 ],
 "MeNokhxarVE": [
  "2026-04-25",
  "PARMAR SSC",
  "PERCENTAGE ONE SHOT | SSC MATHS FRB SERIES | BY BHUTESH SIR | PARMAR SSC"
 ],
 "UKYZeoXpr_M": [
  "2026-04-03",
  "Maths Mania",
  "Complete Percentage in One Video 🎯 | Basic to Advanced All Types Covered | SSC  & All Govt. Exams"
 ],
 "YoyT3W4IH1s": [
  "2026-09-19",
  "Maths Mania",
  "Percentage Complete Chapter in One Video | Basics to Advanced | SSC Paid Foundation Batch Demo"
 ],
 "GdNPL1BviKU": [
  "2026-05-16",
  "PARMAR SSC",
  "PROFIT & LOSS ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "yjMYUyYMviI": [
  "2026-12-19",
  "Parcham Classes",
  "Complete Profit and Loss One Shot | Basics to Advance | Full Chapter Revision for SSC CGL"
 ],
 "5P4pv4NDzD8": [
  "2026-04-15",
  "Maths Mania",
  "Complete Discount in One Shot 🔥 | SSC CGL Maths | TCS + Eduquity Pattern | Full Revision"
 ],
 "3OeCwcanArA": [
  "2026-07-06",
  "Maths Mania",
  "Partnership Full Chapter in One Video | Basic to Advanced | SSC CGL 2026 | TCS + Eduquity Pattern"
 ],
 "Rw8kEuHCT0A": [
  "2026-07-24",
  "Toppers' Wisdom",
  "Partnership (साझेदारी) PYQ Final War 🔥 | SSC CGL 2026 Maths | 2025 Questions by Prashant Solank"
 ],
 "i-D_BEIV64E": [
  "2026-04-29",
  "PARMAR SSC",
  "SIMPLE INTEREST (SI) ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "lXqjrJ8CbXQ": [
  "2026-05-05",
  "PARMAR SSC",
  "COMPOUND INTEREST ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "cu0VY_Pv3XY": [
  "2026-09-10",
  "Parcham Classes",
  "Simple Interest and Compound Interest | Maths Tricks for SSC CGL 2026"
 ],
 "LyQZd-5TAaE": [
  "2026-05-11",
  "PARMAR SSC",
  "INSTALLMENT ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "Ph4odWxnhII": [
  "2026-09-24",
  "Vidyagram",
  "Time & Work, Pipe & Cistern, Work & Wages | SSC CGL/CHSL 2026 | Time & Work Class| Aditya Ranjan Sir"
 ],
 "Aykuz2qVoyA": [
  "2026-06-12",
  "PARMAR SSC",
  "TIME AND WORK ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "6xC84u6MmAA": [
  "2026-07-10",
  "Parcham Classes",
  "Time and Work | Complete Concepts , Tricks and PYQs | SSC CGL 2026"
 ],
 "r7DelbEaoII": [
  "2026-12-26",
  "Rojgar with Ankit",
  "Pipes and Cisterns By Dharmender Dagar Sir | All Govt. Exams 2027 | Basic to Advanced | Maths 2.0"
 ],
 "LKLLCqsWpIo": [
  "2026-07-31",
  "PARMAR SSC",
  "TIME AND DISTANCE | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "A71oklOOEJc": [
  "2026-07-24",
  "Parcham Classes",
  "TIME, SPEED & DISTANCE – Solve Without Equations! | Shortcut Tricks | SSC CGL 2026"
 ],
 "aBvUSlQahi8": [
  "2026-12-19",
  "EDUSPRINT ACADEMY",
  "SSC CGL 2026 Maths | Time & Distance + Trains | All 29 PYQs | Ram Sir"
 ],
 "HJmO7zYaSI8": [
  "2026-06-30",
  "AptiMaths",
  "🔥Time, Speed & Distance Zero to Pro | Quantitative Aptitude |Complete One Shot |SSC| Bank | Railway"
 ],
 "vntJDZkjYB0": [
  "2026-09-08",
  "PARMAR SSC",
  "BOAT AND STREAMS | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "o_Jjrd-O3hc": [
  "2026-08-06",
  "Parcham Classes",
  "Boats & Streams One Shot | Upstream, Downstream & Still Water Speed | SSC CGL 2026 Maths"
 ],
 "ju6rhlbWSXY": [
  "2026-03-21",
  "Vidyagram",
  "Number System / संख्या प्रणाली Class 01 | Daftar Series for SSC CGL 2026 | By Aditya Ranjan Sir 🔥"
 ],
 "uejLhaSB0tE": [
  "2026-03-23",
  "Vidyagram",
  "Number System / संख्या प्रणाली Class 02 | Daftar Series for SSC CGL 2026 | By Aditya Ranjan Sir 🔥"
 ],
 "xzGvCcDpNjM": [
  "2026-04-25",
  "Maths Mania",
  "Complete Number System in One Shot 🔥 | SSC Railway Maths | TCS + Eduquity Pattern | Full Revision"
 ],
 "_U_8MxbOD2s": [
  "2026-07-05",
  "Gagan Pratap Maths",
  "LCM & HCF Complete in 1 Class | संपूर्ण Maths Batch -30 Days for All Exams By Gagan Pratap Sir"
 ],
 "2dCplGCTai8": [
  "2026-01-26",
  "Bhutesh Sir Maths",
  "Easiest Method of HCF & LCM of Fractions For SSC CGL, CHSL, CPO by Bhutesh sir"
 ],
 "qDELdbA-cHw": [
  "2026-06-01",
  "Vidyagram",
  "Algebra बीजगणित Part 1 | Class 33 | Daftar Series for for SSC CGL 2026 | Aditya Sir"
 ],
 "b64LIrogmKc": [
  "2026-06-03",
  "Vidyagram",
  "Algebra बीजगणित Part 2 | Class 34 | Daftar Series for SSC CGL 2026 | Aditya Sir"
 ],
 "Dp71SV3Hizo": [
  "2026-04-07",
  "PARMAR SSC",
  "ALGEBRA ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "nOH3AOZGExo": [
  "2026-06-15",
  "Vidyagram",
  "🚨 Trigonometry Part 1 | Daftar Series for SSC CGL 2026 | Aditya Ranjan Sir"
 ],
 "oHTJzCz8V-g": [
  "2026-06-18",
  "Vidyagram",
  "🔴 Trigonometry / त्रिकोणमिति Part 2 | Class 40 | Daftar Series for SSC CGL 2026 | By Aditya Sir"
 ],
 "sLr56_CfQpg": [
  "2026-03-01",
  "THE PUNDITS",
  "Complete Trigonometry One Shot 🔥 | SSC 2026 | @bhutesh_sir × THE PUNDITS #ssc"
 ],
 "v7jHiZNRzqk": [
  "2026-07-10",
  "Maths Mania",
  "Trigonometry Full Chapter in One Video | Basic to Advanced | SSC CGL 2026 | TCS + Eduquity Pattern"
 ],
 "kPz9MbSiWI4": [
  "2026-06-28",
  "Adda247 SSC CGL",
  "SSC CGL/CHSL/CPO 2026 Maths Marathon | Height and Distance One Shot | Maths By Pushpendra Sir"
 ],
 "65qRPRlZpPw": [
  "2026-10-16",
  "Adda247 SSC CGL",
  "Complete Geometry One Shot | Geometry Concepts + Expected Questions for CGL, CHSL, MTS & GD Exams"
 ],
 "YI1keDOQk7A": [
  "2026-09-21",
  "Rakesh Yadav",
  "Complete Triangle One Shot 2026: SSC CGL 2026 🔥| संपूर्ण त्रिकोण | Geometry Maths By Abhinay Sir"
 ],
 "miEC2CUvAgc": [
  "2026-04-11",
  "PARMAR SSC",
  "GEOMETRY (CIRCLE) ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "CNFbs7DTedE": [
  "2026-09-21",
  "Vidyagram",
  "Coordinate Geometry  | SSC CGL 2026 Maths One Shot | Questions & Tricks | Aditya Ranjan Sir"
 ],
 "H82IlzPWkIg": [
  "2026-06-20",
  "PARMAR SSC",
  "COORDINATE GEOMETRY ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "DhmYVzNm1eA": [
  "2026-06-05",
  "PARMAR SSC",
  "2D MENSURATION ONE SHOT | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "g3IoculYbfI": [
  "2026-09-28",
  "Vidyagram",
  "Complete MENSURATION 2D & 3D | 28 घंटे में खत्म CLASS 46 | By Aditya Ranjan Sir #ssc #railway"
 ],
 "Sdt4s37uIRM": [
  "2026-05-23",
  "PARMAR SSC",
  "3D MENSURATION | SSC MATHS FRB SERIES 2026 | BY BHUTESH SIR | PARMAR SSC"
 ],
 "rLJbKk2qjOE": [
  "2026-10-01",
  "Adda247 SSC Exams",
  "Mensuration 3D One Shot | Complete Mensuration All Formulas for CGL, CHSL & MTS | Pushpendra Sir"
 ],
 "mbeMy_7H5Jw": [
  "2026-12-17",
  "THE PUNDITS",
  "🤯 Complete Mensuration 2D & 3D || SSC CGL Mains Maths | All Types | Aditya Ranjan Sir x THE PUNDITS"
 ],
 "fz-Ldy6PaFc": [
  "2026-07-30",
  "Vidyagram",
  "COMPLETE  STATISTICS  / सांख्यिकी | 3 घंटे में खत्म 🔥 By Aditya Ranjan Sir"
 ],
 "6S3FVtxVz-o": [
  "2026-12-18",
  "Maths Mania",
  "Complete Statistics (सांख्यिकी) One Shot | All Concepts + PYQs | SSC CGL Mains & RRB NTPC 2026"
 ],
 "VT2Rg79bK84": [
  "2026-12-24",
  "PARMAR SSC",
  "ALL STATISTICS PYQs ASKED IN SSC CGL & CHSL MAINS 2022-2025"
 ],
 "f3NKyroXpQQ": [
  "2025-07-29",
  "Math Buddy Aditya",
  "PROBABILITY Full Chapter in 1 Shot | SSC CGL Maths Special | Math Buddy Aditya | Vocab Revision"
 ],
 "2PmNt_XkTTc": [
  "2026-12-25",
  "Adda247 SSC Exams",
  "Probability Complete Concept & Tricks in One Video | Rules, Formulas & Examples | Adda247"
 ],
 "VJOtTpBsNyA": [
  "2026-12-23",
  "PARMAR CLIPS",
  "SSC CGL MAINS 2026 | TYPES OF EVENTS IN PROBABILITY | MATHS FOR SSC EXAMS"
 ],
 "IqBEKSzo2Y4": [
  "2026-10-11",
  "Vidyagram",
  "Maths + DI 🔥 | Complete Data Interpretation Class | DI Class | Aditya Ranjan Sir"
 ],
 "TVh9fu6pwdo": [
  "2026-07-11",
  "Adda247 SSC CGL",
  "Complete Data Interpretation One Shot | SSC CGL Data Interpretation | SSC CGL Maths By Tarun Sir"
 ],
 "2b4kFdxra8E": [
  "2026-08-14",
  "Parcham Classes",
  "Data Interpretation Tricks for SSC CGL 2026 | Solve DI Fast with Shortcuts"
 ],
 "vaU69H_tnJM": [
  "2026-08-31",
  "learn xpress",
  "SURDS & INDICES | Best Shortcuts to Solve Problems | Class 1 | SSC | Railway | Competitive Exams"
 ],
 "owJ6tkpMjDY": [
  "2026-09-17",
  "Super Maths in  Telugu",
  "Advanced Simplification | BODMAS, Fractions, Percentages & Shortcuts | Maths Tricks"
 ],
 "YsNSmVs2Eqs": [
  "2026-07-21",
  "Jayanth Tutorials",
  "Ratio & Proportion Complete Marathon | తెలుగు | Full Chapter in One Shot | SSC RRB & All Govt Exams!"
 ],
 "vlI3m6rFU7o": [
  "2026-08-21",
  "Adda247 Telugu",
  "Ratio and Proportion One Shot 🔥| Ratio and Proportion Basic to Advanced in Telugu | Chiranjeevi Sir"
 ],
 "OqPbwNqiH_o": [
  "2026-01-07",
  "Chandan Logics - TELUGU",
  "AVERAGE | Complete Concept from Basic to Advance Level | All Latest Pattern Questions 2025"
 ],
 "0-42qyhI7sc": [
  "2026-05-27",
  "Vinay Maths",
  "Averages Part 2 | Important Concept | Complete Arithmetic Course Telugu | SSC/RRB/Bank"
 ],
 "XWaWosrE6YA": [
  "2026-03-20",
  "Rajkumar Maths",
  "Ages Problems Shortcut Tricks | Part-2 | Competitive Exams"
 ],
 "5o6eJJR5tMo": [
  "2026-04-16",
  "Rajkumar Maths",
  "Ages Problems Shortcut Tricks | Part-8 | Competitive Exams"
 ],
 "fZKAitKbhFQ": [
  "2026-08-12",
  "Jayanth Tutorials",
  "Mixture & Allegation | Telugu | మిశ్రమాలు ఫౌండేషన్ సిరీస్ |Mixing Different Quantities By Allegation"
 ],
 "gSxPlLZZyoo": [
  "2026-08-24",
  "Digital class note book",
  "Mixture and Alligation | Concepts/Basics, Tricks and Shortcuts| for SBI, IBPS, SSC| TELUGU & ENGLISH"
 ],
 "_kk1eu0Whk0": [
  "2026-09-12",
  "Digital class note book",
  "QUANT PYQ 20 QUESTIONS 2026 | MIXTURE AND ALLIGATION PART -5 | for SBI ,IBPS , & RRB | in TELUGU"
 ],
 "UTLamT9dxTA": [
  "2026-12-08",
  "SKY Academy Telugu",
  "Percentages Part 1 | Foundations: Fraction Table, x% of y, Find the Number | Aptitude in Telugu"
 ],
 "X9wW9hxHYzc": [
  "2026-06-12",
  "Adda247 Telugu : Bank, SSC & Railway",
  "Complete Percentage in One Video | Concept + Tricks | Basic to Advanced Percentage in Telugu"
 ],
 "Z5802Zy6N60": [
  "2026-11-13",
  "Adda247 Telugu",
  "PROFIT AND LOSS ONE SHOT | COMPLETE PROFIT AND LOSS IN TELUGU | CONCEPTS & TRICKS | BY CHIRU SIR"
 ],
 "TzeWlxsXAmU": [
  "2025-09-10",
  "PR ACADEMY",
  "RRB Group D Live Class | Arithmetic | Profit &  Loss Complete Concept in Telugu | Railway Exam 2025"
 ],
 "qlxLwKUYY0o": [
  "2025-11-14",
  "PR ACADEMY",
  "RRB Group - D 2025 | ARITHMETIC | Partnership Problems Explained in Telugu | Shortcuts in Telugu |"
 ],
 "E-ZdGhGziFk": [
  "2026-03-18",
  "Jayanth Tutorials",
  "Complete Simple Interest & Compound Interest in One Video| Telugu | Maha Marathon |‪@JayanthTutorials‬"
 ],
 "PktHCwmGLD4": [
  "2025-12-30",
  "Chandan Logics - TELUGU",
  "Simple Interest & Compound Interest 🔥 Complete Concepts + Shortcut Tricks | SSC, RRB, Bank Exams"
 ],
 "6-6GjEkUiZ8": [
  "2026-03-06",
  "learn xpress",
  "Time and work introduction|Part 1|Arithmetic Basics to Advanced 🔥"
 ],
 "SaGAwuT9R3w": [
  "2025-12-18",
  "Jayanth Tutorials",
  "🚰 Pipes & Cisterns – Part 1| Telugu | Basics & Introduction | Foundation Class | For All Govt Exams"
 ],
 "-6iS8u4mSC8": [
  "2025-10-11",
  "Competitive exams 2026 - 27",
  "Pipes and Cisterns Problems in Telugu | PIPES and CISTERNS Aptitude Telugu | Railways | RRB | SSC"
 ],
 "g1ORsCUAC-s": [
  "2026-02-18",
  "Jayanth Tutorials",
  "Complete Time Speed & Distance Marathon Class In Telugu | SSC RRB UPSC BANKS & For All Govt Exams ✅"
 ],
 "Sev296Nlve8": [
  "2025-12-30",
  "ADARI INSTITUTE",
  "BOATS AND STREAMS ONE SHOT | TIME AND DISTANCE | FULL TOPIC IN ONE HOUR | తెలుగు లో"
 ],
 "qm4SepVmlfc": [
  "2026-07-29",
  "competitivepreptelugu",
  "📘 Number System | Types of Number | Part 3 | Level 1 Completed | Zero to Hero Series 🔥#rrb #ssc"
 ],
 "qO8z-ROpf6k": [
  "2026-04-08",
  "Chandan Logics - TELUGU",
  "Number System | Divisibility Rules and their Applications Latest Pyq's With Short Tricks"
 ],
 "_fxLPboR8v4": [
  "2026-01-15",
  "KINSHU MATHS&TRICKS",
  "🔥Number System: Divisibility Rules (భాజనీయత సూత్రాలు) | Questions & Answers | Maths in Telugu🔥"
 ],
 "0R7AGNCDchA": [
  "2026-04-01",
  "Khan Academy India Telugu",
  "Finding factors and multiples (Telugu)| Playing with Numbers | 6th Class | Maths | Khan Academy"
 ],
 "_NqJiz6daGA": [
  "2025-01-22",
  "PR ACADEMY",
  "SSC GD Arithmetic Class in Telugu | HCF & LCM Made Easy | Complete Guide | PR Academy |"
 ],
 "NJqlrl9isnM": [
  "2026-02-04",
  "KINSHU MATHS&TRICKS",
  "🔥Simple Equations in Telugu | x, y విలువలు ఎలా కనుక్కోవాలి? | Basic Maths Class🔥"
 ],
 "jXfHLGIPpQ0": [
  "2026-08-02",
  "MCQ Master తెలుగు",
  "SSC CGL Algebra Marathon #2 🔥 Solve These 20 Questions Before the Exam | Telugu"
 ],
 "6aPOaWosdpE": [
  "2026-05-27",
  "Vedantu Telugu 8,9 & 10",
  "Introduction to Trigonometry Class 10 | AP & TS State Board | Rupesh Sir 🎯"
 ],
 "MAYnN-n8fPg": [
  "2026-09-29",
  "Vedantu Telugu",
  "Trigonometry & Application of Trigonometry 🔥 TG Class 10th Maths Full Revision | Vedantu Telugu"
 ],
 "egY5Ecfw7aM": [
  "2025-12-17",
  "SSC Telugu - Telugu Exams Prep",
  "🔥 TRIGONOMETRY  CLASS -1 (Basic Identities) | Quant 2.0 | SSC CGL, GD, CPO, CHSL Railway Exams |"
 ],
 "0RkrK6FISuM": [
  "2026-06-25",
  "Khan Academy India Telugu",
  "Intro to heights and distances (Telugu) | Trigonometry | 10th class | Maths | Khan Academy"
 ],
 "IW4olBvD2Y4": [
  "2026-06-25",
  "Khan Academy India Telugu",
  "Heights and distances word problem: distance between two buildings (Telugu)|Trigonometry|10th class"
 ],
 "QbIQkfethXo": [
  "2026-08-31",
  "Jayanth Tutorials",
  "Geometry (తెలుగు) – Complete Similarity & Congruency | త్రిభుజ సారూప్యతపై పూర్తి పట్టు సాధించండి!"
 ],
 "Rfv_QeeI0gg": [
  "2025-11-07",
  "SSC Telugu - Telugu Exams Prep",
  "Class - 18 | Centers of Triangle - 1 | Complete Geometry for free in Telugu | SSC Telugu"
 ],
 "DvkvvfWVY0M": [
  "2025-12-11",
  "SSC Telugu - Telugu Exams Prep",
  "GEOMETRY CLASS - 19 | Centers of Triangle Part - 2 | COMPLETE GEOMETRY FOR FREE IN తెలుగు |"
 ],
 "uMgf_w70uqg": [
  "2026-07-16",
  "Vedantu Telugu 8,9 & 10",
  "Coordinate Geometry | AP/TS Class 10 Maths Ch 7 | Rupesh Sir"
 ],
 "3MTQewJmvE0": [
  "2026-06-11",
  "SumanTV Education",
  "MENSURATION TOTAL TOPIC IN ONE VIDEO | mensuration classes in telugu | Dmaths Deepika | Education"
 ],
 "U_Vubwzqqe8": [
  "2026-10-14",
  "PW Andhra Pradesh 9th & 10th",
  "Statistics in 1 Shot | Maths | AP 10th Class in Telugu | All Topics Covered"
 ],
 "goq8hWZFQ8E": [
  "2026-08-17",
  "Ajaytips",
  "Statistics – Mean, Median & Mode | FBO, RRB & SSC | FRS series Video 1 | Bilingual."
 ],
 "4epX_IqYTYY": [
  "2026-09-14",
  "M R STUDY CIRCLE",
  "Probability Part-01 Problems & Shortcuts | Police | SSC | RRB | Railways #police #probability"
 ],
 "jYwIhsATvSw": [
  "2025-10-27",
  "ManuinfinityMath",
  "\"10th Class Maths | Probability Full Concept Explained in Telugu | SSC 2026 New Syllabus| in Telugu\""
 ],
 "3Xw581n4atk": [
  "2026-04-27",
  "Guidely Telugu",
  "Bank Exams 2026-27 | Mains Level Data Interpretation | Quant in Telugu | By Sai Ram Sir"
 ],
 "PBM8wdanxaY": [
  "2026-03-12",
  "Bankers Path Telugu",
  "DI No.33 | Data Interpretation for Bank Exams 2026 | 100 Mains DI Series | Bankers Path Telugu"
 ],
 "eFpOcNAoxlk": [
  "2026-09-15",
  "SSC Railways Coaching [English Medium]",
  "Surds and Indices | Advanced Maths | IB ACIO Foundation Course - New Batch Free Class | IB ACIO 2026"
 ],
 "SyMBskPTPzc": [
  "2026-04-23",
  "Reenu Math Academy",
  "How to Solve Math expressions using BODMAS rule / The BODMAS rule Explained / Order of Operations"
 ],
 "D3lHW-VUE0g": [
  "2026-01-15",
  "Bank Exams English Medium Oliveboard",
  "How to Solve Ratio Problem | Ratio & Proportion -1 | Quant for Bank Exams in English Medium"
 ],
 "t54SdhjFMoI": [
  "2025-11-27",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL/CHSL/MTS Maths 2025-26 | Ratio & Proportion Basics + Tricks | Part 1 | Oliveboard"
 ],
 "06uvz4uWoDI": [
  "2026-09-07",
  "Magical Whiteboard Educational Channel",
  "Combined Mean Calculation with Example | Step-by-Step Numerical Problem | Statistics"
 ],
 "4_cTq6NSvGA": [
  "2025-03-05",
  "SSC Railways Coaching [English Medium]",
  "Average Questions Based on Consecutive Numbers | SSC & Railway Maths Classes 2025"
 ],
 "ltkQStdphlU": [
  "2026-01-16",
  "Reenu Math Academy",
  "Age word problems in Algebra / Age problems / linear equations word problems / find their ages ?"
 ],
 "DyUgwUwpWAQ": [
  "2026-01-28",
  "Bank Exams English Medium Oliveboard",
  "Mixture Replacement and Alligations Concepts-1 | Mixture & Alligation | Quant for Bank Exams"
 ],
 "8nB8pBclTQQ": [
  "2026-06-03",
  "SSC Railways Coaching [English Medium]",
  "Mixture and Alligation - SSC CGL Crash Course - New Batch Demo Class | SSC CGL 2026"
 ],
 "FzGKGEfd3PA": [
  "2026-04-25",
  "Bank Exams English Medium Oliveboard",
  "Percentage For banking Exam in English | Zero to Advanced Level | Percentage ONE SHOT | Oliveboard"
 ],
 "6hux1TAwP-k": [
  "2026-11-30",
  "GCSE Maths Pro",
  "Percentage Profit & Loss | Revenue - Cost | GCSE Maths Pro"
 ],
 "Skw_3UuVtyg": [
  "2026-07-26",
  "SSC Railways Coaching [English Medium]",
  "Partnership | Arithmetic | SSC CGL Practice Course - Free Class | SSC CGL 2026"
 ],
 "3JAlcSKosSs": [
  "2026-03-04",
  "ICSE PRUDENCE COACHING",
  "Partnership Math Tricks in English | Most Repeated PYQs for SSC CGL, RRB NTPC & WBPSC"
 ],
 "JxzhTD50dQg": [
  "2025-11-02",
  "1st Class Maths",
  "Compound Interest - GCSE Maths"
 ],
 "CkO9PczcpXc": [
  "2026-05-29",
  "Dan the Tutor",
  "How to do Compound Interest (Algebra)"
 ],
 "ite1gH35Iio": [
  "2026-05-02",
  "Bank Exams English Medium Oliveboard",
  "Time and Work For Bank Exams in English | Zero to Advanced Level | Quant For Bank Exams | Oliveboard"
 ],
 "ALbURmzxd6I": [
  "2026-03-13",
  "SSC Railways Coaching [English Medium]",
  "SSC Time and Work Alternate Concept 2026 | Maths for SSC CGL CHSL MTS | English Medium"
 ],
 "FHYNPBOHlxc": [
  "2026-01-18",
  "CodeLucky",
  "Algebra Applications: Work Problems & Combined Rates Explained"
 ],
 "eCH5sBsJSLA": [
  "2026-05-29",
  "Matt | MyGCSEMaths",
  "Compound Speed, Distance & Time | GCSE Maths 2026"
 ],
 "tahsV6k-KC4": [
  "2026-01-13",
  "SSC Railways Coaching [English Medium]",
  "RRB NTPC 2025–26 Arithmetic Demo Class | Boats & Streams – Part 1 | CBT 1 & 2 | Oliveboard"
 ],
 "yCCID4ury_w": [
  "2026-09-28",
  "Unacademy IAS: English",
  "CSAT Preparation for UPSC in English | Number System Basics | CSAT Foundation | Ep 1 | Tanmay Gupta"
 ],
 "uXtnT1oin4E": [
  "2026-09-04",
  "SSC Railways Coaching [English Medium]",
  "Number System | Maths | SSC CGL Foundation Course - New Batch Free Class | SSC CGL 2027"
 ],
 "D6lGk-Uyhhc": [
  "2026-10-05",
  "Unacademy IAS: English",
  "CSAT Preparation for UPSC in English | HCF LCM & Divisibility | CSAT Foundation Ep 3 | Tanmay Gupta"
 ],
 "2js57xlkI6A": [
  "2026-06-14",
  "Mario's Math Tutoring",
  "Combining Like Terms Finally Clicks After Watching This"
 ],
 "PXOMYSBf_pE": [
  "2025-10-09",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL Maths Demo Class 2026 | Algebra Part 1 | Foundation Course | By Aritra Sir | English Medium"
 ],
 "hc3hk294leY": [
  "2026-04-23",
  "NancyPi",
  "The Trick for Doing Trig (NancyPi)"
 ],
 "WFH_7n7hpHo": [
  "2025-02-11",
  "Cognito",
  "Trigonometry | SOH CAH TOA | Sin, Cos, Tan"
 ],
 "zVnXBu0oqTc": [
  "2026-11-20",
  "Academic Lesson",
  "Heights & Distances: Angle of Elevation and Depression Problems"
 ],
 "wfXwHaIWy8s": [
  "2026-11-18",
  "1st Class Maths",
  "Angles in a Triangle - GCSE Maths"
 ],
 "x2wJe1MUjGk": [
  "2026-07-08",
  "SSC Railways Coaching [English Medium]",
  "Coordinate Geometry | Maths | Tough Questions + Concept | SSC CGL 2026"
 ],
 "qVQUaldtKdY": [
  "2026-04-10",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL Maths 2D Mensuration 2026 | 2025 PYQ Questions | Part 1 | English Medium"
 ],
 "U0w9Fobrkek": [
  "2026-04-16",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL Maths 2D Mensuration 2026 | 2025 PYQ Questions | Part 2 | English Medium"
 ],
 "dx9i36TeNKQ": [
  "2026-04-24",
  "SSC Railways Coaching [English Medium]",
  "3D Mensuration - Part 1 | With 2025 PYQs | SSC CGL Maths | English Medium | Oliveboard"
 ],
 "EgV3XSLCn1Y": [
  "2026-07-15",
  "SSC Railways Coaching [English Medium]",
  "3D Mensuration | Tough Questions + Concept | SSC CGL 2026 Maths"
 ],
 "ddLv_h49w_Y": [
  "2026-03-09",
  "CASIO CALCULATOR TUTOR ACADEMY",
  "GCSE Maths 2026 Paper 2 Revision: Statistics Mean, Mode, Median, & Range"
 ],
 "PN6ASLNKmMQ": [
  "2026-07-18",
  "James Gan",
  "IGCSE Maths (0580) -Chapter 22: Introduction to Probability"
 ],
 "fjkgFVB0ido": [
  "2025-08-07",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL 2025 Maths | Probability (New Pattern) by Aritra Sir | Tier 1 Masterclass"
 ],
 "fcsgd5pObW0": [
  "2026-02-18",
  "Bank Exams English Medium Oliveboard",
  "Data Interpretation Tabular, Bar, Line, Pie | Line Graph Based DI | Quant for Bank Exams in English"
 ],
 "0Tm73BUSbt4": [
  "2026-02-22",
  "Bank Exams English Medium Oliveboard",
  "Data Interpretation (Tabular, Bar, Line, Pie) | Radar Graph Part | Quant for Bank Exams in English"
 ],
 "NBHs0yIRI5w": [
  "2026-09-25",
  "IXL",
  "Place Value Made Easy! How to Identify Digits and Place Values"
 ],
 "9HG9xj5Vpy4": [
  "2026-12-14",
  "Math with Mr. J",
  "Double-Digit Addition | 2-Digit Addition"
 ],
 "ZMHZ-AQnXkA": [
  "2026-12-02",
  "Math with Mr. J",
  "Adding 2-Digit Numbers (Regrouping) | 2-Digit Addition"
 ],
 "2CCyaCIudrc": [
  "2026-08-18",
  "Math with Mr. J",
  "Multiplying and Dividing Integers | Lesson + Practice"
 ],
 "IaSm4mqETWQ": [
  "2026-04-20",
  "Math with Mr. J",
  "Fractions: The Complete Course | Math with Mr. J"
 ],
 "-VGq31rGZlc": [
  "2026-04-09",
  "Math with Mr. J",
  "How to Add Fractions (Like & Unlike Denominators) | Math with Mr. J"
 ],
 "SP0Hbw9BDr0": [
  "2026-04-20",
  "Amrutha's Academy (Charan Sir)",
  "Place Value & Face Value || Complete Chapter  AP/TG SI Constable 2026 | SSC CGL | By Charan Sir"
 ],
 "vVAONtnA2PY": [
  "2026-07-28",
  "SIDDU STUDY CIRCLE",
  "Can't even do basic addition & subtraction in Math? || SIDDU SIR || SPECIAL FOR NON-MATH STUDENTS"
 ],
 "RL8cvYFnfDc": [
  "2026-02-24",
  "SumanTV Education",
  "Mathematics Easy Multiplication Tricks Telugu | Easy Calculation Telugu | SumanTV Education"
 ],
 "Rr7XbiS0An8": [
  "2025-08-14",
  "ADARI INSTITUTE",
  "Fractions - full topic | Useful for everyone (తెలుగు)"
 ],
 "A3u7EREaCsE": [
  "2026-08-30",
  "Maths By Arun Upadhyay",
  "\"Number System Class-2 | Place Value and Face Value | Maths for SSC CGL, CHSL, UP SI, Railway\""
 ],
 "o5cHuJJWTIA": [
  "2026-06-29",
  "JS TOPIC STUDY",
  "Addition, Subtraction, Multiplication, and Division in One Video | How to Do Addition, Subtractio..."
 ],
 "YsGD2S9JayU": [
  "2026-05-17",
  "JS TOPIC STUDY",
  "How to Multiply and Divide? | How to Do Multiplication and Division | Learn Multiplication and Di..."
 ],
 "ceorh2L_Tkc": [
  "2026-03-31",
  "Explain 4U - Hemant Patil",
  "How to Add, Subtract, Multiply And Divide Fractions | Explain 4U Maths | Fractions in Maths"
 ],
 "WE64yAxO6Eo": [
  "2026-09-16",
  "English With Rani Mam",
  "Vocab in One Shot  | Awesome Question Series | SSC CGL 2026 | English With Rani Ma'am"
 ],
 "j3kiOhZHNd4": [
  "2026-06-24",
  "English With Rani Mam",
  "English Vocabulary Mega Test  | SSC CGL, Steno 2026 | by Rani Ma'am"
 ],
 "_QgxulY0z3I": [
  "2026-01-25",
  "Adda247 SSC CGL",
  "SSC CGL 2026 English | Root Words | Most Important Vocabulary | By Bharti Mam"
 ],
 "a8M1gHPNg68": [
  "2026-06-27",
  "Adda247 SSC Exams",
  "Complete Parts of Speech in One Shot | Parts Of Speech for All SSC Exams 2026 | By Bharti Mam"
 ],
 "DPTdWcvSKFM": [
  "2026-04-12",
  "Adda247 SSC CGL",
  "SSC CGL/CHSL English Classes | Noun Complete One Shot | SSC CGL/CHSL 2026 English | By Bharti Mam"
 ],
 "A7uxuD4-DL0": [
  "2026-07-13",
  "Adda247 SSC CGL",
  "SSC CGL 2026 | SSC CGL English Classes | Pronoun One Shot | Day 34 | English by Bharti Mam"
 ],
 "yEjRs_XbsdI": [
  "2026-08-17",
  "English by Neetu Mam",
  "SSC CGL English 2026 | Article Tricks | 🔥One Shot for SSC CGL 2026 | Neetu Ma'am"
 ],
 "p7Th5rhcmPA": [
  "2026-06-27",
  "SSC Wallah",
  "SSC CGL English 2026 | Adjective One Shot Class | 1 Video में Adjective खत्म | English by Neha Mam"
 ],
 "qLpPC6TIHn0": [
  "2026-04-05",
  "Adda247 SSC CGL",
  "SSC CGL English Classes 2026 | Adverb Complete One Shot | SSC CGL 2026 English Class | By Bharti Mam"
 ],
 "8kskOgCkDUo": [
  "2026-04-19",
  "Adda247 SSC CGL",
  "SSC CGL English Classes | Verb Complete One Shot | SSC CGL 2026 English | By Bharti Mam"
 ],
 "fxO0r5tk0BY": [
  "2026-06-20",
  "SSC Testbook",
  "Tenses in English Grammar | Tenses for SSC CGL | Tenses for Competitive Exams | Tenses by Ananya Mam"
 ],
 "iZjOhw9T4dw": [
  "2025-12-24",
  "Adda247 SSC CGL",
  "SSC English Classes 2026 | Past Tense | SSC CGL/CHSL/CPO English Class By Bharti Mam"
 ],
 "Vn0okZOY110": [
  "2026-10-28",
  "English With Rani Mam",
  "SSC CGL Mains 2026 | Cleft Sentences, Subjunctive Mood, Conditionals, Inversion | Demo-1"
 ],
 "Cj66HgSHQCk": [
  "2026-09-23",
  "English With Rani Mam",
  "SSC CGL 2026: Last 7 Years Fixed Prepositions & Phrasal Verbs | Exam Trap |  English With Rani Ma'am"
 ],
 "PxHc1XlOJKs": [
  "2026-03-29",
  "English With Rani Mam",
  "Topic Wise Sentence Improvement | Conjunction | English With Rani Ma'am"
 ],
 "YmCFF6Be2wI": [
  "2026-02-21",
  "SSC PRE PLUSE",
  "Subject–Verb Agreement Oneshot | English Grammar Complete Revision | SSC | By Sanjeev Thakur"
 ],
 "lrFr2rSj-2M": [
  "2026-03-24",
  "English With Rani Mam",
  "Topic Wise Sentence Improvement | Subject - Verb Agreement | Grammar | English With Rani Ma'am"
 ],
 "i1jhoxUkzhA": [
  "2026-07-25",
  "English by Neetu Mam",
  "SSC CGL English 2026 | Modals Complete in One Class | for SSC CGL 2026 | Neetu Ma'am"
 ],
 "PHiA_JesNWU": [
  "2026-10-17",
  "Adda247 SSC Exams",
  "Modal Verbs in 10 Minutes 🔥 | Modal Verbs All Rules & Tricks for CGL, CHSL, MTS & GD | Pratibha Mam"
 ],
 "3LaB7wAt7dE": [
  "2026-06-30",
  "Parcham Classes",
  "Active and Passive Voice One Shot | Basic to Advanced | All Rules, Tricks & PYQs | SSC CGL 2026"
 ],
 "__9jcQz6hfE": [
  "2026-06-02",
  "English With Rani Mam",
  "New Pattern Based Awesome Narration Questions  | SSC CGL, Steno 2026 | by Rani Ma'am"
 ],
 "A0YuV56qo24": [
  "2026-09-15",
  "English With Rani Mam",
  "Spotting Errors | Awesome Question Series | SSC CGL 2026 | English With Rani Ma'am"
 ],
 "KazIoVDpE-U": [
  "2026-06-25",
  "English With Rani Mam",
  "New Pattern Based Spotting Errors  | SSC CGL, Steno 2026 | by Rani Ma'am"
 ],
 "QHjIHyAieNc": [
  "2026-07-07",
  "English With Rani Mam",
  "Sentence Improvement | English Grammar  | English With Rani Ma'am"
 ],
 "SjL-wQohLrM": [
  "2026-04-05",
  "English With Rani Mam",
  "Topic Wise Sentence Improvement | Noun | English With Rani Ma'am"
 ],
 "Ej4ZnUBQkL0": [
  "2026-09-25",
  "SSC Testbook",
  "SSC CGL English Classes 2026 | Synonyms and Antonyms for SSC CGL 2026 | English by Ananya Mam"
 ],
 "lDTOCuQ48Bo": [
  "2026-07-14",
  "English With Rani Mam",
  "Test on Antonyms | For SSC CGL, STENO 2026 | English With Rani Ma'am"
 ],
 "gj7j_8zCSiM": [
  "2026-09-27",
  "PARMAR SSC",
  "SSC STENO 2026 | ALL HOMONYMS ASKED QUES. | IMP. FOR CGL"
 ],
 "JEwTmSsk0qk": [
  "2026-05-27",
  "English With Rani Mam",
  "Thematic Idioms | Fear & Hardworking | Class - 1 | SSC CGL , Steno 2026 | English With Rani Ma'am"
 ],
 "7M5sr2q351Q": [
  "2026-06-30",
  "Testbook",
  "SSC CGL 2026 | One Word Substitution PYQ | SSC CGL English Classes 2026 | CGL English by Ananya Mam"
 ],
 "XeikJYEnE10": [
  "2026-07-15",
  "English With Rani Mam",
  "Exams में बार-बार पूछे जाने वाले Spelling Errors  | For SSC CGL, STENO 2026 | By Rani Ma'am"
 ],
 "pL5FBtI2s-4": [
  "2026-07-06",
  "Adda247 SSC CGL",
  "SSC CGL 2026 | SSC CGL English Classes | Cloze Test One Shot | Day 29 | English by Bharti Mam"
 ],
 "BRER6QD4Ktw": [
  "2026-10-22",
  "Parcham Classes",
  "Para Jumble for SSC CHSL 2026 | Complete Practice Set with Answers | English"
 ],
 "hDkSWpA5iSA": [
  "2026-07-25",
  "PARMAR SSC",
  "PARA JUMBLED | BLITZ SERIES ENGLISH BY PSP SIR | SSC CGL & ALL OTHER EXAMS"
 ],
 "g-ce9Dh87-0": [
  "2026-09-24",
  "Adda247 SSC Exams",
  "SSC CGL 2026 Reading Comprehension | Master Passage Solving | 10 Marks Strategy"
 ],
 "OD_pTU-h6Cw": [
  "2026-12-02",
  "PARMAR SSC",
  "SSC EXAMS 2026 | ALL RC (PASSAGE) QUES ASKED IN CGL 2026"
 ],
 "eXM97529hqI": [
  "2026-10-15",
  "Adda247 SSC CGL",
  "Complete ODD ONE OUT | Reasoning ODD ONE OUT One Shot + Expected Questions for CGL, CHSL & MTS Exams"
 ],
 "SMQ8KKjIQCk": [
  "2026-04-12",
  "PARMAR SSC",
  "NUMBER AND LETTER SERIES ONE SHOT | SSC REASONING FRB SERIES 2026 | BY KAMAL SIR | PARMAR SSC"
 ],
 "BlVVhXckh1U": [
  "2026-07-26",
  "Parcham Classes",
  "Number Series Reasoning | PYQs + Most Expected Questions | SSC CGL 2026"
 ],
 "hpVrG0fZXTA": [
  "2026-09-03",
  "RODHA - SSC Exams Preparation",
  "Analogy Reasoning 🔥 Basic to Advanced | SSC CGL 2026 | One Shot by Shrikant Sir"
 ],
 "dHyb4lIx0bM": [
  "2026-05-31",
  "Parcham Classes",
  "Coding Decoding One Shot for SSC CGL 2026 | Number Coding, Jumble & Substitution | Reasoning Tricks"
 ],
 "_C6kqcGBGeo": [
  "2026-04-14",
  "Careerwill Reasoning",
  "Direction & Distance Reasoning 2026 | SSC All Exams (CGL CHSL CPO MTS GD) | Complete Concept + PYQs"
 ],
 "jIZ_ZgtwAN4": [
  "2026-05-13",
  "Careerwill Reasoning",
  "Order & Ranking Reasoning One Shot 2026 🔥 | Complete Concept + Tricks | SSC CGL CHSL GD MTS Railway"
 ],
 "2SdsGoV9e8Q": [
  "2026-10-12",
  "Adda247 SSC CGL",
  "Complete Blood Relation One Shot🔥 | Reasoning Blood Relation for CGL, CHSL & MTS Exams | Sahil Sir"
 ],
 "vHlo2OvJXxk": [
  "2026-04-24",
  "PARMAR SSC",
  "BLOOD RELATION ONE SHOT | SSC REASONING FRB SERIES 2026 | BY KAMAL SIR | PARMAR SSC"
 ],
 "JJztEJRxxVM": [
  "2026-05-07",
  "PARMAR SSC",
  "SYLLOGISM ONE SHOT | SSC REASONING FRB SERIES 2026 | BY KAMAL SIR | PARMAR SSC"
 ],
 "ZSEKAWBrRIQ": [
  "2026-06-04",
  "Adda247 SSC CGL",
  "SSC CGL 2026 | SSC CGL Reasoning Classes | Mirror & Water One Shot | Day 9 | Reasoning By Sahil Sir"
 ],
 "HgwCK2q8l_M": [
  "2026-06-05",
  "Adda247 SSC CGL",
  "SSC CGL 2026 | SSC CGL Reasoning Classes | Paper Cutting & Folding One Shot | Day 10 | By Sahil Sir"
 ],
 "wJ0ZZogDxgo": [
  "2026-06-30",
  "RWA SSC EXAMS",
  "SSC CGL 2026 Reasoning | SSC Reasoning Figure Counting | Complete Reasoning Chapter | Shobhit Sir"
 ],
 "58YDW3Jj-uU": [
  "2026-08-28",
  "KGS SSC Exams",
  "Seating Arrangement One Shot | SSC CGL Reasoning Saturday Special | Yogendra Sir | KGS SSC Exams"
 ],
 "O36NjgIPC8U": [
  "2026-01-27",
  "SSC Exams by Drishti IAS",
  "SSC FOUNDATION 2026 | Emotional Intelligence & Decision Making-1 | Reasoning by Sandeep Gupta Sir"
 ],
 "D-iNOvCtuiU": [
  "2026-05-06",
  "Lav Exam Prep",
  "Word Formation Reasoning Complete Chapter | SSC CGL 2026 | All Types + Tricks | Full Concept"
 ],
 "JEQCuRON6yg": [
  "2026-05-08",
  "PARMAR CLIPS",
  "INDUS VALLEY CIVILISATION | ANCIENT HISTORY HOT TOPIC FOR SSC GD 2026 | SSC CGL, RAILWAYS GK ALSO"
 ],
 "YaJT_fx9OWw": [
  "2026-07-24",
  "PARMAR CLIPS",
  "SSC CGL 2026 GK HOT TOPICS | MAURYAN EMPIRE COMPLETE REVISION | 100% EXAM QUESTIONS | PARMAR SIR"
 ],
 "3F1fP2cMcEc": [
  "2026-05-30",
  "SSC Guru Talks",
  "👉 Complete Medieval History in One Shot 🔥 | Parmar SSC FATMAN Book | SSC CGL/CHSL 2026 Preparation"
 ],
 "Q_fqv1-xmG0": [
  "2026-07-01",
  "PARMAR CLIPS",
  "MUGHAL DYNASTY | MEDIEVAL HISTORY | SSC CGL 2026 GK HOT TOPICS | PARMAR CLIPS"
 ],
 "xVpazGuT_2Y": [
  "2026-05-17",
  "PARMAR SSC",
  "SSC GK PYQ SERIES 6.0 | MODERN HISTORY LEC-1 | FOR ALL SSC EXAMS 2026 | BY PARMAR SSC"
 ],
 "i9GRJaq0boE": [
  "2026-06-07",
  "PARMAR CLIPS",
  "1857 REVOLT COMPLETE REVISION | GK HOT TOPICS FOR SSC CGL 2026 | UPP CONSTABLE, CHSL, STENO EXAMS"
 ],
 "Io8biXLQ4Co": [
  "2026-12-25",
  "RWA SSC EXAMS",
  "Indian Geography Through Maps | Complete India Mapping Class 05 | All SSC Exams 2026 | By DS Sir"
 ],
 "AV-OdKkF4UY": [
  "2026-08-05",
  "PARMAR CLIPS",
  "SSC CGL 2026 | INDIAN RIVER SYSTEM IN ONE SHOT | GK HOT TOPICS"
 ],
 "6hIyIW_Nxq8": [
  "2026-08-07",
  "PARMAR CLIPS",
  "SSC CGL GK 2026 | INDIA & INTERNATIONAL BORDER | PARMAR SIR"
 ],
 "AxXvSiF3oho": [
  "2026-07-04",
  "SSC Wallah",
  "SSC CHSL GK GS Class 2026 | Earthquake and Volcano | SSC CHSL Geography By Aditya Sir"
 ],
 "NUoklWFhCSk": [
  "2026-04-08",
  "PARMAR CLIPS",
  "SEASONS AND MONSOON | SSC CHSL MAIN 2026 | HOT TOPICS BY PARMAR SSC"
 ],
 "UjmtJmpP4Bo": [
  "2026-10-04",
  "PARMAR SSC",
  "SSC GK 2027 | MAKING OF CONSTITUTION | POLITY LEC-1 | PARMAR GK 5.0"
 ],
 "sMxjg9MW87s": [
  "2026-06-26",
  "PARMAR CLIPS",
  "FUNDAMENTAL RIGHTS - PART III (ARTICLES 12 - 35) | POLITY | SSC CGL 2026 | PARMAR SSC"
 ],
 "DmfYpLUHpr8": [
  "2026-04-02",
  "PARMAR CLIPS",
  "FUNDAMENTAL DUTIES (मौलिक कर्तव्य) | SSC CHSL MAINS 2026 | POLITY HOT TOPICS | PARMAR SSC CLIPS"
 ],
 "XeEjE4vDnss": [
  "2026-06-16",
  "SSC SEVA",
  "Parliament for SSC CGL | SSC CGL Polity Most Important Class | SSC CGL GK GS By Surya Sir"
 ],
 "8XaLtT_3RaE": [
  "2026-06-21",
  "PARMAR CLIPS",
  "PANCHAYATI RAJ | INDIAN POLITY | SSC CGL 2026 | PARMAR SSC"
 ],
 "eUtG8mbsZXs": [
  "2026-09-13",
  "PARMAR CLIPS",
  "SSC CGL 2026 : INFLATION | IMPORTANT CONCEPTS YOU MUST REVISE"
 ],
 "QrJPCY6GxlM": [
  "2026-03-17",
  "PARMAR SSC",
  "MOTION | SSC PHYSICS LEC-1 | PARMAR GK 4.0 | SSC GK BY PARMAR SIR"
 ],
 "U2fHpAnmLhU": [
  "2026-08-19",
  "PARMAR CLIPS",
  "SSC STENO 2026 | LIGHT: REFLECTION & REFRACTION | PARMAR SIR"
 ],
 "AqMl6ZySGu8": [
  "2026-08-26",
  "PW Class 9 - NEEV",
  "Journey Inside The Atom ONE SHOT🔥 | Class 9th | Akshay Sir"
 ],
 "-ZZou-TI30Q": [
  "2026-12-25",
  "PARMAR CLIPS",
  "SSC CGL MAINS 2026 | DALTON'S ATOMIC THEORY | GK/GS RAPID REVISION SERIES | PARMAR SIR"
 ],
 "PSoL_URbbrk": [
  "2026-02-12",
  "PARMAR SSC",
  "CELL | BIOLOGY LEC-1 | PARMAR GK 4.0 | SSC GK BY PARMAR SIR"
 ],
 "zILBVG654v4": [
  "2026-05-13",
  "PARMAR CLIPS",
  "TYPES OF FOOD CHAIN | SSC GD SCIENCE HOT TOPICS | IMPORTANT FOR SSC CGL, RAILWAY NTPC EXAMS 2026"
 ],
 "_G8xV9QSP0w": [
  "2026-09-23",
  "PARMAR SSC",
  "SSC EXAMS 2026 | FOLK DANCES ONE SHOT | STATIC GK"
 ],
 "wp4JNkmnDnM": [
  "2026-09-29",
  "PARMAR SSC",
  "SSC CGL 2026 | SPORTS PYQs | GK HOTSHOT"
 ],
 "koXK-E7DihY": [
  "2026-04-12",
  "PARMAR SSC",
  "ALL BOOKS AND AUTHORS QUESTIONS ASKED BY SSC IN 2025 (NEW PATTERN) | STATIC GK"
 ],
 "QwWl4nen9ro": [
  "2026-08-15",
  "PARMAR SSC",
  "GOVERNMENT SCHEMES | CURRENT AFFAIRS SHOT SERIES |  SSC CGL, CHSL, AND ALL EXAMS"
 ],
 "3XTgdtuig4E": [
  "2026-08-20",
  "PARMAR SSC",
  "GOVERNMENT SCHEMES PART-2 | CURRENT AFFAIRS SHOT SERIES |  SSC CGL, CHSL, AND ALL EXAMS"
 ],
 "GDUBixTXJXY": [
  "2026-07-27",
  "PARMAR SSC",
  "SSC CURRENT AFFAIRS SHOT | SPACE MISSION | SSC CGL, CHSL, AND ALL EXAMS"
 ],
 "3AwGNMWWxd8": [
  "2026-09-22",
  "PARMAR SSC",
  "SSC CGL 2026 | TOP 169 QUES OF SPACE MISSIONS | GK HOTSHOT"
 ],
 "QryWib2Il1k": [
  "2026-06-05",
  "OneShot SSC",
  "One Shot : Complete COMPUTER  | कंप्यूटर | आसान भाषा में For SSC, DELHI POLICE, CPO, Railways  exams"
 ],
 "fOnBtzpZYr0": [
  "2026-10-10",
  "Coding Mentor",
  "Input Output Devices| SSC CGL | Computer Fundamentals Lecture 2  #ssccgl #ssccgl2026"
 ],
 "-Xc7Qlw3PPU": [
  "2026-05-04",
  "CS Engineering Gyan",
  "Lec 16 - RAM vs ROM – What’s the Real Difference?  | Easy Explanation for Beginners"
 ],
 "QNzRAvaT9R4": [
  "2026-02-27",
  "Infomax Computer Academy",
  "Types of File and Extensions क्या होते हैं? | File Types in Computer | Computer Basics in Hindi"
 ],
 "k_hDAsC7q1I": [
  "2026-06-27",
  "RBE Railway Exams",
  "💻Computer 4.0 Class-7 | Operating System (ऑपरेटिंग सिस्टम) | Radhika Mam | SSC CGL| RRB NTPC"
 ],
 "CiKPmr3_VlE": [
  "2026-01-07",
  "RBE Revolution By Education",
  "Keyboard Shortcuts| Computer 3.0 Practice Class-15| SSC & Railway Exams| Radhika Mam"
 ],
 "kSeyIRXElhM": [
  "2025-12-07",
  "PARMAR SSC",
  "MS WORD ONE SHOT FOR DELHI POLICE / SSC CGL / CHSL"
 ],
 "3LKtYF4_n0M": [
  "2026-07-02",
  "RBE Railway Exams",
  "💻Computer 4.0 Class-8 (Part-2) | MS Excel (एमएस एक्सेल) | Radhika Mam | SSC CGL | RRB NTPC Exam 2026"
 ],
 "gtgC6HZhXdA": [
  "2026-01-04",
  "RBE Revolution By Education",
  "MS Excel & PowerPoint 365| Computer 3.0 Practice Class-13| SSC & Railway Exams| Radhika Mam"
 ],
 "7-7dD2MalpM": [
  "2026-01-16",
  "RWA SSC EXAMS",
  "SSC CGL Mains 2025 | Computer Internet Class | CGL Mains Batch | Computer By Shivam Sir"
 ],
 "Q3R51uS5b14": [
  "2026-11-30",
  "RBE Revolution By Education",
  "🌐Computer Practice-2 CGL & CHSL Mains 2022-25 Chapter-wise | Internet Browser, E-mail & Web | RBE"
 ],
 "GV886dC17A4": [
  "2025-12-30",
  "RWA SSC EXAMS",
  "SSC CGL Mains 2025 | CGL Mains Computer Email Class | Mains Batch | Computer Shivam Sir"
 ],
 "plpeDUDXniM": [
  "2026-12-06",
  "RBE Revolution By Education",
  "Computer Practice-4 CGL & CHSL Mains 2022-25 Chapter-wise | Networking & Cyber🔐Security | RBE"
 ],
 "7eQA3iVyjEw": [
  "2026-10-05",
  "S Chand Academy",
  "Malware, Computer Viruses and Types | Computer | RRB NTPC Exam"
 ],
 "OAXCOwEfD5g": [
  "2026-10-13",
  "RBE Revolution By Education",
  "Learn Typing Free | Zero से Top Speed तक | Best AI Typing Software unlocked| Shubham Sir"
 ],
 "jxJuL5iaDNk": [
  "2025-11-03",
  "SHUBHAM AGARWAL (AIR-16)",
  "SSC CGL/CHSL Typing Test Complete Details 2025 | Speed, Accuracy, Errors Allowed & Preparation#ssc"
 ],
 "_7Qez-1h9ZI": [
  "2026-08-03",
  "EVEREST COACHING POINT",
  "English Vocabulary Preparation Strategy | Learn Smarter, Remember Longer!"
 ],
 "F3l0ohKeKk4": [
  "2026-01-10",
  "PR ACADEMY",
  "SSC GD 2026 English Grammar | Parts of Speech Most Expected Questions | Telugu Class | PR Academy"
 ],
 "SEwF0Nay6Rk": [
  "2025-07-28",
  "Lucky Channel - The True Channel",
  "Nouns Part 1 | SSC & Banking English Grammar | Special Course | Tips and Tricks| Telugu| Sekhar Sir"
 ],
 "FCPJVCuMsvA": [
  "2026-01-20",
  "Harinath Vemula",
  "Pronouns in English | Telugu Explanation | Easy Grammar for Kids"
 ],
 "wxUHijckY7U": [
  "2026-12-22",
  "Adda247 Telugu",
  "English Score Booster 🔥 | Rule 1 – I Pronoun | English Grammar in Telugu"
 ],
 "JuYuTopqnQU": [
  "2026-10-13",
  "Adda247 Telugu : Bank, SSC & Railway",
  "Articles Grammar Rules | English Grammar for Competitive Exams in Telugu | By Rambabu Sir"
 ],
 "iZZVpjjcJtU": [
  "2026-08-29",
  "Chandan Logics - TELUGU",
  "Adjectives in English Grammar | Adjectives Tricks & Rules | AP/TG SI & Constable | Day 8"
 ],
 "aWuoxch_0B4": [
  "2025-08-09",
  "Lucky Channel - The True Channel",
  "Adverbs Part 1 | Sekhar Sir Lucky Channel | SSC, Banking, IBPS, RRB, Railway English Grammar Telugu"
 ],
 "9bMzG6kBnIU": [
  "2025-11-28",
  "Svj Happy Family",
  "1000+ English Verbs with Telugu Meaning | V1 V2 V3 V4 V5 | Complete A–Z Verb Forms | English Grammar"
 ],
 "Oe3ATLCRvG8": [
  "2026-10-02",
  "Vinayadharraju Prathikantam (Vinay)",
  "12 Tenses in English Grammar in Telugu | Positive, Negative, Questions, WH-Que, Tags & Passive Voice"
 ],
 "NgWnaHt-Fwk": [
  "2026-10-12",
  "Adda247 Telugu : Bank, SSC & Railway",
  "Conditional Sentences | English Grammar for Competitive Exams in Telugu | By Rambabu Sir"
 ],
 "_RJD9nCRu3E": [
  "2026-08-13",
  "Chary's English Academy",
  "How to learn grammar part  prepositions for competitive exams."
 ],
 "dMhZEK1WouQ": [
  "2025-05-18",
  "English Mantra by PRAVEEN",
  "Conjunctions in Telugu Boost Your Spoken English FAST #spokenenglishin45daysintelugu"
 ],
 "EJlk8neE8l8": [
  "2026-06-01",
  "SSC Telugu - Telugu Exams Prep",
  "Subject Verb Agreement | Concept + Questions in Telugu | SSC Telugu"
 ],
 "lUHUURaT3dI": [
  "2026-08-10",
  "Chandan Logics - TELUGU",
  "Subject Verb Agreement 2026 | Most Repeated Rules & Tricks | SSC, Bank, Police & Competitive Exams"
 ],
 "RKbTgtVjFxQ": [
  "2026-07-16",
  "EVEREST COACHING POINT",
  "10 మార్కులు పక్కా!  ACTIVE VOICE & PASSIVE VOICE | One Shot Marathon | SSC  | BY Srinivasulu sir"
 ],
 "NxSQIQy4RQ0": [
  "2026-06-10",
  "SSC Telugu - Telugu Exams Prep",
  "🔥COMPLETE NARRATION (CLASS - 1) | SSC MRE SERIES |  COMPLETE CONCEPT + PYQ'S IN TELUGU | SSC TELUGU"
 ],
 "e_n1T2yMMk4": [
  "2026-05-27",
  "EVEREST COACHING POINT",
  "IRPL 2.0 FREE | Toughest English Error Detection Questions for SSC CGL 2026"
 ],
 "sgT1W5AVqdE": [
  "2026-05-28",
  "EVEREST COACHING POINT",
  "IRPL 2.0 FREE | Toughest English Error Detection Questions for SSC CGL 2026 | Part-2"
 ],
 "7koKfJWh7uY": [
  "2026-05-30",
  "EVEREST COACHING POINT",
  "IRPL 2.0 FREE | Toughest English Sentence Improvement Questions for SSC CGL 2026 | Part-1"
 ],
 "n0FQfiEAHKk": [
  "2026-06-04",
  "EVEREST COACHING POINT",
  "IRPL 2.0 FREE | Toughest English Sentence Improvement Questions for SSC CGL 2026 | Part-2"
 ],
 "PWnDQCCsCkg": [
  "2025-06-14",
  "AMR GROUPS",
  "SYNONYMS & ANTONYMS (PART-1) I With Telugu Explanation I Must for Job Aspirants I AMR Groups"
 ],
 "sdKDdXbkAsY": [
  "2026-05-27",
  "Esther Rani Manda",
  "Homonyms DSC SA 2 English Syllabus Bat and bat explained in Telugu and English"
 ],
 "UKiKQxSBlys": [
  "2026-02-15",
  "Harinath Vemula",
  "50 Most Important English Idioms with Telugu Meaning | Competitive Exams Special"
 ],
 "Yq6jTiwEVVQ": [
  "2026-08-10",
  "DO OR DIE CHANNEL",
  "General English by Joseph Sir | One Word Substitutions in Telugu | English Vocabulary for all exams"
 ],
 "FPLFJm-ixRw": [
  "2026-01-24",
  "Harinath Vemula",
  "Spelling Rules in English | Complete Guide Explained in Telugu for Students"
 ],
 "kLo3EEtV-CY": [
  "2026-03-13",
  "Adda247 Telugu",
  "SSC English Classes 2026 in Telugu | Fill In The Blanks  | SSC English PYQs By Sampath Sir"
 ],
 "aMGmLjES9gI": [
  "2026-04-27",
  "T-SAT Network",
  "General English - Para Jumbles | General Studies for All Competitive Exams | T-SAT"
 ],
 "Aro0fs9dKvE": [
  "2025-09-08",
  "EVEREST COACHING POINT",
  "TARGET-SSC CGL 2025 | EDUQUITY PATTERN || READING COMPREHENSION CLASS-1 | English Rapid Revision"
 ],
 "Zt_pgEspvnE": [
  "2026-09-12",
  "PR ACADEMY",
  "GENERAL STUDIES 2026 🔥 | REASONING | WORD CLASSIFICATION | MOST EXPECTED QUESTIONS | LIVE"
 ],
 "aR5lyB9Vawo": [
  "2026-12-14",
  "PythonLife",
  "Number Series & Analogy Reasoning in Telugu | Easy Tricks, Shortcuts ."
 ],
 "jdqYBRxumHE": [
  "2026-05-12",
  "Ramesh Sir Maths Class",
  "🎯 Number Series Tricks, Concepts, Shortcuts & PYQs | Reasoning Classes by Ramesh Sir"
 ],
 "prHQTp_IJds": [
  "2026-04-13",
  "Learn Daily",
  "Reasoning Analogy Basics to Advanced 🚀 | Full Explanation (Telugu) |LEARN DAILY| Part-1|"
 ],
 "ZIu5OmQiwGo": [
  "2026-04-12",
  "SKY Academy Telugu",
  "Coding Decoding Part 1 | Reasoning for SSC CGL, CHSL, RRB, AP High Court | Easy Tricks | తెలుగులో"
 ],
 "qCZb5FmD5-k": [
  "2026-10-10",
  "PR ACADEMY",
  "Coding & Decoding Tricks in Telugu 🔥 | Reasoning Important Questions | APPSC, TGPSC, SI & Constable"
 ],
 "mr8R1sqwTh8": [
  "2026-12-15",
  "PythonLife",
  "Directions & Distance Reasoning in Telugu | Complete Shortcuts & Practice Questions for Beginners"
 ],
 "7YjR9UnxcK0": [
  "2026-01-05",
  "Chandan Logics - TELUGU",
  "Order & Ranking | Complete Concept + Best Short Tricks | No Pen No Paper | 100% Exam-Oriented"
 ],
 "rSSP-zGaN9w": [
  "2026-07-30",
  "Testbook Telugu",
  "Order & Ranking Reasoning Tricks | Best Shortcuts for All Competitive Exams | SSC, Banking, Railway​"
 ],
 "MHa4OSdLkOM": [
  "2026-08-25",
  "Raptor Academy",
  "Blood Relations 🔥 ఒక్కసారి నేర్చుకుంటే మర్చిపోరు! | Reasoning by Vijay Sir | SI & Constable 2026"
 ],
 "k0UIAaOJRYg": [
  "2026-05-14",
  "Ramesh Sir Maths Class",
  "🔥 Syllogism Made Easy | Reasoning Tricks by Ramesh Sir | AP High Court Shortcut Tricks & PYQ"
 ],
 "bPSn8tvp7x0": [
  "2026-11-08",
  "Chandan Logics",
  "MIRROR IMAGES | Non-Verbal Reasoning Tricks | Mirror Image Question Can you solve this in 10 seconds"
 ],
 "Zs8QAUlUUE0": [
  "2026-05-20",
  "Ramesh Sir Maths Class",
  "🔥 Counting Figures Made Easy | AP High Court | Concepts + PYQs + Time Saving Tricks by Ramesh Sir"
 ],
 "kfFdMDx-2Zc": [
  "2026-07-05",
  "Testbook Telugu",
  "SEATING ARRANGEMENT ONE SHOT IN TELUGU By Thirupathi Sir"
 ],
 "ja9Y7obYDH0": [
  "2026-12-17",
  "PythonLife",
  "Word Formation & Dictionary Order in Telugu | Reasoning Shortcuts, Tricks & Practice Questions"
 ],
 "wSyFoEE8mR0": [
  "2026-10-28",
  "Adda247 Telugu",
  "Indus Valley Civilization | Ancient History | AP DSC History Classes in Telugu | By Amruth Sir"
 ],
 "Xemwmkl3ip8": [
  "2026-10-13",
  "learn & conquer",
  "మౌర్య సామ్రాజ్యం (Mauryan Empire) Complete Class | Ancient Indian History in Telugu | APPSC, SSC CGL"
 ],
 "yLohdJdPmX4": [
  "2026-10-14",
  "learn & conquer",
  "మౌర్య సామ్రాజ్యం-2 (Mauryan Empire) Complete Class | Ancient Indian History in Telugu | APPSC, SSC"
 ],
 "_oj6u5b92iY": [
  "2026-10-10",
  "Target Jobs Telugu",
  "APPSC Group 1 Medieval History 🔥 Tough Questions & Answers | Telugu"
 ],
 "don6UITaw-w": [
  "2025-03-04",
  "PR ACADEMY",
  "RRB NTPC Live Class | Modern History | British Act & Policies | Complete Concept in Telugu |"
 ],
 "BvT5mE0s4UE": [
  "2026-07-26",
  "SRM TUTORS",
  "India’s Freedom Struggle 1900–1947 | భారత స్వాతంత్ర్య ఉద్యమం ముఖ్యమైన ప్రశ్నలు | History GK Telugu"
 ],
 "XMia-UbjKYk": [
  "2026-06-19",
  "Chandan Logics - TELUGU",
  "Indian Freedom Movement  | Non-Cooperation, Civil Disobedience & Quit India Movement | History"
 ],
 "Tua8S9gfFJo": [
  "2026-01-23",
  "MANA TELUGU COMPETITIVE",
  "WORLD HISTORY  IN TELUGU FOR UPSC #upsctelugu"
 ],
 "ZS_LgoaOUU8": [
  "2026-01-30",
  "Vedantu Telugu 8,9 & 10",
  "Learn Map Pointing in 13 Minutes! | Class 10 AP/TG Social 🗺️| Rupesh Sir"
 ],
 "w9FZ2PYMJNg": [
  "2025-07-15",
  "Shikara IAS Academy",
  "Manjeera River Geography Explained in Telugu | TSPSC Group 1 & 2 Classes | Telangana Rivers"
 ],
 "yCqlJ4YIZkg": [
  "2025-06-16",
  "Shikara IAS Academy",
  "Northeast Monsoon of Andhra Pradesh | AP Geography for Group 1 & Group 2 | APPSC"
 ],
 "7iIs20ocoYw": [
  "2026-08-14",
  "Vignana Shaala",
  "INDIAN POLITY: CONSTITUENT ASSEMBLY AND CREATION OF CONSTITUTION | TELUGU & ENGLISH"
 ],
 "GP3zIsIzGgw": [
  "2026-03-11",
  "DO OR DIE CHANNEL FOR AP",
  "Fundamental Rights vs Fundamental Duties | Article 51A Explained Simply | Indian Polity"
 ],
 "18PY98vkPxA": [
  "2026-04-27",
  "Aspirant Manju",
  "🚀 Lok Sabha Concepts Made Easy | For All Competitive Exams"
 ],
 "GeIz8l1-1gc": [
  "2026-10-22",
  "gadu rambabu",
  "Group-2 Polity | UNIT-5 (PART-2) | Complete Explanation of Panchayati Raj Articles | Indian Const..."
 ],
 "kFHgFONakco": [
  "2026-06-26",
  "Chandan Logics - TELUGU",
  "Indian Economy | Inflation & Unemployment Complete Chapter | Types, Causes, Effects & Solutions"
 ],
 "4m1zfZ3i29E": [
  "2025-09-04",
  "learn xpress",
  "🚨MOTION FULL CLASS| PHYSICS |FOR ANY EXAM 🔥"
 ],
 "5icVnkBh2BE": [
  "2026-03-05",
  "Vedantu Telugu 8,9 & 10",
  "Atoms and Molecules One-Shot in 30 Mins! 🔥 Class 9 Chemistry | AP/TS | Suhel Sir"
 ],
 "trVlD4kTIGM": [
  "2025-07-03",
  "Epitome Police Academy",
  "Cell Biology Concepts Part 1 in Telugu | SI Exam Preparation | by Ganesh Sir #scienceandtechnology"
 ],
 "aQzcdb9qtiI": [
  "2026-07-15",
  "omega IAS study circle",
  "Books and It's Authors Current affairs|2026|Omega IAS study circle"
 ],
 "XBEBurc9Xzk": [
  "2026-10-09",
  "VGACADEMY APPSC AND TSPSC CIVIL ENGINEERING",
  "Government Schemes & Policies Current Affairs 2026 | Video 5 | TGPSC AEE, HMWSSB, APPSC | Telugu"
 ],
 "VzmFj2mGhw0": [
  "2026-10-09",
  "VGACADEMY APPSC AND TSPSC CIVIL ENGINEERING",
  "Government Schemes & Policies Current Affairs 2026 | Video 6 | TGPSC AEE, HMWSSB, APPSC | Telugu"
 ],
 "3ukK0x-0GVY": [
  "2026-04-04",
  "PythonLife",
  "Computer Basics in 4 Hours Telugu | Fundamentals of Computers for Beginners | Cs Basics in Telugu"
 ],
 "0hIgYOvwAZQ": [
  "2026-08-24",
  "Swaroop Talks",
  "Block Diagram of a Computer in Telugu | CPU, ALU, Input & Output Devices"
 ],
 "nrWAASyz31M": [
  "2026-01-03",
  "Shiva Tutorials",
  "Computer class – 13 | What is File | Types of Files | File Name & Extension | Computer Basics Telugu"
 ],
 "vhNWGScsZ8g": [
  "2025-03-06",
  "Prathap Varma",
  "Computer Training Course 2025 Telugu |Class 1| Learn Computer Basics | How to Use Computer or Laptop"
 ],
 "NStw4FCnElM": [
  "2026-03-07",
  "Shiva Tutorials",
  "Computer Basic Shortcut Keys in Telugu | Computer Class, 22 | Keyboard Shortcuts in Telugu"
 ],
 "e9fiJXE_90g": [
  "2026-07-07",
  "Venki Tally Tech",
  "MS Word Complete Course in Telugu | Basic to Advanced | Full Course in 2 Hours 27 Minutes"
 ],
 "8HeDETJfKiQ": [
  "2026-02-02",
  "Bharath Reddy",
  "MS Excel Full Course in Telugu [Day 1] - Basics for Beginners & Job Seekers"
 ],
 "_PxJfz6z53s": [
  "2026-08-16",
  "Computers adda",
  "✅ Ms-Excel 2026 Telugu Tutorials ||  Ms-Excel Basic to Adv Classes in Telugu || Computersadda App"
 ],
 "N2JAR0M51gI": [
  "2025-05-13",
  "Telugu Tech Den",
  "Learn PowerPoint Animations & Slide Transitions in Telugu | Animation Pane Explained"
 ],
 "c2peyORg4cM": [
  "2026-02-22",
  "Tharun Telugu Tech",
  "Internet ఎలా తాయారు చేస్తారు? | How the Internet Created? | Explained Simply In Telugu"
 ],
 "i9gxv2VkypQ": [
  "2026-07-18",
  "Shiva Tutorials",
  "How to Create Gmail Account in Computer in Telugu | Pc/Laptop | Google Account | Computer Class, 38"
 ],
 "nzp75BQsyfo": [
  "2026-10-25",
  "College Coders",
  "Computer Networks Full Course in Telugu | Networking tutorial in telugu | 6 Hours One Shot"
 ],
 "P5t61TKFKrg": [
  "2025-09-19",
  "PRASANTH (Preventive officer) - Telugu",
  "\"Typing Test for SSC CGL 2025 | DEST Practice & Speed Boost”(In Telugu)#sscintelugu#ssc#typing"
 ],
 "Afnt_rLHUAk": [
  "2026-06-16",
  "Simple English  with Ahmed",
  "Learn English Letters and Their Sounds from Scratch | ABC Phonics | English Alphabet for Beginners"
 ],
 "y61HqO5m1U4": [
  "2026-04-19",
  "Mr. English Channel",
  "Learn English With Words You Use Every Day | Real Life Vocabulary for Beginners | English Podcast"
 ],
 "BwJXdmtAGao": [
  "2026-07-16",
  "BBC Learning English",
  "Build better vocabulary with prefixes: Live English Class"
 ],
 "u0TEdMVLfdA": [
  "2026-01-14",
  "English with Jennifer",
  "English Grammar Basics: Parts of Speech Explained"
 ],
 "_B-5MPjhv-0": [
  "2026-01-03",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL English 2026 | Grammar - Nouns Part 1 | Foundation Course 4.0 Demo Class | Oliveboard"
 ],
 "c7Dp77UFoRY": [
  "2026-09-02",
  "English Evolution Step 1",
  "Personal Pronouns in English - Subjects | A1 Beginner."
 ],
 "FS_-ANGZMpg": [
  "2026-08-26",
  "English with Jennifer",
  "English Grammar for Beginners | Easy Practice Using Articles (a, an, the)"
 ],
 "kOPUQHnitB4": [
  "2026-01-17",
  "Adam's English Lessons · engVid",
  "The Complete Guide to ADJECTIVES in English"
 ],
 "4aP2bgJHvLU": [
  "2026-01-21",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL English Demo Class 2026 | Grammar - Adverbs Part 1 | English Medium | SSC CGL Preparation"
 ],
 "AWs-WJpIXa0": [
  "2026-09-14",
  "Talk Emma",
  "100 Essential English Verbs for Daily Conversation | Action, State & Linking Verbs"
 ],
 "qN4qoSvqOoY": [
  "2026-08-08",
  "English with Lucy",
  "Master ALL English Verb Tenses (The Easiest Method!)"
 ],
 "S-H34yP1Vhs": [
  "2025-07-09",
  "Learn English | Let's Talk - Free English Lessons",
  "Master All 4 Past Tenses in 10 Minutes!  English Grammar Lesson | Best Way To Learn English Tenses"
 ],
 "ykNvh2157eo": [
  "2026-06-25",
  "POC English",
  "All English Conditional Sentences Explained in 9 Minutes"
 ],
 "JHtzRTE6Cro": [
  "2026-05-30",
  "Duarte Business English",
  "English Prepositions Made Easy | FULL Grammar Masterclass + QUIZ"
 ],
 "O_0PSsUie6I": [
  "2026-04-06",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL English Class 2026 | Preposition Practice Set 1 | Crash Course 2.0 Demo (English Medium)"
 ],
 "mtz9BZT7Y74": [
  "2026-10-09",
  "Pro English Lab",
  "Master Conjunctions in English | All 3 Types Explained with Easy Examples | English Grammar"
 ],
 "Af-Ox-dqKSo": [
  "2026-05-13",
  "Arnel's Everyday English",
  "Subject-Verb Agreement in English | from Beginner to Advanced"
 ],
 "cTqpsmWW0Gg": [
  "2026-09-15",
  "English with Altaf",
  "What are Modal Verbs? A Simple Guide to Using Modal Verbs in English Grammar"
 ],
 "ruJzAYO5z8k": [
  "2026-09-22",
  "Speak English with J & May",
  "Passive Voice in English: Everything You Need to Know in 15 Minutes"
 ],
 "BRvNblPsVaQ": [
  "2026-02-28",
  "Talk Emma",
  "How to Use Direct & Indirect Speech in English | Reported Speech Made Easy | For B1–B2 Learners"
 ],
 "ANXhirQYrO4": [
  "2026-08-05",
  "SSC Coaching by Oliveboard",
  "Error Detection - Set 1 | English | Revision & Practice | SSC CGL 2026"
 ],
 "_hw-p5R2WpQ": [
  "2026-05-06",
  "SSC Coaching by Oliveboard",
  "Sentence Improvement & Phrase Replacement - Part 1 | SSC CGL CHSL CPO MTS 2026 English"
 ],
 "uC8Ku8_GuS4": [
  "2026-08-25",
  "Learn Easy English",
  "SYNONYMS vs ANTONYMS ✅ | All you need to know! | Meanings, sentences & full list of 300+ examples"
 ],
 "XBm_NxPaFLg": [
  "2026-08-07",
  "Maya and Mary",
  "Homophones for Kids 🔊 Same Sound, Different Meanings! | Easy English Words"
 ],
 "0nFaa2V9Zpg": [
  "2026-01-11",
  "Learn English | Let's Talk - Free English Lessons",
  "Advanced English Idioms | 10 Must-Know Phrases For Fluent English Speakers | English With Ananya"
 ],
 "h5A760AsQt8": [
  "2026-01-19",
  "SSC Coaching by Oliveboard",
  "SSC CGL Reasoning Demo Class 2026 | Number Series Part 1 | SSC CGL Reasoning Preparation 2026"
 ],
 "bTUG6HgoLUU": [
  "2026-04-11",
  "SSC Railways Coaching [English Medium]",
  "Analogy | Mixed Practice | SSC CGL Reasoning 2026 | English Medium"
 ],
 "1_g5swb56yY": [
  "2026-07-20",
  "Bank Exams English Medium Oliveboard",
  "Coding Decoding New Pattern Questions | Reasoning Foundation | English Medium | Oliveboard"
 ],
 "IbKm3gKSSX4": [
  "2026-06-05",
  "SSC Railways Coaching [English Medium]",
  "Direction Sense - SSC CGL Crash Course - New Batch Demo Class | SSC CGL 2026"
 ],
 "KwYPUwM38Jc": [
  "2026-07-29",
  "Bank Exams English Medium Oliveboard",
  "Ranking & Ordering | Reasoning Foundation Batch | English Medium | Oliveboard"
 ],
 "7h61toowqls": [
  "2026-06-19",
  "SSC Railways Coaching [English Medium]",
  "Order and Ranking | Reasoning | Revision & Practice | SSC CGL CHSL MTS 2026"
 ],
 "p1H2L1hZjxw": [
  "2026-06-15",
  "Bank Exams English Medium Oliveboard",
  "Syllogism | Rules and Basic Keywords | REASONING Foundation Batch | Banking & Insurance Exams"
 ],
 "WeWXPNXmSVo": [
  "2026-08-10",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL 2026 | Venn Diagram | Reasoning Free Class | SSC CGL Practice Course | Oliveboard"
 ],
 "qdPoD15h3ZU": [
  "2026-05-07",
  "SSC Railways Coaching [English Medium]",
  "SSC Selection Post Reasoning Practice Set 2026 | Counting of Figures | Crash Course Demo Class"
 ],
 "ryCGXiIPlRI": [
  "2025-11-19",
  "SSC Railways Coaching [English Medium]",
  "SSC CGL/CHSL/MTS 2025-26 | Social/Emotional Intelligence & Ethical Dilemma Part 1| By Marut Sir"
 ],
 "LQ3NNdM-XN4": [
  "2026-04-06",
  "Drishti IAS : English",
  "Indus Valley Civilization, Mauryan Architecture | History | Prelims 2026 | Drishti IAS English"
 ],
 "E9sCwLAweJE": [
  "2026-01-05",
  "Drishti IAS : English",
  "How Arthashastra Shaped the Mauryan Empire? | Saptang Theory | History | UPSC | Drishti IAS English"
 ],
 "ucFZyUDJ3n4": [
  "2026-02-23",
  "Entire History hub",
  "World War 1: The Full History 1914 to 1918 (Complete Story in Hindi)"
 ],
 "UzL4DipJ7QU": [
  "2026-03-15",
  "Drishti IAS",
  "NCERT Foundation Series | World Geography Map-Based PYQs | UPSC | Drishti IAS"
 ],
 "k1GF5s9hfsA": [
  "2026-01-30",
  "Drishti IAS",
  "River Systems in India | Source, Drainage Basin and Types of Rivers | UPSC | Drishti IAS"
 ],
 "6Q7g-NnAGME": [
  "2026-05-04",
  "Ravi Aditi Classes",
  "India & Neighbouring Countries in English | Indian Geography Gk Question For SSC, UPSC, Railway Exam"
 ],
 "FEWU_F3qzYs": [
  "2026-03-18",
  "Drishti IAS",
  "Earthquakes, Volcanoes and Tsunami Explained | UPSC Geography | Drishti IAS"
 ],
 "7LtKuIpYIEE": [
  "2026-04-08",
  "Drishti IAS",
  "ITCZ Explained: Indian Monsoon & Pressure Belts | UPSC | Geography | Drishti IAS"
 ],
 "ik6xKBdHbxs": [
  "2026-12-16",
  "Drishti IAS : English",
  "Fundamental Duties Explained | Article 51A  | Polity | UPSC | Drishti IAS English"
 ],
 "s0p4SCg3cA8": [
  "2026-02-08",
  "Drishti IAS",
  "Parliamentary Procedures Explained | Question Hour | Zero Hour | Motion | UPSC | Drishti IAS"
 ],
 "AMEoOyOuRvA": [
  "2026-04-29",
  "Drishti IAS : English",
  "Women & Panchayati Raj Explained | Social Justice | Drishti IAS English #WomenInPanchayatiRaj"
 ],
 "b6VihVWdNGg": [
  "2026-04-02",
  "Drishti IAS : English",
  "Economy MCQs Revision | Core Inflation | Engel’s Law | Consumer Price Index | Drishti IAS English"
 ],
 "XmMeDxLdLuk": [
  "2026-01-08",
  "Chandan Logics - English",
  "Light (Physics) | Complete Concept + MCQs | General Science | One-Shot Revision"
 ],
 "zMfs-3xQjpg": [
  "2026-06-23",
  "SSC Railways Coaching [English Medium]",
  "Biology: Cell - The Unit of Life | SSC CGL & Railway Exams 2026 | General Science"
 ],
 "u9Gp2d3MU4Q": [
  "2026-03-13",
  "Drishti IAS",
  "Environment and Ecology | Ecosystem | UPSC Prelims 2026 | Episode 1 | Drishti IAS"
 ],
 "V6DehyWqZ5k": [
  "2026-03-19",
  "Drishti IAS : English",
  "Important Government Schemes for UPSC Prelims 2026 | Ministry of Agriculture | Drishti IAS English"
 ],
 "IQEfsEZ7pBY": [
  "2026-03-31",
  "Drishti IAS",
  "Space Technology for UPSC Prelims 2026 | Launch Vehicles, Orbits & Cryogenic Engine | Drishti IAS"
 ],
 "WGR0AFFaxwE": [
  "2025-07-24",
  "Digital Trail Guide",
  "Computer Basics for Absolute Beginners 🖥️ Step-by-Step Tutorial"
 ],
 "WyQGeX3qE9Q": [
  "2026-03-22",
  "Tech Pulse Labs",
  "Input and Output Devices Explained | Computer Basics for Beginners"
 ],
 "v9krdfj5Su8": [
  "2025-09-16",
  "Computer Tech Academy",
  "RAM vs ROM | Difference Between RAM & ROM in Computer Fundamentals | Computer Tech Academy"
 ],
 "krcmIa0nOL8": [
  "2026-10-08",
  "Presley's Digital Kitchen",
  "File Types & Extensions Explained | .PDF, .JPG, .DOCX, .EXE & More | Lesson 7"
 ],
 "S7jmczTh41M": [
  "2026-10-08",
  "Digital Dreams ICT Academy",
  "How to Use a Windows Computer: Complete Beginner’s Guide"
 ],
 "8makBUgQs2Y": [
  "2026-10-06",
  "Brett In Tech",
  "20 Useful Keyboard Shortcuts You Need to Know! (Windows) 2026"
 ],
 "c_Y7tWPj1ag": [
  "2025-06-16",
  "Raza Digital Academy",
  "Microsoft Word Tutorial for Beginners 2026 | Step-by-Step Guide in Simple English | Ms Word tutorial"
 ],
 "Ai0MV7twEBE": [
  "2026-03-30",
  "Kevin Stratvert",
  "How to Use Excel for Beginners in 10 Minutes"
 ],
 "Eeurp5vpCrc": [
  "2026-03-12",
  "PowerPoint Studio | SlideWhizz",
  "PowerPoint Tutorial for Beginners 2026 - Everything You Need to Know"
 ],
 "9uvbcsUF6vo": [
  "2026-06-11",
  "Érika Melo",
  "Email for Beginners: Learn in 10 Minutes"
 ],
 "3rfLhqRrBn0": [
  "2026-10-16",
  "Sunny Dimalu The Cyborg",
  "Animated Computer Networks Full Course For Beginners (4.5 Hours) | OSI, TCP/IP, DNS & more"
 ],
 "3mWsKH2513U": [
  "2025-10-20",
  "explain dot exe",
  "Every Computer Virus Explained As Easily As Possible For Beginners"
 ],
 "MHJrCZtzKkI": [
  "2026-08-19",
  "Anson Alexander",
  "How to Type Without Looking at the Keyboard"
 ],
 "Wg0RwwZMM88": [
  "2026-07-28",
  "Your Tech Girl",
  "Improve Your Typing Speed & Accuracy | Interactive Practice Platform"
 ],
 "O6kBwWhFUYs": [
  "2026-10-02",
  "PARMAR SSC",
  "SSC CGL 2026 | MEAN, MEDIAN AND MODE IN DI | MATHS HOTSHOT"
 ],
 "gmpM__rNPwc": [
  "2026-07-21",
  "Artificial Intelligence by SIS",
  "Part 2: Variance, S.D., Moments, Skewness & Kurtosis in Statistics in Hindi"
 ],
 "U5Akio8LmXs": [
  "2026-08-13",
  "INSIGHTS STATISTICS ACADEMY",
  "🔥 Correlation & Regression Problems | Most Important Questions for APPSC & TGPSC | ASO/MPSO 2026"
 ],
 "0o1JNFw3sQw": [
  "2026-02-28",
  "Abhas Saini Maths",
  "PROBABILITY FULL CONCEPT | TOP 15 QUESTIONS | LATEST PYQ MUST FOR CHSL MAINS AND CGL MAINS #sscmaths"
 ],
 "iPDPELa8HDc": [
  "2026-08-18",
  "Statistics by Punam",
  "SAMPLING - Complete Course in 3 Hours | Sampling in Statistics| ONE SHOT VIDEO| Statistics by Punam|"
 ],
 "cp9SL1gpQIQ": [
  "2026-01-28",
  "Statistics by Punam",
  "Analysis of Variance (ANOVA)|ONE SHOT VIDEO|Solved examples|Competitive exams|Statistics by Punam|"
 ],
 "kkVZn-DP7O4": [
  "2026-10-29",
  "Maths Mania",
  "Bayes’ Theorem Without Formulas 🔥 | SSC CGL Mains 2026 | Probability Made EASY!"
 ],
 "pMfiLA_eESs": [
  "2026-07-23",
  "Statistics Curiosity",
  "Normal Distribution Moments Solved Question | CSIR NET & IIT JAM Stats MCQ"
 ],
 "9-NJ4GAQY98": [
  "2026-07-23",
  "The Economics Guru",
  "Index Number (निर्देशांक) | Meaning, Definition & Importance l Formula | Statistics Lecture 28"
 ],
 "u5FzknAoc68": [
  "2026-08-03",
  "The Last Bench Teacher",
  "The Ultimate Guide to Accounting for SSC CGL AAO | Lecture 3"
 ],
 "x5rht6osSZw": [
  "2026-06-04",
  "GKPro Academy - CA Prep",
  "Accounting Process & Double Entry System | CA Foundation Accounting Lecture 12"
 ],
 "rRQT59LkJN4": [
  "2026-08-10",
  "AR Parwaaz Academy",
  "Ledger in Accounting ✅ | FAA 2026 | Complete Theory Revision + MCQ Practice | JKSSB FAA 2026 |"
 ],
 "n_b-rMfwbR8": [
  "2026-08-25",
  "CWG for BCom",
  "Trial Balance in One Shot | Financial Accounting chapter 6 | BCOM/BBA Sem 1st | CWG for BCOM"
 ],
 "08vtoJEbMGw": [
  "2025-10-01",
  "CA Wallah by PW",
  "CA Foundation Accounting: Bank Reconciliation Statement | Free Chanakya 3.0 | CA Manish Mahajan Sir"
 ],
 "CHMO98Po3qo": [
  "2026-09-08",
  "The Last Bench Teacher",
  "Final Accounts Complete/ Trading, P&L & Balance Sheet | AAO Lecture Series 17"
 ],
 "g6R2BCukkLg": [
  "2026-05-15",
  "GCA",
  "Trading Account | Profit & Loss Account | Balance Sheet | Final Accounts"
 ],
 "pVAMMz3kH9Q": [
  "2026-10-05",
  "nc study",
  "Capital Expenditure vs Revenue Expenditure | Easy Trick & Examples | BBA/BBM Financial Accounting"
 ],
 "Otu-bM9M86Q": [
  "2026-03-12",
  "Deeceeline CA",
  "Depreciation Accounting | Part 1 | Accounting | CA Foundation | Aarambh Series"
 ],
 "0iwjHXsTAo4": [
  "2026-08-20",
  "The Last Bench Teacher",
  "SSC CGL AAO Paper 3: Master Inventory Valuation in Minutes"
 ],
 "qUYDBXG1cGg": [
  "2026-06-25",
  "Gyan आश्रम Commerce - Hindi Medium",
  "Class 12 Accounts Chapter 1 | Not for Profit Organisation Numericals | Lec-05 | Vijay Sir"
 ],
 "M7z-Q1RmguI": [
  "2026-04-26",
  "CA Wallah by PW",
  "CA Foundation Accounting: Bills of Exchange & Promissory Notes | Accounts | CA Manish Mahajan"
 ],
 "_2YaSDV_4G4": [
  "2026-01-08",
  "NEX Edu Classes | Calcutta University",
  "Self Balancing Ledger | BCom Semester 1 CCF | FA | Calcutta University | One Shot Marathon 2026"
 ],
 "78Rst1c2gZA": [
  "2026-09-20",
  "Adda247 SSC CGL",
  "SSC CGL 2026 POLITY CLASS | CONSTITUTIONAL BODIES FOR CGL, CHSL & CPO 2026 | POLITY BY ARUN SIR"
 ],
 "NaoV4yOiCdM": [
  "2026-08-25",
  "B.Com Wallah by PW",
  "Scarcity, Opportunity Cost & PPC | Micro Economics | B.Com Foundation | B.Com 2026"
 ],
 "WEdESDw8rTQ": [
  "2026-07-12",
  "Allrounder GS",
  "Demand & Supply | मांग एवं पूर्ति | SSC CGL/CHSL | Theory + MCQs"
 ],
 "JIj36_X5cB8": [
  "2026-09-18",
  "PARMAR SSC",
  "ELASTICITY OF DEMAND | SSC SELECTION POST & CGL 2026 | ECONOMICS HOTSHOT"
 ],
 "k4lroTU2z7Y": [
  "2026-07-26",
  "PW Commerce Wallah Class 11",
  "Consumer Equilibrium Class 11🔥| Class 11 Economics One Shot🎯| PW Commerce Wallah"
 ],
 "hT8cLr2LV1s": [
  "2025-06-30",
  "PW Commerce Wallah Class 11",
  "Consumer Equilibrium Class 11 | Class 11 Economics One Shot🎯| Pace Commerce"
 ],
 "oXZqKb2-uag": [
  "2026-02-25",
  "Siddhi Prep",
  "Economics for SSC 2026 (Part 3) | Production, Cost & Market Structures | GS ASTRA Series"
 ],
 "y-9JeJ913Mw": [
  "2026-04-01",
  "ECOHOLICS - Largest Platform for Economics",
  "Market Structures for Indian Economic Service 2026 | Perfect Competition, Monopoly & Answer-Writing"
 ],
 "Lzo2h9MH1UI": [
  "2026-05-19",
  "Gs by vishnu sir",
  "Complete Indian Economy | Agriculture and Allied Sectors | Indian Economy One Shot"
 ],
 "KoPJvHpaqw8": [
  "2026-09-12",
  "PARMAR CLIPS",
  "SSC CGL 2026 : NATIONAL INCOME | MOST IMPORTANT ECONOMICS TOPIC"
 ],
 "O8gkpm0AS3U": [
  "2026-09-21",
  "PARMAR CLIPS",
  "SSC CGL 2026 | Poverty Line | MOST EXPECTED Questions | Economics Revision"
 ],
 "-m6wWeIRxPY": [
  "2026-07-02",
  "Adda247 SSC CGL",
  "SSC CGL 2026 ECONOMICS CLASS | UNEMPLOYMENT MCQs | SSC CGL, CHSL & CPO ECONOMICS PYQ | BY ARUN SIR"
 ],
 "RI2ytROdN50": [
  "2026-09-17",
  "PARMAR CLIPS",
  "LPG Reforms 1991 Explained in 60 Seconds | SSC CGL Economics"
 ],
 "sB2WxO6u7Wo": [
  "2026-03-13",
  "PARMAR CLIPS",
  "MONEY AND BANKING | RRB NTPC ECONOMICS HOT TOPICS | SSC CGL, CHSL, MTS, GD GK | PARMAR SSC CLIPS"
 ],
 "cGc_ytRU10c": [
  "2026-09-05",
  "CA Parag Gupta",
  "Government Budget Class 12 Economics ONE SHOT 🔥 | Macroeconomics | CBSE Board 2027"
 ],
 "SfR6bvDVeq4": [
  "2026-02-01",
  "PARMAR SSC",
  "BUDGET 2026-2027 IN A GLIMPSE | FOR SSC & ALL GOVT. EXAMS"
 ],
 "8UTPivx5G14": [
  "2026-12-04",
  "SANSKRITI IAS",
  "What Is E-Governance? | Role of ICT in Governance Explained | By- CBP Srivastava Sir"
 ],
 "JnhDK2chWEk": [
  "2026-01-27",
  "CodeLucky",
  "Organizing Data: Frequency Distributions (Statistics for Beginners)"
 ],
 "OmCPPHa9zHY": [
  "2025-03-02",
  "GoTutor Math",
  "Mean, Median, Mode & Range │ Statistics"
 ],
 "FdOCkjb-t58": [
  "2026-12-26",
  "Mohit Decodes",
  "Statistics for Data Analysts: Variance & Standard Deviation in Excel | Tutorial #26"
 ],
 "uE44GJDJQ9o": [
  "2026-08-28",
  "LEARN & APPLY : Lean and Six Sigma",
  "Correlation vs Regression: The Difference Most People Get Wrong"
 ],
 "1IIVimo46mc": [
  "2025-10-16",
  "Jonathan Robinson",
  "Conditional Probability | GCSE Grade 9 Maths | Mr Mathematics"
 ],
 "jyMPkvofN20": [
  "2026-04-19",
  "DataMListic",
  "Random Variables - Explained"
 ],
 "UHHWK3sRTD8": [
  "2026-12-01",
  "Alex The Analyst",
  "Sampling | Intro to Statistics"
 ],
 "_HOW_zFRCpk": [
  "2026-02-22",
  "jbstatistics",
  "Hypothesis Testing: Introduction | Full Lecture (Intro Stats)"
 ],
 "WS1UCIdjLao": [
  "2026-08-05",
  "CONTENT-ACADEMY",
  "One-Way ANOVA Explained | Definition & Step-by-Step Computation"
 ],
 "5Ws8q45lgSo": [
  "2026-07-23",
  "Biostatsquid",
  "Introduction to time series analysis: simply explained with examples"
 ],
 "xlxaa9YhT6A": [
  "2025-05-21",
  "Socratica",
  "Normal Distributions Explained – With Real-World Examples"
 ],
 "5ThiEJ4Xnf4": [
  "2026-01-12",
  "Management e Learning",
  "What is Index Number in Statistics? | Meaning, Characteristics, Uses & Types of Index Numbers"
 ],
 "N_aSoxK0KN4": [
  "2026-05-13",
  "Corporate Affairs",
  "Double Entry System Explained | Golden Rules of Accounting & Examples"
 ],
 "Rh8y8_myC3Y": [
  "2026-08-03",
  "The Applied Analyst",
  "Journal Entries Explained: Journal, Ledger and Trial Balance"
 ],
 "hzuJHNnmSRM": [
  "2026-02-08",
  "Accounting Stuff",
  "TRIAL BALANCE: Explained in (Almost) 2 Minutes!"
 ],
 "6tYH4lifTjE": [
  "2025-09-30",
  "Accounting Path",
  "Profit & Loss Account Explained | Format, Examples & Easy Explanation | P&L A/c Prepare | Video 8"
 ],
 "3hadjkaJ-gE": [
  "2026-07-02",
  "Tom Clendon ACCA SBR",
  "Accounting for Plant, Property and Equipment with IAS 16"
 ],
 "HfXa7Jq9seI": [
  "2025-12-12",
  "SkillUp Smart",
  "Inventory Explained in Accounting | FIFO, Cost of Sales & NRV Guide"
 ],
 "mLLMNdQr0uA": [
  "2026-02-24",
  "Joe Blogs",
  "What is Economics? Scarcity & Opportunity Cost Explained (Economics Made Simple)"
 ],
 "_1iSClnYkWs": [
  "2026-01-07",
  "UChicago Kenneth C. Griffin Dept. of Economics",
  "The Price Elasticity of Demand | Economics For Everyone"
 ],
 "An5cKzgOheo": [
  "2025-11-06",
  "Business with Mr. G",
  "Market Structures Explained | Economics made easy!"
 ],
 "FX5vkzc9yHA": [
  "2026-03-16",
  "Joe Blogs",
  "Unemployment Explained: Frictional, Structural and Cyclical Unemployment - Economics Made Simple"
 ],
 "Wdl3Uaw4Hao": [
  "2026-07-26",
  "Educo Global - Multi-Language Economy",
  "Money, Banking & Inflation Explained"
 ],
 "tOSh1NcmGfU": [
  "2026-09-03",
  "NPTEL-NOC IITM",
  "E - Governance Systems & Frameworks"
 ],
 "Lc79W9d92ZU": [
  "2026-06-13",
  "saikiranudayana",
  "Complete Statistics Course in Telugu | 6 Hours Full Course for Data Analytics & Data Science"
 ],
 "zvQJRAmJcLM": [
  "2026-04-10",
  "Vedantu Telugu",
  "Probability, Random Variables & Measures of Dispersion | Class 12 | AP TS EAPCET 2026 | Uma Ma'am"
 ],
 "5jQPPjfJlhk": [
  "2025-09-23",
  "PythonLife",
  "Conditional Probability | Probability | Statistics | Machine learning in Telugu"
 ],
 "L1pJPAdzlak": [
  "2025-08-16",
  "ECE Engineering Prof. Raju",
  "Baye's Theorem in Telugu,Bayes theorem using condtional Probablity,Randomvariables,Total Probability"
 ],
 "9Dsgnnroafk": [
  "2025-09-23",
  "PythonLife",
  "Normal Distribution | Statistics in Telugu | Machine Learning in Telugu"
 ],
 "GWKa0ZRf_yw": [
  "2026-09-10",
  "Venki Tally Tech",
  "Introduction to Accounting in Telugu | Accounting Basics for Beginners | Tally Course Day 1"
 ],
 "r6cGarZ41_I": [
  "2025-07-22",
  "Important Essay Writing",
  "Journal & Ledger Explained in Telugu & English 🔥 | Accounting Basics for Beginners | Easy Examples!"
 ],
 "ELU8rU_NOKc": [
  "2026-08-04",
  "Venki Tally Tech",
  "BRS in Tally Prime 7.1 Telugu | Bank Reconciliation Statement Explained with Practical Examples"
 ],
 "EVglS8FtBhk": [
  "2026-02-28",
  "Chepuri Rajesh",
  "Degree 2nd Semester Accounts Unit-3 Bills of Exchange All Types of Problems Explanation In Telugu."
 ],
 "2-uRX8GgnqI": [
  "2026-12-10",
  "Mr. Competitive",
  "Demand & Supply in Telugu 🥭✈️ | Law of Demand, Supply, Equilibrium | Economy Basics #3 #shorts"
 ],
 "RShi4_jQyCI": [
  "2026-12-02",
  "Chandan Logics - TELUGU",
  "INDIAN ECONOMY | NATIONAL INCOME COMPLETE CONCEPT 🔥 GDP, GNP, NNP, NDP & Important MCQs"
 ],
 "fEnA1gRZEZM": [
  "2026-03-06",
  "Dr. Alladi Anjaiah Economy",
  "Unemployment - నిరుద్యోగం Most Important Bits | Indian Economy Classes | Dr Alladi Anjaiah Sir"
 ],
 "SgfcY9HJD1g": [
  "2026-08-19",
  "DMT LOGICS",
  "Degree 5th Sem E-Governance National E-Governance Plan With Scope (NeGP) Important Questions"
 ],
 "ZZl11hVDrx0": [
  "2026-09-23",
  "Adda247 SSC Exams",
  "SSC CGL Maths Marathon 2026 | SSC CGL Statistics One Shot + Expected Questions | By Pushpendra Sir"
 ],
 "qOE12-rfwwQ": [
  "2026-09-24",
  "PARMAR SSC",
  "SSC CGL 2026 | AVERAGE OF NUMBERS IN AP | MATHS HOTSHOT"
 ],
 "r9jW9ikIWwk": [
  "2026-07-06",
  "CAREER DEFINER",
  "🔥Average & Ages in ONE SHOT || FREE Quant Crash Course for Bank Exams 2026 By Kaushik Mohanty ||"
 ],
 "4SQJZp4mztE": [
  "2026-01-30",
  "SSC Wallah",
  "SSC Maths Classes 2026 | Average : Basic Concepts | Cricket Based Questions | By Shubham Sir"
 ],
 "GO7xH9B7dzE": [
  "2026-05-29",
  "SolveStepMath",
  "Proportional Reasoning:  Finding Average Monthly Expenses"
 ],
 "fcQESMxWdQ8": [
  "2026-06-14",
  "SelectionWay Maths",
  "AVERAGE | Best Trick to find correct average from wrong average 🔥 By Gagan Pratap Sir #ssc #railw..."
 ],
 "yYFiGbfzYxw": [
  "2026-12-16",
  "Maths Mania : Railway Exams",
  "Complete Maths in One Video | All Arithmetic Chapters | All Topics Covered | SSC & Railway Exams"
 ],
 "djt7HNVSYYg": [
  "2026-06-20",
  "Prodigy Mathematics",
  "[Lesson 23, Fun Math] Probability: The Secret Math Behind Coins, Dice, and Everyday Decisions"
 ],
 "5272m3BKNUo": [
  "2026-02-17",
  "Bhutesh Sir Maths (e1 coaching)",
  "Percentage (प्रतिशत) | Election Based Questions & Concept for SSC CGL, CHSL, CPO, MTS Aspirants"
 ],
 "1rgkryk0FTk": [
  "2026-03-28",
  "e1 coaching center (Bhutesh Sir Maths)",
  "Algebra Rare Identities Explained 🔥| Every Student Must Know (with Top SSC Ques.) | Bhutesh Sir"
 ],
 "5tBcXkvPaIQ": [
  "2026-03-13",
  "Bhutesh Sir Maths (e1 coaching)",
  "Frustum (3D Mensuration) in One Video 🔥| Full Concept | Most Expected Questions | Bhutesh Sir #ssc"
 ],
 "C3sG7L9f8NM": [
  "2026-09-16",
  "PARMAR SSC",
  "SSC CGL 2026 | MATHS HOTSHOT | NUMBER SYSTEM CLASSIFICATION"
 ],
 "CiGP59JWv6o": [
  "2026-02-09",
  "ScaleUp Selections",
  "Ratio and Proportion 🔥 | Third, Fourth & Mean Proportional | Cross Multiply Method | Shivam Sir"
 ],
 "n8KceyGqi04": [
  "2026-07-18",
  "Zentrix Academy",
  "Ratio of Ages Tricks | SSC CGL Maths | Age Ratio Questions with Shortcuts & Tricks"
 ],
 "rJnbDdSDiW4": [
  "2026-10-11",
  "Adda247 SSC Exams",
  "Ratio Shifting Concept | Maths Ratio Shifting Concepts & Tricks for CGL, CHSL & CPO Exams"
 ],
 "Wwxk7h55T88": [
  "2026-06-25",
  "Maths Mania Concepts",
  "Weighted Average Complete Topic in One Shot | Complete Percentage Concept + PYQ | SSC CGL 2026"
 ],
 "m2mk7Oc0HFc": [
  "2026-06-08",
  "PARMAR CLIPS",
  "PROFIT AND LOSS | GIVING ITEMS FOR FREE | MATHS CONCEPT SERIES FOR SSC & RAILWAY EXAMS 2026"
 ],
 "vtZuGHatKPI": [
  "2026-02-04",
  "ScaleUp Selections",
  "Dishonest Shopkeeper Profit and Loss 🔥 | False Weight & Seller Tricks | SSC & Banking | Shivam Sir"
 ],
 "cRHwh18blSI": [
  "2026-07-04",
  "PARMAR CLIPS",
  "SIMPLE AND COMPOUND INTEREST DIFFERENCE | MATHS CONCEPT SEREIS FOR SSC & RAILWAY EXAMS"
 ],
 "4vNdP7QXzK0": [
  "2026-05-24",
  "Exam Grip",
  "AVERAGE Concept #2 | QUESTIONS BASED ON REPLACEMENT | SSC CGL Railway NTPC Maths"
 ],
 "5PGRVs_UW2I": [
  "2026-05-01",
  "New Lakshya Academy",
  "SSC Maths by Vikas Sir 🔥 | Percentage (Price, Consumption, Expenditure) Complete"
 ],
 "RV7cn6tRwwQ": [
  "2026-01-29",
  "Rakesh Yadav",
  "Simple Interest | Equal Interest Based Question | Simple Interest by Rakesh Yadav Sir #maths"
 ],
 "AKTb9bAO-mk": [
  "2026-09-09",
  "Abhas Saini Maths",
  "Railway Group D Compound Interest 🔥 8% ही Solve कर पाए | Half-Yearly CI Questions |  Abhas Saini"
 ],
 "yaTDkptSNZM": [
  "2026-03-09",
  "COMPETITIVE LENS",
  "Compound Interest Instalment🔥 Full Concept + Recent Questions | OSSC CGL & OSSSC |"
 ],
 "xs2hMTlhwEo": [
  "2026-07-28",
  "Maths Mania Concepts",
  "Simplification Based Trigonometry | Most Important Trigonometry Concept | SSC CGL Railway Maths"
 ],
 "70XBKFZWNC4": [
  "2026-07-30",
  "Maths Mania Concepts",
  "Trigonometry Based Quadratic Equations Questions | Most Important SSC CGL Concept in one Shot"
 ],
 "MW-SX89e9v0": [
  "2026-11-18",
  "UDYO",
  "Trailing Zeros in Factorial in Telugu | Quick Method with Examples"
 ],
 "kEzh4k4diYc": [
  "2026-03-23",
  "GCSE Maths Pro",
  "EVERYTHING PROPORTION in 20 minutes! | GCSE Maths Pro"
 ],
 "f9VdNFu3sAU": [
  "2026-10-07",
  "Maths Level Up",
  "Percentage Increase & Decrease (Multipliers) | GCSE Maths Grade 4"
 ],
 "tuLRNDSY-hs": [
  "2026-10-29",
  "1st Class Maths",
  "Relating Ratio to Fractions/Percentages - GCSE Maths"
 ],
 "FiZ9wpQAFwc": [
  "2026-12-26",
  "MathSci EZ",
  "Repeated Percentage Change | Compound Interest & Depreciation | GCSE Maths Homework Answers"
 ],
 "hTRYzJcZCxQ": [
  "2026-10-30",
  "Khan Academy India - English",
  "Intro to the Polynomial Remainder Theorem | Math | Khan Academy (IN accent)"
 ],
 "VPcyDm37gPI": [
  "2026-06-16",
  "Mathnetics by SRS",
  "GCSE Circle Theorems #2 | Angles in the Same Segment Circle Theorem (Proof + Exam Questions)"
 ],
 "7p3YR2wYT7U": [
  "2026-07-21",
  "Khan Academy",
  "Calculating dimensions of a cone | 8th grade math (IM® v.360 aligned) | Khan Academy"
 ],
 "R2uYt9mUGY0": [
  "2026-05-22",
  "Ramachandran Seerangan",
  "CMA Foundation | Continued Proportions Decoded : The Complete Proof"
 ],
 "yASCycDg6M4": [
  "2026-04-13",
  "Future Study Point",
  "Income Ratio 3:4 and Expenditure Ratio 5:7 | Aryan & Babban Save ₹15,000 Each | Find Monthly Incomes"
 ],
 "gdYPdRIRwOg": [
  "2026-09-21",
  "abhinay sharma shorts",
  "Milk & Water Mixture का सबसे खतरनाक सवाल 🔥 | Ratio & Replacement Trick | SSC CGL 2026 Maths#ssc"
 ],
 "z4U6H29FDDI": [
  "2026-04-03",
  "The Quant Mentor",
  "99% Get This CAT PYQ Wrong | Mixture Profit Trap #CATPYQ #CATQuant"
 ],
 "2vkCNtNjxcs": [
  "2026-05-08",
  "Mathematics with Teacher Abas",
  "#46 Word Problems in Percentage | Finding the Remaining Percentage"
 ],
 "q7FRdcYSoiI": [
  "2026-09-08",
  "Knowledge Capsule",
  "300+ in JAMB Mathematics EP 4 – Percentage Error | Learn How to Solve Percentage Error Questions 📚🎯"
 ],
 "AhfzMI2ezHk": [
  "2026-09-08",
  "Bhrugesh Sirs ANYTIME MATH_ATM_Academy",
  "Type 8 – Same Selling Price | Profit & Loss | Grade 8 Maths"
 ],
 "C1LJ5b_jFZM": [
  "2026-06-04",
  "PARMAR CLIPS",
  "PROFIT AND LOSS | SUCCESSIVE DISCOUNT QUESTIONS | IMPORTANT FOR ALL SSC & RAILWAY EXAMS 2026"
 ],
 "YCKqewM5CPg": [
  "2026-09-16",
  "sach kumar",
  "X & Y Alternate Days Work Problem 🔥 | Time & Work Trick | SSC MATHS PYQ"
 ],
 "62Zsku6wd7Y": [
  "2026-09-27",
  "AIStudyRoom",
  "How Long Does a Train Take to Cross a Platform? 🚆🤯 | Train Problems | IIT Foundation Maths"
 ],
 "N8Ol6iOPDSI": [
  "2026-07-11",
  "Meghdeep Academy 9th & 10th",
  "🚀Arithmetic Progression | One Shot🎯 | Complete Chapter | Class 10 Maths | CBSE 2026-27"
 ],
 "fDDleken4YM": [
  "2026-04-27",
  "Padhai Se Rishta",
  "HCF LCM Remainder based word problems | Class 10th maths | Chapter 1 Real Numbers |#hcf #lcm"
 ],
 "KU-bg6qMwGQ": [
  "2026-02-20",
  "Khan Academy India - English",
  "Linear Equations in One Variable | Linear Equations in one Variable | TG G8 | Math | Khan Academy"
 ],
 "mPZhHAqVU7U": [
  "2026-01-07",
  "Math by Tam",
  "Apollonius’ Theorem Using Coordinate Geometry"
 ],
 "FkiPIpp6eRw": [
  "2026-04-19",
  "MATHSBYDOING",
  "Parallelogram Theorems | Opposite Sides, Angles & Diagonals Explained"
 ],
 "lYqlvNo6WkA": [
  "2026-10-25",
  "StickuLab",
  "Why Is the Diagonal of a Square √2? Easy Proof #education #animation #didyouknow #science #geometry"
 ],
 "ShKrN8i8nLI": [
  "2026-05-18",
  "Maths Mania",
  "Complete Polygon Formula Revision 🔥 | All Formulas in One Shot | SSC | Railway | All Govt Exams"
 ],
 "np5iOe6ikbY": [
  "2026-07-01",
  "Brain Byte J9X",
  "End of chapter exercises Two parallel chords of lengths 10 cm and CBSE Class 9 Maths Ganita Manjari"
 ],
 "qcYBvvYpcEs": [
  "2026-08-23",
  "Amazing Maths",
  "CYCLIC QUADRILATERAL Explained - Opposite Angles, Exterior Angles & More"
 ],
 "0FwyKFN3-8E": [
  "2026-10-26",
  "CGRedPen",
  "Melting and Recasting Volume Is Conserved"
 ],
 "gaMZAtTjwG0": [
  "2026-10-26",
  "AllCBTs",
  "Mean, Standard Deviation & Variance | Formulas, Examples & Calculations"
 ],
 "Ekuq5HV8f9A": [
  "2026-08-29",
  "THE WISEST KING ACADEMY",
  "How to Calculate Variance, Standard Deviation & Coefficient of Variation - Statistics"
 ],
 "EDjfuPMYP2Q": [
  "2026-03-07",
  "Ajaytips",
  "Statistics Range Concept 📊 | Frequency Distribution Easy Trick"
 ],
 "o_Ee9OTZSX4": [
  "2026-01-16",
  "Nexa Classes-Deepak Antil",
  "Ex 13.2 Class 11 Maths | Chapter 13 Statistics | Mean Deviation Step by Step | CBSE Boards"
 ],
 "y7gfccjxNcc": [
  "2026-07-07",
  "UGC NET Quick Revision Notes with Garima",
  "Ogive Curve (Less Than & More Than) Explained | Cumulative Frequency Curve | Statistics"
 ],
 "qngpjLdAkrI": [
  "2026-03-03",
  "StatWalk",
  "Quartile Deviation Explained Simply | Definition, Formula & Easy Example."
 ],
 "KFBwTnpOCWk": [
  "2026-07-27",
  "NONNY TUTORIALS",
  "Probability of Coins[Maths]#Probability #coins #Maths #Mathematics #education"
 ],
 "AtJ-kRmduNQ": [
  "2026-01-29",
  "ZERO MATH (Zero.Math)",
  "#probability Class 10 | Playing #cards Questions | Step by Step Solution | #mathstricks"
 ],
 "K48fN_0TPBA": [
  "2026-09-30",
  "JEE Wallah",
  "PERMUTATIONS AND COMBINATIONS in One Shot | All Concepts & PYQs Covered | Class 11th JEE Maths"
 ],
 "CfNpgDLSV8k": [
  "2026-08-07",
  "Nail IB",
  "Probability Without Replacement | Can You Solve This?"
 ],
 "y9mIGqrf_mM": [
  "2026-12-04",
  "Mathematics by Pooja Jaiswal",
  "Independent Events Probability in 60 Sec | Class 12 Maths"
 ],
 "7Mo0NDsVpFw": [
  "2026-04-08",
  "Faculty of Mathematics, University of Waterloo",
  "The Monty Hall Problem is Solved with MATH!!!🚪🚪🚪"
 ],
 "XmkbgBv86xg": [
  "2026-03-12",
  "Maths by Gopinath",
  "Remainder Theorem Advanced for SSC | Fermat & Wilson Theorem | Number System | Lecture 5 • CGL/CHSL"
 ],
 "3RsWlqV8mZs": [
  "2026-10-01",
  "StudySAT",
  "SAT Math 3.2 — Percentages"
 ],
 "YJMY-RyB0BY": [
  "2026-11-19",
  "Abhyas SSC CGL",
  "Mark-up & Discount: Cost, Marked Price & Selling Price | SSC CGL Quantitative Aptitude | Lesson 2"
 ],
 "KtSrU3FsxBE": [
  "2026-06-09",
  "PARMAR CLIPS",
  "PROFIT AND LOSS | WEIGHTED AVERAGE | MATHS CONCEPT SERIES FOR SSC & RAILWAY EXAMS 2026"
 ],
 "Ff0484s-vTM": [
  "2026-03-19",
  "iBOS School",
  "R4b Fraction of an Amount Reverse | GCSE Maths | Finding the Whole from a Fraction | Grade 5–7"
 ],
 "tyCR5TZoUwk": [
  "2026-07-30",
  "Parcham Classes",
  "Trains Short Trick | Time Speed Distance | SSC CGL 2026 Maths | Parcham Classes"
 ],
 "obSsKyXc-7w": [
  "2026-08-25",
  "MAGICAL SONU MATHEMATICS",
  "Mixing Three Mixtures of Milk and Water in 5:1, 2:1, and 3:1 Ratios in a 1:2:3 Ratio BSSC"
 ],
 "Vb1OSeV5-I4": [
  "2026-05-29",
  "Ram Raghuwanshi Maths",
  "42. A is 20% more than B. B is 30% more than C. C is 10% less than D. D is 30% less than E."
 ],
 "OaMyTwlGbYA": [
  "2026-09-12",
  "MKB ONLINE GURUKUL",
  "Suppose the ratio of income to expenditure is 8 : 5. If income rises by 40% and expenditure falls by"
 ],
 "TG3jppl4nkQ": [
  "2026-02-17",
  "EXAM MAKER",
  "Two articles are bought at the same price. One article is sold at a profit of 20% and the other a..."
 ],
 "Ri3iCwEZGjA": [
  "2026-10-21",
  "MKB ONLINE GURUKUL",
  "An article is sold at a profit of 38%. If the cost price is increased by ₹20 and the selling price"
 ],
 "wnyuhi5cyQE": [
  "2026-05-09",
  "Pace Academy Gurugram",
  "Simple Interest One Shot 2026 | SI Tricks, Variable Rate & Exam Psychology in Hindi"
 ],
 "ABPFJZ6bnzU": [
  "2026-03-10",
  "Ram Raghuwanshi Maths",
  "12. A sum amounts to ₹6,600 in 2 years and ₹7,200 in 4 years at simple interest. What is the"
 ],
 "K7UI8ic7fM8": [
  "2026-02-22",
  "KTC Classes By Kapildeo Sir",
  "दर (Rate) निकालना /Compound Interest (चक्रवृद्धि ब्याज) / RLY 2026 /UPSI/ SSC/KTC By Kapildeo Sir"
 ],
 "EiIrVD7O9wA": [
  "2026-02-11",
  "ScaleUp Selections",
  "Compound Interest Smart Trick | Same Amount in 15 & 16 Years? | SSC GD Maths | Shivam Sir"
 ],
 "mhOP25xTrHk": [
  "2026-02-02",
  "StudyDoubt",
  "Two poles of equal heights are standing opposite each other on either side of the road, which is.."
 ],
 "8yFmhkgSplQ": [
  "2026-06-06",
  "padhai.Online",
  "The distance between two vertical pillars is 100 m and the height of one is double of the other. The"
 ],
 "3NJ5Y655KtM": [
  "2026-10-22",
  "Masters Professional Academy | CMA Coaching",
  "Karl Pearson's Coefficient of Skewness | CMA Foundation Paper 3 | Statistics Concept 17 | MPA"
 ],
 "VTSs4bwOps4": [
  "2026-01-15",
  "The Organic Chemistry Tutor",
  "How to Find the Missing Value of a Data Set Given the Average"
 ],
 "Nyk94d1UhxQ": [
  "2026-01-04",
  "Better Math",
  "How to Solve Mixture Problems Using Percentages"
 ],
 "KXhIn_n0pfc": [
  "2026-03-24",
  "iBOS School",
  "R12 Reverse Percentages | GCSE Maths | Finding Original Values | Grade 6–8"
 ],
 "Fxw63eUxSBQ": [
  "2026-06-09",
  "Math Teacher GOAT",
  "6th Grade Math: 2-6: Find the Whole from a Percent"
 ],
 "n-sJ5DTbQ74": [
  "2026-03-23",
  "iBOS School",
  "R11 Percentages Compound Interest Growth Decay | GCSE Maths | Compound Percentage Change | Grade 7–9"
 ],
 "Sd5HLiPp54Q": [
  "2026-09-10",
  "Greg Mat",
  "056 - PF Trick 1: Number of Factors"
 ],
 "7_L80w4SY2s": [
  "2026-08-10",
  "MarkScheme",
  "Trig Identities: the Pythagorean and Double-Angle Formulas, Explained Visually"
 ],
 "_HEF49sraFg": [
  "2026-08-30",
  "Khan Academy",
  "Proof: Trapezoid midsegment length | Geometry (FL B.E.S.T.) | Khan Academy"
 ],
 "y6bL80Ojqm4": [
  "2026-10-30",
  "See The Math",
  "Cone Volume: 3 Cones Fill 1 Cylinder"
 ],
 "0tc_fga-Tq0": [
  "2026-07-21",
  "Khan Academy",
  "Calculating dimensions of a cylinder | 8th grade math (IM® v.360 aligned) | Khan Academy"
 ],
 "Voyi0ooIZ5w": [
  "2026-11-18",
  "Khan Academy",
  "Probability of complements | AP Statistics | Khan Academy"
 ],
 "k8NaZulXEDE": [
  "2026-07-11",
  "Study Buddy PH",
  "Math 5 Term 1 Week 5: Solving Multi-Step Problems Involving Multiplication of Fractions"
 ],
 "3-QJ5hGHA8c": [
  "2026-04-24",
  "NJ Math World",
  "Mean (Average) Made Easy | Measures of Central Tendency Part 1 Complete part one video|BBA|BCom|PUC|"
 ],
 "3_kzMpY_kTs": [
  "2026-04-27",
  "Maths Basics Galaxy",
  "Profit % , Selling price Given? Find Purchase Price in SECONDS! 😱 (Grade 9 Maths Trick)"
 ],
 "cNhQDnwczHI": [
  "2026-03-05",
  "Philemathics",
  "How to Calculate Percentage Profit Quickly & Easily"
 ],
 "f4gmFTVn_Mc": [
  "2026-05-09",
  "Suresh Aggarwal",
  "Video 125 - Net Profit or Loss Percent || Two Items with Same Selling Price || Easy Trick #profit"
 ],
 "VR6mMP9Xcys": [
  "2026-04-29",
  "Maths Basics Galaxy",
  "Profit 💥- Profit percentage- Selling price- Practice problem"
 ],
 "aBEWPYZQT18": [
  "2026-10-02",
  "Vedang Classes",
  "Partnership Profit Ratio Trick 🔥 | Capital × Time | Jogesh Sir"
 ],
 "aS9ySvAyCyQ": [
  "2026-06-09",
  "Debit Empire",
  "Salary or Commission to Partners | Class 12 Accountancy | Partnership Fundamentals (2026-27)"
 ],
 "Y_2KYAxeie8": [
  "2026-01-18",
  "CodeLucky",
  "Algebra: Investment Word Problems with Simple Interest Explained"
 ],
 "PhnRiQwpGpw": [
  "2026-03-25",
  "Math Rescue",
  "Compound Interest Explained (Quarterly, 6 Months vs 1 Year) | MathRescue"
 ],
 "t83mCYfCw2o": [
  "2026-09-14",
  "Lovely Teacher Pavneet Kaur",
  "Simple Interest vs Compound Interest 🔥 | SI vs CI Explained | Class 7–8 Maths"
 ],
 "ouurQNicxHk": [
  "2026-08-14",
  "ICSE PRUDENCE COACHING",
  "Time Speed & Distance: Partial Speed Short Tricks | SSC CGL, RRB NTPC, WBCS | ICSE PRUDENCE"
 ],
 "gVU9XXjtCXw": [
  "2026-07-25",
  "Super Infinity - Anand Kumar",
  "Why LCM(a,b) x HCF(a,b) = ab"
 ],
 "wpLJKuBZaTc": [
  "2026-06-28",
  "Past Questions Explained",
  "Trigonometry: Find the Height of a  Tower Height Using Two Angles of Elevation | WASSCE 2018 Maths"
 ],
 "TG-bm-aIxug": [
  "2026-06-09",
  "padhai.Online",
  "The angle of elevation of the top of a tower from two points distance a m and b m from the base in"
 ],
 "v_A-0fa_hI0": [
  "2026-04-05",
  "MATHSBYDOING",
  "Angle of Elevation & Depression | Trigonometry Word Problems Explained"
 ],
 "9OE35jAUveI": [
  "2026-10-10",
  "MathSimplifiedbyHM",
  "Ratio of Areas of Triangles: Base & Height Rule in 3 Steps #Math #Geometry"
 ],
 "AGd4K0MrgsY": [
  "2026-09-06",
  "quickmathvideo",
  "Rectangle Word Problem | Perimeter Equation | Grade 10 Math"
 ],
 "JZzbXwyvhgY": [
  "2026-01-09",
  "praveshsirclases",
  "A wire is in the from of a circle of radius 42 cm. if it is bent into a square ,then what is"
 ],
 "LVziASS_4F8": [
  "2026-05-24",
  "Dear Mathematician",
  "7. Area of the four walls of a room with length, width, and height of l, b, and h respectively"
 ],
 "6MWFLRMsFpo": [
  "2026-06-26",
  "PW Andhra Pradesh 9th & 10th",
  "Number system in 1 Shot | Maths | AP 9th Class in Telugu | All Topics Covered"
 ],
 "lEDX4jwpc6g": [
  "2026-05-28",
  "myexamrevision",
  "Circle Theorems - GCSE Maths"
 ],
 "umDS_q9LsQc": [
  "2026-09-08",
  "Nova GCSE",
  "HCF & LCM — Year 10 GCSE Maths Worked Examples | IGCSE Exam Questions & Revision"
 ],
 "loagngIYntQ": [
  "2026-01-24",
  "PW Foundation English",
  "SURFACE AREA AND VOLUME Class 10 Maths | Complete One Shot in Pure English"
 ],
 "OfxeUPHcclM": [
  "2026-09-06",
  "PARMAR CLIPS",
  "SSC CGL 2026 Geometry | Tangent to Circle | Important Questions & Concept"
 ],
 "Oqf_EOqdmBY": [
  "2026-06-20",
  "Mathnetics by SRS",
  "GCSE Circle Theorems #5 | Tangent to a Circle Theorem (Proof + Exam Questions)"
 ],
 "RqnNyMPyOuQ": [
  "2026-10-01",
  "RWA SSC EXAMS",
  "Similarity & Congruence Complete Revision | SSC CGL Geometry Most Important Topic | Rahul Teotia Sir"
 ],
 "4YYdkPa1H4w": [
  "2026-01-03",
  "Maths Mania",
  "All Centers of Triangle in One Video | Incenter Circumcenter Orthocenter Centroid | SSC & Railway"
 ],
 "1KNEnTKths4": [
  "2026-06-05",
  "AptiMaths",
  "🥇 Complete Polygon 🔥 | Geometry| One Shot Revision | SSC CGL 2026"
 ],
 "zA1CwXUKZl0": [
  "2026-03-11",
  "Khan Academy India - English",
  "Trigonometric ratios of complementary angles | Trigonometry |TG Grade 10 | Math | Khan Academy"
 ],
 "e6_ZAuQkPQY": [
  "2026-03-08",
  "Clopensets",
  "Radian and Degree Measure | Precalculus (2026 Update)"
 ],
 "vMphHdYeVkE": [
  "2026-01-22",
  "GCSE Maths Pro",
  "Frequency Polygons | GCSE Maths Pro"
 ],
 "p3iCdviUdW8": [
  "2026-02-02",
  "GCSE Maths Pro",
  "Drawing Histograms | GCSE Maths Pro"
 ]
}
const recentIndex=[
 [
  28,
  0,
  "p3iCdviUdW8"
 ],
 [
  28,
  0,
  "vMphHdYeVkE"
 ],
 [
  27,
  0,
  "e6_ZAuQkPQY"
 ],
 [
  27,
  0,
  "zA1CwXUKZl0"
 ],
 [
  25,
  2,
  "1KNEnTKths4"
 ],
 [
  23,
  2,
  "4YYdkPa1H4w"
 ],
 [
  16,
  2,
  "RqnNyMPyOuQ"
 ],
 [
  17,
  0,
  "Oqf_EOqdmBY"
 ],
 [
  17,
  2,
  "OfxeUPHcclM"
 ],
 [
  18,
  0,
  "loagngIYntQ"
 ],
 [
  6,
  0,
  "umDS_q9LsQc"
 ],
 [
  24,
  0,
  "lEDX4jwpc6g"
 ],
 [
  5,
  1,
  "6MWFLRMsFpo"
 ],
 [
  200,
  2,
  "Ase66Bko1PM"
 ],
 [
  200,
  2,
  "2h_HNlcmkJM"
 ],
 [
  200,
  2,
  "jdwpG_7QN2Q"
 ],
 [
  201,
  2,
  "rtT_Jj3LcZ8"
 ],
 [
  201,
  2,
  "xCmXeF0yQ2Y"
 ],
 [
  202,
  2,
  "vHC5OkvmPgI"
 ],
 [
  202,
  2,
  "CWho6v0rTT8"
 ],
 [
  202,
  2,
  "hNyBe8qTcZI"
 ],
 [
  202,
  2,
  "GwPnGTU0sHc"
 ],
 [
  202,
  2,
  "bDcKWgMEH5g"
 ],
 [
  203,
  2,
  "Xikf0JWkhRM"
 ],
 [
  203,
  2,
  "KJDu6qfvnPk"
 ],
 [
  204,
  2,
  "kefJGCQkZiQ"
 ],
 [
  205,
  2,
  "VPRC6yrKsyg"
 ],
 [
  205,
  2,
  "dMQoloYC2WQ"
 ],
 [
  206,
  2,
  "Q_0Gzd-26ik"
 ],
 [
  206,
  2,
  "MeNokhxarVE"
 ],
 [
  206,
  2,
  "UKYZeoXpr_M"
 ],
 [
  206,
  2,
  "YoyT3W4IH1s"
 ],
 [
  207,
  2,
  "GdNPL1BviKU"
 ],
 [
  207,
  2,
  "yjMYUyYMviI"
 ],
 [
  207,
  2,
  "5P4pv4NDzD8"
 ],
 [
  208,
  2,
  "3OeCwcanArA"
 ],
 [
  208,
  2,
  "Rw8kEuHCT0A"
 ],
 [
  209,
  2,
  "i-D_BEIV64E"
 ],
 [
  209,
  2,
  "lXqjrJ8CbXQ"
 ],
 [
  209,
  2,
  "cu0VY_Pv3XY"
 ],
 [
  209,
  2,
  "LyQZd-5TAaE"
 ],
 [
  210,
  2,
  "Ph4odWxnhII"
 ],
 [
  210,
  2,
  "Aykuz2qVoyA"
 ],
 [
  210,
  2,
  "6xC84u6MmAA"
 ],
 [
  211,
  2,
  "r7DelbEaoII"
 ],
 [
  211,
  2,
  "Ph4odWxnhII"
 ],
 [
  212,
  2,
  "LKLLCqsWpIo"
 ],
 [
  212,
  2,
  "A71oklOOEJc"
 ],
 [
  212,
  2,
  "aBvUSlQahi8"
 ],
 [
  212,
  2,
  "HJmO7zYaSI8"
 ],
 [
  213,
  2,
  "vntJDZkjYB0"
 ],
 [
  213,
  2,
  "o_Jjrd-O3hc"
 ],
 [
  214,
  2,
  "ju6rhlbWSXY"
 ],
 [
  214,
  2,
  "uejLhaSB0tE"
 ],
 [
  214,
  2,
  "xzGvCcDpNjM"
 ],
 [
  215,
  2,
  "_U_8MxbOD2s"
 ],
 [
  215,
  2,
  "2dCplGCTai8"
 ],
 [
  216,
  2,
  "qDELdbA-cHw"
 ],
 [
  216,
  2,
  "b64LIrogmKc"
 ],
 [
  216,
  2,
  "Dp71SV3Hizo"
 ],
 [
  217,
  2,
  "nOH3AOZGExo"
 ],
 [
  217,
  2,
  "oHTJzCz8V-g"
 ],
 [
  217,
  2,
  "sLr56_CfQpg"
 ],
 [
  217,
  2,
  "v7jHiZNRzqk"
 ],
 [
  218,
  2,
  "kPz9MbSiWI4"
 ],
 [
  219,
  2,
  "65qRPRlZpPw"
 ],
 [
  219,
  2,
  "YI1keDOQk7A"
 ],
 [
  219,
  2,
  "miEC2CUvAgc"
 ],
 [
  220,
  2,
  "CNFbs7DTedE"
 ],
 [
  220,
  2,
  "H82IlzPWkIg"
 ],
 [
  221,
  2,
  "DhmYVzNm1eA"
 ],
 [
  221,
  2,
  "g3IoculYbfI"
 ],
 [
  222,
  2,
  "Sdt4s37uIRM"
 ],
 [
  222,
  2,
  "rLJbKk2qjOE"
 ],
 [
  222,
  2,
  "mbeMy_7H5Jw"
 ],
 [
  223,
  2,
  "fz-Ldy6PaFc"
 ],
 [
  223,
  2,
  "6S3FVtxVz-o"
 ],
 [
  223,
  2,
  "VT2Rg79bK84"
 ],
 [
  224,
  2,
  "f3NKyroXpQQ"
 ],
 [
  224,
  2,
  "2PmNt_XkTTc"
 ],
 [
  224,
  2,
  "VJOtTpBsNyA"
 ],
 [
  225,
  2,
  "IqBEKSzo2Y4"
 ],
 [
  225,
  2,
  "TVh9fu6pwdo"
 ],
 [
  225,
  2,
  "2b4kFdxra8E"
 ],
 [
  200,
  1,
  "vaU69H_tnJM"
 ],
 [
  201,
  1,
  "owJ6tkpMjDY"
 ],
 [
  202,
  1,
  "YsNSmVs2Eqs"
 ],
 [
  202,
  1,
  "vlI3m6rFU7o"
 ],
 [
  203,
  1,
  "OqPbwNqiH_o"
 ],
 [
  203,
  1,
  "0-42qyhI7sc"
 ],
 [
  204,
  1,
  "XWaWosrE6YA"
 ],
 [
  204,
  1,
  "5o6eJJR5tMo"
 ],
 [
  205,
  1,
  "fZKAitKbhFQ"
 ],
 [
  205,
  1,
  "gSxPlLZZyoo"
 ],
 [
  205,
  1,
  "_kk1eu0Whk0"
 ],
 [
  206,
  1,
  "UTLamT9dxTA"
 ],
 [
  206,
  1,
  "X9wW9hxHYzc"
 ],
 [
  207,
  1,
  "Z5802Zy6N60"
 ],
 [
  207,
  1,
  "TzeWlxsXAmU"
 ],
 [
  208,
  1,
  "qlxLwKUYY0o"
 ],
 [
  209,
  1,
  "E-ZdGhGziFk"
 ],
 [
  209,
  1,
  "PktHCwmGLD4"
 ],
 [
  210,
  1,
  "6-6GjEkUiZ8"
 ],
 [
  211,
  1,
  "SaGAwuT9R3w"
 ],
 [
  211,
  1,
  "-6iS8u4mSC8"
 ],
 [
  212,
  1,
  "g1ORsCUAC-s"
 ],
 [
  213,
  1,
  "Sev296Nlve8"
 ],
 [
  214,
  1,
  "qm4SepVmlfc"
 ],
 [
  214,
  1,
  "qO8z-ROpf6k"
 ],
 [
  214,
  1,
  "_fxLPboR8v4"
 ],
 [
  215,
  1,
  "0R7AGNCDchA"
 ],
 [
  215,
  1,
  "_NqJiz6daGA"
 ],
 [
  216,
  1,
  "NJqlrl9isnM"
 ],
 [
  216,
  1,
  "jXfHLGIPpQ0"
 ],
 [
  217,
  1,
  "6aPOaWosdpE"
 ],
 [
  217,
  1,
  "MAYnN-n8fPg"
 ],
 [
  217,
  1,
  "egY5Ecfw7aM"
 ],
 [
  218,
  1,
  "0RkrK6FISuM"
 ],
 [
  218,
  1,
  "IW4olBvD2Y4"
 ],
 [
  219,
  1,
  "QbIQkfethXo"
 ],
 [
  219,
  1,
  "Rfv_QeeI0gg"
 ],
 [
  219,
  1,
  "DvkvvfWVY0M"
 ],
 [
  220,
  1,
  "uMgf_w70uqg"
 ],
 [
  221,
  1,
  "3MTQewJmvE0"
 ],
 [
  222,
  1,
  "3MTQewJmvE0"
 ],
 [
  223,
  1,
  "U_Vubwzqqe8"
 ],
 [
  223,
  1,
  "goq8hWZFQ8E"
 ],
 [
  224,
  1,
  "4epX_IqYTYY"
 ],
 [
  224,
  1,
  "jYwIhsATvSw"
 ],
 [
  225,
  1,
  "3Xw581n4atk"
 ],
 [
  225,
  1,
  "PBM8wdanxaY"
 ],
 [
  200,
  0,
  "eFpOcNAoxlk"
 ],
 [
  201,
  0,
  "SyMBskPTPzc"
 ],
 [
  202,
  0,
  "D3lHW-VUE0g"
 ],
 [
  202,
  0,
  "t54SdhjFMoI"
 ],
 [
  203,
  0,
  "06uvz4uWoDI"
 ],
 [
  203,
  0,
  "4_cTq6NSvGA"
 ],
 [
  204,
  0,
  "ltkQStdphlU"
 ],
 [
  205,
  0,
  "DyUgwUwpWAQ"
 ],
 [
  205,
  0,
  "8nB8pBclTQQ"
 ],
 [
  206,
  0,
  "FzGKGEfd3PA"
 ],
 [
  207,
  0,
  "6hux1TAwP-k"
 ],
 [
  208,
  0,
  "Skw_3UuVtyg"
 ],
 [
  208,
  0,
  "3JAlcSKosSs"
 ],
 [
  209,
  0,
  "JxzhTD50dQg"
 ],
 [
  209,
  0,
  "CkO9PczcpXc"
 ],
 [
  210,
  0,
  "ite1gH35Iio"
 ],
 [
  210,
  0,
  "ALbURmzxd6I"
 ],
 [
  211,
  0,
  "FHYNPBOHlxc"
 ],
 [
  212,
  0,
  "eCH5sBsJSLA"
 ],
 [
  213,
  0,
  "tahsV6k-KC4"
 ],
 [
  214,
  0,
  "yCCID4ury_w"
 ],
 [
  214,
  0,
  "uXtnT1oin4E"
 ],
 [
  215,
  0,
  "D6lGk-Uyhhc"
 ],
 [
  216,
  0,
  "2js57xlkI6A"
 ],
 [
  216,
  0,
  "PXOMYSBf_pE"
 ],
 [
  217,
  0,
  "hc3hk294leY"
 ],
 [
  217,
  0,
  "WFH_7n7hpHo"
 ],
 [
  218,
  0,
  "zVnXBu0oqTc"
 ],
 [
  219,
  0,
  "wfXwHaIWy8s"
 ],
 [
  220,
  0,
  "x2wJe1MUjGk"
 ],
 [
  221,
  0,
  "qVQUaldtKdY"
 ],
 [
  221,
  0,
  "U0w9Fobrkek"
 ],
 [
  222,
  0,
  "dx9i36TeNKQ"
 ],
 [
  222,
  0,
  "EgV3XSLCn1Y"
 ],
 [
  223,
  0,
  "ddLv_h49w_Y"
 ],
 [
  224,
  0,
  "PN6ASLNKmMQ"
 ],
 [
  224,
  0,
  "fjkgFVB0ido"
 ],
 [
  225,
  0,
  "fcsgd5pObW0"
 ],
 [
  225,
  0,
  "0Tm73BUSbt4"
 ],
 [
  0,
  0,
  "NBHs0yIRI5w"
 ],
 [
  1,
  0,
  "9HG9xj5Vpy4"
 ],
 [
  1,
  0,
  "ZMHZ-AQnXkA"
 ],
 [
  2,
  0,
  "2CCyaCIudrc"
 ],
 [
  3,
  0,
  "SyMBskPTPzc"
 ],
 [
  4,
  0,
  "IaSm4mqETWQ"
 ],
 [
  4,
  0,
  "-VGq31rGZlc"
 ],
 [
  0,
  1,
  "SP0Hbw9BDr0"
 ],
 [
  1,
  1,
  "vVAONtnA2PY"
 ],
 [
  2,
  1,
  "RL8cvYFnfDc"
 ],
 [
  3,
  1,
  "owJ6tkpMjDY"
 ],
 [
  4,
  1,
  "Rr7XbiS0An8"
 ],
 [
  0,
  2,
  "A3u7EREaCsE"
 ],
 [
  1,
  2,
  "o5cHuJJWTIA"
 ],
 [
  2,
  2,
  "YsGD2S9JayU"
 ],
 [
  3,
  2,
  "rtT_Jj3LcZ8"
 ],
 [
  4,
  2,
  "ceorh2L_Tkc"
 ],
 [
  31,
  2,
  "WE64yAxO6Eo"
 ],
 [
  31,
  2,
  "j3kiOhZHNd4"
 ],
 [
  32,
  2,
  "_QgxulY0z3I"
 ],
 [
  33,
  2,
  "a8M1gHPNg68"
 ],
 [
  34,
  2,
  "DPTdWcvSKFM"
 ],
 [
  35,
  2,
  "A7uxuD4-DL0"
 ],
 [
  36,
  2,
  "yEjRs_XbsdI"
 ],
 [
  37,
  2,
  "p7Th5rhcmPA"
 ],
 [
  38,
  2,
  "qLpPC6TIHn0"
 ],
 [
  39,
  2,
  "8kskOgCkDUo"
 ],
 [
  40,
  2,
  "fxO0r5tk0BY"
 ],
 [
  41,
  2,
  "iZjOhw9T4dw"
 ],
 [
  42,
  2,
  "Vn0okZOY110"
 ],
 [
  43,
  2,
  "Cj66HgSHQCk"
 ],
 [
  44,
  2,
  "PxHc1XlOJKs"
 ],
 [
  45,
  2,
  "YmCFF6Be2wI"
 ],
 [
  45,
  2,
  "lrFr2rSj-2M"
 ],
 [
  46,
  2,
  "i1jhoxUkzhA"
 ],
 [
  46,
  2,
  "PHiA_JesNWU"
 ],
 [
  47,
  2,
  "3LaB7wAt7dE"
 ],
 [
  48,
  2,
  "__9jcQz6hfE"
 ],
 [
  49,
  2,
  "A0YuV56qo24"
 ],
 [
  49,
  2,
  "KazIoVDpE-U"
 ],
 [
  50,
  2,
  "QHjIHyAieNc"
 ],
 [
  50,
  2,
  "SjL-wQohLrM"
 ],
 [
  51,
  2,
  "Ej4ZnUBQkL0"
 ],
 [
  51,
  2,
  "lDTOCuQ48Bo"
 ],
 [
  52,
  2,
  "gj7j_8zCSiM"
 ],
 [
  53,
  2,
  "JEwTmSsk0qk"
 ],
 [
  54,
  2,
  "7M5sr2q351Q"
 ],
 [
  55,
  2,
  "XeikJYEnE10"
 ],
 [
  56,
  2,
  "pL5FBtI2s-4"
 ],
 [
  57,
  2,
  "BRER6QD4Ktw"
 ],
 [
  57,
  2,
  "hDkSWpA5iSA"
 ],
 [
  58,
  2,
  "g-ce9Dh87-0"
 ],
 [
  58,
  2,
  "OD_pTU-h6Cw"
 ],
 [
  59,
  2,
  "eXM97529hqI"
 ],
 [
  60,
  2,
  "SMQ8KKjIQCk"
 ],
 [
  60,
  2,
  "BlVVhXckh1U"
 ],
 [
  61,
  2,
  "hpVrG0fZXTA"
 ],
 [
  62,
  2,
  "dHyb4lIx0bM"
 ],
 [
  63,
  2,
  "_C6kqcGBGeo"
 ],
 [
  64,
  2,
  "jIZ_ZgtwAN4"
 ],
 [
  65,
  2,
  "2SdsGoV9e8Q"
 ],
 [
  65,
  2,
  "vHlo2OvJXxk"
 ],
 [
  66,
  2,
  "JJztEJRxxVM"
 ],
 [
  67,
  2,
  "ZSEKAWBrRIQ"
 ],
 [
  68,
  2,
  "HgwCK2q8l_M"
 ],
 [
  69,
  2,
  "wJ0ZZogDxgo"
 ],
 [
  70,
  2,
  "58YDW3Jj-uU"
 ],
 [
  71,
  2,
  "O36NjgIPC8U"
 ],
 [
  72,
  2,
  "D-iNOvCtuiU"
 ],
 [
  73,
  2,
  "JEQCuRON6yg"
 ],
 [
  74,
  2,
  "YaJT_fx9OWw"
 ],
 [
  75,
  2,
  "3F1fP2cMcEc"
 ],
 [
  75,
  2,
  "Q_fqv1-xmG0"
 ],
 [
  76,
  2,
  "xVpazGuT_2Y"
 ],
 [
  77,
  2,
  "i9GRJaq0boE"
 ],
 [
  79,
  2,
  "Io8biXLQ4Co"
 ],
 [
  80,
  2,
  "AV-OdKkF4UY"
 ],
 [
  81,
  2,
  "6hIyIW_Nxq8"
 ],
 [
  82,
  2,
  "AxXvSiF3oho"
 ],
 [
  83,
  2,
  "NUoklWFhCSk"
 ],
 [
  84,
  2,
  "UjmtJmpP4Bo"
 ],
 [
  85,
  2,
  "sMxjg9MW87s"
 ],
 [
  85,
  2,
  "DmfYpLUHpr8"
 ],
 [
  86,
  2,
  "XeEjE4vDnss"
 ],
 [
  87,
  2,
  "8XaLtT_3RaE"
 ],
 [
  88,
  2,
  "eUtG8mbsZXs"
 ],
 [
  89,
  2,
  "QrJPCY6GxlM"
 ],
 [
  90,
  2,
  "U2fHpAnmLhU"
 ],
 [
  91,
  2,
  "AqMl6ZySGu8"
 ],
 [
  91,
  2,
  "-ZZou-TI30Q"
 ],
 [
  92,
  2,
  "PSoL_URbbrk"
 ],
 [
  93,
  2,
  "zILBVG654v4"
 ],
 [
  94,
  2,
  "_G8xV9QSP0w"
 ],
 [
  95,
  2,
  "wp4JNkmnDnM"
 ],
 [
  96,
  2,
  "koXK-E7DihY"
 ],
 [
  97,
  2,
  "QwWl4nen9ro"
 ],
 [
  97,
  2,
  "3XTgdtuig4E"
 ],
 [
  98,
  2,
  "GDUBixTXJXY"
 ],
 [
  98,
  2,
  "3AwGNMWWxd8"
 ],
 [
  99,
  2,
  "QryWib2Il1k"
 ],
 [
  100,
  2,
  "fOnBtzpZYr0"
 ],
 [
  101,
  2,
  "-Xc7Qlw3PPU"
 ],
 [
  102,
  2,
  "QNzRAvaT9R4"
 ],
 [
  103,
  2,
  "k_hDAsC7q1I"
 ],
 [
  104,
  2,
  "CiKPmr3_VlE"
 ],
 [
  105,
  2,
  "kSeyIRXElhM"
 ],
 [
  106,
  2,
  "3LKtYF4_n0M"
 ],
 [
  107,
  2,
  "gtgC6HZhXdA"
 ],
 [
  108,
  2,
  "7-7dD2MalpM"
 ],
 [
  109,
  2,
  "Q3R51uS5b14"
 ],
 [
  109,
  2,
  "GV886dC17A4"
 ],
 [
  110,
  2,
  "plpeDUDXniM"
 ],
 [
  111,
  2,
  "7eQA3iVyjEw"
 ],
 [
  112,
  2,
  "OAXCOwEfD5g"
 ],
 [
  113,
  2,
  "jxJuL5iaDNk"
 ],
 [
  31,
  1,
  "_7Qez-1h9ZI"
 ],
 [
  33,
  1,
  "F3l0ohKeKk4"
 ],
 [
  34,
  1,
  "SEwF0Nay6Rk"
 ],
 [
  35,
  1,
  "FCPJVCuMsvA"
 ],
 [
  35,
  1,
  "wxUHijckY7U"
 ],
 [
  36,
  1,
  "JuYuTopqnQU"
 ],
 [
  37,
  1,
  "iZZVpjjcJtU"
 ],
 [
  38,
  1,
  "aWuoxch_0B4"
 ],
 [
  39,
  1,
  "9bMzG6kBnIU"
 ],
 [
  40,
  1,
  "Oe3ATLCRvG8"
 ],
 [
  41,
  1,
  "Oe3ATLCRvG8"
 ],
 [
  42,
  1,
  "NgWnaHt-Fwk"
 ],
 [
  43,
  1,
  "_RJD9nCRu3E"
 ],
 [
  44,
  1,
  "dMhZEK1WouQ"
 ],
 [
  45,
  1,
  "EJlk8neE8l8"
 ],
 [
  45,
  1,
  "lUHUURaT3dI"
 ],
 [
  47,
  1,
  "RKbTgtVjFxQ"
 ],
 [
  48,
  1,
  "NxSQIQy4RQ0"
 ],
 [
  49,
  1,
  "e_n1T2yMMk4"
 ],
 [
  49,
  1,
  "sgT1W5AVqdE"
 ],
 [
  50,
  1,
  "7koKfJWh7uY"
 ],
 [
  50,
  1,
  "n0FQfiEAHKk"
 ],
 [
  51,
  1,
  "PWnDQCCsCkg"
 ],
 [
  52,
  1,
  "sdKDdXbkAsY"
 ],
 [
  53,
  1,
  "UKiKQxSBlys"
 ],
 [
  54,
  1,
  "Yq6jTiwEVVQ"
 ],
 [
  55,
  1,
  "FPLFJm-ixRw"
 ],
 [
  56,
  1,
  "kLo3EEtV-CY"
 ],
 [
  57,
  1,
  "aMGmLjES9gI"
 ],
 [
  58,
  1,
  "Aro0fs9dKvE"
 ],
 [
  59,
  1,
  "Zt_pgEspvnE"
 ],
 [
  60,
  1,
  "aR5lyB9Vawo"
 ],
 [
  60,
  1,
  "jdqYBRxumHE"
 ],
 [
  61,
  1,
  "prHQTp_IJds"
 ],
 [
  62,
  1,
  "ZIu5OmQiwGo"
 ],
 [
  62,
  1,
  "qCZb5FmD5-k"
 ],
 [
  63,
  1,
  "mr8R1sqwTh8"
 ],
 [
  64,
  1,
  "7YjR9UnxcK0"
 ],
 [
  64,
  1,
  "rSSP-zGaN9w"
 ],
 [
  65,
  1,
  "MHa4OSdLkOM"
 ],
 [
  66,
  1,
  "k0UIAaOJRYg"
 ],
 [
  67,
  1,
  "bPSn8tvp7x0"
 ],
 [
  69,
  1,
  "Zs8QAUlUUE0"
 ],
 [
  70,
  1,
  "kfFdMDx-2Zc"
 ],
 [
  72,
  1,
  "ja9Y7obYDH0"
 ],
 [
  73,
  1,
  "wSyFoEE8mR0"
 ],
 [
  74,
  1,
  "Xemwmkl3ip8"
 ],
 [
  74,
  1,
  "yLohdJdPmX4"
 ],
 [
  75,
  1,
  "_oj6u5b92iY"
 ],
 [
  76,
  1,
  "don6UITaw-w"
 ],
 [
  77,
  1,
  "BvT5mE0s4UE"
 ],
 [
  77,
  1,
  "XMia-UbjKYk"
 ],
 [
  78,
  1,
  "Tua8S9gfFJo"
 ],
 [
  79,
  1,
  "ZS_LgoaOUU8"
 ],
 [
  80,
  1,
  "w9FZ2PYMJNg"
 ],
 [
  83,
  1,
  "yCqlJ4YIZkg"
 ],
 [
  84,
  1,
  "7iIs20ocoYw"
 ],
 [
  85,
  1,
  "GP3zIsIzGgw"
 ],
 [
  86,
  1,
  "18PY98vkPxA"
 ],
 [
  87,
  1,
  "GeIz8l1-1gc"
 ],
 [
  88,
  1,
  "kFHgFONakco"
 ],
 [
  89,
  1,
  "4m1zfZ3i29E"
 ],
 [
  91,
  1,
  "5icVnkBh2BE"
 ],
 [
  92,
  1,
  "trVlD4kTIGM"
 ],
 [
  96,
  1,
  "aQzcdb9qtiI"
 ],
 [
  97,
  1,
  "XBEBurc9Xzk"
 ],
 [
  97,
  1,
  "VzmFj2mGhw0"
 ],
 [
  99,
  1,
  "3ukK0x-0GVY"
 ],
 [
  100,
  1,
  "0hIgYOvwAZQ"
 ],
 [
  102,
  1,
  "nrWAASyz31M"
 ],
 [
  103,
  1,
  "vhNWGScsZ8g"
 ],
 [
  104,
  1,
  "NStw4FCnElM"
 ],
 [
  105,
  1,
  "e9fiJXE_90g"
 ],
 [
  106,
  1,
  "8HeDETJfKiQ"
 ],
 [
  106,
  1,
  "_PxJfz6z53s"
 ],
 [
  107,
  1,
  "N2JAR0M51gI"
 ],
 [
  108,
  1,
  "c2peyORg4cM"
 ],
 [
  109,
  1,
  "i9gxv2VkypQ"
 ],
 [
  110,
  1,
  "nzp75BQsyfo"
 ],
 [
  112,
  1,
  "P5t61TKFKrg"
 ],
 [
  30,
  0,
  "Afnt_rLHUAk"
 ],
 [
  31,
  0,
  "y61HqO5m1U4"
 ],
 [
  32,
  0,
  "BwJXdmtAGao"
 ],
 [
  33,
  0,
  "u0TEdMVLfdA"
 ],
 [
  34,
  0,
  "_B-5MPjhv-0"
 ],
 [
  35,
  0,
  "c7Dp77UFoRY"
 ],
 [
  36,
  0,
  "FS_-ANGZMpg"
 ],
 [
  37,
  0,
  "kOPUQHnitB4"
 ],
 [
  38,
  0,
  "4aP2bgJHvLU"
 ],
 [
  39,
  0,
  "AWs-WJpIXa0"
 ],
 [
  40,
  0,
  "qN4qoSvqOoY"
 ],
 [
  41,
  0,
  "S-H34yP1Vhs"
 ],
 [
  42,
  0,
  "ykNvh2157eo"
 ],
 [
  43,
  0,
  "JHtzRTE6Cro"
 ],
 [
  43,
  0,
  "O_0PSsUie6I"
 ],
 [
  44,
  0,
  "mtz9BZT7Y74"
 ],
 [
  45,
  0,
  "Af-Ox-dqKSo"
 ],
 [
  46,
  0,
  "cTqpsmWW0Gg"
 ],
 [
  47,
  0,
  "ruJzAYO5z8k"
 ],
 [
  48,
  0,
  "BRvNblPsVaQ"
 ],
 [
  49,
  0,
  "ANXhirQYrO4"
 ],
 [
  50,
  0,
  "_hw-p5R2WpQ"
 ],
 [
  51,
  0,
  "uC8Ku8_GuS4"
 ],
 [
  52,
  0,
  "XBm_NxPaFLg"
 ],
 [
  53,
  0,
  "0nFaa2V9Zpg"
 ],
 [
  60,
  0,
  "h5A760AsQt8"
 ],
 [
  61,
  0,
  "bTUG6HgoLUU"
 ],
 [
  62,
  0,
  "1_g5swb56yY"
 ],
 [
  63,
  0,
  "IbKm3gKSSX4"
 ],
 [
  64,
  0,
  "KwYPUwM38Jc"
 ],
 [
  64,
  0,
  "7h61toowqls"
 ],
 [
  66,
  0,
  "p1H2L1hZjxw"
 ],
 [
  66,
  0,
  "WeWXPNXmSVo"
 ],
 [
  69,
  0,
  "qdPoD15h3ZU"
 ],
 [
  71,
  0,
  "ryCGXiIPlRI"
 ],
 [
  73,
  0,
  "LQ3NNdM-XN4"
 ],
 [
  74,
  0,
  "E9sCwLAweJE"
 ],
 [
  78,
  0,
  "ucFZyUDJ3n4"
 ],
 [
  79,
  0,
  "UzL4DipJ7QU"
 ],
 [
  80,
  0,
  "k1GF5s9hfsA"
 ],
 [
  81,
  0,
  "6Q7g-NnAGME"
 ],
 [
  82,
  0,
  "FEWU_F3qzYs"
 ],
 [
  83,
  0,
  "7LtKuIpYIEE"
 ],
 [
  85,
  0,
  "ik6xKBdHbxs"
 ],
 [
  86,
  0,
  "s0p4SCg3cA8"
 ],
 [
  87,
  0,
  "AMEoOyOuRvA"
 ],
 [
  88,
  0,
  "b6VihVWdNGg"
 ],
 [
  90,
  0,
  "XmMeDxLdLuk"
 ],
 [
  92,
  0,
  "zMfs-3xQjpg"
 ],
 [
  93,
  0,
  "u9Gp2d3MU4Q"
 ],
 [
  97,
  0,
  "V6DehyWqZ5k"
 ],
 [
  98,
  0,
  "IQEfsEZ7pBY"
 ],
 [
  99,
  0,
  "WGR0AFFaxwE"
 ],
 [
  100,
  0,
  "WyQGeX3qE9Q"
 ],
 [
  101,
  0,
  "v9krdfj5Su8"
 ],
 [
  102,
  0,
  "krcmIa0nOL8"
 ],
 [
  103,
  0,
  "S7jmczTh41M"
 ],
 [
  104,
  0,
  "8makBUgQs2Y"
 ],
 [
  105,
  0,
  "c_Y7tWPj1ag"
 ],
 [
  106,
  0,
  "Ai0MV7twEBE"
 ],
 [
  107,
  0,
  "Eeurp5vpCrc"
 ],
 [
  109,
  0,
  "9uvbcsUF6vo"
 ],
 [
  110,
  0,
  "3rfLhqRrBn0"
 ],
 [
  111,
  0,
  "3mWsKH2513U"
 ],
 [
  112,
  0,
  "MHJrCZtzKkI"
 ],
 [
  113,
  0,
  "Wg0RwwZMM88"
 ],
 [
  115,
  2,
  "O6kBwWhFUYs"
 ],
 [
  116,
  2,
  "6S3FVtxVz-o"
 ],
 [
  117,
  2,
  "gmpM__rNPwc"
 ],
 [
  118,
  2,
  "U5Akio8LmXs"
 ],
 [
  119,
  2,
  "0o1JNFw3sQw"
 ],
 [
  121,
  2,
  "iPDPELa8HDc"
 ],
 [
  123,
  2,
  "cp9SL1gpQIQ"
 ],
 [
  125,
  2,
  "kkVZn-DP7O4"
 ],
 [
  126,
  2,
  "pMfiLA_eESs"
 ],
 [
  127,
  2,
  "9-NJ4GAQY98"
 ],
 [
  128,
  2,
  "u5FzknAoc68"
 ],
 [
  129,
  2,
  "x5rht6osSZw"
 ],
 [
  130,
  2,
  "rRQT59LkJN4"
 ],
 [
  131,
  2,
  "n_b-rMfwbR8"
 ],
 [
  132,
  2,
  "08vtoJEbMGw"
 ],
 [
  133,
  2,
  "CHMO98Po3qo"
 ],
 [
  134,
  2,
  "g6R2BCukkLg"
 ],
 [
  135,
  2,
  "pVAMMz3kH9Q"
 ],
 [
  136,
  2,
  "Otu-bM9M86Q"
 ],
 [
  137,
  2,
  "0iwjHXsTAo4"
 ],
 [
  138,
  2,
  "qUYDBXG1cGg"
 ],
 [
  139,
  2,
  "M7z-Q1RmguI"
 ],
 [
  140,
  2,
  "_2YaSDV_4G4"
 ],
 [
  141,
  2,
  "78Rst1c2gZA"
 ],
 [
  142,
  2,
  "NaoV4yOiCdM"
 ],
 [
  143,
  2,
  "WEdESDw8rTQ"
 ],
 [
  144,
  2,
  "JIj36_X5cB8"
 ],
 [
  145,
  2,
  "k4lroTU2z7Y"
 ],
 [
  145,
  2,
  "hT8cLr2LV1s"
 ],
 [
  146,
  2,
  "oXZqKb2-uag"
 ],
 [
  147,
  2,
  "y-9JeJ913Mw"
 ],
 [
  148,
  2,
  "Lzo2h9MH1UI"
 ],
 [
  149,
  2,
  "KoPJvHpaqw8"
 ],
 [
  150,
  2,
  "O8gkpm0AS3U"
 ],
 [
  151,
  2,
  "-m6wWeIRxPY"
 ],
 [
  152,
  2,
  "RI2ytROdN50"
 ],
 [
  153,
  2,
  "sB2WxO6u7Wo"
 ],
 [
  154,
  2,
  "cGc_ytRU10c"
 ],
 [
  154,
  2,
  "SfR6bvDVeq4"
 ],
 [
  155,
  2,
  "8UTPivx5G14"
 ],
 [
  114,
  0,
  "JnhDK2chWEk"
 ],
 [
  115,
  0,
  "OmCPPHa9zHY"
 ],
 [
  116,
  0,
  "FdOCkjb-t58"
 ],
 [
  118,
  0,
  "uE44GJDJQ9o"
 ],
 [
  119,
  0,
  "1IIVimo46mc"
 ],
 [
  120,
  0,
  "jyMPkvofN20"
 ],
 [
  121,
  0,
  "UHHWK3sRTD8"
 ],
 [
  122,
  0,
  "_HOW_zFRCpk"
 ],
 [
  123,
  0,
  "WS1UCIdjLao"
 ],
 [
  124,
  0,
  "5Ws8q45lgSo"
 ],
 [
  126,
  0,
  "xlxaa9YhT6A"
 ],
 [
  127,
  0,
  "5ThiEJ4Xnf4"
 ],
 [
  129,
  0,
  "N_aSoxK0KN4"
 ],
 [
  130,
  0,
  "Rh8y8_myC3Y"
 ],
 [
  131,
  0,
  "hzuJHNnmSRM"
 ],
 [
  134,
  0,
  "6tYH4lifTjE"
 ],
 [
  136,
  0,
  "3hadjkaJ-gE"
 ],
 [
  137,
  0,
  "HfXa7Jq9seI"
 ],
 [
  142,
  0,
  "mLLMNdQr0uA"
 ],
 [
  144,
  0,
  "_1iSClnYkWs"
 ],
 [
  147,
  0,
  "An5cKzgOheo"
 ],
 [
  151,
  0,
  "FX5vkzc9yHA"
 ],
 [
  153,
  0,
  "Wdl3Uaw4Hao"
 ],
 [
  155,
  0,
  "tOSh1NcmGfU"
 ],
 [
  114,
  1,
  "Lc79W9d92ZU"
 ],
 [
  115,
  1,
  "goq8hWZFQ8E"
 ],
 [
  116,
  1,
  "zvQJRAmJcLM"
 ],
 [
  119,
  1,
  "5jQPPjfJlhk"
 ],
 [
  120,
  1,
  "zvQJRAmJcLM"
 ],
 [
  125,
  1,
  "L1pJPAdzlak"
 ],
 [
  126,
  1,
  "9Dsgnnroafk"
 ],
 [
  128,
  1,
  "GWKa0ZRf_yw"
 ],
 [
  130,
  1,
  "r6cGarZ41_I"
 ],
 [
  132,
  1,
  "ELU8rU_NOKc"
 ],
 [
  139,
  1,
  "EVglS8FtBhk"
 ],
 [
  143,
  1,
  "2-uRX8GgnqI"
 ],
 [
  149,
  1,
  "RShi4_jQyCI"
 ],
 [
  151,
  1,
  "fEnA1gRZEZM"
 ],
 [
  155,
  1,
  "SgfcY9HJD1g"
 ]
]
const modelIndex={
 "1": [
  [
   "bDcKWgMEH5g",
   "06:02",
   2
  ]
 ],
 "4": [
  [
   "bDcKWgMEH5g",
   "01:00:18",
   2
  ]
 ],
 "2": [
  [
   "hNyBe8qTcZI",
   "01:24:14",
   2
  ]
 ],
 "3": [
  [
   "hNyBe8qTcZI",
   "34:50",
   2
  ]
 ],
 "5": [
  [
   "hNyBe8qTcZI",
   "31:25",
   2
  ]
 ],
 "6": [
  [
   "hNyBe8qTcZI",
   "09:16",
   2
  ]
 ],
 "7": [
  [
   "hNyBe8qTcZI",
   "01:11:00",
   2
  ],
  [
   "GwPnGTU0sHc",
   "02:03:14",
   2
  ]
 ],
 "10": [
  [
   "hNyBe8qTcZI",
   "59:45",
   2
  ]
 ],
 "20": [
  [
   "hNyBe8qTcZI",
   "24:00",
   2
  ],
  [
   "YsNSmVs2Eqs",
   "1:16:49",
   1
  ]
 ],
 "16": [
  [
   "hNyBe8qTcZI",
   "09:16",
   2
  ]
 ],
 "9": [
  [
   "GwPnGTU0sHc",
   "02:19:15",
   2
  ],
  [
   "CiGP59JWv6o",
   "",
   2
  ]
 ],
 "11": [
  [
   "GwPnGTU0sHc",
   "02:40:07",
   2
  ],
  [
   "kEzh4k4diYc",
   "",
   0
  ]
 ],
 "12": [
  [
   "GwPnGTU0sHc",
   "01:36:41",
   2
  ],
  [
   "YsNSmVs2Eqs",
   "1:47:25",
   1
  ]
 ],
 "14": [
  [
   "GwPnGTU0sHc",
   "01:12:36",
   2
  ],
  [
   "YsNSmVs2Eqs",
   "2:16:00",
   1
  ],
  [
   "yASCycDg6M4",
   "",
   3
  ]
 ],
 "18": [
  [
   "GwPnGTU0sHc",
   "01:02:10",
   2
  ]
 ],
 "15": [
  [
   "YsNSmVs2Eqs",
   "2:16:00",
   1
  ]
 ],
 "21": [
  [
   "ZZl11hVDrx0",
   "03:22",
   2
  ]
 ],
 "24": [
  [
   "qOE12-rfwwQ",
   "",
   2
  ]
 ],
 "26": [
  [
   "r9jW9ikIWwk",
   "",
   2
  ]
 ],
 "27": [
  [
   "r9jW9ikIWwk",
   "",
   2
  ]
 ],
 "28": [
  [
   "4SQJZp4mztE",
   "",
   2
  ]
 ],
 "29": [
  [
   "GO7xH9B7dzE",
   "",
   3
  ]
 ],
 "33": [
  [
   "fcQESMxWdQ8",
   "",
   2
  ]
 ],
 "31": [
  [
   "yYFiGbfzYxw",
   "21:59:59",
   2
  ]
 ],
 "35": [
  [
   "yYFiGbfzYxw",
   "21:59:59",
   2
  ]
 ],
 "111": [
  [
   "yYFiGbfzYxw",
   "10:57:33",
   2
  ],
  [
   "CkO9PczcpXc",
   "",
   0
  ]
 ],
 "112": [
  [
   "yYFiGbfzYxw",
   "11:31:55",
   2
  ],
  [
   "AKTb9bAO-mk",
   "",
   2
  ]
 ],
 "116": [
  [
   "yYFiGbfzYxw",
   "11:31:55",
   2
  ],
  [
   "PhnRiQwpGpw",
   "",
   3
  ]
 ],
 "119": [
  [
   "yYFiGbfzYxw",
   "13:27:29",
   2
  ],
  [
   "t83mCYfCw2o",
   "",
   3
  ]
 ],
 "258": [
  [
   "djt7HNVSYYg",
   "25:00",
   3
  ],
  [
   "Voyi0ooIZ5w",
   "",
   0
  ]
 ],
 "259": [
  [
   "djt7HNVSYYg",
   "42:58",
   3
  ],
  [
   "KFBwTnpOCWk",
   "",
   3
  ]
 ],
 "260": [
  [
   "djt7HNVSYYg",
   "6:16",
   3
  ]
 ],
 "261": [
  [
   "djt7HNVSYYg",
   "38:08",
   3
  ],
  [
   "AtJ-kRmduNQ",
   "",
   3
  ]
 ],
 "264": [
  [
   "djt7HNVSYYg",
   "41:19",
   3
  ],
  [
   "y9mIGqrf_mM",
   "",
   3
  ]
 ],
 "38": [
  [
   "dMQoloYC2WQ",
   "01:10:48",
   2
  ]
 ],
 "39": [
  [
   "dMQoloYC2WQ",
   "01:51:56",
   2
  ]
 ],
 "40": [
  [
   "dMQoloYC2WQ",
   "00:17:58",
   2
  ],
  [
   "gdYPdRIRwOg",
   "",
   3
  ]
 ],
 "34": [
  [
   "dMQoloYC2WQ",
   "02:08:44",
   2
  ]
 ],
 "43": [
  [
   "UKYZeoXpr_M",
   "02:35",
   2
  ]
 ],
 "45": [
  [
   "UKYZeoXpr_M",
   "01:07:07",
   2
  ],
  [
   "f9VdNFu3sAU",
   "",
   0
  ]
 ],
 "52": [
  [
   "UKYZeoXpr_M",
   "01:07:07",
   2
  ]
 ],
 "50": [
  [
   "UKYZeoXpr_M",
   "01:26:25",
   2
  ]
 ],
 "51": [
  [
   "UKYZeoXpr_M",
   "03:19:51",
   2
  ],
  [
   "q7FRdcYSoiI",
   "",
   3
  ]
 ],
 "55": [
  [
   "UKYZeoXpr_M",
   "01:43:28",
   2
  ]
 ],
 "56": [
  [
   "UKYZeoXpr_M",
   "02:30:33",
   2
  ],
  [
   "5PGRVs_UW2I",
   "",
   2
  ]
 ],
 "57": [
  [
   "UKYZeoXpr_M",
   "02:51:03",
   2
  ]
 ],
 "58": [
  [
   "UKYZeoXpr_M",
   "02:51:03",
   2
  ]
 ],
 "60": [
  [
   "UKYZeoXpr_M",
   "02:59:40",
   2
  ]
 ],
 "61": [
  [
   "UKYZeoXpr_M",
   "01:56:15",
   2
  ],
  [
   "5272m3BKNUo",
   "",
   2
  ]
 ],
 "62": [
  [
   "UKYZeoXpr_M",
   "03:07:37",
   2
  ]
 ],
 "63": [
  [
   "UKYZeoXpr_M",
   "03:10:04",
   2
  ]
 ],
 "65": [
  [
   "UKYZeoXpr_M",
   "01:35:18",
   2
  ],
  [
   "YoyT3W4IH1s",
   "12:50:36",
   2
  ],
  [
   "Wwxk7h55T88",
   "",
   2
  ]
 ],
 "49": [
  [
   "YoyT3W4IH1s",
   "03:40:21",
   2
  ],
  [
   "tuLRNDSY-hs",
   "",
   0
  ]
 ],
 "53": [
  [
   "YoyT3W4IH1s",
   "07:19:56",
   2
  ]
 ],
 "66": [
  [
   "GdNPL1BviKU",
   "16:35",
   2
  ],
  [
   "yjMYUyYMviI",
   "6:37",
   2
  ]
 ],
 "69": [
  [
   "GdNPL1BviKU",
   "6:15:47",
   2
  ]
 ],
 "76": [
  [
   "GdNPL1BviKU",
   "3:00:26",
   2
  ]
 ],
 "85": [
  [
   "GdNPL1BviKU",
   "6:02:28",
   2
  ],
  [
   "yjMYUyYMviI",
   "33:21",
   2
  ]
 ],
 "90": [
  [
   "GdNPL1BviKU",
   "1:25:01",
   2
  ],
  [
   "yjMYUyYMviI",
   "1:43:31",
   2
  ]
 ],
 "93": [
  [
   "GdNPL1BviKU",
   "3:28:46",
   2
  ],
  [
   "vtZuGHatKPI",
   "",
   2
  ]
 ],
 "67": [
  [
   "yjMYUyYMviI",
   "14:08",
   2
  ]
 ],
 "68": [
  [
   "yjMYUyYMviI",
   "14:08",
   2
  ]
 ],
 "70": [
  [
   "yjMYUyYMviI",
   "48:07",
   2
  ]
 ],
 "71": [
  [
   "yjMYUyYMviI",
   "48:07",
   2
  ]
 ],
 "72": [
  [
   "yjMYUyYMviI",
   "48:07",
   2
  ]
 ],
 "73": [
  [
   "yjMYUyYMviI",
   "48:07",
   2
  ]
 ],
 "74": [
  [
   "yjMYUyYMviI",
   "48:07",
   2
  ]
 ],
 "75": [
  [
   "yjMYUyYMviI",
   "48:07",
   2
  ]
 ],
 "88": [
  [
   "yjMYUyYMviI",
   "1:00:39",
   2
  ]
 ],
 "89": [
  [
   "yjMYUyYMviI",
   "1:43:31",
   2
  ]
 ],
 "95": [
  [
   "Rw8kEuHCT0A",
   "02:40",
   2
  ]
 ],
 "96": [
  [
   "Rw8kEuHCT0A",
   "02:40",
   2
  ]
 ],
 "97": [
  [
   "Rw8kEuHCT0A",
   "04:45",
   2
  ]
 ],
 "98": [
  [
   "Rw8kEuHCT0A",
   "04:45",
   2
  ]
 ],
 "102": [
  [
   "cu0VY_Pv3XY",
   "2:45",
   2
  ]
 ],
 "108": [
  [
   "cu0VY_Pv3XY",
   "17:49",
   2
  ]
 ],
 "115": [
  [
   "cu0VY_Pv3XY",
   "17:49",
   2
  ]
 ],
 "109": [
  [
   "cu0VY_Pv3XY",
   "15:35",
   2
  ]
 ],
 "110": [
  [
   "cu0VY_Pv3XY",
   "11:43",
   2
  ]
 ],
 "118": [
  [
   "cu0VY_Pv3XY",
   "43:11",
   2
  ],
  [
   "cRHwh18blSI",
   "",
   2
  ]
 ],
 "120": [
  [
   "cu0VY_Pv3XY",
   "36:25",
   2
  ]
 ],
 "123": [
  [
   "Ph4odWxnhII",
   "09:31:12",
   2
  ]
 ],
 "124": [
  [
   "Ph4odWxnhII",
   "06:59:08",
   2
  ]
 ],
 "131": [
  [
   "Ph4odWxnhII",
   "06:59:08",
   2
  ]
 ],
 "125": [
  [
   "Ph4odWxnhII",
   "01:55",
   2
  ],
  [
   "6xC84u6MmAA",
   "11:23",
   2
  ]
 ],
 "126": [
  [
   "Ph4odWxnhII",
   "14:36",
   2
  ]
 ],
 "127": [
  [
   "Ph4odWxnhII",
   "14:36",
   2
  ]
 ],
 "128": [
  [
   "Ph4odWxnhII",
   "04:09:23",
   2
  ],
  [
   "6xC84u6MmAA",
   "20:33",
   2
  ]
 ],
 "129": [
  [
   "Ph4odWxnhII",
   "58:41",
   2
  ]
 ],
 "130": [
  [
   "Ph4odWxnhII",
   "02:11:27",
   2
  ],
  [
   "6xC84u6MmAA",
   "34:15",
   2
  ],
  [
   "YCKqewM5CPg",
   "",
   3
  ]
 ],
 "132": [
  [
   "Ph4odWxnhII",
   "09:15:42",
   2
  ]
 ],
 "133": [
  [
   "Ph4odWxnhII",
   "16:46:43",
   2
  ],
  [
   "6xC84u6MmAA",
   "42:26",
   2
  ]
 ],
 "134": [
  [
   "Ph4odWxnhII",
   "17:26:05",
   2
  ]
 ],
 "135": [
  [
   "Ph4odWxnhII",
   "12:22:22",
   2
  ]
 ],
 "136": [
  [
   "Ph4odWxnhII",
   "12:56:23",
   2
  ]
 ],
 "137": [
  [
   "Ph4odWxnhII",
   "12:56:23",
   2
  ]
 ],
 "138": [
  [
   "Ph4odWxnhII",
   "14:05:37",
   2
  ]
 ],
 "139": [
  [
   "A71oklOOEJc",
   "3:57",
   2
  ],
  [
   "g1ORsCUAC-s",
   "01:10:20",
   1
  ]
 ],
 "140": [
  [
   "A71oklOOEJc",
   "20:46",
   2
  ],
  [
   "g1ORsCUAC-s",
   "02:12:58",
   1
  ]
 ],
 "141": [
  [
   "A71oklOOEJc",
   "9:15",
   2
  ],
  [
   "g1ORsCUAC-s",
   "42:37",
   1
  ]
 ],
 "148": [
  [
   "A71oklOOEJc",
   "33:05",
   2
  ],
  [
   "g1ORsCUAC-s",
   "04:18:40",
   1
  ]
 ],
 "151": [
  [
   "A71oklOOEJc",
   "50:16",
   2
  ],
  [
   "HJmO7zYaSI8",
   "03:23:42",
   3
  ]
 ],
 "147": [
  [
   "g1ORsCUAC-s",
   "03:46:59",
   1
  ]
 ],
 "143": [
  [
   "g1ORsCUAC-s",
   "04:47:51",
   1
  ],
  [
   "HJmO7zYaSI8",
   "02:17:18",
   3
  ],
  [
   "tyCR5TZoUwk",
   "24:00",
   2
  ]
 ],
 "144": [
  [
   "g1ORsCUAC-s",
   "04:47:51",
   1
  ],
  [
   "HJmO7zYaSI8",
   "02:17:18",
   3
  ],
  [
   "tyCR5TZoUwk",
   "43:48",
   2
  ]
 ],
 "142": [
  [
   "HJmO7zYaSI8",
   "02:17:18",
   3
  ],
  [
   "62Zsku6wd7Y",
   "",
   3
  ],
  [
   "tyCR5TZoUwk",
   "10:23",
   2
  ]
 ],
 "150": [
  [
   "HJmO7zYaSI8",
   "04:01:03",
   3
  ]
 ],
 "152": [
  [
   "o_Jjrd-O3hc",
   "11:45",
   2
  ]
 ],
 "153": [
  [
   "o_Jjrd-O3hc",
   "07:05",
   2
  ]
 ],
 "154": [
  [
   "o_Jjrd-O3hc",
   "04:31",
   2
  ]
 ],
 "155": [
  [
   "xzGvCcDpNjM",
   "02:20:43",
   2
  ],
  [
   "C3sG7L9f8NM",
   "",
   2
  ]
 ],
 "156": [
  [
   "xzGvCcDpNjM",
   "49:49",
   2
  ]
 ],
 "157": [
  [
   "xzGvCcDpNjM",
   "31:34",
   2
  ]
 ],
 "158": [
  [
   "xzGvCcDpNjM",
   "01:41:43",
   2
  ]
 ],
 "159": [
  [
   "xzGvCcDpNjM",
   "02:49:30",
   2
  ]
 ],
 "162": [
  [
   "xzGvCcDpNjM",
   "03:24:28",
   2
  ]
 ],
 "165": [
  [
   "_U_8MxbOD2s",
   "06:21:55",
   2
  ],
  [
   "2dCplGCTai8",
   "",
   2
  ]
 ],
 "167": [
  [
   "_U_8MxbOD2s",
   "01:31:22",
   2
  ],
  [
   "fDDleken4YM",
   "",
   3
  ]
 ],
 "171": [
  [
   "Dp71SV3Hizo",
   "08:36",
   2
  ],
  [
   "1rgkryk0FTk",
   "",
   2
  ]
 ],
 "172": [
  [
   "v7jHiZNRzqk",
   "05:27",
   2
  ]
 ],
 "174": [
  [
   "v7jHiZNRzqk",
   "33:49",
   2
  ]
 ],
 "176": [
  [
   "v7jHiZNRzqk",
   "03:41:29",
   2
  ],
  [
   "70XBKFZWNC4",
   "",
   2
  ]
 ],
 "177": [
  [
   "v7jHiZNRzqk",
   "03:08:25",
   2
  ],
  [
   "xs2hMTlhwEo",
   "",
   2
  ]
 ],
 "178": [
  [
   "v7jHiZNRzqk",
   "03:34:34",
   2
  ]
 ],
 "185": [
  [
   "65qRPRlZpPw",
   "09:07",
   2
  ]
 ],
 "186": [
  [
   "65qRPRlZpPw",
   "50:33",
   2
  ]
 ],
 "187": [
  [
   "65qRPRlZpPw",
   "01:18:24",
   2
  ]
 ],
 "188": [
  [
   "65qRPRlZpPw",
   "01:00:31",
   2
  ]
 ],
 "189": [
  [
   "65qRPRlZpPw",
   "01:25:18",
   2
  ]
 ],
 "190": [
  [
   "65qRPRlZpPw",
   "57:04",
   2
  ]
 ],
 "192": [
  [
   "65qRPRlZpPw",
   "04:01:20",
   2
  ]
 ],
 "193": [
  [
   "65qRPRlZpPw",
   "03:51:22",
   2
  ]
 ],
 "201": [
  [
   "65qRPRlZpPw",
   "03:45:00",
   2
  ]
 ],
 "202": [
  [
   "65qRPRlZpPw",
   "03:40:01",
   2
  ]
 ],
 "203": [
  [
   "65qRPRlZpPw",
   "01:51:58",
   2
  ]
 ],
 "207": [
  [
   "65qRPRlZpPw",
   "04:30:36",
   2
  ]
 ],
 "210": [
  [
   "65qRPRlZpPw",
   "04:30:36",
   2
  ]
 ],
 "208": [
  [
   "65qRPRlZpPw",
   "01:11:34",
   2
  ]
 ],
 "209": [
  [
   "65qRPRlZpPw",
   "02:49:35",
   2
  ]
 ],
 "213": [
  [
   "65qRPRlZpPw",
   "04:45:22",
   2
  ]
 ],
 "214": [
  [
   "65qRPRlZpPw",
   "04:53:20",
   2
  ]
 ],
 "223": [
  [
   "65qRPRlZpPw",
   "02:15:52",
   2
  ]
 ],
 "216": [
  [
   "CNFbs7DTedE",
   "02:16:34",
   2
  ]
 ],
 "217": [
  [
   "CNFbs7DTedE",
   "35:00",
   2
  ]
 ],
 "218": [
  [
   "CNFbs7DTedE",
   "03:32:57",
   2
  ]
 ],
 "219": [
  [
   "CNFbs7DTedE",
   "05:27:34",
   2
  ]
 ],
 "220": [
  [
   "CNFbs7DTedE",
   "04:19:12",
   2
  ]
 ],
 "195": [
  [
   "DhmYVzNm1eA",
   "01:55:03",
   2
  ],
  [
   "FkiPIpp6eRw",
   "",
   3
  ]
 ],
 "224": [
  [
   "DhmYVzNm1eA",
   "01:55:03",
   2
  ]
 ],
 "196": [
  [
   "DhmYVzNm1eA",
   "02:04:20",
   2
  ]
 ],
 "225": [
  [
   "DhmYVzNm1eA",
   "02:04:20",
   2
  ]
 ],
 "198": [
  [
   "DhmYVzNm1eA",
   "02:17:21",
   2
  ]
 ],
 "199": [
  [
   "DhmYVzNm1eA",
   "02:13:30",
   2
  ],
  [
   "lYqlvNo6WkA",
   "",
   3
  ]
 ],
 "200": [
  [
   "DhmYVzNm1eA",
   "03:29:57",
   2
  ]
 ],
 "230": [
  [
   "DhmYVzNm1eA",
   "03:29:57",
   2
  ]
 ],
 "205": [
  [
   "DhmYVzNm1eA",
   "04:57:06",
   2
  ]
 ],
 "206": [
  [
   "DhmYVzNm1eA",
   "04:04:22",
   2
  ]
 ],
 "228": [
  [
   "DhmYVzNm1eA",
   "02:27:13",
   2
  ]
 ],
 "231": [
  [
   "DhmYVzNm1eA",
   "04:39:09",
   2
  ]
 ],
 "232": [
  [
   "DhmYVzNm1eA",
   "03:49:33",
   2
  ]
 ],
 "221": [
  [
   "g3IoculYbfI",
   "02:30:58",
   2
  ]
 ],
 "222": [
  [
   "g3IoculYbfI",
   "01:46:02",
   2
  ]
 ],
 "234": [
  [
   "g3IoculYbfI",
   "10:38:51",
   2
  ],
  [
   "rLJbKk2qjOE",
   "03:40",
   2
  ]
 ],
 "235": [
  [
   "g3IoculYbfI",
   "10:38:51",
   2
  ]
 ],
 "237": [
  [
   "g3IoculYbfI",
   "15:14:55",
   2
  ]
 ],
 "238": [
  [
   "g3IoculYbfI",
   "15:14:55",
   2
  ],
  [
   "7p3YR2wYT7U",
   "",
   0
  ]
 ],
 "239": [
  [
   "g3IoculYbfI",
   "18:01:42",
   2
  ]
 ],
 "240": [
  [
   "g3IoculYbfI",
   "17:26:01",
   2
  ]
 ],
 "243": [
  [
   "g3IoculYbfI",
   "14:40:18",
   2
  ],
  [
   "rLJbKk2qjOE",
   "36:18",
   2
  ]
 ],
 "244": [
  [
   "g3IoculYbfI",
   "16:56:39",
   2
  ],
  [
   "mbeMy_7H5Jw",
   "08:43:57",
   2
  ],
  [
   "5tBcXkvPaIQ",
   "",
   2
  ]
 ],
 "245": [
  [
   "g3IoculYbfI",
   "24:47:44",
   2
  ],
  [
   "rLJbKk2qjOE",
   "20:25",
   2
  ]
 ],
 "246": [
  [
   "g3IoculYbfI",
   "26:12:26",
   2
  ]
 ],
 "249": [
  [
   "g3IoculYbfI",
   "17:51:28",
   2
  ]
 ],
 "229": [
  [
   "mbeMy_7H5Jw",
   "01:53:08",
   2
  ]
 ],
 "233": [
  [
   "mbeMy_7H5Jw",
   "01:29:03",
   2
  ]
 ],
 "236": [
  [
   "rLJbKk2qjOE",
   "10:17",
   2
  ]
 ],
 "270": [
  [
   "2b4kFdxra8E",
   "17:06",
   2
  ]
 ],
 "13": [
  [
   "n8KceyGqi04",
   "",
   2
  ]
 ],
 "17": [
  [
   "rJnbDdSDiW4",
   "",
   2
  ]
 ],
 "92": [
  [
   "m2mk7Oc0HFc",
   "",
   2
  ]
 ],
 "30": [
  [
   "4vNdP7QXzK0",
   "",
   2
  ]
 ],
 "107": [
  [
   "RV7cn6tRwwQ",
   "",
   2
  ]
 ],
 "121": [
  [
   "yaTDkptSNZM",
   "",
   2
  ]
 ],
 "163": [
  [
   "MW-SX89e9v0",
   "",
   1
  ]
 ],
 "250": [
  [
   "goq8hWZFQ8E",
   "",
   1
  ]
 ],
 "54": [
  [
   "FiZ9wpQAFwc",
   "",
   0
  ]
 ],
 "169": [
  [
   "2js57xlkI6A",
   "",
   0
  ]
 ],
 "170": [
  [
   "hTRYzJcZCxQ",
   "",
   0
  ]
 ],
 "179": [
  [
   "zVnXBu0oqTc",
   "",
   0
  ]
 ],
 "212": [
  [
   "VPcyDm37gPI",
   "",
   0
  ]
 ],
 "8": [
  [
   "R2uYt9mUGY0",
   "",
   3
  ]
 ],
 "25": [
  [
   "06uvz4uWoDI",
   "",
   3
  ]
 ],
 "42": [
  [
   "z4U6H29FDDI",
   "",
   3
  ]
 ],
 "46": [
  [
   "2vkCNtNjxcs",
   "",
   3
  ]
 ],
 "80": [
  [
   "AhfzMI2ezHk",
   "",
   3
  ]
 ],
 "91": [
  [
   "C1LJ5b_jFZM",
   "",
   3
  ]
 ],
 "160": [
  [
   "N8Ol6iOPDSI",
   "",
   3
  ]
 ],
 "168": [
  [
   "KU-bg6qMwGQ",
   "",
   3
  ]
 ],
 "191": [
  [
   "mPZhHAqVU7U",
   "",
   3
  ]
 ],
 "204": [
  [
   "ShKrN8i8nLI",
   "",
   3
  ]
 ],
 "211": [
  [
   "np5iOe6ikbY",
   "",
   3
  ]
 ],
 "215": [
  [
   "qcYBvvYpcEs",
   "",
   3
  ]
 ],
 "241": [
  [
   "0FwyKFN3-8E",
   "",
   3
  ]
 ],
 "251": [
  [
   "gaMZAtTjwG0",
   "",
   3
  ]
 ],
 "252": [
  [
   "Ekuq5HV8f9A",
   "",
   3
  ]
 ],
 "253": [
  [
   "EDjfuPMYP2Q",
   "",
   3
  ]
 ],
 "254": [
  [
   "o_Ee9OTZSX4",
   "",
   3
  ]
 ],
 "255": [
  [
   "y7gfccjxNcc",
   "",
   3
  ]
 ],
 "257": [
  [
   "qngpjLdAkrI",
   "",
   3
  ]
 ],
 "262": [
  [
   "K48fN_0TPBA",
   "",
   3
  ]
 ],
 "263": [
  [
   "CfNpgDLSV8k",
   "",
   3
  ]
 ],
 "266": [
  [
   "7Mo0NDsVpFw",
   "",
   3
  ]
 ],
 "265": [
  [
   "kkVZn-DP7O4",
   "",
   2
  ]
 ],
 "161": [
  [
   "XmkbgBv86xg",
   "",
   3
  ]
 ],
 "64": [
  [
   "3RsWlqV8mZs",
   "07:05",
   0
  ]
 ],
 "83": [
  [
   "YJMY-RyB0BY",
   "",
   3
  ]
 ],
 "87": [
  [
   "KtSrU3FsxBE",
   "",
   2
  ]
 ],
 "94": [
  [
   "yYFiGbfzYxw",
   "05:14:25",
   2
  ]
 ],
 "103": [
  [
   "Ff0484s-vTM",
   "",
   0
  ]
 ],
 "145": [
  [
   "tyCR5TZoUwk",
   "40:40",
   2
  ]
 ],
 "149": [
  [
   "tyCR5TZoUwk",
   "26:31",
   2
  ]
 ],
 "37": [
  [
   "fZKAitKbhFQ",
   "",
   1
  ],
  [
   "Nyk94d1UhxQ",
   "",
   0
  ]
 ],
 "268": [
  [
   "xCmXeF0yQ2Y",
   "4:34",
   2
  ]
 ],
 "267": [
  [
   "Ase66Bko1PM",
   "",
   2
  ]
 ],
 "269": [
  [
   "kefJGCQkZiQ",
   "",
   2
  ]
 ],
 "41": [
  [
   "obSsKyXc-7w",
   "",
   2
  ]
 ],
 "48": [
  [
   "Vb1OSeV5-I4",
   "",
   2
  ]
 ],
 "59": [
  [
   "OaMyTwlGbYA",
   "",
   2
  ]
 ],
 "77": [
  [
   "TG3jppl4nkQ",
   "",
   2
  ]
 ],
 "86": [
  [
   "Ri3iCwEZGjA",
   "",
   2
  ]
 ],
 "104": [
  [
   "wnyuhi5cyQE",
   "",
   2
  ]
 ],
 "106": [
  [
   "ABPFJZ6bnzU",
   "",
   2
  ]
 ],
 "114": [
  [
   "K7UI8ic7fM8",
   "",
   2
  ]
 ],
 "122": [
  [
   "EiIrVD7O9wA",
   "",
   2
  ]
 ],
 "183": [
  [
   "mhOP25xTrHk",
   "",
   2
  ]
 ],
 "184": [
  [
   "8yFmhkgSplQ",
   "",
   2
  ]
 ],
 "256": [
  [
   "3NJ5Y655KtM",
   "",
   2
  ]
 ],
 "22": [
  [
   "VTSs4bwOps4",
   "",
   0
  ]
 ],
 "44": [
  [
   "KXhIn_n0pfc",
   "",
   0
  ]
 ],
 "47": [
  [
   "Fxw63eUxSBQ",
   "",
   0
  ]
 ],
 "117": [
  [
   "n-sJ5DTbQ74",
   "",
   0
  ]
 ],
 "164": [
  [
   "Sd5HLiPp54Q",
   "",
   0
  ]
 ],
 "173": [
  [
   "hc3hk294leY",
   "",
   0
  ]
 ],
 "175": [
  [
   "7_L80w4SY2s",
   "",
   0
  ]
 ],
 "197": [
  [
   "_HEF49sraFg",
   "",
   0
  ]
 ],
 "247": [
  [
   "y6bL80Ojqm4",
   "",
   0
  ]
 ],
 "248": [
  [
   "0tc_fga-Tq0",
   "",
   0
  ]
 ],
 "19": [
  [
   "k8NaZulXEDE",
   "",
   3
  ]
 ],
 "23": [
  [
   "3-QJ5hGHA8c",
   "",
   3
  ]
 ],
 "36": [
  [
   "Nyk94d1UhxQ",
   "",
   3
  ]
 ],
 "78": [
  [
   "3_kzMpY_kTs",
   "",
   3
  ]
 ],
 "79": [
  [
   "cNhQDnwczHI",
   "",
   3
  ]
 ],
 "81": [
  [
   "f4gmFTVn_Mc",
   "",
   3
  ]
 ],
 "84": [
  [
   "VR6mMP9Xcys",
   "",
   3
  ]
 ],
 "100": [
  [
   "aBEWPYZQT18",
   "",
   3
  ]
 ],
 "101": [
  [
   "aS9ySvAyCyQ",
   "",
   3
  ]
 ],
 "105": [
  [
   "Y_2KYAxeie8",
   "",
   3
  ]
 ],
 "113": [
  [
   "PhnRiQwpGpw",
   "",
   3
  ]
 ],
 "146": [
  [
   "ouurQNicxHk",
   "",
   3
  ]
 ],
 "166": [
  [
   "gVU9XXjtCXw",
   "",
   3
  ]
 ],
 "180": [
  [
   "wpLJKuBZaTc",
   "",
   3
  ]
 ],
 "181": [
  [
   "TG-bm-aIxug",
   "",
   3
  ]
 ],
 "182": [
  [
   "v_A-0fa_hI0",
   "",
   3
  ]
 ],
 "194": [
  [
   "9OE35jAUveI",
   "",
   3
  ]
 ],
 "226": [
  [
   "AGd4K0MrgsY",
   "",
   3
  ]
 ],
 "227": [
  [
   "JZzbXwyvhgY",
   "",
   3
  ]
 ],
 "242": [
  [
   "LVziASS_4F8",
   "",
   3
  ]
 ]
}

// Linked video catalogue. Each entry uses the corresponding lesson index and language.
const curated=[[33,0,"chjmnCSPnbw","The 8 Parts of Speech in English Grammar (+ Free PDF & Quiz)","English with Lucy"],[47,0,"CmqOXaSUpFo","How to Use the Passive Voice in English - English Grammar Lesson","Oxford Online English"],[48,0,"eplQBhE0-Hg","REPORTED SPEECH in English - Indirect Speech | Reported Speech | Direct Speech (+ Free PDF & Quiz)","English with Lucy"],[33,2,"cDxobNb3gD4","Parts of Speech | Fundamentals of English Grammar | Basic English Grammar | Part-1 | Rani Mam","English With Rani Mam"],[45,2,"-TR7nJu5Je8","Subject - Verb - Agreement  | English Grammar || SSC CGL 2023 || English With Rani Ma'am","English With Rani Mam"],[47,2,"0M_TRliuBkc","Active and Passive voice asked in recent Exams held in 2025 || Eduquity Pattern | Rani Ma'am","English With Rani Mam"],[48,2,"dHQermxTTf0","Narration in English grammar || Direct - Indirect Speech || English With Rani Ma'am","English With Rani Mam"],[49,2,"juO0XMsbZW4","Spotting Errors asked in SSC CGL 2025  | English With Rani Ma'am","English With Rani Mam"],[54,2,"vmtWBMiYIOY","One Word Substitution asked in SSC CGL 2022  | Vocabulary | By Rani Ma'am","English With Rani Mam"],[56,2,"91oXa-dbb_E","Cloze Test + PQRS + Passage | SSC CGL Mains 2025 | Demo - 1 | English With Rani Ma'am","English With Rani Mam"],[34,1,"soqcP88kg34","English Nouns Class for SSC CGL CHSL AP-TS SI Police Constable in Telugu by Sreenivaslu Reddy Sir","EVEREST COACHING POINT"],[45,1,"pb4lyOBWV78","SUBJECT VERB AGREEMENT DEMO CLASS (ONLINE COACHING) FOR SSC- CGL |B. SREENIVASULU REDDY DIRECTOR","EVEREST COACHING POINT"],[47,1,"RKbTgtVjFxQ","10 మార్కులు పక్కా!  ACTIVE VOICE & PASSIVE VOICE | One Shot Marathon | SSC  | BY Srinivasulu sir","EVEREST COACHING POINT"],[49,1,"c9PynEhg3ho","ERROR DETECTION MEGA MARATHON 🔥 | English Grammar Tricks | B.srinivasulu reddy sir","EVEREST COACHING POINT"],[54,1,"Y4jCQoTGBFU","TARGET-SSC CGL 2025 | EDUQUITY PATTERN || ONE WORD SUBSTITUTES CLASS-1 | English Rapid Revision","EVEREST COACHING POINT"],[58,1,"Aro0fs9dKvE","TARGET-SSC CGL 2025 | EDUQUITY PATTERN || READING COMPREHENSION CLASS-1 | English Rapid Revision","EVEREST COACHING POINT"],[60,2,"V3UBUlkXZ50","Set-92 ||NUMBER SERIES || MISSING NUMBER || SSC CGL 2023 QUESTIONS  | CLASS-1 | PIYUSH VARSHNEY SIR","Reasoning By Piyush Varshney"],[61,2,"2x7GdSIsNTg","🔥 Analogy – New Pattern One Shot 🔥🎯 Complete Class | By Piyush Sir","Reasoning By Piyush Varshney"],[62,2,"8zOWO_loKZk","SSC CGL 2026 | SSC CGL Reasoning Coding And Decoding | Coding Decoding By Piyush Varshney | Class #3","Reasoning By Piyush Varshney"],[64,2,"V-Z_USTfbW8","🔥 Ranking – New Pattern One Shot 🔥🎯 Complete Class By Piyush Sir","Reasoning By Piyush Varshney"],[66,2,"6RHVWvcQnqc","REASONING BOOK WITH PIYUSH VARSHNEY || CHAPTER-24 || VENN DIAGRAM (वेन आरेख) ||SOL-1","Reasoning By Piyush Varshney"],[69,2,"dZv4EJURMzw","SSC 2025 प्रथम बैच | Reasoning Counting Figures Class For SSC | Reasoning Class By Piyush Varshney","Reasoning By Piyush Varshney"],[60,1,"jdqYBRxumHE","🎯 Number Series Tricks, Concepts, Shortcuts & PYQs | Reasoning Classes by Ramesh Sir","Ramesh Sir Maths Class"],[62,1,"QHrabIShGQI","Coding Decoding classes in telugu | Part - 1 | Reasoning tricks | CJS Academy","CJS Academy"],[66,1,"jkcof042tbg","Reasoning | Class-27 | Venn diagrams | in Telugu","41 days"],[67,1,"tsmrUHF2QFY","Reasoning - Mirror Images Basics in Telugu | SSC CGL | RRB | LTX Classes |","LTX IAS Classes"],[68,1,"okjrB9PjC6s","Paper Cutting & Folding I Reasoning Tricks in Telugu I Useful to NMMS, NTSE & All Exams I Ramesh Sir","Ramesh Sir Maths Class"],[69,1,"6NLAKDPMM0w","ఫిగర్‌లో ట్రయాంగిల్స్ 4? తప్పు! 🔥 Counting Triangles | Counting Figures Reasoning Tricks in Telugu","ElevateX Prep - Competitive Exam Prep in Telugu"],[61,0,"t7zRboobwAA","Non Verbal Analogy - Tricks & Shortcuts for Placement tests, Job Interviews & Exams","CareerRide"],[62,0,"wwN3mJ-b4FY","Coding and Decoding - Tricks & Shortcuts for 2026 - 2027 Placement tests, Job Interviews & Exams","CareerRide"],[64,0,"eqAv6kLEJIk","Order and Ranking -Tricks & Shortcuts for Placement tests,Job Interviews & Exams | Logical Reasoning","CareerRide"],[68,0,"uwhTAYEeZiw","Paper Folding & Paper Cutting - 1 Simple Technique (Examrace - Dr. Manishika) | NTSE | Aptitude","Examrace (UPSC, NET, NCERT, ICSE ...)"],[73,2,"UcSh5Is8XNM","SSC CGL 2026: Indus Valley Civilization | Don't Skip This Class","PARMAR CLIPS"],[74,2,"J7QAzZyF56w","RRB NTPC GK HOT TOPIC 2026 | MAURYAN DYNASTY | ANCIENT HISTORY BY PARMAR SIR | PARMAR SSC CLIPS","PARMAR CLIPS"],[77,2,"Vc3tDvULznI","MODERN HISTORY FOR SSC | INDIAN NATIONAL CONGRESS | FRB BY PARMAR SSC","PARMAR SSC"],[80,2,"6LjqpYTs-UA","INDIAN RIVERS | GEOGRAPHY | SSC STENO GK HOT TOPICS 2026 | PARMAR SIR","PARMAR CLIPS"],[85,2,"7To0HgESH8c","Stop Memorizing..! Understand FUNDAMENTAL RIGHTS Forever.","PARMAR CLIPS"],[86,2,"q8xYxFN2ejo","POLITY FOR SSC EXAMS 2025 | PARLIAMENT | FRB 2.0 BY PARMAR SIR","PARMAR SSC"],[89,2,"QrJPCY6GxlM","MOTION | SSC PHYSICS LEC-1 | PARMAR GK 4.0 | SSC GK BY PARMAR SIR","PARMAR SSC"],[91,2,"DZIgrznRLFE","SCIENCE FOR SSC EXAMS 2025 | ATOM & ITS STRUCTURE | FRB 2.0","PARMAR SSC"],[92,2,"PSoL_URbbrk","CELL | BIOLOGY LEC-1 | PARMAR GK 4.0 | SSC GK BY PARMAR SIR","PARMAR SSC"],[94,2,"XXF-tqWeR98","CLASSICAL DANCES OF INDIA | SSC STATIC GK | SSC GD HOT TOPIC | CGL & CHSL MAINS • MTS • RRB NTPC","PARMAR CLIPS"],[73,1,"zhvs33X9FfU","Indus Valley Civilization Complete Class | Indian History | AP/TG SI & PC 2026 | Ancient Indian","Chandan Logics - TELUGU"],[74,1,"AOOIkLdkFTY","#6|| MAURYA EMPIRE 🔥 || ANCIENT HISTORY IN TELUGU || ALL SSC & RRB PYQs || ALL COMPETITIVE EXAMS ||","Sujitha mam Classes"],[77,1,"r5VhetOn6TM","Indian National Movement – Gandhian Phase | Complete Indian History in Telugu | SSC, RRB, Police","Chandan Logics - TELUGU"],[80,1,"Lfiro_0mIOA","Indian Geography | Peninsular River System in India | Concept to Question | SSC CGL | River System","Chandan Logics"],[85,1,"juABQq90V1U","🔥 Indian Polity ( భారత రాజ్యాంగం ) Fundamental Rights, DPSP &  Fundamental Duties for All Exams 🔥","Chandan Logics - TELUGU"],[86,1,"gi0t3RtPhZ8","Parliamentary System in India Complete Lecture | Indian Polity ( భారత రాజ్యాంగం )","Chandan Logics - TELUGU"],[89,1,"x0VasErsLYI","జడత్వం  | Inertia - Newton's First Law of motion | Laws of Motion | Physics Class 11","Studious Telugu"],[91,1,"BWTm0l_Ux6c","Atomic Structure introduction in Telugu | పరమాణు నిర్మాణం | Chemistry classes in Telugu","Sreedhar's CCE - SSC & RAILWAY For Telugu Students"],[92,1,"zz3_ltJMlLE","General Science - Biology | Part 1| Telugu | For All Govt Exams |బయాలజీ స్కోర్ పెంచే మాస్టర్ సిరీస్!","Jayanth Tutorials"],[86,0,"hSwAcKKhyi4","How Does the Indian Parliament Function? | Indian Polity | Praveen Mishra | StudyIQ","StudyIQ IAS: English"],[91,0,"nfHoNaqe0lo","NCERT Science Class 9 Chapter 3 | Rahul Saigaonker l StudyIQ IAS English","StudyIQ IAS: English"],[92,0,"OhbOwKOvxWM","NCERT Science Class 9 Chapter 5 | Rahul Saigaonker l StudyIQ IAS English","StudyIQ IAS: English"],[94,0,"am5nP3dGD0U","SANSKRITI : THE SERIES OF ART & CULTURE FOR UPSC  | StudyIQ IAS English","StudyIQ IAS: English"],[101,2,"iGzyCEzuqtM","Day-4 कम्प्यूटर मेमोरी 🔥CET 2026 Computer Class || CET Computer Class By Rakesh Saini Sir","The Exam World"],[104,2,"4sc31A5M8B4","Computer Keyboard in Hindi | Keyboard All Keys Details | Computer Basic Course |On Screen Keyboard-4","Gyanyagya"],[105,2,"YHSLkNzLuqc","Microsoft Word Tutorial (हिंदी) - Complete MS-Word Tutorial for Beginners","Learn More"],[106,2,"x2mo2wF1Z0A","Excel Basic Formulas & Functions Beginners ke liye Full Tutorial (Hindi)","GULAB GURU"],[107,2,"yt9fw5rekJw","MS PowerPoint Complete Basics in Hindi | Computer Class for Beginners | PPT for Exams","SHREERAM CLASSES BIKANER"],[110,2,"s9z0gCxL_Ss","🔥 Computer Network & Internet One Shot | Networking Data Communication Computer By Labh Singh Nain","LSN Computer"],[112,2,"jLjHJPw6FQk","Home Row+Upper Row Practice|| अब टाइपिंग का सारा डर खत्म || टाइपिंग सीखे शुरू से by Rakesh sir","Dausa Computer Wala"],[104,1,"NStw4FCnElM","Computer Basic Shortcut Keys in Telugu | Computer Class, 22 | Keyboard Shortcuts in Telugu","Shiva Tutorials"],[105,1,"7CvFCXTc6KI","Ms-Word 2023 Tutorial in Telugu ( తెలుగులో ) || Learn Basic to Adv Ms-Word in Telugu 3 Hour's ||","Computers adda"],[106,1,"C2ns6cU4_HE","Excel Basic Formulas In Telugu | MS Office In Telugu | 7Hills","7 Hills"],[107,1,"tvWPPTws8VQ","PPT Introduction | Unit-1 | Video-1 | #ppt Tutorials in Telugu | #TeluguSoft","Telugu Soft"],[110,1,"nzp75BQsyfo","Computer Networks Full Course in Telugu | Networking tutorial in telugu | 6 Hours One Shot","College Coders"],[112,1,"5ucna_Cxw98","Typing Class 1 | Typing Course in Telugu | Typing Tutorial in Telugu | Keyboard Typing in Telugu","Shiva Tutorials"],[101,0,"fpnE6UAfbtU","Registers and RAM: Crash Course Computer Science #6","CrashCourse"],[104,0,"DALQ7XR1Yv4","Top Windows 10 Shortcut Keys","Kevin Stratvert"],[105,0,"5Im87VPQZ_0","Microsoft Word Tutorial for Beginners","Kevin Stratvert"],[106,0,"Y8xhrUa3KH4","Excel Formulas and Functions | Full Course","Kevin Stratvert"],[107,0,"l5Ij7nUy9UQ","PowerPoint Tutorial for Beginners","Kevin Stratvert"],[110,0,"MwxMsaFFycg","IP addresses and DNS | Internet 101 | Computer Science | Khan Academy","Khan Academy"],[112,0,"gfFHkqJZ7so","Touch Typing: Home Row Essentials (Lesson 1)","Anson Alexander"],[116,2,"gF8Evv_JO7U","प्रसरण एवं मानक विचलन | Variance & Standard Deviation | Statistics (सांख्यिकी) | By Gautam sir","TANDAV CLASSES"],[118,2,"42OSuVeVM_c","Chapter -3 Statistical Methods in Hindi | Least Squares, Correlation & Regression | AIML SEM-3","IGNOU MCA & Gpm Maths"],[119,2,"w4B_S_DFqfg","Conditional Probability | By GP Sir","Dr.Gajendra Purohit"],[121,2,"LCOkKBUFvS8","Statistics:Data Collection and Sampling Techniques:  Urdu  / Hindi","Saima Academy"],[116,1,"Lc79W9d92ZU","Complete Statistics Course in Telugu | 6 Hours Full Course for Data Analytics & Data Science","saikiranudayana"],[119,1,"e8sdgF5pwdI","Probability - One Shot | JEE + EAPCET 2027 Maths | AP & TG Class 11 & 12 | HVS 3.0 | Pawan Sir","Vedantu Telugu"],[116,0,"HvDqbzu0i0E","Statistics: Standard deviation | Descriptive statistics | Probability and Statistics | Khan Academy","Khan Academy"],[118,0,"ROpbdO-gRUo","Correlation and causality | Statistical studies | Probability and Statistics | Khan Academy","Khan Academy"],[119,0,"6xPkG2pA-TU","Calculating conditional probability | Probability and Statistics | Khan Academy","Khan Academy"],[121,0,"be9e-Q-jC-0","Sampling: Simple Random, Convenience, systematic, cluster, stratified - Statistics Help","Dr Nic's Maths and Stats"],[130,2,"YiW_kZwn28c","Journal Entries Class 11 | Part 1 How to Record Transactions | Accountancy | CA Parag Gupta","CA Parag Gupta"],[131,2,"ACAc7_9ldZw","Trial Balance One Shot | Making Trial Balance from Ledger | Start to End | in Hindi | Account","Accounts Funda"],[132,2,"c4qb_W-Ama0","Bank Reconciliation Statement Full Course | BRS One Shot ✅  | Basic To Advance  | In Hindi","Accounts Funda"],[143,2,"WEdESDw8rTQ","Demand & Supply | मांग एवं पूर्ति | SSC CGL/CHSL | Theory + MCQs","Allrounder GS"],[144,2,"8xxOLIELqU0","12th-Economics (Hindi), Price Elasticity of Demand[Percentage Method] मांग की लोच","The Mentor : Ravi Kashyap Sir"],[149,2,"wAtl-kqCFIg","Class 03 | राष्ट्रीय आय – अर्थ एवं अवधारणाएं | GDP, GNP, NDP, NNP Explained (Hindi)","The Economics Guru"],[153,2,"lOZBnfGx9ak","Class 12 Economics Chapter-5 मुद्रा और बैंकिंग (Money And Banking) Part-1 In Hindi By Prashant Sir","RSSP (Roshan Sah Study Point)"],[130,1,"yi24ls8HcIU","Journal entries and Ledger Postings| CA Sampath Kumar | తెలుగు","Sampath Classes - Hyd"],[131,1,"WR-Ia2kyC8s","Introduction of Trial Balance  (Part 1) | In Telugu | By Sriram Ca Academy| Subbu","Subbu's Accounting classes"],[132,1,"Z0m-cjRj-JU","1. Bank Reconciliation Statement - Introduction In Telugu","Accounts In Telugu By Prof Devika Bhatnagar"],[149,1,"upHscR5Zcqw","L2: National Income (Part 1) | Indian Economy Free Classes | UPSC | APPSC | TGPSC","Tara IAS - Sairam Sampatirao Education"],[148,1,"he-CzZCBKf4","Indian Economy Complete Marathon 2026 | Telugu | Full Syllabus in One Video | For All Govt Exams!","Jayanth Tutorials"],[130,0,"Y-_Q3rANyxU","How JOURNAL ENTRIES Work (in Accounting)","Accounting Stuff"],[131,0,"1P40YL7378I","What is a Trial Balance?","Accounting Stuff"],[132,0,"zhmO3DM3YiY","How To Do A Bank Reconciliation (EASY WAY)","Accounting Stuff"],[143,0,"aH_XC6EAzXE","Y1 3) Demand and the Demand Curve","EconplusDal"],[144,0,"nOlOf_KEnrw","Y1 10) Price Elasticity of Demand - PED","EconplusDal"],[149,0,"2IOGqrsWoMc","National Income","NCERT OFFICIAL"],[58,0,"J1tdSLAycpc","How to Improve Your English Reading Skills - 4 Steps to Improve Now!","Oxford Online English"],[51,0,"zx2tLg0NVpg","6 Minute Vocabulary: How to use antonyms","BBC Learning English"],[73,0,"n7ndRwqJYDM","Indus Valley Civilization: Crash Course World History #2","CrashCourse"],[89,0,"kKKM8Y-u7ds","Newton's Laws: Crash Course Physics #5","CrashCourse"],[66,0,"XVXN6DBD4z8","Representation of sets using Venn diagram | Sets | TG Grade 10 | Math | Khan Academy","Khan Academy India - English"],[31,0,"1YuVXT1YwXU","100 English phrases pronunciation and vocabulary lesson","English with Lucy"],[40,1,"6rXoxkAb75U","English Tenses Basics Class-1 for SSC CGL CHSL CPO STENO GD Constable by Sreenivasulu Reddy Sir","EVEREST COACHING POINT"],[74,0,"P0zrLZrlyko","Chandragupta, Ashoka and the Maurya Empire  | World History | Khan Academy","Khan Academy"],[85,0,"xw8HSfVgA_k","Importance Of Fundamental Rights In A Democracy | Class 9 | Learn With BYJU'S","BYJU'S"],[113,0,"noFH14HA0k0","How to Type Faster","Howcast"],[36,0,"ryRu8zFCKZE","Articles - 6 Minute Grammar","BBC Learning English"],[65,0,"LRdLhfDupMU","Blood Relations - Tricks & Shortcuts for 2026 - 2027 Placement tests, Job Interviews & Exams","CareerRide"]]
const linkedLessons=[0,1,7,8,8,0,1,8,8,8,0,1,8,8,10,10,40,40,45,45,34,34,36,40,32,31,63,65,70,70,65,65,63,63,65,80,86,86,84,73,79,80,86,99,99,99,99,99,99,112,112,112,112,115,115,119,126,114,115,115,115,129,129,142,143,129,143,129,128,143]
const unitGroups=[
[[4,"Number basics"],[6,"Factors & multiples"],[14,"Arithmetic"],[20,"Algebra, geometry & data"],[29,"Further applications"]],
[[32,"Words & sounds"],[39,"Parts of speech"],[46,"Grammar in context"],[50,"Sentence correction"],[55,"Vocabulary"],[58,"Reading & comprehension"]],
[[62,"Patterns & codes"],[65,"Position & relationships"],[69,"Visual reasoning"],[72,"Puzzles & judgement"]],
[[78,"History"],[83,"Geography"],[88,"Polity & economics"],[93,"General science"],[98,"Culture & public affairs"]],
[[104,"Hardware & operating systems"],[107,"Office applications"],[111,"Internet & security"]],
[[113,"Keyboard skills"]],
[[117,"Descriptive statistics"],[120,"Relationships & probability"],[124,"Sampling & inference"],[127,"Distributions & indices"]],
[[132,"Accounting foundations"],[140,"Financial statements"],[147,"Public finance & microeconomics"],[155,"Indian economy"]]]
const courseNames=['Mathematics','English','Reasoning','General awareness','Computer knowledge','Typing & DEST','Statistics','Finance & economics']
const tints=['#e5e1ff','#ffead3','#d6f1ea','#dceaff','#ffe1e8','#faebc4','#d9eafa','#e6efcf']
const paints=['#8064ee','#fe8858','#28b591','#468bec','#ee6d8f','#e6a22e','#3688ab','#79a638']
const iconUI={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',play:'M3 5h18v14H3zM10 9l5 3-5 3Z',go:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',search:'M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0',moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',tick:'M4 12l5 5L20 6',clock:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M12 7v5l3 2',pencil:'M4 16L16 4l4 4-12 12H4zM13 7l4 4',flag:'M5 21V4q4-2 8 0t7 0v10q-4 2-8 0t-7 0',bars:'M4 6h16M4 12h16M4 18h16'}
const ui=i=>svg(iconUI[i])
const swLogo='<svg viewBox="0 0 38 38" width="36" aria-hidden="true"><rect x="0" width="38" height="38" rx="12" fill="#5947df"/><path d="M7 28v-7h7v-7h7V7h9v7h-7v7h-7v7z" fill="white"/><circle cx="26.5" cy="25" r="3.2" fill="#ffda70"/></svg>'

function draw(s){
 let ink='#262642',a=paints[s],paper='#fffef4',sun='#ffce50',g=(p,f='none')=>`<path d="${p}" fill="${f}"/>`,r=(x,y,w,h,d,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${d}" fill="${f}"/>`,circ=(x,y,d,f)=>`<circle cx="${x}" cy="${y}" r="${d}" fill="${f}"/>`,rep=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join(''),rotate=(q,h)=>`<g transform="rotate(${q} 90 66)">${h}</g>`,spark=(x,y)=>`<path transform="translate(${x} ${y})" d="M0-9Q1 0 8 0Q0 1 0 9Q-1 0-8 0Q0-1 0-9Z" stroke-width="1.7" fill="${paper}"/>`
 let image=[
 ()=>rotate(-14,r(37,20,65,88,9,ink)+r(37,16,65,88,9,a)+r(46,25,47,18,3,paper)+g('M76 30l5 8m0-8-5 8m-13-4h7m-3-4v8')+rep(9,j=>r(46+j%3*17,51+Math.floor(j/3)*16,12,10,3,j===8?sun:paper)))+rotate(10,g('M97 108V38l60 70Z M111 94V73l18 21Z',sun).replace('<path','<path fill-rule="evenodd"')+g('M107 108v-5m10 5v-5m10 5v-5m10 5v-5')),
 ()=>rotate(-6,g('M29 39h119v67H29Z',a)+g('M34 29q28-9 55 5 28-14 54-5v70q-26-6-54 3-29-9-55-3Z',paper)+g('M89 34v68M44 76h34M44 85h27M100 47h32M100 57h24M100 67h30M100 77h18')+`<text x="42" y="66" stroke="none" fill="${ink}" font-family="Georgia" font-size="31" font-weight="bold">Aa</text>`)+rotate(28,r(119,-4,13,71,3,sun)+g('M119 65l6 14 7-14Z',paper)+g('M119 7h13m-6 3v48')),
 ()=>rotate(-9,g('M48 31h30c-9-24 23-24 15 0h30v31c24-11 24 24 0 14v30H93c9-24-23-24-15 0H48V76c-24 10-24-25 0-14Z',a)+g('M48 62h16c-6-19 21-19 15 0h14v15c22-9 22 19 0 13v16H78c7-22-20-22-15 0H48V76c-24 10-24-25 0-14Z',sun)+g('M93 62h30M93 31v11c-23-7-23 17 0 13v7'))+g('M129 20l6-10m2 18 12-5'),
 ()=>g('M88 95v13H66q-7 0-7 6h65q0-6-8-6H96V95',sun)+rotate(22,g('M91 8a48 48 0 0 1 0 96')+circ(91,56,40,a)+g('M61 30l13 6 5 10 10 3-3 10 11 7-3 12-6 9-4-13-11-10 3-9-13-4-9-11ZM92 20l9 10 9-3 10 8-12 9-2 10 8 5 7-5 6 10-7 12-7-7-9-3-8-15-5-2 6-13-11-8Z','#72d7a5')+g('M91 8v8m0 80v8')),
 ()=>r(34,18,112,78,8,ink)+r(34,15,112,75,8,a)+r(41,22,98,58,4,paper)+g('M34 90l-16 14v5h144v-5l-16-14ZM18 104h144',paper)+g('M75 91l-5 8h40l-4-8',a)+g('M52 38h67M52 48h32M52 58h25')+g('M95 46l6 30 8-9 8 10 7-7-9-9 10-4Z',sun),
 ()=>rotate(-10,r(22,36,136,70,9,ink)+r(22,31,136,70,9,a)+rep(24,i=>r(29+i%8*15.7,39+Math.floor(i/8)*15,12,11,3,paper))+r(55,84,71,10,3,paper)+g('M87 20V8M75 22l-6-11m30 10 7-11')),
 ()=>g('M26 104h126')+r(37,66,23,38,4,paper)+r(73,50,23,54,4,sun)+r(109,32,23,72,4,a)+g('M35 45L69 26l16 8 31-21m-12 1 12-1-4 12'),
 ()=>rotate(-7,r(28,28,112,73,9,ink)+r(28,23,112,73,9,a)+r(35,31,98,57,5,paper)+circ(84,59,20,a)+g('M44 44h11M110 77h13'))+circ(128,85,25,sun)+`<text x="118" y="95" font-size="30" stroke="none" font-weight="bold" fill="${ink}">₹</text>`
 ][s]()
 return `<svg class="drawing" viewBox="0 0 180 126" aria-hidden="true"><ellipse cx="90" cy="111" rx="58" ry="6" fill="#292b5415"/><g fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${image}${spark(18,24)}${spark(159,55)}${circ(153,16,3.5,sun)}</g></svg>`
}
function desk(){
 return `<svg class="desk" viewBox="0 0 400 210" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5" stroke="#252345">
 <ellipse cx="215" cy="187" rx="147" ry="11" stroke="none" fill="#372998"/>
 <path d="M2 154C120 151 74 48 115 63s-45 64-34 4Q89 25 162 30" stroke="#ddd9ff" fill="none" stroke-dasharray="4 7" stroke-width="2"/>
 <path d="M143 23l71-12-39 44-6-18Z" fill="#ffdb65"/><path d="M169 37l45-26-36 30-3 14" fill="#ff9984"/>
 <g transform="rotate(12 310 123)"><rect x="294" y="45" width="43" height="123" rx="10" fill="#ff9663"/><path d="M315 51c0-49 54-29 23 20" fill="none"/></g>
 <path d="M109 152h190q18 17 0 35H109q-18-17 0-35Z" fill="#77dcc9"/>
 <path d="M307 158H158q-10 11 0 22h149q-11-12 0-22Z" fill="#fffbee"/><path d="M168 166h129m-114 7h116" stroke="#aaa5b9" stroke-width="1.8"/>
 <path d="M100 126h188q16 15 0 29H100q-17-16 0-29Z" fill="#ffcc51"/><path d="M94 131h151q10 10 0 19H94q9-10 0-19Z" fill="#fffbee"/>
 <path d="M136 119l-20-50q50-9 89 16 39-25 92-16l-16 50-72 15Z" fill="#e2dcff"/>
 <path d="M101 93q60-5 104 16 47-23 106-16l-16 34q-55-5-89 8-36-13-89-7Z" fill="#ff8c77"/>
 <path d="M105 80q49-7 100 12 49-21 97-12l-16 41q-44-7-81 10-46-17-83-10Z" fill="#fffcee"/>
 <path d="M118 61q41-10 87 19 40-29 89-20l-14 53q-36-8-75 18-38-23-74-18Z" fill="#fffdf3"/><path d="M205 80v51m-71-57q33 0 56 13m-53-2q24-2 52 12m-49-2q18-1 40 8m40-15q24-16 59-16m-58 27q20-14 55-15m-49 22q19-10 37-11" fill="none"/>
 <path d="M236 106v39l12-10 11 5-1-42Z" fill="#fb8064"/>
 <g transform="rotate(30 314 121)"><rect x="304" y="57" width="19" height="101" rx="3" fill="#ffd258"/><path d="M304 154l10 25 9-25Z" fill="#fff4d4"/><path d="M311 172h6l-3 7Z" fill="#272545"/><rect x="304" y="49" width="19" height="18" rx="4" fill="#ff8b99"/><path d="M304 67h19v9h-19Z" fill="white"/><path d="M313 77v76"/></g>
 <path d="M69 96q12-1 14-15 1 14 13 15-12 2-13 15-2-13-14-15ZM254 28q10 0 12-13 2 13 12 13-10 1-12 13-2-12-12-13ZM349 146q10 0 12-13 2 13 12 13-10 1-12 13-2-12-12-13Z" fill="#ffdf7d" stroke="none"/>
 </g></svg>`
}


const filmBank=[...resources.map((x,i)=>[linkedLessons[i],languages.indexOf(x[1]),x[4].split('v=')[1],x[3],x[2]]),...curated].sort((a,b)=>a[0]-b[0])
const studioList=(s,l)=>filmBank.filter(([i,k,code],j)=>lessons[i][0]===s&&l===k&&code&&filmBank.findIndex(v=>v[2]===code&&v[1]===l&&lessons[v[0]][0]===s)===j)
const videoLabel=t=>t.replace(/[🔥🎯🚨👇📌]/gu,'').split(/\s*[|]+\s*/).filter(x=>x.trim().length>=10)[0]?.trim()||t
const minutes=v=>Math.round(v/60)
function subjectTile(s,dest='Subject'){
 let total=by(s).length,info=dest==='Lectures',list=courseKeys(s),a=info?list.filter(i=>topicSeen(i)).length:count(s)
 return `<article class="subTile" style="--tint:${tints[s]};--paint:${paints[s]}">
 <button class="openTile" onclick="go('${dest}',${s})"><span class="subArt">${draw(s)}<span>${ui('go')}</span></span>
 <span class="tileTitle">${courseNames[s]}</span><small>${info?`${list.length} topics · 2026`:`${total} lessons · ${a} mastered`}</small></button>
 ${info?`<div class="subFoot">${a} watched ${ui('play')}</div>`:`<div class="subFoot">${link(ui('play')+' Videos','Lectures',s,'ghost')}${s===5?link(ui('pencil')+' Type','Typing lab',0,'ghost'):link(ui('pencil')+' Practice','Practice',s,'ghost')}</div>`}</article>`
}
function studioHome(){
 let i=nexts()[0]??D.last
 if(D.pref.includes(lessons[D.last][0])&&!done(D.last))i=D.last
 let s=lessons[i][0],v=minutes(D.time[day()]||0),pct=Math.min(100,Math.round(v*100/(D.hours*60||60))),start=!D.log.length&&!D.tests.length&&!D.last
 return `<div class="headline"><h1>Study dashboard</h1><span class="date">${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}</span></div>
 <div class="intro"><section class="banner">${desk()}<div><span class="kicker">${start?'First lesson':'Continue learning'} &nbsp; / &nbsp; ${courseNames[s]}</span><h2>${esc(lessons[i][1])}</h2>
 ${link((start?'Start learning':'Resume lesson')+ui('go'),'Lesson',i,'paperBtn')}</div></section>
 <section class="progressBox"><div class="circle" style="--pct:${pct}%"><b>${pct}%</b></div><div><strong>Daily goal</strong><small>${v} of ${Math.round(D.hours*60)} minutes</small>${link('View progress '+ui('go'),'Progress',0,'ghost')}</div></section></div>
 <div class="headline"><h2>My subjects</h2>${link('All video classes '+ui('go'),'Video library',0,'ghost')}</div><div class="subGrid">${subjects.slice(0,6).map((_,s)=>subjectTile(s)).join('')}</div>
 <div class="headline"><h2>Post-specific papers</h2>${link('Exam guide '+ui('go'),'Exam guide',0,'ghost')}</div><div class="subGrid">${subjectTile(6)+subjectTile(7)}</div>
 <div class="grid lower"><div class="card"><h3>Study activity</h3>${chart()}</div><div class="card"><h3>Revision queue</h3><p>${due().length?due().length+' topics ready to review':'Finish a practice set to schedule your next review.'}</p>${link('Open revision →','Revision')}</div></div>`
}
function libraryHome(){
 return `<div class="headline"><h1>Video classes</h1>${link('My subjects '+ui('go'),'Dashboard',0,'ghost')}</div><p>Choose a subject. Watch one class per topic, then practise. The main list shows 2026 uploads. Older classes are optional.</p><div class="subGrid">${subjects.map((_,s)=>subjectTile(s,'Lectures')).join('')}</div>`
}
function courseTop(s,video=false){
 let l=D.sub[s]??D.lang
 return `<div class="crumb">${link(video?'Video classes':'My subjects',video?'Video library':'Dashboard',0,'ghost')} <span>/</span> ${courseNames[s]}</div>
 <div class="subHero" style="background:${tints[s]}"><div><span class="kicker">${s>=6?'Post-specific paper':s===5?'Skill test':'SSC CGL'}</span>
 <h1>${courseNames[s]}</h1><span>${video?(s===0?'26 chapters · 266 models + 4 extras':by(s).length+' topics · 2026'):count(s)+' of '+by(s).length+' lessons mastered'}</span></div>${draw(s)}</div>
 <div class="tabline">${link(ui('book')+' Lessons','Subject',s,!video?'chosen':'')}${link(ui('play')+' Videos','Lectures',s,video?'chosen':'')}${s===5?link(ui('pencil')+' Type','Typing lab'):link(ui('pencil')+' Practice','Practice',s)}${!s?mathButton('Models',0,''):''}</div>`
}
function languageSelect(s,l){
 return `<div class="language">${langs.map((x,i)=>btn(x,`setMedium(${s},${i})`,l===i?'chosen':'')).join('')}</div>`
}
function setMedium(s,k){D.sub[s]=k;D.pickClass??={};delete D.pickClass[s];save();render()}
function studioSubject(){
 let s=arg,l=D.sub[s]??D.lang,all=by(s),first=all.find(i=>!done(i))??all[0]
 return courseTop(s)+`<div class="headline"><h2>Course outline</h2>${languageSelect(s,l)}</div><div class="studioSplit"><section>`+
 unitGroups[s].map(([end,t],j)=>{
 let items=all.filter(i=>i<=end&&i>(unitGroups[s][j-1]?.[0]??-1))
 return `<details class="unit" ${items.includes(first)?'open':''}><summary><span class="unitNo">${String(j+1).padStart(2,'0')}</span>${t}<small>${items.filter(done).length}/${items.length}</small></summary>`+
 items.map(i=>`<div class="lessonRow">${link(`<small>${done(i)?'✓':String(all.indexOf(i)+1).padStart(2,'0')}</small> <span>${esc(lessons[i][1])}</span>`,'Lesson',i,'ghost')}${filmFor(i,l).length?btn(ui('play')+' Watch',`jumpFilm(${i},${l})`,'ghost'):''}${link('Open '+ui('go'),'Lesson',i,'ghost')}</div>`).join('')+'</details>'
 }).join('')+`</section><section><div class="card"><small class="kicker">Next lesson</small><h3>${esc(lessons[first][1])}</h3><p>${esc(lessons[first][2].split('. ')[0])}</p>${link('Open lesson '+ui('go'),'Lesson',first,'primary')}</div>
 ${s===0?`<div class="card"><h3>Maths by model</h3><p>Follow the 120-day chapter order, or choose a specific problem type.</p>${courseNav()} ${paperJump()}</div>`:''}</section></div>`
}
function playVideo(el,code,sec){
 if(!/^[a-zA-Z0-9_-]{11}$/.test(code))return
 if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v='+code+(sec?'&t='+sec+'s':''),'_blank','noopener');return}
 document.querySelectorAll('.stream').forEach(elem=>{elem.replaceChildren();elem.previousElementSibling.hidden=false})
 let f=document.createElement('iframe')
 f.src='https://www.youtube-nocookie.com/embed/'+code+'?autoplay=1&rel=0&start='+sec
 f.title='YouTube lecture';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin'
 el.hidden=true;el.nextElementSibling.append(f)
}
function lessonPlayer(v,s,label,time='',watch=true){
 let [code,t,byline]=v,sec=time?time.split(':').reduce((a,b)=>a*60+Number(b),0):0
 let action=watch?`<button class="ghost" onclick="toggleWatch('${code}',this)">${videoDone(code)?'✓ Watched':'Mark watched'}</button>`:''
 return `<section class="film"><button aria-label="Play ${esc(t)}" class="cover" style="--tint:${tints[s]}" onclick="playVideo(this,'${code}',${sec})">${draw(s)}<span class="playDot">▶</span><span class="corner">${time?'Starts '+time:esc(courseNames[s])}</span></button><div class="stream"></div>
 <div class="filmText"><small class="kicker">${esc(label)}</small><h3>${esc(t)}</h3><p>${esc(byline)}</p><div class="filmTools">${action}${readExternal('https://www.youtube.com/watch?v='+code+(sec?'&t='+sec+'s':''),'YouTube')}</div></div></section>`
}
function toggleWatch(code,b){
 D.classDone??={};D.classDone[code]=!videoDone(code);save()
 document.querySelectorAll('[data-topic]').forEach(r=>r.querySelector('b').textContent=topicSeen(+r.dataset.topic)?'✓':'▷')
 b.textContent=videoDone(code)?'✓ Watched':'Mark watched'
 let status=b.closest('.classPlayerBox')?.querySelector('.byLine b');if(status)status.textContent=videoDone(code)?'Watched':newUpload(code)?'Selected class':'Archive'
 
}
function shellUI(){
 let label=page==='Subject'?courseNames[arg]:page==='Lectures'||page==='Video library'||page==='Maths models'&&arg===998?'Video classes':page==='Dashboard'?'Dashboard':page
 where.textContent=label
 document.querySelector('header .search').innerHTML=ui('search')+'<span>Search lessons</span>'
 $('menu').innerHTML=ui('bars')
 document.querySelector('header [aria-label=Theme]').innerHTML=ui('moon')
 let entries=[['Dashboard','Dashboard',menuList[0][1]],['Roadmap','Subjects',iconUI.book],['Video library','Video classes',iconUI.play],['Maths models','Maths models',icons[0]],['Study plan','Study plan',menuList.find(x=>x[0]==='Study plan')[1]],...menuList.filter(([x])=>!['Dashboard','Roadmap','Lectures','Maths models','Study plan'].includes(x)).map(([x,p])=>[x,x,p])]
 side.innerHTML=`<button class="brand" onclick="go('Dashboard')">${swLogo} Stepwise</button><nav>`+entries.map(([x,n,path],i)=>([0,5,10].includes(i)?`<small>${({0:'Learn',5:'Training',10:'Resources'})[i]}</small>`:'')+link(svg(path)+n,x,0,(label==='Video classes'?x==='Video library':page==='Subject'?x==='Roadmap':page===x)?'on':'')).join('')+'</nav>'
 let slug=page==='Subject'?'subject/'+arg:page==='Lectures'?'videos/'+arg:page==='Video library'?'videos':''
 if(location.protocol.startsWith('http')&&slug&&page!=='Test'&&page!=='Results')history.replaceState(null,'',location.pathname+location.search+(slug?'#'+slug:''))
 let cur=document.querySelector('.chapterVideo.now')
 if(cur)cur.parentElement.scrollTop=cur.offsetTop-cur.parentElement.offsetTop-60
}
function studioRoute(){
 const m=location.hash.match(/^#(videos|subject)(?:\/([0-7]))?$/)
 if(m)go(m[1]==='subject'?'Subject':m[2]?'Lectures':'Video library',+m[2]||0)
}


// First choose a topic, then show one class and optional alternatives.
const newUpload=c=>recentSources[c][0].startsWith('2026')
const mediumName=l=>[...langs,'Language unconfirmed'][l]
const topicTitle=k=>k>=200?planSections[k-200].title:lessons[k][1]
const courseKeys=s=>s?by(s):[0,1,2,4,...planSections.map(c=>200+c.idx)]
const topicLesson=k=>k>=200?planSections[k-200].i:k
const topicOf=i=>i<30?([0,1,2,201,4,214,215,202,206,207,209,203,208,210,212,216,219,219,221,217,225,200,220,219,219,219,222,217,225,205][i]):i
const allTopics=new Map()
for(let [k,l,c] of recentIndex){
 if(!allTopics.has(k))allTopics.set(k,[])
 allTopics.get(k).push([c,'',l])
}
const cleanTitle=c=>recentSources[c][2].replace(/[🔥🚨🎯📌👇🔴💯🤯💻]/gu,'').replace(/\s+/g,' ').trim()
const who=c=>recentSources[c][1]
const datePrinter=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const when=c=>datePrinter.format(new Date(recentSources[c][0]+'T12:00:00Z'))
function prioritise(arr,l){
 let val=([c,t,k])=>(newUpload(c)?0:30)+(k===l?0:k===3?12:k===2?5:k===1?7:8)+(t?0:1)
 return [...arr].sort((a,b)=>val(a)-val(b))
}
const optionsFor=(k,l)=>prioritise(allTopics.get(k)||[],l)
const topicSeen=k=>allTopics.get(k)?.some(([c])=>videoDone(c))
function filmFor(i,l){return optionsFor(topicOf(i),l).filter(x=>newUpload(x[0]))}
function jumpFilm(i,l){
 let s=lessons[i][0];D.sub[s]=l
 if(!s&&topicOf(i)>=200){go('Maths models',199-topicOf(i));return}
 chooseTopic(s,topicOf(i))
}
function chooseTopic(s,k,c){
 D.currentTopic??={};D.currentTopic[s]=k;D.pickClass??={};D.pickClass[s]=c||'';save()
 if(page==='Lectures'&&arg===s){render();$('movie')?.scrollIntoView({block:'start'})}
 else go('Lectures',s)
}
function displayPlayer([c,t,l],s,label,canMark=true){
 return lessonPlayer([c,cleanTitle(c),who(c)+' · '+when(c)],s,label+' · '+mediumName(l),t,canMark)
}
function alternateRows(arr,s,k,interactive){
 if(!arr.length)return ''
 return arr.map(([c,t,l])=>{
 let linkText=mediumName(l)+' · '+who(c)+' · '+when(c)+(t?' · '+t:'')
 return interactive?btn('<strong>'+esc(linkText)+'</strong><small>'+esc(cleanTitle(c))+'</small>',"chooseTopic("+s+","+k+",'"+c+"')",'choiceRow'):'<details class="variant"><summary>'+esc(linkText)+'</summary>'+displayPlayer([c,t,l],s,t?'Chapter section':'Alternative',!t)+'</details>'
 }).join('')
}
function oldRows(arr,s){
 let a=arr.filter(([c])=>!newUpload(c))
 return a.length?'<details class="variant"><summary>2025 archive · '+a.length+' optional</summary>'+alternateRows(a,s,0,false)+'</details>':''
}
function primaryBlock(arr,s,k,l,label,interactive=false,clip=false){
 const now=arr.filter(([c])=>newUpload(c))
 let i=interactive?now.findIndex(v=>v[0]===D.pickClass?.[s]):-1
 let chosen=now.splice(Math.max(i,0),1)[0]
 if(!chosen)return '<p>No 2026 listing here. Use the notes and worked example.</p>'+oldRows(arr,s)
 let alt=now.length?'<details class="variant"><summary>Other 2026 classes · '+now.length+'</summary>'+alternateRows(now,s,k,interactive)+'</details>':''
 let note=chosen[2]===l?'':'<div class="mediumNote">'+(arr.some(x=>x[2]===l&&newUpload(x[0]))?'Selected alternative':'No matching 2026 class in '+langs[l])+' · '+mediumName(chosen[2])+'</div>'
 return note+displayPlayer(chosen,s,clip?(chosen[1]?'Jump to section':'Related method'):label,!clip)+alt+oldRows(arr,s)
}
function lessonFilms(i,l){
 let s=lessons[i][0],k=topicOf(i)
 if(!s&&k>=200){
 let a=planSections.filter(c=>c.i===i||200+c.idx===k)
 return '<div class="card"><h3>Related maths classes</h3><div class="row">'+a.map(c=>btn(esc(c.title),"D.sub[0]="+l+";save();go('Maths models',"+(-1-c.idx)+")")).join('')+'</div></div>'
 }
 return '<details class="variant"><summary>Watch a class · '+esc(topicTitle(k))+'</summary>'+primaryBlock(optionsFor(k,l),s,k,l,'Lesson')+'</details>'
}
function narrowList(el){
 let n=0,q=el.value.toLowerCase().trim()
 for(let b of el.closest('.queue').querySelectorAll('.chapterVideo')){
 b.hidden=!(b.textContent+' '+b.dataset.keys).toLowerCase().includes(q);if(!b.hidden)n++
 }
 for(let b of el.closest('.queue').querySelectorAll('.unitHeading'))b.hidden=!!q
 $('noneFound').hidden=!!n
}
function studioLectures(){return classRoom(arg)}
function studioMath(){return classRoom(0)}
function classRoom(s){
 const keys=courseKeys(s),l=D.sub[s]??D.lang
 let k=keys.includes(D.currentTopic?.[s])?D.currentTopic[s]:keys.find(i=>!topicSeen(i))??keys[0]
 const j=keys.indexOf(k),i=topicLesson(k),next=keys[j+1],seq=optionsFor(k,l),ch=k>=200?planSections[k-200]:null
 const preferred=keys.filter(v=>optionsFor(v,l).some(([c,,m])=>m===l&&newUpload(c))).length
 return courseTop(s,true)+'<div class="headline"><h2>Video classes</h2>'+languageSelect(s,l)+'</div>'+
 '<div class="yearline"><b>2026</b><span>'+preferred+' of '+keys.length+' topics in '+langs[l]+'. Other languages are labelled.</span></div>'+
 '<div class="cinema"><section id="movie"><h2 class="watchHeading">'+String(j+1).padStart(2,'0')+' · '+esc(topicTitle(k))+'</h2>'+
 primaryBlock(seq,s,k,l,'Class '+(j+1)+' of '+keys.length,true)+
 '<div class="row watchNav">'+(ch?mathButton('Open '+(ch.lo===ch.hi?'worked example':ch.list.length+' models'),-1-ch.idx,'primary'):link('Read lesson','Lesson',i,'primary'))+
 (s===5?link('Typing lab','Typing lab'):ch?btn('Chapter practice',"go('Maths models',"+(-1-ch.idx)+");$('endClass').scrollIntoView()"):btn('Practise','openBank('+i+')'))+
 (next!=null?btn('Next topic →','chooseTopic('+s+','+next+')'):'')+'</div>'+
 '<small>Choose one teacher. Pause before the solution, solve it yourself and try five questions. Use another class only if you get stuck.</small></section>'+
 '<section class="queue"><div class="qHead"><h3>Study order</h3><input type="search" aria-label="Search classes" placeholder="Topic or teacher" oninput="narrowList(this)">'+
 (!s?'<input type="search" aria-label="Find a model" placeholder="Model number or name" oninput="mathFind(this.value)"><div id="mathFound"></div>':'')+'</div><div class="qScroll">'+
 keys.map((v,a)=>{
 let all=optionsFor(v,l).filter(([c])=>newUpload(c)),[c,,m]=all[0],hits=all.map(([code])=>who(code)+' '+cleanTitle(code)).join(' ')
 let unit=!s?(a===0?'Number basics':a===4?'Maths chapters':''):unitGroups[s].find((u,b)=>!a||unitGroups[s][b-1]?.[0]===v-1)?.[1]
 return (unit?'<div class="unitHeading">'+esc(unit)+'</div>':'')+'<button data-topic="'+v+'" data-keys="'+esc(hits)+'" class="chapterVideo '+(v===k?'now':'')+'" onclick="chooseTopic('+s+','+v+')"><small>'+String(a+1).padStart(2,'0')+'</small><span><strong>'+esc(topicTitle(v))+'</strong><small>'+mediumName(m)+' · '+esc(who(c))+'</small></span><b data-video="'+c+'">'+(topicSeen(v)?'✓':'▷')+'</b></button>'
 }).join('')+'<p id="noneFound" hidden>No matching classes.</p></div></section></div>'+
 '<p><small>Dates and chapter markers come from YouTube listings. Languages are inferred from the channel or description. Videos need internet. If playback fails, use the YouTube link.</small></p>'
}
function sectionOptions(id,l=courseLang()){return prioritise(modelIndex[id]||[],l)}
function matchType(id){
 let a=sectionOptions(id),v=a[0]
 return !v?'Chapter only':v[1]?'Section · '+v[1]+' · '+mediumName(v[2]):'Related method · '+mediumName(v[2])
}
function chapterUnit(c){
 let num=c.list.filter(i=>modelIndex[i]?.some(x=>x[1])).length
 return '<button class="chapterVideo" onclick="go(\'Maths models\','+(-1-c.idx)+')"><span class="unitNo">'+String(c.idx+1).padStart(2,'0')+'</span><span><strong>'+esc(c.title)+'</strong><small>'+(c.lo<=266?'M'+c.lo+'–'+c.hi:'Extra topic')+' · '+num+' with time links · '+c.list.filter(lessonCompleted).length+'/'+c.list.length+' done</small></span>'+ui('go')+'</button>'
}
function studioChapter(c){
 const l=courseLang(),k=200+c.idx,arr=optionsFor(k,l),blocks=studyBlocks[c.idx],after=planSections[c.idx+1]
 let modelRows=blocks.map(([end,name,tip],j)=>{
 let ids=c.list.filter(id=>id>(j?blocks[j-1][0]:0)&&id<=end&&(!mathPriority||priority(id)===mathPriority||c.lo===c.hi))
 return ids.length?'<div class="unitHeading">'+(j+1)+' · '+esc(name)+'</div>'+ids.map(id=>'<button class="chapterVideo" onclick="go(\'Maths models\','+id+')"><span><strong>'+esc(mathName(id))+'</strong><small>'+esc(matchType(id))+'</small></span><b>'+(lessonCompleted(id)?'✓':'▷')+'</b></button>').join(''):''
 }).join('')
 return '<div class="crumb">'+courseNav()+' / Chapter '+(c.idx+1)+' of 26</div><div class="headline"><h1>'+esc(c.title)+'</h1>'+languageSelect(0,l)+'</div><div class="cinema"><section>'+
 primaryBlock(arr,0,k,l,'Chapter class')+'<p>Start with the chapter. Use the model list to jump to a method, then solve a fresh question.</p>'+mathButton('Start · '+esc(mathName(c.list.find(i=>!lessonCompleted(i))||c.lo)),c.list.find(i=>!lessonCompleted(i))||c.lo,'primary')+
 '</section><section class="queue"><div class="qHead"><h3>Question types</h3><select aria-label="Priority" onchange="mathPriority=+this.value;render()">'+opt(['All priorities','Priority 1','Priority 2','Priority 3'],mathPriority)+'</select></div><div class="qScroll">'+(modelRows||'<p>No matches. Choose All priorities.</p>')+'</div></section></div><div class="headline" id="endClass"><h2>Chapter review</h2>'+(after?mathButton('Next · '+esc(after.title),-1-after.idx):'')+'</div><div class="grid">'+chapterExam(c)+mathActions(-1-c.idx)+'</div>'
}
function studioModels(){
 return `<div class="headline"><h1>Maths by model</h1>${courseNav()}${paperJump()}</div><div class="card"><input style="width:100%" aria-label="Search maths models" placeholder="Try 52, ratio or chord" oninput="mathFind(this.value)"><div id="mathFound"></div></div><p>Models 1–266 follow the SIMPLICRACK plan by Jyotiprakash Mohanty. The four extra topics are unnumbered. Priority follows the plan. A time link opens a related section. Models 32, 82 and 99 have chapter videos and a guided example only.</p><div class="grid modelGrid">${planSections.map(chapterUnit).join('')}</div><br>${mathActions(0)}`
}
const shortLessons={
32:['Find the largest score','Four scores average 18. Each is at least 12. How high can one score be?','The total is 4 × 18 = 72. Save as many points as possible for one person by giving the other three exactly 12 each.','The fourth score is 72 − 36 = 36. Check that 12 + 12 + 12 + 36 = 72.'],
82:['Cancel a gain with a loss','Buy a bag for ₹80 and sell it for ₹100. A second bag costs ₹100. What should you sell it for to break even overall?','The first sale earned ₹20. Allow exactly ₹20 loss on the second, so ₹100 − ₹20 = ₹80.','Together you paid ₹180 and collected ₹180. A 25% gain and a 20% loss cancelled because the costs were different.'],
99:['Remove the donation first','Two partners earn ₹2,000. They give 10% to charity and divide the rest in the ratio 3 to 2. What does the second partner receive?','The donation is ₹200. Divide the ₹1,800 left over into 5 equal parts of ₹360.','The second partner gets 2 × ₹360 = ₹720. Check that ₹1,080 + ₹720 + ₹200 = ₹2,000.']
}
function walkThrough(id){
 let extra=shortLessons[id],q=mathItem(id,0),a=extra||['Solve one example',q.q,models[id].note,q.e+' Answer · '+q.a]
 return '<section class="micro"><small class="kicker">Guided example · Stepwise</small><h3>'+esc(a[0])+'</h3><p>'+esc(a[1])+'</p><details><summary>1 · Choose a method</summary><p>'+esc(a[2])+'</p><details><summary>2 · Check the calculation</summary><p>'+esc(a[3])+'</p>'+btn('Try five questions',"mathLaunch("+id+",'quick')",'primary')+'</details></details></section>'
}
function studioClips(id){
 let c=models[id].chapter,l=courseLang(),clips=sectionOptions(id,l),k=c.idx+200
 return '<div class="headline"><h3>Watch & solve</h3>'+languageSelect(0,l)+'</div>'+
 (clips.length?primaryBlock(clips,0,k,l,'Related method',false,true)+'<small>Use this for the method. The video may use different numbers or a related question.</small>':'<div class="mediumNote">Chapter only · No dedicated 2026 clip confirmed for this model.</div>')+
 walkThrough(id)+'<details class="variant"><summary>Full chapter · '+esc(c.title)+'</summary>'+primaryBlock(optionsFor(k,l),0,k,l,'Chapter class')+'</details>'
}

// One curriculum. Stable lesson IDs remain independent of the order on screen.
const paperLabel=s=>s<4?'Tier I & Tier II':s<6?'Tier II · Paper I':s===6?'Tier II · Paper II':'Tier II · Paper III'
const subjectNames=['Quantitative Aptitude','English','Reasoning','General Awareness','Computer Knowledge','Typing & DEST','Statistics','Finance & Economics']
const smallNum=x=>String(x).padStart(2,'0')
const unitFor=i=>paths[lessons[i][0]].find(u=>u[1].includes(i))
const positionOf=i=>by(lessons[i][0]).indexOf(i)
const pageName=['Lesson','Watch','Drill']
const routeNames={'Dashboard':'','Video library':'videos','Subject':'subject','Lesson':'lesson','Watch':'watch','Drill':'practise','Maths models':'maths','Study plan':'plan','Search':'search','Mock exams':'mocks','Progress':'progress','Revision':'revision','Library':'library','Settings':'settings','Exam guide':'exam','Typing lab':'typing','Practice':'practice','Classic':'classic'}
const primaryTopics={3:[1],5:[14],6:[15],7:[2],8:[6],9:[7],10:[9],11:[3],12:[8],13:[10,11],14:[12,13],15:[16,4],16:[19],18:[21,22],19:[17,18],20:[25,24,23],21:[0],22:[20],29:[5]}
const mapOfModels=planSections.map(c=>c.idx===4?15:c.i)
const sequenceMath=by(0).flatMap(i=>(primaryTopics[i]||[]).map(idx=>planSections[idx]))
const shade=['#6c54d5','#c85c29','#087e70','#2861b0','#bb4c79','#9b6a0b','#14718c','#58771a']
function pathFirst(s){
 const a=by(s),last=D.courseLast?.[s]??D.last
 return a.includes(last)&&!done(last)?last:a.find(i=>!done(i))??a[0]
}
const trackUrl=(i,mode=0)=>`go('${pageName[mode]}',${i})`
const trackBtn=(i,text,mode=0,cls='')=>btn(text,trackUrl(i,mode),cls)
function subjectIcon(s){return `<span class="courseIcon" style="background:${tints[s]};color:${shade[s]}">${svg(icons[s])}</span>`}
function pathCard(s,video=false){
 const a=by(s),n=count(s),i=pathFirst(s)
 return `<button class="pathCard" onclick="go('${video?'Lectures':'Subject'}',${s})">${subjectIcon(s)}
 <span class="pathText"><strong>${subjectNames[s]}</strong><small>${paths[s].length} units · ${a.length} lessons</small></span>
 <span class="cardArrow">${ui('go')}</span><span class="strip">${bar(n,a.length)}<small>${n}/${a.length}</small></span></button>`
}
function subjectHub(video=false){
 const list=D.pref.length?D.pref:[0,1,2,3],activeSubject=lessons[D.last][0]
 const s=(D.courseLast||list.includes(activeSubject))&&count(activeSubject)<by(activeSubject).length?activeSubject:list.find(x=>count(x)<by(x).length)??activeSubject
 const i=pathFirst(s),started=D.courseLast!=null||D.last!==0||D.log.length,mode=D.resumeMode?.[i]||0
 const groups=[['Core subjects','Tier I & Tier II',[2,3,0,1]],['Qualifying tests','Tier II · Paper I',[4,5]]]
 return `<div class="classHome"><div class="leadLine"><h1>${video?'Video classes':'My subjects'}</h1>${link('Exam guide '+ui('go'),'Exam guide',0,'ghost')}</div>
 ${video?'<p>Choose a subject, then a lesson. You can switch between the lesson, its class and practice without losing your place.</p>':
 `<section class="resumeBand"><div><span class="overline">${started?'Continue studying':'Start here'} · ${subjectNames[s]}</span><h2>${esc(lessons[i][1])}</h2><span>Lesson ${positionOf(i)+1} of ${by(s).length} &nbsp; / &nbsp; ${esc(unitFor(i)[0])}</span></div>${trackBtn(i,(started?['Resume lesson','Resume class','Resume practice'][mode]:'Start lesson')+' '+ui('go'),mode,'cream')}</section>`}
 ${groups.map(([t,h,arr])=>`<div class="bandLabel"><h2>${t}</h2><span>${h}</span></div><div class="courseTiles">${arr.map(s=>pathCard(s,video)).join('')}</div>`).join('')}
 <details class="special" ${D.pref.some(x=>x>5)?'open':''}><summary>Post-specific papers <small>Statistics · Finance & Economics</small></summary>
 <p>Choose Statistics for Junior Statistical Officer or Statistical Investigator Grade II. Choose Finance & Economics for Assistant Audit Officer or Assistant Accounts Officer.</p>
 <div class="courseTiles">${pathCard(6,video)+pathCard(7,video)}</div></details></div>`
}
function subjectHeader(s,below=''){
 return `<div class="pathCrumb">${link('My subjects','Dashboard',0,'ghost')}<span>›</span>${below?link(subjectNames[s],'Subject',s,'ghost')+'<span>›</span>'+esc(below):subjectNames[s]}</div>`
}
function pathUnits(s,i,mode=0,compact=false){
 const a=by(s)
 return paths[s].map(([name,items],j)=>`<details class="pathUnit" ${items.includes(i)?'open':''} name="lesson-path"><summary><span class="unitDigit">${smallNum(j+1)}</span><strong>${esc(name)}</strong><small>${items.filter(done).length}/${items.length}</small></summary>
 ${items.map(k=>`<button class="pathRow ${k===i?'current':''}" onclick="${trackUrl(k,mode)}" ${i===k&&compact?'aria-current="step"':''}>
 <span class="pathNumber ${done(k)?'done':''}">${done(k)?'✓':smallNum(a.indexOf(k)+1)}</span>
 <span>${esc(lessons[k][1])}</span>${!compact&&i===k?'<small>'+(done(k)?'Review':'Next')+'</small>':''}${ui('go')}</button>`).join('')}</details>`).join('')
}
function syllabus(s,mode=0){
 let a=by(s),i=pathFirst(s)
 return subjectHeader(s)+`<div class="courseTitle">${subjectIcon(s)}<div><span class="overline">${paperLabel(s)}</span><h1>${subjectNames[s]}</h1></div></div>
 <div class="sheetLayout"><section><div class="unitLabel"><h2>${mode===1?'Video syllabus':'Course outline'}</h2><small>${a.length} lessons</small></div>${pathUnits(s,i,mode)}</section>
 <section class="nextBox"><span class="overline">Lesson ${positionOf(i)+1} of ${a.length}</span>
 <h3>${esc(lessons[i][1])}</h3>${trackBtn(i,(mode===1?'Watch class':mode===2?'Start practice':'Open lesson')+' '+ui('go'),mode,'primary')}
 <div class="subMeter">${bar(count(s),a.length)}<small>${count(s)} of ${a.length} lessons passed</small></div>
 ${s===0?mathButton('Browse maths models',0,'text'):s===5?link('Open typing lab','Typing lab',0,'text'):''}
 ${s!==5?link('Custom practice','Practice',s,'text'):''}</section></div>`
}
function topicOptions(i){
 if(lessons[i][0]!==0)return [[i,lessons[i][1]]]
 let arr=(primaryTopics[i]||[]).map(k=>[200+k,planSections[k].title])
 if(allTopics.has(i))arr.unshift([i,lessons[i][1]])
 if(i===24)arr.push([219,'Geometry · circle theorems'])
 if(i===26)arr.push([222,'Mensuration 3D'])
 if(i===28)arr.push([225,'Reading charts'])
 return arr
}
const classesFor=i=>topicOptions(i).flatMap(([k])=>allTopics.get(k)||[])
const teacherPref=()=>D.sub?.[0]??D.lang
function chooseLecture(i,val){D.courseVideo??={};D.courseVideo[i]??={};D.courseVideo[i][lang(i)]=val;save();render()}
function chooseLanguage(i,l){
 const s=lessons[i][0];D.sub[s]=l;delete D.local[i]

 save();render()
}
function mediaChoices(i,arr,code){
 return `<div class="classChoices">${arr.map(([c,t,l])=>`<button class="selectionRow ${code===c?'chosen':''}" onclick="chooseLecture(${i},'${c}')"><strong>${esc(who(c))} · ${mediumName(l)}</strong><small>${when(c)} · ${esc(cleanTitle(c))}</small></button>`).join('')}</div>`
}
function classPanel(i){
 const s=lessons[i][0],l=lang(i),all=prioritise(classesFor(i),l).filter((x,j,a)=>a.findIndex(v=>v[0]===x[0])===j),current=all.filter(v=>newUpload(v[0])),older=all.filter(v=>!newUpload(v[0]))
 let same=current.filter(x=>x[2]===l),choice=all.find(x=>x[0]===D.courseVideo?.[i]?.[l])??same[0]
 const tabs=langs.map((name,j)=>btn(name,'chooseLanguage('+i+','+j+')',j===l?'chosen':'')).join('')
 let html=`<div class="langBar"><b>Class language</b><div class="language">${tabs}</div></div>`
 if(choice){
  let [c,t,m]=choice
  html+=`<div class="classPlayerBox"><div class="byLine"><span>${mediumName(m)} · ${when(c)}</span><b>${!newUpload(c)?'Archive':videoDone(c)?'Watched':'Selected class'}</b></div><h3>${esc(who(c))}</h3>
  <p>${esc(cleanTitle(c))}</p><button class="playLesson" onclick="playVideo(this,'${c}',0)">${ui('play')} Play class</button><div class="stream"></div>
  <div class="filmTools">${btn(videoDone(c)?'✓ Watched':'Mark watched',"toggleWatch('"+c+"',this)",'ghost')}${readExternal('https://www.youtube.com/watch?v='+c,'YouTube')}</div></div>`
 }else html+=`<p class="noticeLine">No 2026 class listed in ${langs[l]} for this lesson. Choose another language below, or continue with the written lesson.</p>`
 let other=current.filter(x=>x[0]!==choice?.[0])
 if(other.length)html+=`<details class="optionsFold" ${!choice?'open':''}><summary>${same.length?'More classes':'Other languages'} (${other.length})</summary>${mediaChoices(i,other,choice?.[0])}</details>`
 if(older.length)html+=`<details class="optionsFold"><summary>2025 archive (${older.length})</summary>${mediaChoices(i,older,choice?.[0])}</details>`
 return html
}
function studyNotes(i){
 const [s,t,b,w,m,te,hi,qs]=lessons[i],l=lang(i)
 return `<section class="lessonCopy"><div class="lessonControls"><label>Language<select aria-label="Lesson language" onchange="chooseLanguage(${i},+this.value)">${opt(langs,l)}</select></label>${btn(D.marks[i]?'★ Saved':'☆ Save','D.marks[arg]=!D.marks[arg];save();render()','ghost')}</div>${l?'<p class="translated">'+esc(l===1?te:hi)+'</p>':''}<h2>Key idea</h2><p>${esc(b)}</p>${visual(i)}
 <div class="exampleBox"><span class="overline">Worked example</span><p>${esc(w)}</p></div>
 <h3>Try it yourself</h3><p>${esc(qs[0][0])}</p>
 <details class="optionsFold"><summary>Show answer</summary><p><strong>${esc(qs[0][1])}</strong> · ${esc(qs[0][5])}</p></details>
 <p class="trap"><b>Watch out</b> &nbsp;${esc(m)}</p>
 <details class="optionsFold"><summary>My notes</summary><textarea aria-label="My notes" oninput="D.notes[${i}]=this.value;save()">${esc(D.notes[i])}</textarea></details></section>`
}
function linkedModels(i){
 if(lessons[i][0]!==0)return ''
 let bonus={17:[19],23:[19],24:[19],25:[19],26:[22],27:[17],28:[23,25]}
 let list=(primaryTopics[i]||bonus[i]||[]).map(idx=>planSections[idx])
 if(!list.length)return ''
 return `<div class="attachedModels"><h3>Related maths models</h3>${list.map(c=>`<button class="selectChapter" onclick="go('Maths models',${-1-c.idx})"><span>${esc(c.title)}</span><small>${c.lo>266?'Extra topic':'M'+c.lo+'–'+c.hi}</small>${ui('go')}</button>`).join('')}</div>`
}
function guidedPractice(i){
 let s=lessons[i][0],goal=D.goal,prior=D.scores[i]
 return `<div class="checkBox"><span class="overline">Lesson check</span><h2>${lessons[i][7].length>5?5:lessons[i][7].length} questions · Untimed</h2>
 <p>Score ${goal}% to pass this lesson.${prior!=null?' Your last score was '+prior+'%.':''}</p>
 ${btn('Check understanding '+ui('go'),'topic('+i+')','primary')}</div>
 ${s===5?'<div class="exampleBox"><h3>Practise typing</h3>'+link('Start typing lab','Typing lab',0,'primary')+'</div>':''}
 ${linkedModels(i)}<details class="optionsFold"><summary>More practice options</summary><div class="row">${btn('Timed lesson check','topic('+i+',true)')+btn('Custom question set','openBank('+i+')')}</div></details>`
}
function classView(i,mode){
 const s=lessons[i][0],a=by(s),j=a.indexOf(i),u=unitFor(i),next=a[j+1],prev=a[j-1]
 let outline=pathUnits(s,i,mode,true)
 return subjectHeader(s,'Lesson '+(j+1))+`<div class="learningGrid"><section class="readingPane">
 <div class="lessonTitle"><span class="overline">Unit ${paths[s].indexOf(u)+1} · ${esc(u[0])}</span>
 <h1>${esc(lessons[i][1])}</h1></div>
 <div class="steps">${['Learn','Watch','Practise'].map((t,k)=>trackBtn(i,'<span>'+(k+1)+'</span>'+t,k,k===mode?'selected':'')).join('')}</div>
 <div class="stepBody">${mode===0?studyNotes(i):mode===1?classPanel(i):guidedPractice(i)}</div>
 <div class="pathFooter">${mode?trackBtn(i,mode===2?'← Watch':'← Learn',mode-1,'ghost'):prev!=null?trackBtn(prev,'← Previous',0,'ghost'):link('All lessons','Subject',s,'ghost')}
 ${mode<2?trackBtn(i,(mode?'Practise':'Watch class')+' '+ui('go'),mode+1,'primary'):next!=null?trackBtn(next,'Next lesson '+ui('go'),0,'primary'):link('Subject overview','Subject',s,'primary')}</div>
 </section><section class="outlinePane"><div class="unitLabel"><h2>${subjectNames[s]}</h2><small>${j+1}/${a.length}</small></div>${outline}</section></div>`
}
function returnAfterTest(){
 let i=exam.i
 if(i==null)return ''
 let s=lessons[i][0],next=by(s)[positionOf(i)+1]
 return `<div class="afterTest">${done(i)?(next==null?link('Back to subject','Subject',s,'primary'):trackBtn(next,'Next · '+esc(lessons[next][1]),0,'primary')):trackBtn(i,'Review lesson',0,'primary')}${btn('Retry','topic(exam.i)')}</div>`
}

function simpleShell(){
 where.textContent='SSC CGL 2026'
 const searchBtn=document.querySelector('header .search')
 searchBtn.innerHTML=ui('search')+'<span>Search lessons</span>'
 searchBtn.setAttribute('aria-label','Search lessons')
 $('menu').innerHTML=ui('bars')
 document.querySelector('header [aria-label=Theme]').innerHTML=ui('moon')
 let s=pageName.includes(page)?lessons[arg][0]:['Subject','Lectures'].includes(page)?arg:page==='Maths models'?0:lessons[D.last][0]
 let section=pageName.includes(page)||page==='Subject'?'Dashboard':page==='Lectures'?'Video library':page
 let entry=(p,title=p,ico=menuList.find(x=>x[0]===p)?.[1])=>link(svg(ico)+title,p,p==='Practice'?s:0,section===p?'on':'')
 side.innerHTML=`<button class="brand" onclick="go('Dashboard')">${swLogo} Stepwise</button><nav>
 <small>Study</small>${entry('Dashboard','My subjects')+entry('Study plan')+entry('Revision')+entry('Progress')}
 <small>Training</small>${entry('Practice','Practice sets')+entry('Mock exams')+entry('Typing lab')}
 <small>Library</small>${entry('Library','Notes & saved')+entry('Video library','Video classes',iconUI.play)+entry('Maths models','Maths models',icons[0])}
 <div class="navEnd">${entry('Settings')}</div></nav>`
 document.title=(pageName.includes(page)?lessons[arg][1]:page==='Subject'?subjectNames[arg]:page==='Dashboard'?'SSC CGL':page)+' · Stepwise'
}
function pushPath(p,a){
 if(typeof location==='undefined'||typeof history==='undefined')return
 let slug=p==='Lectures'?'videos/'+a:routeNames[p]
 if(slug==null)return
 if(p==='Study plan'&&[1,7,30].includes(a))slug+='/'+a
 if([...pageName,'Subject','Practice'].includes(p)||p==='Maths models'&&a)slug+='/'+(p==='Practice'&&a===-1?P.s:a)
 let hash=slug?'#'+slug:''
 if(location.hash!==hash)try{history.pushState(null,'',location.pathname+location.search+hash)}catch{}
}
function navigatePath(){
 let [slug,num]=location.hash.slice(1).split('/'),v=Number(num||0)
 let p=slug==='videos'&&num!=null?'Lectures':Object.keys(routeNames).find(x=>routeNames[x]===slug)
 if(!p||!Number.isInteger(v)||pageName.includes(p)&&!lessons[v]||['Subject','Practice','Lectures'].includes(p)&&!courseOrder[v]||p==='Maths models'&&v&&v!==998&&v!==999&&!models[v]&&!planSections[-1-v]){p='Dashboard';v=0}
 if(p==='Study plan'&&![1,7,30].includes(v))v=0
 go(p,v,true)
}
function openTeacher(i,code){
 D.courseVideo??={};D.courseVideo[i]??={};D.courseVideo[i][lang(i)]=code;go('Watch',i)
}
function planLesson(i,review=false){
 const s=lessons[i][0]
 return trackBtn(i,'<span>'+(review?'Review · ':'')+subjectNames[s]+' · '+(positionOf(i)+1)+'</span>'+esc(lessons[i][1])+ui('go'),0,'planLesson')
}
function classSearch(){
 return '<h1>Search</h1><input class="newSearch" aria-label="Search" placeholder="Lesson, teacher or model number" oninput="findClass(this.value)"><div id="lessonMatches"></div>'
}
function findClass(v){
 let q=v.trim().toLowerCase(),rows=[]
 if(q)for(let s of paperOrder)for(let i of by(s)){
 let label=subjectNames[s]+' · '+unitFor(i)[0],t=lessons[i][1]
 let match=(label+' '+t+(s===0?' maths':'')).toLowerCase().includes(q)
 let teacher=!match&&classesFor(i).find(([c])=>who(c).toLowerCase().includes(q))
 if(match||teacher)rows.push(btn('<span><strong>'+esc(t)+'</strong><small>'+esc(label)+(teacher?' · '+esc(who(teacher[0])):'')+'</small></span>'+ui('go'),teacher?`openTeacher(${i},'${teacher[0]}')`:trackUrl(i),'selectionRow'))
 }
 if(q)for(let c of sequenceMath)for(let id of c.list)if(/^(m)?[0-9]+$/.test(q)?Number(q.replace('m',''))===id:mathName(id).toLowerCase().includes(q))rows.push(mathButton(esc(mathName(id)),id,'selectionRow'))
 $('lessonMatches').innerHTML=q?cards(rows):''
}
function modelDesk(){
 return subjectHeader(0,'Models')+'<h1>Maths models</h1><p>Choose a chapter in lesson order. Model numbers match your original study plan.</p><input class="newSearch" aria-label="Find a model" oninput="mathFind(this.value)" placeholder="Search by topic or number, e.g. M061"><div id="mathFound"></div>'+
 paths[0].map(([title,items])=>'<div class="bandLabel"><h2>'+esc(title)+'</h2></div>'+sequenceMath.filter(c=>items.includes(mapOfModels[c.idx])).map(c=>mathButton(esc(c.title)+'<small>'+(c.lo>266?'Extra':'M'+c.lo+'–'+c.hi)+'</small>'+ui('go'),-1-c.idx,'selectChapter')).join('')).join('')+
 '<details class="optionsFold"><summary>Mixed practice and exam papers</summary>'+paperJump()+mathActions(0)+'</details>'
}
function chapterDesk(c){
 const blocks=studyBlocks[c.idx],i=mapOfModels[c.idx],next=sequenceMath[sequenceMath.indexOf(c)+1]
 let body=blocks.map(([end,title,tip],j)=>'<div class="bandLabel"><h2>'+esc(title)+'</h2></div><p>'+esc(tip)+'</p>'+c.list.filter(id=>id<=end&&(!j||id>blocks[j-1][0])).map(id=>mathButton('<span>'+esc(mathName(id))+'<small>'+esc(matchType(id))+'</small></span>'+(lessonCompleted(id)?'✓':ui('go')),id,'selectionRow')).join('')).join('')
 return '<div class="modelDesk">'+mathButton('← Maths models',0)+'<h1>'+esc(c.title)+'</h1><div class="row">'+trackBtn(i,'Lesson · '+esc(lessons[i][1]),0,'ghost')+trackBtn(i,'Watch class',1,'ghost')+'</div>'+body+'<div id="endClass"><details class="optionsFold"><summary>Chapter test and workshop</summary>'+chapterExam(c)+mathActions(-1-c.idx)+'</details>'+(next?mathButton('Next chapter · '+esc(next.title),-1-next.idx,'primary'):mathButton('All chapters',0,'primary'))+'</div></div>'
}
function modelDeskItem(id){
 let item=models[id],c=item.chapter,n=2+mathExample,[q,a,e]=item.generate(n,2+(n*7)%9),note='math'+id,l=courseLang(),k=200+c.idx,clips=sectionOptions(id,l)
 return `<div class="modelDesk">${mathButton('← '+esc(c.title),-1-c.idx)}<h1>${esc(mathName(id))}</h1>
 <p>${esc(item.note)}</p>${walkThrough(id)}
 <details class="optionsFold"><summary>Video explanation · ${esc(matchType(id))}</summary>
 ${languageSelect(0,l)}${clips.length?primaryBlock(clips,0,k,l,'Related method',false,true):'<p>No dedicated clip confirmed. Use the chapter class below.</p>'}
 <details><summary>Full chapter classes</summary>${primaryBlock(optionsFor(k,l),0,k,l,'Chapter class')}</details></details>
 <details class="optionsFold" ${mathExample?'open':''}><summary>More examples · ${mathExample+1}/10</summary><p>${esc(q)}</p><details><summary>Show working</summary>${esc(e)}<br><b>Answer · ${esc(a)}</b></details>${btn('Another example','mathExample=(mathExample+1)%10;render()')}</details>
 <details class="optionsFold"><summary>My notes</summary><textarea oninput="D.notes['${note}']=this.value;save()">${esc(D.notes[note])}</textarea></details>
 <details class="optionsFold"><summary>Practice sets & timed tests</summary>${mathActions(id)}</details>
 <div class="pathFooter">${btn(lessonCompleted(id)?'✓ Studied':'Mark studied','completeModel('+id+',false)','ghost')+btn(id<c.hi?'Complete & continue':'Finish chapter','completeModel('+id+',true)','primary')}</div></div>`
}


let active=Date.now();for(let ev of ['keydown','pointerdown','scroll'])addEventListener(ev,()=>active=Date.now())
setInterval(()=>{if(!document.hidden&&Date.now()-active<120000&&['Test','Lesson','Watch','Drill','Revision','Library','Typing lab','Maths models','Lectures','Subject'].includes(page)){D.time[day()]=(D.time[day()]||0)+5;save()}},5000)
if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{})
init()

addEventListener('hashchange',navigatePath)
if(location.hash)navigatePath()
document.addEventListener('keydown',e=>{if(e.key==='Escape')side.classList.remove('show')})
document.addEventListener('click',e=>{if(!side.contains(e.target)&&!$('menu').contains(e.target))side.classList.remove('show')})
