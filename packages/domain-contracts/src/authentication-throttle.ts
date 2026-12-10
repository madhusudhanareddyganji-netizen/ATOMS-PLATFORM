// Dormant shared PostgreSQL throttle. Dedicated restricted connection required before activation.
import {createHmac} from 'node:crypto';
import type {Pool} from 'pg';
import {validScope,type Scope,type LoginThrottle} from './authentication-service.ts';
export class PostgresLoginThrottle implements LoginThrottle {
 private readonly pool:Pool; private readonly key:Buffer;
 constructor(pool:Pool,key:Buffer){if(key.length!==32)throw new Error('Invalid throttle key');this.pool=pool;this.key=Buffer.from(key);}
 async reserve(identifier:string,source:string,scope:Scope):Promise<boolean>{
  if(!validScope(scope)||scope.audience!=='business'||!identifier||identifier.length>254||!source||source.length>128)return false;
  const bucket=(parts:string[])=>createHmac('sha256',this.key).update(JSON.stringify(parts)).digest();
  const keys=[{key:bucket(['account',scope.tenantId!,identifier.trim().toLowerCase()]),limit:5},{key:bucket(['source',source]),limit:30}].sort((a,b)=>Buffer.compare(a.key,b.key));
  const c=await this.pool.connect();let broken=false;
  try{await c.query('BEGIN');let allowed=true;
   for(const b of keys){const r=await c.query(`INSERT INTO atoms.identity_throttle AS t (bucket,window_start,attempts) VALUES ($1,clock_timestamp(),1) ON CONFLICT (bucket) DO UPDATE SET window_start=CASE WHEN t.window_start <= clock_timestamp()-interval '15 minutes' THEN clock_timestamp() ELSE t.window_start END, attempts=CASE WHEN t.window_start <= clock_timestamp()-interval '15 minutes' THEN 1 ELSE LEAST(t.attempts,30)+1 END RETURNING attempts`,[b.key]);if(r.rows.length!==1||r.rows[0].attempts>b.limit)allowed=false;}
   await c.query('COMMIT');return allowed;
  }catch{try{await c.query('ROLLBACK');}catch{broken=true;}throw new Error('Authentication storage unavailable');}finally{c.release(broken);}
 }
}
