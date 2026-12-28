(()=>{
 const canvas=document.querySelector('#field'),button=document.querySelector('#motion'),context=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduced.matches,onscreen=false,frame=0,phase=0,prev=0,px=0,py=0,tx=0,ty=0;
 let w=0,h=0,DPR=1,cols=0,rows=0;
 const bands=['#143dea','#1643f9','#1947ff','#2255ff','#3562fa','#4b73ff','#7395ff','#9bb4fa'];
 const stamps=[];
 function resize(){
   w=canvas.clientWidth;h=canvas.clientHeight;
   DPR=Math.min(2.5,Math.max(1.35,devicePixelRatio));
   canvas.width=Math.round(w*DPR);canvas.height=Math.round(h*DPR);
   cols=Math.round(Math.max(100,Math.min(156,w/4.55)));rows=Math.round(cols*.55);
   stamps.length=0;
   for(let i=0;i<24;i++){
    const d=document.createElement('canvas'),size=14;
    d.width=d.height=size;
    const ctx=d.getContext('2d');ctx.fillStyle=bands[Math.floor(i/3)];ctx.beginPath();ctx.arc(size/2,size/2,(size-1)*.5,0,Math.PI*2);ctx.fill();
    stamps.push(d)
   }
   render()
 }
 const {sin,cos,exp,pow}=Math;
 function render(){
   if(!w||!h)return;
   const W=canvas.width,H=canvas.height;
   const radius=Math.min(1.95,w/cols*.365)*DPR;
   context.clearRect(0,0,W,H);
   const t=phase;let color=0;
   for(let j=rows;j>=0;j--){
     const z=j/rows,depth=1-z,s=(z-.5)*2;
     const spread=.83+s*.025;
     const fall=sin(z*3.14159);
     for(let i=0;i<=cols;i++){
       const u=i/cols;
       const a=6.28318*u;
       const envelope=sin(u*3.14159);
       const x=(.5+spread*(u-.5)+s*.064+.008*sin(2*a+3*s+t)+px*.014*s);
       const crest=sin(a*1.28+s*2.15+.42*sin(t)+1.24)+.42*sin(a*2.18-2*s+t*.57-.5);
       const hump=exp(-((u-.60-.072*sin(t*.8+s))**2*31+(s+.26)**2*1.65));
       const y=.55+.207*s-.137*crest*(.45+.65*envelope)-.23*hump+.041*cos(a*2.45+s*4.8+.87*t)+.02*sin(5*s+a-t*.64)+.025*py*envelope+.022*sin(t+s*2);
       const fade=Math.min(1,envelope*3.1+.04)*(.42+.58*Math.sqrt(fall));
       const r=radius*(.35+.48*z+.2*envelope+.26*hump)*(.4+.6*fade);
       color=Math.floor(Math.min(7,Math.max(0,6.3-depth*3.8-hump*3.3-1.65*fade-.45*crest)));
       context.globalAlpha=fade*(.73+.22*envelope);
       context.drawImage(stamps[color*3],Math.round(x*W-r),Math.round(y*H-r),r*2,r*2);
     }
   }
   context.globalAlpha=1;
 }
 function tick(t){
   if(paused||!onscreen||document.hidden){frame=0;return}
   if(t-prev>=1000/25){
     phase+=Math.min(.07,(t-prev)*.00054);prev=t;
     px+=(tx-px)*.065;py+=(ty-py)*.065;
     render()
   }
   frame=requestAnimationFrame(tick)
 }
 function update(){
  button.classList.toggle('paused',paused);
  button.title=paused?'Play wave':'Pause wave';
  button.setAttribute('aria-label',button.title);
  if(!frame&&!paused&&onscreen&&!document.hidden){prev=performance.now();frame=requestAnimationFrame(tick)}
 }
 canvas.addEventListener('pointermove',e=>{tx=(e.offsetX/w-.5)*2;ty=(e.offsetY/h-.5)*2});
 canvas.addEventListener('pointerleave',()=>{tx=ty=0});
 button.hidden=false;
 button.addEventListener('click',()=>{paused=!paused;update()});
 reduced.addEventListener('change',()=>{paused=reduced.matches;update()});
 document.addEventListener('visibilitychange',update);
 new IntersectionObserver(([e])=>{onscreen=e.isIntersecting;update()}).observe(canvas);
 new ResizeObserver(resize).observe(canvas);resize();update()
})();
