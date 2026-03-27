'use strict';

/* ── CURSOR ── */
(function(){
  const ring = document.getElementById('cursorRing');
  if(!ring || window.matchMedia('(pointer:coarse)').matches) return;
  let mx=-100,my=-100,rx=-100,ry=-100;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});
  document.addEventListener('mousedown',()=>ring.classList.add('clicking'));
  document.addEventListener('mouseup',()=>ring.classList.remove('clicking'));
  document.querySelectorAll('a,button,[role="button"]').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hover'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hover'));
  });
  (function loop(){
    rx+=(mx-rx)*0.12; ry+=(my-ry)*0.12;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    requestAnimationFrame(loop);
  })();
})();

/* ── NAV ── */
(function(){
  const nav=document.getElementById('nav');
  const hamburger=document.getElementById('hamburger');
  const navLinks=document.getElementById('navLinks');
  window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>60),{passive:true});
  hamburger?.addEventListener('click',()=>navLinks.classList.toggle('open'));
  navLinks?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
})();

/* ── HERO WAVEFORM CANVAS ── */
(function(){
  const canvas=document.getElementById('waveCanvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  let W,H,t=0,mouseX=0.5,mouseY=0.5,scrolled=0;

  function resize(){W=canvas.width=canvas.offsetWidth;H=canvas.height=canvas.offsetHeight;}
  resize();
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('mousemove',e=>{mouseX=e.clientX/innerWidth;mouseY=e.clientY/innerHeight;},{passive:true});
  window.addEventListener('scroll',()=>{scrolled=scrollY;},{passive:true});

  function drawWave(yBase,amp,freq,phase,color,lw,alpha){
    ctx.beginPath();ctx.lineWidth=lw;ctx.strokeStyle=color;ctx.globalAlpha=alpha;
    for(let x=0;x<=W;x+=2){
      const p=x/W;
      const y=yBase+Math.sin(p*freq*Math.PI*2+phase+t)*amp+Math.sin(p*freq*1.618*Math.PI*2+phase*1.3+t*.7)*amp*.4;
      x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
    }
    ctx.stroke();ctx.globalAlpha=1;
  }

  function drawEcho(){
    const hb=1+mouseX*.5;
    const sf=Math.min(scrolled/innerHeight,1);
    for(let i=0;i<8;i++){
      drawWave(H*.5+(i-3.5)*18,(25-i*2)*hb,3+i*.3,i*.4,
        `rgba(0,${200+i*7},${255-i*5},1)`,1.5-i*.12,(0.55-i*.05)*(1-sf*.4));
    }
  }

  function drawReverb(){
    const hb=1+(1-mouseX)*.6;
    const sf=Math.min(scrolled/innerHeight,1);
    for(let i=0;i<8;i++){
      const g=Math.random()>.98?(Math.random()-.5)*10:0;
      drawWave(H*.5+(i-3.5)*20+g,(28-i*1.5)*hb,2.5+i*.25,i*.6+Math.PI,
        `rgba(${100+i*20},0,${220+i*5},1)`,1.4-i*.1,(0.5-i*.04)*(1-sf*.3));
    }
  }

  function drawBloom(){
    const v=0.5+Math.sin(t*2)*.4;
    const g=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.25);
    g.addColorStop(0,`rgba(180,255,255,${.08*v})`);
    g.addColorStop(.3,`rgba(0,245,255,${.04*v})`);
    g.addColorStop(.6,`rgba(157,0,255,${.02*v})`);
    g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  }

  const sparks=Array.from({length:30},()=>({
    x:0,y:0,vx:(Math.random()-.5)*1.8,vy:(Math.random()-.5)*1.8,
    life:Math.random(),max:.5+Math.random()*.5,teal:Math.random()>.5
  }));

  function drawSparks(){
    sparks.forEach(s=>{
      s.life+=.01;
      if(s.life>s.max){s.life=0;s.x=W/2+(Math.random()-.5)*40;s.y=H/2+(Math.random()-.5)*20;s.vx=(Math.random()-.5)*2;s.vy=(Math.random()-.5)*2;}
      s.x+=s.vx;s.y+=s.vy;
      const p=s.life/s.max,al=(1-p)*.7;
      ctx.beginPath();ctx.arc(s.x,s.y,1.5*(1-p*.5),0,Math.PI*2);
      ctx.fillStyle=s.teal?`rgba(0,245,255,${al})`:`rgba(157,0,255,${al})`;
      ctx.fill();
    });
    sparks.forEach(s=>{if(s.life===0){s.x=W/2+(Math.random()-.5)*40;s.y=H/2+(Math.random()-.5)*20;}});
  }

  (function loop(){
    ctx.clearRect(0,0,W,H);t+=.008;
    drawBloom();drawEcho();drawReverb();drawSparks();
    requestAnimationFrame(loop);
  })();
})();

