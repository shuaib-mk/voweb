import {S3Client,PutObjectCommand} from '@aws-sdk/client-s3';
import {readdir,readFile} from 'node:fs/promises';
import {join,relative,extname} from 'node:path';
const required=['B2_ENDPOINT','B2_REGION','B2_BUCKET','B2_KEY_ID','B2_APPLICATION_KEY'];
for(const k of required)if(!process.env[k])throw Error(`${k} is required`);
const client=new S3Client({endpoint:process.env.B2_ENDPOINT,region:process.env.B2_REGION,credentials:{accessKeyId:process.env.B2_KEY_ID,secretAccessKey:process.env.B2_APPLICATION_KEY},forcePathStyle:true});
const types={'.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.css':'text/css','.json':'application/json'};
async function* walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory())yield* walk(path);else yield path;}}
let count=0;for(const folder of ['artwork','photos','fonts'])for await(const file of walk(join('public',folder))){const key=relative('public',file).replaceAll('\\','/');const body=await readFile(file);await client.send(new PutObjectCommand({Bucket:process.env.B2_BUCKET,Key:key,Body:body,ContentType:types[extname(file)]||'application/octet-stream',CacheControl:'public, max-age=31536000, immutable'}));count++;if(count%100===0)console.log(`${count} assets uploaded`);}console.log(`Uploaded ${count} assets to ${process.env.B2_BUCKET}`);
