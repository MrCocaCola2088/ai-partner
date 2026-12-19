import fs from 'node:fs';
const dir=new URL('./assets/',import.meta.url);
const palettes=[
 ['#06192b','#113782','#2861ff','#54dfff','#a9a0ff'],
 ['#07182e','#20237c','#6045ff','#e194ff','#71dcff'],
 ['#061c2b','#074476','#087cff','#49efdf','#c7d7ff'],
 ['#09192b','#173775','#2454ff','#9c83ff','#4de4ff']
];
function art(kind){
 const [bg,mid,blue,light,accent]=palettes[kind];
 let defs=`<linearGradient id="bg" x2="1" y2="1"><stop stop-color="${bg}"/><stop offset=".63" stop-color="${mid}"/><stop offset="1" stop-color="${bg}"/></linearGradient>
 <linearGradient id="metal" x1="0" y1="0" x2="1" y2=".85"><stop stop-color="${light}"/><stop offset=".15" stop-color="${blue}"/><stop offset=".36" stop-color="#07154a"/><stop offset=".52" stop-color="${accent}"/><stop offset=".66" stop-color="${blue}"/><stop offset=".85" stop-color="#071f62"/><stop offset="1" stop-color="${light}"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="${blue}" stop-opacity=".75"/><stop offset="1" stop-color="${bg}" stop-opacity="0"/></radialGradient>
 <filter id="blur"><feGaussianBlur stdDeviation="16"/></filter>`;
 let shapes='';
 if(kind!==3){
  // Layered projected ribbons, each with a luminous edge.
  function pt(t,v){
   let a=t+(kind*.65), r=130+v*68;
   let x=r*Math.cos(a)*1.65, y=r*Math.sin(a)*(.53+kind*.08);
   return [480+x+v*24,270+y+Math.sin(2*a+kind)*55+v*30];
  }
  for(let j=0;j<11;j++){
   let v=(j-5)/5, pts=[];
   for(let i=0;i<=100;i++){let t=-.8+i/100*5.8;pts.push(pt(t,v));}
   let pts2=[];for(let i=100;i>=0;i--){let t=-.8+i/100*5.8;pts2.push(pt(t,v+.24));}
   const path='M'+pts.concat(pts2).map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' L')+' Z';
   shapes+=`<path d="${path}" fill="url(#metal)" stroke="${j%3===0?light:blue}" stroke-width="1.1" opacity=".96"/>`;
  }
 }else{
  for(let i=0;i<180;i++){
   const a=i*2.399963, r=12*Math.sqrt(i), x=470+Math.cos(a)*r*1.55, y=265+Math.sin(a)*r*.73;
   shapes+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2+(i%7)*.65).toFixed(1)}" fill="url(#metal)" stroke="${light}" stroke-opacity=".45" stroke-width=".7"/>`;
  }
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Abstract luminous blue ${kind===3?'particle field':'ribbon sculpture'}"><defs>${defs}</defs><path fill="url(#bg)" d="M0 0h960v540H0z"/><ellipse cx="500" cy="245" rx="490" ry="290" fill="url(#glow)"/><ellipse cx="480" cy="440" rx="275" ry="23" fill="#01091e" opacity=".7" filter="url(#blur)"/>${shapes}</svg>`;
}
['strategy','innovation','operations','signals'].forEach((name,i)=>fs.writeFileSync(new URL(name+'.svg',dir),art(i)));
