import {readFileSync,lstatSync} from 'node:fs';
import {parseEnv} from 'node:util';
import pg from 'pg';
let pending: Promise<boolean>|undefined;
let last=0;let result=false;
async function probe(){
 let c: pg.Client|undefined;
 try{
  const f=new URL('../../../.env.atoms-runtime',import.meta.url);const st=lstatSync(f);if(!st.isFile()||st.isSymbolicLink()||(st.mode&63)||process.env.NODE_TLS_REJECT_UNAUTHORIZED==='0')return false;
  const raw=parseEnv(readFileSync(f,'utf8')).ATOMS_DATABASE_URL;if(!raw)return false;const u=new URL(raw);if(u.username!=='atoms_health_login'||u.pathname!=='/neondb'||u.hostname!=="ep-tiny-rice-bgea4as7.c-9.eu-central-1.aws.neon.tech"||u.searchParams.get('sslmode')!=='verify-full')return false;
  const config: pg.ClientConfig & {enableChannelBinding:boolean}={host:u.hostname,port:5432,database:'neondb',user:u.username,password:decodeURIComponent(u.password),ssl:{rejectUnauthorized:true},enableChannelBinding:true,connectionTimeoutMillis:3000,query_timeout:2000};c=new pg.Client(config);await c.connect();
  const s=(c as unknown as {connection:{stream:import('node:tls').TLSSocket}}).connection.stream;if(!s.encrypted||!s.authorized)return false;
  return (await c.query("select current_user='atoms_health_login' and current_database()='neondb' ok")).rows[0].ok===true;
 }catch{return false;}finally{if(c)await c.end().catch(()=>{});}
}
export async function databaseReady(){if(Date.now()-last<5000)return result;if(!pending)pending=probe().then(v=>{result=v;last=Date.now();return v;}).finally(()=>{pending=undefined;});return pending;}
