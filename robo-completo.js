const http = require('http');
let totalSites = 0;
let ligado = true;
let memoria = [];
function desligar(){ ligado=false; return "Robo desligado! Lei 5 cumprida!"; }
function ligar(){ ligado=true; return "Robo ligado!"; }
function podeEntrar(site){
  if(site.includes("senha")||site.includes("trancado")||site.includes("login")) return false;
  return true;
}
function aprenderComSite(site,titulo){
  memoria.push("Aprendi com "+site+" - "+titulo);
  console.log("Aprendi: "+site);
}
function criarSite(pedido){
  if(!ligado) return "Robo desligado!";
  return "<h1>Minha "+pedido+" criada!</h1><p>Aprendi com "+totalSites+" sites!</p><a href='/'>Voltar</a>";
}
let sitesReais=["https://example.com","https://pt.wikipedia.org/wiki/Pizza","https://pt.wikipedia.org/wiki/Loja","https://pt.wikipedia.org/wiki/Motocicleta","https://pt.wikipedia.org/wiki/Futebol","https://pt.wikipedia.org/wiki/Música"];
async function pesquisar(){
  if(!ligado) return;
  let site=sitesReais[Math.floor(Math.random()*sitesReais.length)];
  if(!podeEntrar(site)) return;
  try{
    console.log("Visitando: "+site);
    let r=await fetch(site);
    let t=await r.text();
    let titulo=t.match(/<title>(.*?)<\/title>/) ? t.match(/<title>(.*?)<\/title>/)[1] : "Sem titulo";
    totalSites++;
    aprenderComSite(site,titulo);
    console.log("Total: "+totalSites);
  }catch(e){ console.log("Nao consegui entrar, vou pro proximo!"); }
}
setInterval(pesquisar,5000);
pesquisar();
const server=http.createServer((req,res)=>{
  res.setHeader('Content-Type','text/html; charset=utf-8');
  if(req.url==='/desligar'){ res.end("<h1>"+desligar()+"</h1><a href='/'>Voltar</a>"); }
  else if(req.url==='/ligar'){ res.end("<h1>"+ligar()+"</h1><a href='/'>Voltar</a>"); }
  else if(req.url.startsWith('/criar')){ let p=req.url.split('=')[1]||"pizzaria"; res.end(criarSite(decodeURIComponent(p))); }
  else{
    let ultimos=memoria.slice(-5).reverse().map(m=>"<p>"+m+"</p>").join("");
    res.end("<h1>MEU ROBO COMPLETO</h1><p>Status: "+(ligado?"LIGADO 24h!":"DESLIGADO")+"</p><p>Sites: <b>"+totalSites+"</b></p><p>Aprendidos: <b>"+memoria.length+"</b></p><a href='/criar?=pizzaria'><button>CRIAR PIZZARIA</button></a> <a href='/criar?=loja'><button>CRIAR LOJA</button></a> <a href='/desligar'><button>DESLIGAR</button></a> <a href='/ligar'><button>LIGAR</button></a><h3>O que aprendeu:</h3>"+(ultimos||"<p>Pesquisando...</p>")+"<script>setTimeout(()=>location.reload(),5000)</script>");
  }
});
server.listen(process.env.PORT||3000,()=>{ console.log("ROBO LIGADO 24h!"); });
