const galleryArt = (() => {
 const ink='#193754',red='#f3264d',sky='#76d7f0',teal='#13bba9',gold='#ffbc42',white='#fff',skin='#ffccab';
 const path=(d,f='none',s=ink,w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const box=(x,y,w,h,r,f=white,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}"/>`;
 const dot=(x,y,r,f,s='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}"/>`;
 const group=(m,s)=>`<g data-motion="${m}">${s}</g>`;
 const plus=(x,y,k=1,f=red)=>`<g transform="translate(${x} ${y}) scale(${k})">${path('M-3 -8H3V-3H8V3H3V8H-3V3H-8V-3H-3Z',f,'none')}</g>`;
 const spark=(x,y)=>group('spark',path(`M${x} ${y-6}q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6`,gold,'none'));
 const ground=path('M15 61H65','none',ink,2.2);
 const wheel=x=>dot(x,55,6,ink)+dot(x,55,2.4,white);
 const van=(fire=false)=>box(10,26,38,28,4,fire?red:white)+path('M48 33H58L68 44V54H48Z',fire?white:sky)+path('M53 34V44H67',sky)+path('M11 46H47','none',fire?gold:red,4)+plus(28,36,.8,fire?white:red)+wheel(22)+wheel(56)+group('beacon',box(33,19,10,7,3,red)+path('M29 19l-4-3M38 14v-4M47 19l4-3','none',red,2.6));
 const doctor=(woman)=>path('M10 62V53Q11 45 24 44H34Q47 45 48 53V62',white)+path('M22 45L29 59L36 45',teal)+box(18,21,22,23,10,skin)+ (woman?path('M17 43Q9 20 24 17Q45 12 41 43L37 31Q29 31 25 25L19 32Z',ink):path('M16 28V20Q29 12 42 20V28Z',sky)+plus(29,22,.45))+dot(25,34,1.3,ink)+dot(33,34,1.3,ink)+path('M27 39q2 2 4 0','none',ink,1.5)+path('M19 48v6q-5 0-4 5m4-5q5 0 4 5M39 47v7')+dot(39,55,2,sky,ink);
 const starRing=Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30} 40 40)">${path('M40 7l1.5 3.3 3.5.4-2.6 2.5.7 3.5L40 15l-3.1 1.7.7-3.5-2.6-2.5 3.5-.4Z',gold,'none')}</g>`).join('');
 const windows=[18,39,60].map((x,i)=>group('light'+i,[31,40].map(y=>box(x-3,y,6,6,1,sky,'none')).join(''))).join('');
 const drawings=[
  group('drive',van())+group('streak',path('M5 33H14M3 40H11','none',teal,3)),
  group('left',doctor(true))+group('right',`<g transform="translate(27 4) scale(.93)">${doctor(false)}</g>`)+spark(43,13),
  ground+group('flame',path('M54 43C31 33 53 24 49 9Q65 15 61 29L67 23Q76 40 54 43Z','#ff6537')+path('M56 42Q47 39 56 26Q68 39 56 42',gold,'none'))+`<g transform="translate(3 14) scale(.78)">${van(true)}</g>`,
  group('cloud',path('M14 26a5 5 0 0 1 4-9 7 7 0 0 1 14 2 4 4 0 0 1 0 7Z',white,'#8dcde8'))+group('fly',path('M9 49L17 47L26 50L59 24Q69 17 71 24Q72 29 64 35L33 57L20 62Z',white)+path('M34 43L14 34L22 30L47 34ZM43 49L41 69L48 65L56 40Z',red)+plus(33,48,.56)+path('M59 27l5 6'))+group('trail',path('M8 66L16 61M21 71L30 65','none',teal,2.8)),
  dot(40,40,22,white,ink)+group('orbit',starRing)+group('seal','<text x="40" y="46" font-family="Arial" font-weight="900" font-size="18" fill="'+ink+'" text-anchor="middle">ISO</text>')+spark(56,55),
  doctor(true)+group('bubble',path('M39 11H64Q71 11 71 18V32Q71 38 65 38H54L44 45V38H39Q33 38 33 32V18Q33 11 39 11Z',white)+dot(52,24,10,sky,ink)+path('M42 24H62M52 14Q43 24 52 34Q61 24 52 14Z','none',ink,1.6))+spark(60,52),
  box(10,26,60,35,3)+box(29,14,21,47,2)+windows+group('cross',plus(39.5,23,.74))+box(33,49,13,12,1,teal)+path('M39.5 50v10')+ground,
  box(11,16,58,40,6,ink)+box(15,20,50,31,3,'#efffff')+path('M35 57L33 63H47L45 57M27 64H53',sky)+group('pulse',path('M19 36H28L32 29L38 45L44 25L49 39L53 36H61','none',red,3))+group('beat',dot(61,36,3.5,red)),
  box(22,16,46,42,5)+path('M22 28V21Q22 16 27 16H63Q68 16 68 21V28Z',red)+path('M32 12V21M57 12V21','none',ink,4)+path('M40 36h4m6 0h4m6 0h1M50 44h4m6 0h1','none',teal,4)+dot(26,51,17,sky,ink)+dot(26,51,13,white)+group('clock',path('M26 40V51L34 54','none',ink,3))+dot(26,51,2,red),
  box(17,11,43,55,4)+path('M25 25H51M25 32H45M25 39H40M25 55H36','none',ink,2.5)+group('check',path('M25 47l3 3 6-7','none',teal,3))+group('stamp',path('M49 53L46 69L54 64L61 70L60 53',red)+dot(55,48,12,gold,ink)+path('M50 48l4 4 7-8','none',ink,3)),
  group('coin',dot(43,30,18,gold,ink)+dot(43,30,14,'#ffe18a')+path('M40 40V21H46a6 6 0 0 1 0 12H36M36 37H46','none',ink,2.6))+group('hand',path('M13 51L27 43Q31 42 39 46H50Q55 46 54 51L65 45Q72 43 70 50L49 64H27L16 60Z',skin)+path('M39 53H51L54 51')+box(9,46,12,19,2,teal))+spark(17,27)+spark(65,13)
 ];
 const bg=['#ffdee6','#dcf5f2','#ffe8d9','#dff2ff','#ffebed','#e6eaff','#dbf6f3','#e1f3ff','#ffe8de','#ebe7ff','#fff1d2'];
 const motions={
 drive:{transform:['translateX(-22px)','translateX(3px)','translateX(-1px)','none']},
 beacon:{opacity:[1,.15,1,.15,1,.15,1]},streak:{opacity:[0,1,0,1,0]},
 left:{transform:['translate(-7px,8px)','translate(1px,-2px)','none']},
 right:{transform:['translate(8px,10px)','translate(-1px,-1px)','none']},
 spark:{transform:['scale(0)','scale(1.45)','scale(1)']},
 flame:{transform:['scaleY(.5) skewX(9deg)','scaleY(1.1)','scaleY(.78) skewX(-5deg)','none']},
 fly:{transform:['translate(-40px,30px)','translate(3px,-3px)','none']},
 cloud:{transform:['translateX(14px)','none']},trail:{opacity:[0,0,1,0,1]},
 orbit:{transform:['rotate(-90deg)','rotate(0deg)']},seal:{transform:['scale(.6)','scale(1.12)','none']},
 bubble:{transform:['scale(.1) rotate(-12deg)','scale(1.1)','none']},
 cross:{transform:['scale(.6)','scale(1.18)','none']},
 pulse:{strokeDasharray:['120 120','120 120'],strokeDashoffset:[120,0]},
 beat:{transform:['scale(.3)','scale(1.4)','scale(.7)','scale(1.2)','none']},
 clock:{transform:['rotate(-360deg)','rotate(0deg)']},
 check:{strokeDasharray:['18 18','18 18'],strokeDashoffset:[18,0]},
 stamp:{transform:['translateY(-13px) scale(1.3)','translateY(2px) scale(.91)','none']},
 coin:{transform:['translateY(-18px) scaleX(.1)','scaleX(1)','scaleX(.2)','none']},
 hand:{transform:['translateY(8px)','translateY(-2px)','none']}
 };
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function play(svg,delay=0){
  if(reduced.matches)return;
  svg.querySelectorAll('[data-motion]').forEach(part=>{
   const name=part.dataset.motion;
   part.getAnimations().forEach(a=>a.cancel());
   part.animate(motions[name]||{fill:[sky,gold,sky]},{
    duration:name.startsWith('light')?470:1050,delay:delay+(name.startsWith('light')?Number(name.at(-1))*140:['spark','check','right'].includes(name)?180:0),
    easing:'cubic-bezier(.27,.62,.34,1)',fill:'backwards'
   });
  });
 }
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   observer.unobserve(entry.target);
   play(entry.target,Number(entry.target.dataset.order)*90);
  }
 },{threshold:.45});
 function draw(id,order){
  const holder=document.createElement('span');
  holder.innerHTML=`<svg class="art" viewBox="0 0 80 80" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2">${dot(40,40,40,bg[id])}${drawings[id]}</svg>`;
  const svg=holder.firstChild;
  svg.dataset.order=order;
  svg.addEventListener('pointerenter',()=>play(svg));
  observer.observe(svg);
  return svg;
 }
 return {draw,reset:()=>observer.disconnect()};
})();
