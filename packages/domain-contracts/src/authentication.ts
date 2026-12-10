// Dormant D01.3 primitives; no HTTP or database authority.
import {randomBytes,createHash,timingSafeEqual,argon2} from 'node:crypto';
const prefix='$argon2id$v=19$m=65536,t=3,p=1$';
let running=0;
export class HashCapacityError extends Error {}
function derive(password:string,salt:Buffer):Promise<Buffer>{
 if(running>=2) return Promise.reject(new HashCapacityError('Authentication capacity unavailable'));
 running++;
 return new Promise<Buffer>((resolve,reject)=>{
  argon2('argon2id',{message:Buffer.from(password,'utf8'),nonce:salt,parallelism:1,tagLength:32,memory:65536,passes:3},(err,key)=>err?reject(err):resolve(key));
 }).finally(()=>{running--;});
}
function validInput(password:string):boolean{return typeof password==='string' && Buffer.byteLength(password,'utf8')<=1024 && !/[\uD800-\uDFFF]/u.test(password);}
export async function hashPassword(password:string):Promise<string>{
 if(!validInput(password)||Array.from(password).length<15) throw new Error('Invalid password');
 const salt=randomBytes(16); const key=await derive(password,salt);
 return prefix+salt.toString('base64').replace(/=+$/,'')+'$'+key.toString('base64').replace(/=+$/,'');
}
export async function verifyPassword(password:string,encoded:string|null):Promise<boolean>{
 if(!validInput(password)) return false;
 const parts=typeof encoded==='string'&&encoded.startsWith(prefix)?encoded.slice(prefix.length).split('$'):[];
 const salt=Buffer.from(parts[0]??'','base64'); const key=Buffer.from(parts[1]??'','base64');
 const canonical=(b:Buffer)=>b.toString('base64').replace(/=+$/,'');
 const valid=parts.length===2&&salt.length===16&&key.length===32&&canonical(salt)===parts[0]&&canonical(key)===parts[1];
 const actual=await derive(password,valid?salt:Buffer.alloc(16));
 const equal=timingSafeEqual(actual,valid?key:Buffer.alloc(32));
 return valid&&equal;
}
export function issueSessionToken(){const token=randomBytes(32).toString('base64url');return {token,digest:sessionDigest(token)!};}
export function sessionDigest(token:string):Buffer|null{
 if(typeof token!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(token))return null;
 const raw=Buffer.from(token,'base64url'); if(raw.length!==32||raw.toString('base64url')!==token)return null;
 return createHash('sha256').update(raw).digest();
}
