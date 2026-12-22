const http=require('node:http'), fs=require('node:fs');
const types={html:'text/html; charset=utf-8',js:'text/javascript',webmanifest:'application/manifest+json',png:'image/png'};
http.createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html';
 if(!/^(index\.html|SquirrelRush\.html|sw\.js|manifest\.webmanifest|icon-(180|192|512)\.png)$/.test(file)){
 res.writeHead(404).end();return;
 }
 res.setHeader('Content-Type',types[file.split('.').pop()]);
 res.setHeader('Cache-Control','no-store');
 res.end(fs.readFileSync(require('node:path').join(__dirname,file)));
}).listen(8173,'127.0.0.1',()=>console.log('http://127.0.0.1:8173/'));
