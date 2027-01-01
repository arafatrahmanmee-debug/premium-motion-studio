#!/usr/bin/env node
// Minimal HTML frame renderer used only until the full Animation Skill Pack is present.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { resolve, dirname, extname, join, basename, sep } from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { chromium } from "playwright";

const args=process.argv.slice(2);
const valued=["voice","sfx"];
const pos=args.filter((a,i)=>!a.startsWith("--")&&!(i>0&&valued.includes(args[i-1].replace(/^--/,""))));
const opt=k=>{const i=args.indexOf("--"+k);return i<0?null:args[i+1]};
const flag=k=>args.includes("--"+k);
if(!pos[0])throw new Error("Usage: node scripts/render-html.mjs project.html [output.mp4]");
const html=resolve(pos[0]),out=resolve(pos[1]||"dist/render.mp4");
if(!existsSync(html))throw new Error("HTML project not found: "+html);
if(opt("voice")||opt("sfx"))throw new Error("Audio mixing requires the full Animation Skill Pack renderer. Add skill/animation-styles.zip and retry.");
if(spawnSync("ffmpeg",["-version"],{stdio:"ignore"}).status!==0)throw new Error("FFmpeg is not installed.");
const root=dirname(html),mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".ttf":"font/ttf"};
const server=createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\/+ /,"");
  const target=resolve(root,pathname||basename(html));
  if(target!==root&&!target.startsWith(root+sep)){res.writeHead(403);res.end();return}
  const body=await readFile(target);res.writeHead(200,{"content-type":mime[extname(target).toLowerCase()]||"application/octet-stream"});res.end(body);
 }catch{res.writeHead(404);res.end("Not found")}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
let browser;
try{
 const url="http://127.0.0.1:"+server.address().port+"/"+encodeURIComponent(basename(html))+"?render=1";
 browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage","--use-angle=swiftshader"]});
 const page=await browser.newPage();
 const errors=[];page.on("pageerror",e=>errors.push(String(e)));
 await page.goto(url,{waitUntil:"load",timeout:60000});
 await page.waitForFunction("window.ready===true",{timeout:120000});
 const C=await page.evaluate("window.CONFIG");
 if(!C||!Number.isFinite(C.width)||!Number.isFinite(C.height)||!Number.isFinite(C.duration))throw new Error("window.CONFIG must define width, height, and duration.");
 const fps=C.fps||30,total=Math.round(C.duration*fps);
 if(total<1||total>18000)throw new Error("Invalid frame count: "+total);
 await page.setViewportSize({width:C.width,height:C.height});
 mkdirSync(dirname(out),{recursive:true});
 const ff=["-y","-loglevel","error","-f","image2pipe","-framerate",String(fps),"-c:v","png","-i","-","-an","-c:v","libx264","-profile:v","high","-preset",flag("fast")?"ultrafast":"fast","-crf","19","-pix_fmt","yuv420p","-r",String(fps),"-movflags","+faststart",out];
 const enc=spawn("ffmpeg",ff,{stdio:["pipe","inherit","inherit"]});
 const ended=new Promise((ok,no)=>enc.on("close",c=>c===0?ok():no(new Error("FFmpeg exited with code "+c))));
 for(let frame=0;frame<total;frame++){
  await page.evaluate(f=>window.renderFrame(f),frame);
  if(errors.length)throw new Error(errors[0]);
  const png=await page.screenshot({type:"png"});
  if(!enc.stdin.write(png))await new Promise(r=>enc.stdin.once("drain",r));
  if(frame%Math.max(1,Math.floor(fps*5))===0)console.log("Rendered "+frame+"/"+total+" frames");
 }
 enc.stdin.end();await ended;
 if(!existsSync(out)||statSync(out).size<4096)throw new Error("Output MP4 verification failed.");
 console.log("Saved "+out+" ("+(total/fps).toFixed(2)+"s, "+(statSync(out).size/1048576).toFixed(1)+" MB)");
}finally{if(browser)await browser.close();server.close();}
