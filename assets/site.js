(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// WhatsApp goes to this number (63838 25891). Calls: both 94887 37351 and 63838 25891 are on the page.
const PHONE='916383825891',wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const link=(a,t)=>{a.href=wa(t);a.target='_blank';a.rel='noopener'};
$$('[data-wa]').forEach(a=>link(a,a.dataset.wa));

/* ---- vaccine planner ---- */
// Based on the IAP schedule. [number, unit, label, vaccines]
const V=[[0,'d','At birth','BCG, OPV (zero dose), Hepatitis B (1)'],
 [6,'w','6 weeks','DTP (1), IPV (1), Hib (1), Hepatitis B (2), Rotavirus (1), PCV (1)'],
 [10,'w','10 weeks','DTP (2), IPV (2), Hib (2), Hepatitis B (3), Rotavirus (2), PCV (2)'],
 [14,'w','14 weeks','DTP (3), IPV (3), Hib (3), Hepatitis B (4), Rotavirus (3), PCV (3)'],
 [6,'m','6 months','Influenza (1)'],
 [7,'m','7 months','Influenza (2)'],
 [9,'m','9 months','MMR (1), Typhoid conjugate (TCV)'],
 [12,'m','12 months','Hepatitis A (1)'],
 [15,'m','15 months','MMR (2), Chickenpox (1), PCV booster'],
 [16,'m','16 to 18 months','DTP booster (1), IPV booster, Hib booster'],
 [18,'m','18 to 19 months','Hepatitis A (2), Chickenpox (2)'],
 [48,'m','4 to 6 years','DTP booster (2), OPV, MMR (3)'],
 [108,'m','9 to 14 years','HPV (2 doses, 6 months apart)'],
 [120,'m','10 to 12 years','Tdap']];
const vlist=$('#vlist'),dob=$('#dob'),fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const add=(d,n,u)=>{const x=new Date(d);if(u==='d')x.setDate(x.getDate()+n);else if(u==='w')x.setDate(x.getDate()+n*7);else x.setMonth(x.getMonth()+n);return x};
dob.max=new Date().toISOString().slice(0,10);
function plan(){const b=dob.value?new Date(dob.value+'T00:00'):null,today=new Date();today.setHours(0,0,0,0);
  let next=-1;const rows=V.map(([n,u,l,v],i)=>{const d=b&&add(b,n,u);if(d&&next<0&&d>=today)next=i;return{l,v,d}});
  vlist.innerHTML='';
  rows.forEach((r,i)=>{const li=document.createElement('li');let st='';
    if(b){if(r.d<today){li.className='past';st='✓ Due date passed: check the card'}else if(i===next){li.className='next';st='★ Next due'}else st='Coming up'}
    li.innerHTML=`<span class="when">${r.l}</span><span class="what">${r.v}</span>${b?`<span class="st">${st}<br>${fmt(r.d)}</span>`:''}`;vlist.append(li)});
  const s=$('#vax-sum');
  if(!b){s.textContent='The full schedule is below. Add a date of birth to see your child’s dates.';link($('#vax-wa'),'Hello JR Kids Clinic, I would like to book my child’s vaccination.');return}
  if(next<0){s.textContent='All the routine childhood vaccines on this list are past their due dates. Bring the vaccine card and we will check nothing was missed. A flu shot every year is still a good idea.';link($('#vax-wa'),'Hello JR Kids Clinic, I would like to check my child’s vaccine card.');return}
  const r=rows[next],days=Math.round((r.d-today)/864e5);
  s.textContent=`Next due: ${r.l} vaccines on ${fmt(r.d)} (${days===0?'today':days===1?'tomorrow':'in '+days+' days'}).`;
  link($('#vax-wa'),`Hello JR Kids Clinic, I would like to book my child’s ${r.l.toLowerCase()} vaccines (${r.v}), due on ${fmt(r.d)}.`)}
dob.addEventListener('input',plan);plan();

/* ---- parent tips ---- */
const T=[['new','😴','Back to sleep','Safe sleep','Always lay your baby on their back to sleep, on a firm, flat bed. Keep pillows, soft toys and loose blankets out of the cot.','#BFE9FF'],
 ['new','🌡️','Fever under 3 months is urgent','Newborn alert','A temperature of 100.4°F (38°C) or more in a baby under 3 months needs a doctor the same day, even if the baby seems fine.','#FFB4D2'],
 ['new','🌼','Yellow skin? Tell us','Jaundice','Some yellow colour in the first week is common. If it spreads to the tummy or legs, or the baby is very sleepy or not feeding, call us.','#FFE08A'],
 ['baby','🍼','Milk only for six months','Feeding','Breast milk, or formula if advised, is all a baby needs for the first six months. No water, honey or gripe water. Start soft home food at six months.','#A8E6CF'],
 ['baby','💧','Loose motions? Give ORS','Tummy upset','Give ORS in small sips, often, and keep up the feeds. Call us if your child is very drowsy, has a dry mouth, or passes very little urine.','#D9C8FF'],
 ['baby','🦷','Clean the first tooth','Teeth','Brush from the very first tooth with a smear of fluoride toothpaste the size of a grain of rice, twice a day.','#FFD9A0'],
 ['tod','🥄','Dose by weight, not age','Medicines','A child’s dose depends on their weight. Use the cup or syringe that comes with the syrup, never a kitchen spoon.','#BFE9FF'],
 ['tod','🍇','Cut food small','Choking','Cut grapes and cherry tomatoes into quarters. Avoid whole nuts, popcorn and hard sweets for children under five.','#FFB4D2'],
 ['tod','📱','Screens can wait','Screen time','No screens for children under two, except video calls with family. From two to five years, less than an hour a day, watched together.','#FFE08A'],
 ['kid','🥤','Beat the Chennai heat','Summer','Give water often, even when they do not ask. Light cotton clothes, and outdoor play in the cooler morning and evening.','#A8E6CF'],
 ['kid','🦟','Stop the mosquitoes','Dengue','Empty standing water every week: pots, coolers and old tyres. Use nets, and full sleeves at dawn and dusk.','#D9C8FF'],
 ['kid','🧼','Wash for 20 seconds','Hand washing','Soap and water before eating and after the toilet. Singing “Happy Birthday” twice takes about 20 seconds.','#FFD9A0'],
 ['kid','🌙','Sleep helps them grow','Sleep','School children need 9 to 12 hours of sleep. A fixed bedtime and no screens in the last hour make it easier.','#BFE9FF']];
const AGE={new:'Newborn',baby:'Baby',tod:'Toddler',kid:'Kids'},grid=$('#tipgrid');
T.forEach(([a,e,h,k,b,c])=>{const li=document.createElement('li');li.dataset.a=a;
  li.innerHTML=`<button class="flip" type="button" aria-expanded="false"><span class="face front" style="--c:${c}"><span class="em" aria-hidden="true">${e}</span><small>${AGE[a]} · ${k}</small><h3>${h}</h3><small>Tap to read ↻</small></span><span class="face back"><h3>${h}</h3>${b}</span></button>`;
  grid.append(li)});
grid.addEventListener('click',e=>{const f=e.target.closest('.flip');if(f)f.setAttribute('aria-expanded',f.getAttribute('aria-expanded')!=='true')});
$$('.filters button').forEach(b=>b.addEventListener('click',()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const f=b.dataset.f;[...grid.children].forEach(li=>li.hidden=f!=='all'&&li.dataset.a!==f)}));

