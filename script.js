(()=>{
const d=document,R=d.documentElement,$=(s,r=d)=>[...r.querySelectorAll(s)],js=R.classList.contains('js');
/* headline letters rise one by one */
if(js)$('.hero-identity h1,.art-hero h1').forEach(h=>{
 h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());let i=0;
 [...h.childNodes].forEach(c=>{if(c.nodeType!==3)return;const f=d.createDocumentFragment();
  c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(' ');return}
   const w=d.createElement('span');w.className='wd';
   [...t].forEach(x=>{const s=d.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.textContent=x;s.style.animationDelay=(.15+i++*.045)+'s';w.append(s)});f.append(w)});
  c.replaceWith(f)})});
/* about: split words */
const ap=d.querySelector('.about p');let ws=[];
if(ap&&js){const sp=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=d.createDocumentFragment();
 c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const s=d.createElement('span');s.className='w';s.textContent=t;f.append(s)});c.replaceWith(f)}else sp(c)});sp(ap);ws=$('.w',ap)}
/* each section / item gets its own entrance, and replays both ways */
const items={flip:'.info-card',burst:'.achievement',line:'.info-card',rise:'input,textarea,button',pop2:'.footer-icons li'};
[['.about','words'],['.services','flip'],['.achievements','burst'],['.testimonial-section','curtain'],['.resume','line'],['#form-box','rise'],['footer','pop2']].forEach(([s,t])=>{
 const e=d.querySelector(s);if(!e)return;e.dataset.fx=t;
 if(items[t])$(items[t],e).forEach((x,i)=>{x.classList.add('it');x.style.setProperty('--d',(i%3)*.12+'s');x.style.setProperty('--r',(i%2?-70:70)+'deg');x.style.setProperty('--x',(i%2?80:-80)+'px')})});
let cid=0;const zero=c=>{c.dataset.run=0;c.textContent='0'+(c.dataset.suffix||'')};
const count=c=>{const t=+c.dataset.target,s=c.dataset.suffix||'',t0=performance.now(),k=c.dataset.run=++cid;
 const f=n=>{if(c.dataset.run!=k)return;const p=Math.min((n-t0)/2600,1);c.textContent=Math.round(t*(1-Math.pow(1-p,4)))+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target,on=e.isIntersecting;t.classList.toggle('in',on);
 const c=t.matches('.achievement')&&t.querySelector('.counter');if(c)on?count(c):zero(c)}),{rootMargin:'0px 0px -15% 0px'});
$('[data-fx],.it,.article .rv').forEach(e=>io.observe(e));
/* scroll-linked work (variables set on small elements only, to keep phones smooth) */
let tk=0,snk=()=>{};const hero=d.querySelector('.hero'),pg=d.getElementById('pg'),grid=d.querySelector('.resume .card-grid');
const upd=()=>{tk=0;const y=scrollY,vh=innerHeight;
 if(ws.length){const r=ap.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35))),n=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n))}
 if(pg)pg.style.setProperty('--pg',y/Math.max(1,R.scrollHeight-vh));
 if(hero&&y<vh*1.5)hero.style.setProperty('--sy',y);
 if(grid&&js){const r=grid.getBoundingClientRect();grid.style.setProperty('--lp',Math.min(1,Math.max(0,(vh*.8-r.top)/r.height)))}
 try{snk()}catch(e){}};
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});upd();
/* menu */
const nl=d.querySelector('.nav-links'),mm=d.getElementById('mobile-menu'),close=()=>{nl&&nl.classList.remove('active');mm&&mm.classList.remove('active')};
mm&&mm.addEventListener('click',()=>{nl.classList.toggle('active');mm.classList.toggle('active')});
$('.nav-links a').forEach(a=>a.addEventListener('click',close));
addEventListener('scroll',()=>{nl&&nl.classList.contains('active')&&close()},{passive:true});
/* testimonial slider */
let cs=0,iv=null;const T=$('.testimonial'),C=d.getElementById('testimonialContainer');
const show=()=>{if(C&&T[0])C.style.transform=`translateX(-${cs*T[0].offsetWidth}px)`};
window.nextSlide=()=>{cs=(cs+1)%T.length;show()};window.prevSlide=()=>{cs=(cs-1+T.length)%T.length;show()};
window.pauseSlider=()=>{clearInterval(iv);iv=null};window.resumeSlider=()=>{if(!iv)iv=setInterval(window.nextSlide,5000)};
if(C){resumeSlider();addEventListener('resize',show)}
/* code rain */
if(js){const cv=d.createElement('canvas');cv.id='rain';d.body.prepend(cv);const x=cv.getContext('2d'),ch='01{}<>/;$#ABCDEF',fs=16;let dr=[];
 const sz=()=>{cv.width=innerWidth;cv.height=innerHeight;dr=Array.from({length:Math.ceil(cv.width/fs)},()=>Math.random()*-50)};sz();addEventListener('resize',sz);
 let last=0;const tick=t=>{requestAnimationFrame(tick);if(t-last<70||d.hidden)return;last=t;x.fillStyle='rgba(10,10,13,.12)';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#ff9800';x.font=fs+'px monospace';
  dr.forEach((y,i)=>{x.fillText(ch[Math.random()*ch.length|0],i*fs,y*fs);dr[i]=y*fs>cv.height&&Math.random()>.975?0:y+1})};requestAnimationFrame(tick)}
/* snake: a glowing body that winds down the screen as you scroll (fixed layer = cheap on phones) */
if(js){const NS='http://www.w3.org/2000/svg',sv=d.createElementNS(NS,'svg'),g=d.createElementNS(NS,'g'),pa=d.createElementNS(NS,'path'),hd=d.createElementNS(NS,'circle');sv.id='snake';hd.setAttribute('r',7);g.append(pa,hd);sv.append(g);d.body.append(sv);let L=1,T0=600;
 snk=()=>{const p=Math.min(1,scrollY/Math.max(1,R.scrollHeight-innerHeight)),h=L*p;pa.style.strokeDashoffset=T0-h;const q=pa.getPointAtLength(h);hd.setAttribute('cx',q.x);hd.setAttribute('cy',q.y);g.setAttribute('transform','translate(0 '+(-scrollY)+')')};
 const build=()=>{const H=R.scrollHeight,W=innerWidth,n=Math.max(4,Math.round(H/420));let px=W*.5,y0=0,t='M'+px+' 0';
  for(let i=1;i<=n;i++){const y=H*i/n,x=i%2?W*.92:W*.08,m=(y0+y)/2;t+=' C'+px+' '+m+' '+x+' '+m+' '+x+' '+y;px=x;y0=y}
  pa.setAttribute('d',t);L=pa.getTotalLength();T0=Math.max(500,innerHeight*1.2);pa.style.strokeDasharray=T0+' '+(L+T0);try{snk()}catch(e){}};
 new ResizeObserver(build).observe(d.body)}
})();
