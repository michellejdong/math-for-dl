// All graph traces are calculated from the current controls. No saved screenshots.
const graphs=[]
const control=(label,min,max,step,start)=>({label,min,max,step,start})
const C=control
const series=(label,points,style='line')=>({label,points,style})
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const curve=(name,f,a=-2,b=2,n=180)=>series(name,seq(n+1,i=>{let x=a+(b-a)*i/n;return [x,f(x)]}))
const samples=(name,p)=>series(name,p,'dots')
const fixed=(x,d=3)=>Number(x.toFixed(d)).toString()
const rho=x=>Math.max(0,x)
function graph(title,axes,knobs,goal,hint,calc){graphs.push({title,axes,knobs,goal,hint,calc})}
const make=(lines,note,win,domain)=>({lines,note,win,domain})
const weight=C('Weight w',-3,3,0.1,1),bias=C('Bias b',-3,3,0.1,0)
graph('Line up the signals',['Input x','Score z'],[weight,bias],'Make the line pass through both gold points.','The targets are (−1, −1) and (2, 5). Divide the change in height by the change in x, then solve for the intercept.',(w,b)=>make([curve('Your neuron',x=>w*x+b),samples('Targets',[[-1,-1],[2,5]])],`z(−1) = ${fixed(b-w)}    ·    z(2) = ${fixed(2*w+b)}`,w===2&&b===1,[-2,2,-4,7]))
graph('Move the activation',['Input x','Output'],[weight,bias],'Move the ReLU corner to x = 1 with a rising slope of 2.','The knee solves wx + b = 0. A positive weight sets its rising slope.',(w,b)=>make([curve('ReLU',x=>rho(w*x+b),-3,3),curve('Sigmoid',x=>1/(1+Math.exp(-w*x-b)),-3,3)],w?'Corner at x = '+fixed(-b/w):'Constant output at w = 0',w===2&&b===-2,[-3,3,-.5,Math.max(3,3*Math.abs(w)+b+.3)]))
graph('Build the XOR peak',['Sum of bits','Prediction'],[C('Second coefficient',-3,1,.1,-1),C('Second threshold',.2,1.8,.1,1)],'Fit all three target heights exactly.','The middle point needs no correction. At 2 the second unit must cancel both units of height.',(a,t)=>make([curve('Network',x=>rho(x)+a*rho(x-t),0,2,200),samples('XOR',[[0,0],[1,1],[2,0]])],`f(1) = ${fixed(1+a*rho(1-t))}    ·    f(2) = ${fixed(2+a*(2-t))}`,a===-2&&t===1,[-.1,2.1,-1,2.5]))
graph('Fit two measurements',['Input x','Target y'],[C('Slope w',0,3,.05,.6)],'Minimize the mean squared error to 0.10 or less.','Try slopes between 1.5 and 2. Compare the length of the residual lines.',w=>{
 const loss=((w-2)**2+(2*w-3)**2)/2
 return make([curve('Prediction',x=>w*x,0,2.2),samples('Data',[[1,2],[2,3]]),series('Residuals',[[1,2],[1,w],null,[2,3],[2,2*w]],'dashed')],'MSE = '+fixed(loss,5),loss<=.100001,[0,2.3,-.2,6.5])})
graph('Follow the derivative',['Weight w','Loss'],[C('Weight w',-1,1.5,.01,1)],'Find an active weight with loss below 0.01.','Solve 3 ReLU(2w) = 4. A flat gradient on the left does not mean the fit is good.',w=>{
 const f=x=>.5*(3*rho(2*x)-4)**2,g=w<=0?0:6*(6*w-4)
 return make([curve('Loss',f,-1,1.5),curve('Tangent',x=>f(w)+g*(x-w),w-.44,w+.44),samples('Current',[[w,f(w)]])],`Loss = ${fixed(f(w))}    ·    Gradient = ${fixed(g)}`,f(w)<.01,[-1,1.5,-1,14])})
