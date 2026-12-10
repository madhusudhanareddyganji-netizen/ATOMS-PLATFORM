import test from 'node:test';
import assert from 'node:assert/strict';
import {isCurrentIdentity,type IdentitySnapshot} from '../packages/domain-contracts/src/identity.ts';
test('identity state and version are fail closed',()=>{
 const a:IdentitySnapshot={id:'test',kind:'business',state:'active',securityVersion:2};
 assert.equal(isCurrentIdentity(a,2),true);
 for(const state of ['pending','suspended','revoked'] as const) assert.equal(isCurrentIdentity({...a,state},2),false);
 for(const v of [0,1,3,NaN,Infinity,2.5]) assert.equal(isCurrentIdentity(a,v),false);
 assert.equal(isCurrentIdentity(null,2),false);
});
