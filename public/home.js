/* Home page: live demo, price estimator, work previews. Everything runs in the browser; nothing is sent anywhere. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TICK='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="m2.5 7.500 3 3 6-6.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- live demo ---------- */
const L=$('#left'),R=$('#right'),live=$('#live'),tabs=$$('.tabs button');
let run=0,cur='order';
const say=t=>{live.textContent=t};
class Stop extends Error{}
/* a run ends quietly when the visitor restarts or changes tab */
const timer=id=>ms=>new Promise((ok,no)=>setTimeout(()=>id===run?ok():no(new Stop),calm.matches?ms*.4:ms));
const go=async f=>{const id=++run;try{await f(timer(id))}catch(e){if(!(e instanceof Stop))throw e}};
const steps=names=>{R.innerHTML=`<h3>What our software does</h3><ol class="log">${names.map(n=>`<li><span class="d">${TICK}</span><b>${n}</b><div class="x"><div><div class="p"></div></div></div></li>`).join('')}</ol>`;
  const li=$$('.log>li',R);
  return{on(i,t){li[i].className='on';if(t)$('b',li[i]).innerHTML=t;say($('b',li[i]).textContent)},
    ok(i,t){li[i].className='ok';if(t)$('b',li[i]).innerHTML=t},stop(i,t){li[i].className='stop';if(t)$('b',li[i]).innerHTML=t;say($('b',li[i]).textContent)},
    show(i,h){const x=$('.x',li[i]);$('.p',x).innerHTML=h;requestAnimationFrame(()=>x.classList.add('in'));return $('.p',x)},li}};
const toRight=()=>{if(innerWidth<=820)R.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'center'})};
const choose=box=>new Promise(ok=>$$('button',box).forEach(b=>b.onclick=()=>{$$('button',box).forEach(x=>x.disabled=true);ok(b.dataset.v)}));
/* a choice waits for the visitor, and is dropped if the demo restarts meanwhile */
const pick=async(box,wait)=>{const v=await choose(box);await wait(150);return v};

/* 1. an order that arrives as a message */
const STOCK={'blue kurta':{S:4,M:5,L:3},'white shirt':{S:6,M:2,L:4}};
function order(){
  const o=(a,s)=>a.map(x=>`<option${x==s?' selected':''}>${x}</option>`).join('');
  L.innerHTML=`<h3>Your customer</h3><div class="chat" id="chat"><div class="msg biz"><small>Your shop</small>Hello! What would you like to order?</div></div>
  <div class="make" id="make">Hi, I need <select id="q" aria-label="How many">${o([1,2,3,4,5,6],2)}</select> <select id="it" aria-label="Item">${o(['blue kurta','white shirt'])}</select> in size <select id="sz" aria-label="Size">${o(['S','M','L'],'L')}</select> by <select id="dy" aria-label="Day">${o(['Wednesday','Friday','Monday'],'Friday')}</select></div>
  <div class="send"><button class="act nudge" id="send">Send the order</button><p class="hint">Try asking for 6.</p></div>`;
  steps(['Reads the message','Checks the stock','Creates the order','Replies to the customer']);
  $('#send').onclick=()=>go(async wait=>{
    const q=+$('#q').value,it=$('#it').value,sz=$('#sz').value,dy=$('#dy').value,have=STOCK[it][sz],many=n=>`${n} ${it}${n>1?'s':''}`;
    $('#make').hidden=true;$('.send',L).hidden=true;
    const chat=$('#chat');chat.innerHTML=`<div class="msg biz"><small>Your shop</small>Hello! What would you like to order?</div><div class="msg me"><small>Customer</small>Hi, I need <mark>${q}</mark> <mark>${it}${q>1?'s':''}</mark> in size <mark>${sz}</mark> by <mark>${dy}</mark></div>`;
    const s=steps(['Reads the message','Checks the stock','Creates the order','Replies to the customer']);
    const reply=t=>{chat.insertAdjacentHTML('beforeend',`<div class="msg biz"><small>Your shop</small>${t}</div>`);say('Reply sent: '+t)};
    toRight();await wait(600);s.on(0);
    const p=s.show(0,'<div class="tags"></div>'),names=['Quantity','Item','Size','Needed by'];
    const mk=$$('mark',chat);for(let i=0;i<4;i++){mk[i].classList.add('h');$('.tags',p).insertAdjacentHTML('beforeend',`<span>${names[i]}: ${esc(mk[i].textContent)}</span>`);await wait(380)}
    s.ok(0);s.on(1);
    const b=s.show(1,`<div class="box4">${'<i></i>'.repeat(have)}<span>${have} in stock, size ${sz}</span></div>`);await wait(700);
    const bx=$$('i',b);for(let i=0;i<Math.min(q,have);i++){bx[i].classList.add('t');await wait(170)}
    let sendN=q,later=0,asked=q>have;
    if(q>have){
      $('span',b).insertAdjacentHTML('beforebegin','<i class="m"></i>'.repeat(q-have));$('span',b).textContent=`${q-have} short`;await wait(500);
      s.stop(1,'Not enough stock, so it asks you');
      const a=document.createElement('div');a.className='yours';a.style.marginTop='10px';
      a.innerHTML=`<p><b>Your call.</b> They want ${q}, you have ${have}.</p><div class="btns"><button class="act" data-v="split">Send ${have} now, ${q-have} later</button><button class="act alt" data-v="less">Offer only ${have}</button></div>`;
      b.append(a);const v=await pick(a,wait);a.remove();s.ok(1,'You decided, it carries on');sendN=have;later=v==='split'?q-have:0;
    }else s.ok(1,`Checks the stock`);
    s.on(2);await wait(650);
    s.show(2,`<div class="rowx"><span>Order 1042: ${many(sendN)}, size ${sz}${later?`, then ${later} more`:''}</span><em>${later||sendN===q?'Ready to pack':'Waiting for a yes'}</em></div>`);s.ok(2);await wait(650);
    s.on(3);await wait(700);
    reply(later?`We have ${have} ready for ${dy}. The other ${later} will follow. Is that okay?`:sendN<q?`We have ${have} in size ${sz} right now. Shall we send ${have===1?'it':'those'} by ${dy}?`:`Done. ${many(q)}, size ${sz}, will reach you by ${dy}.`);
    s.ok(3);s.show(3,`<p class="end">${asked?"You made one decision. The rest ran by itself.":"You typed nothing."} <a href="/ai-agents">AI agents like this start from ₹15,000</a></p>`);
  });
}

