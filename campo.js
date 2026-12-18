const fases=['Interferência','Contenção','Ruptura']
const notas=[
 'A fita continuou gravando sem pilhas. Os ruídos da Membrana somem na frequência certa.',
 'A tinta muda toda vez que alguém lê o laudo. Uma única coluna resiste aos sigilos.',
 'O lodo tomou o negativo. A última imagem da fita foi a primeira a surgir.',
 'A ordem dos bits mudou quando o monitor apagou. A máscara ficou gravada no vidro.',
 'O metal pulsa por trás de quatro portas. Dois batimentos se cruzam em cada diagonal.',
 'Uma folha desapareceu da pasta. O olho no alto da página se fechou no mesmo instante.',
 'Os sigilos ocultaram os nomes. Restaram dois animais e as datas de estreia.',
 'A chapa B foi retirada de um espelho sem reflexo. Algumas letras ficaram presas no vidro.'
]
const traços={
 Energia:'M53 9 25 54 49 44 36 88 76 38 52 50 67 14 18 67 80 35',
 Conhecimento:'M50 7 17 63 83 63 50 7V91M50 84 20 32 80 32 50 84M34 50Q50 34 66 50Q50 66 34 50Z',
 Sangue:'M15 24 50 89 85 24 62 42 50 11 38 42 15 24M50 89V24M34 14 50 65 66 14',
 Medo:'M11 52Q50 5 89 52Q50 89 11 52ZM50 7V93M25 22 75 78M25 78 75 22M36 50A14 14 0 1 0 64 50A14 14 0 1 0 36 50',
 Morte:Array.from({length:170},(_,i)=>(i?'L':'M')+(50+i*.22*Math.cos(i*.14)).toFixed(1)+' '+(50+i*.22*Math.sin(i*.14)).toFixed(1)).join('')
}
function marca(nome){
 return '<svg class="marca" aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" stroke-dasharray="88 6 35 3"/><circle cx="50" cy="50" r="42" stroke-dasharray="1 5"/><path d="'+traços[nome]+'" stroke-width="2.8"/></svg>'
}
function arquivo(i){
 return '<button class="prova" aria-label="Ampliar evidência e ler anotação"><img src="'+negativos[i][0]+'" alt="'+negativos[i][1]+'" width="'+negativos[i][2]+'" height="'+negativos[i][3]+'"></button>'
}
function sintonia(){
 return '<div class="escala"><span id="canal" aria-live="polite">— kHz</span><div class="ondas">'+Array.from({length:48},(_,i)=>'<i style="--h:'+Math.round(5+Math.abs(Math.sin(i*19)*Math.cos(i*.21))*32)+'px"></i>').join('')+'</div></div>'
}
function investigar(i){
 const prova=$('.prova')
 prova.onclick=()=>abrir('<img class="zoom" alt="'+negativos[i][1]+'" src="'+negativos[i][0]+'"><p class="campo">'+notas[i]+'</p>')
 if(i===0){
  $('.radio').insertAdjacentHTML('beforebegin',sintonia())
  document.querySelectorAll('[data-beep]').forEach((b,j)=>b.onclick=()=>{
   iniciarSom();tocarMorse(b.dataset.beep)
   $('#canal').textContent=sinais[j][0]+' kHz'
   document.querySelectorAll('.radio button').forEach(el=>el.classList.toggle('ativo',el===b))
   const onda=$('.ondas')
   onda.classList.remove('sintoniza');void onda.offsetWidth;onda.classList.add('sintoniza')
  })
 }
 if(i===2)$('#luz').oninput=e=>{
  const v=e.target.value/100
  $('#neg').style.opacity=v
  $('.foto').style.setProperty('--lodo',1-v)
 }
 if(i===3){
  const ref=$('.material details')
  ref.insertAdjacentHTML('beforebegin','<div id="bits"><span>Rascunho binário</span>'+Array.from({length:8},()=>'<button aria-pressed="false">0</button>').join('')+'</div>')
  document.querySelectorAll('#bits button').forEach(b=>b.onclick=()=>{b.textContent=b.textContent==='1'?'0':'1';b.setAttribute('aria-pressed',b.textContent==='1')})
 }
 if(i===4){
  $('.material .grid').querySelectorAll('b').forEach(el=>{
   const l=el.textContent
   el.innerHTML='<label>'+l+'<input aria-label="Rascunho do armário '+l+'" inputmode="numeric" type="text" maxlength="1" placeholder="·"></label>'
   el.querySelector('input').oninput=e=>e.target.value=e.target.value.replace(/[^1-9]/g,'')
  })
 }
 if(i===5)$('#logo').setAttribute('aria-label','Investigar o olho no alto da página')
}
const fundos=['quarentena.webp','desconjuracao.webp','calamidade.webp','mesa.jpg','hexatombe.jpg','mestre.jpg','desconjuracao.webp','mesa.jpg']
const negativos=[
 ['evidencias/01.jpg','Homem de braços enfaixados diante de uma tela violeta',736,433],
 ['evidencias/02.jpg','Rosto coberto por inscrições douradas',736,552],
 ['evidencias/03.jpg','Pessoa de cabelo branco e óculos com as mãos unidas',683,494],
 ['evidencias/04.jpg','Símbolo violeta luminoso sobre fundo preto',735,245],
 ['evidencias/05.jpg','Jovem com um livro aberto entre dois rostos vermelhos',668,543],
 ['evidencias/06.jpg','Confronto com uma criatura cercada por tentáculos escuros',736,738],
 ['evidencias/07.jpg','Figura mascarada de bengala diante de colunas douradas',692,949],
 ['evidencias/08.jpg','Grupo com lanternas numa floresta iluminada pela lua',735,359]
]