/* ---- enquiry ---- */
const form=$('#form');
function msg(){const d=new FormData(form),v=k=>(d.get(k)||'').trim();
  const t=['Hello JR Kids Clinic,','I would like to book a visit.',`For: ${v('why')}`,`Child: ${v('child')?v('child')+', ':''}${v('age').toLowerCase()}`,v('when')&&`Preferred time: ${v('when')}`,v('name')&&`Parent: ${v('name')}`,'Please let me know a suitable time.'].filter(Boolean).join('\n');
  $('#msg').textContent=t;link($('#send'),t)}
form.addEventListener('input',msg);form.addEventListener('submit',e=>{e.preventDefault();$('#send').click()});msg();

/* ---- teddy ---- */
const teddy=$('#teddy'),say=$('#say'),HI=['Hi!','You are brave!','High five!','Get well soon!','Hello again!'];let hi=0;
teddy.addEventListener('click',()=>{say.textContent=HI[hi++%HI.length];teddy.classList.remove('hop');void teddy.offsetWidth;teddy.classList.add('hop')});

/* ---- reveal on scroll ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.cards li,.vlist,.tipgrid,.fever,.ticket').forEach((e,i)=>{e.classList.add('rv');e.style.transitionDelay=(e.matches('.cards li')?(i%3)*.08:0)+'s';io.observe(e)});

/* ---- scroll scenes ---- */
const root=document.documentElement,calmQ=matchMedia('(prefers-reduced-motion: reduce)');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),ez=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
const back=x=>{const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}; // a little overshoot, like a block landing
const hero=$('#hero'),fog=$('#fog'),room=$('#room'),rtxt=$('#roomtxt'),blocks=$$('#blocks b'),banks=$$('.bank'),bar=$('.top'),
 train=$('#train'),tsec=$('.train-sec'),hills=$$('.hill'),trees=$('#trees'),menu=$('.menu');
