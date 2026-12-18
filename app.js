const $=s=>document.querySelector(s)
const icons={
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 library:'M4 4v16m5-16v16m5-15 5 15M3 8h2m3 8h2',
 game:'M9 6H6Q3 6 2 14t5 4l2-2h6l2 2q6 4 5-4T18 6H9M6 11h4M8 9v4m7-1h.3m2.5-2h.3',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zM16 16l5 5',
 play:'M6 4l13 8-13 8z',x:'M5 5l14 14M5 19 19 5',
 check:'M4 12l5 5L20 6',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 flask:'M9 3h6m-5 0v6L4 19q0 2 2 2h12q2 0 2-2l-6-10V3M8 14h8',
 bolt:'M13 2L4 14h7l-1 8 10-13h-8z',reset:'M4 11a8 8 0 1 1 1 6M4 4v7h6',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',
 trophy:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v5m-5 1h10',
 graph:'M3 3v18h18M6 16q4 0 5-5t4-3 6-5',bookmark:'M6 3h12v18l-6-4-6 4z',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4'
}
const icon=(n,z=20)=>`<svg width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true" fill="${n==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n]}"/></svg>`
const pixels={
 star:['.....yy.....','....ywwy....','....ywwy....','yyyywwwwyyyy','ywwwwwwwwwyy','.ywwyyyyyyo.','..yyyyyyoo..','..yyyyyyyo..','.yyyyooyyyo.','.yyyo..oyyo.','.yyo....oyo.','.oo......oo.'],
 fire:['......o.....','.....oyo....','.....oyyo...','..o.oyyyo...','..ooyyyyoo..','.oyyyyyyyo..','.oyyywyyyyo.','oyyywwwyyyo.','oyywwwwwyyo.','ooywwwwwyoo.','.rooyyyyor..','..rroooor...','....rrr.....'],
 scroll:['...yyyyyyyo...','..ywwwwwwwoyy.','.ywyyyyyyyyyyo','.ywywwwwwwwyyo','.oywwwwwwwy.oo','..ywbbybbwy...','..ywwwwwwwy...','..ywbwwwbwy...','..ywwbbbwwy...','.yyyyyyyyyy...','ywwwwwwwwwy...','yoyyyyyyyyy...','.ooooooooo....'],
 swords:['ww..........ww','wlw........wlw','.wlw......wlw.','..wlw....wlw..','...wlw..wlw...','....wlwwlw....','.....wllw.....','..y..wllw..y..','..oywlwwlwyo..','...oyw..wyo...','..b.oy..yo.b..','.b...o..o...b.','y............y']
}
function pixel(k,z=23){let rows=pixels[k],colors={w:'#fff4d8',o:'#ec873a',y:'#ffcf57',r:'#df4a44',l:'#a594fe',b:'#89503e'}
return `<svg aria-hidden="true" width="${z}" height="${z}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges">${rows.map((r,i)=>[...r].map((c,j)=>colors[c]?`<path fill="${colors[c]}" d="M${j} ${i}h1v1h-1z"/>`:'').join('')).join('')}</svg>`}
const pad=n=>String(n).padStart(2,'0')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const day=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
let state={done:{},days:{},last:0,notes:{},drafts:{},saved:[],review:[]},persist=true
try{Object.assign(state,JSON.parse(localStorage.getItem('math-for-dl-v1'))||{})}catch{persist=false}
function save(){try{localStorage.setItem('math-for-dl-v1',JSON.stringify(state))}catch{persist=false}}
const xp=()=>Object.values(state.done).reduce((a,b)=>a+b,0)
const complete=i=>['read','plot','lab','q0','q1'].every(k=>state.done[k+'-'+i])
const mastered=()=>lessons.filter((_,i)=>complete(i)).length
const current=()=>{if(!xp())return 0;const n=lessons.findIndex((l,i)=>!complete(i));return complete(state.last)?Math.max(n,0):state.last}
function streak(){let d=day()-(state.days[day()]?0:1),s=0;while(state.days[d--])s++;return s}
let tt
function toast(msg){clearTimeout(tt);$('#toast').textContent=msg;$('#toast').classList.add('show');tt=setTimeout(()=>$('#toast').classList.remove('show'),2700)}
function award(key,value){
 if(state.done[key])return
 state.done[key]=value;(state.days[day()]??=[]).push(key);save();header()
 toast((complete(+key.split('-')[1])?'Lesson complete!  ':'')+'+'+value+' XP')
}
const track=(x,n)=>`<div class="track" role="progressbar" aria-label="Progress" aria-valuenow="${x}" aria-valuemax="${n}"><i style="width:${100*x/n}%"></i></div>`
const worldsCSS=i=>`--accent:${worlds[i][3]};--pos:${(i%2)*100}% ${Math.floor(i/2)*100}%`
let route,id,section,worker
function header(){
 $('#bar').innerHTML=`<div class="head"><a href="#map" class="brand"><img src="assets/cat.svg" alt="">Math for DL</a><nav class="nav" aria-label="Main">${[['map','map','Course map'],['play','game','Playground'],['labs','code','Code labs'],['glossary','book','Glossary'],['resources','library','Resources']].map(([key,ic,label])=>`<a href="#${key}" ${(key===route||(key==='map'&&['world','lesson'].includes(route)))?'class="on" aria-current="page"':''}>${icon(ic)}${label}</a>`).join('')}</nav>
 <div class="hud"><button class="iconbtn" data-action="search" aria-label="Search the course" title="Search (/)">${icon('search',22)}</button><a class="tally" href="#progress" aria-label="${streak()} day streak" title="Day streak">${pixel('fire',21)}${streak()}</a><a class="tally" href="#progress" title="View progress">${pixel('star',21)} ${xp()} XP</a></div></div>`
}
const foot=()=>`<footer><div class="wrap row"><span>Math for DL &nbsp; · &nbsp; Independent study guide for <a href="https://uwaterloo.ca/applied-mathematics/current-undergraduates/undergraduate-course-list" target="_blank" rel="noopener">AMATH 446 / 646</a></span><a href="#progress">${persist?'Progress saved in this browser':'Progress is temporary'}</a></div></footer>`
function home(){
 let n=current(),today=state.days[day()]||[]
 return `<section class="hero">${Array.from({length:25},(_,i)=>`<i class="spark" style="left:${i%5===0?2:48+(i*37)%51}%;top:${(i*13+7)%85}%;width:${i%5+4}px;aspect-ratio:1;animation-delay:-${i*.72}s"></i>`).join('')}
 <div class="wrap"><div class="eyebrow">${pixel('star',18)} AMATH 446 / 646</div><h1>Math for <span>DL</span></h1>
 <p>Explore the mathematics of deep learning through interactive graphs, coding labs, and quests.</p>
 <div class="flow actions"><a class="btn primary" href="#lesson/${n}">${icon('play',19)}${xp()?'Continue learning':'Start learning'}</a><a class="btn" href="#quiz">${pixel('swords',22)}Quick quiz</a></div></div>
 <button class="catspot" data-action="cat" title="Ask Pixel for a study tip" aria-label="Ask Pixel the cat for a study tip"></button></section>
 <section class="wrap map"><div class="row sectionTitle"><h2 class="flex">${pixel('scroll',30)} Course map</h2><a href="#progress" class="flex progressSummary"><span><b>${mastered()} / 20</b> lessons complete</span>${track(mastered(),20)}</a></div>
 <div class="worldGrid">${worlds.map(([name,desc,loc,color],i)=>{
 let k=lessons.filter((l,j)=>l.w===i&&complete(j)).length
 return `<a href="#world/${i}" class="world" style="${worldsCSS(i)}"><div class="art"><span class="label">World ${pad(i+1)}</span></div><div class="worldInfo"><h3>${name}</h3><div class="row"><span class="flex">${icon('book',16)}${k} / 5 lessons</span><b>${k*20}%</b></div>${track(k,5)}</div></a>`}).join('')}</div>
 <div class="tasks"><div class="panel"><h3 class="flex">${pixel('swords',23)} Daily quests</h3>${[['read','Study a lesson','learn',10],['plot','Solve a graph challenge','graph',20],['lab','Pass a Python lab','code',30]].map(([key,title,tab,score])=>{
 let done=today.some(k=>k.startsWith(key+'-')),index=lessons.findIndex((l,i)=>!state.done[key+'-'+i])
 return `<a class="task" href="#lesson/${index<0?n:index}/${tab}">${icon(done||index<0?'check':'circle',18)}${title}<span>${done||index<0?'Complete':'+'+score+' XP'}</span></a>`}).join('')}</div>
 <div class="panel"><h3 class="flex"><img src="assets/cat.svg" width="33" alt="">Pixel’s study tip</h3><p>Before moving a slider, predict what will change. If the graph surprises you, try explaining the difference in one sentence.</p><button class="link" data-action="cat" style="margin-top:18px">Plan a study session</button></div></div></section>`
}
function render(){
 ;[route,id,section]=location.hash.slice(1).split('/')
 if(route==='main')route='map'
 id=Number(id)||0
 if(!['map','world','lesson','labs','play','quiz','glossary','resources','progress','cards'].includes(route))route='map'
 if(!Number.isInteger(id)||id<0||id>=(route==='world'?4:20))id=0
 if(worker)worker.terminate()
 $('#modal').close()
 header()
 let html=route==='map'?home():page()
 $('#main').innerHTML=html+foot()
 if(route!=='map')setupPage()
 document.title=route==='map'?'Math for DL · AMATH 446 / 646':($('#main h1')?.textContent||'Study')+' · Math for DL'
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)

