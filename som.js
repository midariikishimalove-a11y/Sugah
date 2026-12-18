let context,master
function iniciarSom(){
 try{
  if(!context){
   context=new (window.AudioContext||window.webkitAudioContext)()
   master=context.createGain()
   master.connect(context.destination)
  }
  master.gain.value=state.mudo?0:0.08
  if(!state.mudo)context.resume().catch(()=>{})
 }catch{}
}
function tom(hz,dur=.1,delay=0){
 if(!master||state.mudo)return
 const osc=context.createOscillator(),nivel=context.createGain(),t=context.currentTime+delay
 osc.frequency.value=hz
 nivel.gain.setValueAtTime(.001,t)
 nivel.gain.exponentialRampToValueAtTime(1,t+.012)
 nivel.gain.exponentialRampToValueAtTime(.001,t+dur)
 osc.connect(nivel).connect(master)
 osc.start(t);osc.stop(t+dur)
}
function tocarMorse(seq){
 let t=0
 for(const c of seq){const d=c==='.'?.13:.39;tom(640,d,t);t+=d+.13}
}
let musica,volume,fade
function player(audio){
 const btn=$('#play'),level=$('#volume')
 if(!audio)return
 musica=new Audio(audio)
 try{
  volume=context.createGain()
  context.createMediaElementSource(musica).connect(volume).connect(context.destination)
 }catch{volume=null}
 function ajustar(v,tempo=.1){
  if(volume)volume.gain.setTargetAtTime(v,context.currentTime,tempo)
  else musica.volume=v
 }
 function tocar(){
  clearTimeout(fade)
  context?.resume().catch(()=>{})
  if(volume){volume.gain.cancelScheduledValues(context.currentTime);volume.gain.value=0}
  musica.play().then(()=>{btn.textContent='Pausar';ajustar(+level.value,.5)}).catch(()=>btn.textContent='Tentar tocar')
 }
 btn.onclick=()=>{
  if(musica.paused||btn.textContent==='Continuar')tocar()
  else{ajustar(0);fade=setTimeout(()=>musica.pause(),350);btn.textContent='Continuar'}
 }
 musica.onended=()=>btn.textContent='Repetir'
 level.oninput=()=>ajustar(+level.value)
 tocar()
}
