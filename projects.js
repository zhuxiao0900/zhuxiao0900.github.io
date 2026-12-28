(()=>{
const $=sel=>document.querySelector(sel);
const dialog=$('#article'),story=$('#story'),closeBtn=$('#close');
const pages={
 'bodyshape':{
   sourceLinks:[['HealthKit','/blob/main/ios/HealthService.swift'],['Photo estimates','/blob/main/photo.mjs'],['API tests','/blob/main/meal.test.mjs']],
   title:'Bodyshape',area:'Mobile health',role:'Independent project · iOS and web · 2026',
   summary:'A photo can tell you there’s rice in a bowl. It rarely tells you how much rice is hiding under the salmon. I wanted a food log that could admit the difference.',
   sections:[
    ['What I built','I designed and built an iOS app in SwiftUI and a web version with help from AI coding tools. People can log a meal with a photo or a short description, then compare their daily estimates with a personal goal. With permission, the iOS app reads weight and activity from HealthKit. A missing measurement stays blank so it can’t be mistaken for a recorded zero.'],
    ['When the photo isn’t enough','I integrated OpenAI and Qwen through a shared Node.js API. I asked both models to describe portion assumptions and withhold estimates when the photo is unclear. The server checks the structure of each response, and I tested missing estimates and model refusals.'],
    ['widget','meal'],
    ['What I tested','All nine API tests passed with simulated model responses. I checked that incomplete estimates never became meal entries and that editing a meal invalidated a pending summary. With 19 requests left, I sent 25 at once. The API blocked all six excess requests before they reached the mock provider.'],
    ['What I’d test next','Those checks tell me how the software behaves. Nutritional accuracy is an open question. I’d photograph weighed portions at different angles, compare the estimates against the known portions and ask people which assumptions they notice or correct.']
   ],
   note:'Built with SwiftUI, HealthKit, TypeScript, Node.js and SQLite.'
 },
 'kidsteam':{
   title:'KidsTeam UW',area:'Human–AI interaction',role:'Undergraduate researcher · University of Washington · 2026',
   summary:'When a child asks an AI a question, I’m interested in what happens after the answer appears. The next question can be as revealing as the first one.',
   sections:[
    ['My role in co-design','During a Collaborative Robots session, I observed children interacting with conversational AI. I recorded the sequence of their questions, the responses they received and the reactions that followed.'],
    ['From observation to interpretation','I bring my field notes to weekly research meetings. We compare what we noticed and discuss how children might be interpreting the answers. A follow-up question, for example, could signal curiosity or confusion. I try to keep what I saw separate from what I think it means.'],
    ['A question I want to explore','If the AI seems unsure, what would children want it to do next? I’d like to invite them to sketch an alternative response and explain what they would change. That would give them a role in deciding how uncertainty should look.']
   ],
   note:'The paper robot is an illustration. Participant photos, conversations and field notes are private.'
 },
 'kmeans':{
   title:'K-means stability',area:'Statistical computing',role:'Individual project · UW STAT 302 · Spring 2026',
   summary:'Two runs of k-means can put every point in exactly the same group and still disagree on every label. I ran into that problem while testing my own implementation in R.',
   sections:[
    ['Building the algorithm','I implemented the distance calculation, point assignment, centroid updates and stopping rule in base R. I used energy and valence, a measure of musical positivity, to group songs. I compared one through ten clusters and chose two where the reduction in within-group variation began to level off.'],
    ['Testing the starting points','I then ran 10 different initializations for each of three simulated datasets. The 30 runs let me compare clearly separated groups, overlapping groups and a single cloud of points.'],
    ['widget','sim'],
    ['What the comparison misses','The numbers assigned to clusters are arbitrary. Counting identical labels can make a stable grouping look unstable. For two clusters, I can check both label orders and keep the closer match. With more groups I’d use a measure that ignores label order, such as the adjusted Rand index.']
   ],
   note:'The browser illustration uses new synthetic points and JavaScript. The original analysis used R.'
 },
 'grocery-hunt':{
   title:'Grocery Hunt',area:'Usability testing',role:'Team project · UW INFO 360 · Spring 2026',
   summary:'All five students found our photo scan feature without help. But some already had the photo they wanted to use, and we had given them only a camera.',
   sections:[
    ['Looking for familiar ingredients','Our team designed a Figma prototype for international students trying to find ingredients from home. I developed personas, compared existing services and helped identify gaps in how people search for a dish or an unfamiliar ingredient.'],
    ['My part in the study','I moderated one of our five in-person sessions. Across three tasks, we recorded completion, elapsed time and when a participant needed a prompt. The prototype simulated the recognition step so we could study the interaction.'],
    ['widget','photo'],
    ['What changed','We gave people two choices, taking a photo or choosing one from their library. We also separated the store, shopping list and recipe views after participants found that different buttons led to the same screen.'],
    ['A better follow-up task','I’d ask students to find ingredients for a dish a friend sent them yesterday. I’d measure whether they could start with that saved image without help. We hadn’t retested the revised flow, so its effect is still open.']
   ],note:'The basket is a cover illustration. The interaction above reconstructs the design decision.'
 },
 huimin:{
   sourceLinks:[['Reconciliation','/blob/main/reconcile.mjs'],['Tests','/blob/main/reconcile.test.mjs']],
   title:'Huimin Ledger',area:'Applied AI',role:'Independent prototype · December 2026',
   summary:'A store might send the same receipt twice, or a return might look like a new purchase. I wanted the person checking the ledger to see those cases before any totals changed.',
   sections:[
    ['From a photo to a row','With AI coding tools, I prototyped a WeChat Mini Program that handles up to 30 receipt images in a batch. I used Qwen to extract totals and map purchases to the store’s existing spreadsheet categories.'],
    ['Where a person steps in','I checked cash and WeChat payments against register totals. Duplicate invoice numbers, conflicting payments and returns went to a review step before export to Excel.'],
    ['Testing repeat submissions','In the public demo, the workflow flags four of 15 synthetic documents for review. Running the batch again adds no duplicate entries. That test checked one batch for repeat writes. A broader sample would be needed to measure extraction accuracy.']
   ],note:'No customer receipts or store records are included here.'
 },
 dubfinder:{
   sourceLinks:[['Team credits','#team']],
   title:'DubFinder',area:'Field data collection',role:'Team project · UW INFO 280 · Autumn 2026',
   summary:'Inside Mary Gates Hall at UW, a room number only helps once you know which corridor to take. Our team built a way to preview the route using photographs.',
   sections:[
    ['My contribution','I walked the first floor and collected an initial set of ten photographs of entrances, hallways, room doors, the Commons and directional signs. I organized them with descriptions so teammates could identify each viewpoint.'],
    ['Connecting images to the interface','My teammates built the web navigation. A visitor could select a room or move between corridor views. My job was to give them recognizable landmarks to connect those views.'],
    ['What I’d look for on site','I’d walk the route with someone new to the building and note where they pause or turn back. At each of those points I’d compare the screen with what they can actually see from that direction.']
   ]
 },
 toolpath:{
   title:'Toolpath',area:'Web development',role:'Four-person team · UW INFO 340 · Summer 2026',
   summary:'I built the community feed for an AI tool directory. My main concern was what happened to a post between clicking publish and seeing it in the feed.',
   sections:[
    ['My contribution','I turned a static community page into React components, integrated the feed with our team’s application and migrated posts from Firestore to Firebase Realtime Database.'],
    ['Protecting unfinished work','I kept the draft in the editor while waiting for Firebase to confirm a write. A failed request left the text in place so the writer could try again. I checked that successful posts were still visible after a refresh.']
   ],note:'React, JavaScript, Vite and Firebase Realtime Database.'
 }
};
const controls=(labels,group)=>'<div class="demo-controls" role="group" aria-label="'+group+'">'+labels.map((x,i)=>'<button aria-pressed="'+(!i)+'">'+x+'</button>').join('')+'</div>';
const widgets={
 meal:'<section class="demo"><h3>Try three sample entries</h3>'+controls(['Meal photo','Blurry photo','Text entry'],'Sample meal')+'<div class="demo-panel"><div class="demo-pic"></div><div aria-live="polite"><strong class="answer"></strong><p id="explain"></p></div></div><p class="fine">Illustrative responses to fixed examples. No photos are uploaded and no model runs here.</p></section>',
 sim:'<section class="demo"><h3>Compare two runs</h3><p>Both runs use the same points and start from different centers. Choose a dataset or swap the labels in run B.</p>'+controls(['Separated','Overlapping','One cloud'],'Synthetic dataset')+'<svg class="plot" viewBox="0 0 540 200" role="img" aria-label="Two k-means runs on the same simulated data"></svg><button class="swap">Swap labels in run B</button><div class="sim-result" aria-live="polite"></div><p class="fine">Raw agreement counts equal labels. Aligned agreement checks both ways of naming the two groups.</p></section>',
 photo:'<section class="demo"><h3>Where does the photo come from?</h3>'+controls(['Original','Revised'],'Prototype version')+'<p id="version" aria-live="polite"></p></section>'
};
function bindControls(fn){
 const buttons=[...document.querySelectorAll('.demo-controls button')];
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));fn(i)});
 fn(0)
}
function setupMeal(){
 const samples=[['Show the portion assumption','“I can see salmon, avocado and rice. I’m assuming one cup of cooked rice. The portion under the fish is hard to see.”'],['Leave the estimate blank','“I can’t identify the ingredients clearly. Try another photo or describe the meal.”'],['Use the supplied quantity','“I’ll use the half cup of cooked rice you entered instead of guessing the portion from a photo.”']];
 bindControls(i=>{
  const el=$('.demo-pic');el.className='demo-pic '+['','fuzzy','words'][i];
  el.innerHTML=i===2?'½ cup of rice':'<img src="studies.webp" alt="">';
  $('.answer').textContent=samples[i][0];$('#explain').textContent=samples[i][1]
 })
}
function random(seed){
 let x=seed;return ()=>((x=(Math.imul(1664525,x)+1013904223)>>>0)+.5)/4294967296
}
function normal(r){return Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r())}
function cover(){
 const r=random(17);let graphic='';
 for(let i=0;i<880;i++){
  const a=normal(r),b=normal(r),q=i%2,x=(q?422:196)+a*73-b*19,y=(q?141:235)+b*52-a*17;
  const radius=2+4*r();graphic+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+radius.toFixed(1)+'" opacity="'+(.38+r()*.62).toFixed(2)+'" fill="'+(q?'#244afe':'#ff6037')+'"/>'
 }
 for(const [x,y] of [[422,141],[196,235]])graphic+='<circle cx="'+x+'" cy="'+y+'" r="18" fill="#fff"/><path stroke="#141936" stroke-width="4" d="M'+(x-9)+' '+y+'h18m-9-9v18"/>';
 $('#cluster-art').innerHTML=graphic
}
function solve(points,start){
 let centers=start.map(i=>points[i]),labels=[];
 for(let round=0;round<55;round++){
  let sum=[[0,0,0],[0,0,0]];
  const groups=points.map(([x,y])=>{
   const dist=c=>(x-c[0])**2+(y-c[1])**2;
   const k=dist(centers[0])<=dist(centers[1])?0:1;
   sum[k][0]+=x;sum[k][1]+=y;sum[k][2]++;return k
  });
  if(groups.every((a,j)=>a===labels[j]))break;
  labels=groups;centers=sum.map(([x,y,n],k)=>n?[x/n,y/n]:centers[k])
 }
 return labels
}
function setupSim(){
 let data=0,flipped=false;
 function draw(){
  const r=random(182),sd=Math.sqrt([.2,1.2,2][data]),gap=[4,2,0][data];
  const pts=Array.from({length:100},(_,i)=>[normal(r)*sd+gap*(i%2),normal(r)*sd+gap*(i%2)]);
  const a=solve(pts,[2,5]),b=solve(pts,[1,20]);
  if(flipped)b.forEach((x,i)=>b[i]=1-x);
  const raw=a.reduce((s,x,i)=>s+Number(x===b[i]),0),aligned=Math.max(raw,100-raw);
  const coords=pts.flat().map(x=>Math.abs(x-gap/2)),scale=72/Math.max(...coords);
  const chart=(gg,c,name)=>'<text x="'+c+'" y="23" font-weight="bold" font-size="17" text-anchor="middle" fill="#202539">'+name+'</text>'+pts.map(([x,y],i)=>'<circle cx="'+(c+(x-gap/2)*scale).toFixed(1)+'" cy="'+(110-(y-gap/2)*scale).toFixed(1)+'" r="3.5" fill="'+(gg[i]?'#2249f9':'#e85a2f')+'" opacity=".84"/>').join('');
  $('.plot').innerHTML='<path d="M270 12v176" stroke="#e1e4ef"/>'+chart(a,136,'Run A')+chart(b,404,'Run B');
  $('.sim-result').innerHTML='<span>Raw agreement <b>'+raw+'%</b></span><span>Aligned agreement <b>'+aligned+'%</b></span>'
 }
 bindControls(i=>{data=i;flipped=false;draw()});
 $('.swap').onclick=()=>{flipped=!flipped;draw()}
}
function showSourceLinks(page,key){
 if(!page.sourceLinks)return;
 const card=$('a.project-open[href="#'+key+'"]').closest('.with-repo');
 const main=card.querySelector('.repo-short').cloneNode(true);
 main.removeAttribute('aria-label');
 main.lastChild.textContent=key==='dubfinder'?'Team repository':'View on GitHub';
 const group=document.createElement('div');
 group.className='source-links';
 group.append(main);
 for(const [title,target] of page.sourceLinks){
   const a=document.createElement('a');
   a.textContent=title;
   a.href=main.href+target;
   a.target='_blank';
   a.rel='noopener noreferrer';
   group.append(a)
 }
 story.querySelector('.role').after(group)
}
function renderProject(key){
 const page=pages[key];
 story.innerHTML='<div class="meta">'+page.area+'</div><h2 id="article-title">'+page.title+'</h2><p class="role">'+page.role+'</p><p class="summary">'+page.summary+'</p>'+page.sections.map(([heading,txt])=>heading==='widget'?widgets[txt]:'<h3>'+heading+'</h3><p>'+txt+'</p>').join('')+(page.note?'<p class="note">'+page.note+'</p>':'')+'<div class="bottom"><button type="button" id="back">Back to projects</button><a href="Yibo-Yin-CV.pdf?v=99d12fc972" target="_blank" rel="noopener">Research CV (PDF)</a></div>';
 showSourceLinks(page,key);
 if(key==='bodyshape')setupMeal();
 if(key==='kmeans')setupSim();
 if(key==='grocery-hunt')bindControls(i=>{$('#version').innerHTML=i?'<strong>Take photo &nbsp; / &nbsp; Choose from library</strong><br>A student can start with a picture from a friend or take a new one.':'<strong>Take photo</strong><br>The student needs the dish in front of them to continue.'});
 $('#back').onclick=leave
}
let origin=null;
function route(){
 const id=location.hash.slice(1);
 if(Object.hasOwn(pages,id)){
   if(!dialog.open)origin=document.activeElement;
   renderProject(id);
   if(!dialog.open)dialog.showModal();
   dialog.scrollTop=0;closeBtn.focus({preventScroll:true})
 }else if(dialog.open){
   dialog.close();
   if(origin&&origin!==document.body)origin.focus({preventScroll:true})
 }
}
function leave(){
 if(history.state?.caseStudy)history.back();
 else{history.replaceState(null,'','#work');route();$('#work').scrollIntoView()}
}
document.querySelectorAll('a[data-groups],a.project-open').forEach(el=>el.addEventListener('click',e=>{
 if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button!==0)return;
 e.preventDefault();history.pushState({caseStudy:true},'',el.hash);route();origin=el
}));
window.addEventListener('hashchange',route);
closeBtn.onclick=leave;
dialog.addEventListener('cancel',e=>{e.preventDefault();leave()});
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)leave()});
const filters=[...document.querySelectorAll('[data-filter]')];
filters.forEach(b=>b.onclick=()=>{
 const k=b.dataset.filter;
 filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('[data-groups]').forEach(el=>{el.hidden=k!=='all'&&!el.dataset.groups.split(' ').includes(k)});
 $('#other').hidden=!document.querySelector('.row:not([hidden])')
});
cover();route()
})();
