const boda={
  portada:'', galeria:[],
  fecha:'2027-04-03T00:00:00-05:00',
  lugares:[['Ceremonia','Iglesia de San Pedro Apóstol de Andahuaylillas'],['Recepción','Ribera del Valle, Cusco']]
}
const get=s=>document.querySelector(s)
if(boda.portada){
 document.documentElement.style.setProperty('--photo','url("'+boda.portada+'")')
 get('#portrait span').hidden=true
}
for(const src of boda.galeria){
 const img=new Image();img.src=src;img.alt='Flor y Harry';img.loading='lazy';get('#gallery').append(img)
}
get('#open').onclick=()=>{get('#cover').hidden=true;get('main').hidden=false;window.scrollTo(0,0)}
function update(){
 const seconds=Math.max(0,Math.floor((Date.parse(boda.fecha)-Date.now())/1000))
 const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60]
 get('#clock').innerHTML=seconds?values.map((v,i)=>'<div>'+String(v).padStart(2,'0')+'<small>'+['Días','Horas','Minutos','Segundos'][i]+'</small></div>').join(''):''
}
update();setInterval(update,1000)
get('#calendar').innerHTML=[...'LMXJVSD','','','',...Array.from({length:30},(_,i)=>i+1)].map(x=>x===3?'<mark>3</mark>':'<span>'+x+'</span>').join('')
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
