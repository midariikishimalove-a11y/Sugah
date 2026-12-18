const $=s=>document.querySelector(s),app=$('#app'),modal=$('dialog'),key='oculto.v1'
const num=n=>String(n).padStart(2,'0'),fase=i=>1+Math.floor(i/3)
let state={n:0,mudo:false},atual=-1
try{
 const s=JSON.parse(localStorage.getItem(key))
 if(Number.isInteger(s?.n)&&s.n>=0&&s.n<=9)state=s
}catch{}
function salvar(){
 try{localStorage.setItem(key,JSON.stringify(state))}
 catch{$('#aviso').textContent='Armazenamento indisponível. O progresso dura só nesta aba.'}
}
const paths={
 som:'M2 9H6L11 5V19L6 15H2Z M15 8Q19 12 15 16 M18 5Q25 12 18 19',
 mudo:'M2 9H6L11 5V19L6 15H2Z M16 9L22 15 M22 9L16 15',
 menu:'M2 5H22 M2 12H22 M2 19H22',
 seta:'M3 12H21 M14 5L21 12L14 19',
 pasta:'M2 5H9L12 8H22V20H2Z',
 fone:'M3 16V12A9 9 0 0 1 21 12V16 M3 13H7V20H5Q3 20 3 18Z M21 13H17V20H19Q21 20 21 18Z',
 lock:'M5 10H19V21H5Z M8 10V7A4 4 0 0 1 16 7V10 M12 14V17',
 x:'M5 5L19 19M19 5L5 19'
}
function icon(id){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}"/></svg>`}
function header(){
 return `<header><button id="logo" aria-label="Ordo Realitas · Início"><img src="olho.svg" alt="">Ordo Realitas</button>
 <div class="tools"><button id="som"></button><button id="menu" aria-label="Menu">${icon('menu')}</button></div></header>`
}
function topo(){
 function audioIcon(){
 $('#som').innerHTML=icon(state.mudo?'mudo':'som')
 $('#som').ariaLabel=state.mudo?'Ativar efeitos':'Silenciar efeitos'
 }
 audioIcon()
 $('#som').onclick=()=>{state.mudo=!state.mudo;salvar();iniciarSom();audioIcon();tom(280)}
 $('#logo').onclick=()=>atual===5?abrir('<small>FOLHA Ø / SUPERNATURAL</small><h2>Página perdida</h2>'+tabela('XPDFQUBXKEYHNMSTAQCDZLJAR')):inicio()
 $('#menu').onclick=menu
 scrollTo(0,0)
}
function abrir(html){
 modal.innerHTML=`<button id="fechar" aria-label="Fechar">${icon('x')}</button>${html}`
 if(!modal.open)modal.showModal()
 $('#fechar').onclick=()=>modal.close()
 modal.scrollTop=0
}
function fragmento(i){return ['Nqtaj','Rd','Rfs'][i]}
function partes(){
 const n=state.n
 return `<div class="partes">${[fragmento(0).slice(0,[0,2,4,5][Math.min(n,3)]),fragmento(1).slice(0,n>=6?2:n>=4?1:0),fragmento(2).slice(0,n>=8?3:n>=7?1:0)].map((s,i)=>`<div><small>FASE 0${i+1}</small><strong>${s||icon('lock')}${i===1&&n===5?' ◇':''}</strong></div>`).join('')}</div>`
}
function menu(){
 abrir(`<small>ORDO REALITAS</small><h2>Investigação</h2><button id="home">Tela inicial</button>
 <h3>Fragmentos</h3>${partes()}<h3>Enigmas • ${state.n}/9</h3>
 ${casos.map(([titulo],i)=>`<button class="link" data-i="${i}" ${i>state.n?'disabled':''}>${num(i+1)} &nbsp; ${i>state.n?'Bloqueado':titulo} ${i<state.n?'✓':''}</button>`).join('')}
 <button id="reset">Reiniciar progresso</button>`)
 $('#home').onclick=()=>{modal.close();inicio()}
 modal.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{modal.close();enigma(+b.dataset.i)})
 $('#reset').onclick=()=>{
 abrir('<h2>Apagar progresso?</h2><p>Todos os enigmas e fragmentos serão reiniciados neste navegador.</p><button id="sim" class="cta">Apagar tudo</button> <button id="nao">Cancelar</button>')
 $('#nao').onclick=menu
 $('#sim').onclick=()=>{state.n=0;salvar();modal.close();inicio()}
 }
}
function inicio(){
 atual=-1;document.body.className='inicio'
 app.innerHTML=header()+`<main class="capa">
 <div class="aurora"><img src="mestre.jpg" alt="Cellbit na mesa de Ordem Paranormal"></div>
 <div class="chamada">
 <div class="etiqueta">Ordem Paranormal</div>
 <h1><span>Operação</span><em>Sugah</em></h1>
 <p>Investigue nove evidências do Outro Lado.<br>Anote os fragmentos para abrir o cofre.</p>
 <button id="entrar" class="cta">${state.n>=8?'Abrir cofre':state.n?'Continuar investigação':'Iniciar investigação'}</button>
 <div class="fone">${state.n?icon('pasta')+state.n+' de 9 enigmas resolvidos':icon('fone')+'Use fones para ouvir os sinais'}</div>
 </div></main>`
 topo()
 $('#entrar').onclick=()=>{iniciarSom();tom(79,.68);tom(46,.9,.1);enigma(Math.min(state.n,8))}
}
function enigma(i){
 if(i>state.n||!casos[i])return
 atual=i
 if(i===8)return cofre()
 const [nome,tipo,texto,material,d1,d2]=casos[i],feito=i<state.n
 document.body.className='jogo caso'+i
 document.body.style.setProperty('--foto','url('+fundos[i]+')')
 app.innerHTML=header()+`<main class="caso">
 <button class="andamento" id="lista"><span>Fase 0${fase(i)} · ${fases[fase(i)-1]}</span> ${icon('pasta')} ${state.n}/9</button>
 <div class="barra"><div style="width:${100*state.n/9}%"></div></div>
 <div class="evidencia">${marca(elementos[i])}${arquivo(i)}<span>${notas[i]}</span></div>
 <div class="ficha"><div class="cab"><small>${marca(elementos[i])} ${elementos[i]}</small><span>${tipo}</span></div>
 <h2>${nome}</h2>
 <p>${texto}</p></div>
 <div class="material">${material}</div>
 <section>${ficha('Dica 01',d1)}${ficha('Dica 02',d2)}</section>
 ${feito?'<button class="cta" id="proximo">'+'Próximo enigma'+'</button>':
 `<form><input aria-label="Resposta" required maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" type="text" placeholder="Sua resposta">
 <button class="cta">Verificar</button></form><div id="msg" role="status"></div>`}
 </main>`
 topo()
 $('#lista').onclick=menu
 investigar(i)
 if(feito)$('#proximo').onclick=()=>enigma(i+1)
 else $('form').onsubmit=e=>verificar(e,i)
 if(i===7){
 let b=false,m=false
 function atualizar(){
 const rows=['QUTMX','BMFLA','DKOZP','WTGIX','XKHBC']
 $('#chapa').innerHTML=tabela(b?rows.map(s=>'·'+(m?[...s].reverse().join(''):s)).join(''):'3AMKPR1ZLXYC5TGOAE2HIUFS4RBNQV',6)
 $('#troca').textContent='Ver chapa '+(b?'A':'B')
 $('#espelho').textContent=m?'Restaurar B':'Espelhar B'
 }
 $('#troca').onclick=()=>{b=!b;atualizar()}
 $('#espelho').onclick=()=>{b=true;m=!m;atualizar()}
 }
}
async function hash(s){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))
 return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')
}
async function verificar(e,i){
 e.preventDefault();iniciarSom()
 const form=e.target,valor=form.querySelector('input').value
 if(!crypto.subtle){$('#msg').textContent='Abra este arquivo por HTTPS ou localhost.';return}
 const res=await hash(valor.trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''))
 if(atual!==i||state.n!==i||!form.isConnected)return
 if(res!==hashes[i]){
 $('#msg').textContent='Resposta incorreta. Examine as pistas.'
 form.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:180,iterations:2})
 tom(91,.3);return
 }
 state.n++;salvar();tom(320,.25);tom(480,.32,.12)
 const nova=state.n%3===0,pronto=nova||i===7
 abrir(`<div class="resolvido">${marca(elementos[i])}</div><small>Ordo Realitas • Evidência ${num(i+1)}</small><h2>${nova?'Fase 0'+fase(i)+' concluída':i===7?'Cofre disponível':'Enigma resolvido'}</h2>
 ${pronto?'<p>Anote o fragmento da fase '+num(fase(i))+' no papel. Respeite as maiúsculas e minúsculas.</p><strong class="premio">'+fragmento(fase(i)-1)+'</strong>':'<p>'+(i===4?'Segunda letra recuperada e selada (◇). A página fantasma libera a leitura.':'Fragmentos recuperados')+'</p>'+partes()}
 <button class="cta" id="seguir">${nova?'Acessar fase 0'+fase(i+1):'Continuar'}</button>`)
 const avancar=()=>{modal.oncancel=null;modal.close();enigma(i+1)}
 modal.oncancel=avancar
 $("#seguir").onclick=$("#fechar").onclick=avancar
}
inicio()
