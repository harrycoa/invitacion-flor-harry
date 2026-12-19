const boda={
  portada:'', galeria:[],
  fecha:'2027-04-03T00:00:00-05:00',
  lugares:[['Ceremonia','Iglesia de San Pedro Apóstol de Andahuaylillas'],['Recepción','Ribera del Valle, Cusco']]
}
const get=s=>document.querySelector(s)
if(boda.portada){
 const image=new Image()
 image.src=boda.portada
 image.alt='Flor y Harry'
 get('#portrait').prepend(image)
 document.documentElement.style.setProperty('--photo','url("'+boda.portada+'")')
 get('#portrait span').hidden=true
}
for(const src of boda.galeria){
 const img=new Image();img.src=src;img.alt='Flor y Harry';img.loading='lazy';const print=document.createElement('figure');print.append(img);get('#gallery').append(print)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const cover=get('#cover'), main=get('main')
let observer, cleanup
function finish(){
 clearTimeout(cleanup)
 cover.hidden=true
 document.querySelector('.petals')?.remove()
}
function scatter(){
 const layer=document.createElement('div')
 layer.className='petals'
 layer.setAttribute('aria-hidden','true')
 for(let i=0;i<12;i++){
  const p=document.createElement('i')
  p.style.left=(i*8+2)+'%'
  p.style.setProperty('--drift',(Math.sin(i*5)*56)+'px')
  p.style.animationDelay=(i%5*.11)+'s'
  p.style.animationDuration=(2.4+i%4*.36)+'s'
  layer.append(p)
 }
 document.body.append(layer)
}
function reveal(){
 if(reduce.matches || !('IntersectionObserver' in window))return
 observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('seen')
   observer.unobserve(entry.target)
  }
 },{threshold:0.04})
 main.querySelectorAll('section>h2,section>p,.story,.date,#calendar,.rings,#places>div,#gallery img').forEach(el=>observer.observe(el))
}
get('#open').onclick=()=>{
 if(!main.hidden)return
 cover.inert=true
 main.hidden=false
 window.scrollTo(0,0)
 main.focus({preventScroll:true})
 update()
 if(reduce.matches){finish();return}
 cover.classList.add('opening')
 scatter()
 reveal()
 setTimeout(()=>{cover.hidden=true},1150)
 cleanup=setTimeout(finish,4400)
}
reduce.addEventListener?.('change',()=>{
 if(reduce.matches && !main.hidden){finish();observer?.disconnect()}
})
const clock=get('#clock')
for(const label of ['Días','Horas','Minutos','Segundos']){
 const cell=document.createElement('div')
 cell.innerHTML='<span></span><small>'+label+'</small>'
 clock.append(cell)
}
function update(){
 if(main.hidden||document.hidden)return
 const seconds=Math.max(0,Math.floor((Date.parse(boda.fecha)-Date.now())/1000))
 clock.hidden=!seconds
 const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60]
 values.forEach((value,i)=>{
  const num=clock.children[i].firstElementChild
  const next=String(value).padStart(2,'0')
  if(next===num.textContent)return
  if(num.textContent && !reduce.matches && num.animate && clock.getBoundingClientRect().top<innerHeight && clock.getBoundingClientRect().bottom>0)
   num.animate([{opacity:.55,transform:'translateY(-3px)'},{opacity:1,transform:'none'}],{duration:260})
  num.textContent=next
 })
}
setInterval(update,1000)
document.addEventListener('visibilitychange',update)
get('#calendar').innerHTML=[...'LMXJVSD','','','',...Array.from({length:30},(_,i)=>i+1)].map(x=>x===3?'<mark>3</mark>':'<span>'+x+'</span>').join('')
get('#calendar mark').insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 44 44"><ellipse cx="22" cy="22" rx="20" ry="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/></svg>')
get('#save').href='data:text/calendar;charset=utf-8,'+encodeURIComponent(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Flor y Harry//Boda//ES','BEGIN:VEVENT','UID:20270403-flor-harry@invitacion','DTSTAMP:20261218T170000Z','DTSTART;VALUE=DATE:20270403','DTEND;VALUE=DATE:20270404','SUMMARY:Boda de Flor y Harry','LOCATION:Cusco','END:VEVENT','END:VCALENDAR',''].join('\r\n'))
for(const [tipo,lugar] of boda.lugares){
 const el=document.createElement('div')
 el.innerHTML='<h3>'+tipo+'</h3><p>'+lugar+'</p><button>Ver ubicación</button>'
 el.querySelector('button').onclick=()=>{
 get('dialog h3').textContent=tipo;get('dialog p').textContent=lugar
 get('dialog a').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(lugar)
 get('dialog').showModal()
 }
 get('#places').append(el)
}
get('form').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.target)
 get('[role=status]').textContent=Array.from(data.values()).filter(Boolean).join(' · ')+' — Vista previa sin envío.'
}