/* 2. a booking, and a second person who wants the same time */
const DAY=['9:30','10:00','10:30','11:00','11:30','12:00'],TAKEN=['10:00','11:30'];
function booking(){
  L.innerHTML=`<h3>Your booking page, Tuesday</h3><div class="slots">${DAY.map(t=>`<button data-t="${t}"${TAKEN.includes(t)?' disabled class="gone"':''}>${t}</button>`).join('')}</div><div class="say2"><p class="hint">Pick a free time.</p></div>`;
  steps(['Checks the time is still free','Holds it for one person','Confirms and sets a reminder']);
  const msg=$('.say2',L),btn=t=>$(`.slots [data-t="${t}"]`,L);
  const diary=(mine,two)=>`<div class="day">${DAY.map(t=>`<div class="${t===mine?'a':t===two?'b':''}">${t}<b>${t===mine?'You':t===two?'Ravi':TAKEN.includes(t)?'Booked':'Free'}</b></div>`).join('')}</div>`;
  $$('.slots button',L).forEach(x=>x.onclick=()=>go(async wait=>{
    const t=x.dataset.t;$$('.slots button',L).forEach(b=>{b.disabled=true});x.classList.add('mine');
    msg.innerHTML='<p class="hint">Booking your time.</p>';
    const s=steps(['Checks the time is still free','Holds it for one person','Confirms and sets a reminder']);toRight();
    await wait(450);s.on(0);await wait(750);s.ok(0);s.on(1);await wait(750);s.show(1,diary(t));s.ok(1);await wait(600);s.on(2);await wait(750);s.ok(2);
    msg.innerHTML=`<div class="msg biz">You're booked for ${t} on Tuesday. We'll remind you the day before.</div><button class="act" id="ravi">Now send Ravi for ${t} too</button>`;say(`Booked for ${t}`);
    await new Promise(ok=>$('#ravi').onclick=ok);await wait(50);
    $('#ravi').remove();x.classList.add('no');msg.innerHTML='<p class="hint">Ravi taps the same time.</p>';
    const z=steps(['Ravi asks for '+t,'The database refuses a second booking','Offers the nearest free time']);toRight();
    await wait(450);z.on(0);await wait(700);z.ok(0);z.on(1);await wait(850);z.stop(1,`Refused: ${t} is yours`);await wait(800);z.on(2);
    const i=DAY.indexOf(t),n=DAY.map((d,k)=>[Math.abs(k-i),d]).filter(([k,d])=>k&&!TAKEN.includes(d)).sort((a,b)=>a[0]-b[0])[0][1];await wait(700);
    btn(n).classList.add('two');z.show(2,diary(t,n)+`<p class="end" style="margin-top:12px">Two people, no clash, no phone calls. <a href="/services#websites">Booking sites start from ₹25,000</a></p>`);z.ok(2,`Ravi gets ${n} instead`);
    msg.innerHTML=`<div class="msg biz"><small>To Ravi</small>${t} was just taken. ${n} is free and we've kept it for you.</div>`;say(`Ravi gets ${n} instead`);
  }));
}

