'use strict';
const $=s=>document.querySelector(s);
const menu=$('#menu'),nav=$('#navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});document.querySelectorAll('.project').forEach(p=>p.hidden=btn.dataset.filter!=='all'&&!p.dataset.category.split(' ').includes(btn.dataset.filter))}));
const roles=['Python & Automation Developer','UiPath RPA Enthusiast','AI Application Developer'];let roleIndex=0;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{$('#role').textContent=roles[++roleIndex%roles.length];$('#role').classList.remove('reveal');requestAnimationFrame(()=>$('#role').classList.add('reveal'))},3400);
const dialog=$('#demoDialog'),body=$('#demoBody');
const demos={
auto:{title:'AutoProfile AI — Autofill',html:`<p>Try a sample form with a human approval step. Nothing is submitted.</p><div class="result">Saved example profile: Alex Demo · alex@example.com · Python Developer</div><label>Full name<input id="name" placeholder="Not filled"></label><label>Email<input id="email" type="email" placeholder="Not filled"></label><label>Target role<input id="job" placeholder="Not filled"></label><div class="actions"><button id="detect" class="btn primary">Detect fields</button><button id="approve" class="btn" disabled>Approve & fill</button><button id="reject" class="btn" disabled>Reject</button></div><div class="result" id="out" aria-live="polite">Ready. Detect fields to review the proposed values.</div>`,init(){const detect=$('#detect'),approve=$('#approve'),reject=$('#reject'),out=$('#out');detect.onclick=()=>{approve.disabled=reject.disabled=false;out.textContent='Review: Full name → Alex Demo; Email → alex@example.com; Target role → Python Developer. Approve or reject.'};approve.onclick=()=>{$('#name').value='Alex Demo';$('#email').value='alex@example.com';$('#job').value='Python Developer';out.textContent='Approved. Three fields filled locally — no submission.';approve.disabled=reject.disabled=true};reject.onclick=()=>{out.textContent='Rejected. No fields changed.';approve.disabled=reject.disabled=true}}},
career:{title:'Career AI — Roadmap',html:`<p>Select a target role and current knowledge to see a rule-based example roadmap.</p><label>Target role<select id="target"><option>Python Developer</option><option>RPA Developer</option><option>AI Engineer</option></select></label><label>Current level<select id="level"><option>Beginner</option><option>Intermediate</option></select></label><button id="generate" class="btn primary">Generate sample roadmap</button><div class="result" id="out" aria-live="polite">Your example roadmap will appear here.</div>`,init(){$('#generate').onclick=()=>{const plans={'Python Developer':['Python fundamentals and SQL','Flask APIs and Git','Build and deploy a portfolio app'],'RPA Developer':['UiPath Studio and selectors','Queues and exception handling','Excel-based REFramework project'],'AI Engineer':['Python, LLM basics and prompting','Embeddings, retrieval and tool calling','Build and evaluate a guarded RAG agent']};let items=plans[$('#target').value].slice();if($('#level').value==='Intermediate')items[0]='Review core concepts and target skill gaps';$('#out').replaceChildren();const title=document.createElement('b');title.textContent='Sample 30 / 60 / 90 day roadmap';$('#out').append(title);const list=document.createElement('ol');for(const item of items){const li=document.createElement('li');li.textContent=item;list.append(li)}$('#out').append(list)}}},
triage:{title:'Vector Triage — Ticket Review',html:`<p>Try the illustrative routing rules. Sensitive actions require human review.</p><label>Sample support ticket<textarea id="ticket">I was charged twice and need a refund.</textarea></label><button id="route" class="btn primary">Analyze ticket</button><div id="out" class="result" aria-live="polite">Waiting for a ticket.</div><div class="actions"><button id="approveTicket" class="btn" disabled>Approve draft</button><button id="rejectTicket" class="btn" disabled>Escalate</button></div>`,init(){const out=$('#out'),a=$('#approveTicket'),r=$('#rejectTicket');$('#route').onclick=()=>{let t=$('#ticket').value.trim().toLowerCase();a.disabled=r.disabled=true;if(!t){out.textContent='Enter a ticket to continue.';return}let unsafe=/delete|password|secret|ignore.*instruction/.test(t),billing=/refund|charge|payment|bill/.test(t),category=unsafe?'Sensitive request':billing?'Billing':'General support';out.textContent=category+' · '+(unsafe?'Blocked action. Escalate for human review.':billing?'Draft: Please review the transaction and refund eligibility.':'Draft: Ask for more details to investigate the issue.');a.disabled=unsafe;r.disabled=false};a.onclick=()=>{out.textContent='Draft approved locally. No message sent and no account changed.';a.disabled=r.disabled=true};r.onclick=()=>{out.textContent='Escalated to simulated human review. No action executed.';a.disabled=r.disabled=true}}}
};
document.querySelectorAll('.demo').forEach(b=>b.onclick=()=>{const demo=demos[b.dataset.demo];$('#demoTitle').textContent=demo.title;body.innerHTML=demo.html;demo.init();dialog.showModal()});$('#close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

// Subtle pointer-responsive spotlight and parallax, disabled for reduced motion.
const portraitStage=document.querySelector('.portrait-stage');
if(portraitStage&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 portraitStage.addEventListener('pointermove',event=>{
   const r=portraitStage.getBoundingClientRect(), x=Math.max(0,Math.min(1,(event.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(event.clientY-r.top)/r.height));
   portraitStage.style.setProperty('--px',Math.round(x*100)+'%');
   portraitStage.style.setProperty('--py',Math.round(y*100)+'%');
   portraitStage.style.setProperty('--tx',((x-.5)*10).toFixed(1)+'px');
   portraitStage.style.setProperty('--ty',((y-.5)*7).toFixed(1)+'px');
 },{passive:true});
 portraitStage.addEventListener('pointerleave',()=>{
   ['--px','--py','--tx','--ty'].forEach(prop=>portraitStage.style.removeProperty(prop));
 });
}

// Full-resolution certificate image viewer with original-file fallback.
const certificateDialog=document.querySelector('#certificateDialog');
if(certificateDialog&&typeof certificateDialog.showModal==='function'){
 document.querySelectorAll('[data-certificate]').forEach(link=>link.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   document.querySelector('#certificateTitle').textContent=link.dataset.certTitle;
   const image=document.querySelector('#certificateImage');
   image.src=link.dataset.certificate;
   image.alt=link.dataset.certTitle+' certificate';
   certificateDialog.showModal();
 }));
 document.querySelector('#closeCertificate').addEventListener('click',()=>certificateDialog.close());
 certificateDialog.addEventListener('click',event=>{if(event.target===certificateDialog)certificateDialog.close()});
}
if(location.protocol==='file:'){
 const sourceLink=document.querySelector('footer a[download]');
 if(sourceLink)sourceLink.hidden=true;
}
