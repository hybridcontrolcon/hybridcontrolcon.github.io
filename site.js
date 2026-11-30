try{const t=localStorage.getItem('hctheme');if(t)document.documentElement.dataset.theme=t}catch(e){}

{
const ic={
 plant:'<rect x="4" y="20" width="36" height="20" fill="#ff4f00"/><rect x="8" y="6" width="7" height="16" fill="currentColor"/><rect x="20" y="12" width="7" height="10" fill="currentColor"/>',
 energy:'<path d="M26 2 L10 26 h12 l-4 16 l16 -24 h-12z" fill="#ff4f00"/>',
 drone:'<rect x="14" y="19" width="16" height="7" rx="3" fill="currentColor"/><ellipse cx="9" cy="14" rx="8" ry="2.5" fill="#ff4f00"/><ellipse cx="35" cy="14" rx="8" ry="2.5" fill="#ff4f00"/><path d="M10 15 l6 6 M34 15 l-6 6" stroke="currentColor" stroke-width="2.5"/>',
 health:'<rect x="17" y="4" width="10" height="36" fill="#ff4f00"/><rect x="4" y="17" width="36" height="10" fill="#ff4f00"/>',
 dose:'<rect x="6" y="16" width="32" height="12" rx="6" fill="currentColor"/><rect x="6" y="16" width="16" height="12" rx="6" fill="#ff4f00"/>',
 factory:'<circle cx="22" cy="22" r="14" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="6 4"/><circle cx="22" cy="22" r="5" fill="#ff4f00"/>',
 net:'<circle cx="8" cy="22" r="5" fill="currentColor"/><circle cx="36" cy="10" r="5" fill="currentColor"/><circle cx="36" cy="34" r="5" fill="#ff4f00"/><path d="M8 22 L36 10 M8 22 L36 34" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 3"/>',
 ai:'<rect x="8" y="8" width="28" height="28" rx="5" fill="currentColor"/><rect x="15" y="15" width="14" height="14" fill="#ff4f00"/>'
};
const apps=[
 ['plant','Chemical and process plants','"Every time we switch product, the reactor overshoots and we lose a batch."','Smooth changeovers and steady quality'],
 ['energy','Energy and microgrids','"Solar and batteries switch in and out and our voltage keeps swinging."','Stable supply as sources come and go'],
 ['drone','Robots, drones and vehicles','"Our fleet drifts apart when communication drops."','Teams that stay coordinated on patchy links'],
 ['health','Public health agencies','"We have a fixed vaccine budget. When and where should we spend it?"','A tested policy, ready to present to decision-makers'],
 ['dose','Healthcare and med-tech','"How do we schedule doses so levels stay in the safe range?"','Dosing schedules checked against a patient model'],
 ['factory','Manufacturing and logistics','"Our line runs several products and each switch costs hours."','Faster switches with less downtime'],
 ['net','Remote and networked operation','"Our sensor data arrives late, so the controller reacts too late."','Control that stays reliable despite delays'],
 ['ai','AI and learning-based systems','"Our learned controller works in testing but we can\'t be sure it\'s safe."','Learning systems checked against safety limits']
];
const agEl=document.getElementById('appgrid');if(agEl)agEl.innerHTML=apps.map(a=>`<article class="app"><svg viewBox="0 0 44 44" aria-hidden="true">${ic[a[0]]}</svg><h3>${a[1]}</h3><p class="q">${a[2]}</p><p class="g"><b>You get:</b> ${a[3]}</p></article>`).join('');
const arEl=document.getElementById('area');if(arEl)arEl.innerHTML=apps.map(a=>`<option>${a[1]}</option>`).join('')+'<option>Machine learning or reinforcement learning</option><option>Another industry or sector</option>';

if(document.getElementById('film')){
const ch=[
 ['The problem','Your plant overshoots at every changeover, your vaccine budget runs short, your drones drift apart. Systems that switch and change are hard to keep under control.'],
 ['We listen','A free call under NDA with both founders. You explain the problem in your own words; we tell you honestly whether we can help.'],
 ['We build a model','We turn your data into a digital model of your system, using physics, machine learning or both, so solutions can be tested safely before anything touches the real operation.'],
 ['We design and test','We design the controller, policy or learning agent and test it in simulation until it keeps your system steady and inside its limits.'],
 ['You get it running','We hand over documented code and a clear report, and train your team. The solution is yours.'],
 ['Wherever you are','We work from Estonia and India, remotely with clients anywhere, and visit on site when the project needs it.']
];
const D=6000,N=ch.length;
const scenes=[...document.querySelectorAll('.scene')],film=document.getElementById('film');
const cap=document.getElementById('cap'),chap=document.getElementById('chap'),track=document.getElementById('track'),time=document.getElementById('time'),play=document.getElementById('play'),pico=document.getElementById('pico');
chap.innerHTML=ch.map((c,i)=>`<button data-i="${i}"><em>${i+1}</em><span><strong>${c[0]}</strong><small>${c[1].split('. ')[0]}.</small></span></button>`).join('');
track.innerHTML=ch.map(()=>'<span><i></i></span>').join('');
const bars=[...track.querySelectorAll('i')],btns=[...chap.querySelectorAll('button')];
let s=1;const rnd=()=>(s=s*16807%2147483647)/2147483647;
document.getElementById('dots').innerHTML=Array.from({length:22},(_,i)=>{const x=95+i*17,y=(()=>{const t=i/21;return 320-190*Math.sin(t*3.2)*(t<.5?1:.6)-80*t})()+(rnd()-.5)*40;return `<circle class="pop" style="animation-delay:${(i*0.04).toFixed(2)}s" cx="${x}" cy="${y.toFixed(0)}" r="6" fill="var(--mute)"/>`}).join('');
document.getElementById('remote').innerHTML=Array.from({length:9},(_,i)=>{const t=.08+i*.105,x=-40+880*t,y=470-2*(1-t)*t*700;return `<circle class="pop" style="animation-delay:${(1.4+i*.15).toFixed(2)}s" cx="${x.toFixed(0)}" cy="${(y+0).toFixed(0)}" r="7" fill="var(--ink)"/>`}).join('');
const fmt=ms=>{const x=Math.floor(ms/1000);return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
let cur=0,el=0,last=null,on=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=i=>{cur=i;el=0;scenes.forEach((g,k)=>{g.classList.remove('on');if(k===i){void g.getBBox();g.classList.add('on')}});btns.forEach((b,k)=>b.classList.toggle('on',k===i));cap.innerHTML=`<b>${i+1} of ${N}: ${ch[i][0]}</b>${ch[i][1]}`;bars.forEach((b,k)=>b.style.width=k<i?'100%':'0')};
const setPlay=v=>{on=v;film.classList.toggle('paused',!v);play.setAttribute('aria-label',v?'Pause':'Play');pico.innerHTML=v?'<rect x="3" y="2" width="4" height="12" fill="currentColor"/><rect x="9" y="2" width="4" height="12" fill="currentColor"/>':'<path d="M4 2 L14 8 L4 14z" fill="currentColor"/>';last=null};
const tick=t=>{if(on){if(last!=null)el+=t-last;last=t;if(el>=D){show((cur+1)%N)}}else last=null;bars[cur].style.width=Math.min(100,el/D*100)+'%';time.textContent=fmt(cur*D+el)+' / '+fmt(N*D);requestAnimationFrame(tick)};
btns.forEach(b=>b.addEventListener('click',()=>{show(+b.dataset.i);setPlay(true)}));
play.addEventListener('click',()=>setPlay(!on));
show(0);setPlay(on);requestAnimationFrame(tick);
}

(()=>{const svg=document.getElementById('ma');if(!svg)return;const NS='http://www.w3.org/2000/svg',cx=240,cy=135,R=82;const F=[[0,0]];for(let i=0;i<6;i++){const a=i*Math.PI/3-Math.PI/2;F.push([R*Math.cos(a),R*Math.sin(a)])}const E=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1]];const nb=F.map(()=>[]);E.forEach(([a,b])=>{nb[a].push(b);nb[b].push(a)});const lg=document.getElementById('ma-l'),ag=document.getElementById('ma-a');const mk=(t,at)=>{const e=document.createElementNS(NS,t);for(const k in at)e.setAttribute(k,at[k]);return e};const lines=E.map(()=>lg.appendChild(mk('line',{stroke:'var(--mute)','stroke-width':1.5,opacity:.6})));const dots=F.map((_,i)=>ag.appendChild(mk('circle',{r:i?8:11,fill:i?'var(--ink)':'#ff4f00'})));let p,n=0;const reset=()=>{p=F.map(()=>[30+Math.random()*420,30+Math.random()*210]);n=0};const drawMa=()=>{E.forEach(([a,b],i)=>{const l=lines[i];l.setAttribute('x1',p[a][0]);l.setAttribute('y1',p[a][1]);l.setAttribute('x2',p[b][0]);l.setAttribute('y2',p[b][1])});dots.forEach((d,i)=>{d.setAttribute('cx',p[i][0]);d.setAttribute('cy',p[i][1])})};const step=()=>{const e=p.map((a,i)=>[a[0]-cx-F[i][0],a[1]-cy-F[i][1]]);p.forEach((a,i)=>{let sx=0,sy=0;nb[i].forEach(j=>{sx+=e[j][0]-e[i][0];sy+=e[j][1]-e[i][1]});if(!i){sx-=1.5*e[i][0];sy-=1.5*e[i][1]}a[0]+=.05*sx;a[1]+=.05*sy})};reset();if(matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<500;i++)step();drawMa()}else{let vis=true;const loop=()=>{if(vis){step();drawMa();if(++n>560)reset()}requestAnimationFrame(loop)};const io=new IntersectionObserver(en=>{vis=en[0].isIntersecting});io.observe(svg);loop()}})();

