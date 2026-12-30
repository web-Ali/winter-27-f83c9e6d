const $ = s => document.querySelector(s)
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const audio = new Audio('song.mp3')
audio.volume=.45
audio.currentTime=15
let started=false
function play(){audio.play().catch(()=>{$('#music').hidden=false})}
audio.onplaying=()=>{started=true;$('#music').textContent='Ⅱ';$('#music').ariaLabel='Пауза'}
audio.onpause=()=>{$('#music').textContent='♫';$('#music').ariaLabel='Включить музыку'}
audio.onended=()=>{audio.currentTime=15;play()}
$('#music').onclick=()=>audio.paused?play():audio.pause()

const charms=[
 ['Forever',21,16,8,38,12,19],['Together',74,12,8,59,8,18],
 ['Happiness',92,33,10,78,18,21],['Always',6,54,8,13,65,18],
 ['Love',18,44,7,86,64,17],['You & Me',80,47,9,49,69,19],
 ['Dreams',35,8,6],['My heart',96,15,7]
]
charms.forEach(([word,x,y,size,mx,my,ms],i)=>{
 const b=document.createElement('button')
 b.className='charm'
 b.style.cssText='--x:'+x+'%;--y:'+y+'%;--size:min('+size+'vw,'+size*1.65+'vh);--mx:'+mx+'%;--my:'+my+'%;--ms:'+ms+'vw;--delay:-'+i*1.3+'s'
 b.ariaLabel=word
 b.innerHTML=`<svg viewBox="0 0 120 112" aria-hidden="true">
 <defs><radialGradient id="red${i}" cx=".35" cy=".3" r=".7"><stop stop-color="#ff5053"/><stop offset=".55" stop-color="#c00a22"/><stop offset=".88" stop-color="#790218"/><stop offset="1" stop-color="#f44"/></radialGradient></defs>
 <g stroke="#ffdb85" fill="#b67624"><circle cx="60" cy="7" r="5" fill="none" stroke-width="2"/><rect x="52" y="12" width="16" height="15" rx="3"/><path d="M56 14v10m4-10v10m4-10v10"/></g>
 <path d="M60 106C47 96 4 69 4 40C4 10 41 2 60 26C79 2 116 10 116 40C116 69 73 96 60 106Z" stroke="#ffd889" stroke-width="1.6" fill="url(#red${i})"/>
 <path d="M14 39Q18 19 37 21" fill="none" stroke="#ffead5" stroke-width="4" opacity=".66" stroke-linecap="round"/>
 <path fill="#ffdd94" d="M60 73l2 7 6 2-6 2-2 7-2-7-6-2 6-2zM91 24l2 6 5 2-5 1-2 6-2-6-5-1 5-2z"/>
 <text x="60" y="60" text-anchor="middle" transform="rotate(-7 60 55)">${word}</text></svg>`
 b.onclick=()=>{const r=b.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,false)}
 $('#hearts').append(b)
})

const photos=[
 [8,'Хочу ещё тысячу таких прогулок с тобой.','На скамейке в парке','84%'],
 [7,'А вот так ты смотришь, когда я уже попал в кадр.','Вдвоём у зеркала','50% 25%'],
 [6,'Два кофе с собой. А тебя бы я забрал навсегда.','Два стаканчика кофе','50% 39%'],
 [2,'Самая серьёзная пара в городе.','Серьёзные лица в зеркале','50% 0%'],
 [3,'Ладно, не самая.','Амина показывает большой палец'],
 [4,'Люблю, как ты улыбаешься краешками губ.','У витрины вечером','50% 14%'],
 [1,'С тобой я бы ещё один круг по парку прошёл. Даже в мороз.','В заснеженном парке'],
 [5,'Смотрю на нас и думаю…','Вместе в тёплом свете','50% 18%']
]
let index=0, swipe
const story=$('#story'),gallery=$('#gallery'),figure=$('figure')
function show(id){
 for(const el of [$('#letter'),gallery,$('#mirror'),$('#final')])el.hidden=el.id!==id
 story.scrollTop=0
}
$('#open').onclick=()=>{
 if(!started)play()
 $('#music').hidden=false
 document.body.classList.add('reading')
 $('main').inert=$('#hearts').inert=true
 story.hidden=false
 show('letter')
 $('#close').focus({preventScroll:true})
 const preload=new Image()
 preload.src='8.jpg'
}
function home(){
 story.hidden=true
 document.body.classList.remove('reading')
 $('main').inert=$('#hearts').inert=false
 $('#open').focus({preventScroll:true})
}
$('#close').onclick=$('#again').onclick=home
function slide(n){
 if(n<0)return show('letter')
 if(n>=photos.length){
 show('mirror');freeze();return
 }
 const direction=n>=index?1:-1
 index=n
 const [file,text,alt,pos]=photos[n]
 $('#photo').src=file+'.jpg'
 $('#photo').alt=alt
 $('#photo').style.objectPosition=pos||'center'
 $('figcaption').textContent=text
 $('output').textContent='0'+(n+1)+' / 08'
 const last=n===photos.length-1
 $('#next').classList.toggle('last',last)
 $('#next').textContent=last?'А дальше?':'›'
 if(!reduced)figure.animate([{transform:'translateX('+direction*55+'px) rotate('+direction*9+'deg)',opacity:0},{transform:'rotate(-1deg)',opacity:1}],{duration:420,easing:'ease-out'})
 if(!last){const preload=new Image();preload.src=photos[n+1][0]+'.jpg'}
}
$('#album').onclick=()=>{show('gallery');slide(0)}
$('#prev').onclick=()=>slide(index-1)
$('#next').onclick=()=>slide(index+1)
figure.onpointerdown=e=>{swipe=e.clientX;figure.setPointerCapture(e.pointerId)}
figure.onpointerup=e=>{
 const dx=e.clientX-swipe
 if(Math.abs(dx)>35)slide(index-Math.sign(dx))
}
document.onkeydown=e=>{
 if(story.hidden)return
 if(e.key==='Escape')home()
 if(!gallery.hidden&&['ArrowRight','ArrowLeft'].includes(e.key))slide(index+(e.key==='ArrowRight'?1:-1))
}

