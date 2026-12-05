/* Original Focus practice for the December final review. All concepts belong to existing Study chapters. */
(function () {
  'use strict';
  const revision = 'final-review-20261204';
  const topics = {
    case: ['Clinical reasoning and coding', 'e2-clinical-reasoning', 'Week 12 activities A and B, parts 1–8. December 4 review, 4:06–5:53 and 25:11–28:35.',
      'Compare test results with observations and reports. Identify the finding that supports or weakens an explanation. ICD-10-CM names the documented condition. CPT identifies the service performed.'],
    adults: ['Adult assessments', 'e2-neuro', 'Week 9, Chapter 14 slides 12, 15, 20 and 24. December 4 review, 12:52–13:31 and about 24:15.',
      'The slides list several resources for each population. Examples include WAB-R for aphasia, MIRBI-2 for right hemisphere damage, SCATBI for traumatic brain injury and ABCD-2 for dementia. Some tools appear in several lists. A screening result can support a referral for further assessment.'],
    article: ['Supraglottoplasty article', 'e2-dysphagia', 'Assigned Kanotra et al. article, abstract and introduction. October 30 and November 2 lectures. December 4 review, 16:21–18:34.',
      'In the class discussion, the team evaluated breathing and oxygenation, feeding safety including aspiration, and weight gain. The article compared caregiver ratings of swallowing before and after surgery. Caregivers reported improvements including less choking and less difficulty breathing during feeds.'],
    pfd: ['Pediatric feeding disorder', 'e2-pfd', 'Week 10 PFD slides 9–15. October 26 and 30 lectures. December 4 review, about 7:28.',
      'PFD involves impaired oral intake that is inappropriate for age and associated with medical, nutritional, feeding-skill or psychosocial dysfunction. One or more of the four domains may be involved.'],
    fluency: ['Fluency differential and models', 'e2-fluency', 'Week 10 Fluency slides 3–4, 9–10 and 12–13. November 2 lecture on the iceberg and demands–capacities models. December 4 review, 8:28–10:57.',
      'Repetitions, prolongations and blocks can be overt features of stuttering. A rapid or irregular rate with reduced clarity can point toward cluttering. The two can coexist. The iceberg model includes the thoughts, feelings and avoidance a listener may miss. The demands–capacities model asks how the demands of a particular situation relate to the speaker’s available capacities.'],
    specialties: ['Speaking valves and resonance', 'e2-speaking-valves', 'Week 11 Speaking Valves slides 2–7 and Resonance slides 4–10. December 4 review, 2:16–3:50.',
      'The SLP assesses whether a person with a tracheostomy can tolerate redirected airflow during a speaking-valve evaluation. In a team evaluation of velopharyngeal function, perceptual speech findings, structural examination and visualization answer complementary questions.'],
    swallow: ['Swallow phases and rooting', 'e2-dysphagia', 'Week 10 Dysphagia slides 3 and 16. October 28 lecture. December 4 review, about 8:00 and 22:00.',
      'Oral preparation forms the bolus, oral transit moves it back, the pharyngeal phase includes airway protection, and the esophageal phase transports the bolus toward the stomach. Rooting helps an infant orient toward the nipple when the area around the mouth is stimulated.']
  };
  const items = [];
  const evidence = [];
  for (const [key, [title, , source, text]] of Object.entries(topics)) {
    evidence.push({id: 'e2-review-source-' + key, title, text: text + '\n\n' + source, summary: true});
  }
  function item(topic, key, concept, fields, chapter = topics[topic][1]) {
    const id = 'e2-review-' + key;
    items.push({id, rootId: id, version: revision, concept, chapter, module: chapter,
      focusOnly: true, reviewTopic: topic, src: [{s: 'COMD 4756', loc: topics[topic][2]}],
      evidence: ['e2-review-source-' + topic], ...fields});
  }
  function mc(topic, key, concept, stem, options, answer, why) {
    item(topic, key, concept, {type: 'mc', points: 1, stem, options, answer, why, explain: why[answer]});
  }
  function tf(topic, key, concept, stem, answer, explain, chapter) {
    item(topic, key, concept, {type: 'tf', points: 1, stem, answer, explain}, chapter);
  }
  function written(topic, key, concept, title, stem, preview, rubric, modelAnswer, responseKind) {
    item(topic, key, concept, {type: 'list', title, stem, preview, rubric, modelAnswer, responseKind,
      points: rubric.length, rubricScoring: 'weighted-v1', explain: 'Compare the evidence in your first response with each part of the checklist.'});
  }

  written('case', 'worksheet', 'e2-w12-integration', 'Work the other Moodle case',
    'Open the Week 12 Moodle worksheet you did not complete in class. Use its history, results, observations and reports to complete the eight parts in order. Identify strengths and difficulties, describe the pattern across sources, and weigh a competing explanation. Then write an impression, justify a working diagnosis, identify the diagnostic code you would check, and recommend a next step.',
    'Use the other Week 12 worksheet as your patient record. The separate guided case is available for a worked example.',
    ['Identifies a specific communication strength from the record.', 'Names a specific difficulty and cites a finding.',
     'Compares at least two sources and addresses any discrepancy that affects the interpretation.',
     'Weighs a plausible alternative and identifies evidence that helps distinguish it.',
     'Connects the clinical impression to communication or participation in this case.',
     'States a working diagnosis and explains why the evidence supports it.',
     'Identifies an ICD-10-CM entry appropriate to the supported diagnosis or explains what would be needed to select a more specific entry.',
     'Links a recommendation to a finding or an unresolved question.'],
    'Use your worksheet findings to complete this report frame. “The client showed [strength] during [task]. Across [two sources], [specific difficulty] affected [activity]. I considered [alternative] because [finding]. [Other evidence] supports [working diagnosis]. I would verify [ICD-10-CM entry] and recommend [next step] because [finding or remaining uncertainty].” Different wording can satisfy the same checklist.',
    'clinical');
  written('adults', 'adult-list', 'e2-resources', 'One assessment for each adult population',
    'Name one assessment from the Week 9 slides for each population: aphasia, right hemisphere damage, traumatic brain injury and dementia. Label each pairing. If you choose a screening tool, identify it as a screen.',
    'Recall four population–assessment pairings. Any appropriate example from the relevant course slide can earn its component.',
    ['Aphasia: one tool listed on slide 12, such as WAB-R, BDAE-3, QAB or CAT.',
     'Right hemisphere damage: one tool listed on slide 15, such as MIRBI-2, RICE-3, CADL-3 or CLQT+.',
     'Traumatic brain injury: one tool listed on slide 20, such as SCATBI, BTHI, RIPA-2 or the Cognitive Assessment of Minnesota.',
     'Dementia: one tool listed on slide 24, such as ABCD-2, DRS-2 or FLCI-2. Accept a correctly labeled screen from that slide, such as MoCA, MMSE or SLUMS.'],
    'One supported set is WAB-R for aphasia, MIRBI-2 for right hemisphere damage, SCATBI for traumatic brain injury and ABCD-2 for dementia. Other slide-supported answers are valid. Some instruments appear under several populations.',
    'listing');
  written('article', 'article-clinical', 'e2-w10-dysphagia-history', 'Explain surgical candidacy and the article finding',
    'A family asks whether noisy breathing means their infant with laryngomalacia will need surgery. What three concerns from class would you ask the team to evaluate? Explain what the caregivers in the assigned article reported and what those ratings can tell this family.',
    'Connect the team’s clinical questions with the kind of outcome the article measured.',
    ['Considers breathing difficulty or the ability to maintain oxygenation.',
     'Considers feeding and swallowing safety, including possible aspiration.',
     'Considers growth or difficulty gaining weight when feeding takes considerable effort.',
     'Describes caregiver ratings before and after supraglottoplasty and gives a reported improvement.',
     'Interprets the ratings as perceived change and explains why the individual child needs team evaluation.'],
    'I would ask about breathing and oxygenation, swallowing safety during feeds, and weight gain. The ENT and SLP findings help the team judge how the airway and feeding difficulties affect this infant. Caregivers in the article reported fewer swallowing concerns after surgery, including less choking. Those ratings describe the participating families’ experiences. Determining this infant’s swallowing safety requires individual assessment.',
    'clinical');

  mc('case','code-choice','e2-w12-coding',
    'Today’s evaluation supports a language disorder. The referral also raised a hearing concern that has yet to be evaluated. Which entry belongs in the diagnosis field?',
    ['The CPT entry for today’s language evaluation','The ICD-10-CM entry for the confirmed language disorder','The ICD-10-CM entry for the suspected hearing disorder','The CPT entry for a planned hearing assessment'],1,
    ['This identifies an assessment service.','ICD-10-CM identifies the condition supported by the assessment.','The hearing concern is still being investigated.','This names a proposed service.']);
  mc('case','conflicting-sources','e2-w12-differential',
    'A student misses spoken directions during one timed task. Staff describe accurate responses to the same directions during classroom routines. What would help explain the discrepancy?',
    ['Average the two accounts into one estimate','Base the impression on the timed score','Compare performance with and without the time demand','Use the classroom report to assign severity'],2,
    ['Averaging unlike sources hides the conditions under which performance differed.','One timed result leaves the classroom evidence unexplained.','Comparing conditions helps test whether the time demand contributed to the observed pattern.','The report supplies context but does not independently establish severity.']);
  tf('case','medical-referral','e2-w12-differential',
    'A documented stroke can guide which communication abilities the clinician examines during the evaluation.',true,
    'The history helps direct assessment. Findings from this individual establish which communication abilities are affected.');
  tf('case','impression-scores','e2-w12-integration',
    'Reporting a score and its percentile completes the clinical impression for the communication area tested.',false,
    'The report also needs an interpretation of the pattern across sources and its functional significance.');

  mc('adults','brain-injury-tool','e2-resources',
    'Which instrument on the Week 9 list was designed to assess cognitive abilities following traumatic brain injury?',
    ['BDAE-3','MIRBI-2','DRS-2','SCATBI'],3,
    ['BDAE-3 is an aphasia examination.','MIRBI-2 appears on the right hemisphere assessment list.','DRS-2 is listed for dementia.','SCATBI is the Scales of Cognitive Ability for Traumatic Brain Injury.']);
  mc('adults','hemisphere-resource','e2-resources',
    'A referral asks about cognitive-communication changes after right hemisphere damage. Which tool from the lecture is specific to this population?',
    ['MIRBI-2','BTHI','QAB','FLCI-2'],0,
    ['MIRBI-2 is a right hemisphere injury assessment on slide 15.','BTHI is listed for head injury.','QAB is an aphasia battery.','FLCI-2 appears on the dementia list.']);
  tf('adults','adult-overlap','e2-resources',
    'A cognitive-linguistic assessment may appear under more than one of the adult populations in the lecture.',true,
    'Several lists share instruments because different populations can have overlapping assessment needs.');
  tf('adults','screen-purpose','e2-resources',
    'A positive dementia screen provides sufficient evidence to specify the cause of a patient’s cognitive decline.',false,
    'A screen identifies a need for further evaluation. Determining the cause requires additional evidence.');

  mc('article','candidacy','e2-w10-dysphagia-history',
    'An infant with laryngomalacia has noisy breathing. Which additional observation most directly raises concern about the effort of feeding?',
    ['Stridor becomes louder during respiratory illness','Chest retractions are observed during sleep','Feeds take longer and weight gain has slowed','Oxygen saturation falls during quiet sleep'],2,
    ['This helps characterize the airway concern during illness.','Retractions during sleep concern breathing outside feeds.','Feeding endurance and growth directly address the effort of obtaining adequate intake.','This observation addresses oxygenation during sleep.']);
  tf('article','outcome-source','e2-w10-dysphagia-history',
    'The change measured by the article’s questionnaire was based on caregivers’ observations of their children.',true,
    'Caregivers rated concerns before and after surgery. The measure captures perceived swallowing and feeding outcomes.');
  tf('article','swallow-inference','e2-w10-dysphagia-history',
    'A lower caregiver concern rating after surgery is sufficient evidence that aspiration has resolved.',false,
    'Perceived improvement and directly established airway protection answer different assessment questions.');

  tf('pfd','one-domain','e2-pfd-definition',
    'Impaired oral intake that is inappropriate for age and associated with feeding-skill dysfunction can meet the PFD definition even when growth is adequate.',true,
    'The definition requires associated dysfunction in one or more domains. Poor growth is one possible presentation.');
  tf('pfd','mealtime-domain','e2-pfd-skillspsych',
    'Avoidance that disrupts the caregiver–child interaction during meals is classified as nutritional dysfunction on the basis of that interaction.',false,
    'The interaction points to psychosocial functioning. Evidence about nutrient intake or growth would address nutrition.');

  mc('fluency','rate-pattern','e2-w10-fluency-profile',
    'During storytelling, several syllables run together in rapid, irregular bursts. Speech becomes clearer when the speaker marks the word boundaries. Which working interpretation best fits this sample?',
    ['Stuttering with tense sound repetitions','Cluttering with compressed syllables','Stuttering with sound prolongations','Cluttering with co-occurring stuttering'],1,
    ['The sample describes compressed syllables. Tense repetitions would add a different observation.','Irregular rate and coalescing syllables with reduced intelligibility point toward cluttering.','A prolongation involves holding a sound.','The two disorders can coexist. This sample provides no separate evidence of stuttering.']);
  tf('fluency','stuttering-features','e2-w10-fluency-profile',
    'Sound prolongations and blocks provide evidence to investigate stuttering, even when the speaker’s overall rate is slow.',true,
    'Stuttering is assessed from the type and context of disfluencies. A rapid speaking rate is not required.');
  mc('fluency','hidden-impact','e2-w10-fluency-impact',
    'In a café, a student orders tea whenever she anticipates a block on the name of the drink she wants. Under the iceberg model, which detail is easiest for the listener to miss?',
    ['The length of an audible repetition','The speed of the spoken reply','The pitch of the first syllable','The reason she changed the word'],3,
    ['An audible repetition can be timed by a listener.','Speaking rate is observable in the reply.','Pitch can be heard in the sample.','Anticipation and deliberate avoidance can be hidden even when the resulting speech sounds fluent.']);
  mc('fluency','task-demand','e2-w10-fluency-impact',
    'A speaker is comfortable describing a diagram to a lab partner. He reports more difficulty explaining the same diagram while a class waits for his answer. Which comparison best applies the demands–capacities model?',
    ['How the time and audience demands differ','How long each audible block lasts','Which words have the most syllables on paper','Which listener noticed the first interruption'],0,
    ['Holding the material similar helps examine how situation demands relate to available capacities.','Timing blocks describes one aspect of severity. It does not identify the change in task demands.','Word length alone misses the change in situational demand.','Listener detection does not establish how the demands changed.']);
  tf('fluency','visible-iceberg','e2-w10-fluency-impact',
    'The number of audible blocks in a sample tells the examiner how much the speaker avoids talking outside the clinic.',false,
    'The iceberg model separates observable events from the speaker’s less visible experiences. Ask about avoidance directly.');
  tf('fluency','capacity-context','e2-w10-fluency-impact',
    'In the demands–capacities model, changing the demands of a speaking task can change how manageable it is for the speaker.',true,
    'The lecture contrasts familiar, low-pressure conversation with speaking before a group.');

  tf('specialties','valve-role','e2-w11-valve-evaluation',
    'Evaluating tolerance of redirected airflow can be part of the SLP’s speaking-valve assessment for a patient with a tracheostomy.',true,
    'The evaluation considers the upper airway, respiratory status, secretions, cuff-deflation tolerance and voicing.');
  tf('specialties','resonance-look','e2-w11-resonance-assessment',
    'An oral examination that shows palatal movement is sufficient to establish velopharyngeal closure during connected speech.',false,
    'An oral examination supplies structural information. Speech assessment and visualization when indicated address closure during speech.','e2-resonance');
  tf('specialties','valve-expiration','e2-w11-valve-airflow',
    'During speaking-valve use, the valve opens on exhalation to let air escape through the tracheostomy tube.',false,
    'The one-way valve opens for inhalation and closes on exhalation, redirecting air through the upper airway.');
  tf('specialties','resonance-team','e2-w11-resonance-assessment',
    'Perceptual findings from the SLP can be combined with structural findings in a team evaluation of velopharyngeal dysfunction.',true,
    'The speech assessment describes what is heard. Structural and instrumental information can help explain the mechanism.','e2-resonance');
  tf('specialties','cough-history','e2-w11-valve-evaluation',
    'A patient’s report of having little mucus gives the examiner the same information as observing whether the patient can clear secretions with a cough.',false,
    'The report describes the perceived secretion burden. Observing the cough addresses the person’s ability to clear secretions.');
  tf('specialties','resonance-evidence','e2-w11-resonance-profile',
    'The distribution of nasal emission across speech sounds can help the team distinguish a learned pattern from a structural contribution.',true,
    'The speech tasks help characterize where emission occurs. The pattern is interpreted alongside the rest of the evaluation.','e2-resonance');

  mc('swallow','rooting','e2-w10-dysphagia-pediatric',
    'An examiner lightly touches the skin beside an infant’s lips before offering the nipple. Which response would show rooting?',
    ['The jaw closes rhythmically on gum pressure','The head turns toward the touched side','The arms extend after a sudden change in position','The tongue moves the formed bolus posteriorly'],1,
    ['Rhythmic jaw closure with gum stimulation describes phasic bite.','Rooting orients the mouth toward the source of touch to help locate the nipple.','This describes a startle response.','Posterior bolus propulsion belongs to oral transit.']);
  tf('swallow','rooting-purpose','e2-w10-dysphagia-pediatric',
    'Turning toward cheek stimulation gives the examiner evidence about locating the nipple before feeding begins.',true,
    'Rooting helps the infant orient toward a food source. Swallow safety requires additional observations.');
  tf('swallow','phase-boundary','e2-w10-dysphagia-phases',
    'Once food has been gathered into a bolus, pushing it toward the pharynx is part of oral preparation.',false,
    'Formation belongs to oral preparation. Posterior transport of the formed bolus belongs to oral transit.');

  window.DXExam2Review = {revision, items, evidence};
})();
