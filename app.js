{
const I={
check:'<path d="M5 12l5 5L20 7"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',x:'<path d="M7 7l10 10M17 7L7 17"/>',dash:'<path d="M6 12h12"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
seed:'<path d="M12 21V11"/><path d="M12 11C12 7 9 4.5 4.5 4.5 4.5 9 7.5 11 12 11Z"/><path d="M12 14c0-4 3-6.5 7.5-6.5 0 4.5-3 6.5-7.5 6.5Z"/>',
live:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8Z"/>',
review:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
brief:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
book:'<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
send:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
loop:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',
mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'
};
const ic=(n,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const $=s=>document.querySelector(s);

/* nav: few key pages in the header, everything else lives on its own page */
const page=document.body.dataset.page||'home';
const H=page==='home'?'':'index.html';
const NAV=[['index.html','Home','home'],['curriculum.html','Curriculum','curriculum'],['why-agnevon.html','Why Agnevon','why'],[H+'#instructor','Instructor','instructor'],['fees-faqs.html','Fees & FAQs','fees']];
$('#links').innerHTML=NAV.map(([h,t,k])=>`<li><a href="${h}"${k===page?' class="on" aria-current="page"':''}>${t}</a></li>`).join('');
const drawer=$('#drawer'),burger=$('#burger');
drawer.innerHTML=NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')+`<a class="btn btn-p" href="${H}#apply">Apply for the Next Cohort</a><a class="btn btn-s" href="${H?H+'?demo=1':''}#apply" data-intent="demo" style="margin-top:8px">Attend a Free Demo Class</a>`;
const setMenu=o=>{drawer.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''};
burger.onclick=()=>setMenu(!drawer.classList.contains('open'));
drawer.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const nav=$('#nav'),mbar=$('#mbar');
const onScroll=()=>{const y=scrollY;nav.classList.toggle('scrolled',y>8);if(mbar)mbar.classList.toggle('show',y>560&&y<document.body.scrollHeight-innerHeight-900)};
addEventListener('scroll',onScroll,{passive:true});onScroll();

if($('#stops')){
/* hero */
if($('#heroChecks'))$('#heroChecks').innerHTML=['Live instructor-led learning','Practical coding','Personal assignment reviews','Real application development','Project mentoring'].map(t=>`<li>${ic('check')}${t}</li>`).join('');
const STOPS=[['Python','Fundamentals, OOP, Git','Wk 1–3'],['Backend','SQL, PostgreSQL, FastAPI','Wk 4–5'],['Machine Learning','Concepts and workflows','Wk 6'],['Generative AI','LLMs, prompts, APIs','Wk 7–8'],['RAG','Embeddings, vector DBs, agents','Wk 9–10'],['AI Applications','Integrate it end to end','Wk 9–12'],['Deployment','Docker, deploy, present','Wk 11–12']];
$('#stops').insertAdjacentHTML('beforeend',STOPS.map((s,i)=>`<li><span class="dot">${i+1}</span><div><b>${s[0]}</b><small>${s[1]}</small></div><em>${s[2]}</em></li>`).join(''));
}

if($('#pv')){
/* problem */
const PAIRS=[["I know Python basics, but I cannot build an actual application.","Start from programming fundamentals, then turn them into working applications step by step."],
["I watch YouTube tutorials, but I never finish projects.","Build projects progressively, with deadlines and reviews that keep them moving to done."],
["I understand theory, but I struggle to implement it.","Learn through live implementation: every concept is coded in class, on your own laptop."],
["I don't know how APIs and databases work together.","Understand backend and API development with PostgreSQL and FastAPI, connected end to end."],
["I am confused about what to learn in AI.","Follow one ordered path and learn how LLM-powered applications actually work."],
["My resume does not demonstrate practical skills.","Leave with projects on GitHub, plus resume, LinkedIn and portfolio guidance."],
["I don't get feedback when my code is wrong.","Submit assignments for individual review, then correct mistakes and resubmit."],
["I cannot explain my projects confidently in interviews.","Build projects you can demonstrate and explain, then practise in mock interviews."]];
$('#pv').insertAdjacentHTML('beforeend',PAIRS.map((p,i)=>`<div class="pair${i===0?' on':''}" tabindex="0" role="button" aria-label="Show answer to: ${p[0]}"><div class="pr l">${ic('x')}<q>${p[0]}</q></div><div class="mc"><span>${ic('arrow')}</span></div><div class="pr r">${ic('check')}<span>${p[1]}</span></div></div>`).join(''));
const pairs=[...document.querySelectorAll('.pair')];
pairs.forEach(p=>{const f=()=>{pairs.forEach(x=>x.classList.toggle('on',x===p))};p.addEventListener('click',f);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
}

if($('#whyGrid')){
/* why */
const WHY=[['seed','Start from scratch','No assumption that you already know Python. Foundations are built progressively, one concept at a time.'],
['live','Live hands-on teaching','You code alongside the instructor during every session, on your own laptop, not by watching a recording.'],
['review','Personal assignment reviews','Every required submission receives feedback. Errors are identified, corrections are requested and resubmissions are reviewed.'],
['users','Small cohorts','A maximum of 10 students, so there is time for your questions and meaningful interaction in every class.'],
['layers','Real project development','You build practical applications throughout the programme, from a FastAPI backend to a final AI capstone.'],
['brief','Career preparation','Resume, LinkedIn, GitHub, portfolio and mock interview guidance, so you can present what you built.']];
$('#whyGrid').innerHTML=WHY.slice(0,+($('#whyGrid').dataset.limit||WHY.length)).map((w,i)=>`<article class="card rv"><span class="n">0${i+1}</span><div class="ib">${ic(w[0])}</div><h3>${w[1]}</h3><p>${w[2]}</p></article>`).join('');
}

if($('#rail')){
/* roadmap */
const ST=[{n:'Programming foundations',w:[1,3],t:['Python introduction','Variables and data types','Conditions and loops','Functions','Data structures','Object-oriented programming','Modules and exception handling','Basic problem-solving','Git and GitHub foundations'],b:['Write clean Python programs that solve small problems','Model real things with classes and objects','Version your work and publish it on GitHub']},
{n:'Databases and backend',w:[4,5],t:['SQL fundamentals','PostgreSQL','Database operations','Backend development','FastAPI','REST APIs','HTTP methods','Request and response handling','API validation','Authentication fundamentals'],b:['Design tables and query them with SQL','Build a REST API with FastAPI backed by PostgreSQL','Add validation and basic authentication']},
{n:'Machine learning foundations',w:[6,6],t:['AI and Machine Learning concepts','Supervised and unsupervised learning','Data processing','Model fundamentals','Introductory practical ML workflows'],b:['Explain how models learn from data','Prepare a dataset and train an introductory model','Know where classic ML ends and GenAI begins']},
{n:'Generative AI and LLMs',w:[7,8],t:['Generative AI fundamentals','Large Language Models','Prompt engineering','OpenAI APIs','Gemini APIs','Structured outputs','Integrating LLMs into applications'],b:['Call OpenAI and Gemini APIs from your own code','Write prompts that return reliable, structured output','Build the AI chatbot project']},
{n:'Advanced AI applications',w:[9,10],t:['LangChain fundamentals','Embeddings','Vector databases','Document processing','Retrieval-Augmented Generation','RAG pipelines','AI agents and tool-calling concepts'],b:['Make an LLM answer from your own documents with RAG','Store and search embeddings in a vector database','Build the AI resume analyser']},
{n:'Deployment and final project',w:[11,12],t:['Application integration','Environment configuration','Docker fundamentals','Deployment','Debugging','Project documentation','Final capstone','Project presentation'],b:['Containerise and deploy a working AI application','Document it so others can run it','Present and explain your capstone']}];
let cur=0;
$('#rail').innerHTML=Array.from({length:12},(_,i)=>`<button class="wk" data-w="${i+1}" aria-label="Week ${i+1}">W${i+1}</button>`).join('');
$('#stages').innerHTML=ST.map((s,i)=>`<button class="stg" role="tab" id="tab${i}" aria-selected="false" data-i="${i}"><small>Stage ${i+1} · ${s.w[0]===s.w[1]?'Week '+s.w[0]:'Weeks '+s.w[0]+'–'+s.w[1]}</small><b>${s.n}</b></button>`).join('');
const showStage=i=>{cur=i;const s=ST[i],pct=Math.round(s.w[1]/12*100);
document.querySelectorAll('.stg').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
document.querySelectorAll('.wk').forEach(b=>{const w=+b.dataset.w;b.className='wk'+(w>=s.w[0]&&w<=s.w[1]?' cur':w<s.w[0]?' in':'')});
$('#stagePanel').innerHTML=`<div class="stp-a"><div class="meta"><span>Stage ${i+1} of 6</span><span>${s.w[0]===s.w[1]?'Week '+s.w[0]:'Weeks '+s.w[0]+'–'+s.w[1]} · about ${(s.w[1]-s.w[0]+1)*4} live hours</span></div><h3>${s.n}</h3><ul class="topics">${s.t.map((t,k)=>`<li style="animation-delay:${k*35}ms">${t}</li>`).join('')}</ul></div>
<div class="stp-b"><div><div class="bar-l"><span>Programme progress</span><span>${pct}% · week ${s.w[1]} of 12</span></div><div class="bar"><i id="barI"></i></div></div><h4>By the end of this stage you can</h4><ul>${s.b.map(b=>`<li>${ic('check')}${b}</li>`).join('')}</ul><div class="stp-nav"><button type="button" id="prevS" ${i===0?'disabled':''}>← Previous</button><button type="button" id="nextS" ${i===5?'disabled':''}>Next stage →</button></div></div>`;
requestAnimationFrame(()=>requestAnimationFrame(()=>{const b=$('#barI');if(b)b.style.width=pct+'%'}));
$('#prevS').onclick=()=>showStage(Math.max(0,cur-1));$('#nextS').onclick=()=>showStage(Math.min(5,cur+1));};
$('#stages').addEventListener('click',e=>{const b=e.target.closest('.stg');if(b)showStage(+b.dataset.i)});
$('#stages').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(cur+(e.key==='ArrowRight'?1:5))%6;showStage(n);document.getElementById('tab'+n).focus()}});
$('#rail').addEventListener('click',e=>{const b=e.target.closest('.wk');if(!b)return;const w=+b.dataset.w;showStage(ST.findIndex(s=>w>=s.w[0]&&w<=s.w[1]))});
showStage(0);
}

if($('#projs')){
/* projects */
const PJ=[{t:'AI Chatbot',k:'Stage 4 · Generative AI',d:'Build an intelligent chatbot using modern LLM APIs and prompt engineering.',p:'Generic chatbots give vague or inconsistent answers. This one is designed around a clear purpose, with prompts and structure that keep its replies useful.',c:['Prompt engineering','Conversation context','Structured outputs','Error handling'],x:['Python','OpenAI API','Gemini API','FastAPI'],o:'You can wire an LLM into an application and control its behaviour through prompts and structure.',m:`<div class="bub u">How do I reverse a list in Python?</div><div class="bub a">Use <b>my_list[::-1]</b> for a new list, or <b>my_list.reverse()</b> to reverse it in place.</div><div class="typing"><i></i><i></i><i></i></div>`},
{t:'AI Resume Analyzer',k:'Stage 5 · Advanced AI',d:'Create an AI-powered resume analyser that compares resumes with job descriptions.',p:'Applicants rarely know how well a resume matches a specific role. The analyser compares the two and points out strengths and gaps.',c:['Document processing','Embeddings','Similarity matching','Structured feedback'],x:['Python','LangChain','Vector database','LLM API'],o:'You can process documents, compare meaning with embeddings and turn results into clear feedback.',m:`<div class="score"><div class="ring"><b>72%</b></div><div><div style="color:#fff;font:600 13px/1.3 Poppins;margin-bottom:8px">Match with job description</div><div class="kw"><span>Python</span><span>REST APIs</span><span>SQL</span><span class="x">Docker</span><span class="x">CI/CD</span></div></div></div>`},
{t:'Developer Portfolio',k:'Career preparation',d:'Build and deploy a professional portfolio website.',p:'Recruiters and reviewers need one place to see what you have built. A portfolio presents your projects, code and story clearly.',c:['Project presentation','Personal branding','Deployment','Documentation'],x:['HTML and CSS','GitHub','Hosting platform'],o:'You have a live, shareable home for your work and can describe each project in your own words.',m:`<div class="brw"><div class="brw-t"><i></i><i></i><i></i></div><div class="brw-c"><span class="h"></span><span class="s"></span><span class="c"></span><span class="c"></span><span class="c"></span></div></div>`},
{t:'FastAPI Backend Application',k:'Stage 2 · Backend',d:'Develop a backend application with REST APIs and authentication.',p:'Every real AI product needs a backend that stores data, exposes endpoints and controls who can access what.',c:['REST API design','HTTP methods','Validation','Authentication'],x:['Python','FastAPI','PostgreSQL','SQL'],o:'You understand how requests, databases and authentication fit together, and can build an API others can use.',m:`<div class="api"><div><em class="p">POST</em><span>/auth/login</span><span>200</span></div><div><em class="g">GET</em><span>/projects</span><span>200</span></div><div><em class="p">POST</em><span>/projects</span><span>201</span></div></div>`},
{t:'Final Capstone AI Project',k:'Stage 6 · Weeks 11–12',d:'Combine the concepts learned throughout the programme into a complete AI-powered application.',p:'Brings everything together: you choose a real problem, then design, build, deploy and present an AI-powered application that addresses it.',c:['System design','RAG or LLM integration','Debugging','Documentation and presentation'],x:['Python','FastAPI','LLM APIs','Vector database','Docker'],o:'You can take an idea from plan to deployed application and explain every part of it with confidence.',m:`<div class="arch"><span>Frontend</span><i>→</i><span>FastAPI</span><i>→</i><span class="k">LLM + RAG</span><i>→</i><span>Vector DB</span><i>→</i><span>Docker deploy</span></div>`}];
$('#projs').innerHTML=PJ.map((p,i)=>`<button class="pj rv" data-i="${i}" aria-haspopup="dialog"><div class="mock" aria-hidden="true">${p.m}</div><div class="pj-b"><small>${p.k}</small><h3>${p.t}</h3><p>${p.d}</p><span class="more">View project details ${ic('arrow')}</span></div></button>`).join('');
const dlg=$('#dlg');
$('#projs').addEventListener('click',e=>{const b=e.target.closest('.pj');if(!b)return;const p=PJ[+b.dataset.i];
dlg.innerHTML=`<div class="dlg-h"><small style="color:#b9a6ff">${p.k}</small><h3 id="dlgT">${p.t}</h3><p>${p.d}</p><button class="dlg-x" aria-label="Close" autofocus>${ic('x')}</button></div><div class="dlg-b"><div class="full"><h4>Problem being solved</h4><p>${p.p}</p></div><div><h4>Concepts used</h4><div class="chips">${p.c.map(c=>`<span>${c}</span>`).join('')}</div></div><div><h4>Technologies involved</h4><div class="chips">${p.x.map(c=>`<span>${c}</span>`).join('')}</div></div><div class="full"><h4>Learning outcome</h4><p>${p.o}</p></div><p class="note full">This is a programme project that every learner builds. It is not a past student's success story. Exact tools may be adjusted for each cohort.</p></div>`;
dlg.showModal();dlg.querySelector('.dlg-x').onclick=()=>dlg.close()});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
}

if($('#cycle')){
/* method */
const MT=[['book','Learn','Understand the concept through structured instruction.'],['code','Build','Implement the concept during live classes.'],['send','Submit','Complete assignments within the specified deadlines.'],['loop','Review and improve','Receive instructor feedback, correct errors and resubmit.'],['mic','Present','Demonstrate and explain your completed projects.']];
$('#cycle').innerHTML=MT.map((m,i)=>`<li class="step"><div class="o">${ic(m[0])}</div><small>0${i+1}</small><h3>${m[1]}</h3><p>${m[2]}</p></li>`).join('');
}

if($('#cmp')){
/* comparison: edit COLS / ROWS to update */
const COLS=[['YouTube tutorials','Free, vast library'],['Recorded self-paced courses','Learn on your own schedule'],['Typical large-batch courses','Varies by provider'],['Agnevon AI Developer Bootcamp','Max 10 per cohort']];
const ROWS=[
['Structured 12-week learning journey','A fixed sequence of topics over a set timeline, with each stage building on the last.',[['p','You assemble the path from playlists'],['p','Structured syllabus, self-set timeline'],['y','Usually structured'],['y','Six stages over 12 weeks']]],
['Live weekend interaction','Scheduled live sessions where you can ask questions in real time.',[['n','Pre-recorded; occasional live streams'],['n','Recorded lessons'],['p','Often live; schedules vary'],['y','Sat and Sun, 2 hours each']]],
['Live coding practice','Writing code yourself while the concept is being taught, with help available.',[['p','Code-along videos, no live help'],['p','Exercises; no live session'],['p','Often included; attention spread wide'],['y','You code alongside the instructor']]],
['Individual assignment evaluation','A person reviews your specific submission and gives written feedback.',[['n','Not part of the format'],['p','Often auto-graded or peer-reviewed'],['p','Varies; often TA or peer review'],['y','Every required submission reviewed']]],
['Required corrections and resubmissions','Mistakes must be fixed and resubmitted, then checked again.',[['n','Not part of the format'],['n','Rarely enforced'],['p','Varies by provider'],['y','Mandatory when corrections are needed']]],
['Direct instructor doubt clarification','Questions answered by the person who teaches you.',[['p','Comments; replies not expected'],['p','Q&A forums; response varies'],['p','Often via teaching assistants'],['y','Submit anytime; instructor responds']]],
['Small maximum cohort of 10','A hard cap on learners so each one gets attention.',[['n','Not applicable'],['n','Not applicable'],['n','Batches are usually larger'],['y','Capped at 10 students']]],
['Project mentoring','Guidance on planning, building and debugging your projects.',[['n','Not part of the format'],['p','Guided projects; mentoring varies'],['p','Often included'],['y','Throughout, including the capstone']]],
['Career preparation','Help presenting skills: resume, LinkedIn, GitHub and interview practice.',[['p','General advice videos'],['p','Some include career modules'],['p','Often included'],['y','Resume, LinkedIn, mock interviews']]],
['Portfolio development','Finished projects you can show, plus help presenting them.',[['p','Possible, self-directed'],['p','Possible, self-directed'],['p','Often included'],['y','Five programme projects + portfolio site']]]];
const vi={y:'check',p:'dash',n:'x'};
$('#cmp').innerHTML=`<thead><tr><th scope="col">What you get</th>${COLS.map((c,i)=>`<th scope="col"${i===3?' class="ag"':''}>${c[0]}<small>${c[1]}</small></th>`).join('')}</tr></thead><tbody>${ROWS.map((r,ri)=>`<tr><th scope="row">${r[0]}<button class="tip" type="button" aria-expanded="false" aria-controls="tx${ri}" aria-label="What does this mean?" title="${r[1]}">${ic('info')}</button><span class="tipx" id="tx${ri}" hidden>${r[1]}</span></th>${r[2].map((v,i)=>`<td${i===3?' class="ag"':''}><div class="v ${v[0]}"><i>${ic(vi[v[0]])}</i><span>${v[1]}</span></div></td>`).join('')}</tr>`).join('')}</tbody>`;
$('#cmp').addEventListener('click',e=>{const b=e.target.closest('.tip');if(!b)return;const t=document.getElementById(b.getAttribute('aria-controls'));t.hidden=!t.hidden;b.setAttribute('aria-expanded',!t.hidden)});
}

if($('#appr')){
/* instructor */
$('#appr').innerHTML=['Beginner-friendly explanations','Practical implementation','Live coding in every class','Individual assignment feedback','You learn to understand and explain your code','Help fixing mistakes, rather than simply giving answers'].map(t=>`<div>${ic('check')}${t}</div>`).join('');
}

if($('#commit')){
/* trust */
$('#commit').innerHTML=[['12','week structured programme'],['48','live teaching hours'],['10','maximum learners per cohort'],['Weekly','assignments with deadlines'],['1:1','individual assignment evaluation'],['5','programme projects with mentoring'],['Career','resume, LinkedIn, GitHub, interviews'],['Published','certificate completion criteria']].map(c=>`<div><strong>${c[0]}</strong><span>${c[1]}</span></div>`).join('');
}

if($('#audL')){
/* who */
const AUD=[['B.Tech CSE / IT students','Turn coursework into real, demonstrable skills before placement season.',['Move beyond syntax to complete applications','Build a GitHub profile with working projects','Understand where AI fits in software development'],'You start from Python, add backend and databases, then layer AI on top, so your projects show the whole stack.'],
['AI / ML students','Bridge the gap between ML theory and AI applications people can use.',['Connect models and LLMs to real applications','Learn RAG, embeddings and vector databases hands-on','Deploy rather than stop at a notebook'],'Weeks 7 to 12 focus on LLM APIs, RAG pipelines and deployment, the parts coursework often leaves out.'],
['Diploma and MCA students','Build a solid programming foundation with a clear direction into AI.',['Learn Python properly from the start','Get feedback on every assignment','Finish projects you can show'],'No prior Python is assumed. Weekly reviews catch gaps early, before they compound.'],
['Final-year students','Have strong, explainable projects ready for interviews.',['A capstone you designed and deployed','Confidence explaining your code','Resume, LinkedIn and mock interview practice'],'The final weeks combine the capstone with presentation and career preparation, timed for interview season.'],
['Fresh graduates','Build practical skills and a portfolio while you look for your first role.',['Structure and accountability after college','Projects that demonstrate practical ability','Guidance on presenting yourself'],'Weekend classes leave weekdays free, and deadlines plus reviews keep momentum going.'],
['Early-career developers','Move from general software work towards AI development.',['Add LLM, RAG and agent skills to existing ability','Learn modern AI application patterns','Ship an AI project you can point to'],'Early stages move quickly if you already code; the depth comes in the GenAI, RAG and deployment stages.']];
let ac=0;
$('#audL').innerHTML=AUD.map((a,i)=>`<button role="tab" id="aud${i}" aria-selected="${i===0}" data-i="${i}">${a[0]}</button>`).join('');
const showAud=i=>{ac=i;const a=AUD[i];document.querySelectorAll('#audL button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
$('#audP').innerHTML=`<h3>${a[0]}</h3><p style="font-size:17px">${a[1]}</p><div><h4>Your goals</h4><ul>${a[2].map(g=>`<li>${ic('check')}${g}</li>`).join('')}</ul></div><div><h4>How the programme helps</h4><p>${a[3]}</p></div>`};
$('#audL').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showAud(+b.dataset.i)});
$('#audL').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=(ac+(e.key==='ArrowDown'?1:5))%6;showAud(n);document.getElementById('aud'+n).focus()}});
showAud(0);
$('#fitY').innerHTML=['You want to learn Python.','You can dedicate time outside class.','You are willing to practise.','You want to build projects.','You are open to feedback and corrections.'].map(t=>`<li>${ic('check')}${t}</li>`).join('');
$('#fitN').innerHTML=['You want a guaranteed job.','You expect to become an expert without practising.','You only want a certificate.','You cannot attend live sessions or complete assignments.'].map(t=>`<li>${ic('x')}${t}</li>`).join('');
}

