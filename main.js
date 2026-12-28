(() => {
  const canvas=document.getElementById('sphere'), ctx=canvas.getContext('2d');
  if(ctx){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, points=Array.from({length:2400},(_,i)=>{const y=1-2*(i+.5)/2400,r=Math.sqrt(1-y*y),a=i*2.39996323;return [Math.cos(a)*r,y,Math.sin(a)*r]});
    let w=0,h=0,angle=.4,px=0,py=0,frame=0,visible=true;
    function draw(){
      if(!w||!h)return;
      ctx.clearRect(0,0,w,h); const cx=w/2,cy=h/2,R=Math.min(w,h)*.315,a=angle+px*.6,b=.24+py*.65,c=Math.cos(a),s=Math.sin(a);
      const glow=ctx.createRadialGradient(cx,cy,R*.1,cx,cy,R*1.45);glow.addColorStop(0,'rgba(175,103,255,.12)');glow.addColorStop(.55,'rgba(97,65,210,.13)');glow.addColorStop(1,'rgba(10,10,22,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
      const projected=points.map(([u,y,v],i)=>{let x=u*c-v*s,z=u*s+v*c,yy=y*Math.cos(b)-z*Math.sin(b),zz=y*Math.sin(b)+z*Math.cos(b),r=R*(1+.045*Math.sin(8*y+angle*2)+.025*Math.sin(i*.1+angle))*(1+zz*.1);return{x:cx+x*r,y:cy+yy*r,z:zz,i}}).sort((a,b)=>a.z-b.z);
      for(const p of projected){ctx.fillStyle='hsla('+ (245+53*Math.sin(p.i*.01+angle*.4))+',88%,'+(68+(p.z+1)*10)+'%,'+(.16+(p.z+1)*.38)+')';ctx.beginPath();ctx.arc(p.x,p.y,.55+(p.z+1)*.62,0,Math.PI*2);ctx.fill();}
      for(let i=0;i<3;i++){ctx.strokeStyle=['#b7a7ff44','#76d8f52c','#f3a0d72c'][i];ctx.lineWidth=.85;ctx.beginPath();ctx.ellipse(cx,cy,R*(1.35+i*.05),R*(.25+i*.075),-.4+i*.22,0,Math.PI*2);ctx.stroke();}
    }
    function resize(){const d=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw();}
    function tick(){if(!reduced&&visible&&!document.hidden){angle+=.004;draw()}frame=requestAnimationFrame(tick)}
    new ResizeObserver(resize).observe(canvas);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;}).observe(canvas);resize();if(!reduced)frame=requestAnimationFrame(tick);
    canvas.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();px=(e.clientX-b.left-w/2)/w;py=(e.clientY-b.top-h/2)/h;draw()});canvas.addEventListener('pointerleave',()=>{px=py=0;draw()});window.addEventListener('pagehide',()=>cancelAnimationFrame(frame),{once:true});
  }
  const copy=document.getElementById('copy'),status=document.getElementById('copy-status');
  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('anchitayushguria@gmail.com');status.textContent='Email copied.'}catch{status.textContent='Copy this address: anchitayushguria@gmail.com'}});
})();
