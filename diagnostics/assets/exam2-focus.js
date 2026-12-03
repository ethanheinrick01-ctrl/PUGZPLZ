/* Final Focus selects Study roots for practice. The three fixed mock banks are private to their forms. */
(function () {
  'use strict';
  const T = window.DX_EXAM2, C = window.DXExamConfig, D = window.DXFocusDashboard;
  const edition = 'final-focus-20261203';
  const content = window.DXFinalFocusContent;
  const examOnePractice = 'Exam 1-style practice';
  const caseCue = 'Instructor flagged the case for final prep';
  const caseFramework = {
    id:'e2-focus-case-framework', title:'Week 12 case worksheet · 8 parts', cue:caseCue,
    note:'Nov. 20, 5:04–6:19. She recommended doing the other worksheet independently. Write an impression and justify the diagnosis before checking the eight parts.'
  };
  const impression = {
    id:'e2-w12-integration-written', title:'Write a clinical impression', cue:caseCue,
    note:'Nov. 20, 8:31–9:25. When lab time was short, she told the class to prioritize the diagnosis and clinical impression.'
  };
  const article = {
    id:'e2-focus-article', title:'Interpret the assigned article', cue:'Instructor-confirmed test topic',
    note:'Nov. 2. She said the article would be on the test and asked you to understand its premise. The written response is practice.'
  };
  const pfd = {
    id:'e2-w10-pfd-domains-list', title:'Pediatric feeding disorder · 4 domains', cue:'Strong listing clue',
    note:'The annotated Week 10 slide flags a listing. She repeated the definition on Oct. 26 around 24:49 and asked for a missing domain on Oct. 30.'
  };
  // Keep the original drill numbers used in saved activities. Study order spans both catalogs.
  const listings = [
    pfd,
    {id:'e2-focus-swallow-sequence', title:'Swallowing · 4 phases', cue:'Lecture emphasis · Exam 1-style practice',
      note:'Oct. 28. She asked students to distinguish oral preparation from oral transit. Listing all four in order rehearses that distinction.'},
    caseFramework,
    {id:'e2-20261023-056', title:'Language · 5 domains', cue:examOnePractice,
      note:'Oct. 14. She named the five domains and revisited how they work together. The list-and-explain format comes from Exam 1.'},
    {id:'e2-20261023-057', title:'Late talkers · 3 favorable signs', cue:examOnePractice,
      note:'Oct. 16. She taught the signs as evidence for prognosis. Naming and illustrating all three is the lab exercise.'},
    {id:'e2-20261023-061', title:'Glasgow Coma Scale · 3 responses', cue:examOnePractice,
      note:'Oct. 21. She named the response categories while comparing scales. Use this as a short recall check.'}
  ];
  const clinical = [
    impression,
    {id:'e2-w12-differential-written', title:'Weigh competing explanations', cue:'Week 12 case skill',
      note:'Nov. 18 and 20. She asked what else could explain the findings and which observations would help decide.'},
    {id:'e2-w12-recommendations-written', title:'Justify two recommendations', cue:'Week 12 case skill',
      note:'Nov. 16. She required a link between each recommendation and an assessment finding. Two is the lab’s practice count.'},
    {id:'e2-w12-coding-written', title:'Document a diagnosis and a service', cue:'In-class coding practice',
      note:'Nov. 18. She practiced diagnosis and service coding. Both worksheets ask for a diagnosis code. Final code-memorization requirements remain open.'},
    article
  ];
  const sectionNames = {areas:'Focus areas',listings:'Priority listings',clinical:'Clinical writing',objective:'Multiple choice',emphasis:'Repeated points',mocks:'Mocks',readings:'Focus readings'};
  const additions = [
    ['e2-focus-swallow-sequence','e2-w10-dysphagia-phases','e2-dysphagia','Week 10 Dysphagia, slide 3 and October 26 lecture'],
    ['e2-focus-case-framework','e2-w12-integration','e2-clinical-reasoning','Week 12 activities A and B, questions 1–8 and November 20 case discussion'],
    ['e2-focus-article','e2-w10-dysphagia-history','e2-dysphagia','Assigned supraglottoplasty article, questionnaire and results. November 2 and 9 discussions.']
  ];
  const items=additions.map(([id,concept,chapter,loc])=>({id,rootId:id,concept,chapter,module:chapter,type:'list',
    src:[{s:'COMD 4756',loc}],evidence:[id==='e2-focus-article'?'e2-focus-article-source':concept]}));
  const evidence=[{id:'e2-focus-article-source',title:'Caregiver-reported swallowing outcomes after supraglottoplasty',
    text:'The assigned paper compared caregiver ratings of feeding and swallowing before and after surgery in children with laryngomalacia. Caregivers reported improvements in symptoms including choking and difficulty breathing while feeding. The questionnaire describes caregiver perceptions.',summary:true}];
  const groupDefinitions = [
    ['feeding','Pediatric feeding disorder',['e2-pfd-definition','e2-pfd-skillspsych']],
    ['swallowing','Swallowing and assessment',['e2-w10-dysphagia-phases','e2-w10-dysphagia-history']],
    ['fluency','Fluency samples and their interpretation',['e2-w10-fluency-sampling','e2-w10-fluency-measures']],
    ['reasoning','Clinical impressions and differential diagnosis',['e2-w12-integration','e2-w12-differential']],
    ['planning','Recommendations and coding',['e2-w12-recommendations','e2-w12-coding']]
  ];
  const groups = groupDefinitions.map(([id,title,concepts])=>({id,title,ids:concepts.flatMap(concept=>
    T.items.filter(q=>q.type==='mc' && !q.focusOnly && q.concept===concept).map(q=>q.id))}));
  const objectiveIds=groups.flatMap(g=>g.ids);
  const listingIds=listings.map(drill=>drill.id), caseIds=clinical.map(drill=>drill.id);
  const allowed=new Set([...objectiveIds,...listingIds,...caseIds]);
  const writingFeedback={
    'e2-w10-pfd-domains-list':'Check the link between intake for age and associated dysfunction. Each domain needs its own example.',
    'e2-focus-swallow-sequence':'Locate the point at which forming the bolus ends and transporting it begins.',
    'e2-focus-case-framework':'The impression explains the communication pattern. The next entry names and justifies the diagnosis.',
    'e2-20261023-056':'For each domain, check that your example measures the construct you named.',
    'e2-20261023-057':'Separate the number of spoken words from how accurately the child produces those words.',
    'e2-20261023-061':'Score what the person does with their eyes, verbal responses and movement. Each channel supplies different information.',
    'e2-w12-integration-written':'The picture sequence shows a strength. Her difficulty putting the event into words appears in two settings.',
    'e2-w12-differential-written':'A useful probe can change the relative support for two explanations. Name the observation you would compare.',
    'e2-w12-recommendations-written':'The directions and the reach point to different needs. Each recommendation should address its own observation.',
    'e2-w12-coding-written':'Check the diagnosis entry against the documented condition and the service entry against what happened today.',
    'e2-focus-article':'The data come from paired caregiver ratings. Missing questionnaires limit what can be concluded about the other families.'
  };
  const bank=T.items.concat(items).filter(q=>allowed.has(q.id)).map(q=>{
    const written=content.writing[q.id], objective=content.objective[q.id];
    if(written)return {...q,...written,explain:writingFeedback[q.id],version:edition,points:written.rubric.length,
      rubricScoring:'weighted-v1',responseKind:listingIds.includes(q.id)?'listing':'clinical'};
    return objective?{...q,...objective,version:edition}:q;
  });
  const byId=new Map(bank.map(q=>[q.id,q]));
  const F={revision:edition,format:{revision:edition},items:items.map(q=>byId.get(q.id)),evidence,bank,groups,listingIds,caseIds,objectiveIds,objectivePoolIds:objectiveIds,sectionNames};
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const action=(mode,label,id='',primary=true)=>`<button class="btn${primary?' primary':''}" data-topic="focus-start" data-focus-mode="${mode}" data-focus-id="${id}">${esc(label)}</button>`;
  const link=(key,title)=>`<a class="btn" href="#/topic/${key}">${esc(title)}</a>`;
  const number=i=>String(i+1).padStart(2,'0');
  const source=q=>q.src.map(entry=>esc(entry.loc)).join(' · ');
  const anchor={areas:'priorities',listings:'listings',clinical:'clinical',objective:'objective',mocks:'mocks',emphasis:'emphasis'};
  const nav='<nav class="focus-jumps" aria-label="Exam focus sections">'+Object.entries(anchor).map(([key,target])=>
    `<a class="btn" href="#/topic/focus/${key}" data-topic="focus-jump" data-focus-target="focus-${target}">${sectionNames[key]}</a>`).join('')+link('focus/readings','Focus readings')+'</nav>';
  const back='<p class="focus-back">'+link('focus','← Exam focus')+'</p>';
  const section=(key,kicker,title,body)=>`<section id="focus-${anchor[key]}" class="focus-section" tabindex="-1"><p class="eyebrow">${kicker}</p><h2>${title}</h2>${body}</section>`;

  function drillCue(drill,note=drill.note) {
    return `<p class="small focus-drill-cue"><strong>${esc(drill.cue)}</strong> <span>${esc(note)}</span></p>`;
  }
  function studyOrder() {
    const steps = [
      {title:'Week 12 case', drill:caseFramework, note:'Nov. 20. Write the impression and defend your diagnosis.',
        launch:'<a class="btn primary" href="#/topic/case-study/1">Open the guided case</a>',
        parts:`<details class="focus-study focus-case-parts"><summary>Practice the case in parts</summary>
          <div class="row">${action('listings','Recall the eight parts',caseFramework.id,false)}
          ${action('clinical','Write an impression',impression.id,false)}</div></details>`},
      {title:'Supraglottoplasty article', drill:article, note:'Nov. 2. Explain the premise in your own words.',
        launch:action('clinical','Start article drill',article.id)},
      {title:'Pediatric feeding disorder (PFD) listing', drill:pfd, note:'Marked Week 10 slide and in-class recall on Oct. 26 and 30.',
        launch:action('listings','Write the PFD listing',pfd.id)}
    ];
    return `<section class="card focus-study-order" aria-labelledby="focus-order-title">
      <h2 id="focus-order-title">What to study first</h2>
      <ol>${steps.map(({title,drill,note,launch,parts})=>`<li>
        <div class="focus-order-row"><div><h3>${esc(title)}</h3>${drillCue(drill,note)}</div>${launch}</div>
        ${parts||''}
      </li>`).join('')}</ol>
    </section>`;
  }

  const notes={
    feeding:['e2-pfd','Ask what the child can take by mouth for their age, then identify the domain that explains the concern.',
      [['Nutritional','What is the child actually consuming?','Intake and growth history.'],['Feeding skill','What can the child manage at the table?','Posture, utensil use and texture management.'],['Psychosocial','What happens between the child and caregiver?','Observe a meal and ask how each person responds.'],['Medical','What health factors affect feeding?','History and clinical findings that warrant medical input.']],
      'One mealtime can supply evidence about several domains. Which observation supports each one?','Week 10 PFD, slides 9–15.'],
    swallowing:['e2-dysphagia','Locate the difficulty within the swallow before selecting the information needed to investigate it.',
      [['Oral preparation','Was a cohesive bolus formed?','Observe manipulation and chewing.'],['Oral transit','Did the formed bolus move posteriorly?','Examine propulsion after preparation.'],['Pharyngeal','How were transport and airway protection coordinated?','Use appropriate swallowing evidence.'],['Esophageal','Did the bolus travel toward the stomach?','Consider need for medical investigation.']],
      'What did the caregiver observe, and what would require direct assessment?','Week 10 Dysphagia, slide 3. Assigned Chapter 16.'],
    fluency:['e2-fluency','Choose a speech sample that represents the concern. Match the measurement to the question you want to answer.',
      [['Frequency','How often did events occur?','Use the course denominator for the requested index.'],['Duration','How long did the events last?','Measure time and identify the events being averaged.'],['Variability','Does the clinic sample reflect daily speech?','Compare tasks, settings and the speaker’s account.']],
      'Could two samples have the same event count but different indexes? Check the size of each sample.','Week 10 Fluency and assigned fluency chapter.'],
    reasoning:['e2-clinical-reasoning','Work from an observed performance to the pattern it supports. Explain a discrepancy before assigning it diagnostic weight.',
      [['Result','What happened?','Report an observed behavior or score.'],['Interpretation','What does that finding mean?','Explain what it suggests about a particular skill.'],['Clinical impression','How do the findings fit together?','Connect sources, strengths, needs and functional impact.'],['Differential','Which explanations still fit?','Choose evidence that would distinguish them.']],
      'Can a reader trace your impression back to something the client did or someone observed?','Week 12, slides 7–17 and case activities A and B.'],
    planning:['e2-clinical-reasoning','Use a documented need to justify a next step. Keep the diagnosed condition and the service performed in separate entries.',
      [['Recommendation','What should happen next?','Name the finding and explain how the step addresses it.'],['Diagnosis code','Which condition is supported?','Match the documented diagnosis to ICD-10-CM.'],['Service code','What was done at this visit?','Match the performed service to CPT.']],
      'If you removed the finding, could you still justify exactly the same recommendation?','Week 12, slides 18–21 and 29–35.']
  };
  function areas(s){
    return section('areas','Course concepts','Five areas to work through',groups.map((g,i)=>{
      const [chapter,takeaway,rows,checkpoint,loc]=notes[g.id];
      return `<article class="card focus-priority"><p class="focus-number">${number(i)}</p><h3>${g.title}</h3>${D.group(s.byGroup[g.id])}<p>${takeaway}</p><details class="focus-study"><summary>Study the distinctions</summary><div class="tablewrap" tabindex="0" role="region" aria-label="${g.title} comparison"><table class="topic-table"><thead><tr><th>Distinction</th><th>Question to ask</th><th>Evidence to use</th></tr></thead><tbody>${rows.map(row=>'<tr>'+row.map((cell,n)=>n===0?'<td><mark class="study-term">'+esc(cell)+'</mark></td>':n===1?'<td><mark class="study-definition">'+esc(cell)+'</mark></td>':'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')}</tbody></table></div><aside class="focus-rule"><strong class="checkpoint-key">Understanding checkpoint</strong><p>${checkpoint}</p></aside><p class="small">${loc}</p></details><div class="row">${action('priority','Drill '+g.ids.length+' questions',g.id)}${link('learn/'+chapter,'Full chapter')}</div></article>`;
    }).join(''));
  }
  function lists(s){
    const cards=listings.map((drill,i)=>{
      const {id,title}=drill;
      const q=byId.get(id);
      return `<article class="card"><p class="focus-number">${number(i)}</p><h3>${title}</h3>
        ${drillCue(drill)}${D.writing(s.writing.listings[i])}<p>${esc(q.preview)}</p>
        <details class="focus-study"><summary>Study the list</summary><ol>${q.rubric.map(v=>'<li>'+esc(v)+'</li>').join('')}</ol><p class="small">${source(q)}</p></details>
        <div class="row">${action('listings','Write this list',id)}${link('learn/'+q.chapter,'Study chapter')}</div></article>`;
    }).join('');
    return section('listings','Recall it without choices','Priority listings',D.writingSummary(s.writing.listings,'listings')+
      '<p>Write each set from memory or open its study card first.</p><div class="row">'+action('listings','Practice all six listings')+link('focus-paper/listings','Printable listing practice')+'</div><div class="focus-grid">'+cards+'</div>');
  }
  function cases(s){
    const steps=[['Finding','What did the client do, or what did the source report?'],['Interpretation','What does that evidence suggest?'],['Alternative','What else could account for the finding?'],['Decision','What can you justify, and what still needs checking?']];
    const cards=clinical.map((drill,i)=>`<article class="card"><span class="focus-number">${number(i)}</span>
      <div><h3>${esc(drill.title)}</h3>${drillCue(drill)}${D.writing(s.writing.clinical[i])}<p>${esc(byId.get(drill.id).preview)}</p></div>
      ${action('clinical','Write your response',drill.id)}</article>`).join('');
    return section('clinical','Explain the assessment decision','Clinical writing',D.writingSummary(s.writing.clinical,'written prompts')+
      '<div class="card focus-method"><h3>A useful way to organize your answer</h3><ol class="focus-method-steps">'+steps.map(([h,t])=>`<li><strong>${h}</strong><span>${t}</span></li>`).join('')+'</ol><p class="small">Answer the parts the prompt asks for. After submitting, compare your first response with the checklist and a worked answer.</p><div class="row">'+action('clinical','Practice all five prompts')+link('case-study/1','Guided eight-part case')+link('focus-paper/clinical','Printable clinical practice')+'</div></div><div class="focus-case-list">'+cards+'</div>');
  }
  function objective(s){
    return section('objective','Recognize the precise distinction','Multiple choice',D.objective(s)+'<article class="card"><p><strong>10 questions per set.</strong> Practice two from each focus area. New sets favor the questions you have seen least across the 80-question pool.</p><div class="row">'+action('objective','Start 10-question set')+link('focus-paper/objective','Printable questions')+'</div></article>');
  }
  function repeated(){
    return section('emphasis','From lectures and class activities','Repeated points','<div class="focus-grid"><article class="card"><h3>Pediatric feeding disorder</h3><p>The October 26 lecture revisits <mark class="study-emphasis">the four dysfunction domains</mark>. On October 30 she asked the class to supply a missing domain. Practice stating the definition and giving a distinct example for each domain.</p>'+action('listings','Practice the PFD listing',listingIds[0])+'</article><article class="card"><h3>Assigned article</h3><p>On November 2 the instructor flagged <mark class="study-emphasis">the supraglottoplasty article</mark>. Identify who described the outcomes and what those observations can support.</p>'+action('clinical','Practice the article','e2-focus-article')+'</article><article class="card"><h3>Independent case reasoning</h3><p>On November 20 the instructor pointed to the second worksheet as preparation for doing similar work with less guidance. Practice tracing each conclusion to a finding.</p>'+link('case-study/1','Work through the eight parts')+'</article><article class="card"><h3>Fluency outside the clinic</h3><p>The Week 10 lecture asks what you would do if a client speaks fluently during the visit. Practice choosing a sample that addresses the reported setting and explaining the limits of a single observation.</p>'+action('priority','Practice fluency','fluency')+'</article><article class="card"><h3>Result, interpretation, impression and diagnosis</h3><p>Week 12 slide 9 flags this distinction for exams. Start with what you observed and explain what extra evidence each level of conclusion requires.</p>'+action('clinical','Practice the report distinction','e2-w12-integration-written')+'</article></div>');
  }
  const format='<details class="focus-format"><summary>Final format and course evidence</summary><section class="focus-blueprint card"><h2>What to rehearse</h2><div class="focus-split"><div><strong>Multiple choice</strong><span>15 items on each practice form</span></div><div><strong>Independent case</strong><span>One eight-part response on each form</span></div><div><strong>Written recall</strong><span>Separate listing and clinical drills</span></div></div><p>The Week 12 case activities and November 20 discussion support independent case practice. The official item counts, weights and time limit remain unconfirmed.</p></section></details>';
  F.page=function(key,runs,values){
    const s=window.DXFocusProgress.summarize(runs,values,bank,F);
    const sections={areas:()=>areas(s),listings:()=>lists(s),clinical:()=>cases(s),objective:()=>objective(s),
      emphasis:repeated,mocks:()=>section('mocks','Independent practice','Full-format rehearsals',C.finalExam.menu(runs))};
    if(Object.hasOwn(sections,key))return back+sections[key]();
    return studyOrder()+window.DXGuideDesign.legend(T.guide)+D.dashboard(s,bank,'Next multiple-choice focus area')+D.active(s.activeRuns)+format+nav+
      Object.values(sections).map(render=>render()).join('')+D.history(s.history);
  };
  F.paper=function(mode){
    const written=mode==='listings'?listings:mode==='clinical'?clinical:null;
    const ids=written?written.map(drill=>drill.id):mode==='objective'?groups.flatMap(g=>[g.ids[2],g.ids[12]]):null;
    if(!ids)return back+'<p>Choose a printable set in Exam focus.</p>';
    const title={listings:'Priority listing practice',clinical:'Clinical written-response practice',objective:'Multiple-choice practice'}[mode];
    return `<section class="card">${link('focus/'+mode,'Back to '+sectionNames[mode])}<h2>${title}</h2><p>${ids.length} questions · Name __________________ Date __________</p><button class="btn" data-topic="print">Print / Save PDF</button></section>`+ids.map((id,i)=>{
      const q=byId.get(id);
      const space=q.type==='mc'?'<ol type="A">'+q.options.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>':
        Array(mode==='clinical'?8:q.rubric.length).fill('<p class="focus-write-line">__________________________________________________</p>').join('');
      const cue=written?`<p class="small focus-drill-cue"><strong>${esc(written[i].cue)}</strong></p>`:'';
      return `<article class="card paper-question"><h3>${i+1}. ${esc(q.stem)}</h3>${cue}${space}</article>`;
    }).join('');
  };

  F.select=function(runs) {
    const exposure=new Map();
    for(const r of Object.values(runs))for(const o of r.items)if(!o.rep && allowed.has(o.id))
      exposure.set(o.id,(exposure.get(o.id)||0)+1);
    const shuffle=window.DXTopicEngine.shuffle;
    return shuffle(groups.flatMap(g=>shuffle(g.ids).sort((a,b)=>(exposure.get(a)||0)-(exposure.get(b)||0)).slice(0,2)));
  };
  C.focusPractice=F;
})();
