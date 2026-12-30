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
for(const n of ['pedidos','pedidos-m','whatsapp','cozinha','caixa','estoque','resultado','contador']){const r=await fetch(B+n+'.webp');if(!r.ok)throw n;await add('/img/food/'+n+'.webp',new Uint8Array(await r.arrayBuffer()),'webp','image/webp')}
window._FOOD=out;const txt=new DOMParser().parseFromString(h,'text/html');txt.querySelectorAll('script,style').forEach(e=>e.remove());
return {tam:h.length,proibidas:(txt.documentElement.outerHTML.match(/R\$|gr[áa]tis|gratuit|sem custo|carpina|recife|pernambuco|ifood|cupom|dogs|nfc/gi)||[]).join(',')}};
