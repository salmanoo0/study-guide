import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync,existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import {handle} from '../sync.mjs';
const read=p=>readFileSync(p,'utf8');
function fakeStore(){
  const docs=new Map();
  return {
    async get(k){return docs.get(k)?.data??null},
    async getWithMetadata(k){return docs.get(k)??null},
    async setJSON(k,data,cond){
      const old=docs.get(k);
      if(old?cond.onlyIfMatch!==old.etag:!cond.onlyIfNew)return {modified:false};
      docs.set(k,{data,etag:String(+old?.etag+1||1)});return {modified:true};
    }
  }
}
const request=(store,id,body,header=id)=>handle(new Request('https://study.test/.netlify/functions/progress',{
  method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-Study-Account':header},body:body&&JSON.stringify(body)
}),id?{id}:null,()=>store);
test('private reads and writes with input validation',async()=>{
 const store=fakeStore();
 assert.equal((await request(store,null)).status,401);
 assert.equal((await request(store,'a',{last:'l11'},'b')).status,403);
 for(const data of [{'mark:l114':'no'},{'mark:l115':'g'},{'page:l11':29},{'page:l12':1},{'save:l13':true},{last:'l11/unknown'},{email:'do not store'}])
   assert.equal((await request(store,'a',data)).status,400);
 const set={'mark:l110':'g','page:l11':2,'save:l23':true,last:'l11/slides'};
 assert.deepEqual(await (await request(store,'a',set)).json(),set);
 assert.deepEqual(await (await request(store,'b')).json(),{});
 assert.equal((await request(store,'a')).headers.get('Cache-Control'),'private, no-store');
});
test('concurrent writes merge and unmark persists',async()=>{
 const store=fakeStore();
 await Promise.all([request(store,'a',{'mark:l110':'m'}),request(store,'a',{'save:l11':true})]);
 assert.deepEqual(await (await request(store,'a')).json(),{'mark:l110':'m','save:l11':true});
 await request(store,'a',{'mark:l110':null,'save:l11':false});
 assert.deepEqual(await (await request(store,'a')).json(),{'mark:l110':null,'save:l11':false});
});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function device(store,id,guest=false){
 const dom=new JSDOM(read('index.html'),{url:'https://study.test/',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window;
 // jsdom does not implement the native dialog UI.
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
 w.HTMLDialogElement.prototype.close=function(){this.open=false};
 w.scrollTo=()=>{};w.AbortSignal=AbortSignal;
 if(guest)w.localStorage.setItem('sg',JSON.stringify({l111:'m',l110:'m'}));
 w.StudyIdentity={handleAuthCallback:async()=>null,getUser:async()=>id?{id,email:'a@example.com'}:null,onAuthChange:()=>{},logout:async()=>{id=null},login:async()=>{id='alice'}};
 w.fetch=async(path,opts)=>request(store,id,opts.body&&JSON.parse(opts.body),opts.headers['X-Study-Account']);
 w.eval(['content.js','study.js','cloud.js'].map(read).join('\n;'));
 await sleep(30);
 return {w,q:s=>w.document.querySelector(s),go:async path=>{w.location.hash=path;await sleep(30)}};
}
test('real study UI on two simulated devices with guest import and sign out',async()=>{
 const store=fakeStore(),a=await device(store,'alice');
 try{
   assert.equal(a.q('#account span').textContent,'Saved');
   a.q('[data-save=l11]').click();await a.go('l11/qs');a.q('[data-mark=g]').click();
   await a.go('l11/slides');a.q('[data-deck=next]').click();await sleep(450);
   assert.deepEqual(await store.get('accounts/alice'),{'save:l11':true,last:'l11/slides','mark:l110':'g','page:l11':2});
   const b=await device(store,null,true);
   try{
     b.q('#account').click();b.q('#email').value='a@example.com';b.q('#password').value='exampleonly';b.q('#profile form button').click();await sleep(40);
     assert.equal(b.q('.hero .primary').hash,'#l11/slides');
     assert.equal(b.q('[data-save=l11]').getAttribute('aria-pressed'),'true');
     b.q('#copy').click();await sleep(40);
     const data=await store.get('accounts/alice');
     assert.equal(data['mark:l110'],'g');assert.equal(data['mark:l111'],'m');
     b.q('#leave').click();await sleep(40);
     assert.equal(b.q('#account span').textContent,'Sign in');
     assert.equal(b.q('[data-save=l11]').getAttribute('aria-pressed'),'false');
     assert.equal(JSON.parse(b.w.localStorage.getItem('sg')).l110,'m');
   }finally{b.w.close()}
 }finally{a.w.close()}
});
test('every published lesson has all of its resources',()=>{
 const lessons=Function(read('content.js')+';return done.map(l=>[l.slides,S[l.slides]])')();
 let count=0;
 for(const [name,n] of lessons)if(name){
   assert.ok(existsSync('dist/pdf/'+name+'.pdf'));
   for(let i=1;i<=n;i++){assert.ok(existsSync('dist/slides/'+name+'-'+String(i).padStart(2,'0')+'.jpg'));count++}
 }
 assert.equal(count,153);
});
