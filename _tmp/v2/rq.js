<script>
(function(){
var API='https://otgdltjieatubbkuhpoj.supabase.co/rest/v1/rpc/';
var H={'Content-Type':'application/json','apikey':'sb_publishable_R9fbFwG2aZi0oSBZyJHImQ_H1B5595g'};
var $=function(i){return document.getElementById(i)};
var SEM=['dom','seg','ter','qua','qui','sex','sáb'],SEMX=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
var dia='',per='Manhã';
function iso(d){return d.toISOString().slice(0,10)}
function rot(v){var d=new Date(v+'T12:00:00Z');return SEMX[d.getUTCDay()]+', '+v.slice(8,10)+'/'+v.slice(5,7)}
function minDia(){var d=new Date(Date.now()-3*36e5);d.setUTCHours(12,0,0,0);var u=0;while(u<2){d=new Date(d.getTime()+864e5);var w=d.getUTCDay();if(w>0&&w<6)u++}return d}
function locais(){var r=[],d=minDia();while(r.length<10){var w=d.getUTCDay();if(w>0&&w<6)r.push(iso(d));d=new Date(d.getTime()+864e5)}return r}
function chips(lista){var box=$('rq-dias');box.innerHTML='';lista.slice(0,10).forEach(function(v,i){var b=document.createElement('button');b.type='button';var d=new Date(v+'T12:00:00Z');var s=document.createElement('small');s.textContent=SEM[d.getUTCDay()];var n=document.createElement('b');n.textContent=v.slice(8,10)+'/'+v.slice(5,7);b.appendChild(s);b.appendChild(n);b.setAttribute('aria-label',rot(v));b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){Array.prototype.forEach.call(box.children,function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');dia=v});box.appendChild(b);if(i===0)b.click()})}
var base=locais();chips(base);
var min=iso(minDia());
fetch(API+'agenda_dias_livres_publico',{method:'POST',headers:H,body:'{}'}).then(function(r){return r.ok?r.json():null}).then(function(j){var l=(j&&j.dias||[]).filter(function(v){return /^\d{4}-\d{2}-\d{2}$/.test(v)&&v>=min});if(l.length>=3)chips(l)}).catch(function(){});
Array.prototype.forEach.call(document.querySelectorAll('.rq-per button'),function(b){b.addEventListener('click',function(){Array.prototype.forEach.call(document.querySelectorAll('.rq-per button'),function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');per=b.getAttribute('data-p')})});
var tel=$('rq-tel');tel.addEventListener('input',function(){var d=tel.value.replace(/\D/g,'').slice(0,13);if(d.indexOf('55')===0&&d.length>11)d=d.slice(2);tel.value=d.length<=2?d:d.length<=6?'('+d.slice(0,2)+') '+d.slice(2):d.length<=10?'('+d.slice(0,2)+') '+d.slice(2,6)+'-'+d.slice(6):'('+d.slice(0,2)+') '+d.slice(2,7)+'-'+d.slice(7,11)});
var q=new URLSearchParams(location.search);
$('rq-form').addEventListener('submit',function(ev){ev.preventDefault();var err=$('rq-err'),btn=$('rq-btn');err.textContent='';
var nome=$('rq-nome').value.trim(),email=$('rq-email').value.trim().toLowerCase(),emp=$('rq-emp').value.trim(),t=$('rq-tel').value.replace(/\D/g,'');
['rq-nome','rq-tel','rq-email'].forEach(function(i){$(i).classList.remove('err')});
if(nome.length<2){$('rq-nome').classList.add('err');$('rq-nome').focus();return err.textContent='Escreva o seu nome.'}
if(t.length<10||t.length>13){$('rq-tel').classList.add('err');$('rq-tel').focus();return err.textContent='Coloque o WhatsApp com DDD.'}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)){$('rq-email').classList.add('err');$('rq-email').focus();return err.textContent='Confira o e-mail: o convite chega nele.'}
if(!dia)return err.textContent='Escolha o dia.';
btn.disabled=true;var r0=btn.textContent;btn.textContent='Agendando...';
var x={empresa:emp,data_contato:dia,periodo:per,local:'Página /educacao/ · reunião',pagina:'educacao',segmento:'Educação',tipo_reuniao:'45min'};['utm_source','utm_medium','utm_campaign','utm_content','gclid','fbclid'].forEach(function(k){var v=q.get(k);if(v)x[k]=v.slice(0,120)});if(!x.utm_source&&/instagram/i.test(document.referrer))x.utm_source='instagram';
fetch(API+'site_registrar_lead',{method:'POST',headers:H,body:JSON.stringify({p_nome:nome,p_telefone:t,p_email:email,p_origem:'dedikaria.com.br/educacao',p_extra:x})}).then(function(r){if(!r.ok)return r.text().then(function(s){throw new Error(s)});
try{gtag('event','generate_lead',{send_to:'G-2QG5477V5S',form_name:'educacao',value:1.0,currency:'BRL'});gtag('event','conversion',{send_to:'AW-18493063051/FgWvCJrn-48dEIv_lvJE',value:1.0,currency:'BRL'})}catch(e){}
$('rq-nm').textContent=nome.split(/\s+/)[0]+'.';$('rq-quando').textContent='📅 '+rot(dia)+', pela '+(per==='Tarde'?'tarde':'manhã')+' · 45 minutos · Google Meet';$('rq-form').hidden=true;$('rq-ok').hidden=false;$('agendar').scrollIntoView({behavior:'smooth',block:'start'})})
.catch(function(e){var s=String(e&&e.message||'');err.textContent=/email/.test(s)?'Confira o e-mail.':/telefone/.test(s)?'Confira o WhatsApp com DDD.':/limite/.test(s)?'Muitos pedidos agora. Tente de novo em alguns minutos ou chame no WhatsApp.':'Não consegui agendar agora. Tente de novo ou chame no WhatsApp (81) 3197-3127.';btn.disabled=false;btn.textContent=r0})});
})();
</script>
