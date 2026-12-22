const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const types={'.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.html':'text/html','.wasm':'application/wasm','.woff2':'font/woff2','.svg':'image/svg+xml','.task':'application/octet-stream','.ino':'text/plain'};
const server=http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html';
 const file=path.join(__dirname,name);
 if(!/^(vendor\/|BinLabServo\/)?[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(name)||!types[path.extname(name)]||!fs.existsSync(file)){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':types[path.extname(name)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
 fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
});
const port=8732,url='http://127.0.0.1:'+port+'/';
function show(){
 console.log('BinLab  '+url+'   |   Ctrl+C to stop');
 if(process.argv.includes('--open'))require('child_process').execFile('rundll32.exe',['url.dll,FileProtocolHandler',url]);
}
server.on('error',async e=>{
 if(e.code==='EADDRINUSE'){
  try{
   const reply=await fetch(url,{signal:AbortSignal.timeout(1800),redirect:'error'});
   if((await reply.text()).includes('<title>BinLab ·')){show();return}
  }catch{}
 }
 console.error(e.message);process.exitCode=1;
});
server.listen(port,'127.0.0.1',show);
