/* Final Focus selects Study roots for practice. The three fixed mock banks are private to their forms. */
(function () {
  'use strict';
  const T = window.DX_EXAM2, C = window.DXExamConfig, D = window.DXFocusDashboard;
  const listings = [
    ['e2-w10-pfd-domains-list','Pediatric feeding disorder','Instructor repeated the four domains. Your annotated slide flags a listing question.'],
    ['e2-focus-swallow-sequence','Phases of swallowing','Retrieve each phase in order and describe its job.'],
    ['e2-focus-case-framework','Week 12 case framework','Recall the eight decisions from the two class activities.'],
    ['e2-20261023-056','Language domains','Name each domain and explain what it captures.'],
    ['e2-20261023-057','Late-talker prognosis','Retrieve the favorable signs from the child language lecture.'],
    ['e2-20261023-061','Glasgow Coma Scale','Name the response categories used in the scale.']
  ];
  const clinical = [
    ['e2-w12-integration-written','Integrate results','Connect a direct finding, an interpretation and an everyday observation.'],
    ['e2-w12-differential-written','Weigh competing explanations','Identify competing hypotheses and evidence that would distinguish them.'],
    ['e2-w12-recommendations-written','Choose next steps','Connect a recommendation to the evidence in a short record.'],
    ['e2-w12-coding-written','Document a diagnosis and service','Distinguish the two coding decisions using the course examples.'],
    ['e2-focus-article','Interpret the assigned article','Explain how the authors collected the evidence and what changed.']
  ];
  const sectionNames = {areas:'Focus areas',listings:'Priority listings',clinical:'Clinical writing',objective:'Multiple choice',emphasis:'Instructor emphasis',readings:'Focus readings'};
  function writingItem(id, concept, chapter, kind, stem, rubric, explain, loc) {
    return {id,rootId:id,version:'final-focus-v1',concept,chapter,module:chapter,type:'list',responseKind:kind,
      stem,rubric,explain,points:rubric.length,rubricScoring:'weighted-v1',src:[{s:'COMD 4756',loc}],evidence:[concept]};
  }
  const items = [
    writingItem('e2-focus-swallow-sequence','e2-w10-dysphagia-phases','e2-dysphagia','listing',
      'Trace one bite from the mouth to the stomach. Name the four phases in order and give the main event in each.',
      ['Oral preparatory: food is manipulated and formed into a bolus.','Oral transit: the tongue moves the bolus posteriorly.',
       'Pharyngeal: the bolus passes through the pharynx as the airway is protected.','Esophageal: the bolus travels through the esophagus toward the stomach.'],
      'Follow the bolus. Preparing it and propelling it out of the mouth are separate phases.','Week 10 Dysphagia, slide 3 and October 26 lecture'),
    writingItem('e2-focus-case-framework','e2-w12-integration','e2-clinical-reasoning','listing',
      'Reconstruct the eight tasks on the Week 12 case worksheets from memory, starting with the patient’s profile and ending with the plan.',
      ['Identify communication strengths.','Identify areas of difficulty.','Trace patterns across independent sources.',
       'Consider differential diagnoses.','Write a clinical impression.','State and justify the working diagnosis.',
       'Identify the supported ICD-10-CM code.','Give recommendations tied to findings.'],
      'The worksheets build toward a concise clinical impression, a defensible diagnosis and next steps.','Week 12 activities A and B, prompts 1–8; November 20 case debrief'),
    writingItem('e2-focus-article','e2-w10-dysphagia-history','e2-dysphagia','clinical',
      'A classmate wants to summarize the supraglottoplasty paper for journal club. In three sentences, identify the source of the swallowing observations, give one reported change and name a question that evidence alone leaves open.',
      ['Identifies the caregivers as the people reporting swallowing or feeding concerns before and after surgery.',
       'Describes a supported reported improvement, such as less choking or less difficulty breathing during feeds.',
       'Gives a limit of the evidence, such as whether aspiration changed on an instrumental assessment.'],
      'Parents described changes during everyday feeding. Their reports support a perceived improvement. Demonstrating a change in airway invasion would require separate evidence.',
      'Assigned supraglottoplasty article, caregiver questionnaire and abstract; November 2 and 9 discussions')
  ];
  const article=items.find(q=>q.id==='e2-focus-article');
  const evidence=[{id:'e2-focus-article-source',title:'Caregiver-reported swallowing outcomes after supraglottoplasty',
    text:'The assigned paper compared caregiver ratings of feeding and swallowing before and after surgery in children with laryngomalacia. Caregivers reported improvements in symptoms including choking and difficulty breathing while feeding. The questionnaire describes caregiver perceptions.',summary:true}];
  article.evidence=evidence.map(source=>source.id);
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
  const listingIds=listings.map(r=>r[0]), caseIds=clinical.map(r=>r[0]);
  const allowed=new Set([...objectiveIds,...listingIds,...caseIds]);
  const bank=T.items.concat(items).filter(q=>allowed.has(q.id));
  const F={revision:'final-focus-v1',format:{revision:'final-focus-v1'},items,evidence,bank,groups,listingIds,caseIds,objectiveIds,objectivePoolIds:objectiveIds,sectionNames};
  const action=(mode,label,id='')=>'<button class="btn primary" data-topic="focus-start" data-focus-mode="'+mode+'" data-focus-id="'+id+'">'+label+'</button>';
  const link=(key,title)=>'<a class="btn" href="#/topic/'+key+'">'+title+'</a>';
  const nav='<nav class="focus-jumps" aria-label="Exam focus sections">'+Object.entries(sectionNames).map(([k,v])=>link('focus/'+k,v)).join('')+link('test','Mocks')+'</nav>';
  const back='<p class="focus-back">'+link('focus','← Exam focus')+'</p>';
  function writingPage(mode, rows, summary) {
    const listing=mode==='listings', records=listing?summary.writing.listings:summary.writing.clinical;
    return D.writingSummary(records,listing?'listings':'written prompts')+
      '<p>Choose a prompt and write from memory. After you submit, compare your response with the checklist and mark the parts you included.</p>'+
      '<div class="row">'+action(mode,listing?'Practice all listings':'Practice all writing')+(listing?'':link('case-study/1','Guided eight-part case'))+'</div>'+
      '<div class="focus-grid">'+rows.map(([id,title,desc],i)=>'<article class="card"><h3>'+title+'</h3><p>'+desc+'</p>'+
      D.writing(records[i])+action(mode,listing?'Practice this listing':'Practice this prompt',id)+'</article>').join('')+'</div>';
  }
  F.page=function(key,runs,values) {
    const s=window.DXFocusProgress.summarize(runs,values,bank,F);
    if(key==='listings')return back+writingPage(key,listings,s);
    if(key==='clinical')return back+writingPage(key,clinical,s);
    if(key==='areas')return back+'<div class="focus-grid">'+groups.map(g=>'<article class="card"><h2>'+g.title+'</h2>'+D.group(s.byGroup[g.id])+action('priority','Practice this area',g.id)+'</article>').join('')+'</div>';
    if(key==='objective')return back+D.objective(s)+'<article class="card"><h2>Mixed MC practice</h2><p>Work through ten questions drawn from the five focus areas. New sets favor questions you have seen less often. Each checked answer includes an explanation.</p>'+action('objective','Start 10-question set')+'</article>';
    if(key==='emphasis')return back+'<div class="focus-grid"><article class="card"><h2>Pediatric feeding disorder</h2><p>On October 26 the instructor repeated the four dysfunction domains. Your annotated Week 10 slide identifies a listing question. Practice the definition and domains together.</p>'+action('listings','Practice the PFD listing',listingIds[0])+'</article>'+
      '<article class="card"><h2>Assigned article</h2><p>On November 2 the instructor explicitly flagged the supraglottoplasty article for the exam. Be ready to explain who reported the swallowing outcomes and what the study can establish.</p>'+action('clinical','Practice the article','e2-focus-article')+'</article>'+
      '<article class="card"><h2>Week 12 case work</h2><p>On November 20 the instructor recommended completing the other worksheet independently and described a similar task with less guidance. Practice moving from evidence to an impression, diagnosis and recommendations.</p>'+link('case-study/1','Work through the eight parts')+'</article></div>';
    return window.DXGuideDesign.legend(T.guide)+D.dashboard(s,bank)+D.active(s.activeRuns)+
      '<details class="focus-format"><summary>Final format and course evidence</summary><p>The instructor pointed to the Week 12 case activity as final preparation. The three practice forms each contain 15 MC questions and one independent case. The official item counts and point values are unconfirmed.</p></details>'+
      nav+'<section class="focus-section"><h2>Priority listings</h2><p>Start with pediatric feeding disorder, the listing flagged on your slide, or choose another topic for written recall.</p><div class="row">'+action('listings','Practice the PFD listing',listingIds[0])+link('focus/listings','Browse all six listings')+'</div></section>'+D.history(s.history);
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
