import { getStore } from '@netlify/blobs';
import { getUser, verifyRequestOrigin } from '@netlify/identity';
import { handle } from '../../sync.mjs';

export default async request => {
  try {
    if (request.method !== 'GET') {
      try { verifyRequestOrigin(request) } catch { return new Response(null,{status:403}) }
    }
    return await handle(request,await getUser(),()=>getStore({name:'study-progress-v1',consistency:'strong'}));
  } catch { return new Response(null,{status:503,headers:{'Cache-Control':'no-store'}}) }
};
