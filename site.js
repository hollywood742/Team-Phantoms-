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

const originalBrands=[{"name": "Team Phantom Black", "slug": "black", "short": "PB", "color": "#e0b23d", "logo": "team-black.png"}, {"name": "Team Cypher", "slug": "cypher", "short": "TC", "color": "#22d3ee", "logo": "team-cypher.png"}, {"name": "Team Ghost", "slug": "ghost", "short": "TG", "color": "#ef4444", "logo": "team-ghost.png"}];
const brandKey=n=>String(n||'').toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^team/,'').replace(/esports$/,'');
const sameBrand=(a,b)=>brandKey(a)===brandKey(b);
const mergeEsports=(live,extra=[])=>{
 const brands=originalBrands.map(b=>({...b,...(extra.find(x=>sameBrand(x.name,b.name))||{}),logo:b.logo,slug:b.slug}));
 const all=[...brands,...extra.filter(b=>!brands.some(x=>sameBrand(x.name,b.name)))];
 return [...all.map(b=>{const t=live.find(x=>sameBrand(x.name,b.name)||brandKey(x.name)===b.slug);return {...(t||{}),name:b.name,brand:b,registered:!!t};}),...live.filter(t=>!all.some(b=>sameBrand(t.name,b.name)||brandKey(t.name)===b.slug)).map(t=>({...t,registered:true}))];
};