let W,H,pins=[],x0=0,x1=0;
const show=(e,o,y=0,x=0)=>{e.style.opacity=o;e.style.visibility=o<.01?'hidden':'visible';e.style.translate=`${x}px ${y}px`};
function size(){W=innerWidth;H=innerHeight;
  const tw=train.scrollWidth;x0=W*.92;x1=Math.min(W*.06,W-tw-W*.06);
  tsec.style.height=root.classList.contains('calm')?'':(H+(x0-x1)*1.05)+'px';
  pins=$$('[data-pin]').map(s=>({k:s.dataset.pin,t:s.offsetTop,l:s.offsetHeight-H}))}
const draw={
 sky(p){const q=seg(p,.02,.2);show(hero,1-q,-60*q);
  const r=ez(seg(p,.04,.5)),o=1-seg(p,.54,.68);
  banks.forEach((b,i)=>{b.style.transform=`scale(${mix(1,3.8+i*.7,r)+seg(p,.5,.7)*2})`;b.style.opacity=o});
  const f=seg(p,.36,.48)*(1-seg(p,.54,.7));fog.style.opacity=f;fog.style.visibility=f?'visible':'hidden';
  const on=p>.45;room.style.opacity=on?1:0;room.style.visibility=on?'visible':'hidden';
  const t=seg(p,.6,.72);show(rtxt,t,40*(1-ez(t)));
  blocks.forEach((b,i)=>{const s=seg(p,.68+i*.055,.75+i*.055);b.style.opacity=s>0?1:0;b.style.translate=`0 ${(1-back(s))*-H*.7}px`});
  bar.classList.toggle('show-logo',p>.18)},
 train(p){const s=seg(p,.03,.97),x=mix(x0,x1,s);train.style.transform=`translateX(${x}px)`;
  train.style.setProperty('--rot',(x/(Math.PI*58)*360).toFixed(1)+'deg');
  hills[0].style.translate=`${-p*12}vw 0`;hills[1].style.translate=`${-p*22}vw 0`;trees.style.translate=`${-p*40}vw 0`}
};

/* ---- guides: next-step pill and page map ---- */
const guide=$('#guide'),gtext=$('#gtext'),map=$('#map'),mapA=$$('#map a'),navA=$$('.top nav a');
// [scene, how far through it, what the next scroll does]: each line shows until that point is reached
const STEPS=[['sky',.1,'Scroll to float through the clouds'],['sky',.5,'Keep scrolling, we are going inside'],['sky',.97,'Keep scrolling to stack the blocks'],
 ['train',.04,'Keep scrolling, a train is coming'],['train',.98,'Keep scrolling to ride the train'],['train',1.5,'Scroll on for the vaccine planner']];
