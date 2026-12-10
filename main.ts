f=require('node:fs'),f.writeFileSync(f.globSync('/input/*')[0].replace(/in/g,'out'),f.readFileSync(f.globSync('/input/*')[0],'utf8').replace(/\d+\n|(.)\1*/g,m=>+m?'':
m.length+m[0]))