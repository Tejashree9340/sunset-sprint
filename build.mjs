import fs from 'node:fs'
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',fs.readFileSync('server.mjs','utf8').replace('export async','async')+'\nconst html='+JSON.stringify(fs.readFileSync('race.html','utf8'))+`
export default {async fetch(req){
 const path=new URL(req.url).pathname
 if(path==='/mcp')return req.method==='POST'?POST(req):new Response(null,{status:405})
 if(path==='/'||path==='/race.html')return new Response(html,{headers:{'content-type':'text/html;charset=utf-8'}})
 return new Response(null,{status:404})
}}`)
const {default:worker}=await import('./dist/server/index.js')
for(const method of ['server/discover','tools/list','tools/call']){
 const r=await worker.fetch(new Request('https://test/mcp',{method:'POST',body:JSON.stringify({method,id:1,params:{name:'play_sunset_sprint',arguments:{difficulty:'turbo'}}})}))
 const {result}=await r.json()
 if(!result||result.isError)throw Error(method)
}
