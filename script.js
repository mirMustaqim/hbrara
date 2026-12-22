// Personalize the last page here.
const wish = 'Happy birthday, my love!\n\nIf I could turn every page of every universe, I’d still pick the one where I get to sit next to you.\n\nI love you. ♥'
const pages=[
 ['Two little bunnies','#bce2fb','#acce87','bunny','☀','☁'],
 ['Two mountains, side by side','#fff2e7','#f7da83','hill','✈','♡'],
 ['Two curious cats','#efcfb8','#b9ddec','cat','✦','☾'],
 ['One scarf for two','#cce0f5','#f4faff','snow','❄','❄'],
 ['A kiss in pink','#ffc3d8','#f19abd','bear','♡','♥'],
 ['Even among the stars','#282449','#ac9cdb','planet','✧','★'],
 ['Your birthday wish','#fff','#fff','note']]
const $=id=>document.getElementById(id)
const ctx=document.querySelector('canvas').getContext('2d')
for(let i=0;i<115000;i++){
ctx.fillStyle=Math.random()<.5?'#fff9':'#11274a90'
ctx.fillRect(Math.random()*800,Math.random()*550,2,2)}
function animal(type,right){
let color=right?'#fff7e9':'#e1a376'
let ears=''
if(type==='bunny')ears='<ellipse cx="-29" cy="-65" rx="16" ry="48"/><ellipse cx="25" cy="-65" rx="16" ry="48"/>'
if(type==='cat')ears='<path d="M-56 -10L-60 -78 -10 -45H10L60 -78 56 -10Z"/>'
if(type==='bear')ears='<circle cx="-47" cy="-40" r="21"/><circle cx="47" cy="-40" r="21"/>'
if(type==='snow')color='#fff'
if(type==='planet')color=right?'#92cce7':'#ffac75'
return `<g transform="translate(${right?263:137} 209) scale(${right?-1:1} 1)" stroke="#462f40" stroke-width="3.5" stroke-linejoin="round" fill="${color}">
${type==='hill'?'<path fill="#fffaf1" d="M-85 80 Q-92 78 -85 62L-14 -62Q0 -85 15 -60L78 80Z"/>':`
<ellipse cy="52" rx="49" ry="48"/>${ears}<ellipse rx="65" ry="56"/>
${type==='snow'?'<rect x="-48" y="40" width="96" height="20" rx="9" fill="#de537b"/>':''}
${type==='planet'?'<path d="M-60 -22Q-125 -8 0 30T60 3Q146 52 0 42T-60 -22" fill="#ffe894"/>':''}
<ellipse cx="38" cy="62" rx="27" ry="13" transform="rotate(-15 38 62)"/>`}
<g transform="translate(${type==='hill'?0:18} 0)">
<ellipse cx="-19" rx="4" ry="6" fill="#352237"/><ellipse cx="19" rx="4" ry="6" fill="#352237"/>
<path d="M-9 10Q0 23 9 10" fill="none"/>
<g stroke="none" fill="#f28992"><ellipse cx="-29" cy="12" rx="10" ry="5"/><ellipse cx="29" cy="12" rx="10" ry="5"/></g></g></g>`
}
let index=0
function show(n){
index=n
const data=pages[n-1],last=n===pages.length
$('stage').classList.toggle('open',!!n)
$('back').hidden=!n
$('action').textContent=!n?'Open your gift  →':last?'Read again  ↻':'Turn the page  →'
$('stage').ariaLabel=$('action').textContent
document.querySelector('footer').textContent=n? n+' / '+pages.length:'Made with love'
if(!n)return
const [title,sky,ground,type,a,b]=data
$('spread').style.cssText='--sky:'+sky+';--ground:'+ground
$('caption').textContent=title
$('note').textContent=last?wish:''
$('scene').innerHTML=`<defs><filter id="paper" x="-30%" y="-40%" width="160%" height="200%"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="edge"/><feFlood flood-color="white"/><feComposite in2="edge" operator="in"/><feDropShadow dx="1" dy="6" stdDeviation="4" flood-opacity=".23"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<text x="30" y="82" font-size="58" fill="#ed9a45">${a}</text><text x="290" y="100" font-size="68" fill="white">${b}</text>
<path d="M0 130 Q120 25 200 100 T400 117" stroke="#a97585" stroke-width="2" stroke-dasharray="6 7" fill="none"/>
<ellipse cx="200" cy="302" rx="149" ry="12" fill="#43294722"/>
<g id="pair" filter="url(#paper)"><text x="181" y="103" font-size="46" fill="#e84a70">♥</text>${animal(type,false)+animal(type,true)}</g>`
for(const part of [$('floor'),$('scene'),$('caption')]){
  part.getAnimations().forEach(animation=>animation.cancel())
}
if(!last && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const turnMs = 430
  const rise = $('pair').getAnimations()[0]
  if(rise) rise.effect.updateTiming({delay:turnMs})
  $('floor').animate([{transform:'rotateX(137deg)'},{transform:'rotateX(55deg)'}],
    {duration:turnMs,easing:'ease-out'})
  // Keep the next caption hidden until the paper lands, then match the cutout fade.
  const reveal = {delay:turnMs,duration:rise?.effect.getTiming().duration || 560,
    easing:'linear',fill:'backwards'}
  $('caption').animate([{opacity:0,offset:0},{opacity:0,offset:.1,easing:"ease"},
    {opacity:1,offset:.4},{opacity:1,offset:1}],reveal)
  $('scene').animate([{opacity:0},{opacity:1}],{delay:turnMs,duration:100,fill:'backwards'})
}
}
$('stage').onclick=$('action').onclick=()=>show((index+1)%(pages.length+1))
$('back').onclick=()=>show(Math.max(0,index-1))
onkeydown=e=>{if(e.key==='ArrowRight')$('action').click();if(e.key==='ArrowLeft')$('back').click()}

// Subtle parallax when viewing the book with a mouse.
const stage = $('stage')
function tilt(x,y){
  stage.style.setProperty('--yaw', x * 8 + 'deg')
  stage.style.setProperty('--pitch', -y * 6 + 'deg')
}
stage.addEventListener('pointermove', event=>{
  if(event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = stage.getBoundingClientRect()
  tilt((event.clientX-rect.left)/rect.width-.5,(event.clientY-rect.top)/rect.height-.5)
})
stage.addEventListener('pointerleave',()=>tilt(0,0))
