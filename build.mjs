import { build } from 'esbuild';
import { mkdirSync, cpSync } from 'node:fs';
mkdirSync('dist',{recursive:true});
for(const path of ['index.html','logo.svg','content.js','study.js','style.css','space.css','landscape.svg','notebook.svg','cloud.js','theme.js','slides','pdf','outfit.woff2','plus-jakarta-sans.woff2','outfit-LICENSE.txt','plus-jakarta-sans-LICENSE.txt']) cpSync(path,'dist/'+path,{recursive:true});
await build({stdin:{contents:"export {login,logout,signup,getUser,handleAuthCallback,acceptInvite,requestPasswordRecovery,updateUser,onAuthChange} from '@netlify/identity'",resolveDir:process.cwd()},bundle:true,minify:true,format:'iife',globalName:'StudyIdentity',outfile:'dist/identity.js'});
