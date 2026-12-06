// AROID CARE AI deployment update
let latest={temperature:null,humidity:null,soil:null,updatedAt:null};
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,"Content-Type":"application/json"}});
export default {async fetch(req,env){
 const u=new URL(req.url);if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(u.pathname==="/api/check-config")return json({
  geminiKeyConfigured:Boolean(env.GEMINI_API_KEY),
  model:env.GEMINI_MODEL||"not set"
});
 if(u.pathname==="/api/readings"&&req.method==="GET")return json(latest);
 if(u.pathname==="/api/readings"&&req.method==="POST"){
  try{const d=await req.json();for(const k of ["temperature","humidity","soil"])if(typeof d[k]!=="number"||!Number.isFinite(d[k]))return json({error:`Invalid ${k}; expected a number`},400);
  latest={temperature:d.temperature,humidity:d.humidity,soil:d.soil,updatedAt:new Date().toISOString()};return json({ok:true,readings:latest});
  }catch{return json({error:"Invalid JSON"},400);}
 }
 if(u.pathname==="/api/plant-advice"&&req.method==="POST"){
  if(!env.GEMINI_API_KEY)return json({error:"Gemini API key is not configured on the backend."},503);
  try{const d=await req.json();const prompt=`You are AROID CARE AI, a careful plant-care assistant. Plant: ${d.plant||"unknown"}. Current sensor readings: ${JSON.stringify(d.readings||{})}. User question: ${d.question||""}. Give practical, concise advice. Explain uncertainty; do not claim a diagnosis from sensor readings alone.`;
   const model=env.GEMINI_MODEL||"gemini-2.5-flash";
   const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
   const out=await r.json();if(!r.ok)return json({error:out.error?.message||"Gemini request failed"},502);
   return json({answer:out.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("\n")||"No response generated."});
  }catch{return json({error:"Could not contact the AI service."},500);}
 }
 return json({service:"AROID CARE AI API",endpoints:["GET/POST /api/readings","POST /api/plant-advice"]});
}};