/* 3. the visitor breaks a site, then fixes it */
function down(){
  L.innerHTML=`<h3>Your website</h3><div class="win" id="win"><div class="u"><i></i><i></i><i></i><span>yourshop.example</span></div><div class="pg"><div class="shop"><b>Your shop</b><div class="g"><i></i><i></i><i></i></div></div><div class="dead"><b>This site can't be reached</b><span>Customers see this</span></div></div></div>
  <div class="up" id="up">${'<i></i>'.repeat(34)}</div><div class="cap"><span>Earlier</span><span id="st">Working</span></div><button class="act red" id="kill">Take the site down</button>`;
  steps(['Notices the site is down','Checks again, to be sure','Alerts the engineer on call','Finds what changed','Brings the site back']);
  const bars=$$('#up i'),win=$('#win');let k=34;const shift=c=>{const u=$('#up');u.firstElementChild.remove();const i=document.createElement('i');i.className=c;u.append(i)};
  $('#kill').onclick=()=>go(async wait=>{
    const tm=t=>`<time>${t}</time>`;$('#kill').disabled=true;win.classList.add('down');$('#st').textContent='Down';shift('r');
    const s=steps(['Notices the site is down','Checks again, to be sure','Alerts the engineer on call','Finds what changed','Brings the site back']);toRight();
    await wait(600);s.on(0);shift('r');await wait(700);s.ok(0,tm('10:42')+'Notices the site is down');s.on(1);shift('r');await wait(800);s.ok(1,tm('10:43')+'Still down, so it’s real');s.on(2);shift('r');await wait(800);s.ok(2,tm('10:43')+'Alerts the engineer on call');s.on(3);shift('r');await wait(900);
    s.stop(3,tm('10:45')+'A new version went out at 10:40');
    const box=s.show(3,`<div class="yours"><p><b>You're the engineer.</b> What do you do?</p><div class="btns"><button class="act alt" data-v="re">Restart the server</button><button class="act" data-v="back">Put the last version back</button></div></div>`);
    let v=await pick(box,wait);
    if(v==='re'){
      win.classList.remove('down');$('#st').textContent='Working?';shift('');say('The site is back, for a moment');await wait(1300);win.classList.add('down');$('#st').textContent='Down again';shift('r');
      const b2=s.show(3,`<div class="yours"><p><b>It came back, then fell over again.</b> The faulty version is still there.</p><div class="btns"><button class="act" data-v="back">Put the last version back</button></div></div>`);say('It fell over again');await pick(b2,wait);
    }
    s.ok(3,tm('10:45')+'Finds the faulty new version');$('.x',s.li[3]).classList.remove('in');s.on(4);await wait(900);
    win.classList.remove('down');$('#st').textContent='Working';shift('');await wait(250);shift('');shift('');
    s.ok(4,tm(v==='re'?'10:52':'10:48')+'Brings the site back');say('The site is back');
    s.show(4,`<dl class="rep"><div><dt>Cause</dt><dd>A faulty update at 10:40</dd></div><div><dt>Down for</dt><dd>${v==='re'?'10':'6'} minutes</dd></div><div><dt>Next time</dt><dd>Updates go to a copy first</dd></div></dl><p class="end" style="margin-top:12px">You also get this as a written report. <a href="/services#support">Support starts from ₹5,000 a month</a></p>`);
    $('#kill').disabled=false;$('#kill').textContent='Break it again';
  });
}
const SCENES={order,booking,down};
const open=(n,focus)=>{run++;cur=n;tabs.forEach(t=>{const on=t.dataset.s===n;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on&&focus)t.focus()});$('#panel').setAttribute('aria-labelledby','tab-'+n);SCENES[n]()};
tabs.forEach((t,i)=>{t.onclick=()=>open(t.dataset.s);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();open(tabs[(i+d+3)%3].dataset.s,true)}}});
$('#again').onclick=()=>{open(cur);if(innerWidth<=820)$('.demo').scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'})};
open('order');

/* ---------- price estimator ---------- */
const inr=n=>'₹'+n.toLocaleString('en-IN'),usd=n=>'$'+n.toLocaleString('en-US');
const opts=$$('.opt input[type=checkbox]');let flows=1;
const est=()=>{
  const on=opts.filter(o=>o.checked).map(o=>{const n=o.dataset.q?flows:1;return{name:o.dataset.n+(n>1?` × ${n}`:''),p:+o.dataset.p*n,c:o.dataset.c,m:!!o.dataset.m}});
  const f=x=>(x.c==='usd'?usd:inr)(x.p)+(x.m?' a month':'');
  $('#lines').innerHTML=on.length?on.map(x=>`<li><span>${esc(x.name)}</span><span>${f(x)}</span></li>`).join(''):'<li class="none">Nothing picked yet.</li>';
  const sum=(c,m)=>on.filter(x=>x.c===c&&x.m===m).reduce((a,x)=>a+x.p,0),a=sum('inr',false),b=sum('usd',false),m=sum('inr',true);
  const rows=[];if(a)rows.push(['Starts from',inr(a)]);if(b)rows.push([a?'Plus, in dollars':'Starts from',usd(b)]);if(m)rows.push([a||b?'Then, each month':'Each month',inr(m)]);
  if(!rows.length)rows.push(['Starts from','₹0']);
  $('#sum').innerHTML=rows.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('#mini').innerHTML='Starts from <b>'+([a&&inr(a),b&&usd(b)].filter(Boolean).join(' + ')||(m?inr(m)+' a month':'₹0'))+'</b>';
  const btn=$('#ask');btn.setAttribute('aria-disabled',!on.length);if(on.length){btn.tabIndex=0;btn.href='mailto:abhishek@sageandstone.in?subject='+encodeURIComponent('Quote for '+on.map(x=>x.name).join(', '))+'&body='+encodeURIComponent('Hi,\n\nI would like a quote for:\n'+on.map(x=>'- '+x.name+' (from '+f(x)+')').join('\n')+'\n\nAbout my business:\n')}else{btn.tabIndex=-1;btn.removeAttribute('href')}
  $('#flows').textContent=flows};
opts.forEach(o=>o.addEventListener('change',est));
$$('.qty button').forEach(b=>b.onclick=e=>{e.preventDefault();flows=Math.max(1,Math.min(9,flows+ +b.dataset.d));est()});
est();

/* ---------- work previews ---------- */
$$('button.card[data-d]').forEach(b=>b.onclick=()=>$('#'+b.dataset.d).showModal());
$$('dialog').forEach(d=>{$('.shut',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})});
const call=$('#call');call.oninput=()=>{const v=call.value.toUpperCase().replace(/[^A-Z0-9 ]/g,'').slice(0,12);if(call.value.toUpperCase()!==v)call.value=v;const t=$('#callout');t.textContent=v||'CALLSIGN';t.setAttribute('font-size',Math.min(58,Math.round(430/Math.max(6,(v||'CALLSIGN').length))))};
const shots=$$('.phone img');let sh=0;const showShot=n=>{sh=(n+shots.length)%shots.length;shots.forEach((i,k)=>i.hidden=k!==sh);$('#pos').textContent=`Screen ${sh+1} of ${shots.length}`};
$('#nextShot').onclick=()=>showShot(sh+1);showShot(0);

/* ---------- numbers and sections on scroll ---------- */
const count=e=>{const end=+e.dataset.to,suf=e.dataset.suf||'';if(calm.matches)return;const t0=performance.now(),d=900;const f=t=>{const p=Math.min(1,(t-t0)/d);e.textContent=Math.round(end*(1-(1-p)**3))+suf;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');$$('[data-to]',e.target).forEach(count);io.unobserve(e.target)}),{rootMargin:'0px 0px -8% 0px'});
  $$('.rv').forEach(e=>io.observe(e));
}else $$('.rv').forEach(e=>e.classList.add('in'));
})();
