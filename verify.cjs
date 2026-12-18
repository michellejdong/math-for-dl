const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const base=fs.existsSync(__dirname+'/dist/course.js')?__dirname+'/dist':__dirname;process.chdir(base)
require(base+'/assets/skulpt.min.js')
require(base+'/assets/skulpt-stdlib.js')
for(const f of ['course','terms','resources','labs','plots'])vm.runInThisContext(fs.readFileSync(f+'.js','utf8'))
global.importScripts=()=>{}
vm.runInThisContext(fs.readFileSync('python-worker.js','utf8'))
async function run(){
 console.log('Terms:',Object.keys(terms).length,'Resources:',Object.keys(resources).length)
 assert.equal(lessons.length,20)
 for (const [i,l] of lessons.entries()){
 const g=graphs[i],lab=labs[i]
 for(const t of l.terms)assert(terms[t],t)
 for(const key of l.ref)assert(resources[key],key)
 const initial=g.knobs.map(k=>k.start)
 let ok=false
 const visit=(args=[])=>{
 const k=g.knobs[args.length]
 if(k){for(let a=k.min;a<k.max+1e-7&&!ok;a+=k.step)visit([...args,+a.toFixed(6)]);return}
 const p=g.calc(...args)
 assert(p.lines.every(l=>l.points.every(v=>!v||v.every(Number.isFinite))))
 if(p.win)ok=args
 }
 visit()
 console.log(i,l.title,ok,g.calc(...initial).win?'already won':'')
 assert(ok)
 let result
 global.postMessage=m=>result=m
 await onmessage({data:{source:lab.solution,tests:lab.tests}})
 assert(!result.error,result.error)
 assert(result.answers.every((v,j)=>Math.abs(v-lab.tests[j][1])<1e-7),JSON.stringify(result))
 }
 console.log('All solutions and challenges checked.')
}
run().catch(e=>{console.error(e);process.exitCode=1})
