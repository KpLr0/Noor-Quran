import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
const root=path.resolve("assets/audio"), editions=["ar.alafasy","ar.husary"], workers=4;let files=[];
for(const edition of editions){const dir=path.join(root,edition);for(const name of await fs.readdir(dir)){if(name.endsWith(".mp3")||name.endsWith(".m4a"))files.push(path.join(dir,name))}}
let cursor=0,failed=[];async function convert(input){const packed=input.endsWith(".m4a"),output=packed?input+".rewrite.m4a":input.slice(0,-4)+".m4a";await new Promise((resolve,reject)=>{const child=spawn("ffmpeg",["-nostdin","-hide_banner","-loglevel","error","-y","-i",input,"-vn","-c:a","aac","-profile:a","aac_low","-b:a","28k","-ac","1","-ar","24000",output]);let err="";child.stderr.on("data",d=>err+=d);child.on("error",reject);child.on("close",code=>code===0?resolve():reject(Error(err||"ffmpeg exit "+code))) });if(packed)await fs.rename(output,input);else await fs.unlink(input)}
async function worker(){while(true){const i=cursor++;if(i>=files.length)return;try{await convert(files[i])}catch(e){failed.push(files[i]);console.error("Audio compression failed",files[i],String(e))}if(i%500===0)console.log("Compressed",i,"/",files.length)}}
await Promise.all(Array.from({length:workers},worker));if(failed.length)throw Error(failed.length+" files could not be compressed");console.log("Compressed",files.length,"ayah recordings to 28 kbps AAC");