graph('Trace a sine wave',['Input x','Output'],[C('Segments',2,30,1,4),C('Cycles',1,3,1,1)],'Fit two cycles with maximum sampled error below 0.05.','Start with two cycles and increase the segment count. Watch what happens when the knots all land on zeros.',(m,c)=>{
 const f=x=>Math.sin(2*Math.PI*c*x),p=curve('Hinge fit',f,0,1,m)
 let e=Math.max(...seq(1001,i=>{let x=i/1000,k=Math.min(m-1,Math.floor(x*m)),u=x*m-k;return Math.abs((1-u)*p.points[k][1]+u*p.points[k+1][1]-f(x))}))
 return make([curve('Target',f,0,1,400),{...p,style:'nodes'}],`Maximum error on 1,001 points = ${fixed(e,4)}`,c===2&&e<.05,[0,1,-1.25,1.25])})
graph('Balance the error',['Input x','Fit minus x²'],[C('Pieces m',1,12,1,3),C('Downshift (% of peak)',0,100,5,0)],'Use exactly four pieces and balance the positive and negative errors.','Move the chord down by half its peak error.',(m,s)=>{
 const peak=1/(4*m*m),delta=s/100*peak
 return make([curve('Residual',x=>{const u=x*m%1;return u*(1-u)/m**2-delta},0,1,m*30),curve('Best ± limit',()=>peak/2,0,1),curve('Lower limit',()=>-peak/2,0,1)],'Worst absolute error = '+fixed(Math.max(delta,peak-delta),6),m===4&&s===50,[0,1,-1.1*peak,1.1*peak])})
