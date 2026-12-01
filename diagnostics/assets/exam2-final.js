/* Final practice uses the shared course ledger, grading controls and Exam 1 card layout. */
(function () {
  'use strict';
  const F = window.DXFinalExam;
  const E = window.DXTopicEngine;
  const C = window.DXExamConfig;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const menuLink = '<a class="btn" href="#/topic/test">Final mock exams</a>';
  const studyLink = '<a class="btn" href="#/topic/case-study/1">Guided Week 12 case</a>';
  const mode = 'final-mc-case-v1';
  const stemHTML = stem => esc(stem).replace(/\b(NOT|LEAST|EXCEPT)\b/g,'<strong>$1</strong>');
  const noteKey = part => 'exam2-final-study-benji-v1-step-' + part;
  function profile(q) {
    return '<section class="card final-profile"><h3>'+esc(q.patient)+'</h3>'+
      q.record.map(([label,text])=>'<h4>'+esc(label)+'</h4><p>'+esc(text)+'</p>').join('')+'</section>';
  }
  function menu(runs) {
    return '<p>Each untimed form has 15 multiple-choice questions and one independent written case. Answers and case feedback unlock when you finish. The official final’s counts and weights are still open.</p><div class="focus-grid">'+F.forms.map(form=>{
      const attempts = Object.values(runs).filter(r=>r.formId===form.id).sort((a,b)=>b.startedAt-a.startedAt);
      const active = attempts.filter(r=>r.status==='active'), last = attempts.find(r=>r.status!=='active');
      return '<article class="card"><h3>'+esc(form.title)+'</h3>'+
        active.map(r=>'<p><a class="btn" href="#/topic/run/'+esc(r.id)+'">Resume '+esc(form.title)+'</a> · '+Object.keys(r.responses).length+'/16 submitted</p>').join('')+
        (last?'<p class="small">Last result · '+E.score(last).points+'/15 MC · <a href="#/topic/results/'+esc(last.id)+'">Review attempt</a></p>':(!active.length?'<p class="small muted">Not started in this browser.</p>':''))+
        '<p>15 multiple choice · 1 independent case · untimed</p><div class="row"><button class="btn primary" data-topic="final-start" data-form="'+form.id+'">'+(attempts.length?'Start a new attempt':'Start '+esc(form.title))+'</button><a class="btn" href="#/topic/paper/'+form.id+'">Printable form</a></div></article>';
    }).join('')+'</div><p>'+studyLink+' <a class="btn" href="#/topic/focus">Exam focus</a></p>';
  }
  function makeRun(formId, runId) {
    const form = F.forms.find(f=>f.id===formId);
    if (!form) return null;
    const run = E.makeRun('test',form.items,Date.now(),runId);
    run.formId=form.id; run.label=form.title; run.scoreMode=mode; run.deadlineAt=null;
    for(const item of run.items) if(item.snapshot.type==='mc') item.view=item.snapshot.options.map((_,i)=>i);
    return run;
  }
  function study(part, state) {
    const n = Math.min(8,Math.max(1,Number.parseInt(part,10)||1));
    const [question,model] = F.study.lessons[n-1], title=F.steps[n-1];
    const saved = state.topics?.[noteKey(n)]?.note?.value || '';
    const caseRecord=n===1?profile(F.study):'<details class="source-box"><summary>Review '+esc(F.study.patient.split(',')[0])+'’s case record</summary>'+profile(F.study)+'</details>';
    return caseRecord+'<nav class="qnav" aria-label="Case study steps">'+F.steps.map((name,i)=>
      '<a class="btn '+(i===n-1?'current':'')+'" '+(i===n-1?'aria-current="step"':'')+' href="#/topic/case-study/'+(i+1)+'" aria-label="Step '+(i+1)+'. '+esc(name)+'">'+(i+1)+'</a>').join('')+'</nav>'+
      '<section class="card study-card"><p class="eyebrow">Step '+n+' of 8</p><h2>'+esc(title)+'</h2><p>'+esc(question)+'</p>'+
      '<label for="final-study-answer">Your response</label><textarea id="final-study-answer" rows="4" data-final-study="'+n+'">'+esc(saved)+'</textarea><p class="small saved-text" id="final-study-status" role="status">Your notes save in this browser.</p>'+
      '<details class="source-box"><summary>See a worked response</summary><p>'+esc(model)+'</p></details><div class="row">'+
      (n>1?'<a class="btn" href="#/topic/case-study/'+(n-1)+'">Previous step</a>':'')+
      (n<8?'<a class="btn primary" href="#/topic/case-study/'+(n+1)+'">Next · '+esc(F.steps[n])+'</a>':menuLink)+'</div></section>';
  }
  function paper(formId) {
    const form=F.forms.find(f=>f.id===formId);
    if(!form) return '<p>Choose a final mock to print.</p>'+menuLink;
    return '<div class="row">'+menuLink+'<button class="btn primary" data-topic="print">Print / Save PDF</button></div><p>Name ________________________ &nbsp; Date ______________</p>'+
      form.items.map((q,i)=>q.type==='mc'?'<article class="card paper-question"><h3>'+ (i+1)+'. '+stemHTML(q.stem)+'</h3><ol type="A">'+q.options.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol></article>':
        '<section class="card"><h2>Part II · Independent case</h2>'+profile(q)+'<p>'+esc(q.stem)+'</p>'+Array(9).fill('<p class="focus-write-line">______________________________________</p>').join('')+'</section>').join('');
  }
  // The app's draft, confidence, check and question-navigation handlers serve
  // these controls. No key, hint or model is rendered in an active final.
  function session(r,answerHTML,storageOK) {
    const o=r.items[r.index], q=o.snapshot, submitted=r.responses[o.key], draft=r.drafts[o.key]||{answer:{}};
    const clinical=q.type==='list', answer=submitted?.answer||draft.answer;
    let response;
    if(submitted) {
      response='<p class="saved-text">First response submitted</p><p class="focus-saved-draft">'+esc(clinical?answer.text:q.options[answer.choice])+'</p>';
    } else {
      response=answerHTML(q,o,answer,false)+'<div class="topic-conf"><p id="confidence-label">How confident are you?</p><div class="row" role="group" aria-labelledby="confidence-label">'+
        ['low','medium','high'].map(c=>'<button class="btn '+(draft.confidence===c?'on':'')+'" data-topic="confidence" data-confidence="'+c+'" aria-pressed="'+(draft.confidence===c)+'">'+c[0].toUpperCase()+c.slice(1)+'</button>').join('')+
        '</div></div><button class="btn primary" data-topic="check" id="topic-check" '+(E.answered(q,answer)&&draft.confidence?'':'disabled')+'>'+(clinical?'Submit case response':'Submit answer')+'</button>';
    }
    return '<section class="topic-session"><p class="eyebrow">'+(clinical?'Part II · Independent case':'Part I · Multiple choice')+'</p><div class="qmeta"><span>'+esc(r.label)+' · '+(r.index+1)+' / '+r.items.length+'</span><span class="saved-text" id="run-save">'+(storageOK?'Saved in this browser':'Storage unavailable; export before closing')+'</span></div><div class="mini-bar"><i style="width:'+Math.round(Object.keys(r.responses).length*100/r.items.length)+'%"></i></div>'+
      '<article class="card qcard">'+(clinical?profile(q):'')+'<h2 class="qstem">'+stemHTML(q.stem)+'</h2>'+response+'<div class="row">'+
      (r.index?'<button class="btn" data-topic="previous">Previous</button>':'')+
      (submitted&&r.index<r.items.length-1?'<button class="btn primary" data-topic="next">Next question</button>':'')+
      '<button class="btn" data-topic="final-finish" data-run="'+esc(r.id)+'">Finish and review</button></div></article>'+
      '<nav class="qnav" aria-label="Test questions">'+r.items.map((x,i)=>'<button class="btn '+(r.responses[x.key]?'checked ':'')+(i===r.index?'current':'')+'" data-topic="jump" data-index="'+i+'" aria-label="'+(i===15?'Independent case':'Question '+(i+1))+(r.responses[x.key]?', submitted':'')+'">'+(i===15?'Case':i+1)+'</button>').join('')+'</nav></section>';
  }
  function results(r,answerHTML,feedback,opened) {
    const score=E.score(r), writing=score.written;
    return '<h2>'+esc(r.label)+'</h2><div class="run-scores"><div><strong>'+score.points+' / '+score.max+'</strong><span>Multiple choice</span></div><div><strong>'+writing.answered+' / 1</strong><span>Case submitted</span></div><div><strong>'+(writing.reviewed?writing.components+' / '+writing.componentTotal:'—')+'</strong><span>'+(writing.reviewed?'Case components self-reviewed':'Case self-review pending')+'</span></div></div>'+
      '<section class="card"><h2>Review your responses</h2><p>The eight case components are a practice checklist. Your first response stays saved alongside any reflection.</p>'+
      r.items.map((o,i)=>{const v=r.responses[o.key], q=o.snapshot, isCase=q.type==='list';
        return '<details class="source-box" '+(opened(o)||(isCase&&v)?'open':'')+'><summary>'+(isCase?'Independent case':'Question '+(i+1))+' · '+(!v?'Unanswered':isCase?'Review your writing':v.correct?'Correct':'Needs review')+'</summary>'+
          (isCase?profile(q):'')+'<h3>'+esc(q.stem)+'</h3>'+
          (v?answerHTML(q,o,v.answer,true)+feedback(q,o,r,v):
          '<p>No submitted answer.</p>'+(r.drafts[o.key]?.answer?'<p class="focus-saved-draft">Saved draft · '+esc(isCase?r.drafts[o.key].answer.text||'':q.options[r.drafts[o.key].answer.choice]||'')+'</p>':''))+'</details>';
      }).join('')+'</section><div class="row">'+menuLink+studyLink+'</div>';
  }
  const priorGuide=C.afterGuide;
  C.afterGuide=ch=>(ch.id==='e2-clinical-reasoning'?'<section class="card"><h2>Practice writing a clinical impression</h2>'+studyLink+'</section>':'')+priorGuide(ch);
  C.finalExam={mode,noteKey,menu,makeRun,study,paper,session,results,studyLink,menuLink};
})();
