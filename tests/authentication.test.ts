import test from 'node:test';
import assert from 'node:assert/strict';
import {hashPassword,verifyPassword,issueSessionToken,sessionDigest} from '../packages/domain-contracts/src/authentication.ts';
test('password hashing and verification',async()=>{
 const password='example password for tests only';
 const hash=await hashPassword(password);
 assert.match(hash,/^\$argon2id\$/);
 assert.equal(await verifyPassword(password,hash),true);
 assert.equal(await verifyPassword(password+'x',hash),false);
 assert.equal(await verifyPassword(password,null),false);
 assert.equal(await verifyPassword(password,hash.replace('65536','999999')),false);
 await assert.rejects(hashPassword('short'));
});
test('opaque session tokens and digests',()=>{
 const a=issueSessionToken(),b=issueSessionToken();
 assert.notEqual(a.token,b.token);assert.equal(a.digest.length,32);
 assert.deepEqual(sessionDigest(a.token),a.digest);
 assert.equal(sessionDigest(a.token+'='),null);
 assert.equal(sessionDigest('bad'),null);
});
