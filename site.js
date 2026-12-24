const $=s=>document.querySelector(s);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main=$('main'), pg=document.body.dataset.page;
const LEAGUES=[
  {name:'Uprising',range:'Silver 1 – Platinum 2',color:'#38bdf8',desc:'Build fundamentals and gain competitive experience.'},
  {name:'Ascent',range:'Platinum 3 – Diamond 3',color:'#a78bfa',desc:'Develop consistency and team chemistry.'},
  {name:'Eclipse',range:'Champion 1 – Champion 3',color:'#f59e0b',desc:'Compete against experienced, high-ranked players.'},
  {name:'Apex',range:'Grand Champion 1 – Supersonic Legend',color:'#f87171',desc:'The highest-ranked division of TPCS.'}
];
let FB;
const fb=()=>FB||(FB=(async()=>{
  const V='https://www.gstatic.com/firebasejs/10.13.0/';
  const [a,f,u]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-firestore.js'),import(V+'firebase-auth.js')]);
  const app=a.initializeApp({apiKey:"AIzaSyC6i3NNQKLYc1tDD3txmpdGJpctFqTM-nI",authDomain:"the-phantoms-2026.firebaseapp.com",projectId:"the-phantoms-2026",appId:"1:362336193601:web:a9cbfd8c293df8b9d58ac0"});
  return {f,u,db:f.getFirestore(app),auth:u.getAuth(app)};
})());
const timed=(promise,ms=5500)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('Request timed out')),ms);
  promise.then(v=>{clearTimeout(timer);resolve(v)},err=>{clearTimeout(timer);reject(err)});
});
async function doc(name){
  return timed((async()=>{const {f,db}=await fb();const snap=await f.getDoc(f.doc(db,'site',name));return snap.exists()?snap.data():null;})());
}
const savedContent=()=>doc('phantom').then(d=>d?.v2||{}).catch(()=>({}));
let editorContent;
const string=(value,fallback='')=>typeof value==='string'&&value.trim()&&!/\besports\b|\btryouts?\b|\brlcs\b/i.test(value)?value.trim():fallback;
const arr=v=>Array.isArray(v)?v:[];
const textList=v=>arr(v).map(x=>string(x)).filter(Boolean);
const safeURL=v=>{try{const u=new URL(v);return /^https?:$/.test(u.protocol)?u.href:''}catch(_){return ''}};
// Merge the old editor document with the new community-only schema. Stale fields are ignored.
// Keeping the original document and field names preserves existing Discord/registration links.
function normalize(n,d,b){
  d=d&&typeof d==='object'?d:{};
  if(n==='site')return {intro:string(d.intro,b.intro),links:{discord:safeURL(d.links?.discord)||safeURL(b.links?.discord),tpcs:safeURL(d.links?.tpcs)||safeURL(b.links?.tpcs)}};
  if(n==='community')return {about:string(d.about,b.about),discord:safeURL(d.discord)||safeURL(b.discord),coaching:string(d.coaching,b.coaching),teammates:string(d.teammates,b.teammates),events:textList(d.events??b.events)};
  if(n==='leadership')return {about:string(d.about,b.about),founder:{name:string(d.founder?.name,b.founder.name),duties:string(d.founder?.duties,b.founder.duties)},coOwner:string(d.coOwner,b.coOwner),tpcsAdmin:string(d.tpcsAdmin,b.tpcsAdmin),staff:arr(d.staff??b.staff).map(s=>({name:string(s?.name),role:string(s?.role),duties:string(s?.duties)})).filter(s=>s.name&&s.role)};
  if(n==='tpcs')return {about:string(d.about,b.about),registration:{notes:string(d.registration?.notes,b.registration.notes),url:safeURL(d.registration?.url)||safeURL(b.registration.url)},rules:textList(d.rules??b.rules)};
  return b;
}
const get=async n=>{
  const local=fetch(n+'.json').then(r=>{if(!r.ok)throw Error('Site configuration unavailable');return r.json()});
  const [b,d]=await Promise.all([local,editorContent||(editorContent=savedContent())]);
  return normalize(n,d[n],b);
};
const ext=(label,url,c='')=>safeURL(url)?`<a class="btn ${c}" href="${e(safeURL(url))}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`:'';
const int=(label,url,c='')=>`<a class="btn ${c}" href="${e(url)}">${e(label)}</a>`;
const empty=(message='Nothing has been published yet.')=>`<p class="tbc empty">${e(message)}</p>`;
const sec=(title,body,id='')=>`<section${id?' id="'+e(id)+'"':''}>${title?'<h2>'+e(title)+'</h2>':''}${body}</section>`;
const list=a=>a.length?`<ul class="plain">${a.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:'';
const tbl=(headers,rows,message)=>rows.length?`<div class="scroll" tabindex="0" aria-label="${e(headers.join(', '))}"><table><thead><tr>${headers.map(x=>`<th scope="col">${e(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${e(v??'—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:empty(message);
const hero=(tag,title,description)=>`<div class="hero"><p class="eyebrow">${e(tag)}</p><h1>${e(title)}</h1><p class="lead">${e(description)}</p></div>`;
const leagueLink=l=>`tpcs.html?league=${encodeURIComponent(l.name)}`;
const leagueCards=()=>`<div class="league-grid">${LEAGUES.map(l=>`<a class="home-league" style="--c:${l.color}" href="${leagueLink(l)}"><h3>${l.name}</h3><p class="rank-range">${l.range}</p><p class="league-desc">${l.desc}</p><span class="home-link">Explore league →</span></a>`).join('')}</div>`;
const features=()=>`<div class="grid"><article class="card"><h3>Find teammates</h3><p>Meet players for casual games, ranked sessions and private matches.</p></article><article class="card"><h3>Community events</h3><p>Get together for game nights, tournaments and community activities.</p></article><article class="card"><h3>Improve together</h3><p>Share advice, practice and build friendships with players of all skill levels.</p></article></div>`;

async function home(){
  main.innerHTML=`<div class="home-hero"><div class="home-copy"><p class="eyebrow">GAMING COMMUNITY &amp; TPCS</p><h1>TEAM<br><span>PHANTOM</span></h1><p id="home-intro" class="lead">A gaming community built around friendship, good games, and competition for every rank.</p><div class="row">${int('Join the community','community.html','fill')}${int('Explore TPCS','tpcs.html')}</div></div><div class="home-emblem"><img src="logo.png" alt="Team Phantom logo"></div></div>
  <section class="home-section"><h2>Find your league</h2><p class="home-description">The Team Phantom Championship Series is our Rocket League 2v2 franchise competition, with four divisions.</p>${leagueCards()}<div class="row home-actions">${int('TPCS hub','tpcs.html','fill')}${int('Schedules & standings','tpcs.html#standings')}</div></section>
  <section class="home-section"><h2>Our community</h2>${features()}<div class="row home-actions">${int('Explore community','community.html')}${int('Join Team Phantom','join.html','fill')}</div></section>`;
  try {const s=await get('site');$('#home-intro').textContent=s.intro;}catch(_){}
}
async function community(){
  main.innerHTML=hero('ALL RANKS WELCOME','Team Phantom Community','Connect with players, find your squad and have fun.')
  +features()+sec('Join our Discord',`<p>Meet the community and get involved.</p><div class="row home-actions" id="community-cta">${int('Join Team Phantom','join.html','fill')}</div>`)+`<div id="community-events"></div>`;
  try {const [c,s]=await Promise.all([get('community'),get('site')]);main.querySelector('.lead').textContent=c.about;
    if(c.teammates)main.querySelectorAll('.card p')[0].textContent=c.teammates;
    if(c.coaching)main.querySelectorAll('.card p')[2].textContent=c.coaching;
    const link=c.discord||s.links.discord;if(link)$('#community-cta').innerHTML=ext('Join Discord',link,'fill');
    if(c.events.length)$('#community-events').innerHTML=sec('Community events',list(c.events));
  }catch(_){}
}
async function join(){
  main.innerHTML=hero('GET INVOLVED','Join Team Phantom','Choose what interests you. Everyone is welcome.')
  +`<div class="grid two"><article class="card"><h3>Community membership</h3><p>Find teammates, make friends and join community events.</p><div id="join-discord">${empty('Discord invite is not configured yet.')}</div></article><article class="card"><h3>TPCS registration</h3><p>Compete in the Rocket League 2v2 franchise league that matches your rank.</p><div id="join-tpcs">${int('Explore leagues','tpcs.html','fill')}</div></article></div>`;
  try {const [s,c,t]=await Promise.all([get('site'),get('community'),get('tpcs')]);
    if(c.discord||s.links.discord)$('#join-discord').innerHTML=ext('Join Discord',c.discord||s.links.discord,'fill');
    const reg=t.registration.url||s.links.tpcs;
    $('#join-tpcs').innerHTML=ext('Register for TPCS',reg,'fill')||(`<p>${e(t.registration.notes)}</p>`+int('Explore leagues','tpcs.html','fill'));
  }catch(_){}
}
async function about(){
  main.innerHTML=hero('COMMUNITY & TPCS','Staff & Leadership','The people who help run Team Phantom.')+`<div id="leadership-content"></div>`;
  try {const a=await get('leadership');
    main.querySelector('.lead').textContent=a.about;
    const card=(role,name,duties)=>`<article class="card"><h3>${e(name)}</h3><p class="meta">${e(role)}</p>${duties?'<p>'+e(duties)+'</p>':''}</article>`;
    $('#leadership-content').innerHTML=sec('Leadership',`<div class="grid">${card('Founder',a.founder.name,a.founder.duties)}${a.coOwner?card('Co-owner',a.coOwner,''):''}</div>`)+sec('TPCS administration',`<p>${e(a.tpcsAdmin)}</p>`)+(a.staff.length?sec('Staff',`<div class="grid">${a.staff.map(s=>card(s.role,s.name,s.duties)).join('')}</div>`):'');
  }catch(_){$('#leadership-content').innerHTML=empty('Staff information could not be loaded.');}
}
const leagueKey=v=>String(v||'').toLowerCase().trim().replace(/\s+league$/,'');
function tpcs(){
  let active=Math.max(0,LEAGUES.findIndex(l=>leagueKey(l.name)===leagueKey(new URLSearchParams(location.search).get('league'))));
  let data=null, state='loading';
  main.innerHTML=hero('ROCKET LEAGUE · 2V2','Team Phantom Championship Series','Four rank-based leagues. One community championship.')
    +`<div class="league-picker" role="group" aria-label="Choose a league">${LEAGUES.map((l,i)=>`<button class="league-tab" type="button" data-league="${i}" style="--c:${l.color}" aria-pressed="false"><strong>${l.name}</strong><span>${l.range}</span></button>`).join('')}</div>
    <div id="league-content"></div><div id="tpcs-info"></div>`;
  const render=()=>{
    const league=LEAGUES[active];
    main.querySelectorAll('[data-league]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.league)===active)));
    const filter=(items,key='league')=>arr(items).filter(x=>leagueKey(x[key])===leagueKey(league.name));
    const matches=filter(data?.matches),regular=matches.filter(m=>String(m.stage).toLowerCase()==='regular'),playoffs=matches.filter(m=>String(m.stage).toLowerCase()!=='regular');
    const matchHeaders=['Week','Stage','Match','Date','Score'];
    const matchRows=ms=>ms.map(m=>[m.week,m.stage,`${m.home||'TBD'} vs ${m.away||'TBD'}`,m.date||'TBD',m.score||'—']);
    const updated=data?.updated?new Date(data.updated):null;
    const timestamp=updated&&!Number.isNaN(updated.getTime())?'Last published: '+updated.toLocaleString():'Live data from Phantom HQ';
    const status=state==='loading'?'Loading league data from Phantom HQ…':state==='failed'?'Live competition data is currently unavailable. Refresh to try again.':timestamp;
    const quick=['Rosters','Standings','Schedule','Results','Player stats','Free agents','Playoffs'];
    const ids=['rosters','standings','schedule','results','player-stats','free-agents','playoffs'];
    const waiting=state==='loading'?'Loading…':state==='failed'?'Unavailable until Phantom HQ data can be loaded.':'Nothing has been published for this league yet.';
    const rosters=filter(data?.teams);
    const byeRows=filter(data?.byes).map(m=>[m.week,m.team]);
    $('#league-content').innerHTML=`<div class="league-heading" style="--c:${league.color}"><div><h2>${league.name} League</h2><p class="rank-range">${e(league.range)}${data?.season?' · Season '+e(data.season):''}</p></div><p class="meta" id="hq-status" role="status">${e(status)}</p></div>
    <nav class="section-nav" aria-label="League sections">${quick.map((label,i)=>`<a href="#${ids[i]}">${label}</a>`).join('')}</nav>`
    +sec('Rosters',rosters.length?`<div class="grid">${rosters.map(t=>`<article class="card league-roster" style="--c:${league.color}"><h3>${e(t.name)}</h3><p class="meta">Captain: ${e(t.captain||'Unconfirmed')}</p>${arr(t.players).length?list(arr(t.players).filter(p=>typeof p==='string')):empty('Roster not published.')}</article>`).join('')}</div>`:empty(waiting),'rosters')
    +sec('Standings',tbl(['#','Team','W','L','Game diff'],filter(data?.standings).map((t,i)=>[i+1,t.team,t.w,t.l,Number(t.gf??0)-Number(t.ga??0)]),waiting),'standings')
    +sec('Weekly schedule',tbl(matchHeaders,matchRows(regular.filter(m=>!m.score)),waiting)+(byeRows.length?`<h3 class="subheading">Bye weeks</h3>${tbl(['Week','Team'],byeRows)}`:''),'schedule')
    +sec('Match results',tbl(matchHeaders,matchRows(regular.filter(m=>m.score)),waiting),'results')
    +sec('Player statistics',tbl(['Player','Goals','Assists','Saves','Shots','Demos','Score'],filter(data?.stats).map(s=>['username','goals','assists','saves','shots','demos','score'].map(k=>s[k])),waiting),'player-stats')
    +sec('Free agents',tbl(['Player','Rank'],filter(data?.free,'registration_league').map(p=>[p.username,p.rank]),waiting),'free-agents')
    +sec('Playoffs',tbl(matchHeaders,matchRows(playoffs),waiting),'playoffs');
  };
  main.querySelectorAll('[data-league]').forEach(b=>b.addEventListener('click',()=>{
    active=Number(b.dataset.league);
    const url=new URL(location.href);url.searchParams.set('league',LEAGUES[active].name);
    history.replaceState(null,'',url.pathname+url.search+url.hash);
    render();
  }));
  render();
  if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
  doc('phantom_hq').then(d=>{if(!d)throw Error('Not published');data=d;state='ready';render();}).catch(()=>{state='failed';render();});
  get('tpcs').then(t=>{$('#tpcs-info').innerHTML=sec('About TPCS',`<p>${e(t.about)}</p><p class="home-actions">${e(t.registration.notes)}</p><div class="row home-actions">${ext('Register for TPCS',t.registration.url,'fill')||int('Join Team Phantom','join.html','fill')}</div>`+(t.rules.length?`<h3 class="subheading">Rules</h3>${list(t.rules)}`:'<p class="meta home-actions">For current season rules and match policies, check the official TPCS Discord channels.</p>'),'about-tpcs');}).catch(()=>{});
}
const pages={home,community,join,about,tpcs};
if(pages[pg])Promise.resolve(pages[pg]()).catch(()=>{main.innerHTML='<p class="tbc" role="status">Could not load this page. Please refresh.</p>'});