const main=$('main'),pg=document.body.dataset.page;
const pages={
async home(){
 const S=await get('site');
 const links=S.links||{};
 main.innerHTML=`<div class="home-hero"><div class="home-copy"><p class="eyebrow">ROCKET LEAGUE ESPORTS ORGANIZATION</p><h1>TEAM<br><span>PHANTOM</span></h1><p class="lead">Compete. Improve. Represent. A home for competitive players and a community for every rank.</p><div class="row">${int('Explore esports','esports.html','fill')}${ext('Join Discord',links.discord)||int('Join Team Phantom','join.html')}</div></div><div class="home-emblem"><img src="logo.png" alt="Team Phantom logo"></div></div>
 <div class="home-strip"><span>01 / COMPETITIVE ESPORTS</span><span>02 / FRANCHISE LEAGUES</span><span>03 / COMMUNITY</span></div>
 <section class="home-section"><p class="eyebrow">01 / REPRESENT</p><h2>Competitive esports</h2><p class="home-description">Meet the teams representing Team Phantom in competitive Rocket League.</p><div id="home-teams" class="grid"><p class="meta">Loading official teams…</p></div><div class="row home-actions">${int('All esports teams','esports.html')}${ext('Apply for tryouts',links.tryouts)||int('Tryout information','join.html')}</div></section>
 <section class="home-section"><p class="eyebrow">02 / COMPETE</p><h2>Team Phantom Championship Series</h2><p class="home-description">Three leagues. One 2v2 franchise competition. Find your division.</p><div class="grid">${[['Uprising','Silver 1 – Platinum 3','#38bdf8'],['Ascent','Diamond 1 – Champion 1','#a78bfa'],['Eclipse','Champion 2 – Supersonic Legend','#f59e0b']].map(([n,r,c],i)=>`<a class="home-league" style="--c:${c}" href="tpcs.html?league=${encodeURIComponent(n)}"><span class="eyebrow">DIVISION 0${i+1}</span><h3>${n}</h3><p>${r}</p><span class="home-link">Explore league →</span></a>`).join('')}</div></section>
 <section class="home-community"><div><p class="eyebrow">03 / IMPROVE</p><h2>More than a team.</h2><p>Find teammates, develop your skills through coaching, and be part of the Team Phantom community.</p></div><div class="row">${int('Explore community','community.html')}${int('Join us','join.html','fill')}</div></section>`;
 const renderHome=teams=>{$('#home-teams').innerHTML=teams.map(t=>{const b=t.brand;return `<a class="home-team" href="team.html?t=${encodeURIComponent(b?.slug||t.name)}" style="--c:${e(b?.color||'#8b5cf6')}">${b?logo(b):'<span class="mono">PH</span>'}<h3>${e(t.name)}</h3><span class="home-link">View roster →</span></a>`;}).join('');};
 renderHome(mergeEsports([]));
 try {const {f,db}=await fb();const snap=await f.getDoc(f.doc(db,'site','phantom_hq'));if(snap.exists())renderHome(mergeEsports(snap.data().esports||[]));}catch(err){console.warn('Live esports unavailable',err);}

},
async esports(){
  main.innerHTML=`<div class="hero"><h1>Esports</h1><p class="lead">Team Phantom competitive Rocket League.</p></div><p id="hq-status" class="meta" role="status">Loading live esports data…</p>`;
},
async team(){
  main.innerHTML=`<div class="hero"><h1>Esports team</h1>${int('Back to esports','esports.html')}</div><p id="hq-status" class="meta" role="status">Loading live esports data…</p>`;
},
async tpcs(){
  main.innerHTML=`<div class="hero"><h1>Team Phantom Championship Series</h1></div><p id="hq-status" class="meta" role="status">Loading live competition data…</p>`;
},
async community(){
  const [C,S]=await Promise.all([get('community').catch(()=>({})),get('site').catch(()=>({}))]);
  const invite=C.discord||S.links?.discord;
  main.innerHTML=`<div class="hero"><p class="eyebrow">ALL RANKS. ONE PHANTOM.</p><h1>Team Phantom Community</h1><p class="lead">A welcoming Rocket League community for players of every rank.</p></div>`
  +sec('About our community','<p>Whether you play casually or want to improve, Team Phantom is a place to connect with other Rocket League players.</p>')
  +`<div class="grid"><article class="card"><h3>Find teammates</h3><p>Meet players for casual games, ranked matches and private games.</p></article><article class="card"><h3>Coaching &amp; events</h3><p>Improve your game through coaching opportunities, community tournaments and King of the Hill events.</p></article></div>`
  +sec('Join our Discord',`<p>Meet the community and get involved.</p><div class="row">${ext('Join our Discord',invite,'fill')||int('Join Team Phantom','join.html','fill')}</div>`);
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
 const ranges=['Silver 1 – Platinum 3','Diamond 1 – Champion 1','Champion 2 – Supersonic Legend'];
 let active=Math.max(0,leagues.findIndex(l=>l.toLowerCase()===(new URLSearchParams(location.search).get('league')||'').toLowerCase()));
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
 else {
 const brand=t=>t.brand;
 const teams=mergeEsports(d.esports||[]);
 const slug=new URLSearchParams(location.search).get('t');
 const selected=teams.find(t=>brand(t)?.slug===slug||t.name===slug);
 const record=t=>{if(!t.registered)return 'Roster not yet published';const r=t.scrims||[];return r.length?`${r.filter(x=>x.wins>x.losses).length}-${r.filter(x=>x.wins<x.losses).length}`:'No completed scrims';};
 const details=t=>sec('Official roster',tbl(['Player','Position'],(t.roster||[]).map(r=>[e(r.name),e(r.position)])))+sec('Completed scrims',tbl(['Opponent','Date','Score'],(t.scrims||[]).map(r=>[e(r.opponent),e(r.scheduled),e(r.wins+'-'+r.losses)])));
 if(pg==='esports'){
 panel.innerHTML=sec('Official esports teams',`<div class="grid">${teams.map(t=>{const b=brand(t);return `<article class="card" style="--c:${e(b?.color||'inherit')}">${b?logo(b):''}<h3>${e(t.name)}</h3><p>Scrim series record: ${e(record(t))}</p>${int('View roster','team.html?t='+encodeURIComponent(b?.slug||t.name))}</article>`;}).join('')||'<p>No esports teams registered yet.</p>'}</div>`);
 }else if(selected){const b=brand(selected);document.title=selected.name+' | Team Phantom';main.innerHTML=`<div class="hero" style="--c:${e(b?.color||'inherit')}">${b?logo(b):''}<h1>${e(selected.name)}</h1><p class="meta">Scrim series record: ${e(record(selected))}</p>${int('Back to esports','esports.html')}</div>`;panel.innerHTML=selected.registered?details(selected):'<p class="meta">Roster not yet published in Phantom HQ.</p>';}
 else {panel.innerHTML='<p class="tbc">This team is not currently registered in Phantom HQ.</p>';}
 panel.innerHTML+=`<p class="meta">Last published: ${e(new Date(d.updated).toLocaleString())}</p>`;
 }
 // Wait for the existing page renderer to finish before appending.
 const attach=()=>{if(main.querySelector('section')||main.querySelector('.hero')){if(pg==='tpcs'){
 main.querySelector('#hq-status')?.remove();
 main.append(panel);
 }else {main.querySelector('#hq-status')?.remove();main.append(panel);}return true;}return false;};
 if(!attach()){const observer=new MutationObserver(()=>{if(attach())observer.disconnect();});observer.observe(main,{childList:true});}
})().catch(err=>{console.warn('Phantom HQ data unavailable',err);const status=main.querySelector('#hq-status');if(status)status.textContent='Live competition data is currently unavailable. Please refresh later.';});
