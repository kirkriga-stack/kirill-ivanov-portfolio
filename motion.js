const one=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)'),hero=one('.hero')
function progress(){
 const y=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 one('header').style.setProperty('--scroll',y)
 let active=y>.985?2:one('#faq').getBoundingClientRect().top<innerHeight*.45?1:one('#work').getBoundingClientRect().top<innerHeight*.45?0:-1
 all('nav a').forEach((a,i)=>a.classList.toggle('active',i===active))
}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('fadein');observer.unobserve(e.target)}}),{threshold:.12})
all('article,#work h2,#faq h2,details,footer h2').forEach(x=>observer.observe(x))
all('article').forEach((article,i)=>{
 const b=article.querySelector('button'),clip=document.createElement('video')
 clip.muted=true;clip.playsInline=true;clip.loop=true;clip.preload='none';b.insertBefore(clip,b.querySelector('span'))
 clip.ontimeupdate=()=>b.style.setProperty('--time',clip.currentTime/clip.duration||0)
 b.onpointerenter=async e=>{if(e.pointerType!=='mouse'||reduce.matches)return;if(!clip.src)clip.src='media/'+b.dataset.film+'.mp4';try{await clip.play();if(!clip.paused)b.classList.add('preview')}catch{}}
 b.onpointerleave=()=>{clip.pause();b.classList.remove('preview');b.style.setProperty('--time',0)}
 b.addEventListener('click',b.onpointerleave)
})
one('.copy').onclick=async function(){try{await navigator.clipboard.writeText('tefitsk@gmail.com');this.textContent=document.documentElement.lang==='ru'?'Скопировано ✓':'Copied ✓'}catch{const r=document.createRange();r.selectNodeContents(one('footer a'));getSelection().removeAllRanges();getSelection().addRange(r);this.textContent='Ctrl + C'}setTimeout(()=>this.textContent=this.dataset.t.split('|')[+(document.documentElement.lang==='ru')],1800)}
all('.filters button').forEach((b,i)=>b.onclick=()=>{all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('article').forEach((a,j)=>{a.hidden=i!==0&&!a.classList.contains(i===1?'wide':'tall');if(!a.hidden&&!reduce.matches)a.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420})});progress()})
one('.mode').onclick=()=>{one('.mode').textContent=document.documentElement.classList.toggle('light')?'☾':'☼'}
let audioCtx
one('.sound').onclick=function(){this.setAttribute('aria-pressed',this.getAttribute('aria-pressed')!=='true')}
document.addEventListener('click',e=>{if(!e.target.closest('button,a,summary')||one('.sound').getAttribute('aria-pressed')!=='true')return;audioCtx??=new AudioContext();let a=audioCtx,o=a.createOscillator(),gain=a.createGain();o.connect(gain);gain.connect(a.destination);o.frequency.value=690;gain.gain.value=.032;gain.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.06);o.start();o.stop(a.currentTime+.07)})
const rail=one('.filters')
function moveLine(){const b=rail.querySelector('[aria-pressed=true]');rail.style.setProperty('--line',b.offsetWidth+'px');rail.style.setProperty('--offset',b.offsetLeft+'px')}
rail.addEventListener('click',moveLine)
all('.filters button,.lang button').forEach(b=>new ResizeObserver(moveLine).observe(b))
addEventListener('resize',moveLine);document.fonts.ready.then(moveLine);moveLine()
