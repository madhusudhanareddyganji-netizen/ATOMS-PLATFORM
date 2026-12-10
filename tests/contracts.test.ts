import {test} from "node:test";
import assert from "node:assert/strict";
import {money,addMoney} from "../packages/domain-contracts/src/index.ts";
import {previewConfig} from "../packages/secure-config/src/index.ts";
import {server} from "../packages/foundation/src/server.ts";
test("exact money",()=>{assert.equal(addMoney(money("KWD","9007199254740993",3),money("KWD","2",3)).minorUnits,"9007199254740995");assert.throws(()=>money("KWD","1.2",3));assert.throws(()=>addMoney(money("KWD","1",3),money("USD","1",3)));});
test("secure preview configuration",()=>{assert.throws(()=>previewConfig(3000));assert.equal(previewConfig(4000).host,"127.0.0.1");assert.equal(previewConfig(4000).aiEnabled,false);});
test("versioned health and deny unknown",async()=>{const s=server("api",0);await new Promise<void>(r=>s.listen(0,"127.0.0.1",r));try{const a=s.address();if(!a||typeof a==="string")throw Error("address");const base=`http://127.0.0.1:${a.port}`;assert.equal((await fetch(base+"/v1/health")).status,200);assert.equal((await fetch(base+"/v1/orders")).status,404);}finally{await new Promise<void>(r=>s.close(()=>r()));}});
