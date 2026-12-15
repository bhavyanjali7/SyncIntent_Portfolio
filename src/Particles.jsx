import React,{useEffect,useRef} from 'react';
export default function Particles({reduced}){
const ref=useRef(null);
useEffect(()=>{
const canvas=ref.current, ctx=canvas.getContext('2d'); if(!ctx)return;
let w,h,id,active=true, mx=-500,my=-500;
const colors=['#ac80ff','#54fbdc'];
const points=Array.from({length:210},(_,i)=>({stream:i%2,x:Math.random(),v:.5+Math.random(),phase:Math.random()*Math.PI*2,r:.5+Math.random()*1.8}));
const frames=(t)=>{
ctx.clearRect(0,0,w,h);const n=w<600?84:210;const shift=Math.min(1,window.scrollY/Math.max(h,1));
for(let i=0;i<n;i++){
const p=points[i], x=(p.x + t*.000021*p.v)%1, sign=p.stream?-1:1;
const center=h*(w<650?.72:.51); const landing=w<650?.55:.75;
let y=center + sign*h*.28*Math.pow(Math.abs(x-landing),.86)*(1-.65*shift)+Math.sin(x*17+p.phase+t*.00095)*h*.10*Math.abs(x-landing)+Math.sin(p.phase+t*.0011)*8;
const px=x*w;const d=Math.hypot(px-mx,y-my);if(d<128)y+=(y-my)*(.45*(1-d/128));
ctx.globalAlpha=.18+.6*(1-Math.min(1,Math.abs(x-landing)));ctx.fillStyle=Math.abs(x-landing)<.04?'#fff1c7':colors[p.stream];ctx.beginPath();ctx.arc(px,y,p.r,0,Math.PI*2);ctx.fill();
}
ctx.globalAlpha=1;
};
const size=()=>{w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(2,devicePixelRatio||1);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);frames(0)};
const tick=(t)=>{if(active&&!document.hidden)frames(t);id=requestAnimationFrame(tick)};
const watch=new IntersectionObserver(([e])=>{active=e.isIntersecting});watch.observe(canvas);
const move=e=>{const r=canvas.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top};
size();window.addEventListener('resize',size);if(!reduced){id=requestAnimationFrame(tick);window.addEventListener('pointermove',move,{passive:true})}
return()=>{cancelAnimationFrame(id);watch.disconnect();window.removeEventListener('resize',size);window.removeEventListener('pointermove',move)};
},[reduced]);return <canvas ref={ref} aria-hidden="true" className="particles"/>;
}
