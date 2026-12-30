window._buildFood=async(B,live)=>{
const T=async f=>{const r=await fetch(B+f);if(!r.ok)throw f;return (await r.text()).trim()};
let h=await fetch('https://dedikaria.com.br/reuniao/',{cache:'no-store'}).then(r=>r.text());
const rp=(a,b,n)=>{const c=typeof a==='string'?h.split(a).length-1:(h.match(new RegExp(a.source,'g'))||[]).length;if(c!==1)throw n+':'+c;h=h.replace(a,()=>b)};
const D='Pedidos no WhatsApp, salão, cozinha, caixa, estoque, contas e contador em um sistema só. Agende uma demonstração na sua loja ou online, sem obrigação.';
const px="<script>\n/* Pixel da Meta (Dedikar IA): só no endereço oficial, para a prévia não contar visita */\nif(/(^|\\.)dedikaria\\.(com\\.br|io)$/.test(location.hostname)){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','3314121025455192');fbq('track','PageView')}\n</"+"script>";
// remove o estilo e o script da página de reunião
const s0=h.indexOf('<style>'),s1=h.lastIndexOf('</style>')+8;h=h.slice(0,s0)+(await T('fd.css'))+'\n'+px+h.slice(s1);
const j0=h.lastIndexOf('<script>'),j1=h.indexOf('</script>',j0)+9;if(!/rq-form/.test(h.slice(j0,j1)))throw 'script';h=h.slice(0,j0)+(await T('fd.js'))+h.slice(j1);
const m0=h.indexOf('<main>'),m1=h.indexOf('</main>');h=h.slice(0,m0)+'<main>\n'+(await T('main.html'))+'\n'+h.slice(m1);
rp(/<title>[^<]*<\/title>/,'<title>Dedikar Food · Sua loja inteira. Um só lugar.</title>','title');
rp(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+D+'">','desc');
rp(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="Dedikar Food · Sua loja inteira. Um só lugar.">','ogt');
rp(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="'+D+'">','ogd');
rp('<link rel="canonical" href="https://dedikaria.com.br/reuniao/">','<link rel="canonical" href="https://dedikaria.com.br/food/">','can');
rp('<meta property="og:url" content="https://dedikaria.com.br/reuniao/">','<meta property="og:url" content="https://dedikaria.com.br/food/">','ogu');
// página de anúncio: topo só com a marca e o botão
rp(/<nav class="nav"[\s\S]*?<\/nav>/,'','nav');rp(/<nav class="solnav"[\s\S]*?<\/nav>/,'','solnav');
rp(' · Recife/PE · ',' · ','cidade');
rp(/(<a class="wa" href="https:\/\/wa\.me\/5581994398266\?text=)[^"]*/,'<a class="wa" href="https://wa.me/5581994398266?text=Quero%20conhecer%20o%20Dedikar%20Food','wa');
rp(/<div class="ov" id="dk-saiba"[\s\S]*?(?=<script)/,'','saiba');
const te=new TextEncoder(),out=[],enc=u=>{let x='';for(let n=0;n<u.length;n+=8192)x+=String.fromCharCode(...u.subarray(n,n+8192));return btoa(x)};
const add=async(p,u,ext,ct)=>{const v=enc(u),d=new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(v+ext)));out.push({path:p,key:[...d].map(z=>z.toString(16).padStart(2,'0')).join('').slice(0,32),value:v,ct})};
await add('/food/index.html',te.encode(h),'html','text/html');
for(const n of ['pedidos','pedidos-m']){const r=await fetch(B+n+'.webp');if(!r.ok)throw n;await add('/img/food/'+n+'.webp',new Uint8Array(await r.arrayBuffer()),'webp','image/webp')}

// demais páginas: Hub com o Food, rodapés e privacidade
const get=async p=>{const r=await fetch('https://dedikaria.com.br'+p,{cache:'no-store'});if(!r.ok)throw p;return r.text()};
let w='';const tr=(a,b2,n,q)=>{const c=typeof a==='string'?w.split(a).length-1:(w.match(new RegExp(a.source,'g'))||[]).length;if(c!==(q||1))throw n+':'+c;w=typeof a==='string'?w.split(a).join(b2):w.replace(new RegExp(a.source,'g'),b2)};
w=await get('/');
const F='#ff9d66',ang=k=>(-90+k*360/7)*Math.PI/180,px=(k,r)=>(50+r*Math.cos(ang(k))).toFixed(2),py=(k,r)=>(50+r*Math.sin(ang(k))).toFixed(2);
const IC='<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21c0-8 7.5-13 17-13s17 5 17 13zM8 34h32v1a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z"/><path stroke="currentColor" d="M6 27.5c3 0 3 2.5 6 2.5s3-2.5 6-2.5 3 2.5 6 2.5 3-2.5 6-2.5 3 2.5 6 2.5 3-2.5 6-2.5"/><path stroke="currentColor" d="M18 14.5h.1M25 13h.1M31 15.5h.1"/></g></svg>';
tr('Seis soluções, do comercial','Sete soluções, do comercial','h1');tr('<b>Seis soluções</b>','<b>Sete soluções</b>','h2');tr('Seis soluções. <span','Sete soluções. <span','h3');tr('Dedikar: seis soluções ligadas','Dedikar: sete soluções ligadas','h4');
let k=0;tr(/<line x1="50" y1="50" x2="[\d.]+" y2="[\d.]+" style="--c:(#[0-9a-f]+)"\/>/,(_,c)=>{const s='<line x1="50" y1="50" x2="'+px(k,38.5)+'" y2="'+py(k,38.5)+'" style="--c:'+c+'"/>';k++;return s+(k===6?'<line x1="50" y1="50" x2="'+px(6,38.5)+'" y2="'+py(6,38.5)+'" style="--c:'+F+'"/>':'')},'linhas',6);
k=0;tr(/style="left:[\d.]+%;top:[\d.]+%;--c:(#[0-9a-f]+)"/,(_,c)=>{const s='style="left:'+px(k,38.5)+'%;top:'+py(k,38.5)+'%;--c:'+c+'"';k++;return s},'nos',6);
k=0;tr(/<circle cx="[\d.]+" cy="[\d.]+" r="3\.6" fill="(#[0-9a-f]+)" style="[^"]*"\/>/,(_,c)=>{const f=(i,z)=>'<circle cx="'+px(i,42)+'" cy="'+py(i,42)+'" r="3.6" fill="'+z+'" style="filter:drop-shadow(0 0 2.5px '+z+')"/>';const s=f(k,c);k++;return s+(k===6?f(6,F):'')},'marca',6);
tr('</i>Educação</button>\n</div>','</i>Educação</button>\n<button type="button" class="hub-n" role="tab" id="hn-food" aria-controls="hp-food" aria-selected="false" data-p="food" style="left:'+px(6,38.5)+'%;top:'+py(6,38.5)+'%;--c:'+F+'"><i>'+IC+'</i>Food</button>\n</div>','botao');
const AR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
tr('</article>\n</div>\n<div class="hub-dots" aria-hidden="true">','</article>\n<article class="hp" id="hp-food" role="tabpanel" aria-labelledby="hn-food" style="--c:'+F+'">\n<div class="hp-top"><span class="hp-ic">'+IC+'</span><div><span class="hp-verb">07 · SERVIR</span><h3>Dedikar Food</h3></div></div>\n<span class="hp-tag">Demonstrações abertas</span>\n<p class="hp-h">Sua loja inteira. <em>Um só lugar.</em></p>\n<p class="hp-sub">Pedidos e gestão para hamburgueria, pizzaria e restaurante, com atendimento por IA no WhatsApp.</p>\n<p class="hp-pain"><b>Resolve:</b> pedido acumulado, estoque no caderno, contas na planilha.</p>\n<ul class="hp-chips"><li>Pedidos no WhatsApp</li><li>Salão e cozinha</li><li>Caixa e estoque</li><li>Contas e contador</li></ul>\n<div class="hp-links"><a class="hp-go" href="/food/">Conhecer o Dedikar Food '+AR+'</a></div>\n</article>\n</div>\n<div class="hub-dots" aria-hidden="true"><i></i>','painel');
tr('Math.min(5,Math.floor(p*6))','Math.min(6,Math.floor(p*7))','rolagem');tr('innerHeight*1.9','innerHeight*2.2','altura');
tr(/<span class="hp-tag">Em lançamento · 17\/12<\/span>\n/,'','tag');
tr(/(<a href=")\/educacao\/(" class="dk-mlink"[^>]*>)Dedikar Educação<\/a>/,(x,a,b2)=>x+'\n'+a+'/food/'+b2+'Dedikar Food</a>','menu');
tr(/<a href="\/educacao\/" style="color: #c9cad2">Educação<\/a>/,x=>x+'\n        <a href="/food/" style="color: #c9cad2">Food</a>','rodape');
await add('/index.html',te.encode(w),'html','text/html');
const log=[];for(const p of ['comercial','gestao','intelligence','governanca','reativa','reuniao']){w=await get('/'+p+'/');const n=w.split('seis soluções').length-1;w=w.split('seis soluções').join('sete soluções');const i=w.lastIndexOf('<footer');const ft=w.slice(i),m2=ft.match(/<a href="\/educacao\/"[^>]*>Educação<\/a>/g)||[];if(m2.length!==1)throw p+' rodape '+m2.length;w=w.slice(0,i)+ft.replace(m2[0],m2[0]+m2[0].replace('/educacao/','/food/').replace('Educação','Food'));log.push(p+' '+n);await add('/'+p+'/index.html',te.encode(w),'html','text/html')}
w=await get('/privacidade');
tr('Última atualização: 10 de outubro de 2026','Última atualização: 30 de dezembro de 2026','pdata');
tr('coletadas por nossos provedores de hospedagem para segurança e funcionamento do site.</li>','coletadas por nossos provedores de hospedagem para segurança e funcionamento do site.</li>\n    <li><strong>Dados de medição e publicidade:</strong> usamos cookies e ferramentas do Google (Analytics e Ads) e da Meta (Pixel) para saber quais páginas foram visitadas e quais formulários foram enviados, medir o resultado dos nossos anúncios e mostrar anúncios relacionados. Você pode bloquear ou apagar cookies nas configurações do seu navegador.</li>','pmed');
tr('usados para processar solicitações. Alguns','usados para processar solicitações, além de medição e publicidade (Google e Meta). Alguns','pcomp');
await add('/privacidade.html',te.encode(w),'html','text/html');
w=await get('/sitemap.xml');if(!/\/food\//.test(w)){tr('</urlset>','  <url><loc>https://dedikaria.com.br/food/</loc></url>\n</urlset>','mapa')}await add('/sitemap.xml',te.encode(w),'xml','application/xml');
window._FOOD=out;const txt=new DOMParser().parseFromString(h,'text/html');txt.querySelectorAll('script,style').forEach(e=>e.remove());
return {tam:h.length,log,proibidas:(txt.documentElement.outerHTML.match(/R\$|gr[áa]tis|gratuit|sem custo|carpina|recife|pernambuco|ifood|cupom|dogs|nfc/gi)||[]).join(',')}};