graph('Fold a tent map',['Input x','Output'],[C('Composition depth',1,7,1,2)],'Create exactly 16 peaks.','Each peak uses two segments and each fold doubles the segment count.',d=>make([curve('Repeated tent',x=>{for(let i=0;i<d;i++)x=1-Math.abs(2*x-1);return x},0,1,2**d)],`${2**d} pieces    ·    ${2**(d-1)} peaks    ·    ${3*d} ReLUs`,d===5,[0,1,-.1,1.1]))
graph('Fill a high-dimensional grid',['Dimensions','log₁₀ entries'],[C('Dimensions d',1,12,1,3),C('Bins m',2,10,1,5)],'Reach one billion cells using exactly ten bins per axis.','The vertical axis is logarithmic. A billion is 10⁹.',(d,m)=>make([curve('Full grid',x=>x*Math.log10(m),1,12,11),curve('Additive',x=>Math.log10(m*x),1,12,11),samples('Current',[[d,d*Math.log10(m)]])],`${(m**d).toLocaleString('en-US')} cells    ·    ${m*d} additive entries`,m===10&&d===9,[1,12,0,12.5]))
function random(seed){let n=seed;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
graph('Sample a parabola',['Input x','Output'],[C('Sample size m',1,200,1,8),C('Seed',1,30,1,7)],'Find a sample with root mean squared error below 0.03 using at most 100 hinges.','Compare seeds at m = 80. More samples help on average, but each realization differs.',(m,seed)=>{
 let r=random(seed),knots=seq(m,()=>r()),p=curve('Sample mean',x=>knots.reduce((s,t)=>s+2*rho(x-t),0)/m,0,1)
 let e=Math.sqrt(p.points.reduce((a,[x,y])=>a+(y-x*x)**2,0)/p.points.length)
 return make([curve('Expected x²',x=>x*x,0,1),p],'Grid RMSE = '+fixed(e,4),e<.03&&m<=100,[0,1,-.05,1.5])})
graph('Choose a stable step',['Iteration','Position x'],[C('Step η',.05,.65,.01,.12),C('Curvature λ',1,5,1,4)],'Make x alternate in sign while shrinking to less than 0.05 in magnitude by step 6.','Choose ηλ strictly between 1 and 1.6.',(eta,l)=>{
 let a=1-eta*l
 return make([series('Position',seq(13,i=>[i,a**i]),'nodes')],`Multiplier = ${fixed(a)}    ·    |x₆| = ${fixed(Math.abs(a**6),5)}`,a<-.00001&&a**6<.05)})
graph('Cross a narrow valley',['Slow coordinate x','Fast coordinate y'],[C('Curvature L',2,20,1,9),C('Step η',.01,.4,.01,.08)],'Balance both contraction magnitudes for L = 9 and μ = 1.','Use 2/(1 + L). A sign flip in one component makes the path zigzag.',(l,e)=>{
 let a=1-e,b=1-e*l
 const path=seq(16,i=>[a**i,b**i])
 return make([series('Steps',path,'nodes'),series('Level sets',[.3,.7,1.1,1.6,2.2,3.1].flatMap(k=>[...seq(101,i=>[k*Math.cos(i*Math.PI/50),k*Math.sin(i*Math.PI/50)/Math.sqrt(l)]),null]),'faint')],`Factors ${fixed(a)}, ${fixed(b)}    ·    ${Math.abs(b)>1.0001?'Diverges beyond window':Math.abs(b)>=.999999?'No contraction':'Contracts'}`,l===9&&e===.2,[-1.2,1.25,-1.2,1.2])})
graph('Race the optimizers',['Iteration','Position x'],[C('Momentum β',0,.99,.01,.15)],'Bring the accelerated position within 0.04 of zero at step 20.','Try β near 2/3. Compare the whole path, including overshoots.',b=>{
 let a=1,x=1,p=seq(41,i=>{let old=x;x=.96*(x+b*(x-a));a=old;return [i,old]})
 return make([series('Nesterov',p),curve('Plain GD',i=>.96**i,0,40,40)],'At step 20    ·    Nesterov '+fixed(p[20][1])+'    ·    GD '+fixed(.96**20),Math.abs(p[20][1])<.04,[0,40,-.85,1.1])})
graph('Quiet a noisy gradient',['Update','Position x'],[C('Batch size B',1,64,1,2),C('Step η',.05,.8,.05,.4)],'Use a batch of at least 16 to bring the RMS position over the last 20 updates below 0.08.','Each sampled gradient is x plus a random sign. Lower the step while keeping enough speed to approach zero.',(b,e)=>{
 let r=random(16),x=1,p=seq(61,i=>{let old=x;x-=e*(x+seq(b,()=>r()<.5?-1:1).reduce((s,v)=>s+v,0)/b);return [i,old]})
 let v=Math.sqrt(p.slice(-20).reduce((s,a)=>s+a[1]**2,0)/20)
 return make([series('SGD',p),curve('Full gradient',i=>(1-e)**i,0,60,60)],`Late RMS = ${fixed(v,4)}    ·    Noise SD = ${fixed(1/Math.sqrt(b))}`,b>=16&&v<.08,[0,60,-1.1,1.1])})
graph('Escape the stable line',['Attracting x','Repelling y'],[C('Initial y',-.02,.02,.001,0),C('Steps',1,21,1,10)],'Reach |y| ≥ 1 with a displacement of at most 0.002. The step size is 0.5.','Set y to 0.001 and allow at least 18 steps.',(y,t)=>{
 let val=y*1.5**t
 return make([series('Trajectory',seq(t+1,i=>[.5**i,y*1.5**i]),'nodes'),series('Escape levels',[[-.15,-1],[1.1,-1],null,[-.15,1],[1.1,1]],'dashed')],`Final y = ${fixed(val,4)}${Math.abs(val)>1.5?' (outside window)':''}`,Math.abs(y)<=.002&&Math.abs(val)>=1,[-.15,1.1,-1.5,1.5])})
graph('Pay for complexity',['Sample size n','Bound radius'],[C('Samples n',100,6000,100,500),C('log₁₀ class size',1,6,1,2)],'Certify radius below 0.05 for 1,000 hypotheses at 95% confidence.','Set log₁₀ |H| = 3 and grow the sample size.',(n,h)=>{
 const f=x=>Math.sqrt(Math.log(40*10**h)/(2*x))
 return make([curve('Radius',f,100,6000),samples('Selected n',[[n,f(n)]])],`|H| = ${(10**h).toLocaleString('en-US')}    ·    Radius = ${fixed(f(n),5)}`,h===3&&f(n)<.05,[0,6000,0,.31])})
graph('Break the interval classifier',['Ordered input','Binary label'],[C('Points n',2,6,1,3),C('Label pattern',0,7,1,3)],'Find the impossible coloring on three ordered points.','A single interval cannot skip a point between two positive labels.',(n,bits)=>{
 let s=bits.toString(2).padStart(n,'0'),ok=!/10+1/.test(s)
 return make([samples('Labels',[...s].map((v,i)=>[i+1,+v])),series('First to last 1',s.includes('1')?[[s.indexOf('1')+.8,.48],[s.lastIndexOf('1')+1.2,.48]]:[],'dashed')],`${s}    ·    ${ok?'Realizable':'Impossible'}    ·    ${n*(n+1)/2+1} of ${2**n} possible`,n===3&&!ok,[.5,n+.5,-.24,1.24])})
const radMean=n=>{let prob=2**(-n),sum=0;for(let k=0;k<=n;k++){sum+=prob*Math.abs(n-2*k)/n;prob*=(n-k)/(k+1)}return sum}
graph('Fit random signs',['Sample size n','Mean alignment'],[C('Signs n',1,40,1,3)],'Find the smallest n for which the best constant scores below 0.25 on average.','The combinatorial average has plateaus. The first crossing is at an even n.',n=>make([curve('Constants',radMean,1,40,39),curve('All patterns',()=>1,1,40),samples('Selected n',[[n,radMean(n)]])],'Exact mean = '+fixed(radMean(n),5),radMean(n)<.25&&radMean(n-1)>=.25,[1,40,0,1.1]))
graph('Budget a posterior shift',['KL in nats','Risk bound'],[C('KL divergence',0,100,1,30),C('Examples n',100,4000,100,500)],'Keep KL at 30 nats or more and the bound below 0.20. Training risk is 0.10 and δ = 0.05.','Increase the number of examples to offset the posterior shift.',(k,n)=>{
 const f=x=>.1+Math.sqrt((x+Math.log(40*Math.sqrt(n)))/(2*n))
 return make([curve('Upper bound',f,0,100),samples('Selected KL',[[k,f(k)]])],'Risk ≤ '+fixed(f(k),4),k>=30&&f(k)<.2,[0,100,0,.9])})
graph('Corrupt the labels',['Input x','Prediction'],[C('Corrupted labels',0,11,1,0),C('Seed',1,16,1,4)],'Keep training error at zero but make clean-grid MSE exceed 0.3.','Replace several labels with random ±1 values. Compare the fit between training points.',(count,seed)=>{
 const f=x=>Math.sin(2*Math.PI*x),r=random(seed),p=seq(11,i=>[i/10,f(i/10)])
 const order=seq(11,i=>i)
 for(let i=0;i<count;i++){let j=i+Math.floor(r()*(11-i));[order[i],order[j]]=[order[j],order[i]];p[order[i]][1]=r()<.5?-1:1}
 const e=seq(501,i=>{let x=i/500,j=Math.min(9,Math.floor(x*10)),u=x*10-j;return (f(x)-p[j][1]*(1-u)-p[j+1][1]*u)**2}).reduce((a,b)=>a+b,0)/501
 return make([curve('Clean rule',f,0,1),series('Interpolant',p,'nodes')],'Train MSE = 0    ·    Clean-grid MSE = '+fixed(e,4),e>.3,[0,1,-1.25,1.25])})

const ink=['#bc9dff','#ffd277','#65edcf']
function plotFrame(i){
 const g=graphs[i]
 return `<div class="gridTwo"><div class="panel"><h2>${g.title}</h2><div id="plot"></div><div id="readout" class="formula"></div></div><aside class="panel"><div class="row"><h3>Controls</h3><button class="iconbtn" id="resetPlot" aria-label="Reset graph" title="Reset">${icon('reset')}</button></div>
 ${g.knobs.map((k,j)=>`<label class="knob"><span class="row">${k.label}<output id="value${j}"></output></span><input type="range" aria-label="${k.label}" min="${k.min}" max="${k.max}" step="${k.step}" value="${k.start}" id="knob${j}"></label>`).join('')}
 <div class="quest"><div class="label">${icon('target')} Graph quest · 20 XP</div><p>${g.goal}</p><details><summary>Show hint</summary>${g.hint}</details><div id="goal" role="status"></div></div></aside></div>`
}
function mountGraph(i){
 const g=graphs[i],sliders=g.knobs.map((k,j)=>$('#knob'+j))
 function draw(){
  if(i===16)sliders[1].max=2**+sliders[0].value-1
  const values=sliders.map((s,j)=>{let n=+s.value;$('#value'+j).textContent=n;return n})
  const {lines,note,win,domain}=g.calc(...values)
  const all=lines.flatMap(l=>l.points.filter(Boolean)),xs=all.map(p=>p[0]),ys=all.map(p=>p[1])
  const [a,b,c,d]=domain||[Math.min(...xs),Math.max(...xs),Math.min(-.2,...ys)*1.12,Math.max(1,...ys)*1.12]
  const W=$('#plot').clientWidth<450?400:660,H=W===400?320:365,L=65,R=W-24,T=26,B=H-57
  const X=x=>L+(x-a)/(b-a)*(R-L),Y=y=>B-(y-c)/(d-c)*(B-T)
  const fmt=(x,r)=>Math.abs(x)<1e-10?'0':Math.abs(x)>9999?x.toExponential(1):fixed(x,Math.min(5,Math.max(1,2-Math.floor(Math.log10(r)))))
  const axis=(n,h)=>{
   const lo=h?a:c,hi=h?b:d,raw=(hi-lo)/n,base=10**Math.floor(Math.log10(raw))
   const unit=[1,2,2.5,5,10].reduce((v,z)=>Math.abs(z*base-raw)<Math.abs(v*base-raw)?z:v)*base
   const step=h&&[8,10,12,13,16,17].includes(i)?Math.max(1,Math.round(unit)):unit
   const first=Math.ceil(lo/step-1e-8),last=Math.floor(hi/step+1e-8)
   return seq(last-first+1,j=>{
   const z=(first+j)*step,p=h?X(z):Y(z)
   return `<path stroke="#383453" d="${h?'M'+p+' '+T+'V'+B:'M'+L+' '+p+'H'+R}"/><text x="${h?p:L-9}" y="${h?B+23:p+5}" text-anchor="${h?'middle':'end'}">${fmt(z,h?b-a:d-c)}</text>`
   }).join('')
  }
  const paths=lines.map(({points,style},j)=>{
   let start=true,D=''
   for(const pt of points){if(!pt){start=true;continue}D+=(start?'M':'L')+X(pt[0]).toFixed(3)+' '+Y(pt[1]).toFixed(3)+' ';start=false}
   return `<g stroke="${ink[j]}" fill="none">${style!=='dots'?`<path d="${D}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${style==='faint'?1.2:3.1}" opacity="${style==='faint'?.4:1}" ${style==='dashed'?'stroke-dasharray="5 6"':''}/>`:''}${['dots','nodes'].includes(style)?points.map(([x,y])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="${style==='dots'?6.5:4.5}" stroke-width="2.4" fill="#15132c"/>`).join(''):''}</g>`
  }).join('')
  $('#plot').innerHTML=`<div class="flow legend">${lines.map((l,j)=>`<span style="color:${ink[j]}">● &nbsp;${l.label}</span>`).join('')}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${g.title}. ${note}"><defs><clipPath id="edges"><rect x="${L-7}" y="${T-7}" width="${R-L+14}" height="${B-T+14}"/></clipPath></defs><g fill="#c7bfdc" font-size="15">${axis(W===400?4:5,true)}${axis(5,false)}<text x="${(L+R)/2}" y="${H-6}" text-anchor="middle">${g.axes[0]}</text><text transform="translate(15 ${(T+B)/2}) rotate(-90)" text-anchor="middle">${g.axes[1]}</text></g><g clip-path="url(#edges)"><path d="M${L} ${Y(0)}H${R} M${X(0)} ${B}V${T}" stroke="#78708e"/>${paths}<g id="cursor"></g></g></svg><div class="meta" id="hover">Point to the graph to inspect a value.</div>`
  const svg=$('#plot svg')
  svg.onpointermove=e=>{
   let rect=svg.getBoundingClientRect(),px=(e.clientX-rect.left)*W/rect.width,py=(e.clientY-rect.top)*H/rect.height
   let best=Infinity,match
   lines.forEach((l,j)=>l.points.forEach(pt=>{if(!pt)return;let dist=(px-X(pt[0]))**2+(py-Y(pt[1]))**2;if(dist<best){best=dist;match=[...pt,j]}}))
   const [x,y,j]=match
   $('#cursor').innerHTML=`<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${ink[j]}"/>`
   $('#hover').textContent=lines[j].label+'   ('+fixed(x,4)+', '+fixed(y,5)+')'
  }
  $('#readout').textContent=note
  if(win)award('plot-'+i,20)
  $('#goal').innerHTML=win?`<p class="good">${icon('check')} Quest complete!</p>`:state.done['plot-'+i]?'<small>Quest previously solved. Keep exploring.</small>':''
  updateTabs()
 }
 sliders.forEach(s=>s.oninput=draw)
 $('#resetPlot').onclick=()=>{sliders.forEach((s,j)=>s.value=g.knobs[j].start);draw()}
 draw()
}
