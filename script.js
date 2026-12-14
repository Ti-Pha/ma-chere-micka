'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const memories=[['12','Mai 2025'],['13','Mai 2025'],['14','Juin 2025'],['15','Juin 2025'],['16','Juillet 2025'],['17','Octobre 2025'],['18','Octobre 2025'],['19','Mars 2026'],['20','Septembre 2026']];
const funny=[['01','Le regard qui dit tout.'],['02','Plot twist.'],['03','Sans commentaire.'],['04','En mode pause.'],['05',"L'air sérieux."],['06','Deux secondes plus tard...'],['07','Le dossier complet.']];
const path=id=>`assets/p${id}.webp`;
function fill(container,items,cls){items.forEach(([id,caption],i)=>{const fig=document.createElement('figure');fig.className=cls;const btn=document.createElement('button');btn.className='photo';btn.dataset.img=id;btn.setAttribute('aria-label',`Agrandir la photo ${i+1} : ${caption}`);const img=new Image();img.src=path(id);img.alt=caption;img.loading='lazy';btn.append(img);const cap=document.createElement('figcaption');cap.textContent=caption;fig.append(btn,cap);container.append(fig);});}
fill($('#album-track'),memories,'album-card');fill($('#fun-grid'),funny,'fun-card');
if('IntersectionObserver' in window&&!reduced){document.documentElement.classList.add('js');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.1});$$('.reveal').forEach(e=>obs.observe(e));}
const progress=()=>{const max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.width=`${max>0?Math.min(100,scrollY/max*100):0}%`};addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
const track=$('#album-track');function scrollAlbum(direction){const card=track.firstElementChild;track.scrollBy({left:direction*(card.getBoundingClientRect().width+18),behavior:reduced?'instant':'smooth'});}
$('#prev').onclick=()=>scrollAlbum(-1);$('#next').onclick=()=>scrollAlbum(1);function count(){const cards=[...track.children];const position=track.scrollLeft;let i=cards.reduce((best,el,n)=>Math.abs(el.offsetLeft-cards[0].offsetLeft-position)<Math.abs(cards[best].offsetLeft-cards[0].offsetLeft-position)?n:best,0);$('#album-count').textContent=`${String(i+1).padStart(2,'0')} / 09`;$('#prev').disabled=position<2;$('#next').disabled=position>=track.scrollWidth-track.clientWidth-2;}track.addEventListener('scroll',count,{passive:true});addEventListener('resize',count);count();
$('#fun-toggle').onclick=()=>{const content=$('#fun-content'),open=content.hidden;content.hidden=!open;$('#fun-toggle').setAttribute('aria-expanded',String(open));$('#fun-toggle').innerHTML=open?'Refermer les archives <span>−</span>':'Ouvrir les archives <span>✦</span>';progress();};
$('#open-letter').onclick=()=>{const content=$('#letter-content');if(content.hidden){content.hidden=false;$('#open-letter').classList.add('open');$('#open-letter').setAttribute('aria-expanded','true');$('.envelope-label').textContent='Une lettre pour toi';content.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});}else{content.hidden=true;$('#open-letter').classList.remove('open');$('#open-letter').setAttribute('aria-expanded','false');$('.envelope-label').textContent='Pour Rebecca · À ouvrir';}progress();};
const birthdayPortraits=['21','23','22','24','25'];
const previousPortraits=['10','11','08','09'];
let current=[],index=0;const dialog=$('#lightbox');function showPhoto(){const id=current[index];$('#light-img').src=path(id);$('#light-count').textContent=`${index+1} / ${current.length}`;}
document.addEventListener('click',e=>{const btn=e.target.closest('[data-img]');if(!btn)return;const id=btn.dataset.img;current=funny.some(x=>x[0]===id)?funny.map(x=>x[0]):memories.some(x=>x[0]===id)?memories.map(x=>x[0]):birthdayPortraits.includes(id)?birthdayPortraits:previousPortraits;index=current.indexOf(id);showPhoto();dialog.showModal();});function step(n){index=(index+n+current.length)%current.length;showPhoto();}$('#light-prev').onclick=()=>step(-1);$('#light-next').onclick=()=>step(1);$('#close-lightbox').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
// Finale florale : sprites dessines une seule fois, puis animes sur le canvas.
function floralSprite(type, palette) {
  const sprite=document.createElement('canvas');sprite.width=sprite.height=128;
  const g=sprite.getContext('2d');g.translate(64,64);
  const [light,mid,dark]=palette;
  function petal(angle, radius, width, length, a,b,c) {
    g.save();g.rotate(angle);g.translate(0,-radius);
    const grad=g.createLinearGradient(0,-length,0,length*.25);
    grad.addColorStop(0,a);grad.addColorStop(.55,b);grad.addColorStop(1,c);
    g.fillStyle=grad;g.beginPath();g.moveTo(0,length*.25);
    g.bezierCurveTo(-width,length*.05,-width*1.1,-length*.85,-width*.25,-length);
    g.bezierCurveTo(width*.55,-length*1.15,width*1.15,-length*.65,width*.75,-length*.15);
    g.quadraticCurveTo(width*.4,length*.15,0,length*.25);g.fill();g.restore();
  }
  if(type==='petal') {
    petal(.25,-10,29,44,light,mid,dark);
  } else if(type==='rose') {
    for(let ring=0;ring<3;ring++) {
      const n=[8,6,4][ring],r=[15,9,3][ring],length=[36,27,17][ring],width=[21,17,11][ring];
      for(let i=0;i<n;i++)petal(i*Math.PI*2/n+ring*.55,r,width,length,light,mid,dark);
    }
    petal(.8,0,8,11,light,mid,dark);
  } else {
    for(let i=0;i<5;i++)petal(i*Math.PI*2/5,9,23,38,light,mid,dark);
    g.fillStyle='#b98b4b';g.beginPath();g.arc(0,0,9,0,Math.PI*2);g.fill();
    for(let i=0;i<11;i++){const a=i*2.4,r=3+(i%3)*2;g.fillStyle=i%2?'#f8e1a6':'#d6a451';g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,1.6,0,Math.PI*2);g.fill();}
  }
  return sprite;
}
const floralSprites=[
  floralSprite('rose',['#f8d7df','#d88a9c','#873b54']),
  floralSprite('rose',['#f9ead5','#e9bcaa','#a9686b']),
  floralSprite('blossom',['#fff9ea','#f3e2cf','#c9a78c']),
  floralSprite('blossom',['#fce6ee','#edb3c4','#b66982']),
  floralSprite('petal',['#ffe4eb','#df94a8','#a9516b']),
  floralSprite('petal',['#fff6e5','#edd5b5','#c29a76'])
];
let animation=0;
const flowerCanvas=$('#sparkles');
const flowerCtx=flowerCanvas.getContext('2d');
function stopFlowers(){cancelAnimationFrame(animation);animation=0;if(flowerCtx)flowerCtx.clearRect(0,0,flowerCanvas.width,flowerCanvas.height);}
$('#celebrate').onclick=()=>{
  $('#wish').hidden=false;
  stopFlowers();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!flowerCtx)return;
  const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
  flowerCanvas.width=Math.round(w*dpr);flowerCanvas.height=Math.round(h*dpr);
  const count=w<600?65:115;
  const flowers=Array.from({length:count},(_,i)=>{
    const kind=i%floralSprites.length;
    return {sprite:floralSprites[kind],x:Math.random()*w,delay:Math.random()*3100,
      duration:4200+Math.random()*2600,size:(kind<4?28:17)+Math.random()*(kind<4?30:20),
      phase:Math.random()*Math.PI*2,spin:(Math.random()-.5)*1.7,drift:18+Math.random()*43};
  });
  const start=performance.now();
  function frame(now){
    const elapsed=now-start;flowerCtx.setTransform(dpr,0,0,dpr,0,0);flowerCtx.clearRect(0,0,w,h);
    let active=false;
    for(const p of flowers){
      const t=elapsed-p.delay;
      if(t>=p.duration)continue;active=true;if(t<0)continue;
      const f=t/p.duration,sec=t/1000;
      const y=-p.size+(h+2*p.size)*f;
      const x=p.x+Math.sin(p.phase+sec*1.35)*p.drift;
      flowerCtx.save();flowerCtx.translate(x,y);flowerCtx.rotate(p.phase+p.spin*sec);
      flowerCtx.scale(.65+.35*Math.abs(Math.cos(p.phase+sec*1.2)),1);
      flowerCtx.globalAlpha=Math.min(1,t/200,(p.duration-t)/350)*.96;
      flowerCtx.drawImage(p.sprite,-p.size/2,-p.size/2,p.size,p.size);flowerCtx.restore();
    }
    if(active)animation=requestAnimationFrame(frame);else stopFlowers();
  }
  animation=requestAnimationFrame(frame);
};
addEventListener('resize',stopFlowers,{passive:true});

