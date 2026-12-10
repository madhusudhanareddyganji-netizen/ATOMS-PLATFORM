import {test} from "node:test";
import assert from "node:assert/strict";
import {once} from "node:events";
import {request} from "node:http";
import {server,ports,type Surface} from "../packages/foundation/src/server.ts";
for(const surface of Object.keys(ports) as Surface[]) test(surface,async()=>{
 const s=server(surface,0); s.listen(0,"127.0.0.1"); await once(s,"listening");
 try { const addr=s.address(); if(!addr || typeof addr==="string") throw Error("address");
 const base=`http://127.0.0.1:${addr.port}`;
 const ok=await fetch(base+(surface==="api"?"/health":"/")); assert.equal(ok.status,200); assert.equal(ok.headers.get("cache-control"),"no-store"); assert.ok(ok.headers.get("content-security-policy")); await ok.text();
 assert.equal((await fetch(base+"/v1/orders")).status,404);
 assert.equal((await fetch(base+"/",{method:"POST",body:"x"})).status,405);
 const bad=await new Promise<number>((resolve,reject)=>{const r=request(base,{headers:{Host:"evil.invalid"}},res=>{res.resume();resolve(res.statusCode??0)});r.on("error",reject);r.end()}); assert.equal(bad,403);
 } finally {s.closeAllConnections(); await new Promise<void>(resolve=>s.close(()=>resolve()));}
});