/* ── PARTICLE FIELD ── */
(function(){
  const field=document.getElementById('particleField');
  if(!field) return;
  for(let i=0;i<60;i++){
    const p=document.createElement('div');
    p.className='particle';
    const teal=Math.random()>.4,sz=1+Math.random()*3,op=(0.1+Math.random()*.35).toFixed(2);
    const dur=4+Math.random()*8,delay=-Math.random()*8;
    p.style.cssText=`width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;`+
      `background:${teal?`rgba(0,245,255,${op})`:`rgba(157,0,255,${op})`};`+
      `box-shadow:0 0 ${sz*3}px ${teal?'rgba(0,245,255,.5)':'rgba(157,0,255,.5)'};`+
      `--op:${op};animation-duration:${dur}s;animation-delay:${delay}s;`;
    field.appendChild(p);
  }
  const hero=document.getElementById('hero');
  hero?.addEventListener('mousemove',e=>{
    const r=e.currentTarget.getBoundingClientRect();
    const rx=(e.clientX-r.left)/r.width,ry=(e.clientY-r.top)/r.height;
    field.querySelectorAll('.particle').forEach(p=>{
      const px=parseFloat(p.style.left)/100,py=parseFloat(p.style.top)/100;
      const d=Math.hypot(rx-px,ry-py),push=Math.max(0,.25-d)*80;
      const a=Math.atan2(py-ry,px-rx);
      p.style.transform=`translate(${Math.cos(a)*push}px,${Math.sin(a)*push}px)`;
      p.style.transition='transform .6s ease';
    });
  },{passive:true});
  hero?.addEventListener('mouseleave',()=>{
    field.querySelectorAll('.particle').forEach(p=>{p.style.transform='';p.style.transition='transform 1s ease';});
  },{passive:true});
})();

/* ── MINT CANVAS ── */
(function(){
  const canvas=document.getElementById('mintCanvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  let W,H,t=0;
  function resize(){W=canvas.width=canvas.offsetWidth;H=canvas.height=canvas.offsetHeight;}
  resize();
  window.addEventListener('resize',resize,{passive:true});
  (function loop(){
    ctx.clearRect(0,0,W,H);t+=.004;
    for(let i=0;i<5;i++){
      ctx.beginPath();ctx.lineWidth=1;
      ctx.strokeStyle=i%2===0?'rgba(0,245,255,.14)':'rgba(157,0,255,.11)';
      for(let x=0;x<=W;x+=3){
        const y=H*.5+Math.sin(x/W*Math.PI*(2+i)+t+i*.8)*(20+i*8);
        x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    requestAnimationFrame(loop);
  })();
})();

/* ── SCROLL REVEAL ── */
(function(){
  const els=document.querySelectorAll('.reveal');
  if(!els.length) return;
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach((e,i)=>{
      if(e.isIntersecting){
        setTimeout(()=>e.target.classList.add('visible'),i*80);
        obs.unobserve(e.target);
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  els.forEach(el=>obs.observe(el));
})();

/* ── PARALLAX HERO ── */
(function(){
  const hc=document.querySelector('.hero-content');
  if(!hc) return;
  window.addEventListener('scroll',()=>{
    const s=scrollY;
    if(s<innerHeight){
      hc.style.transform=`translateY(${s*.2}px)`;
      hc.style.opacity=String(1-s/(innerHeight*.8));
    }
  },{passive:true});
})();

/* ── MINT BUTTON ── */
function handleMint(btn,name){
  const span=btn.querySelector('span')||btn;
  const orig=span.textContent;
  span.textContent='// CONNECTING...';
  setTimeout(()=>{span.textContent='// WALLET REQUIRED';},1200);
  setTimeout(()=>{span.textContent=orig;},3000);
}

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',function(e){
    const t=document.querySelector(this.getAttribute('href'));
    if(!t) return;
    e.preventDefault();
    t.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

/* ── LOAD FADE ── */
document.addEventListener('DOMContentLoaded',()=>{
  document.body.style.opacity='0';
  document.body.style.transition='opacity .7s ease';
  requestAnimationFrame(()=>{document.body.style.opacity='1';});
});