(()=>{const q=id=>document.getElementById(id),svg=q('sim');if(!svg)return;let S=7,seed=0,R=null;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const A=[1.12,.95,1.25],N=120,L=3,YR=4;const draw=()=>{if(!R)return;const W=Math.max(300,svg.clientWidth||700),H=W<520?240:300,m={l:34,r:12,t:12,b:44},iw=W-m.l-m.r,ih=H-m.t-m.b;svg.setAttribute('viewBox','0 0 '+W+' '+H);const X=k=>m.l+k/N*iw,Y=v=>m.t+ih/2-Math.max(-YR,Math.min(YR,v))/YR*ih/2,P=a=>a.map((v,k)=>(k?'L':'M')+X(k).toFixed(1)+','+Y(v).toFixed(1)).join('');let g='';[-2,0,2].forEach(v=>{g+=`<line x1='${m.l}' x2='${m.l+iw}' y1='${Y(v)}' y2='${Y(v)}' stroke='var(--rule)'/><text x='${m.l-6}' y='${Y(v)+4}' text-anchor='end'>${v}</text>`});[-L,L].forEach(v=>{g+=`<line x1='${m.l}' x2='${m.l+iw}' y1='${Y(v)}' y2='${Y(v)}' stroke='var(--mute)' stroke-dasharray='5 4'/>`});g+=`<text x='${m.l+iw-2}' y='${Y(L)-6}' text-anchor='end'>safety limit</text><text x='${m.l+iw-2}' y='${Y(-L)+16}' text-anchor='end'>safety limit</text>`;const cols=['var(--rule)','color-mix(in srgb,var(--mute) 45%,var(--card))','var(--orsoft)'],sy=m.t+ih+8;R.md.forEach((md,k)=>{g+=`<rect x='${X(k)}' y='${sy}' width='${X(k+1)-X(k)+.5}' height='14' fill='${cols[md]}'/>`});g+=`<path d='${P(R.o)}' fill='none' stroke='var(--mute)' stroke-width='2' stroke-dasharray='6 4'/><path d='${P(R.c)}' fill='none' stroke='#ff4f00' stroke-width='3.5' stroke-linejoin='round'/>`;if(R.vi>=0)g+=`<circle cx='${X(R.vi)}' cy='${Y(R.o[R.vi])}' r='5' fill='var(--card)' stroke='var(--ink)' stroke-width='2'/>`;g+=`<text x='${m.l}' y='${H-6}'>Strip: which mode is active</text><text x='${m.l+iw}' y='${H-6}' text-anchor='end'>time →</text>`;svg.innerHTML=g};const run=()=>{seed=S;const d=+q('dist').value,per=+q('per').value,late=q('late').checked;q('dv').textContent=d.toFixed(2);q('pv').textContent=per+' steps';const w=[],md=[];let cu=0;for(let k=0;k<N;k++){if(k%per===0)cu=Math.floor(rnd()*3);md.push(cu);w.push((rnd()*2-1)*d)}const o=[2],c=[2];for(let k=0;k<N;k++){o.push(A[md[k]]*o[k]+w[k]);const mm=late&&k>0?md[k-1]:md[k];const u=Math.max(-1.2,Math.min(1.2,-(A[mm]-.3)*c[k]));c.push(A[md[k]]*c[k]+u+w[k])}const pk=a=>Math.max(...a.map(Math.abs)),vi=o.findIndex(x=>Math.abs(x)>L),cv=c.findIndex(x=>Math.abs(x)>L);R={o,c,md,vi};q('ro1').textContent=vi<0?'Stays inside (peak '+pk(o).toFixed(1)+')':'Crosses the limit at step '+vi;q('ro2').textContent=cv<0?'Stays inside (peak '+pk(c).toFixed(1)+')':'Crosses the limit at step '+cv;q('ro3').textContent=md.filter((x,k)=>k&&x!==md[k-1]).length+' mode changes';draw()};['dist','per','late'].forEach(id=>q(id).addEventListener('input',run));q('again').addEventListener('click',()=>{S+=1;run()});new ResizeObserver(draw).observe(svg);run()})();
(()=>{const bx=[...document.querySelectorAll('.sig')],r=document.getElementById('fitres'),add=document.getElementById('fitadd');if(!r)return;const T=['Nothing ticked yet. Tick what applies and we will suggest a first step.','This may not need advanced control, but a short feasibility study (1 to 2 weeks) would tell you for sure.','Likely a control problem. A feasibility study (1 to 2 weeks) would confirm the right method.','Good fit. A proof of concept (4 to 8 weeks) on your data would give you evidence before you invest.','Good fit. A proof of concept (4 to 8 weeks) on your data would give you evidence before you invest.','Strong fit. We would suggest a proof of concept first, then a full project.','Strong fit. We would suggest a proof of concept first, then a full project.'];const upd=()=>{const n=bx.filter(b=>b.checked).length;r.textContent=(n?n+' of '+bx.length+' signals apply. ':'')+T[n];add.hidden=!n};bx.forEach(b=>b.addEventListener('change',upd));add.addEventListener('click',()=>{const l=bx.filter(b=>b.checked).map(b=>b.parentElement.textContent.trim());try{sessionStorage.setItem('hcfit','What applies to us: '+l.join('; ')+'. ')}catch(e){}});upd()})();
(()=>{const L={chem:'Chemical and process',energy:'Energy and power',mfg:'Manufacturing and robotics',trans:'Transport and aerospace',health:'Healthcare and public health',water:'Water and environment',food:'Agriculture and food'};const cards=[...document.querySelectorAll('.case')],fb=[...document.querySelectorAll('.fbtn')],cnt=document.getElementById('ccount');if(!cnt)return;const sp=s=>(s||'').split(' ').filter(Boolean);cards.forEach(c=>{const d=sp(c.dataset.d),a=sp(c.dataset.a);c.querySelector('.sect').textContent=d.length?d.map(k=>L[k]).join(' / '):'Method used across sectors';c.querySelector('.chips').innerHTML=a.map(k=>`<span>${L[k]}</span>`).join('');c.querySelector('.also').hidden=!a.length});const apply=k=>{fb.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===k)));let n=0;cards.forEach(c=>{const dir=k==='all'||sp(c.dataset.d).includes(k),tr=sp(c.dataset.a).includes(k),vis=dir||tr;c.hidden=!vis;if(vis){n++;c.querySelector('.bd').textContent=k==='all'?'':dir?'Our research area':'Method carries over'}});cnt.textContent=n+(n===1?' project':' projects')+' shown'};fb.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.f)));apply('all')})();
(()=>{const b=document.getElementById('th'),r=document.documentElement;if(!b)return;const cur=()=>r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');const lab=()=>{b.textContent=cur()==='dark'?'Light mode':'Dark mode'};lab();b.addEventListener('click',()=>{r.dataset.theme=cur()==='dark'?'light':'dark';try{localStorage.setItem('hctheme',r.dataset.theme)}catch(e){}lab()})})();
(()=>{const svg=document.getElementById('hcfig');if(!svg)return;const W=480,H=300,m={l:44,r:16,t:20,b:64},iw=W-m.l-m.r,ih=H-m.t-m.b;const X=t=>m.l+t/24*iw,Y=v=>m.t+ih-(v-40)/(300-40)*ih;const meals=[7.5,12.5,19];const g=(t,base,amp,tau)=>base+meals.reduce((a,tm)=>t>tm?a+amp*((t-tm)/tau)*Math.exp(1-(t-tm)/tau):a,0);const P=f=>{let d='';for(let i=0;i<=240;i++){const t=i/10;d+=(i?'L':'M')+X(t).toFixed(1)+','+Y(f(t)).toFixed(1)}return d};let h='';h+=`<rect x='${m.l}' y='${Y(180)}' width='${iw}' height='${Y(70)-Y(180)}' fill='var(--orsoft)'/>`;[70,180].forEach(v=>{h+=`<line x1='${m.l}' x2='${m.l+iw}' y1='${Y(v)}' y2='${Y(v)}' stroke='var(--mute)' stroke-dasharray='4 4'/><text x='${m.l-6}' y='${Y(v)+4}' text-anchor='end'>${v}</text>`});h+=`<text x='${m.l+6}' y='${Y(70)-8}'>Target range</text><text x='${m.l}' y='13'>Glucose (mg/dL)</text>`;h+=`<path class='gdraw' pathLength='1' d='${P(t=>g(t,135,120,1.1))}' fill='none' stroke='var(--mute)' stroke-width='3'/>`;h+=`<path class='gdraw' pathLength='1' d='${P(t=>g(t,112,52,0.9))}' fill='none' stroke='#ff4f00' stroke-width='4'/>`;const by=m.t+ih+10;meals.forEach(tm=>{const x=X(tm-0.3);h+=`<rect x='${x-5}' y='${by}' width='10' height='18' rx='2' fill='#ff4f00'/><text x='${x+9}' y='${by+14}'>dose</text>`});[0,6,12,18,24].forEach(t=>{h+=`<text x='${X(t)}' y='${H-8}' text-anchor='${t===0?'start':t===24?'end':'middle'}'>${String(t).padStart(2,'0')}:00</text>`});h+=`<text x='${m.l+iw}' y='${Y(285)}' text-anchor='end'>without optimised dosing</text>`;svg.innerHTML=h})();
const f=document.getElementById('f'),out=document.getElementById('out');
const v=id=>document.getElementById(id).value.trim();
const esc=x=>x.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(f){
try{const pf=sessionStorage.getItem('hcfit');if(pf){document.getElementById('msg').value=pf;sessionStorage.removeItem('hcfit')}}catch(e){}
f.addEventListener('submit',async e=>{
  e.preventDefault();
  out.hidden=false;out.className='done';
  if(!v('nm')||!v('em')||!v('msg')){out.textContent='Please fill in your name, email and a short description of the problem.';return}
  if(document.getElementById('hp').value){return}
  const to=document.getElementById('mail').textContent.trim();
  const subj=`Problem brief: ${v('area')} (${v('kind')})`;
  const body=`Name: ${v('nm')}\nEmail: ${v('em')}\nOrganisation: ${v('org')}\nSector: ${v('kind')}\nApplication: ${v('area')}\n\n${v('msg')}`;
  const btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Sending...';
  out.textContent='Sending your message...';
  try{
    const r=await fetch('https://formsubmit.co/ajax/'+to,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({_subject:subj,_template:'table',_replyto:v('em'),Name:v('nm'),Email:v('em'),Organisation:v('org'),Sector:v('kind'),Application:v('area'),Message:v('msg')})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||String(j.success)!=='true')throw new Error('send failed');
    out.textContent='Thank you. Your message has been sent and we will reply within two working days.';
    ['nm','em','org','msg'].forEach(id=>document.getElementById(id).value='');
  }catch(err){
    const gm=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    const href=`mailto:${to}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    out.innerHTML=`We could not send it automatically. <a href="${esc(gm)}" target="_blank" rel="noopener"><strong>Send it with Gmail</strong></a>, use <a href="${esc(href)}">another email app</a>, or write to <code>${esc(to)}</code>.`;
  }finally{btn.disabled=false;btn.textContent='Send message'}
});
}
}
