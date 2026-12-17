(()=>{
const WA='5581995393570',root=document.documentElement,$=s=>document.querySelector(s);
document.querySelectorAll('.wa').forEach(a=>{a.href=`https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.msg)}`;a.target='_blank';a.rel='noopener'});

/* abertura: as lentes crescem com o scroll e o mundo ganha foco */
const cv=$('#lens'),sec=$('.focus'),A=$('.say.a'),B=$('.say.b');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||innerHeight<=520;
const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
const clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>v*v*(3-2*v);
if(!still&&cv.getContext){
  Promise.all([load('assets/hero.webp'),load('assets/hero-blur.webp')]).then(([sharp,soft])=>{
    const x=cv.getContext('2d');let W,H,d,cur=0,goal=0,raf=0;
    root.classList.add('anim');
    const cover=img=>{const s=Math.max(W/img.width,H/img.height),w=img.width*s,h=img.height*s;x.drawImage(img,(W-w)/2,(H-h)/2,w,h)};
    /* uma lente, em unidades onde a largura = 100 */
    const lensPath=(p,cx,cy,w,m)=>{const k=w/100,X=v=>cx+(v-50)*k*m,Y=v=>cy+(v-37)*k;
      p.moveTo(X(4),Y(14));p.bezierCurveTo(X(10),Y(0),X(80),Y(-2),X(96),Y(9));
      p.bezierCurveTo(X(104),Y(16),X(90),Y(66),X(70),Y(72));p.bezierCurveTo(X(52),Y(78),X(22),Y(76),X(14),Y(62));
      p.bezierCurveTo(X(6),Y(48),X(-1),Y(24),X(4),Y(14));p.closePath()};
    function draw(p){
      const wide=W>H*1.1,grow=ease(clamp((p-.08)/.74));
      const base=wide?Math.min(W*.2,H*.4):W*.4, w=base*(1+grow*grow*9);
      const cx=wide?W*(.72-.22*grow):W*.5, cy=wide?H*.47:H*(.28+.2*grow), off=w*.57;
      x.clearRect(0,0,W,H);cover(soft);
      x.fillStyle='rgba(211,18,28,'+(.2*(1-grow))+')';x.fillRect(0,0,W,H);
      const L=new Path2D;lensPath(L,cx-off,cy,w,1);lensPath(L,cx+off,cy,w,-1);
      x.save();x.clip(L);cover(sharp);x.restore();
      if(p>.86){x.globalAlpha=ease(clamp((p-.86)/.08));cover(sharp);x.globalAlpha=1}
      const fade=1-clamp((p-.48)/.2);
      if(fade>0){x.globalAlpha=fade;x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';x.lineWidth=Math.max(7*d,w*.055);x.stroke(L);
        x.beginPath();x.moveTo(cx-off+w*.47,cy-w*.2);x.quadraticCurveTo(cx,cy-w*.31,cx+off-w*.47,cy-w*.2);
        x.moveTo(cx-off-w*.48,cy-w*.23);x.lineTo(cx-off-w*.68,cy-w*.3);
        x.moveTo(cx+off+w*.48,cy-w*.23);x.lineTo(cx+off+w*.68,cy-w*.3);x.stroke();x.globalAlpha=1}
      const oa=1-clamp((p-.16)/.2),ob=clamp((p-.8)/.12),s=sec.style;
      s.setProperty('--oa',oa);s.setProperty('--ya',(-40*(1-oa))+'px');s.setProperty('--ob',ob);
      s.setProperty('--sh',Math.max(oa,0));s.setProperty('--p',clamp(p/.86));
      A.classList.toggle('off',oa<.02);B.classList.toggle('on',ob>.02);
    }
    const read=()=>{const r=sec.getBoundingClientRect(),t=r.height-cv.clientHeight;goal=t>0?clamp(-r.top/t):0};
    const tick=()=>{cur+=(goal-cur)*.14;if(Math.abs(goal-cur)<.001)cur=goal;draw(cur);raf=cur===goal?0:requestAnimationFrame(tick)};
    const kick=()=>{read();if(!raf)raf=requestAnimationFrame(tick)};
    const size=()=>{d=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.round(cv.clientWidth*d);H=cv.height=Math.round(cv.clientHeight*d);read();draw(cur)};
    addEventListener('scroll',kick,{passive:true});addEventListener('resize',size);
    size();read();cur=goal;draw(cur);
  }).catch(()=>root.classList.remove('anim'));
}

/* lente sobre as letras */
const board=$('#board'),range=$('#lx');
const place=(x,y)=>{board.style.setProperty('--x',x+'%');board.style.setProperty('--y',y+'%')};
range.addEventListener('input',()=>place(+range.value,20+range.value*.6));
const move=e=>{const r=board.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width)*100,y=clamp((e.clientY-r.top)/r.height)*100;place(x,y);range.value=x};
board.addEventListener('pointermove',move);board.addEventListener('pointerdown',move);

if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.item .txt,.clientes li,.gtext,.try,.info').forEach(el=>{el.classList.add('rv');io.observe(el)});
  const f=$('.float'),seen=new Set;
  const fo=new IntersectionObserver(es=>{es.forEach(e=>seen[e.isIntersecting?'add':'delete'](e.target));f.classList.toggle('hide',seen.size>0)},{threshold:.15});
  fo.observe(sec);fo.observe($('.loja'));
}
})();