const music=$('#music'),soundBtn=$('#sound-toggle'),gate=$('#gate');
music.volume=.7;
function setSound(on){soundBtn.setAttribute('aria-pressed',String(on));soundBtn.setAttribute('aria-label',on?'Couper la musique':'Remettre la musique');}
function playMusic(){music.play().then(()=>setSound(true)).catch(()=>setSound(false));}
const dust=$('.gate-dust');
if(dust&&!reduced)for(let n=0;n<28;n++){const d=document.createElement('i'),r=Math.random;d.style.cssText=`--x:${r()*100}%;--s:${1.5+r()*2.5}px;--d:${9+r()*10}s;--w:${-r()*14}s;--o:${.25+r()*.55};--dx:${(r()-.5)*120}px`;dust.append(d);}
$('#gate-open').onclick=e=>{
  playMusic();
  soundBtn.hidden=false;
  $('#gate-open').disabled=true;
  if(reduced){gate.hidden=true;document.body.classList.remove('gated');}
  else{gate.classList.add('out');setTimeout(()=>document.body.classList.remove('gated'),650);setTimeout(()=>{gate.hidden=true},1700);}
  if(e.detail===0)$('#accueil .button').focus({preventScroll:true});
};
soundBtn.onclick=()=>{if(music.paused){if(music.ended)music.currentTime=0;playMusic();}else{music.pause();setSound(false);}};
music.addEventListener('ended',()=>setSound(false));
$('#celebrate').addEventListener('click',()=>{if(music.ended){music.currentTime=0;playMusic();}});
