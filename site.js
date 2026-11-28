const $=s=>document.querySelector(s);
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let FB;const fb=()=>FB||(FB=(async()=>{const V='https://www.gstatic.com/firebasejs/10.13.0/';const[a,f,u]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-firestore.js'),import(V+'firebase-auth.js')]);const app=a.initializeApp({apiKey:"AIzaSyC6i3NNQKLYc1tDD3txmpdGJpctFqTM-nI",authDomain:"the-phantoms-2026.firebaseapp.com",projectId:"the-phantoms-2026",appId:"1:362336193601:web:a9cbfd8c293df8b9d58ac0"});return{f,u,db:f.getFirestore(app),auth:u.getAuth(app)}})());
// Content saved from admin.html (Firebase) wins; otherwise the .json files are used.
const get=async n=>{try{const{f,db}=await fb();const s=await Promise.race([f.getDoc(f.doc(db,'site','phantom')),new Promise((_,r)=>setTimeout(r,4000))]);const v=s.exists()&&s.data().v2;if(v&&v[n])return v[n]}catch(x){}return fetch(n+'.json').then(r=>r.json())};
const TBC='<p class="tbc">Awaiting confirmation.</p>';
// External link button: only renders when a real URL exists in the data files.
const ext=(l,u,c='')=>u?`<a class="btn ${c}" href="${e(u)}" target="_blank" rel="noopener">${e(l)}</a>`:'';
const int=(l,u,c='')=>`<a class="btn ${c}" href="${u}">${e(l)}</a>`;
const sec=(t,b,id='')=>`<section id="${id}"><h2>${t}</h2>${b}</section>`;
const tbl=(h,r)=>r.length?`<div class="scroll"><table><tr>${h.map(x=>`<th>${e(x)}</th>`).join('')}</tr>${r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`:TBC;
const list=a=>a&&a.length?`<ul class="plain">${a.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:TBC;
const players=a=>tbl(['Gamertag','Rank'],(a||[]).map(p=>[e(p.gamertag),e(p.rank||'Awaiting confirmation')]));
const mrows=(ms,TT)=>ms.map(m=>[e(m.date),e(TT[m.team]?.name||m.team),e(m.opponent),e(m.tournament),e(m.result||'—'),e(m.score||'—')]);
const MH=['Date','Team','Opponent','Tournament','Result','Score'];
const rec=(M,s)=>{const f=M.filter(m=>m.team===s&&m.status==='final');if(!f.length)return 'No results yet';const w=f.filter(m=>m.result==='W').length;return `${w}-${f.length-w}`};
const logo=(t,c='logo')=>`<img class="${c}" src="${e(t.logo)}" alt="${e(t.name)} logo" data-m="${e(t.short)}">`;
document.addEventListener('error',ev=>{const i=ev.target;if(i.tagName==='IMG'&&i.dataset.m)i.outerHTML=`<span class="mono">${e(i.dataset.m)}</span>`},true);
const tcard=(t,M)=>`<article class="card" style="--c:${e(t.color)}">${logo(t)}<h3>${e(t.name)}</h3><p>Record: ${rec(M,t.slug)}</p>${int('View roster','team.html?t='+t.slug)}</article>`;
const main=$('main'),pg=document.body.dataset.page;
const pages={
async home(){
  const[S,T,M]=await Promise.all([get('site'),get('teams'),get('matches')]);const TT=Object.fromEntries(T.teams.map(t=>[t.slug,t]));
  const up=M.matches.filter(m=>m.status==='upcoming'),fin=M.matches.filter(m=>m.status==='final').slice(-5).reverse();
  main.innerHTML=`<div class="hero"><h1>COMPETE.<br><span>IMPROVE.</span><br>REPRESENT.</h1><p class="lead">${e(S.intro)}</p><div class="row">${ext('Join Discord',S.links.discord,'fill')}${int('Join us','join.html')}</div></div>`
  +sec('Our esports teams',`<div class="grid">${T.teams.map(t=>tcard(t,M.matches)).join('')}</div>`)
  +sec('Upcoming matches',tbl(MH,mrows(up,TT)))+sec('Recent results',tbl(MH,mrows(fin,TT)))
  +sec('Team Phantom Championship Series',`<p>${e(S.tpcs)}</p><div class="row" style="margin-top:12px">${int('Explore TPCS','tpcs.html')}</div>`)
  +sec('Community and coaching',`<p>${e(S.community)}</p><div class="row" style="margin-top:12px">${int('Visit the community','community.html')}</div>`)
  +sec('Recruitment',`<p>${e(S.recruit)}</p><div class="row" style="margin-top:12px">${int('See how to join','join.html')}</div>`)
  +(S.links.discord?sec('Join Discord',`<div class="row">${ext('Join our Discord',S.links.discord,'fill')}</div>`):'');
},
async esports(){
  const[T,M]=await Promise.all([get('teams'),get('matches')]);const TT=Object.fromEntries(T.teams.map(t=>[t.slug,t]));
  main.innerHTML=`<div class="hero"><h1>Esports</h1><p class="lead">Three official teams, equal status. Each represents Team Phantom independently in competitive Rocket League.</p></div>`
  +`<div class="grid">${T.teams.map(t=>tcard(t,M.matches)).join('')}</div>`
  +sec('External tournament results',tbl(MH,mrows(M.matches,TT)));
},
async team(){
  const[T,M]=await Promise.all([get('teams'),get('matches')]);const TT=Object.fromEntries(T.teams.map(t=>[t.slug,t]));
  const t=TT[new URLSearchParams(location.search).get('t')];
  if(!t){main.innerHTML=`<div class="hero"><h1>Team not found</h1><p class="lead">${int('Back to esports','esports.html')}</p></div>`;return}
  document.title=t.name+' | Team Phantom';main.style.setProperty('--c',t.color);
  main.innerHTML=`<div class="hero" style="--c:${e(t.color)}">${logo(t)}<h1 style="margin-top:14px">${e(t.name)}</h1><p class="meta">Captain: ${e(t.captain||'Awaiting confirmation')} · Record: ${rec(M.matches,t.slug)}</p></div>`
  +sec('Starting roster',players(t.starters))+sec('Substitutes',players(t.subs))
  +sec('Upcoming tournaments',list(t.tournaments))
  +sec('Match history',tbl(MH,mrows(M.matches.filter(m=>m.team===t.slug),TT)))+sec('Achievements',list(t.achievements));
},
async tpcs(){
  main.innerHTML=`<div class="hero"><h1>Team Phantom Championship Series</h1></div><p id="hq-status" class="meta" role="status">Loading live competition data…</p>`;
},
async community(){
  const C=await get('community');
  main.innerHTML=`<div class="hero"><h1>Team Phantom Community</h1><p class="lead">${e(C.about)}</p><p class="meta">${e(C.notice)}</p><div class="row">${ext('Join the Discord',C.discord,'fill')}</div></div>`
  +sec('Community roster',players(C.roster))+sec('Rocket League coaching',`<p>${e(C.coaching||'Details awaiting confirmation.')}</p>`)
  +sec('Player development',`<p>${e(C.development||'Details awaiting confirmation.')}</p>`)
  +sec('Finding teammates',`<p>${e(C.teammates||'Details awaiting confirmation.')}</p>`)+sec('Community tournaments and events',list(C.events));
},
async join(){
  const S=await get('site'),L=S.links;
  const c=(t,p,l,u)=>`<article class="card"><h3>${t}</h3><p>${p}</p>${ext(l,u,'fill')||'<p class="tbc">Link coming soon.</p>'}</article>`;
  main.innerHTML=`<div class="hero"><h1>Join Team Phantom</h1><p class="lead">Pick the path that fits you.</p></div><div class="grid">`
  +c('Esports tryouts','For competitive players who want to represent Team Phantom in external tournaments.','Apply for tryouts',L.tryouts)
  +c('TPCS registration','For players joining or taking part in our 2v2 franchise leagues.','Register for TPCS',L.tpcs)
  +c('Community membership','Join, improve, find teammates and play community events. Membership does not guarantee an esports roster spot.','Join the Discord',L.discord)+`</div>`;
},
async about(){
  const[A,T]=await Promise.all([get('leadership'),get('teams')]);
  const p=(r,n,d)=>`<article class="card"><h3>${e(n||'Awaiting confirmation')}</h3><p class="meta">${e(r)}</p><p>${e(d||'')}</p></article>`;
  main.innerHTML=`<div class="hero"><h1>About Team Phantom</h1><p class="lead">${e(A.about)}</p></div>`
  +sec('Organization',`<div class="grid">${p('Founder & Organization Manager',A.founder.name,A.founder.duties)}${p('Co-Owner',A.coOwner)}</div>`)
  +sec('Esports team captains',`<div class="grid">${T.teams.map(t=>p(t.name+' captain',t.captain)).join('')}</div>`)
  +sec('TPCS administration',`<p>${e(A.tpcsAdmin||'League administration is separate from esports team leadership. Details awaiting confirmation.')}</p>`);
}};
if(pages[pg])pages[pg]().catch(x=>{main.innerHTML='<p class="tbc" style="padding:40px 0">Could not load: '+e(x&&x.message||x)+'</p>'});

// Separate bot-managed competition section; never writes to the editor document.
if(['tpcs','esports','team'].includes(pg)) (async()=>{
 const {f,db}=await fb();
 const snap=await f.getDoc(f.doc(db,'site','phantom_hq'));
 if(!snap.exists())throw new Error('Competition data has not been published yet.');
 const d=snap.data();
 const panel=document.createElement('div');
 panel.innerHTML=sec('Phantom HQ — Live competition data',`<p class="meta">Last published: ${e(new Date(d.updated).toLocaleString())}</p>`);
 if(pg==='tpcs') {
 const leagues=['Uprising','Ascent','Eclipse'];
 const ranges=['Silver – Platinum 2','Platinum 3 – Diamond 3','Champion 1 – Grand Champion'];
 let active=0;
 panel.innerHTML+=`<div class="row" role="group" aria-label="Choose league">${leagues.map((l,i)=>`<button type="button" class="btn" data-league="${i}" style="font:inherit;cursor:pointer;background:var(--panel)" aria-pressed="false">${l}</button>`).join('')}</div><div data-league-content></div>`;
 const content=panel.querySelector('[data-league-content]');
 const render=()=>{
 const l=leagues[active], filter=(a,k='league')=>(a||[]).filter(x=>String(x[k]||'').toLowerCase()===l.toLowerCase());
 panel.querySelectorAll('[data-league]').forEach(b=>{const selected=Number(b.dataset.league)===active;b.classList.toggle('fill',selected);b.style.background=selected?'var(--p)':'var(--panel)';b.setAttribute('aria-pressed',String(selected));});
 const matches=filter(d.matches), regular=matches.filter(m=>m.stage==='Regular'), playoffs=matches.filter(m=>m.stage!=='Regular');
 const matchRows=ms=>ms.map(m=>[e(m.week),e(m.stage),e(m.home+' vs '+m.away),e(m.date||'TBD'),e(m.score||'—')]);
 const mh=['Week','Stage','Match','Date','Score'];
 content.innerHTML=`<h2>${l} League</h2><p class="meta">${ranges[active]} · Season ${e(d.season)}</p>`
 +sec('Rosters',`<div class="grid">${filter(d.teams).map(t=>`<article class="card"><h3>${e(t.name)}</h3><p>Captain: ${e(t.captain)}</p>${list(t.players)}</article>`).join('')||TBC}</div>`)
 +sec('Standings',tbl(['#','Team','W','L','Game diff'],filter(d.standings).map((t,i)=>[e(i+1),e(t.team),e(t.w),e(t.l),e(t.gf-t.ga)])))
 +sec('Weekly schedule',tbl(mh,matchRows(regular.filter(m=>!m.score))))
 +sec('Match results',tbl(mh,matchRows(regular.filter(m=>m.score))))
 +sec('Player statistics',tbl(['Player','Goals','Assists','Saves','Shots','Demos','Score'],filter(d.stats).map(s=>['username','goals','assists','saves','shots','demos','score'].map(k=>e(s[k])))))
 +sec('Free agents',tbl(['Player','Rank'],filter(d.free,'registration_league').map(p=>[e(p.username),e(p.rank)])))
 +sec('Playoffs',tbl(mh,matchRows(playoffs)));
 };
 panel.querySelectorAll('[data-league]').forEach(b=>b.addEventListener('click',()=>{active=Number(b.dataset.league);render();}));
 render();
 }
 else {let teams=d.esports;if(pg==='team'){const slug=new URLSearchParams(location.search).get('t');const T=await get('teams');const selected=T.teams.find(t=>t.slug===slug);teams=teams.filter(t=>selected&&t.name.toLowerCase()===selected.name.toLowerCase());} for(const t of teams)panel.innerHTML+=sec(e(t.name)+' — Official roster',tbl(['Player','Position'],t.roster.map(r=>[e(r.name),e(r.position)])))+sec(e(t.name)+' — Completed scrims',tbl(['Opponent','Date','Score'],t.scrims.map(s=>[e(s.opponent),e(s.scheduled),e(s.wins+'-'+s.losses)])));}
 // Wait for the existing page renderer to finish before appending.
 const attach=()=>{if(main.querySelector('section')||main.querySelector('.hero')){if(pg==='tpcs'){
 main.querySelector('#hq-status')?.remove();
 main.append(panel);
 }else main.append(panel);return true;}return false;};
 if(!attach()){const observer=new MutationObserver(()=>{if(attach())observer.disconnect();});observer.observe(main,{childList:true});}
})().catch(err=>{console.warn('Phantom HQ data unavailable',err);const status=main.querySelector('#hq-status');if(status)status.textContent='Live competition data is currently unavailable. Please refresh later.';});
