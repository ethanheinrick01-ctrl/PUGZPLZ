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
  const review = window.DXExam2Review;
  const reviewListings = [
    {id:'e2-review-adult-list', title:'One assessment for each adult population', cue:'Repeated request', note:'Dec. 4, 12:52 and again around 24 minutes. Give one appropriate test for each of four populations.'},
    {...pfd, cue:'Explicit review target', note:'Dec. 4, about 7:28. Define PFD, recall all four domains and recognize how each can present.'},
    {...listings[1], cue:'Explicit review target', note:'Dec. 4, about 8 minutes. She asked for the general phases. The written sequence is a practice format.'}
  ];
  const reviewClinical = [
    {id:'e2-review-worksheet', title:'Work the other Week 12 case', cue:'Confirmed final activity', note:'Dec. 4, 4:06–5:53 and again around 25 minutes. Use the other worksheet in Moodle.'},
    {...impression, cue:'Confirmed case skill', note:'Dec. 4, around 4 and 26 minutes. Interpret converging and conflicting findings before justifying a diagnosis.'},
    {...clinical[1], title:'Work through a speech-sound differential', cue:'Explicit review example', note:'Dec. 4, around 27 minutes. Consider articulation, a phonological pattern, childhood apraxia of speech and hearing. Choose evidence to distinguish them.'},
    {id:'e2-review-article-clinical', title:'Explain surgical candidacy and the article finding', cue:'Explicit review target', note:'Dec. 4, 16:21–18:34. Explain which concerns prompted team assessment and what the study measured.'},
    {...clinical[2], cue:'Week 12 worksheet practice', note:'Both class activities ask you to connect recommendations to findings. Two recommendations is the lab’s practice count.'}
  ];
  const sectionNames = {areas:'Additional topic practice',listings:'Priority listings',clinical:'Clinical writing',objective:'Mixed MC + T/F',emphasis:'Review priorities',mocks:'Mock exams',extra:'Extra practice',readings:'Focus readings',notes:'Exam Focus notes'};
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
  const earlierGroups = groupDefinitions.map(([id,title,concepts])=>({id,title,ids:concepts.flatMap(concept=>
    T.items.filter(q=>q.type==='mc' && !q.focusOnly && q.concept===concept).map(q=>q.id))}));
  const topicTitles = {
    case:'Week 12 case and speech-sound differential', adults:'Adult assessment recall',
    article:'Supraglottoplasty article', pfd:'Pediatric feeding disorder (PFD)', fluency:'Fluency differential and models',
    specialties:'Speaking valves and resonance', swallow:'Swallow phases and infant rooting'
  };
  const reviewGroups = Object.entries(topicTitles).map(([key,title])=>{
    const ids=review.items.filter(q=>q.reviewTopic===key && q.type!=='list').map(q=>q.id);
    if(key==='pfd')ids.unshift('e2-w10-pfd-definition-01','e2-w10-pfd-definition-03');
    return {id:'review-'+key,title,ids,ordered:key==='fluency'};
  });
  const groups=[...earlierGroups,...reviewGroups];
  const objectiveIds=[...new Set(groups.flatMap(g=>g.ids))];
  const currentObjectiveIds=reviewGroups.flatMap(g=>g.ids);
  const listingIds=[...listings.map(d=>d.id),'e2-review-adult-list'];
  const caseIds=[...clinical.map(d=>d.id),'e2-review-worksheet','e2-review-article-clinical'];
  const catalogIds={listings:reviewListings.map(d=>d.id),clinical:reviewClinical.map(d=>d.id)};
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
  const bank=T.items.concat(items,review.items).filter(q=>allowed.has(q.id)).map(q=>{
    const written=content.writing[q.id], objective=content.objective[q.id];
    if(written)return {...q,...written,explain:writingFeedback[q.id],version:edition,points:written.rubric.length,
      rubricScoring:'weighted-v1',responseKind:listingIds.includes(q.id)?'listing':'clinical'};
    return objective?{...q,...objective,version:edition}:q;
  });
  const byId=new Map(bank.map(q=>[q.id,q]));
  const F={revision:review.revision,format:{revision:review.revision},items:items.map(q=>byId.get(q.id)).concat(review.items),
    evidence:evidence.concat(review.evidence),bank,groups,listingIds,caseIds,objectiveIds,objectivePoolIds:objectiveIds,
    reviewGroups,currentObjectiveIds,catalogIds,sectionNames};
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function action(mode,label,id='',primary=true){
    return '<button class="btn'+(primary?' primary':'')+'" data-topic="focus-start" data-focus-mode="'+mode+'" data-focus-id="'+esc(id)+'">'+esc(label)+'</button>';
  }
  const link=(key,label)=>'<a class="btn" href="#/topic/'+esc(key)+'">'+esc(label)+'</a>';
  const back='<p class="focus-back">'+link('focus','← Exam focus')+'</p>';
  const source=q=>q.src.map(entry=>esc(entry.loc)).join(' · ');
  const modeFor=id=>listingIds.includes(id)?'listings':caseIds.includes(id)?'clinical':'objective';
  const writtenDrills=[...reviewListings,...reviewClinical];
  const writtenIds=writtenDrills.map(d=>d.id);
  const writtenState=(s,id)=>s.writing.items.find(w=>w.id===id);
  function savedWriting(w,label){
    return '<button class="btn primary" data-topic="focus-writing-open" data-run="'+esc(w.runId)+'" data-key="'+esc(w.key)+'">'+esc(label)+'</button>';
  }
  function meter(covered,total,label){
    return '<div class="focus-meter"><div><span>'+esc(label)+'</span><strong>'+covered+'/'+total+'</strong></div><progress value="'+covered+'" max="'+(total||1)+'" aria-label="'+esc(label)+'"></progress></div>';
  }
  function cue(drill){
    const label=drill.key==='case'||drill.key==='specialties'?'<mark class="study-emphasis">'+esc(drill.cue)+'</mark>':esc(drill.cue);
    return '<p class="small focus-drill-cue"><strong>'+label+'</strong> <span>'+esc(drill.note)+'</span></p>';
  }
  function section(title,body){
    return '<section class="focus-section"><h2>'+esc(title)+'</h2>'+body+'</section>';
  }
  function studyCodes(){
    const lesson = T.guide.find(chapter => chapter.id === 'e2-clinical-reasoning');
    const tables = lesson.sections.filter(section => section.concepts.includes('e2-w12-coding') && section.table).map(section => section.table);
    // The two Week 12 tables put the code in opposite columns.
    const diagnosisRows = tables.find(table => table.head[0] === 'Code').rows;
    const serviceRows = tables.find(table => table.head[1] === 'Code').rows.map(([service, code]) => [code, service]);
    const diagnoses = [...diagnosisRows, ['R48.2', 'Apraxia'], ['R63.31', 'Acute pediatric feeding disorder']]
      .sort(([left], [right]) => left.localeCompare(right, 'en'));
    const group = (title, rows, note = '') => '<section class="dx-code-group"><h3>'+esc(title)+'</h3><dl>'+
      rows.map(([code, meaning]) => '<div><dt>'+esc(code)+'</dt><dd>'+esc(meaning)+'</dd></div>').join('')+
      '</dl>'+(note ? '<p class="dx-code-tip">'+esc(note)+'</p>' : '')+'</section>';
    return '<article class="card dx-study-codes"><h2>Diagnosis and procedure codes</h2>'+
      '<p class="dx-code-cue">In the Dec. 4 review, Dr. Gonsoulin said she may give you both types and ask which one identifies the diagnosis.</p><div class="dx-code-groups">'+
      group('ICD-10-CM · What is the diagnosis?', diagnoses)+
      group('CPT · What did the SLP do?', serviceRows, '92522 covers speech sounds. 92523 adds language comprehension and expression.')+
      '</div><p class="small muted dx-note-source">Week 12, slides 31–33 and class activity notes. Week 10 feeding, slides 9–10. '+
      '<a href="https://www.asha.org/siteassets/uploadedfiles/icd-10-codes-slp.pdf#page=57">ASHA feeding code label</a>.</p></article>';
  }
  function studySheet(){
    const pages = [
      [
        ['Pediatric feeding disorder (PFD)', 'Week 10 · PFD slides 9–15. Dec. 4 review, about 7:28.', [
          ['Definition', 'Oral intake is impaired for the child’s age and is associated with dysfunction in one or more of four domains.'],
          ['Medical', 'A health condition interferes with eating or drinking, such as breathing difficulty during feeds.'],
          ['Nutritional', 'Intake falls short of nutrient or energy needs. A restricted diet can leave nutrient gaps even with adequate weight gain.'],
          ['Feeding skill', 'Difficulty managing an age-appropriate texture, chewing or using a utensil. A modified texture may help.'],
          ['Psychosocial', 'Distress, avoidance or strained caregiver–child interaction disrupts meals.']
        ]],
        ['Swallowing and infant feeding', 'Week 10 · Dysphagia slides 3 and 14–21. Dec. 4 review, about 8 and 22 min.', [
          ['Four phases in order', 'Oral preparatory → oral transit → pharyngeal → esophageal.', 'Chew and form the bolus, move it backward, move it through the pharynx while protecting the airway, then transport it toward the stomach.'],
          ['Rooting', 'Touch beside the mouth → the infant turns toward that side to find the nipple. Pressure on the gums elicits phasic biting.'],
          ['Sucking', 'Nonnutritive sucking involves no liquid. Nutritive sucking requires coordination of sucking, swallowing and breathing.'],
          ['Airway protection', 'Penetration enters the airway but stays above the vocal folds. Aspiration passes below them. Residue is material left after the swallow. Silent aspiration can occur without a cough.'],
          ['Swallow studies', 'VFSS (modified barium swallow) uses moving X-rays. FEES uses a flexible endoscope to view the pharynx and larynx.']
        ]],
        ['The supraglottoplasty article', 'Kanotra et al. (2018), pp. 122–126. Dec. 4 review, 16:21–18:34.', [
          ['Laryngomalacia', 'Tissue above the vocal folds collapses inward during inhalation. It can cause noisy breathing called stridor.'],
          ['Surgical candidacy', 'Breathing and oxygenation, feeding safety including aspiration, and weight gain.', 'The ENT assesses the airway. The SLP assesses feeding and swallowing.'],
          ['What the study measured', 'Caregivers completed a 10-question survey before surgery and three months later. It covered swallowing symptoms, social burden and caregiver concerns. Families reported less choking and easier breathing during feeds.'],
          ['What the result supports', 'Families perceived improvement. Establishing whether aspiration has resolved requires a swallowing assessment.']
        ]]
      ],
      [
        ['One adult assessment per population', 'Week 9 · Chapter 14, slides 12, 15, 20 and 24. Dec. 4 review, 12:52 and 24 min.', [
          ['Aphasia', 'WAB-R.', 'Assess language across speaking, comprehension, reading and writing.'],
          ['Right hemisphere damage', 'MIRBI-2.', 'Look for changes in inference, emotional tone of voice and attention to one side.'],
          ['Traumatic brain injury', 'SCATBI.', 'Assess cognitive abilities such as attention, memory and organization.'],
          ['Dementia', 'DRS-2.', 'ABCD-2 is another assessment on the slide.'],
          ['Screening', 'MoCA, MMSE and SLUMS help decide who needs further evaluation. A diagnostic evaluation investigates the cause. Some assessment tools appear on more than one population’s list.']
        ]],
        ['Fluency', 'Week 10 · Fluency slides 3–13 and Nov. 2 lecture. Dec. 4 review, 8:28–10:57.', [
          ['Stuttering and cluttering', 'Stuttering can include sound or syllable repetitions, prolongations and blocks. Cluttering often has a rapid or irregular rate, collapsed syllables and reduced clarity. The two can coexist.'],
          ['Iceberg model', 'Above the surface are observable events such as repetitions or tension. Below are anticipation, fear and avoidance. Ask the speaker about participation and words they avoid.'],
          ['Demands–capacities model', 'Time pressure, language complexity or an audience can increase demands. Compare these with the speaker’s available skills and resources across situations.'],
          ['Measuring a sample', 'Course disfluency index = events ÷ total words × 100. For a type-specific index, count just that type. Mean duration = total seconds of timed events ÷ number timed. Speech rate = words ÷ minutes. State whether disfluent time was included.'],
          ['Course guideposts', 'The course flags a total index ≥10%, a part-word repetition, prolongation or broken-word index ≥3%, or a mean duration ≥1 second. Also consider secondary behaviors such as facial tension and the speaker’s own concerns.']
        ]],
        ['Speaking valves and resonance', 'Week 11 · Speaking Valves slides 2–7 and Resonance slides 4–10. Dr. Gonsoulin flagged both for T/F on Dec. 4, 2:16–3:50.', [
          ['One-way speaking valve', 'Opens on inhalation through the tracheostomy tube. Closes on exhalation so air travels up past the vocal folds and out the mouth or nose.'],
          ['SLP and team roles', 'Assess upper-airway patency, breathing, oxygenation, secretion clearance, cough and voicing. A conventional valve requires a clear path for exhalation and a fully deflated cuff if the tube has one.'],
          ['Resonance and airflow', 'Hypernasality is excess nasal resonance, especially on vowels. Hyponasality is reduced nasal resonance. Nasal emission is air escaping through the nose on pressure consonants such as /p/ or /s/.'],
          ['Velopharyngeal function', 'Incomplete closure during oral speech can allow air to escape through the nose. The oral exam shows structure. The SLP listens to speech. The team can use nasopharyngoscopy to see closure during speech.']
        ]],
        ['Assessment terms', 'Weeks 9 and 12 · Medical conditions and clinical reasoning. Dec. 4 review, about 1–6 and 25–28 min.', [
          ['Medical history', 'A medical diagnosis guides what to assess. The person’s own performance establishes which communication or swallowing abilities are affected.'],
          ['Results and interpretation', 'A score or observation is a result. Interpretation explains what it means for communication. When reports disagree, compare the tasks, settings and skills each source sampled.'],
          ['Speech-sound clues', 'Articulation involves individual sounds. Phonological errors follow patterns across words. Inconsistent errors across repetitions, disrupted transitions and unusual stress suggest childhood apraxia of speech. Weakness or poor movement coordination points toward motor execution. Check hearing for auditory access.']
        ]],
        ['Other short lists from lecture', 'Weeks 8–9 · Child language and adult assessment. Oct. 14, 16 and 21 lectures. Project reflection mentioned Dec. 4, about 14–15 min.', [
          ['Five language domains', 'Phonology = sound system. Morphology = word structure. Syntax = sentence structure. Semantics = meaning. Pragmatics = social use.'],
          ['Language and speech samples', 'A language sample shows vocabulary, syntax, initiation and turn-taking. A speech-sound sample shows production errors and intelligibility.'],
          ['Favorable signs in late talkers', 'Effective gestures or other nonverbal communication, strong understanding, and age-appropriate speech sounds in the words the child uses.'],
          ['Glasgow Coma Scale', 'Eye opening, verbal response and motor response.'],
          ['Possible project takeaway', 'Be ready to name one thing you learned about finding or judging an assessment resource.']
        ]]
      ]
    ];
    const card = ([title, source, rows]) =>
      '<article class="card"><h2>'+esc(title)+'</h2><dl>'+rows.map(([term, meaning, detail]) =>
        '<div><dt>'+esc(term)+'</dt><dd>'+(detail?'<strong>'+esc(meaning)+'</strong> '+esc(detail):esc(meaning))+'</dd></div>').join('')+
      '</dl><p class="small muted dx-note-source">'+esc(source)+'</p></article>';
    return '<div class="row focus-back">'+link('focus','← Exam focus')+
      '<button type="button" class="btn" data-topic="print">Print / Save PDF</button></div>'+
      '<div class="dx-focus-notes">'+pages.map((cards, index) =>
        '<div class="focus-grid dx-notes-page">'+(index === 0 ? studyCodes() : '')+cards.map(card).join('')+'</div>').join('')+'</div>';
  }
  const steps=[
    {key:'case',w:['e2-review-worksheet','e2-w12-integration-written','e2-w12-differential-written'],primary:'Work the other worksheet',
      cue:'Confirmed final activity',note:'Dec. 4, 4:06–5:53 and 25–28 min. She twice pointed back to the Moodle cases and asked how you would reason through conflicting findings and poor intelligibility.',
      term:'Clinical impression',meaning:'Use medical history to guide the evaluation. Connect the pattern across tests, observations and reports to the client’s communication.',
      checkpoint:'Which finding helps you distinguish an articulation error, a phonological pattern, motor planning difficulty or limited auditory access?',
      more:[['case-study/1','Guided eight-part case'],['e2-w12-integration-written','Write an impression'],['e2-w12-differential-written','Practice the speech differential'],['e2-review-code-choice','Distinguish diagnosis and service']]},
    {key:'adults',w:['e2-review-adult-list'],primary:'Recall one test per population',
      cue:'Repeated request',note:'Dec. 4, 12:52–13:31 and again around 24 min. She asked for one assessment for each of the four adult populations.',
      term:'Population-specific recall',meaning:'Match an assessment from the Week 9 slides to aphasia, right hemisphere damage, traumatic brain injury and dementia.',
      checkpoint:'Can you give one defensible pairing for each and recognize when a tool is a screen?',more:[['learn/e2-neuro','Adult assessment chapter']]},
    {key:'article',w:['e2-review-article-clinical'],primary:'Practice the article',
      cue:'Explicit review target',note:'Dec. 4, 16:21–18:34. She asked which children might need surgery and what the supraglottoplasty study showed.',
      term:'Surgical candidacy',meaning:'The team considers breathing and oxygenation, feeding safety and growth together.',
      checkpoint:'What could an ENT and SLP investigate? What did the caregivers actually report before and after surgery?',more:[['learn/e2-dysphagia','Swallowing chapter']]},
    {key:'pfd',w:['e2-w10-pfd-domains-list'],primary:'Write the PFD listing',
      cue:'Explicit review target',note:'Dec. 4, about 7:28. Define the disorder, recall the four domains and recognize what dysfunction can look like. The Week 10 annotation also flags listing practice.',
      term:'Pediatric feeding disorder',meaning:'Impaired oral intake that is inappropriate for age and associated with dysfunction in one or more of four domains.',
      checkpoint:'Can you give a different mealtime or history example for each domain?',more:[['learn/e2-pfd','PFD chapter']]},
    {key:'fluency',w:[],primary:'Practice fluency',
      cue:'Explicit review target',note:'Dec. 4, 8:28–10:57. She asked how you would distinguish stuttering from cluttering and revisited the iceberg and demands–capacities models.',
      term:'Fluency differential',meaning:'Listen to the type of disruption, rate and clarity, then ask what the speaker experiences across situations.',
      checkpoint:'What could the listener miss under the iceberg model? Which demand changed between two speaking situations?',more:[['learn/e2-fluency','Fluency chapter']]},
    {key:'specialties',w:[],primary:'Practice specialty T/F',
      cue:'Confirmed T/F topics',note:'Dec. 4, 2:16–3:50. She identified speaking valves and resonance as true/false material and described the SLP’s role and the team evaluation.',
      term:'Velopharyngeal assessment',meaning:'The team connects perceptual speech findings with structural and instrumental findings.',
      checkpoint:'What can the SLP contribute to a speaking-valve evaluation or a resonance evaluation?',more:[['learn/e2-speaking-valves','Speaking valves chapter'],['learn/e2-resonance','Resonance chapter']]},
    {key:'swallow',w:['e2-focus-swallow-sequence'],primary:'Recall the four phases',
      cue:'Review targets',note:'Dec. 4, about 8 and 22 min. She asked for the general swallowing phases and used infant rooting as an example. The exact question format was open.',
      term:'Oral preparation and oral transit',meaning:'First form the bolus, then move it back. The pharyngeal and esophageal phases follow.',
      checkpoint:'What stimulus brings out rooting, and what feeding function does that response support?',more:[['e2-review-rooting','Check infant rooting'],['learn/e2-dysphagia','Swallowing chapter']]}
  ];
  const groupFor=step=>reviewGroups.find(g=>g.id==='review-'+step.key);
  function studyOrder(){
    const rows=steps.map(step=>{
      const g=groupFor(step), first=step.w[0];
      const primary=first?action(modeFor(first),step.primary,first):action('priority',step.primary,g.id);
      const more=step.more.map(([id,label])=>byId.has(id)?action(modeFor(id),label,id,false):link(id,label));
      if(first)more.push(action('priority','Practice the objective questions',g.id,false));
      return '<li><div class="focus-order-row"><div><h3>'+esc(g.title)+'</h3>'+cue(step)+'</div>'+primary+'</div>'+
        '<details class="focus-study focus-case-parts"><summary>Study notes and related practice</summary><p><mark class="study-term">'+esc(step.term)+'</mark> · <mark class="study-definition">'+esc(step.meaning)+'</mark></p>'+
        '<aside class="focus-rule"><strong class="checkpoint-key">Understanding checkpoint</strong><p>'+esc(step.checkpoint)+'</p></aside><div class="row">'+more.join('')+'</div></details></li>';
    }).join('');
    return '<section class="card focus-study-order" aria-labelledby="focus-order-title"><h2 id="focus-order-title">What to study first</h2><ol>'+rows+'</ol></section>';
  }
  const format='<section class="card focus-review-format" aria-labelledby="final-format"><h2 id="final-format">Final exam format</h2><p><strong>Two-hour window</strong> · Multiple choice and true/false · Independent Week 12-style case · A few listing or short-answer questions</p><p class="small muted">December 4 review. Exact question counts, MC/T/F split and scoring are open.</p></section>';
  const nav='<nav class="focus-jumps" aria-label="Exam Focus">'+link('focus/notes',sectionNames.notes)+link('focus/listings','Priority listings')+link('focus/clinical','Clinical writing')+
    link('focus/objective','Mixed MC + T/F')+link('test','Mock exams')+link('focus/extra','Extra practice')+'</nav>';
  function nextActivity(s){
    const active=s.activeRuns[0];
    if(active)return {description:active.label,button:link('run/'+active.id,'Resume saved activity')};
    for(const step of steps){
      for(const id of step.w){
        const w=writtenState(s,id);
        if(w.status==='pending')return {description:byId.get(id).title||topicTitles[step.key],button:savedWriting(w,'Review your saved answer')};
        if(w.status!=='reviewed')return {description:topicTitles[step.key],button:action(modeFor(id),id===step.w[0]?step.primary:'Practice '+reviewClinical.find(d=>d.id===id).title.toLowerCase(),id)};
      }
      // Finish the named recall tasks before using objective sets as reinforcement.
      if(!step.w.length && groupFor(step).ids.some(id=>!s.roots[id]?.answered))
        return {description:topicTitles[step.key],button:action('priority',step.primary,groupFor(step).id)};
      if(step.key==='swallow' && !s.roots['e2-review-rooting']?.answered)
        return {description:topicTitles.swallow,button:action('objective','Check infant rooting','e2-review-rooting')};
    }
    if(currentObjectiveIds.some(id=>s.roots[id]?.reviewDue))return {description:'Revisit questions flagged by your checked answers.',button:'<button class="btn primary" data-topic="focus-review" data-review-kind="smart">Start smart review</button>'};
    const remaining=writtenDrills.find(d=>writtenState(s,d.id).status!=='reviewed');
    if(remaining){
      const w=writtenState(s,remaining.id);
      return {description:remaining.title,button:w.status==='pending'?savedWriting(w,'Review your saved answer'):action(modeFor(remaining.id),'Practice this response',remaining.id)};
    }
    const uncovered=reviewGroups.find(g=>g.ids.some(id=>!s.roots[id]?.answered));
    if(uncovered)return {description:uncovered.title,button:action('priority','Practice this topic',uncovered.id)};
    return {description:'Rehearse across the seven review topics.',button:action('objective','Start mixed practice')};
  }
  function overview(s){
    const next=nextActivity(s);
    const objectiveCovered=currentObjectiveIds.filter(id=>s.roots[id]?.answered).length;
    const concepts=[...new Set(currentObjectiveIds.map(id=>byId.get(id).concept))];
    const writing=s.writing.items.filter(w=>writtenIds.includes(w.id));
    return '<section class="focus-dashboard" aria-labelledby="focus-next-title"><div class="focus-next"><div><h2 id="focus-next-title">Continue where I left off</h2><p>'+esc(next.description)+'</p></div><div class="focus-next-actions">'+next.button+'</div></div><div class="focus-overview">'+
      meter(objectiveCovered,currentObjectiveIds.length,'Focus questions covered')+meter(concepts.filter(id=>s.concepts[id]?.mastered).length,concepts.length,'Linked concepts mastered')+meter(writing.filter(w=>w.selfReviewed).length,writing.length,'Written responses reviewed')+
      '</div><p class="small muted focus-overview-note">Coverage counts checked answers. Linked skills use your course mastery. Written responses count after self-review.</p>'+
      '<details class="focus-how"><summary>Progress and saved activities</summary>'+D.active(s.activeRuns)+D.history(s.history)+'<div class="row">'+link('review','Review due skills')+link('backup','Back up progress')+'</div></details></section>';
  }
  function writtenCards(s,drills){
    return '<div class="focus-grid">'+drills.map(drill=>{
      const q=byId.get(drill.id), mode=modeFor(q.id);
      const teaching=mode==='listings'?'<details class="focus-study"><summary>Study the list</summary><ol>'+q.rubric.map(line=>'<li>'+esc(line)+'</li>').join('')+'</ol><p class="small">'+source(q)+'</p></details>':'';
      return '<article class="card"><h3>'+esc(drill.title)+'</h3>'+cue(drill)+D.writing(writtenState(s,q.id))+'<p>'+esc(q.preview)+'</p>'+teaching+'<div class="row">'+action(mode,mode==='listings'?'Write this list':'Write your response',q.id)+link('learn/'+q.chapter,'Study chapter')+'</div></article>';
    }).join('')+'</div>';
  }
  function writtenPage(mode,s){
    const isList=mode==='listings',drills=isList?reviewListings:reviewClinical;
    const method=isList?'':'<details class="focus-study"><summary>How to structure a clinical response</summary><ol class="focus-method-steps"><li><strong>Finding</strong><span>What happened?</span></li><li><strong>Interpretation</strong><span>What does it suggest?</span></li><li><strong>Alternative</strong><span>What else fits?</span></li><li><strong>Decision</strong><span>What can you justify?</span></li></ol></details>';
    return section(sectionNames[mode],D.writingSummary(drills.map(d=>writtenState(s,d.id)),isList?'listings':'written prompts')+method+
      '<div class="row">'+action(mode,isList?'Practice all three listings':'Practice all five prompts')+link('focus-paper/'+mode,'Printable practice')+(isList?'':link('case-study/1','Guided eight-part case'))+'</div>'+writtenCards(s,drills)+link('focus/extra','More Exam 1-style practice'));
  }
  function objectivePage(s){
    const covered=currentObjectiveIds.filter(id=>s.roots[id]?.answered).length;
    return section('Mixed MC + T/F','<article class="card"><p><strong>10 questions per practice set.</strong> Each set includes five multiple-choice and five true/false items across the seven topics. The selection favors questions you have seen least.</p>'+
      meter(covered,currentObjectiveIds.length,'Review questions covered')+'<div class="row">'+action('objective','Start mixed practice')+link('focus-paper/objective','Printable mixed practice')+
      (currentObjectiveIds.some(id=>s.roots[id]?.reviewDue)?'<button class="btn" data-topic="focus-review" data-review-kind="smart">Review misses and uncertain answers</button>':'')+'</div></article>');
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
  function earlierTopic(s,g){
    const [chapter,takeaway,rows,checkpoint,loc]=notes[g.id];
    const table=rows.map(([term,question,evidence])=>'<tr><td><mark class="study-term">'+esc(term)+'</mark></td><td><mark class="study-definition">'+esc(question)+'</mark></td><td>'+esc(evidence)+'</td></tr>').join('');
    return '<article class="card"><h3>'+esc(g.title)+'</h3>'+D.group(s.byGroup[g.id])+'<details class="focus-study"><summary>Study the distinctions</summary><p>'+esc(takeaway)+'</p><div class="tablewrap" tabindex="0" role="region" aria-label="'+esc(g.title)+'"><table class="topic-table"><thead><tr><th>Distinction</th><th>Question to ask</th><th>Evidence to use</th></tr></thead><tbody>'+table+'</tbody></table></div><aside class="focus-rule"><strong class="checkpoint-key">Understanding checkpoint</strong><p>'+esc(checkpoint)+'</p></aside><p class="small">'+esc(loc)+'</p></details><div class="row">'+action('priority','Practice '+g.ids.length+' questions',g.id,false)+link('learn/'+chapter,'Full chapter')+'</div></article>';
  }
  function extras(s){
    const optional=[listings[3],listings[4],listings[5],caseFramework,
      {...clinical[3],cue:'Additional coding depth',note:'Dec. 4 emphasized recognizing diagnosis versus procedure. This older drill asks for the exact entries used in class.'},
      {...article,cue:'Additional article practice',note:'The December review focused on the surgical decision and reported changes. This drill goes further into the questionnaire sample.'}];
    return section('Extra practice','<p>Use these after the December review priorities.</p>'+writtenCards(s,optional)+
      '<h3>Broader chapter practice</h3>'+earlierGroups.map(g=>earlierTopic(s,g)).join('')+
      '<details class="focus-study"><summary>Class project reflection</summary><p>Dec. 4, around 14–15 minutes. She described a possible takeaway question. Recall one thing you learned by locating and evaluating a resource in your own project.</p></details>'+
      '<div class="row">'+link('focus/readings','Browse all Focus readings')+'</div>');
  }
  F.page=function(key,runs,values){
    if(key==='notes')return studySheet();
    const s=window.DXFocusProgress.summarize(runs,values,bank,F);
    if(key==='listings'||key==='clinical')return back+writtenPage(key,s);
    if(key==='objective')return back+objectivePage(s);
    if(key==='extra'||key==='areas')return back+extras(s);
    if(key==='emphasis')return back+studyOrder();
    if(key==='mocks')return back+section('Mock exams',link('test','Open mock exams'));
    return format+overview(s)+nav+studyOrder();
  };
  // Reserve a place for every reviewed topic, then fill the remaining slots of each
  // type. Exposure is shared across sessions, including an unfinished earlier set.
  function mixedSet(runs,randomize){
    const seen=new Map();
    for(const r of Object.values(runs||{}))for(const o of r.items||[])if(!o.rep)seen.set(o.id,(seen.get(o.id)||0)+1);
    const order=ids=>randomize?window.DXTopicEngine.shuffle(ids):ids.slice();
    const chosen=[], counts={mc:0,tf:0};
    function pick(ids){
      const candidates=order(ids).filter(id=>!chosen.includes(id)&&counts[byId.get(id).type]<5);
      candidates.sort((a,b)=>(seen.get(a)||0)-(seen.get(b)||0));
      if(!candidates.length)return false;
      const id=candidates[0];chosen.push(id);counts[byId.get(id).type]++;return true;
    }
    const singleType=reviewGroups.filter(g=>g.ids.every(id=>byId.get(id).type==='tf'));
    singleType.forEach(g=>pick(g.ids));
    order(reviewGroups.filter(g=>!singleType.includes(g))).forEach(g=>pick(g.ids));
    for(let slot=chosen.length;slot<10;slot++)pick(currentObjectiveIds);
    return order(chosen);
  }
  F.select=runs=>mixedSet(runs,true);
  F.paper=function(mode){
    const drills=mode==='listings'?reviewListings:mode==='clinical'?reviewClinical:null;
    const ids=drills?drills.map(d=>d.id):mode==='objective'?mixedSet({},false):null;
    if(!ids)return back+'<p>Choose a printable set in Exam focus.</p>';
    return '<section class="card">'+link('focus/'+mode,'Back to '+sectionNames[mode])+'<h2>'+esc(sectionNames[mode])+' practice</h2><p>'+ids.length+' questions · Name __________________ Date __________</p><button class="btn" data-topic="print">Print / Save PDF</button></section>'+
      ids.map((id,i)=>{
        const q=byId.get(id);
        const options=q.type==='mc'?q.options:q.type==='tf'?['True','False']:null;
        const space=options?'<ol type="A">'+options.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>':Array(mode==='clinical'?8:q.rubric.length).fill('<p class="focus-write-line">__________________________________________________</p>').join('');
        return '<article class="card paper-question"><h3>'+(i+1)+'. '+esc(q.stem)+'</h3>'+(drills?cue(drills[i]):'')+space+'</article>';
      }).join('');
  };
  C.focusPractice=F;
})();
