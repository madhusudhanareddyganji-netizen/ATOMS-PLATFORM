import {test} from "node:test";
import assert from "node:assert/strict";
import {server} from "../packages/foundation/src/server.ts";
for (const surface of ["api","studio"] as const) test(`query routing ${surface}`,async()=>{
 const s=server(surface,0);await new Promise<void>(r=>s.listen(0,"127.0.0.1",r));
 try {const a=s.address();if(!a||typeof a==="string")throw Error("address");const base=`http://127.0.0.1:${a.port}`;
 const r=await fetch(base+(surface==="api"?"/v1/health":"/")+"?utm_source=chatgpt.com");assert.equal(r.status,200);await r.text();
 assert.equal((await fetch(base+"/v1/orders?x=1")).status,404);
 }finally{s.closeAllConnections();await new Promise<void>(r=>s.close(()=>r()));}
});
