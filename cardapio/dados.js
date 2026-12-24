// Pedidos do painel. HOJE: modo demonstração, tudo fica só neste navegador (localStorage).
// Para valer entre celulares, estas mesmas funções passam a chamar um servidor.
// Etapas: 0 na fila, 1 preparando, 2 pronto, 3 a caminho (só entrega), 4 finalizado, 9 cancelado
const Dados=(()=>{
const K="cardapio-demo-pedidos", hoje=()=>new Date().toLocaleDateString("sv");
let mem=[];
const le=()=>{try{mem=JSON.parse(localStorage.getItem(K))||[]}catch(e){}return mem=mem.filter(p=>p.dia===hoje())};
const grava=l=>{mem=l;try{localStorage.setItem(K,JSON.stringify(l))}catch(e){}ouvintes.forEach(f=>f())};
const ouvintes=[];addEventListener("storage",e=>e.key===K&&ouvintes.forEach(f=>f()));
const cria=async p=>{const l=le(),ja=l.find(x=>x.id===p.id);if(ja)return ja; // reenvio não duplica
  const n=l.reduce((m,x)=>Math.max(m,x.n),0)+1,novo={...p,n,dia:hoje(),criado:p.criado||Date.now(),mudou:Date.now(),etapa:p.etapa||0};grava([...l,novo]);return novo};
return{cria,lista:async()=>le(),
  muda:async(id,etapa)=>grava(le().map(p=>p.id===id?{...p,etapa,mudou:Date.now()}:p)),
  um:async id=>{const l=le(),p=l.find(x=>x.id===id);return p?{loja:p.loja,n:p.n,modo:p.modo,etapa:p.etapa,frente:l.filter(x=>x.etapa<2&&x.criado<p.criado).length}:null},
  limpa:async()=>grava([]),ouvir:f=>ouvintes.push(f)}
})();