if($('.seg')){
/* pricing */
const PL={full:[['Single payment','₹14,999']],two:[['Instalment 1 · to confirm your seat','₹8,000'],['Instalment 2','₹7,499'],['Total','₹14,999']]};
const showPlan=k=>{document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));$('#plan').innerHTML=PL[k].map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')};
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showPlan(b.dataset.p)});showPlan('full');
$('#incl').innerHTML=['48 hours of live teaching','Course resources','Recordings for revision, if available for the cohort','Weekly assignments','Individual assignment reviews','Resubmission feedback','Project mentoring','Career preparation','Resume and LinkedIn guidance','Mock interview preparation','Doubt support, submit anytime','Completion certificate, subject to requirements'].map(t=>`<li>${ic('check')}${t}</li>`).join('');
}

if($('#qs')){
/* faq */
const FAQ=[['Do I need previous programming experience?','No. The programme starts from Python fundamentals and assumes no prior coding. What you do need is time to practise between classes.'],
['Can a complete beginner join?','Yes. Complete beginners are a core part of the intended audience. The first three weeks build programming foundations before anything AI-related begins.'],
['Will we start from Python?','Yes. Weeks 1 to 3 cover Python from the basics: variables, conditions, loops, functions, data structures, object-oriented programming, modules, exception handling and Git.'],
['Are classes live or recorded?','Classes are 100% live, online and interactive. Recordings for revision may be shared if available for your cohort, but the programme is not built around recorded video.'],
['How many hours are taught?','48 live teaching hours: 4 hours a week for 12 weeks. Assignments and practice happen outside these hours.'],
['What happens on Saturdays and Sundays?','Each day has a 2-hour live session. The instructor explains a concept and implements it live while you code the same thing on your own laptop, asking questions as you go.'],
['Will I practise during class?','Yes. You code alongside the instructor throughout each session, so please join from a laptop rather than a phone.'],
['How are assignments evaluated?','Each required submission is reviewed individually by the instructor. You receive feedback that identifies errors and explains what to correct.'],
['What happens if I make mistakes?','Mistakes are expected and useful. They are pointed out specifically, and you are asked to correct them, so you understand why the fix works rather than just receiving an answer.'],
['Can I resubmit assignments?','Yes, and when corrections are required, resubmission is mandatory. The resubmitted work is reviewed again.'],
['How can I ask doubts outside class?','You can submit doubts at any time, including outside class hours, and the instructor responds with personal guidance. Responses are not instant around the clock; expect a reply within a reasonable time, typically before the next session.'],
['What projects will I build?','An AI chatbot, an AI resume analyser, a developer portfolio, a FastAPI backend application with authentication, and a final capstone AI project that brings everything together.'],
['Will I receive a certificate?','Yes, if you meet the published criteria: at least 85% attendance, completion of all required assignments, and submission of the final capstone project.'],
['What is the attendance requirement?','A minimum of 85% attendance across live sessions is required for the completion certificate.'],
['Is placement guaranteed?','No. This programme focuses on practical AI development skills, project building and career preparation. Employment outcomes depend on many factors, including your effort, the job market and individual hiring decisions, so no job, placement, salary or internship is guaranteed.'],
['What is the course fee?','₹14,999 for the complete 12-week programme. There are no hidden charges, launch discounts or countdown offers.'],
['Can I pay in instalments?','Yes. You can pay in two instalments of ₹8,000 and ₹7,499, or the full ₹14,999 in one payment. Instalment timing is confirmed with you when your place is offered.'],
['What laptop specifications are required?','A Windows or macOS laptop with a stable internet connection. We recommend at least 8 GB of RAM so you can run a code editor, Python and a browser comfortably. Setup instructions are shared before the first class.']];
$('#qs').innerHTML=FAQ.slice(0,+($('#qs').dataset.limit||FAQ.length)).map((f,i)=>`<details${i===0?' open':''}><summary>${f[0]}<i aria-hidden="true"></i></summary><p>${f[1]}</p></details>`).join('');
}

