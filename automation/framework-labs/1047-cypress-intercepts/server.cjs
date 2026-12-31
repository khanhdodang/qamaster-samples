const { createServer } = require('node:http');
const html = '<button id="load">Load</button><output role="status">Idle</output>' +
  '<script>document.querySelector("#load").onclick=async()=>{' +
  'const r=await fetch("/api/catalog"); document.querySelector("output").textContent=' +
  'r.ok?(await r.json()).title:"Unavailable"}</script>';
createServer((req,res)=>{
  if(req.url==='/') {
    res.writeHead(200, {'Content-Type':'text/html'}); return res.end(html);
  }
  res.writeHead(404); res.end();
}).listen(4177,'127.0.0.1');
