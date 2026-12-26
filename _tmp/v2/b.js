window._build=async(B)=>{
const T=async f=>{const r=await fetch(B+f);if(!r.ok)throw f;return r.text()};
const L=async p=>fetch('https://dedikaria.com.br'+p,{cache:'no-store'}).then(r=>r.text());
const log=[];const rp=(t,a,b,n,q)=>{const c=t.split(a).length-1;log.push(n+':'+c);if(c!==(q||1))throw n+' '+c;return t.split(a).join(b)};
// Educação
let h=await L('/educacao/');
if(h.includes('id="rq-form"'))throw 'ja tem form';
const i=h.indexOf('PRÓXIMO PASSO'),s=h.lastIndexOf('<section',i),e=h.indexOf('</section>',i)+10;if(i<0||s<0)throw 'secao';
h=h.slice(0,s)+(await T('sec.html')).trim()+h.slice(e);
h=rp(h,'<button type="button" class="btn pri" data-saiba="Dedikar Educação · reunião de 45 minutos">Agendar reunião de 45 minutos</button>','<a class="btn pri" href="#agendar">Agendar reunião de 45 minutos</a>','btn');
const css=(await T('rq.css')).trim(),js=(await T('rq.js')).trim();
let k=h.indexOf('</head>');h=h.slice(0,k)+css+'\n'+h.slice(k);k=h.lastIndexOf('</body>');h=h.slice(0,k)+js+'\n'+h.slice(k);
// Governança
let g=await L('/governanca/');
g=rp(g,'.gv-mat.in .gv-fill{width:calc((2.7 - 1) / 4 * 100%)}','.gv-mat.in .gv-fill{width:calc((3.1 - 1) / 4 * 100%)}','fill');
g=rp(g,'style="left:calc((2.7 - 1) / 4 * 100%);--c:#38d9ec"><b>2,7</b><span>Hoje</span>','style="left:calc((3.1 - 1) / 4 * 100%);--c:#38d9ec"><b>3,1</b><span>Hoje<br>25/12</span>','ponto');
g=rp(g,'com a nota medida e as metas registradas na Central.','com a nota medida e as metas registradas na Central. Em 18 dias, saímos de 2,3 para 3,1.','lead');
g=rp(g,'<p class="note">Escala de 1 a 5. A meta','<p class="note">Autoavaliação de 1 a 5, pela régua escrita do método. A meta','nota');
const a=g.indexOf('uma verificação independente.</p>'),c=g.indexOf('</div>',a)+6;if(a<0)throw 'fim';
g=g.slice(0,c)+'\n'+(await T('casa.html')).trim()+g.slice(c);
const enc=u=>{let x='';for(let n=0;n<u.length;n+=8192)x+=String.fromCharCode(...u.subarray(n,n+8192));return btoa(x)};
const te=new TextEncoder(),out=[];
const add=async(p,u,ext,ct)=>{const v=enc(u);const d=new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(v+ext)));out.push({path:p,key:[...d].map(z=>z.toString(16).padStart(2,'0')).join('').slice(0,32),value:v,ct})};
await add('/educacao/index.html',te.encode(h),'html','text/html');await add('/governanca/index.html',te.encode(g),'html','text/html');
for(const n of ['visao','metodo','plano']){const r=await fetch(B+n+'2.webp');if(!r.ok)throw n;await add('/img/governanca/'+n+'.webp',new Uint8Array(await r.arrayBuffer()),'webp','image/webp')}
window._OUT=out;return log.join(',')};
