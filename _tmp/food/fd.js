<script>
(function(){
var API='https://otgdltjieatubbkuhpoj.supabase.co/rest/v1/rpc/',H={'Content-Type':'application/json','apikey':'sb_publishable_R9fbFwG2aZi0oSBZyJHImQ_H1B5595g'};
var PREVIA=/\.pages\.dev$|^localhost$|^$/.test(location.hostname);
var $=function(i){return document.getElementById(i)},all=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var SEM=['dom','seg','ter','qua','qui','sex','sáb'],SEMX=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
var dia='',per='Manhã',quer='visita';
function iso(d){return d.toISOString().slice(0,10)}
function wd(v){return new Date(v+'T12:00:00Z').getUTCDay()}
function dm(v){return v.slice(8,10)+'/'+v.slice(5,7)}
function minDia(){var d=new Date(Date.now()-108e5);d.setUTCHours(12,0,0,0);for(var u=0;u<2;){d=new Date(+d+864e5);if(d.getUTCDay()%6)u++}return d}
function marca(l,b){l.forEach(function(x){var y=x===b;x.classList.toggle('on',y);x.setAttribute('aria-pressed',y)})}
function chips(l){var c=$('fd-dias');c.innerHTML='';l.slice(0,10).forEach(function(v){var b=document.createElement('button');b.type='button';b.innerHTML='<small>'+SEM[wd(v)]+'</small>'+dm(v);b.setAttribute('aria-label',SEMX[wd(v)]+', '+dm(v));b.onclick=function(){marca(all('#fd-dias button'),b);dia=v};c.appendChild(b)});var i=l.indexOf(dia);c.children[i<0||i>9?0:i].click()}
var base=[],d0=minDia(),min=iso(d0);while(base.length<10){if(d0.getUTCDay()%6&&iso(d0).slice(5)!=='01-01')base.push(iso(d0));d0=new Date(+d0+864e5)}chips(base);
fetch(API+'agenda_dias_livres_publico',{method:'POST',headers:H,body:'{}'}).then(function(r){return r.ok?r.json():null}).then(function(j){var l=(j&&j.dias||[]).filter(function(v){return /^\d{4}-\d\d-\d\d$/.test(v)&&v>=min});if(l.length>2)chips(l)}).catch(function(){});
all('[data-p]').forEach(function(b){b.onclick=function(){marca(all('[data-p]'),b);per=b.getAttribute('data-p')}});
all('[data-q]').forEach(function(b){b.onclick=function(){marca(all('[data-q]'),b);quer=b.getAttribute('data-q');var o=quer==='online';$('fd-mail').required=o;$('fd-ml').textContent=o?'(o convite chega nele)':'(opcional)';$('fd-go').textContent=o?'Agendar demonstração online':'Pedir visita na loja';$('fd-exp').textContent=o?'O convite com o link do Google Meet chega no seu e-mail.':'A visita só fica confirmada depois do retorno da nossa equipe pelo WhatsApp.'}});
var tel=$('fd-tel');tel.addEventListener('input',function(){var d=tel.value.replace(/\D/g,'').slice(0,13);if(d.indexOf('55')===0&&d.length>11)d=d.slice(2);d=d.slice(0,11);tel.value=d.length<3?d:'('+d.slice(0,2)+') '+(d.length<7?d.slice(2):d.length<11?d.slice(2,6)+'-'+d.slice(6):d.slice(2,7)+'-'+d.slice(7))});
var vd=$('fd-video'),src=vd.getAttribute('data-video');if(src){var pic=vd.querySelector('picture'),bt=document.createElement('button');bt.type='button';bt.className='fd-vb';bt.setAttribute('aria-label','Ver o vídeo de 1 minuto do Dedikar Food');pic.parentNode.replaceChild(bt,pic);bt.appendChild(pic);bt.onclick=function(){var v=document.createElement('video');v.src=src;v.controls=true;v.playsInline=true;bt.parentNode.replaceChild(v,bt);v.play()}}
var q=new URLSearchParams(location.search);
$('fd-f').addEventListener('submit',function(ev){ev.preventDefault();var err=$('fd-err'),go=$('fd-go');err.textContent='';
var v={nome:$('fd-nome').value.trim(),tel:tel.value.replace(/\D/g,''),loja:$('fd-loja').value.trim(),cid:$('fd-cid').value.trim(),mail:$('fd-mail').value.trim().toLowerCase()},on=quer==='online';
function falta(i,m){$(i).classList.add('err');$(i).setAttribute('aria-invalid','true');$(i).focus();err.textContent=m}
all('#fd-f input').forEach(function(i){i.classList.remove('err');i.removeAttribute('aria-invalid')});
if(v.nome.length<2)return falta('fd-nome','Escreva o seu nome.');
if(v.tel.length<10)return falta('fd-tel','Coloque o WhatsApp com DDD.');
if(v.loja.length<2)return falta('fd-loja','Escreva o nome da loja.');
if(v.cid.length<2)return falta('fd-cid','Escreva a cidade da loja.');
if((on||v.mail)&&!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.mail))return falta('fd-mail',on?'Para a demonstração online, precisamos do e-mail: o convite chega nele.':'Confira o e-mail ou deixe em branco.');
var x={};['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'].forEach(function(k){var y=q.get(k);if(y)x[k]=y.slice(0,120)});if(!x.utm_source&&(x.fbclid||/instagram/i.test(document.referrer)))x.utm_source='instagram';
var r0=go.textContent;go.disabled=true;go.textContent='Enviando...';
var envio=PREVIA?Promise.resolve({ok:true}):fetch(API+'food_registrar_lead',{method:'POST',headers:H,body:JSON.stringify({p_nome:v.nome,p_telefone:v.tel,p_loja:v.loja,p_cidade:v.cid,p_data:dia,p_periodo:per,p_formato:quer,p_email:v.mail||null,p_extra:x})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.message||'');return j})});
envio.then(function(j){
if(!PREVIA)try{fbq('track','Lead',{content_name:'Dedikar Food',content_category:quer});gtag('event','generate_lead',{send_to:'G-2QG5477V5S',form_name:'food_'+quer,value:1.0,currency:'BRL'});gtag('event','conversion',{send_to:'AW-18493063051/FgWvCJrn-48dEIv_lvJE',value:1.0,currency:'BRL'})}catch(e){}
$('fd-nm').textContent=v.nome.split(/\s+/)[0]+'.';$('fd-quando').textContent=(on?'Online':'Visita na loja')+' · '+SEMX[wd(dia)]+', '+dm(dia)+', '+(per==='Tarde'?'à tarde':'de manhã');
$('fd-msg').textContent=j&&j.ja_agendado?'Já existe uma demonstração marcada com este contato. Nossa equipe vai falar com você pelo WhatsApp para acertar a mudança.':on?'Em alguns minutos chega no seu e-mail o convite com o horário e o link do Google Meet. É só clicar em "Sim" para confirmar.':'Este é um pedido, ainda não é a confirmação. Nossa equipe chama você no WhatsApp para confirmar o horário e o endereço.';
$('fd-f').hidden=true;$('fd-ok').hidden=false;$('fd-ok').focus({preventScroll:true});$('agendar').scrollIntoView({behavior:'smooth'})})
.catch(function(e){var s=e.message||'';err.textContent=/telefone/.test(s)?'Confira o WhatsApp com DDD.':/email/.test(s)?'Confira o e-mail.':/data/.test(s)?'Esse dia não está mais disponível. Escolha outro.':/limite/.test(s)?'Recebemos muitos pedidos agora. Tente em alguns minutos ou chame no WhatsApp.':'Não consegui enviar agora. Tente de novo ou chame no WhatsApp.';go.disabled=false;go.textContent=r0})});
})();

