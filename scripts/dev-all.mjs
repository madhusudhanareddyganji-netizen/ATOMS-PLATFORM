import {server,ports} from '../packages/foundation/src/server.ts';
const servers=[];let stopping=false;
async function stop(code){if(stopping)return;stopping=true;process.exitCode=code;await Promise.all(servers.map(s=>new Promise(resolve=>{s.close(()=>resolve());s.closeAllConnections();})));}
process.once('SIGINT',()=>void stop(0));process.once('SIGTERM',()=>void stop(0));
try {
 for(const [surface,port] of Object.entries(ports)){
  if(stopping)break;
  const s=server(surface);servers.push(s);
  await new Promise((resolve,reject)=>{s.once('error',reject);s.listen(port,'127.0.0.1',resolve);});
  s.on('error',e=>{console.error(`ATOMS ${surface}: ${e.code||'SERVER_ERROR'}`);void stop(1);});
 }
 if(!stopping)for(const [surface,port] of Object.entries(ports)){
  const r=await fetch(`http://127.0.0.1:${port}/preview-health`,{signal:AbortSignal.timeout(2000),redirect:'error'});
  if(!r.ok||r.headers.get('x-atoms-preview')!==surface)throw Error('HEALTH_CHECK_FAILED');
 }
 if(!stopping)for(const port of Object.values(ports))console.log(`ATOMS preview: http://127.0.0.1:${port}`);
}catch(e){if(!stopping){console.error(`ATOMS startup failed: ${e.code||e.message}. Existing listeners were not stopped.`);await stop(1);}}