const chunks=['learn','graph','code','check']
const stages=['Lesson','Graph quest','Python lab','Quiz']
const names=['book','graph','code','target']
const badges=i=>['read','plot','lab','q0','q1'].map(key=>!!state.done[key+'-'+i])
function tick(i,j){return j===3?badges(i).slice(3).every(Boolean):badges(i)[j]}
const crumb=(s,w)=>`<div class="crumb"><a href="#map">Course map</a> / ${w!=null?`<a href="#world/${w}">${worlds[w][0]}</a> / `:''}${s}</div>`
const buttons=arr=>arr.map(t=>`<button class="chip" data-term="${t}">${t}</button>`).join('')
const keyNames=Object.keys(terms).sort((a,b)=>b.length-a.length)
const termMap=new Map(keyNames.map(t=>[t.toLowerCase(),t]))
const matcher=new RegExp('(?<![a-zA-Z])('+keyNames.join('|')+')(s?)(?![a-zA-Z])','gi')
function linkTerms(s){return s.replace(matcher,(m,k)=>`<button class="term" data-term="${termMap.get(k.toLowerCase())}">${m}</button>`)}
function material(id){
 const r=resources[id]
 return `<a class="card resource" href="${r.url}" target="_blank" rel="noopener noreferrer"><div class="label">${icon(r.kind==='Video'?'play':r.kind==='Interactive'?'game':'book',17)} ${r.kind}</div><h3>${r.title}</h3><small>${r.author}</small><p>${r.prompt}</p></a>`
}
function lessonList(w,sec='learn'){
 return `<div class="lessonList">${lessons.map((l,i)=>l.w!==w?'':`<a class="entry" href="#lesson/${i}/${sec}"><span class="number">${pad(i+1)}</span><span><h3>${sec==='code'?labs[i].name:sec==='graph'?graphs[i].title:l.title}</h3><small>${sec==='code'?labs[i].task:sec==='graph'?graphs[i].goal:l.question}</small></span><span class="stages">${names.map((k,j)=>`<span title="${stages[j]}" class="${tick(i,j)?'good':''}">${icon(tick(i,j)?'check':k)}</span>`).join('')}</span></a>`).join('')}</div>`
}
function chapter(w){
 let world=worlds[w]
 return `${crumb(world[0])}<div class="banner" style="${worldsCSS(w)}"><div><div class="label">World ${pad(w+1)} · ${world[2]}</div><h1>${world[0]}</h1><p>${world[1]}</p></div><div class="art"></div></div>${lessonList(w)}<div class="row flow end"><a class="btn" href="#cards/${w}">${icon('book')} Flashcards</a><a class="btn primary" href="#quiz/${w}/world">${pixel('swords')} World quiz</a></div>`
}
function lessonGuide(i){
 const l=lessons[i]
 return `<div class="gridTwo"><article class="paper"><h2>${l.question}</h2><p>${linkTerms(l.idea)}</p><div class="formula">${l.math}</div>
 <details class="proof"><summary>Why it works</summary><p>${linkTerms(l.why)}</p></details>
 <h2>Worked examples</h2>${l.examples.map(([title,body],j)=>`<div class="example"><h3>${title}</h3><p>${linkTerms(body)}</p></div>`).join('')}
 <div class="flow end"><button class="btn primary" data-action="read">${icon('check')} ${state.done['read-'+i]?'Open graph quest':'Finish lesson & try the graph'}</button></div></article>
 <aside><div class="panel"><h3>Key definitions</h3><div class="flow">${buttons(l.terms)}</div></div>
 <div class="panel"><h3>Study notes</h3><label class="meta" for="note">What would you explain to a friend?</label><textarea id="note" rows="4" placeholder="Write a prediction or a question…">${esc(state.notes[i]||'')}</textarea><small id="noteState">Saved on this device</small></div></aside></div>`
}
function labBody(i){
 const l=labs[i]
 return `<div class="gridTwo"><div><div class="panel"><div class="row"><div class="label">${icon('code')} Python 3 · 30 XP</div><button class="iconbtn" id="restore" title="Reset starter code" aria-label="Reset starter code">${icon('reset')}</button></div><h2>${l.name}</h2><p>${linkTerms(l.task)}</p>
 <textarea aria-label="Python editor" id="editor" spellcheck="false" autocorrect="off" autocapitalize="off" rows="10">${esc(state.drafts[i]??l.starter)}</textarea>
 <div class="row flow"><button class="btn primary" id="run">${icon('play',17)} Run tests</button><small>Ctrl / ⌘ + Enter</small></div>
 <div id="codeOut" role="status"></div></div></div>
 <aside><div class="panel"><h3>Test cases</h3><div id="cases" aria-live="polite"></div></div>
 <div class="panel"><h3>Lab guide</h3><details><summary>Show hint</summary>${l.hint}</details>
 <details><summary>Compare a solution</summary><pre>${esc(l.solution)}</pre><button class="chip" id="loadCode">Load solution</button></details>
 <small>Runs locally in a browser-based Python interpreter. Try print() to inspect intermediate values.</small></div></aside></div>`
}
function mountLab(i){
 const l=labs[i],ed=$('#editor'),btn=$('#run')
 function showResults(answers){
  let passed=true
  $('#cases').innerHTML=l.tests.map(([call,expect],j)=>{
   let v=answers?.[j],ok=typeof v==='number'&&Math.abs(v-expect)<1e-6
   if(!ok)passed=false
   return `<div class="case"><code>${esc(call)}</code><div class="meta">Expected ${fixed(expect,7)}${answers?`<p class="${ok?'good':'bad'}">${ok?'Passed':'Got '+esc(String(v).slice(0,80))}</p>`:''}</div></div>`
  }).join('')
  return passed
 }
 showResults()
 ed.oninput=()=>{state.drafts[i]=ed.value;save()}
 ed.onkeydown=e=>{
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();btn.click()}
  if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();ed.setRangeText('    ',ed.selectionStart,ed.selectionEnd,'end');ed.oninput()}
 }
 function replace(s){ed.value=s;ed.oninput();showResults();$('#codeOut').textContent='';ed.focus()}
 $('#restore').onclick=()=>replace(l.starter)
 $('#loadCode').onclick=()=>replace(l.solution)
 btn.onclick=()=>{
  const out=$('#codeOut')
  btn.disabled=true;out.textContent='Running…'
  const job=worker=new Worker('python-worker.js')
  ed.readOnly=true;$('#restore').disabled=true;$('#loadCode').disabled=true
  const timeout=setTimeout(()=>finish({error:'Time limit reached. Check your loop condition.'}),5500)
  function finish({answers,error,output}){
   clearTimeout(timeout);job.terminate();btn.disabled=false
   if(!document.body.contains(out))return
   ed.readOnly=false;$('#restore').disabled=false;$('#loadCode').disabled=false
   let ok=showResults(answers)
   if(ok){award('lab-'+i,30);updateTabs()}
   out.innerHTML=`<p class="${ok?'good':'bad'}">${ok?'All tests passed!':esc(error||'Check the highlighted results and try again.')}</p>${output?'<pre>'+esc(output)+'</pre>':''}`
  }
  job.onmessage=e=>finish(e.data)
  job.onerror=()=>finish({error:'Python could not start. Use the hosted site and refresh the page.'})
  job.postMessage({source:ed.value,tests:l.tests})
 }
}
function updateTabs(){
 const i=id
 $('#tabs').innerHTML=chunks.map((s,j)=>`<a href="#lesson/${i}/${s}" class="${section===s?'on':''}">${icon(tick(i,j)?'check':names[j],18)}${stages[j]}</a>`).join('')
}
function lessonPage(i){
 const l=lessons[i]
 if(!chunks.includes(section))section='learn'
 state.last=i;save()
 const next=chunks.indexOf(section)+1
 return `${crumb('Lesson '+pad(i+1),l.w)}<h1>${l.title}</h1><nav class="tabs" id="tabs" aria-label="Lesson steps"></nav>${section==='learn'?lessonGuide(i):section==='graph'?plotFrame(i):section==='code'?labBody(i):'<div id="quizBoard"></div>'}
 ${section!=='learn'?`<div class="row flow end"><a class="btn" href="#lesson/${i}/${chunks[next-2]}">${stages[next-2]}</a><a class="btn primary" href="${next===4?(i===19?'#progress':'#lesson/'+(i+1)):'#lesson/'+i+'/'+chunks[next]}">${next===4?(i===19?'View progress':'Next lesson'):stages[next]}</a></div>`:''}
 <div class="sources"><h2>Watch & read</h2><div class="cards">${l.ref.map(material).join('')}</div></div>`
}
const groupTerms=w=>[...new Set(lessons.filter(l=>l.w===w).flatMap(l=>l.terms))]
function page(){
 let content=''
 if(route==='world')content=chapter(id)
 if(route==='lesson')content=lessonPage(id)
 if(['labs','play','glossary','resources'].includes(route)){
  let [title,copy]={
   labs:['Code labs','Solve 20 Python challenges in your browser. Each lab includes tests, a hint and a worked solution.'],
   play:['Playground','Choose an experiment. Predict the result, move the sliders and earn XP by solving the graph quest.'],
   glossary:['Glossary',keyNames.length+' definitions. Open any term to save it or revisit its lessons.'],
   resources:['Resources','Videos, visual explainers and readings selected for this guide. Each comes with a question to keep in mind.']
  }[route]
  const res=route==='resources',gl=route==='glossary'
  content=`${crumb(title)}<h1>${title}</h1><p class="intro">${copy}</p>${res||gl?`<input class="searchBox" id="filter" aria-label="Search ${title}" placeholder="Search ${title.toLowerCase()}…">`:''}
  <div class="flow filters">${['All',...(res?['Video','Interactive','Reading']:[...worlds.map(w=>w[0]),...(gl?['Saved']:[])])].map((s,i)=>`<button class="chip ${i?'':'active'}" data-filter="${i}">${s}</button>`).join('')}${gl?'<a class="btn" href="#cards/0">Flashcards</a>':''}</div><div id="results"></div>`
 }
 if(route==='quiz')content=`${crumb('Practice')}<h1>${section==='world'?worlds[id][0]+' quiz':section==='review'?'Review missed questions':'Quick quiz'}</h1><div id="quizBoard"></div>`
 if(route==='progress')content=progressPage()
 if(route==='cards')content=`${crumb('Flashcards')}<h1>Flashcards</h1><div class="flow filters">${worlds.map((w,i)=>`<a class="chip ${i===id?'active':''}" href="#cards/${i}">${w[0]}</a>`).join('')}</div><div id="cardBoard"></div>`
 return `<div class="wrap inside">${content}</div>`
}
function filterPage(){
 let f=0
 function refresh(){
  let s=$('#filter')?.value.trim().toLowerCase()||'',r=''
  if(route==='glossary')r=keyNames.slice().sort((a,b)=>a.localeCompare(b)).filter(t=>(!f||(f===5?state.saved:groupTerms(f-1)).includes(t))&&(t+' '+terms[t]).toLowerCase().includes(s)).map(t=>`<button class="card vocab" data-term="${t}"><h3>${t} ${state.saved.includes(t)?icon('bookmark',16):''}</h3><p>${terms[t]}</p></button>`).join('')
  else if(route==='resources')r=Object.keys(resources).filter(k=>(!f||resources[k].kind===['','Video','Interactive','Reading'][f])&&Object.values(resources[k]).join(' ').toLowerCase().includes(s)).map(material).join('')
  else r=worlds.map((w,i)=>!f||f===i+1?`<h2 class="group" style="color:${w[3]}">${w[0]}</h2>${lessonList(i,route==='labs'?'code':'graph')}`:'').join('')
  $('#results').className=['glossary','resources'].includes(route)?'cards':''
  $('#results').innerHTML=r||'<p>No matches here. Try another filter or save a term in the glossary.</p>'
 }
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
  $('.filters .active').classList.remove('active');b.classList.add('active');f=+b.dataset.filter;refresh()
 })
 if($('#filter'))$('#filter').oninput=refresh
 refresh()
}
function progressPage(){
 const counts=['read','plot','lab','q'].map(k=>Object.keys(state.done).filter(x=>x.startsWith(k)).length)
 return `${crumb('Progress')}<h1>Your progress</h1><p class="intro">${xp()} / 1600 XP &nbsp; · &nbsp; ${streak()} day streak &nbsp; · &nbsp; ${mastered()} of 20 lessons complete</p>${track(xp(),1600)}
 <div class="stats">${['Lessons read','Graphs solved','Labs passed','Questions solved'].map((v,i)=>`<div class="panel"><h2>${counts[i]} / ${i===3?40:20}</h2>${v}</div>`).join('')}</div><p>Complete all four steps in a lesson to fill the course map. Each activity earns XP once. Revisit a solved question whenever you like.</p>
 <div class="flow end"><a class="btn primary" href="#lesson/${current()}">Continue learning</a>${state.review.length?`<a class="btn" href="#quiz/0/review">Review missed questions (${state.review.length})</a>`:''}<a class="btn" href="#cards/0">Flashcards</a></div>
 ${worlds.map((w,i)=>`<h2 class="group" style="color:${w[3]}">${w[0]} ${lessons.every((l,j)=>l.w!==i||complete(j))?pixel('star'):''}</h2>${lessonList(i)}`).join('')}
 <h2 class="group">My notes</h2>${Object.entries(state.notes).filter(([k,v])=>v.trim()).map(([k,v])=>`<a class="card note" href="#lesson/${k}"><h3>${lessons[k].title}</h3><p>${esc(v)}</p></a>`).join('')||'<p>Notes from each lesson appear here.</p>'}`
}
function shuffled(items){
 let a=[...items];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function quiz(){
 const board=$('#quizBoard'),pool=lessons.flatMap((l,i)=>[0,1].map(j=>[i,j]))
 let qs=route==='lesson'?pool.filter(([i])=>i===id):section==='world'?shuffled(pool.filter(([i])=>lessons[i].w===id)):section==='review'?pool.filter(([i,j])=>state.review.includes(i+'-'+j)):shuffled(pool).slice(0,5)
 let index=0,score=0
 function show(){
  if(index>=qs.length){
   board.innerHTML=`<div class="panel drill"><h2>${pixel('star')} ${score} / ${qs.length} correct</h2><p>${score===qs.length&&score?'Perfect round!':'Revisit the explanation, then try recalling it on your own.'}</p><div class="flow end"><button class="btn" id="again">Try again</button>${state.review.length&&section!=='review'?'<a href="#quiz/0/review" class="btn">Review missed</a>':''}<a class="btn" href="#progress">My progress</a></div></div>`
   $('#again').onclick=quiz;return
  }
  let [i,j]=qs[index],q=lessons[i].quiz[j],key=i+'-'+j
  board.innerHTML=`<div class="panel drill"><div class="label">${pixel('swords')} Question ${index+1} / ${qs.length} · ${state.done['q'+j+'-'+i]?'Practice':'10 XP'}</div><h2>${q[0]}</h2>
  ${q.slice(1,4).map((s,k)=>`<button class="answer" data-option="${k}"><b>${'ABC'[k]}</b>${s}</button>`).join('')}<div id="feedback" role="status"></div></div>`
  const options=board.querySelectorAll('.answer')
  options.forEach((b,k)=>b.onclick=()=>{
   let ok=k===q[4]
   options.forEach(e=>e.disabled=true);options[q[4]].classList.add('correct')
   if(ok){
    score++;state.review=state.review.filter(x=>x!==key);award('q'+j+'-'+i,10);if(route==='lesson')updateTabs()
   }else{b.classList.add('wrong');if(!state.review.includes(key))state.review.push(key)}
   save()
   $('#feedback').innerHTML=`<h3 class="${ok?'good':'bad'}">${ok?'Correct!':'Take another look'}</h3><p>${linkTerms(q[5])}</p><div class="flow end"><button class="btn primary" id="nextQ">${index+1===qs.length?'See results':'Next question'}</button><a class="link" href="#lesson/${i}">Review lesson</a></div>`
   $('#nextQ').onclick=()=>{index++;show()}
  })
 }
 show()
}
function flashcards(){
 const board=$('#cardBoard')
 let queue=shuffled(groupTerms(id)),original=queue.length,seen=0
 function front(){
  if(!queue.length){board.innerHTML=`<div class="panel drill"><h2>${pixel('star')} All ${original} cards recalled</h2><button class="btn" id="restart">Shuffle again</button></div>`;$('#restart').onclick=flashcards;return}
  const t=queue[0]
  board.innerHTML=`<div class="panel drill"><div class="label">${seen} / ${original} recalled</div><h2>${t}</h2><p>Say the definition in your own words before revealing it.</p><button class="btn primary end" id="flip">Reveal definition</button><div id="back"></div></div>`
  $('#flip').onclick=()=>{$('#flip').remove();$('#back').innerHTML=`<p>${terms[t]}</p><div class="flow end"><button class="btn" id="later">Show again</button><button class="btn primary" id="knew">Got it</button></div>`
   $('#later').onclick=()=>{queue.push(queue.shift());front()}
   $('#knew').onclick=()=>{queue.shift();seen++;front()}
  }
 }
 front()
}
function setupPage(){
 if(route==='lesson'){
  updateTabs()
  if(section==='graph')mountGraph(id)
  if(section==='code')mountLab(id)
  if(section==='check')quiz()
  if($('#note'))$('#note').oninput=e=>{state.notes[id]=e.target.value;save();$('#noteState').textContent=persist?'Saved on this device':'Temporary note'}
 }
 if($('#results'))filterPage()
 if(route==='quiz')quiz()
 if(route==='cards')flashcards()
}
function dialog(html){
 const d=$('#modal')
 d.innerHTML=`<button class="iconbtn close" data-action="close" aria-label="Close">${icon('x',23)}</button>${html}`
 d.setAttribute('aria-label',d.querySelector('h2')?.textContent||'Study tools')
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function define(t){
 let rel=lessons.map((l,i)=>l.terms.includes(t)?`<a class="link" href="#lesson/${i}">${l.title}</a>`:'').filter(Boolean)
 dialog(`<div class="label">${icon('book')} Glossary</div><h2>${t}</h2><p>${terms[t]}</p><div class="flow end"><button id="saveTerm" class="chip">${icon('bookmark',17)} ${state.saved.includes(t)?'Saved · remove':'Save term'}</button></div>
 <h3 class="group">Related lessons</h3>${rel.join('<br>')}`)
 $('#saveTerm').onclick=()=>{
  if(state.saved.includes(t))state.saved=state.saved.filter(k=>k!==t);else state.saved.push(t)
  save();define(t);if(route==='glossary')$('.filters .active').click()
 }
}
function search(){
 dialog(`<h2>Search Math for DL</h2><input aria-label="Search" class="searchBox" placeholder="Try gradient, XOR or PAC-Bayes…" id="query"><div id="matches"></div>`)
 const input=$('#query')
 input.oninput=()=>{
  let q=input.value.trim().toLowerCase(),matches=x=>x.toLowerCase().includes(q)
  let r=[...lessons.map((l,i)=>matches(l.title+' '+graphs[i].title+' '+labs[i].name+' '+l.terms.join(' '))?`<a class="task" href="#lesson/${i}">${icon('book')}${l.title}</a>`:''),
   ...keyNames.filter(matches).map(t=>`<button class="task" data-term="${t}">${icon('library')}${t}</button>`),
   ...Object.values(resources).filter(r=>matches(r.title+' '+r.author)).map(r=>`<a target="_blank" rel="noopener" href="${r.url}" class="task">${icon(r.kind==='Video'?'play':'book')}${r.title}</a>`)]
  $('#matches').innerHTML=r.filter(Boolean).join('')||'No matches. Try a shorter term.'
 }
 input.oninput();input.focus()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a')
 if(e.target===$('#modal')&&e.target.closest('dialog')){
  const r=e.target.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
 }
 if(!b)return
 if(b.dataset.term)define(b.dataset.term)
 if(b.tagName==='A'&&b.closest('dialog'))$('#modal').close()
 switch(b.dataset.action){
 case 'close':$('#modal').close();break
 case 'search':search();break
 case 'read':award('read-'+id,10);location.hash='lesson/'+id+'/graph';break
 case 'cat':
  dialog(`<div class="label"><img src="assets/cat.svg" width="42" alt=""> Pixel’s field notes</div><h2>How much time do you have?</h2>
  <a class="task" href="#cards/${lessons[current()].w}">5 min · Recall a few definitions</a>
  <a class="task" href="#lesson/${current()}/graph">10 min · Try ${graphs[current()].title}</a>
  <a class="task" href="#lesson/${current()}">25 min · Study ${lessons[current()].title}</a>
  <p class="meta">For a full session, read the idea, predict a graph, write a Python function and finish both questions. Use the dotted words to open definitions.</p>`)
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();search()}
})
render()
