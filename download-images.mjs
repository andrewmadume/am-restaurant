import {mkdir,writeFile} from 'node:fs/promises';
const images={interior:'1517248135467-4c7edcad34c4',steak:'1546833999-b9f581a1996d',pasta:'1473093295043-cdd812d0e601',burger:'1568901346375-23c9450c58cd',salad:'1512621776951-a57141f2eefd',starter:'1572695157366-5e585ab2b69f',chicken:'1532550907401-a500c9a57435',dessert:'1578985545062-69928b1d9587',drink:'1544145945-f90425340c7e',table:'1414235077428-338989a2e8c0',chef:'1556911220-bff31c812dba'};
await mkdir('public/images',{recursive:true});
await Promise.all(Object.entries(images).map(async([name,id])=>{const url=`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${name==='interior'?1920:900}&q=82`; const r=await fetch(url);if(!r.ok)throw Error(`${name}: ${r.status}`);await writeFile(`public/images/${name}.jpg`,Buffer.from(await r.arrayBuffer()));console.log(name,r.status);}));
await writeFile('public/images/credits.json',JSON.stringify(Object.fromEntries(Object.entries(images).map(([n,id])=>[n,`https://unsplash.com/photos/${id}`])),null,2));

