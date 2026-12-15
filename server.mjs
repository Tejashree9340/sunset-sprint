const tool={name:"play_sunset_sprint",description:"Get a playable Sunset Sprint car race link. Return the link to the player.",annotations:{readOnlyHint:true},inputSchema:{type:"object",properties:{difficulty:{enum:["normal","turbo"]},metres:{type:"integer",minimum:500,maximum:10000}},additionalProperties:false}}
export async function POST(req){
 const {id,method,params}=await req.json()
 const info={capabilities:{tools:{}},serverInfo:{name:'sunset-sprint',version:'1.0.0'}}
 let result
 if(method==="server/discover")result={...info,supportedVersions:["2026-07-28"]}
 else if(method==="initialize")result={...info,protocolVersion:params.protocolVersion}
 else if(method==="tools/list")result={tools:[tool]}
 else if(method==="tools/call"){
 const {difficulty:d="normal",metres:m=1500}=params.arguments||{}
 const valid=params.name===tool.name&&["normal","turbo"].includes(d)&&Number.isInteger(m)&&m>=500&&m<=10000
 result={isError:!valid,content:[{type:"text",text:valid?"[Race "+m+" m on "+d+"](https://sunset-sprint-arcade-4158.greatfancy8.chatgpt.site/race.html?mode="+d+"&goal="+m+")":"Choose normal or turbo and 500 to 10000 metres."}]}
 }else if(id==null)return new Response(null,{status:202})
 else return Response.json({jsonrpc:"2.0",id,error:{code:-32601,message:"Unknown method"}})
 return Response.json({jsonrpc:"2.0",id,result})
}