/* movimento: números que contam ao entrar na tela e a noite que anda com a rolagem */
(function(){
var R=document.documentElement;R.classList.add('fdj');
var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
function f(v,t){if(t==='brl')return 'R$ '+Math.round(v).toLocaleString('pt-BR');if(t==='brl2')return 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});if(t==='d1')return v.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});return Math.round(v).toLocaleString('pt-BR')}
function conta(e){var n=+e.getAttribute('data-n'),t=e.getAttribute('data-f'),w=+(e.getAttribute('data-w')||200),id=(e._id||0)+1,t0=null;e._id=id;if(calmo)return;e.textContent=f(0,t);
requestAnimationFrame(function p(a){if(e._id!==id)return;if(t0===null)t0=a;var k=Math.min(1,Math.max(0,(a-t0-w)/1500));e.textContent=f(n*(1-Math.pow(1-k,3)),t);if(k<1)requestAnimationFrame(p)})}
var vs=[].slice.call(document.querySelectorAll('.vis'));
if(!('IntersectionObserver' in window)){R.classList.remove('fdj')}else{
var io=new IntersectionObserver(function(l){l.forEach(function(x){var c=x.target;if(x.intersectionRatio>=.3&&!c.classList.contains('vi')){c.classList.add('vi');[].forEach.call(c.querySelectorAll('[data-n]'),conta)}else if(!x.isIntersecting)c.classList.remove('vi')})},{threshold:[0,.3]});vs.forEach(function(v){io.observe(v)})}
vs.forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')})});
var tm=[].slice.call(document.querySelectorAll('.s-coz div:not(.pr) time'));setInterval(function(){tm.forEach(function(t){if(!t.closest('.vi'))return;var s=+t.getAttribute('data-t')+1;t.setAttribute('data-t',s);t.textContent=('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)})},1000);
var N=document.getElementById('noite'),g=function(i){return document.getElementById(i)},bs=g('nt-b').children,T=['A casa abre. Os pedidos entram sozinhos.','A cozinha enche. A fila continua em ordem.','O cheddar baixou. A compra já está na lista.','O caixa fecha. Você já sabe quanto vendeu.'],ac=[],s=0,i,pend=0;
for(i=0;i<bs.length;i++)s+=parseFloat(bs[i].style.getPropertyValue('--h'));
for(i=0;i<bs.length;i++)ac.push(parseFloat(bs[i].style.getPropertyValue('--h'))/s);
function anda(){pend=0;var r=N.getBoundingClientRect(),p=Math.min(1,Math.max(0,(-r.top+innerHeight*.25)/(r.height-innerHeight*1.05)));if(r.bottom<-200||r.top>innerHeight+200)return;
var q=0;for(var i=0;i<bs.length;i++){var k=Math.min(1,Math.max(0,p*bs.length-i));bs[i].style.setProperty('--s',k);q+=ac[i]*k}
var m=Math.round(p*72)*5,ped=Math.round(q*64),c=3.4-2.2*q;g('nt-h').textContent=17+Math.floor(m/60)+':'+('0'+m%60).slice(-2);g('nt-p').textContent=ped;g('nt-v').textContent='R$ '+(ped*53).toLocaleString('pt-BR');g('nt-c').textContent=c.toFixed(1).replace('.',',')+' kg';g('nt-c').parentNode.classList.toggle('al',c<2.2);g('nt-n').textContent=Math.min(7,3+Math.floor(p*4.2))+' de 7';
var t=T[p>=.98?3:c<2.2?2:p>.28?1:0],e=g('nt-t');if(e.textContent!==t)e.textContent=t}
function pede(){if(!pend){pend=1;requestAnimationFrame(anda)}}addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);anda()
})();

/* simulador de pedido: roda só neste navegador, nada é enviado */
(function(){
var g=function(i){return document.getElementById(i)},C=g('sm-c'),Q=g('sm-q'),X=g('sm-x'),P=g('sm-p'),L=g('sm-s').children,vez=0,ped=null,num=1052,cx=1393,tique=0,usou=false,ocupado=false;
var M=[{n:'Pizza G Calabresa',p:50,k:'pizzas?(?: g(?:rande)?)?(?: (?:de )?calabresa)?',t:'z'},{n:'Horizonte Bacon',p:26,k:'bacon',t:'b'},{n:'Horizonte Cheddar',p:25,k:'cheddar',t:'b'},{n:'Horizonte Duplo',p:32,k:'duplos?',t:'b'},{n:'Horizonte Clássico',p:22,k:'(?:classicos?|x ?burg[a-z]*|x ?tudo|hamburg[a-z]*|burg[a-z]*|lanches?)',t:'b'},{n:'Batata frita',p:18,k:'(?:batatas?|fritas)(?: fritas?)?',t:'f'},{n:'Refrigerante lata',p:6,k:'(?:refri[a-z]*|cocas?|guaranas?)(?: ?lata)?',t:'r'},{n:'Suco natural 400 ml',p:9,k:'sucos?(?: naturais| natural)?',t:'s'}];
var NU={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10};
var MO='<svg viewBox="0 0 48 32" width="52" height="35" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="25" r="5"/><circle cx="38" cy="25" r="5"/><path d="M15 25h12l5-11h-5M32 14l6 11M4 17h13l4 8M5 6h11v11H5z"/></svg>';
function R(v){return 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})}
function E(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function por(e){C.appendChild(e);C.scrollTop=C.scrollHeight;return e}
function eu(t){return por(E('p','m',t))}
function espera(ms){var v=vez;return new Promise(function(ok){setTimeout(function(){if(v===vez)ok()},ms)})}
function lia(t,ms){var d=E('p','l dg');d.innerHTML='<i></i><i></i><i></i>';por(d);return espera(ms||900).then(function(){d.remove();por(E('p','l',t))})}
function bt(l){Q.innerHTML='';l.forEach(function(b){var e=E('button',b[2]?'f':'',b[0]);e.type='button';e.onclick=b[1];Q.appendChild(e)});C.scrollTop=C.scrollHeight}
function trava(s){ocupado=s;X.disabled=s;[].forEach.call(document.querySelectorAll('#sm-i button'),function(b){b.disabled=s});if(s)Q.innerHTML=''}
function passo(n){[].forEach.call(L,function(l,i){l.className=i<n?'f':i===n?'on2':''})}
function tela(h){clearInterval(tique);P.innerHTML='<div>'+h+'</div>'}
function sobe(e,a,b,f){var t0=null,v=vez;requestAnimationFrame(function p(t){if(v!==vez||!e.isConnected)return;if(t0===null)t0=t;var k=Math.min(1,(t-t0)/1300);e.textContent=f(a+(b-a)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(p)})}
function marca(){if(usou)return;usou=true;try{if(!/pages\.dev$/.test(location.hostname))gtag('event','food_simulador',{send_to:'G-2QG5477V5S'})}catch(e){}}
function le(s){var t=' '+s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ')+' ',ob=(t.match(/ sem (?!pressa|troco)([a-z]+)/)||[])[1]||'',r=[];
t=t.replace(/ sem [a-z]+/g,' ');
M.forEach(function(m,i){var re=new RegExp(' (?:(\\d{1,2}|'+Object.keys(NU).join('|')+') ?(?:x )?)?(?:(?:horizontes?|x|hamburg[a-z]*|burg[a-z]*|lanches?|de|com|porcao|porcoes) )*'+m.k+'(?= )','g');t=t.replace(re,function(_,n){var q=n?(NU[n]||+n):1;if(q<1)return ' ';var a=r.filter(function(y){return y.i===i})[0];if(a)a.q=Math.min(20,a.q+q);else r.push({i:i,q:Math.min(20,q),n:m.n,p:m.p,t:m.t,o:''});return ' '})});
if(ob){var b=r.filter(function(y){return y.t==='b'||y.t==='z'})[0];if(b)b.o='sem '+ob}return r}
function linhas(){return ped.it.map(function(y){return '<div class="it"><span>'+y.q+'x '+y.n+(y.o?' ('+y.o+')':'')+'</span><span>'+R(y.q*y.p)+'</span></div>'}).join('')}
function cardapio(){marca();if(ocupado)return;eu('Quero ver o cardápio');trava(true);lia('Nosso cardápio de hoje:\n'+M.map(function(m){return m.n+' · '+R(m.p)}).join('\n')).then(function(){trava(false);bt([['2 Bacon e 1 batata',function(){manda('2 burgers de bacon e 1 batata')}],['1 pizza e 2 refris',function(){manda('1 pizza de calabresa e 2 refris')}]])})}
function manda(s){marca();if(ocupado||!s.trim())return;eu(s);trava(true);entende(s)}
function entende(s){var it=le(s);
if(/cardapio|menu/i.test(s.normalize('NFD').replace(/[\u0300-\u036f]/g,''))&&!it.length){trava(false);C.lastChild.remove();return cardapio()}
if(!it.length)return lia('Nesta simulação eu conheço só os itens do cardápio de exemplo. Tente assim: "2 burgers de bacon, 1 batata e 2 refris".').then(function(){trava(false);inicio()});
ped={it:it,v:it.reduce(function(a,y){return a+y.q*y.p},0)};passo(0);tela('<h3>Pedido montado sozinho.</h3><p>Ninguém da equipe parou para digitar.</p><div class="cx">'+linhas()+'<div class="it tt"><span>Total</span><span>'+R(ped.v)+'</span></div></div>');
return lia('Anotei:\n'+it.map(function(y){return y.q+'x '+y.n+(y.o?' ('+y.o+')':'')}).join('\n')+'\n\nTotal: '+R(ped.v)+'\nPosso confirmar?').then(function(){trava(false);X.disabled=false;bt([['Confirmar pedido',confirma,1],['Mudar o pedido',function(){bt([]);eu('Quero mudar');lia('Sem problema. Me diga o pedido de novo, do jeito que preferir.').then(inicio)}]])})}
function audio(){marca();if(ocupado)return;trava(true);var a=E('p','m on'),h='';for(var i=0;i<22;i++)h+='<i style="animation-delay:-'+(i*137%500)+'ms"></i>';a.innerHTML=h+'<b>0:04</b>';por(a);espera(2300).then(function(){a.classList.add('fim');var t=E('p','l','Ouvi o seu áudio: "Boa noite! Vou querer dois burgers de bacon sem tomate, uma batata e dois refris."');por(t);return espera(900)}).then(function(){entende('dois burgers de bacon sem tomate, uma batata e dois refris')})}
function confirma(){if(ocupado)return;eu('Pode confirmar!');trava(true);var n=num++,bur=0,q={f:0,r:0,z:0,b:0,s:0};ped.it.forEach(function(y){q[y.t]+=y.q});bur=q.b;
lia('Pedido #'+n+' confirmado! Já foi para a cozinha.').then(function(){passo(1);tela('<h3>A cozinha recebeu.</h3><p>Com o tempo correndo e a observação do cliente.</p><div class="cx"><div class="kt"><b>#'+n+' · Entrega</b><time id="sm-r">00:00</time></div>'+ped.it.slice(0,3).map(function(y){return '<div class="it"><span>'+y.q+'x '+y.n+'</span><span>'+y.o+'</span></div>'}).join('')+'<div class="pb"><i></i></div></div>');var s=0;tique=setInterval(function(){s+=17;var e=g('sm-r');if(e)e.textContent=('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)},80);return espera(3600)})
.then(function(){passo(2);var a=cx;cx+=ped.v;tela('<h3>O caixa já sabe.</h3><p>A venda entra no dia, na forma de pagamento certa.</p><div class="cx"><small>Recebido hoje</small><b class="gr" id="sm-g">'+R(cx)+'</b><span class="mais">+ '+R(ped.v)+' no Pix</span></div>');sobe(g('sm-g'),a,cx,R);return espera(3400)})
.then(function(){passo(3);var l=[];if(bur)l.push(['Pão',255,bur,'un'],['Blend',216,bur,'un']);if(q.f)l.push(['Batata',60,q.f,'porções']);if(q.r)l.push(['Refri lata',48,q.r,'latas']);if(q.z)l.push(['Massa de pizza',40,q.z,'un']);if(q.s)l.push(['Polpa',45,q.s,'un']);l=l.slice(0,4);
tela('<h3>O estoque baixa sozinho.</h3><p>Cada item desconta os insumos da receita.</p><div class="cx">'+l.map(function(y,i){return '<div class="es"><span>'+y[0]+'</span><u><i style="--z:78%" data-z="'+Math.max(8,78-y[2]/y[1]*78*6)+'"></i></u><b id="sm-e'+i+'">'+y[1]+'</b></div>'}).join('')+'</div>');
var ff=function(v){return String(Math.round(v))};setTimeout(function(){[].forEach.call(P.querySelectorAll('[data-z]'),function(e){e.style.setProperty('--z',e.getAttribute('data-z')+'%')})},60);l.forEach(function(y,i){sobe(g('sm-e'+i),y[1],y[1]-y[2],ff)});return espera(3400)})
.then(function(){passo(4);tela('<h3>Saiu para entrega.</h3><p>O cliente recebe o aviso sem ninguém precisar lembrar.</p><div class="cx"><div class="cam">'+MO+'</div></div>');return lia('Seu pedido #'+n+' saiu para entrega!',700)})
.then(function(){return espera(2500)}).then(function(){return lia('Pedido entregue. Bom apetite!',700)})
.then(function(){passo(5);tela('<h3>Um pedido. Cinco telas atualizadas.</h3><p>Ninguém digitou nada duas vezes. Quer ver isso com o seu cardápio?</p><a class="btn pri" href="#agendar">Agendar demonstração</a>');trava(false);bt([['Fazer outro pedido',function(){C.innerHTML='';comeca()}]])})}
function inicio(){trava(false);bt([['Mandar áudio de exemplo',audio],['Ver cardápio',cardapio]])}
function comeca(){vez++;ped=null;passo(-1);tela('<h3>Tudo pronto para o próximo pedido.</h3><p>Mande a mensagem no celular e acompanhe aqui.</p><div class="cx fila"><div></div><div></div><div></div></div>');por(E('p','l','Olá! Sou a Lia, assistente virtual da Horizonte. O que vai ser hoje?'));inicio()}
g('sm-a').onclick=audio;g('sm-i').addEventListener('submit',function(e){e.preventDefault();var s=X.value;X.value='';manda(s)});comeca()
})();
</script>
