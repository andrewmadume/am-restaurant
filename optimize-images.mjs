import sharp from 'sharp';
import {readdir,readFile,writeFile} from 'node:fs/promises';
for(const f of await readdir('public/images'))if(f.endsWith('.jpg')){const p=`public/images/${f}`;const b=await readFile(p);await writeFile(p,await sharp(b).jpeg({quality:78,mozjpeg:true}).toBuffer());}
await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" rx="32" fill="#171717"/><circle cx="90" cy="90" r="75" fill="none" stroke="#d4a84f" stroke-width="2"/><text x="90" y="107" text-anchor="middle" font-family="Georgia" font-size="55" fill="#d4a84f">AM</text></svg>')).png().toFile('public/icon.png');