const at=([k,f])=>{const q=pins.find(q=>q.k===k);return q.t+q.l*f};
// a tap on the pill moves to the next resting point: inside the room, then each carriage in the middle of the screen
function stops(){const cars=$$('.car'),s=[['sky',.4],['sky',1]].map(at),q=pins.find(q=>q.k==='train');
  cars.forEach(c=>{const x=W/2-c.offsetLeft-c.offsetWidth/2,f=.03+cl((x-x0)/(x1-x0))*.94;s.push(q.t+q.l*f)});return s}
guide.addEventListener('click',()=>{const n=stops().find(t=>t>scrollY+H*.06);scrollTo({top:n??$('#vaccines').offsetTop-70,behavior:'smooth'})});
const SECS=['#main','#care','#vaccines','#tips','#enquire','#visit'].map(s=>$(s==='#main'?'.sky-sec':s));
let idle;
function guideAt(y){const last=pins.at(-1),end=last.t+last.l;
  guide.classList.toggle('off',y>end+H*.4);
  const s=STEPS.find(s=>y<at(s))||STEPS.at(-1);if(gtext.textContent!==s[2])gtext.textContent=s[2];
  guide.classList.remove('nudge');clearTimeout(idle);idle=setTimeout(()=>guide.classList.add('nudge'),1200)}
function mapAt(y){let i=0;SECS.forEach((s,k)=>{if(s.offsetTop<=y+H*.4)i=k});
  mapA.forEach((a,k)=>{a.classList.toggle('on',k===i);if(k===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  navA.forEach(a=>a.classList.toggle('on',a.hash===mapA[i].hash))}

let y=scrollY,run=false;
function frame(){const d=scrollY-y;y=Math.abs(d)<.4||Math.abs(d)>innerHeight*3?scrollY:y+d*.16;
  for(const q of pins)draw[q.k](cl((y-q.t)/q.l));
  guideAt(y);mapAt(scrollY);bar.classList.toggle('solid',y>H*.9);
  if(y!==scrollY)requestAnimationFrame(frame);else run=false}
const kick=()=>{if(!run){run=true;requestAnimationFrame(frame)}};
function start(){const calm=calmQ.matches;root.classList.toggle('calm',calm);guide.hidden=calm;size();
  if(calm){removeEventListener('scroll',kick);
    [hero,fog,room,rtxt,train,...blocks,...banks,...hills,trees].forEach(e=>{for(const k of['transform','opacity','visibility','translate'])e.style[k]=''});
    bar.classList.add('solid','show-logo');addEventListener('scroll',()=>mapAt(scrollY),{passive:true});mapAt(scrollY)}
  else{addEventListener('scroll',kick,{passive:true});kick()}}
// "Care" lands with the train already in view
$$('a[href="#care"]').forEach(a=>a.addEventListener('click',e=>{if(calmQ.matches)return;e.preventDefault();const q=pins.find(q=>q.k==='train');scrollTo({top:q.t+q.l*.08,behavior:'smooth'})}));
menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.firstElementChild.focus()}});

/* ---- help card ---- */
const help=$('#help'),hb=$('#help-btn');
hb.addEventListener('click',()=>help.showModal());
help.addEventListener('click',e=>{if(e.target===help)help.close()});
// first few seconds: the page map shows where you are, so people see it is there
map.classList.add('peek');setTimeout(()=>map.classList.remove('peek'),4000);

start();addEventListener('load',start);document.fonts?.ready.then(start);calmQ.addEventListener('change',start);
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth===lw&&Math.abs(innerHeight-lh)<130)return;lw=innerWidth;lh=innerHeight;start()});
})();
