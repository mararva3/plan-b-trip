// Optional dependency-free local server. Opening index.html also works.
import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.PORT||5510);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
    if(!file.startsWith(root+'/')){res.writeHead(403);return res.end('Forbidden');}
    const bytes=await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(bytes);
  } catch {
    res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});
    res.end('File not found');
  }
});
server.on('error',err=>{
  console.error(err.code==='EADDRINUSE'?`Port ${port} is already in use. Close the previous server with Ctrl+C, or set another PORT.`:err.message);
  process.exitCode=1;
});
server.listen(port,'127.0.0.1',()=>console.log(`PlanB Trip — complete app: http://localhost:${port}`));
