const cut=one('.screen video'),scrub=one('.track input'),pp=one('.toggle'),scr=one('.screen')
const pause=()=>cut.paused?cut.play().catch(()=>{}):cut.pause()
scr.onclick=pp.onclick=pause
function sync(){
 pp.textContent=cut.paused?'▶':'Ⅱ'
 pp.ariaLabel=scr.ariaLabel=cut.paused?'Play':'Pause'
}
cut.onplay=cut.onpause=sync
function clock(){
 const t=cut.currentTime,fmt=v=>String(Math.floor(v)).padStart(2,'0')
 scrub.value=t*1000
 one('.track').style.setProperty('--pos',t/9*100+'%')
 one('.code').textContent='00:'+fmt(t)+':'+fmt((t%1)*30)
 one('.full span').textContent=t<3?'AirPods Max':t<6?'cicora.ai':'Seedance'
}
scrub.oninput=()=>{cut.pause();cut.currentTime=scrub.value/1000;clock()}
cut.ontimeupdate=clock
one('.full').onclick=()=>one('[data-film="'+(cut.currentTime<3?'air':cut.currentTime<6?'w4':'w2')+'"]').click()
let restart=false
new MutationObserver(()=>{if(dlg.open){restart=!cut.paused;cut.pause()}else if(restart)cut.play().catch(()=>{})}).observe(dlg,{attributes:true,attributeFilter:['open']})
sync();if(!reduce.matches)cut.play().catch(sync)
