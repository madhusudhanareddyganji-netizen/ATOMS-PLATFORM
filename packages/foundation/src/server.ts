import {databaseReady} from "./database-health.ts";
import {previewConfig} from "../../secure-config/src/index.ts";
import {page,asset,assets,revision} from "./preview.ts";
import {readFileSync} from "node:fs";
import { createServer } from "node:http";
export const ports = Object.freeze({api:4000,"super-admin":4001,"business-web":4002,"employee-web":4003,"public-web":4004,"pos-desktop":4005,studio:4006});
export type Surface = keyof typeof ports;
export function server(surface: Surface, port: number = ports[surface]) {
  if (!Object.hasOwn(ports,surface)) throw new Error("Unknown surface");
  const config=previewConfig(port);
  return createServer({maxHeaderSize:config.maxHeaderSize,requestTimeout:config.requestTimeout,headersTimeout:config.headersTimeout},async (req,res)=>{
    res.setHeader("Cache-Control","no-store");
    res.setHeader("X-Content-Type-Options","nosniff");
    res.setHeader("Content-Security-Policy","default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
    res.setHeader("Referrer-Policy","no-referrer");
    res.setHeader("Connection","close");
    const host = req.headers.host;
    const actual = (res.socket?.localPort ?? port);
    if (host !== `127.0.0.1:${actual}` && host !== `localhost:${actual}`) {res.writeHead(403).end();return;}
    if (req.method !== "GET" || req.headers["transfer-encoding"] || (req.headers["content-length"] && req.headers["content-length"] !== "0")) {res.writeHead(405).end();return;}
    const target=req.url ?? "";
    if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\")) {res.writeHead(400).end();return;}
    const pathname=target.split("?",1)[0];
    if (surface === "api" && (pathname === "/health" || pathname === "/v1/health")) {res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify({service:"atoms-api",stage:"foundation",businessOperations:false}));return;}
    if(surface==="api" && pathname==="/v1/readiness"){const ready=await databaseReady();res.writeHead(ready?200:503,{"Content-Type":"application/json"}).end(JSON.stringify({database:ready?"connected":"unavailable",businessOperations:false}));return;}
    if(surface!=="api"){
      try{
        if(pathname==="/"){const html=page(surface);res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}).end(html);return;}
        if(pathname && Object.hasOwn(assets,pathname)){const key=pathname as keyof typeof assets;const data=asset(key);res.writeHead(200,{"Content-Type":assets[key]}).end(data);return;}
        if(pathname==="/preview-status"){
          const services=await Promise.all(Object.entries(ports).filter(([k])=>k!=="studio").map(async ([k,p])=>{try{const r=await fetch(`http://127.0.0.1:${p}/preview-health`,{signal:AbortSignal.timeout(700),redirect:"error"});return r.ok && r.headers.get("x-atoms-preview")===k;}catch{return false;}}));
          const progress=JSON.parse(readFileSync(new URL("../../../documentation/development-status.json",import.meta.url),"utf8"));res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify({revision:revision(),progress,services,database:await databaseReady()?"Connected (restricted readiness)":"Unavailable / unverified"}));return;
        }
      }catch{res.writeHead(503).end();return;}
    }
    if(pathname==="/preview-health"){res.writeHead(200,{"X-ATOMS-Preview":surface}).end();return;}
    res.writeHead(404).end();
  });
}
export function start(surface: Surface) {
  const s=server(surface); s.on("error",(err: NodeJS.ErrnoException)=>{console.error("ATOMS preview unavailable:",err.code);process.exitCode=1;});
  s.listen(ports[surface],previewConfig(ports[surface]).host,()=>console.log(`ATOMS preview: http://127.0.0.1:${ports[surface]}`));
}
