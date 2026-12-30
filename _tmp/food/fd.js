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
</script>
