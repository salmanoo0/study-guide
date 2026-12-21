// Only accept identifiers and progress for lessons that actually exist.
const bounds = {l11:[5,28],l12:[5,0],l15:[4,21],l16:[5,19],l17:[7,31],l18:[7,22],l23:[4,17],l24:[4,15]};
const valid = (k,v) => {
  if (k==='last') return typeof v==='string' && /^l\d\d(\/(qs|slides))?$/.test(v) && Object.hasOwn(bounds,v.slice(0,3));
  const m=/^(save|page|mark):(l\d\d)(\d?)$/.exec(k);
  if(!m || !Object.hasOwn(bounds,m[2])) return false;
  const [questions,slides]=bounds[m[2]];
  if(m[1]==='mark') return !!m[3] && +m[3]<questions && ['g','m',null].includes(v);
  if(m[3]) return false;
  return m[1]==='save' ? typeof v==='boolean' : Number.isInteger(v) && v>=1 && v<=slides;
};
const reply=(status,data={})=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','Vary':'Cookie'}});
export async function handle(request,user,storeFactory){
  if(!user?.id || !/^[a-z0-9_-]{1,128}$/i.test(user.id))return reply(401);
  // Do not apply a previous tab's pending edits to a different account.
  if(request.headers.get('X-Study-Account')!==user.id)return reply(403);
  const key='accounts/'+user.id;
  if(request.method==='GET')return reply(200,await storeFactory().get(key,{type:'json'})??{});
  if(request.method!=='POST')return reply(405);
  if(request.headers.get('Content-Type')!=='application/json')return reply(415);
  const text=await request.text();
  if(text.length>4096)return reply(413);
  let body;
  try{body=JSON.parse(text)}catch{return reply(400)}
  if(!body || Array.isArray(body) || typeof body!=='object' || !Object.entries(body).every(([k,v])=>valid(k,v)))return reply(400);
  const store=storeFactory();
  for(let attempt=0;attempt<4;attempt++){
    const old=await store.getWithMetadata(key,{type:'json'});
    const next={...old?.data,...body};
    const condition=old?{onlyIfMatch:old.etag}:{onlyIfNew:true};
    if((await store.setJSON(key,next,condition)).modified)return reply(200,next);
  }
  return reply(409);
}
