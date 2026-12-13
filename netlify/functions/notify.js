// Avisa al dueño cuando entra un pedido. Configura en Netlify ▸ Site settings ▸ Environment variables:
//  NTFY_TOPIC (push al celular con la app ntfy)  |  TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID  |  RESEND_API_KEY + NOTIFY_TO (+ NOTIFY_FROM)
//  ALLOWED_ORIGIN (opcional, ej. https://tu-sitio.netlify.app)
const clip=(s,n)=>String(s??'').replace(/[\r\n]+/g,' ').slice(0,n);
exports.handler=async(event)=>{
  const cors={'Access-Control-Allow-Origin':process.env.ALLOWED_ORIGIN||'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST,OPTIONS'};
  if(event.httpMethod==='OPTIONS')return{statusCode:204,headers:cors};
  if(event.httpMethod!=='POST')return{statusCode:405,headers:cors};
  if((event.body||'').length>4000)return{statusCode:413,headers:cors};
  let d;try{d=JSON.parse(event.body||'{}')}catch(e){return{statusCode:400,headers:cors}}
  const items=(Array.isArray(d.items)?d.items:[]).slice(0,20).map(i=>'• '+clip(i,80)).join('\n');
  const text=`Nuevo pedido ${clip(d.no,16)}\nCliente: ${clip(d.name,60)} ${clip(d.phone,20)}\n${items}\nTotal: $${Number(d.total)||0} MXN · ${clip(d.method,12)}`;
  const e=process.env,jobs=[];
  if(e.NTFY_TOPIC)jobs.push(fetch('https://ntfy.sh/'+encodeURIComponent(e.NTFY_TOPIC),{method:'POST',body:text,headers:{Title:'Nuevo pedido Vincent Prime',Tags:'moneybag'}}));
  if(e.TELEGRAM_BOT_TOKEN&&e.TELEGRAM_CHAT_ID)jobs.push(fetch(`https://api.telegram.org/bot${e.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:e.TELEGRAM_CHAT_ID,text})}));
  if(e.RESEND_API_KEY&&e.NOTIFY_TO)jobs.push(fetch('https://api.resend.com/emails',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+e.RESEND_API_KEY},body:JSON.stringify({from:e.NOTIFY_FROM||'onboarding@resend.dev',to:[e.NOTIFY_TO],subject:'Nuevo pedido '+clip(d.no,16),text})}));
  await Promise.allSettled(jobs);
  return{statusCode:200,headers:cors,body:JSON.stringify({ok:true,sent:jobs.length})};
};
