const elementos=['Energia','Conhecimento','Morte','Energia','Sangue','Medo','Conhecimento','Medo']
function bytes(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function decifrar(valor){
 const [salt,iv,dados]=registro.map(bytes)
 const c=crypto.subtle
 const base=await c.importKey('raw',new TextEncoder().encode(valor),'PBKDF2',false,['deriveKey'])
 const chave=await c.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt'])
 return JSON.parse(new TextDecoder().decode(await c.decrypt({name:'AES-GCM',iv},chave,dados)))
}
function cofre(){
 modal.replaceChildren()
 document.body.className='cofre'
 app.innerHTML=`<main class="metal"><div class="caixa" role="img" aria-label="Cofre de ferro"><div class="porta"><div class="roda"></div></div></div>
 <form><input aria-label="Senha" placeholder="Senha" type="password" autocomplete="off" required maxlength="80" autocapitalize="off" spellcheck="false">
 <button class="cta">Abrir cofre</button></form><div id="msg" role="status"></div></main>`
 scrollTo(0,0)
 $('form').onsubmit=async e=>{
  e.preventDefault()
  const input=$('form input'),btn=$('form button')
  if(btn.disabled)return
  if(!crypto.subtle){$('#msg').textContent='Use HTTPS ou localhost.';return}
  iniciarSom()
  btn.disabled=true
  $('#msg').textContent=''
  input.blur()
  let dados
  try{dados=await decifrar(input.value)}
  catch{
   btn.disabled=false;$('#msg').textContent='Senha incorreta.'
   tom(91,.3)
   input.value=''
   input.animate([{opacity:.4},{opacity:1}],300)
   return
  }
  input.value=''
  state.n=9;salvar()
  document.body.classList.add('aberto')
  tom(88,.3);tom(150,.19,.32);tom(112,.4,.63);tom(340,1,.9);tom(510,1.25,1.2)
  setTimeout(()=>fim(dados),matchMedia('(prefers-reduced-motion: reduce)').matches?100:2150)
 }
}
function fim(dados){
 document.body.className='final'
 document.querySelector('meta[name=theme-color]').content='#082b24'
 scrollTo(0,0)
 const fotos=dados.imagens.filter(Boolean)
 const foto=i=>fotos[i]?'<img class="recorte" alt="Recorte da coleção" src="'+fotos[i]+'">':''
 const par='<img class="as-copas" src="as-de-copas.jpg" width="736" height="1036" alt="Ás de copas com Gambit e Vampira abraçados dentro de um coração rosa">'
 const rosa='<div aria-hidden="true" class="ramo"></div>'
 const enfeites=`<div class="moldura" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--x:${(i*37)%100}%;--t:${9+i%6}s;--d:-${(i*7)%16}s;--v:${(i%2?1:-1)*(24+i*3)}px"></i>`).join('')}${Array.from({length:6},(_,i)=>`<span style="--j:${i};--r:${[-25,23,18,-16,-12,29][i]}deg"></span>`).join('')}</div>`
 app.innerHTML=enfeites+`<main class="fim"><div class="convite">${par}${foto(0)}<button class="envelope" aria-label="Abrir carta">
  <span class="verso"></span><span class="dobradica"><span class="aba"></span></span>
  <span class="bolso"></span><b class="lacre" aria-hidden="true">♥</b></button>
 <button id="abrir">Abrir carta</button></div></main>`
 $('.envelope').onclick=$('#abrir').onclick=()=>{
  iniciarSom()
  const convite=$('.convite')
  if(convite.inert)return
  const origem=convite.getBoundingClientRect().top
  tom(440,.48);tom(660,.72,.2)
  convite.inert=true
  $('.fim').classList.add('ler','abrindo')
  $('.fim').insertAdjacentHTML('beforeend',`<article tabindex="-1" aria-label="Carta">
   <div class="dupla">${rosa}${par}${rosa}</div><h2>${dados.titulo}</h2>
   <aside><div>Só Sei Dançar Com Você<br><em>Tulipa Ruiz e Zé Pi</em></div><button id="play">Reproduzir</button><input id="volume" type="range" aria-label="Volume" value=".45" min="0" max="1" step=".01"></aside>
   <div class="album">${foto(0)}${foto(1)}</div><div id="carta"></div>
   <button id="mais" aria-expanded="false">Ler mais ♡</button>
   <div class="album">${foto(2)}${foto(3)}</div>
   <div class="rodape"><div class="vinculo"><a href="https://www.marvelrivals.com/heroes/0arjd4dso01gy/index.html" target="_blank" rel="noopener noreferrer" aria-label="Vampira em Marvel Rivals">Vampira ♠</a><span>&amp;</span><a href="https://www.marvelrivals.com/heroes/1e3akq165rqt0/index.html" target="_blank" rel="noopener noreferrer" aria-label="Gambit em Marvel Rivals">Gambit ♥</a></div><button id="voltar">Voltar ao arquivo</button></div></article>`)
  $('#carta').textContent=dados.carta
  player('so-sei-dancar-com-voce.mp3')
  scrollTo(0,0)
  abrirEnvelope(convite,origem)
  $('#mais').onclick=e=>{
   const extra=document.createElement('div')
   extra.id='extra';tom(528,.48)
   extra.textContent=dados.mais
   e.target.replaceWith(extra)
   extra.scrollIntoView({block:'nearest'})
  }
  $('#voltar').onclick=()=>{
   clearTimeout(fade);musica?.pause();musica=null
   document.querySelector('meta[name=theme-color]').content='#0b0b0b'
   inicio()
  }
 }
}

// Todas as peças usam a mesma linha do tempo. A folha é a própria carta.
function abrirEnvelope(convite,origem){
 const fim=$('.fim'),folha=$('.fim article'),destino=$('.dupla .as-copas')
 const reduz=matchMedia('(prefers-reduced-motion: reduce)')
 const limpar=()=>{
  convite.remove()
  fim.classList.remove('abrindo')
  folha.inert=false
  folha.focus({preventScroll:true})
 }
 if(reduz.matches||!folha.animate){limpar();return}
 const tempo=2380, movimentos=[]
 const animar=(el,quadros,duracao=tempo,atraso=0)=>{
  const a=el.animate(quadros,{duration:duracao,delay:atraso,fill:'both'})
  movimentos.push(a)
  return a
 }
 const suave='cubic-bezier(.42,0,.22,1)', soltar='cubic-bezier(.18,.8,.26,1)'
 const env=$('.envelope'),as=$('.convite .as-copas'),aba=$('.aba'),selo=$('.lacre')
 convite.style.top=(origem-fim.getBoundingClientRect().top)+'px'
 folha.inert=true
 const caixa=env.getBoundingClientRect(),papel=folha.getBoundingClientRect()
 const de=as.getBoundingClientRect(),para=destino.getBoundingClientRect()
 const dx=para.left+para.width/2-de.left-de.width/2
 const dy=para.top+para.height/2-de.top-de.height/2
 const escala=destino.offsetWidth/as.offsetWidth
 const h=caixa.height,saida=Math.max(innerHeight-caixa.top+h,2*h)
 const salto=Math.min(45,Math.max(0,de.top-18))
 const mergulho='translateY('+saida+'px) rotate(7deg)'
 const queda=[
  {offset:0,transform:'translateY(0)',easing:suave},
  {offset:.34,transform:'translateY(10px)',easing:suave},
  {offset:.62,transform:'translateY('+h*.24+'px)',easing:'cubic-bezier(.58,.02,.86,.6)'},
  {offset:.94,transform:mergulho},{transform:mergulho}
 ]
 for(const el of env.querySelectorAll('.verso,.bolso,.dobradica'))animar(el,queda)
 animar($('.dobradica'),[{zIndex:5},{offset:.34,zIndex:5},{offset:.341,zIndex:2},{zIndex:2}])
 animar(aba,[
  {transform:'perspective(850px) rotateX(0deg)',easing:'ease-in'},
  {offset:.49,transform:'perspective(850px) rotateX(90deg)',easing:soltar},
  {transform:'perspective(850px) rotateX(177deg)'}
 ],860,390)
 animar(selo,[
  {transform:'scale(1)',opacity:1},
  {offset:.26,transform:'scale(.92) rotate(-8deg)',opacity:1},
  {offset:.53,transform:'translate(0,-10px) scale(1.22) rotate(12deg)',opacity:1,easing:'ease-in'},
  {transform:'translate(36px,100px) rotate(105deg) scale(.52)',opacity:0}
 ],600)
 animar($('#abrir'),[{opacity:1},{opacity:0,transform:'translateY(16px)'}],260)
 // O papel cabe dentro do bolso até passar pela borda superior.
 const largura=caixa.width*.91/papel.width
 const dobra=(offset,y,s,altura,opacity=1)=>({offset,opacity,easing:suave,
  transform:'translateY('+y+'px) scale('+s+')',
  clipPath:'inset(0 0 max(0px, calc(100% - '+altura+'px)) 0)'})
 const inicio=caixa.top-papel.top
 animar(folha,[
  dobra(0,inicio+h*.2,largura,h*.74/largura,0),
  dobra(.34,inicio+h*.2,largura,h*.74/largura,0),
  dobra(.39,inicio+h*.14,largura,h*.8/largura),
  dobra(.62,Math.max(12,inicio-h*.85),largura,h*1.96/largura),
  dobra(.89,0,1,innerHeight*1.2),dobra(1,0,1,innerHeight*1.25)
 ])
 const voar=(offset,x,y,r,s)=>({offset,easing:suave,transform:'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')'})
 animar(as,[voar(0,0,0,-6,1),voar(.13,0,0,-6,1),
  voar(.44,-caixa.width*.13,-salto,-16,.79),
  voar(.68,dx+20,dy-6,6,escala*1.06),voar(.9,dx,dy,-4,escala),voar(1,dx,dy,-4,escala)])
 for(const ramo of folha.querySelectorAll('.ramo'))animar(ramo,[{opacity:0},{opacity:1}],530,1340)
 animar($('article h2'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],500,1600)
 const fimDaAbertura=animar($('#carta'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],500,1880)
 // Pequenos reflexos dourados soltam-se do lacre.
 for(let i=0;i<20;i++){
  const p=document.createElement('span'),t=i*Math.PI/10,r=caixa.width*(.2+(i*13%17)/52)
  p.className='reflexo';p.setAttribute('aria-hidden','true');env.append(p)
  const x=Math.cos(t)*r,y=Math.sin(t)*r
  animar(p,[{transform:'scale(0)',opacity:0,easing:soltar},
   {offset:.43,transform:'translate('+x*.78+'px,'+y*.78+'px) scale(1) rotate(65deg)',opacity:1},
   {transform:'translate('+x+'px,'+(y+42)+'px) scale(.1) rotate(165deg)',opacity:0}
  ],690+i%5*62,190+i%4*29)
 }
 const pular=document.createElement('button')
 pular.className='pular-abertura';pular.setAttribute('aria-label','Pular animação');fim.append(pular)
 let acabou=false
 function terminar(){
  if(acabou)return
  acabou=true
  window.removeEventListener('resize',redimensionar)
  window.removeEventListener('keydown',atalho)
  pular.remove()
  movimentos.forEach(a=>a.cancel())
  limpar()
 }
 const larguraInicial=innerWidth
 function redimensionar(){if(innerWidth!==larguraInicial)terminar()}
 function atalho(e){if(e.key==='Escape')terminar()}
 pular.onclick=()=>{terminar();scrollTo(0,0)}
 window.addEventListener('keydown',atalho)
 window.addEventListener('resize',redimensionar)
 fimDaAbertura.finished.then(terminar,terminar)
}
