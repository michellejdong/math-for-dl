importScripts('assets/skulpt.min.js','assets/skulpt-stdlib.js')
onmessage=async ({data:{source,tests}})=>{
 let output=''
 try{
  Sk.configure({__future__:Sk.python3,execLimit:1800,output:t=>{if(output.length<3500)output+=t},
   read:path=>{const file=Sk.builtinFiles.files[path];if(file===undefined)throw Error('Module unavailable');return file}})
  const run=tests.map(([call],i)=>'__answer'+i+' = '+call).join('\n')
  const module=await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('lab',false,source+'\n\n'+run,true))
  const answers=tests.map((_,i)=>Sk.ffi.remapToJs(module.$d['__answer'+i]))
  postMessage({answers,output})
 }catch(e){postMessage({error:String(e),output})}
}
