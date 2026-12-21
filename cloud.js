// Guest data stays in the original keys. Account data lives in memory, except
// for an account-scoped queue of unsent changes retained across reloads.
(async function(){
const auth=window.StudyIdentity, button=el('account'), modal=el('profile');
let current=null, status='', inviteToken='', busy=false, active=false;
const lessonIds=new Set(done.map(l=>l.id)), marks=new Set(qs.map(q=>q.key));
const guest=()=>{
  const data={}, history=read('study-last','');
  if(typeof history==='string'&&lessonIds.has(history.split('/')[0])&&/^l\d\d(\/(qs|slides))?$/.test(history))data.last=history;
  for(const [k,v] of Object.entries(read('sg',{})))if(marks.has(k)&&['g','m'].includes(v))data['mark:'+k]=v;
  for(const id of read('study-saved',[]))if(lessonIds.has(id))data['save:'+id]=true;
  for(const [id,n] of Object.entries(read('study-pages',{})))if(lessonIds.has(id)&&Number.isInteger(n)&&n>0&&n<=S[find(id).slides])data['page:'+id]=n;
  return data;
};
function apply(data,render){
  for(const k in st) delete st[k];
  for(const k in pages) delete pages[k];
  saved.clear();last=data.last||'';
  for(const [key,v] of Object.entries(data)){
    const [type,id]=key.split(':');
    if(type==='mark'&&marks.has(id)&&v)st[id]=v;
    if(type==='save'&&lessonIds.has(id)&&v)saved.add(id);
    if(type==='page'&&lessonIds.has(id))pages[id]=v;
  }
  if(render){lastHash='';route();return}
  if(el('chapters')){
    const y=scrollY,focused=document.activeElement===el('search'),pos=el('search').selectionStart;
    home();if(focused){el('search').focus({preventScroll:true});el('search').setSelectionRange(pos,pos)}scrollTo(0,y);
  }else{
    document.querySelectorAll('[data-mark]').forEach(b=>b.setAttribute('aria-pressed',st[b.dataset.key]===b.dataset.mark));
    document.querySelectorAll('[data-save]').forEach(b=>b.setAttribute('aria-pressed',saved.has(b.dataset.save)));
    score();
  }
}
function label(text){
  status=text;
  button.querySelector('span').textContent=text;
  button.dataset.state=text==='Saved'?'ok':text==='Retry sync'?'error':'';
  button.title=current?'Account · '+text:'Sign in to sync your progress';
  button.setAttribute('aria-label',button.title);
  if(el('cloudStatus'))el('cloudStatus').textContent=text==='Saved'?'All changes saved to Netlify.':text==='Retry sync'?'Could not sync. Retry before switching devices.':'Syncing changes…';
}
function persist(s){
  try{
    if(Object.keys(s.pending).length)localStorage.setItem(s.key,JSON.stringify(s.pending));
    else localStorage.removeItem(s.key);
  }catch{if(Object.keys(s.pending).length)notify('Keep this tab open until saved.')}
}
function queue(delta){
  const s=current;
  if(!s)return;
  Object.assign(s.pending,delta);persist(s);label('Saving…');
  clearTimeout(s.timer);s.timer=setTimeout(()=>sync(s),360);
}
function changed(k,id){
  if(!current)return;
  if(k==='study-last')queue({last});
  if(k==='sg')queue({['mark:'+id]:st[id]||null});
  if(k==='study-pages')queue({['page:'+id]:pages[id]});
  if(k==='study-saved')queue({['save:'+id]:saved.has(id)});
}
async function sync(s,refresh=false){
  if(!s||s!==current)return;
  if(s.run)return s.run;
  clearTimeout(s.timer);
  s.run=(async()=>{
    do {
      const delta={...s.pending}, writing=Object.keys(delta).length>0;
      if(!writing&&!refresh)break;
      refresh=false;
      const res=await fetch('/.netlify/functions/progress',{
        method:writing?'POST':'GET',cache:'no-store',credentials:'same-origin',keepalive:writing,
        headers:{'X-Study-Account':s.user.id,'Content-Type':'application/json'},
        body:writing?JSON.stringify(delta):undefined,signal:AbortSignal.timeout(11000)
      });
      if(!res.ok)throw Error('sync');
      const data=await res.json();
      if(current!==s)return;
      for(const [k,v] of Object.entries(delta))if(s.pending[k]===v)delete s.pending[k];
      if(writing)persist(s);
      const merged={...data,...s.pending};
      // Only redraw if another device changed something, so a save never
      // closes answers, shuffles practice, or changes an active slide.
      const different=Object.keys(merged).some(k=>merged[k]!==s.server[k]&&!(k in delta)&&!(k in s.pending));
      s.server=data;
      if(s.ready&&different)apply(merged,false);
    }while(Object.keys(s.pending).length);
    if(current===s)label('Saved');
  })().catch(()=>{if(current===s)label('Retry sync')}).finally(()=>{s.run=null});
  return s.run;
}
async function enter(user){
  if(current)clearTimeout(current.timer);
  current=null;filter='all';search='';reviewList=[];mixList=[];folded.clear();
  if(!user){
    cloudWrite=null;label('Sign in');apply(guest(),true);return;
  }
  const key='study-outbox:'+user.id;
  const s=current={user,key,pending:read(key,{}),server:{},ready:false};
  cloudWrite=changed;label('Syncing…');app.inert=true;
  await sync(s,true);
  app.inert=false;
  if(current!==s)return;
  s.ready=true;
  apply({...s.server,...s.pending},true);
  if(status==='Retry sync')notify('Cloud unavailable. Retry from your account.');
}
function show(view,message=''){
  const account=view==='account', newPass=['reset','invite'].includes(view);
  const titles={login:'Welcome back',signup:'Create an account',forgot:'Reset password',reset:'Choose a password',invite:'Accept invitation',account:'Your account'};
  const actions={login:'Sign in',signup:'Create account',forgot:'Send reset link',reset:'Save password',invite:'Join Studyspace'};
  const btn=(id,name)=>'<button type="button" class="btn" id="'+id+'">'+name+'</button>';
  modal.innerHTML='<div class="profile-art"><button aria-label="Close" id="dismiss">'+i('cross',20)+'</button></div><section><h2 id="profileTitle">'+titles[view]+'</h2>'+
    (account?'<b id="address"></b><p id="cloudStatus" role="status"></p>'+btn('retry','Sync now')+
    (Object.keys(guest()).length?'<p>Copy this browser’s guest progress? Existing cloud answers and bookmarks take priority.</p>'+btn('copy','Copy guest progress'):'')+
    btn('leave','Sign out'):
    '<p>'+(newPass?'Use at least 10 characters.':view==='forgot'?'Enter your email to receive a reset link.':'Pick up where you left off on any device.')+'</p>'+
    '<form method="dialog">'+(newPass?'':'<label>Email<input type="email" autocomplete="email" required maxlength="254" id="email"></label>')+
    (view==='forgot'?'':'<label>Password<input type="password" autocomplete="'+(view==='login'?'current':'new')+'-password" required minlength="'+(view==='login'?1:10)+'" id="password" placeholder="'+(view==='login'?'Your password':'At least 10 characters')+'"></label>')+
    '<button class="btn primary">'+actions[view]+'</button></form>'+
    (view==='login'?'<div class="auth-links"><button id="join">Create account</button><button id="forgot">Forgot password?</button></div>':newPass?'':'<button id="backLogin">Back to sign in</button>'))+
    '<div role="status" id="authMessage"></div><small>Netlify handles sign-in and stores your marks, saved lessons and reading position. Site admins can access this data. Guest progress stays in this browser.</small></section>';
  el('authMessage').textContent=message;
  el('dismiss').onclick=()=>modal.close();
  if(!modal.open)modal.showModal();
  if(account){
    el('address').textContent=current.user.email;label(status);
    el('retry').onclick=()=>{label('Syncing…');sync(current,true)};
    if(el('copy'))el('copy').onclick=async()=>{
      const s=current;await sync(s,true);
      if(s!==current||status!=='Saved')return;
      const diff=Object.fromEntries(Object.entries(guest()).filter(([k])=>!(k in s.server)&&!(k in s.pending)));
      if(Object.keys(diff).length){
        queue(diff);apply({...s.server,...s.pending},false);await sync(s);
      }
      if(s===current)show('account',status==='Saved'?'Guest progress merged.':'Waiting to save.');
    };
    el('leave').onclick=async()=>{
      busy=true;el('leave').disabled=true;
      try{
        await sync(current);
        if(Object.keys(current.pending).length&&!el('leave').dataset.confirm){
          el('authMessage').textContent='Unsaved changes. Retry sync or sign out and retry later on this browser.';
          el('leave').dataset.confirm='true';el('leave').textContent='Sign out anyway';return;
        }
        await auth.logout();modal.close();history.replaceState(null,'',location.pathname);await enter(null);
      }catch{if(el('authMessage'))el('authMessage').textContent='Could not sign out. Please retry.'}
      finally{busy=false;if(el('leave'))el('leave').disabled=false}
    };
    return;
  }
  if(el('join'))el('join').onclick=()=>show('signup');
  if(el('forgot'))el('forgot').onclick=()=>show('forgot');
  if(el('backLogin'))el('backLogin').onclick=()=>show('login');
  modal.querySelector('form').onsubmit=async e=>{
    e.preventDefault();if(busy)return;
    busy=true;const send=e.target.querySelector('button');send.disabled=true;
    const email=el('email')?.value.trim(),pass=el('password')?.value;
    el('authMessage').textContent='Please wait…';
    try{
      if(view==='forgot'){
        await auth.requestPasswordRecovery(email);
        show('login','Check your email for the reset link.');return;
      }
      if(view==='signup'){
        await auth.signup(email,pass);
        if(!await auth.getUser()){show('login','Check your inbox to confirm your email, then sign in.');return}
      }else if(view==='invite')await auth.acceptInvite(inviteToken,pass);
      else if(view==='reset')await auth.updateUser({password:pass});
      else await auth.login(email,pass);
      const user=await auth.getUser();if(!user)throw Error();
      modal.close();history.replaceState(null,'',location.pathname);await enter(user);
      if(Object.keys(guest()).length)show('account','Your guest work is still here.');
    }catch{
      if(el('authMessage'))el('authMessage').textContent=view==='login'?'Sign-in failed. Check your email, password and connection.':view==='signup'?'Could not register. Check your connection or ask the site owner for an invite.':'Could not complete this request. Try a fresh link.';
    }finally{busy=false;send.disabled=false}
  };
}
modal.onclose=()=>{if(!modal.open)modal.replaceChildren()};
button.onclick=()=>show(current?'account':'login');
window.addEventListener('online',()=>sync(current,true));
document.addEventListener('visibilitychange',()=>{if(active)sync(current,!document.hidden)});
window.addEventListener('pagehide',()=>sync(current));
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
button.disabled=true;
try{
  if(!auth||location.protocol==='file:')throw Error('offline');
  const callback=await auth.handleAuthCallback();
  await enter(await auth.getUser());
  if(callback?.type==='recovery')show('reset');
  else if(callback?.type==='invite'){inviteToken=callback.token;show('invite')}
  else if(current&&callback&&Object.keys(guest()).length)show('account','You can copy your guest progress below.');
  auth.onAuthChange((event,user)=>{
    if(!busy&&['login','logout'].includes(event)&&(user?.id||null)!==(current?.user.id||null))location.reload();
  });
}catch{
  await enter(null);
  if(!auth||location.protocol==='file:'){button.onclick=()=>notify('Sign-in needs the hosted Netlify site.')}
  else notify('Could not restore sign-in. Using guest mode.');
}finally{active=true;button.disabled=false}
})();
