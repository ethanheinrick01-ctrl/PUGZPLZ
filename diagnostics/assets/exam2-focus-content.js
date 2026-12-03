/* Focus-specific versions. Shared roots keep their practice history; saved runs keep their snapshots. */
(function () {
  'use strict';
  const writing = {};
  function written(id, stem, rubric, modelAnswer, preview) {
    writing[id] = {stem, rubric, modelAnswer, preview};
  }

  written('e2-w10-pfd-domains-list',
    'Define pediatric feeding disorder in one sentence. Then list the four associated dysfunction domains and give one example of what you would look for in each. How many domains must be involved?',
    ['Identifies impaired oral intake that is inappropriate for the child’s age.',
     'Medical dysfunction: gives a health-related example, such as painful reflux interfering with meals.',
     'Nutritional dysfunction: gives an intake or growth example, such as a diet that provides too little protein.',
     'Feeding-skill dysfunction: gives a skill example, such as difficulty chewing an age-appropriate texture.',
     'Psychosocial dysfunction: gives a mealtime behavior or interaction example, such as escalating distress around food.',
     'Links the intake impairment to dysfunction in at least one domain.'],
    'PFD involves oral intake that is inappropriate for age and is associated with dysfunction in one or more domains. Painful reflux that interferes with eating is a medical concern. A limited diet can leave nutritional needs unmet. Difficulty chewing a texture can indicate a feeding-skill problem. Distress that disrupts meals with a caregiver can indicate psychosocial dysfunction.',
    'Give the defining relationship, then one illustration for each domain.');
  written('e2-focus-swallow-sequence',
    'A student has combined chewing and moving the bolus backward into a single phase. Write the four phases of swallowing in order. Give the main event in each so the student can see where to divide those two actions.',
    ['Oral preparatory: manipulate the food and form a cohesive bolus.',
     'Oral transit: the tongue propels the formed bolus toward the pharynx.',
     'Pharyngeal: the bolus moves through the pharynx with airway protection.',
     'Esophageal: the bolus travels through the esophagus toward the stomach.'],
    'Oral preparation forms the bolus. Oral transit propels it posteriorly. During the pharyngeal phase the bolus passes through the pharynx while the airway is protected. Esophageal transport carries it toward the stomach.',
    'Pair each phase with the event that distinguishes it from the next.');
  written('e2-focus-case-framework',
    'Reconstruct the eight numbered tasks on the Week 12 case worksheets in order. For each, state what you would put in that part of a report.',
    ['Strengths: identify a preserved communication ability from the record.',
     'Difficulties: identify a specific area of weakness.',
     'Patterns: show how findings agree or differ across sources.',
     'Differential diagnosis: compare plausible explanations against the findings.',
     'Clinical impression: synthesize the pattern and its functional significance.',
     'Diagnosis and rationale: name the working diagnosis and justify it.',
     'ICD-10-CM: match the supported diagnosis to its code.',
     'Recommendations: connect each next step to a documented need.'],
    'Begin with what the client does well and what is difficult. Compare findings across sources, then weigh competing explanations. Write an impression that explains the pattern in daily life. State and justify the diagnosis, give its ICD-10-CM code, and recommend next steps supported by the record.',
    'Recall what belongs in each part, including the separate impression and diagnosis entries.');
  written('e2-20261023-056',
    'List all five language domains. For each domain, state what you would analyze in a child’s communication sample.',
    ['Semantics: word and sentence meaning.', 'Syntax: how words combine into sentences.',
     'Morphology: meaningful word parts, including grammatical endings.', 'Pragmatics: language use in a social context.',
     'Phonology: how the language organizes and uses sounds.'],
    'Semantics covers meaning. Syntax covers sentence structure. Morphology covers meaningful units within words. Pragmatics covers how the speaker uses language with other people. Phonology covers the language’s sound system.',
    'Give the construct measured by each domain. The five may appear in any order.');
  written('e2-20261023-057',
    'Two toddlers have similarly small spoken vocabularies. List the three favorable signs from the late-talker lecture that you would ask about or observe. Give a brief example of each.',
    ['Frequent, effective nonverbal communication: for example, the toddler points or gestures to convey a message.',
     'Strong comprehension: for example, the toddler understands familiar requests.',
     'Good articulatory accuracy for age: for example, the words the toddler does produce have age-appropriate sound accuracy.'],
    'I would look for effective gestures used often, evidence that the child understands what others say, and age-appropriate accuracy in the words the child already says. These findings inform prognosis alongside the rest of the assessment.',
    'Retrieve the three favorable signs and describe how each might show up.');
  written('e2-20261023-061',
    'During a review of level of consciousness, someone lists alertness, speech intelligibility and walking. Replace that list with the three response categories actually rated on the Glasgow Coma Scale. Give one example of an observation in each.',
    ['Eye opening: for example, opens eyes spontaneously or to voice.', 'Verbal response: for example, gives an oriented or confused reply.',
     'Motor response: for example, follows a command to move.'],
    'Eye opening can be observed when the person opens their eyes to voice. Verbal response includes whether their answers are oriented. Motor response includes whether they follow a motor command.',
    'Name the response channels and give an example without assigning a total score.');

  written('e2-w12-integration-written',
    'A student accurately orders four photographs. During an individual retell she names the objects but leaves out who did what. Her teacher hears the same pattern when she explains a science activity to her group. Write three sentences for the report: one observed result, one interpretation and one clinical impression that connects the two settings and the effect on participation.',
    ['Describes an observed performance without adding a score or diagnosis.', 'Interprets the contrast between sequencing the pictures and expressing the relationships aloud.',
     'Links the repeated pattern to explaining events to classmates and preserves the demonstrated strength.'],
    'She ordered all four photographs and named objects in her retell, but left out the agents and actions. She showed the sequence more clearly in pictures than in speech. The same difficulty explaining events during group science work suggests an expressive need that can limit what peers learn from her account.',
    'A student can sequence a class activity in pictures. Her teacher and the examiner hear her describe it aloud.');
  written('e2-w12-differential-written',
    'A caregiver reports that listeners miss the ends of a child’s words. In a brief visit the clinician hears some omissions and an imprecise sound. The child has a history of ear infections, and the record contains no current hearing result. Give four plausible contributions discussed in class. For each, choose one probe and explain what finding it would help distinguish.',
    ['Individual sound production: examines that sound across positions or elicitation conditions for a consistent production difficulty.',
     'Phonological pattern: samples different words and sound classes to test whether omissions follow a rule.',
     'Motor planning: compares repeated productions, movement transitions or prosody for evidence beyond an isolated omission.',
     'Auditory access: obtains hearing screening or audiologic evidence to assess current access; ear history alone does not establish hearing loss.'],
    'I would elicit the imprecise sound in several word positions to check whether the same sound is consistently affected. A broader word sample would show whether omissions follow a pattern across sounds. Repeating the same words would let me compare consistency and transitions. I would obtain current hearing information before attributing errors to reduced auditory access.',
    'A brief speech sample contains omissions and one imprecise sound. Several explanations are still open.');
  written('e2-w12-recommendations-written',
    'At the art table a child takes turns readily and copies a peer’s design. She misses spoken instructions about which supplies to get and reaches across classmates when she needs an item. No recent hearing result is available. Write one strength, two recommendations tied to different observations, and one unresolved factor to follow up.',
    ['Identifies an observed strength such as turn-taking or learning from a peer model.',
     'Recommends a comprehension support or assessment and connects it to missed supply directions.',
     'Recommends a way to communicate a request and links it to reaching for materials.',
     'Identifies unknown hearing status and a reasonable way to obtain that information.'],
    'She takes turns and uses a peer model. I would pair spoken supply directions with a visual sequence and check which steps she follows. I would practice a request she can use with a partner when materials are out of reach. I would also check the hearing record and arrange screening or follow-up as indicated.',
    'An art activity shows a participation strength and two different communication needs.');
  written('e2-w12-coding-written',
    'A report documents a confirmed mixed receptive-expressive language disorder. Today the clinician evaluated speech sound production as well as language comprehension and expression. Individual treatment is planned for a later visit. Write separate diagnosis and service entries. For each entry, give the code system, the course code and the fact that supports it.',
    ['Identifies the confirmed condition as the basis for an ICD-10-CM diagnosis entry.',
     'Selects F80.2 for the documented mixed receptive-expressive language disorder.',
     'Identifies the evaluation actually performed today as the basis for the CPT service entry.',
     'Selects 92523 for the combined speech sound and language evaluation.'],
    'Diagnosis: ICD-10-CM F80.2, supported by the documented mixed receptive-expressive language disorder. Service: CPT 92523, supported by today’s evaluation of speech sound production and language comprehension and expression. The proposed treatment is a future service.',
    'One note documents a diagnosis, an evaluation completed today and a service planned for later.');
  written('e2-focus-article',
    'A journal-club presenter describes the assigned paper as a clinician’s swallowing rating taken at a single postoperative visit. Only a subset of families supplied questionnaires included in the analysis. Write a correction: identify whose observations were compared and when, give one change those families reported, and explain what the paper can say about families with no usable questionnaire.',
    ['Identifies repeated caregiver reports about feeding and swallowing before and after supraglottoplasty.',
     'Describes a supported change, such as caregivers reporting less choking or fewer breathing difficulties during feeds.',
     'Limits the finding to the families represented in the analysis; outcomes for families with missing reports are unknown.'],
    'Caregivers rated feeding and swallowing before and after surgery. Among the families included in the analysis, caregivers reported less choking during feeding afterward. The study provides no paired rating from the families whose questionnaires were missing, so their experience remains unknown.',
    'A presenter summarizes the assigned paper for journal club. Check the description against the study design and the families represented.');

  const objective = {};
  // The key travels with its rationale when the session engine shuffles choices.
  function mc(id, stem, options, answer, why) {
    objective[id] = {stem, options, answer, why, explain: why[answer]};
  }
  mc('e2-w10-dysphagia-phases-02','On video a patient gathers the food into a single bolus. It sits on the tongue despite repeated attempts to push it back. Which phase accounts for that delay?',
    ['Oral preparation','Oral transit','Pharyngeal transport','Esophageal transport'],1,
    ['Formation of a cohesive bolus has already occurred.','The delay occurs while the tongue is trying to propel the formed bolus posteriorly.','The bolus has yet to reach the pharynx.','The bolus has yet to reach the esophagus.']);
  mc('e2-w10-dysphagia-history-04','A caregiver says a baby finishes feeds at home but pauses often with the clinic bottle. Which observation would establish the most useful baseline for judging the effect of a different nipple?',
    ['Usual bottle, nipple and position','Usual bottle with a slower nipple','Clinic bottle with a faster nipple','Usual nipple in a new position'],0,
    ['A familiar feeding arrangement establishes performance before changing the nipple.','Slowing the flow is already a change from baseline.','Both the bottle and nipple differ.','Changing position can affect the observation independently of nipple flow.']);
  mc('e2-w10-fluency-sampling-06','Which interview decision is LEAST likely to clarify why the clinic sample differs from speech at home?',
    ['Ask the speaker how typical the clinic conversation felt.','Ask which home situation tends to be most difficult.','Ask what the speaker does when a block starts at home.','Ask the remaining intake questions in their printed order and end there.'],3,
    ['The speaker can judge how representative the sample was.','Context may explain variability.','Management behaviors can differ by setting.','The checklist is a starting point. Ending without following the discrepancy leaves the report unresolved.']);
  mc('e2-w10-fluency-measures-04','A clinician times four audible prolongations at 0.5, 0.9, 1.4 and 2.0 seconds. Which value belongs in the mean-duration column?',
    ['1.4 seconds','0.8 seconds','1.2 seconds','4.8 seconds'],2,
    ['1.4 is one event’s duration.','Dividing by six would use the wrong event count.','The durations total 4.8 seconds. Dividing by four events gives 1.2 seconds.','4.8 seconds is the combined duration.']);
  mc('e2-w10-pfd-definition-02','A team describes what a child can do at meals, the effect on family participation and the supports available. Which framework underlies this approach in the PFD consensus lecture?',
    ['ICD','DSM','ICF','CPT'],2,
    ['ICD classifies diagnoses.','DSM classifies mental disorders.','The International Classification of Functioning, Disability and Health underlies the consensus definition.','CPT identifies procedures and services.']);
  mc('e2-w10-pfd-definition-07','Three entries pair a PFD domain with evidence for it. Which entry needs a different domain label?',
    ['Psychosocial — distress during caregiver–child meals','Nutritional — a diet falling short of energy needs','Feeding skill — difficulty chewing table textures','Medical — needing help to guide a spoon to the mouth'],3,
    ['This concerns the mealtime interaction.','Insufficient energy intake fits the nutritional domain.','Chewing concerns management of a texture.','Guiding a spoon is a self-feeding skill. The observation alone supplies no medical explanation.']);
  mc('e2-w10-pfd-skillspsych-01','A parent says meals have become tense and the family no longer eats together. Which interview question best explores a psychosocial goal with this family?',
    ['Which textures can your child chew at dinner?','What portions does your child usually finish?','What would a manageable shared meal look like for you?','Which position helps your child reach the plate?'],2,
    ['Texture management addresses feeding skill.','Portion size helps characterize nutritional intake.','This invites the caregiver to describe participation and a positive mealtime experience.','Reaching and positioning address feeding skills.']);
  mc('e2-w10-pfd-skillspsych-03','A child starts a meal upright, then slumps sideways and needs support before reaching for a cup. Which observation best clarifies the difficulty that occurs first?',
    ['Head and trunk control while seated','Accuracy of grasp around the cup','Lip closure on the rim of the cup','Coordination of the hand with the mouth'],0,
    ['Loss of seated stability precedes the reach.','Grasp is a later part of the task.','Lip closure matters once the cup reaches the mouth.','Hand-to-mouth coordination assumes the child has reached and grasped the cup.']);
  mc('e2-w10-pfd-skillspsych-04','A child manages a spoonful once it reaches his lips. When feeding himself he repeatedly misses his mouth. Which observation best tests the specific difficulty?',
    ['Tongue movement as food leaves the spoon','Hand-to-mouth movement as he guides the spoon','Jaw movement while he chews the food','Lip movement as the spoon is withdrawn'],1,
    ['Tongue movement concerns food management once the spoon arrives.','Missing the target during self-feeding directs attention to coordination of the arm, hand and eyes.','Chewing occurs after successful delivery.','Lip closure is downstream of the observed difficulty.']);
  mc('e2-w10-pfd-skillspsych-05','A child pushes the bowl away as soon as warm food is uncovered, before anyone offers a bite. Which comparison would best explore a sensory contribution to that response?',
    ['Energy intake across two full days','Caregiver requests before and after refusal','Responses to the food’s smell or temperature','Chewing of soft and firm pieces after acceptance'],2,
    ['Daily intake measures the nutritional effect.','Caregiver contingencies address a different possible contribution.','The response occurs as sensory features become available, before the child chews.','This tests skill with accepted food rather than the response on uncovering it.']);
  mc('e2-w12-integration-04','An evaluator writes, “During retell the student used a specific noun in two of ten references.” Where does that sentence belong as written?',
    ['Clinical impression','Interpretation','Assessment procedures','Assessment results'],3,
    ['The sentence supplies no synthesis across findings.','It does not explain the meaning of the count.','It reports performance beyond identifying a task.','It documents an observed count during the retell.']);
  mc('e2-w12-integration-06','Which addition turns the statement “She scored below the expected range” into a stronger clinical impression?',
    ['The test title, edition and subtest name','The raw score and its standard-score conversion','How the pattern also limits explaining events at school','How many prompts were presented during the session'],2,
    ['These details describe procedures.','Score details remain results.','The link across evidence explains the finding’s functional significance.','The number of prompts describes administration.']);
  mc('e2-w12-integration-07','Which sentence goes beyond the evidence available for assigning severity?',
    ['“Responses were too few to estimate severity.”','“Severity will be reconsidered after another sample.”','“The score is interpreted with the participation limits.”','“The most difficult item he missed establishes severity.”'],3,
    ['Limited sampling can constrain interpretation.','Additional evidence can inform later severity judgments.','The clinician should acknowledge limitations.','One failed item cannot establish the severity of the communication pattern.']);
  mc('e2-w12-differential-02','A student substitutes front sounds for several back sounds across different words. Which comparison best tests a sound-system explanation?',
    ['Accuracy on a single sound before and after modeling','Timing between syllables as word length increases','Distribution of the substitutions across sound classes','Consistency across several repetitions of one word'],2,
    ['This probes production of a particular sound.','This probes movement transitions.','A recurring change across a class of sounds supports a phonological pattern analysis.','Repeated tokens examine variability within a word.']);
  mc('e2-w12-differential-03','A child misses some spoken contrasts during a speech evaluation. Which finding would address auditory access most directly?',
    ['Accuracy when naming pictures containing each contrast','Consistency across repeated productions of each contrast','Accuracy imitating each contrast after a visual model','Recent audiologic findings for the child'],3,
    ['Naming relies on speech production as well as access.','Repeated productions address consistency.','A visual cue changes the input and does not measure hearing.','Hearing findings address current access to the speech signal.']);
  mc('e2-w12-differential-04','Which sample would be most informative about motor planning when the first few productions vary?',
    ['Repeated words with attention to transitions and stress','A larger word list grouped by final consonant class','A set of isolated sounds elicited with placement cues','A conversation rated for overall intelligibility'],0,
    ['This lets the examiner compare consistency, movement transitions and prosody.','Class-wide distribution tests a phonological hypothesis.','Placement cues examine production of individual sounds.','Intelligibility describes the effect without isolating the suspected mechanism.']);
  mc('e2-w12-differential-08','A report uses two low subtest scores to diagnose mixed receptive-expressive language disorder. Which step would most directly test that interpretation?',
    ['Compare comprehension and expression across samples and history.','Convert both subtest scores to their percentile ranks.','Rank the two scores by distance below the mean.','Check the code attached to the proposed diagnostic label.'],0,
    ['Independent evidence tests whether both difficulties recur in communication.','Percentile ranks express the same evidence on a different scale.','Ranking does not test whether the pattern generalizes.','Selecting a code presupposes the diagnosis.']);
  mc('e2-w12-recommendations-01','A child reliably uses gestures to repair a misunderstood request. The report documents limited spoken vocabulary. Where does the gesture observation contribute most directly to planning?',
    ['Judging how well the child understands new words','Identifying a successful communication strategy to build on','Estimating the severity of the spoken vocabulary weakness','Determining how accurately the child produces speech sounds'],1,
    ['A gesture repair is not a comprehension measure.','The child already uses an effective strategy in a meaningful situation.','The observation does not quantify the vocabulary difficulty.','A gesture gives no direct evidence about speech sound accuracy.']);
  mc('e2-w12-recommendations-03','During a communication evaluation a child does not pass the hearing screen. Which next step addresses that finding at the appropriate level of certainty?',
    ['Set goals for understanding speech in noise.','Identify a hearing-loss type from the screen.','Attribute the language findings to hearing loss.','Refer for a diagnostic hearing evaluation.'],3,
    ['The screen alone does not establish that goal.','Screening does not characterize a hearing-loss type.','The finding leaves the cause of the language performance open.','Diagnostic follow-up can clarify the screening result.']);
  mc('e2-w12-recommendations-05','A report documents difficulty organizing a spoken explanation. Which proposed recommendation has the weakest link to those findings?',
    ['Use a visual sequence during oral retells.','Begin a program to improve swallowing coordination.','Collect a classroom sample of oral explanations.','Teach a plan for introducing and ordering ideas.'],1,
    ['A visual sequence supports organization.','No swallowing concern or evidence appears in this record.','A classroom sample explores how the difficulty affects school participation.','Planning the explanation targets the documented need.']);
  mc('e2-w12-recommendations-08','A student can explain the class material individually, but cannot make herself understood during group discussions. Which consultation best addresses the documented setting?',
    ['Work with the teacher to identify group participation supports.','Ask the caregiver to rate explanations during evening meals.','Repeat the individual explanation task with the examiner.','Ask last year’s teacher about past vocabulary growth.'],0,
    ['The current teacher can help identify and try supports where the difficulty occurs.','Family observations add context but do not directly address classroom discussions.','Individual testing repeats the setting in which she succeeds.','Past growth is less directly relevant to the current group setting.']);
  mc('e2-w12-coding-07','The clinician evaluates a client today and recommends individual speech-language treatment next week. Which entry would justify using 92507 for today’s visit?',
    ['Individual treatment goals were drafted today.','An individual treatment start date was scheduled.','The client agreed to individual treatment today.','Individual speech-language treatment was provided today.'],3,
    ['Writing goals does not document delivery of treatment.','Scheduling a service is distinct from performing it.','Consent does not show that treatment took place.','The course code identifies the individual treatment service actually performed.']);

  window.DXFinalFocusContent = {writing, objective};
})();
