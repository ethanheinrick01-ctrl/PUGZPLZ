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
  const partLabels = {mc: 'Multiple choice', tf: 'True / False', listing: 'Listings and short answers', clinical: 'Independent case'};
  const numerals = ['I','II','III','IV'];

  function part(q) {
    return q.type === 'list' ? (q.responseKind === 'clinical' ? 'clinical' : 'listing') : q.type;
  }
  function sections(items) {
    return [...new Set(items.map(item => part(item.snapshot || item)))];
  }
  function partHeading(group, order) {
    return 'Part ' + numerals[order.indexOf(group)] + ' · ' + partLabels[group];
  }
  function formatSummary(items) {
    const count = group => items.filter(item => part(item.snapshot || item) === group).length;
    return sections(items).map(group => {
      const n = count(group);
      const label = {mc: 'multiple choice', tf: 'true/false', listing: 'listings or short answers', clinical: 'independent case'}[group];
      return n + ' ' + label;
    }).join(' · ');
  }
  function profile(q, print = false) {
    const record = q.record.map(([label, text]) => '<h4>'+esc(label)+'</h4><p>'+esc(text)+'</p>').join('');
    let reference = '';
    if (q.codeReference?.length) {
      const rows = q.codeReference.map(([code, description]) =>
        '<tr><th scope="row">'+esc(code)+'</th><td>'+esc(description)+'</td></tr>').join('');
      const table = '<table class="final-codes" aria-label="Code reference"><thead><tr><th scope="col">Code</th><th scope="col">Description</th></tr></thead><tbody>'+rows+'</tbody></table>';
      reference = print ? '<h4>Code reference</h4>'+table : '<details class="source-box"><summary>Code reference</summary>'+table+'</details>';
    }
    return '<section class="card final-profile"><h3>'+esc(q.patient)+'</h3>'+record+reference+'</section>';
  }
  function menu(runs) {
    const intro = '<p>Each untimed form follows the December 4 review. The counts below are for practice. Check each answer to see the correct choice and explanation. For listings and the case, write your answer, then reveal the checklist and a sample response. The case includes a code reference.</p>';
    const cards = F.forms.map(form => {
      const attempts = Object.values(runs).filter(r => r.formId === form.id).sort((a,b) => b.startedAt-a.startedAt);
      const active = attempts.filter(r => r.status === 'active');
      const last = attempts.find(r => r.status !== 'active');
      const resume = active.map(r =>
        '<p><a class="btn" href="#/topic/run/'+esc(r.id)+'">Resume '+esc(form.title)+'</a> · '+Object.keys(r.responses).length+'/'+r.items.length+' submitted</p>').join('');
      let lastResult = active.length ? '' : '<p class="small muted">Not started in this browser.</p>';
      if (last) {
        const score = E.score(last);
        const label = sections(last.items).includes('tf') ? 'objective' : 'MC';
        lastResult = '<p class="small">Last result · '+score.points+'/'+score.max+' '+label+' · <a href="#/topic/results/'+esc(last.id)+'">Review attempt</a></p>';
      }
      return '<article class="card"><h3>'+esc(form.title)+'</h3>'+resume+lastResult+
        '<p>'+formatSummary(form.items)+'</p><div class="row"><button class="btn primary" data-topic="final-start" data-form="'+esc(form.id)+'">'+
        (attempts.length?'Start a new attempt':'Start '+esc(form.title))+'</button><a class="btn" href="#/topic/paper/'+esc(form.id)+'">Printable form</a></div></article>';
    });
    return intro+'<div class="focus-grid">'+cards.join('')+'</div><p><a class="btn" href="#/topic/focus/notes">Exam Focus notes</a> '+studyLink+' <a class="btn" href="#/topic/focus">Exam focus</a></p>';
  }
  function makeRun(formId, runId) {
    const form = F.forms.find(f => f.id === formId);
    if (!form) return null;
    const run = E.makeRun('test',form.items,Date.now(),runId);
    run.formId = form.id;
    run.formVersion = F.version;
    run.label = form.title;
    run.scoreMode = mode;
    run.deadlineAt = null;
    for (const item of run.items) {
      if (item.snapshot.type === 'mc') item.view = item.snapshot.options.map((_, i) => i);
    }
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
    const form = F.forms.find(f => f.id === formId);
    if (!form) return '<p>Choose a final mock to print.</p>'+menuLink;
    const order = sections(form.items);
    const questions = form.items.map((q,i) => {
      const group = part(q);
      const heading = !i || part(form.items[i-1]) !== group ? '<h2>'+partHeading(group, order)+'</h2>' : '';
      let field;
      if (group === 'mc') field = '<ol type="A">'+q.options.map(option => '<li>'+esc(option)+'</li>').join('')+'</ol>';
      else if (group === 'tf') field = '<p>☐ True &nbsp; ☐ False</p>';
      else field = Array(group === 'clinical' ? 12 : 5).fill('<div class="final-write-line" aria-hidden="true"></div>').join('');
      const record = group === 'clinical' ? profile(q,true) : '';
      return heading+'<article class="card '+(group==='clinical'?'final-paper-case':'paper-question')+'">'+
        record+'<h3>'+(i+1)+'. '+stemHTML(q.stem)+'</h3>'+field+'</article>';
    });
    return '<div class="row final-paper-tools">'+menuLink+'<button class="btn primary" data-topic="print">Print / Save PDF</button></div><p>Name ________________________ &nbsp; Date ______________</p>'+questions.join('');
  }

  function answerText(q, answer = {}) {
    if (q.type === 'list') return answer.text || '';
    if (q.type === 'tf') return typeof answer.choice === 'boolean' ? (answer.choice ? 'True' : 'False') : '';
    return q.options[answer.choice] || '';
  }
  function session(r, answerHTML, feedback, storageOK) {
    const o = r.items[r.index], q = o.snapshot, submitted = r.responses[o.key];
    const draft = r.drafts[o.key] || {answer:{}};
    const answer = submitted?.answer || draft.answer;
    const group = part(q);
    let response = answerHTML(q,o,answer,!!submitted);
    if (submitted) {
      response += feedback(q,o,r,submitted);
    } else {
      const checkLabel = q.type==='list' ? 'Reveal practice checklist' : 'Check answer';
      response += '<div class="topic-conf"><p id="confidence-label">How confident are you?</p><div class="row" role="group" aria-labelledby="confidence-label">'+
        ['low','medium','high'].map(c=>'<button class="btn '+(draft.confidence===c?'on':'')+'" data-topic="confidence" data-confidence="'+c+'" aria-pressed="'+(draft.confidence===c)+'">'+c[0].toUpperCase()+c.slice(1)+'</button>').join('')+
        '</div></div><button class="btn primary" data-topic="check" id="topic-check" '+(E.answered(q,answer)&&draft.confidence?'':'disabled')+'>'+checkLabel+'</button>';
    }
    const nav = r.items.map((item,i) => {
      const kind = part(item.snapshot), complete = !!r.responses[item.key], here = i===r.index;
      const name = kind==='clinical' ? 'Independent case' : 'Question '+(i+1)+' · '+partLabels[kind];
      return '<button class="btn '+(complete?'checked ':'')+(here?'current':'')+'" data-topic="jump" data-index="'+i+'" '+
        (here?'aria-current="step" ':'')+'aria-label="'+name+(complete?', submitted':'')+'">'+(kind==='clinical'?'Case':i+1)+'</button>';
    }).join('');
    return '<section class="topic-session"><p class="eyebrow">'+partHeading(group,sections(r.items))+'</p><div class="qmeta"><span>'+esc(r.label)+' · '+(r.index+1)+' / '+r.items.length+'</span><span class="saved-text" id="run-save">'+(storageOK?'Saved in this browser':'Storage unavailable. Export before closing.')+'</span></div><div class="mini-bar"><i style="width:'+Math.round(Object.keys(r.responses).length*100/r.items.length)+'%"></i></div>'+
      '<article class="card qcard">'+(group==='clinical'?profile(q):'')+'<h2 class="qstem">'+stemHTML(q.stem)+'</h2>'+response+'<div class="row">'+
      (r.index?'<button class="btn" data-topic="previous">Previous</button>':'')+
      (submitted&&r.index<r.items.length-1?'<button class="btn primary" data-topic="next">Next question</button>':'')+
      '<button class="btn" data-topic="final-finish" data-run="'+esc(r.id)+'">Finish and review</button></div></article>'+
      '<nav class="qnav" aria-label="Test questions">'+nav+'</nav></section>';
  }
  function resultScores(r) {
    const tile = (value,label) => '<div><strong>'+value+'</strong><span>'+label+'</span></div>';
    let html = '';
    for (const group of sections(r.items)) {
      const items = r.items.filter(o => part(o.snapshot) === group);
      if (group === 'mc' || group === 'tf') {
        const score = E.score({...r,items});
        html += tile(score.points+' / '+score.max, partLabels[group]);
      } else if (group === 'listing') {
        const written = E.score({...r,items}).written;
        html += tile(written.answered+' / '+written.total,'Written responses submitted')+
          tile(written.reviewed+' / '+written.total,'Written responses self-reviewed');
      } else {
        const written = E.score({...r,items}).written;
        html += tile(written.answered+' / '+written.total,'Case submitted')+
          tile(written.reviewed ? written.components+' / '+written.componentTotal : '—', written.reviewed?'Case components self-reviewed':'Case self-review pending');
      }
    }
    return '<div class="run-scores">'+html+'</div>';
  }
  function results(r, answerHTML, feedback, opened) {
    const reviews = r.items.map((o,i) => {
      const v = r.responses[o.key], q = o.snapshot, group = part(q);
      const name = group==='clinical' ? 'Independent case' : (group==='listing' ? 'Written response ' : 'Question ')+(i+1);
      const status = !v ? 'Unanswered' : q.type==='list' ? 'Review your writing' : v.correct ? 'Correct' : 'Needs review';
      const draftText = answerText(q,r.drafts[o.key]?.answer);
      const body = v ? answerHTML(q,o,v.answer,true,o.key)+feedback(q,o,r,v) :
        '<p>No submitted answer.</p>'+(draftText?'<p class="focus-saved-draft">Saved draft · '+esc(draftText)+'</p>':'');
      return '<details class="source-box" '+(opened(o)||(group==='clinical'&&v)?'open':'')+'><summary>'+name+' · '+status+'</summary>'+
        (group==='clinical'?profile(q):'')+'<h3>'+esc(q.stem)+'</h3>'+body+'</details>';
    });
    return '<h2>'+esc(r.label)+'</h2>'+resultScores(r)+'<section class="card"><h2>Review your responses</h2><p>Use the writing checklists to review your first responses. Any later reflection is saved separately.</p>'+
      reviews.join('')+'</section><div class="row">'+menuLink+studyLink+'</div>';
  }
  const priorGuide=C.afterGuide;
  C.afterGuide=ch=>(ch.id==='e2-clinical-reasoning'?'<section class="card"><h2>Practice writing a clinical impression</h2>'+studyLink+'</section>':'')+priorGuide(ch);
  C.finalExam={mode,noteKey,formatSummary,menu,makeRun,study,paper,session,results,studyLink,menuLink};
})();