if($('#form')){
/* form */
const form=$('#form');
document.addEventListener('click',e=>{const a=e.target.closest('[data-intent=demo]');if(a){const r=$('#i-demo');if(r){r.checked=true;syncIntent()}}});
const syncIntent=()=>{const d=$('#i-demo').checked;$('#submit').innerHTML=(d?'Request a Free Demo Class ':'Apply for the Next Cohort ')+ic('arrow')};
if(location.hash==='#apply'&&/demo/.test(location.search)){$('#i-demo').checked=true;syncIntent()}
form.addEventListener('change',e=>{if(e.target.name==='intent')syncIntent()});
const err=(id,m)=>{const f=$('#f-'+id);if(!f)return;f.classList.toggle('err',!!m);const s=f.querySelector('.em');if(s)s.textContent=m||''};
form.addEventListener('submit',e=>{e.preventDefault();
const v={name:$('#name').value.trim(),phone:$('#phone').value.replace(/[^\d+]/g,''),email:$('#email').value.trim(),status:$('#status').value,exp:$('#exp').value,goal:$('#goal').value.trim(),demo:$('#i-demo').checked};
let ok=true;const chk=(id,c,m)=>{err(id,c?'':m);if(!c)ok=false};
chk('name',v.name.length>1,'Please enter your name.');chk('phone',v.phone.replace(/\D/g,'').length>=10,'Please enter a valid mobile number.');chk('email',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email),'Please enter a valid email.');chk('status',!!v.status,'Please choose one.');chk('exp',!!v.exp,'Please choose one.');
const ag=$('#agree').checked;$('#f-agree').style.color=ag||v.demo?'':'#b4234a';if(!ag&&!v.demo)ok=false;
if(!ok){const f=form.querySelector('.err input,.err select');if(f)f.focus();return}
const msg=`Hello Agnevon AI Academy,\n${v.demo?'I would like to attend a free demo class':'I would like to apply for the next cohort'} of the AI Developer Bootcamp.\n\nName: ${v.name}\nWhatsApp: ${v.phone}\nEmail: ${v.email}\nCurrently: ${v.status}\nProgramming experience: ${v.exp}${v.goal?'\nGoal: '+v.goal:''}`;
const url='https://wa.me/919080134783?text='+encodeURIComponent(msg);
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
form.innerHTML=`<div class="done"><span class="tag">One last step</span><h3>Your ${v.demo?'demo request':'application'} is ready, ${esc(v.name.split(' ')[0])}.</h3><p>Send it to the Academy on WhatsApp to complete it. Your details are already filled into the message, and you can review them before sending.</p><a class="btn btn-p" href="${url}">Send on WhatsApp ${ic('arrow')}</a><p style="font-size:14px;color:var(--mute)">If WhatsApp doesn't open, message +91 90801 34783 directly.</p></div>`});
}

}
