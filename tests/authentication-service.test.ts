import test from 'node:test';
import assert from 'node:assert/strict';
import {eligible,currentSession,AuthenticationService,type Account,type Scope,type Session,type IdentityStore} from '../packages/domain-contracts/src/authentication-service.ts';
const scope:Scope={audience:'business',tenantId:'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'};
const a:Account={id:'p',kind:'business',state:'active',securityVersion:1,membershipState:'active',policyVersion:1,tenantId:scope.tenantId,tenantActive:true,passwordHash:null,credentialId:null};
const s:Session={id:'s',principalId:'p',scope,securityVersion:1,policyVersion:1,createdAt:0,lastSeen:1000,expiresAt:43200000,revoked:false};
test('session policy rejects stale and cross-tenant sessions',()=>{
 assert.equal(currentSession(s,a,scope,2000),true);
 for(const patch of [{state:'suspended'},{securityVersion:2},{policyVersion:2},{tenantActive:false},{membershipState:'revoked'},{tenantId:'other'}])assert.equal(currentSession(s,{...a,...patch},scope,2000),false);
 assert.equal(currentSession(s,a,scope,1801000),false);
 assert.equal(currentSession({...s,revoked:true},a,scope,2000),false);
 assert.equal(currentSession({...s,lastSeen:3000},a,scope,2000),false);
 assert.equal(eligible(a,{audience:'platform',tenantId:null}),false);
});
test('privileged login and throttled attempts do not reach storage',async()=>{
 const fail=async():Promise<never>=>{throw new Error('unexpected storage access');};
 const store:IdentityStore={lookup:fail,createIfCurrent:fail,validateAndTouch:fail,revoke:fail};
 const auth=new AuthenticationService(store,{reserve:async()=>false});
 assert.equal(await auth.login('test','password','source',scope),null);
 assert.equal(await auth.login('test','password','source',{audience:'platform',tenantId:null}),null);
 assert.equal(await auth.session('invalid',scope),null);
});