const canvas=$('canvas'),ctx=canvas.getContext('2d')
let snow=[],sparks=[],last=0
const rand=Math.random
function resize(){
 const d=Math.min(devicePixelRatio,2)
 canvas.width=innerWidth*d;canvas.height=innerHeight*d
 canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px'
 ctx.scale(d,d)
 snow=Array.from({length:Math.min(250,innerWidth/4)},()=>({x:rand()*innerWidth,y:rand()*innerHeight,r:.45+rand()**3*2.35,a:rand()*6.28}))
}
function burst(x,y,heart){
 if(reduced)return
 for(let i=0;i<90;i++){
 const a=i/90*2*Math.PI,s=heart?Math.min(innerWidth/70,10):rand()*135
 const vx=heart?16*Math.sin(a)**3:Math.sin(a)
 const vy=heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)):Math.cos(a)
 sparks.push({x,y,vx:vx*s,vy:vy*s,t:0,color:['#ffc253','#fff7cc','#ff626d'][i%3]})
 }
}
function dot(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function frame(now){
 const dt=Math.min(.04,(now-last)/1000);last=now
 ctx.clearRect(0,0,innerWidth,innerHeight)
 ctx.fillStyle='#fff'
 for(const f of snow){
 f.y=(f.y+dt*(10+f.r*14))%innerHeight
 f.x=(f.x+innerWidth+dt*9*Math.sin(now*.001+f.a))%innerWidth
 ctx.globalAlpha=.22+.48*f.r/3
 dot(f.x,f.y,f.r)
 }
 ctx.fillStyle='#ffde8a'
 for(let i=0;i<24;i++){
 ctx.globalAlpha=.5+.48*Math.sin(now*.002+i*13)
 const x=(i*137.58%100)*innerWidth/100,y=(i*23.6%61)*innerHeight/100
 ctx.save();ctx.translate(x,y);ctx.rotate(.2)
 for(let j=0;j<2;j++){ctx.beginPath();ctx.ellipse(0,0,.8,4.6,j*Math.PI/2,0,7);ctx.fill()}
 ctx.restore()
 }
 for(const p of sparks){
 p.t+=dt;const k=1-Math.exp(-4*p.t)
 ctx.globalAlpha=Math.max(0,1-p.t*.7);ctx.fillStyle=p.color
 dot(p.x+p.vx*k,p.y+p.vy*k+24*p.t**2,1.8)
 }
 sparks=sparks.filter(p=>p.t<1.43)
 if(!reduced)requestAnimationFrame(frame)
}
resize();frame(0)
window.addEventListener('resize',()=>{resize();if(reduced)frame(0)})


const frost=$('#frost'),ice=frost.getContext('2d',{willReadFrequently:true})
let cleared=false,point
function freeze(){
 cleared=false;point=null
 $('#hint').textContent='Сотри иней с зеркала пальцем'
 $('#reveal').textContent='Открыть сразу'
 frost.classList.remove('clear')
 frost.width=480;frost.height=600
 const g=ice.createLinearGradient(0,0,480,600)
 ;['#6c92bc','#e1f7ff','#95c1de','#deedff','#6295bd'].forEach((c,i)=>g.addColorStop(i/4,c))
 ice.fillStyle=g;ice.fillRect(0,0,480,600)
 ice.fillStyle='#fff8'
 for(let i=0;i<27000;i++)ice.fillRect(rand()*480,rand()*600,rand()*3,rand()*3)
 ice.fillStyle='#fff';ice.textAlign='center'
 for(let i=0;i<45;i++){
 ice.font=(12+rand()*55)+'px serif'
 ice.globalAlpha=rand()*.65
 ice.fillText('❄',rand()*480,rand()*600)
 }
 ice.globalAlpha=1;ice.font='130px Georgia';ice.fillText('♡',240,345)
 ice.globalCompositeOperation='destination-out'
 ice.lineWidth=86;ice.lineCap='round'
}
function reveal(){
 cleared=true;point=null;frost.classList.add('clear')
 $('#hint').textContent='Для тебя, Амина ♥'
 $('#reveal').textContent='А этой весной…'
 const r=frost.getBoundingClientRect()
 burst(r.x+r.width/2,r.y+r.height/2,false)
}
function wipe(e){
 if(cleared||!frost.hasPointerCapture(e.pointerId))return
 const r=frost.getBoundingClientRect(),x=(e.clientX-r.left)*480/r.width,y=(e.clientY-r.top)*600/r.height
 ice.beginPath();ice.moveTo(...(point||[x,y]));ice.lineTo(x,y);ice.stroke();point=[x,y]
 const pixels=ice.getImageData(80,90,320,420).data
 let count=0
 for(let i=3;i<pixels.length;i+=124)if(pixels[i]<100)count++
 if(count>1600)reveal()
}
frost.onpointerdown=e=>{point=null;frost.setPointerCapture(e.pointerId);wipe(e)}
frost.onpointermove=wipe
$('#reveal').onclick=()=>{
 if(!cleared)return reveal()
 show('final')

 for(let j=0;j<7;j++)setTimeout(()=>{
 if(!story.hidden&&!$('#final').hidden)burst(innerWidth*(j%2?.82:.18),innerHeight*(.16+Math.random()*.6),true)
 },j*500)
 return
 }


