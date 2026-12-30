import {writeFileSync} from 'fs';const id=process.argv[2];const {default:V}=await import(`./videos/${id}.js`);
writeFileSync(`videos/${id}.linhas.json`,JSON.stringify(V.linhas.map(l=>({id:l.id,cap:l.cap,say:l.say||l.cap.replace(/\*/g,''),pausa:l.pausa||0}))));
