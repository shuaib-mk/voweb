import {S3Client,PutObjectCommand} from '@aws-sdk/client-s3';
import {readdir,readFile} from 'node:fs/promises';
import {join,relative,extname} from 'node:path';
import commons from '../src/commons-art.json' with {type:'json'};
const required=['B2_ENDPOINT','B2_REGION','B2_BUCKET','B2_KEY_ID','B2_APPLICATION_KEY'];
for(const k of required)if(!process.env[k])throw Error(`${k} is required`);
const client=new S3Client({endpoint:process.env.B2_ENDPOINT,region:process.env.B2_REGION,credentials:{accessKeyId:process.env.B2_KEY_ID,secretAccessKey:process.env.B2_APPLICATION_KEY},forcePathStyle:true});
const types={'.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.css':'text/css','.json':'application/json'};
async function* walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory())yield* walk(path);else yield path;}}
const jobs=[];
for(const folder of ['artwork','photos','fonts'])for await(const file of walk(join('public',folder))){if(file.includes('/commons-'))continue;jobs.push({key:relative('public',file).replaceAll('\\','/'),file});}
for(const entry of commons)jobs.push({key:entry.url.replace(/^\//,''),file:'public'+entry.url,remote:entry.thumbnailUrl});
let count=0,failed=0,next=0;
async function worker(){while(next<jobs.length){const job=jobs[next++];try{let body;if(job.remote){try{body=await readFile(job.file);}catch{for(let attempt=0;attempt<3;attempt++){try{const response=await fetch(job.remote,{headers:{'User-Agent':'VowebAssetCurator/1.0 (https://github.com/shuaib-mk/voweb)'}});if(!response.ok)throw Error(`Source ${response.status}`);body=Buffer.from(await response.arrayBuffer());break;}catch(error){if(attempt===2)throw error;}}}}else body=await readFile(job.file);await client.send(new PutObjectCommand({Bucket:process.env.B2_BUCKET,Key:job.key,Body:body,ContentType:types[extname(job.key)]||'application/octet-stream',CacheControl:'public, max-age=31536000, immutable'}));count++;if(count%100===0)console.log(`${count}/${jobs.length} assets uploaded`);}catch(error){failed++;console.error(`Failed ${job.key}: ${error.message}`);}}}
await Promise.all(Array.from({length:8},worker));
console.log(`Uploaded ${count} assets to ${process.env.B2_BUCKET}; ${failed} failed.`);
if(failed)process.exitCode=1;
