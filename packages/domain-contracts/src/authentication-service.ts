// Dormant session policy and persistence boundary. No runtime DB grants or HTTP routes.
import {issueSessionToken,sessionDigest,verifyPassword} from './authentication.ts';
export type Audience = 'platform'|'business';
export type Scope = {audience:Audience;tenantId:string|null};
export type Account = {id:string;kind:string;state:string;securityVersion:number;membershipState:string|null;policyVersion:number|null;tenantId:string|null;tenantActive:boolean;passwordHash:string|null;credentialId:string|null};
export type Session = {id:string;principalId:string;scope:Scope;securityVersion:number;policyVersion:number|null;createdAt:number;lastSeen:number;expiresAt:number;revoked:boolean};
export interface IdentityStore {
 // Implementations must use atomic transactions, database time and current account/credential locks.
 lookup(identifier:string,scope:Scope):Promise<Account|null>;
 createIfCurrent(account:Account,scope:Scope,digest:Buffer,absoluteMs:number):Promise<boolean>;
 // Atomically validate current account, membership, scope, expiry and idle timeout before touching lastSeen.
 validateAndTouch(digest:Buffer,scope:Scope,idleMs:number):Promise<Session|null>;
 revoke(digest:Buffer,scope:Scope):Promise<void>;
}
export interface LoginThrottle {
 // Atomic shared reservation; deny when either account or trusted source quota is exhausted.
 reserve(identifier:string,source:string,scope:Scope):Promise<boolean>;
}
export function validScope(s:Scope):boolean{return (s.audience==='platform'&&s.tenantId===null)||(s.audience==='business'&&typeof s.tenantId==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(s.tenantId));}
const positive=(n:number|null):boolean=>typeof n==='number'&&Number.isSafeInteger(n)&&n>0;
export function eligible(a:Account,s:Scope):boolean{return validScope(s)&&a.kind===s.audience&&a.state==='active'&&positive(a.securityVersion)&&(s.audience==='platform'?a.tenantId===null:a.tenantId===s.tenantId&&a.tenantActive&&a.membershipState==='active'&&positive(a.policyVersion));}
export function currentSession(x:Session,a:Account,s:Scope,now:number):boolean{
 const idle=s.audience==='platform'?900000:1800000;const absolute=s.audience==='platform'?28800000:43200000;
 return eligible(a,s)&&!x.revoked&&x.principalId===a.id&&x.scope.audience===s.audience&&x.scope.tenantId===s.tenantId&&x.securityVersion===a.securityVersion&&x.policyVersion===(s.audience==='platform'?null:a.policyVersion)&&[now,x.createdAt,x.lastSeen,x.expiresAt].every(Number.isSafeInteger)&&x.createdAt<=x.lastSeen&&x.lastSeen<=now&&now<x.expiresAt&&now-x.lastSeen<idle&&x.expiresAt-x.createdAt<=absolute;
}
export class AuthenticationService {
 private readonly store:IdentityStore; private readonly throttle:LoginThrottle;
 constructor(store:IdentityStore,throttle:LoginThrottle){this.store=store;this.throttle=throttle;}
 async login(identifier:string,password:string,source:string,scope:Scope):Promise<string|null>{
  // No platform login until privileged MFA is available. No public route is registered.
  if(!validScope(scope)||scope.audience==='platform'||typeof identifier!=='string'||identifier.length<1||identifier.length>254||typeof source!=='string'||source.length<1||source.length>128)return null;
  if(!await this.throttle.reserve(identifier,source,scope))return null;
  const a=await this.store.lookup(identifier,scope);
  const verified=await verifyPassword(password,a?.passwordHash??null);
  if(!verified||!a||!eligible(a,scope)||!a.credentialId)return null;
  const {token,digest}=issueSessionToken();
  return await this.store.createIfCurrent(a,scope,digest,43200000)?token:null;
 }
 async session(token:string,scope:Scope):Promise<Session|null>{
  if(!validScope(scope)||scope.audience==='platform')return null;
  const digest=sessionDigest(token);if(!digest)return null;
  return this.store.validateAndTouch(digest,scope,1800000);
 }
 async logout(token:string,scope:Scope):Promise<void>{const digest=sessionDigest(token);if(digest&&validScope(scope))await this.store.revoke(digest,scope);}
}
