/* Final Exam uses the shared grader, versioned runs, reading renderer and course store. */
(function(root){'use strict';
var L=root.L,D=L.EXAM3_DATA,X=L.exam3,E=L.engine,S=L.store,esc=L.util.esc,host,V=L.createStudyView('exam3',D,X);
function link(label,path){return '<a class="btn" href="#exam3/'+path+'">'+esc(label)+'</a>';}
function button(label,attrs){return '<button class="btn" '+(attrs||'')+'>'+esc(label)+'</button>';}
function go(path){location.hash='#exam3/'+path;}
function sources(codes,open){return V.sources(codes,open);}
function base(title,lead){host.classList.add('e2','e3');host.innerHTML='<div class="eyebrow">COMD 4590 · Fall 2026 · Whitney Sutherland</div><h1>'+esc(title)+'</h1><p class="lead">'+esc(lead||'')+'</p><div id="e3body"></div>';return host.querySelector('#e3body');}
function practiceButton(c){var n=X.pool().filter(function(i){return i.c===c;}).length;return '<p class="caption">'+n+' distinct questions available</p>'+button('Practice '+Math.min(8,n)+' questions','data-concept="'+c+'"');}
function bindPractice(){V.bindPractice();}
function cards(){return V.cards();}
function study(){
 var b=base('Study · Final Exam','Choose a mini-chapter to learn it or practice it. Use mixed practice to work across topics.');
 var coverage=Array.from(new Set(D.topics.map(function(t){return t.part.split(' · ')[0];})));
 b.innerHTML='<div class="card"><h2>Quick start · Final Exam</h2>'+button('Mixed practice · 15')+'</div>'+cards()+
  '<p class="caption">Study coverage · '+coverage.map(esc).join(' · ')+'</p>';
 bindPractice();
}
function lesson(id,target){V.learn(id,target);}
function run(id,pos){var r=X.get(id);if(!r)return progress();if(pos!==undefined&&Number.isInteger(+pos)&&+pos>=0&&+pos<r.tasks.length)r.cur=+pos;var n=Math.min(r.cur,r.tasks.length-1),t=r.tasks[n];if(!t)return progress();var b=base(r.title,'First answers and question snapshots are saved. Later corrections remain separate.');b.innerHTML='<p>Activity '+(n+1)+' of '+r.tasks.length+(t.retry?' · spaced follow-up':'')+'</p>'+button(t.flag?'Flagged':'Flag for review','id="e3flag"')+'<div id="e3question"></div><div id="e3after"></div><div class="controls">'+button('← Previous','id="e3prev" '+(!n?'disabled':''))+button(n===r.tasks.length-1?'Finish and view result':'Next →','id="e3next"')+button('Save and view result','id="e3end"')+'</div>';L.itemUI.render(b.querySelector('#e3question'),t.item,{mode:'practice',order:t.order,response:t.response,locked:t.checked,graded:t.grade,noHint:true,onChange:function(v){X.draft(r,n,v);},onSubmit:function(v,c){if(X.answer(r,n,v,c))run(id);}});if(t.checked){b.querySelector('#e3after').innerHTML='<section class="card">'+link('Study this section','topic/'+t.item.topic+'/'+t.item.c)+sources(t.item.s,true)+'<label for="e3correction">Later correction (original answer stays unchanged)</label><textarea id="e3correction"></textarea><p id="e3correctionStatus" role="status"></p></section>';b.querySelector('#e3correction').value=t.correction||'';b.querySelector('#e3correction').oninput=function(){t.correction=this.value;t.correctionAt=Date.now();b.querySelector('#e3correctionStatus').textContent=X.touch(r)?'Saved.':'Not saved: '+S.problem();};}b.querySelector('#e3flag').onclick=function(){t.flag=!t.flag;X.touch(r);this.textContent=t.flag?'Flagged':'Flag for review';};b.querySelector('#e3prev').onclick=function(){r.cur=n-1;X.touch(r);run(id);};b.querySelector('#e3next').onclick=function(){if(n===r.tasks.length-1){X.finish(r);go('result/'+id);}else{r.cur=n+1;X.touch(r);run(id);}};b.querySelector('#e3end').onclick=function(){X.finish(r);go('result/'+id);};}
function result(id){var r=X.get(id);if(!r)return progress();var score=X.score(r),b=base(score.complete?'Run complete':'Saved · incomplete',r.title);b.innerHTML='<p>'+score.auto+'/'+score.autoN+' correct first answers · '+score.answered+'/'+score.total+' original tasks checked</p>'+link('Resume / inspect answers','run/'+id)+link('Saved sessions','progress')+r.tasks.map(function(t,i){return '<article class="card">'+link((i+1)+'. '+t.item.q,'run/'+id+'/'+i)+'<p>'+(t.checked?(t.grade.ok?'Correct':'Needs review'):'Not checked')+(t.retry?' · follow-up':'')+'</p></article>';}).join('');}
function review(){var rows=X.review(),b=base('Review · Final Exam','Misses, low-confidence answers, and due concepts use the shared course progress record.');b.innerHTML=rows.length?rows.map(function(r){return '<section class="card"><h2>'+esc(D.conceptNames[r.c])+'</h2>'+practiceButton(r.c)+'</section>';}).join(''):'<p>No concepts currently need review.</p>';bindPractice();}
function progress(){var b=base('Progress · Final Exam','Mastery comes from checked answers. Reading and watching are tracked separately.');b.innerHTML=link('Download / restore progress','data')+cards()+'<h2>Saved sessions</h2>'+X.state().runs.slice().reverse().map(function(r){var s=X.score(r);return '<article class="card"><h3>'+esc(r.title)+'</h3><p>'+s.auto+'/'+s.autoN+' first answers correct · '+s.answered+'/'+s.total+' checked</p>'+link('Resume / inspect','run/'+r.id)+link('Result','result/'+r.id)+'</article>';}).join('');bindPractice();}
function focus(){var b=base('Exam focus · Final Exam','Review the available Deaf Culture concepts. Full-final scope and format have not been established.');b.innerHTML='<p class="callout">These are lecture study targets, not predicted exam weights. A full-final mock is not available yet.</p>'+D.topics.filter(function(t){return !t.studyOnly;}).map(function(t){return '<article class="card"><h2>'+esc(t.title)+'</h2>'+t.sections.map(function(s){return '<h3>'+esc(s.title)+'</h3>'+link('Read this section','topic/'+t.id+'/'+s.concepts[0])+practiceButton(s.concepts[0]);}).join('')+'</article>';}).join('');bindPractice();}
function sourceIndex(){base('Sources · Final Exam','Original lecture slides and selected transcript excerpts. Source gaps and inferred fills are identified in the lessons.').innerHTML=sources(Object.keys(D.sourcePages),false);}
L.examPicker=function(main){
 var exams=[
  ['#exam1','Exam 1','Hearing assessment, hearing aids, and rehabilitation foundations.'],
  ['#exam2/practice','Exam 2','Cochlear implants, listening development, auditory training, and visual communication.'],
  ['#exam3/practice','Final Exam','Deaf Culture, language and speech, counseling, and school-based services.']
 ];
 host=main;
 V.mount(main);
 var b=base('Choose your exam','Open an exam to study its topics, practice, and pick up your saved work.');
 b.innerHTML='<nav class="exam-picker" aria-label="Exams">'+exams.map(function(exam,i){
  return '<a class="card exam-option" href="'+exam[0]+'" aria-labelledby="exam-choice-'+i+'" aria-describedby="exam-description-'+i+'">'+
   '<h2 id="exam-choice-'+i+'">'+esc(exam[1])+'</h2><p id="exam-description-'+i+'">'+esc(exam[2])+'</p>'+
   '<span class="exam-open" aria-hidden="true">Open exam →</span></a>';
 }).join('')+'</nav>';
};
L.exam3Shell=function(hash){var isFinal=hash.indexOf('#exam3')===0,h=document.querySelector('header.top'),view=hash.split('/')[1]||'practice';document.body.classList.add('uniform-exam2');document.body.classList.toggle('final-exam',isFinal);document.body.classList.toggle('accepted-lesson',isFinal&&view==='topic');var active=['progress','history','result','data'].includes(view)?'progress':view==='review'?'review':view==='focus'?'focus':'practice';h.innerHTML='<div class="bar"><div class="brand">COMD 4590<small>Aural Rehabilitation'+(isFinal?' · Final Exam':'')+'</small></div>'+(isFinal?'<div class="preview-context"><details><summary>Tools</summary><div class="preview-tools"><a href="#exams">Choose your exam</a><a href="#exam3/sources">Final Exam sources</a><a href="#exam3/data">Backup / restore</a><a href="#exam3/history">Final Exam saved sessions</a><a href="#exam1">Exam 1</a><a href="#exam2">Exam 2</a></div></details></div>':'')+(isFinal?'<nav class="main" aria-label="Final Exam">'+[['practice','Study'],['focus','Exam focus'],['review','Review'],['progress','Progress']].map(function(t){return '<a href="#exam3/'+t[0]+'"'+(active===t[0]?' aria-current="page"':'')+'>'+t[1]+'</a>';}).join('')+'</nav>':'')+'</div>';h.dataset.accepted='final';};
L.exam3UI={render:function(main,args){host=main;V.mount(main);var view=args[0]||'practice';if(view==='topic')lesson(args[1],args[2]);else if(view==='run')run(args[1],args[2]);else if(view==='result')result(args[1]);else({practice:study,focus:focus,review:review,progress:progress,history:progress,sources:sourceIndex}[view]||study)();}};
})(typeof window!=='undefined'?window:globalThis);
