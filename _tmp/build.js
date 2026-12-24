// Monta as páginas novas a partir do site no ar (24/12/2026). Retorna window._NF = {caminho: html}
window.__build = async function(S, R){
const g=u=>fetch(u,{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(u+' '+r.status);return r.text()});
const NF={}, LOG=[];
const cnt=(t,a)=>t.split(a).length-1;
const rp=(t,a,b,tag)=>{const n=cnt(t,a);LOG.push(tag+':'+n);return t.split(a).join(b)};
const T=(t)=>{
 t=t.split('<a href="/diagnostico/">Diagnóstico</a>').join('<a href="/reuniao/">Agende uma reunião</a>');
 t=t.split('href="/diagnostico/"').join('href="/reuniao/"');
 const ls=t.lastIndexOf('<section'); if(ls>0){const le=t.indexOf('</section>',ls)+10; if(/DIAGNÓSTICO TRANSFORMAÇÃO/.test(t.slice(ls,le))) t=t.slice(0,ls)+t.slice(le);}
 t=t.replace(/<button([^>]*?)class="([^"]*)"([^>]*?)data-saiba="([^"]*)"([^>]*)>([^<]*apresenta[^<]*)<\/button>/gi,(m,a,c)=>'<a class="'+c+'" href="/reuniao/">Agende uma reunião de 45 minutos</a>');
 t=t.replace(/<button([^>]*?)data-saiba="([^"]*)"([^>]*?)class="([^"]*)"([^>]*)>([^<]*apresenta[^<]*)<\/button>/gi,(m,a,s,b,c)=>'<a class="'+c+'" href="/reuniao/">Agende uma reunião de 45 minutos</a>');
 t=t.replace(/Agende uma apresentação de 15 minutos, online,/g,'Agende uma reunião de 45 minutos, online e sem custo,').replace(/apresentação de 15 minutos/g,'reunião de 45 minutos');
 t=t.replace(/ · diagnóstico"/g,'"');
 return t;};
const internas=['/comercial/index.html','/gestao/index.html','/intelligence/index.html','/educacao/index.html','/governanca/index.html','/reativa/index.html','/locadoras/index.html','/locadoras/calculadora/index.html','/orion/index.html','/crm/index.html','/projetos/index.html','/contratar/index.html'];
const SRC={};
for(const p of internas){SRC[p]=await g(S+p.replace('index.html',''));NF[p]=T(SRC[p]);}
let L=NF['/locadoras/index.html'];
L=rp(L,'com diagnóstico de quanto a locadora perde por mês','com o cálculo de quanto a locadora perde por mês','loc1');
L=rp(L,'Locadoras · diagnóstico de receita perdida','Locadoras · receita perdida','loc2');
L=rp(L,'Uma conversa online de 15 minutos','Uma reunião online de 45 minutos, sem custo,','loc3');
L=rp(L,'A conta detalhada e o plano de ação ficam no Diagnóstico Transformação Inteligente.','A conta detalhada e o plano de ação a gente monta com você na consultoria.','loc4');
L=rp(L,'Em 15 minutos nossa equipe apresenta','Em uma reunião de 45 minutos nossa equipe apresenta','loc5');
L=rp(L,'<a class="btn pri" href="https://materiais.dedikaria.com.br/?isca=diagnostico&amp;utm_source=site&amp;utm_medium=locadoras" target="_blank" rel="noopener">Escolher o dia do diagnóstico</a>','<a class="btn pri" href="/reuniao/?utm_source=site&amp;utm_medium=locadoras">Escolher o dia da reunião</a>','loc6');
NF['/locadoras/index.html']=L;
let C=NF['/locadoras/calculadora/index.html'];
C=rp(C,'a conta detalhada, com os seus dados reais, faz parte do Diagnóstico Transformação Inteligente.','a conta detalhada, com os seus dados reais, a gente faz com você na consultoria.','calc1');
C=rp(C,'<a class="btn pri" href="https://materiais.dedikaria.com.br/?isca=diagnostico&amp;utm_source=site&amp;utm_medium=calculadora" target="_blank" rel="noopener">Escolher o dia do diagnóstico</a>','<a class="btn pri" href="/reuniao/?utm_source=site&amp;utm_medium=calculadora">Escolher o dia da reunião</a>','calc2');
C=rp(C,'/* o formulário de diagnóstico já chega','/* o formulário já chega','calc3');
NF['/locadoras/calculadora/index.html']=C;
NF['/contratar/index.html']=rp(NF['/contratar/index.html'],'conversa de 15 minutos','reunião de 45 minutos, sem custo','contr');
// HOME
let t=await g(S+'/');
t=rp(t,'<a href="/diagnostico/">Diagnóstico</a>','<a href="/reuniao/">Agende uma reunião</a>','h-nav');
t=rp(t,'<a class="hp-go" href="/diagnostico/">Conhecer o diagnóstico','<a class="hp-go" href="/reuniao/">Agende uma reunião','h-hub');
t=rp(t,'Converse com a nossa equipe em 15 minutos.','Converse com a nossa equipe em uma reunião de 45 minutos, sem custo.','h-conv');
t=rp(t,'aria-label="Diagnóstico, sistema e resultado','aria-label="Análise, sistema e resultado','h-aria');
t=rp(t,'Do diagnóstico à implementação, ','Da primeira conversa à implementação, ','h-do');
t=rp(t,'<h3>Apresentação</h3><p>Apresentação de 15 minutos para entender a sua necessidade e mostrar as soluções.</p>','<h3>Reunião</h3><p>Reunião de 45 minutos, sem custo, para entender a sua necessidade e mostrar as soluções.</p>','h-st1');
t=rp(t,'Agende uma apresentação de 15 minutos ou peça uma demonstração','Agende uma reunião de 45 minutos ou peça uma demonstração','h-final');
t=rp(t,'<a class="btn pri" href="#contato">Agendar apresentação</a>','<a class="btn pri" href="#contato">Agende uma reunião</a>','h-btn');
{const a=t.indexOf('<!-- DIAGNÓSTICO TRANSFORMAÇÃO INTELIGENTE (bloco curto');const b=t.indexOf('</section>',t.indexOf('id="diagnostico-bloco"'))+10;LOG.push('h-bloco:'+(a>0&&b>a?1:0));if(a>0&&b>a)t=t.slice(0,a)+'<!-- 24/12: bloco do diagnóstico pago removido (sem preço no site) -->'+t.slice(b);}
t=rp(t,'href="/diagnostico/"','href="/reuniao/"','h-href');
t=rp(t,'>Agende uma apresentação</h2>','>Agende uma reunião de 45 minutos</h2>','h-tit');
t=rp(t,'Preencha seus dados e escolha o melhor dia e horário. A reunião entra direto na agenda e você recebe o convite com o link da videochamada no seu e-mail.','45 minutos para saber por onde começar 2027: você conta onde a empresa trava, a gente mostra sistemas reais rodando em empresas de Pernambuco e você sai com o primeiro passo. Sem custo e sem obrigação. Escolha o dia e o período; o convite com o link da videochamada chega no seu e-mail.','h-txt');
t=rp(t,'15 minutos, online','45 minutos, online','h-15a');
t=rp(t,'</svg>15 minutos</span>','</svg>45 minutos</span>','h-15b');
t=rp(t,'>Apresentação comercial</span>','>Reunião com a equipe</span>','h-modal');
t=t.replace(/(min-height: 52px">\s*)Agendar apresentação(\s*<svg)/,(m,a,b)=>{LOG.push('h-sub:1');return a+'Agendar reunião'+b});
t=rp(t,"var BOOKING_URL = 'https://calendar.app.google/zpmC2ZCGZb9KCbxb7';","var BOOKING_URL = '/reuniao/';",'h-burl');
t=t.replace(/<a href="https:\/\/calendar\.app\.google\/zpmC2ZCGZb9KCbxb7"([^>]*)>(\s*Escolher um horário\s*)<\/a>/,(m,a,b)=>{LOG.push('h-cal:1');return '<a href="/reuniao/?utm_source=site&amp;utm_medium=demonstracao"'+a.replace(/\s*target="_blank"/,'').replace(/\s*rel="noopener"/,'')+'>'+b+'</a>'});
t=t.replace(/a\.href\s*=\s*'[^']*isca=diagnostico[^']*';\s*a\.textContent\s*=\s*'[^']*';/,()=>{LOG.push('h-js:1');return "a.href = '/reuniao/?utm_source=site&utm_medium=demonstracao'; a.textContent = 'Escolher o dia da reunião';"});
t=rp(t,'<a id="dk-book-btn" href="#" target="_blank" rel="noopener"','<a id="dk-book-btn" href="/reuniao/"','h-book');
t=rp(t,'para combinar o melhor dia e horário da apresentação.','para combinar o melhor dia e horário da reunião.','h-fb');
t=rp(t,"'Pronto! Sua apresentação está pedida ✅'","'Pronto! Sua reunião está pedida ✅'",'h-pronto');
t=rp(t,'A Dedikar IA cuida do diagnóstico, do desenvolvimento,','A Dedikar IA cuida do levantamento, do desenvolvimento,','h-faq');
t=rp(t,"'<b>Pré-diagnóstico</b> automático por e-mail'","'<b>Questionário prévio</b> automático por e-mail'",'h-marq');
t=rp(t,'junto com o formulário de diagnóstico','junto com o formulário','h-com');
NF['/index.html']=t;
// /reuniao a partir do modelo de página interna
const MAIN=await g(R+'main.html'), CSS=await g(R+'rq.css'), JS=await g(R+'rq.js');
let r=NF['/comercial/index.html'];
const m0=r.indexOf('<main>'), m1=r.indexOf('</main>');
r=r.slice(0,m0)+'<main>\n'+MAIN+'\n'+r.slice(m1);
r=r.replace(/<title>[^<]*<\/title>/,'<title>Agende uma reunião de 45 minutos · Dedikar IA</title>')
 .replace(/(<meta name="description" content=")[^"]*/,'$145 minutos, online e sem custo, para saber por onde começar 2027: você conta onde a empresa trava, a Dedikar IA mostra sistemas reais rodando em empresas de Pernambuco e você sai com o primeiro passo.')
 .replace(/(<meta property="og:title" content=")[^"]*/,'$145 minutos para saber por onde começar 2027 · Dedikar IA')
 .replace(/(<meta property="og:description" content=")[^"]*/,'Reunião online, sem custo e sem obrigação. Escolha o dia e receba o convite com o link do Google Meet.'.replace(/^/,'$1'))
 .replace(/(<link rel="canonical" href=")[^"]*/,'$1https://dedikaria.com.br/reuniao/')
 .replace(/(<meta property="og:url" content=")[^"]*/,'$1https://dedikaria.com.br/reuniao/');
r=r.replace('href="/comercial/" style="--sc:#38d9ec" aria-current="page"','href="/comercial/" style="--sc:#38d9ec"');
r=r.replace('<a href="/reuniao/">Agende uma reunião</a>','<a href="/reuniao/" aria-current="page">Agende uma reunião</a>');
r=r.replace(/<a class="btn pri" href="\/#contato">Fale com a equipe<\/a>/,'<a class="btn pri" href="#agendar">Agendar</a>');
r=r.replace(/<script[^>]*dk-reativa-flutuante[^>]*><\/script>\s*/,'');
r=r.replace('</head>',CSS+'\n</head>').replace(/<\/body>(?![\s\S]*<\/body>)/,JS+'\n</body>');
NF['/reuniao/index.html']=r;
// /diagnostico vira redirecionamento
NF['/diagnostico/index.html']='<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><title>Agende uma reunião · Dedikar IA</title><meta name="robots" content="noindex"><link rel="canonical" href="https://dedikaria.com.br/reuniao/"><meta http-equiv="refresh" content="0; url=/reuniao/"><script>location.replace("/reuniao/"+location.search)</script></head><body style="background:#07080d;color:#f3f5fa;font:16px system-ui;padding:40px;text-align:center"><a style="color:#38d9ec" href="/reuniao/">Agende uma reunião com a Dedikar IA</a></body></html>\n';
window._NF=NF; window._SRC=SRC;
return LOG.join(' ');
};
