/* Original COMD 4756 final practice. The fixed forms have their own question roots. */
(function () {
  'use strict';
  const steps = ['Communication strengths', 'Areas of difficulty', 'Patterns across sources', 'Differential diagnoses', 'Clinical impression', 'Working diagnosis and justification', 'ICD-10-CM code', 'Recommendations'];
  const prompt = 'Write a one-paragraph clinical impression for the report. State and justify your working diagnosis and ICD-10-CM code, then recommend next steps. Use specific findings from the record.';
  const version = 'final-20261201-v1';
  const article = 'Assigned supraglottoplasty article, abstract and caregiver questionnaire; November 2 and 9 discussions';
  const cases = {
    A: {
      patient: "Mara, age 8 years 4 months · Grade 3",
      record: [
        ["Referral and history", "Mara helps at the school costume table. When classmates describe problems, she sometimes hands over the wrong item. Her teacher wondered if she was struggling to read the inventory labels. Mara has used English since birth. Hearing screening was passed."],
        ["Assessment", "Standard scores (mean 100, SD 15): listening comprehension 76, expressive language 79 and speech sound production 101. She accurately reads the individual inventory labels aloud. Understanding connected written text was not assessed."],
        ["Direct observation", "Mara knows the names of the items and asks peers to repeat themselves. With all labels covered, she picks the correct hat for “show me the red hat” but reverses the roles in four of five comparable spoken sentences such as “the dancer was helped by the sailor.” Asked to describe new pictures, she names both people but often leaves out who did what to whom."],
        ["Across settings", "Her teacher reports that spoken announcements about which group will help another frequently send Mara to the wrong group. At home she follows short familiar requests but struggles to tell a caregiver who lent a toy to whom. These breakdowns also occur in quiet one-to-one conversations."]
      ],
      rubric: [
        "Identifies clear speech, useful vocabulary, simple comprehension or requesting repetition as a strength.",
        "Describes difficulty interpreting role relations and specifying participants in spoken messages.",
        "Connects both language scores to the picture tasks and at least one everyday observation.",
        "Considers a reading-based explanation and uses the covered-label task to explain its limits. Reading comprehension remains untested.",
        "Integrates strengths, findings and the effect on participation in a coherent paragraph.",
        "Justifies mixed receptive-expressive language disorder with evidence for each domain.",
        "Selects F80.2 for the supported mixed receptive-expressive diagnosis.",
        "Recommends a targeted receptive and expressive task, with a functional way to check its effect."
      ],
      model: "Mara names items accurately and asks for clarification, but has difficulty understanding who acted on whom and communicating those roles herself. The two low language scores agree with breakdowns on spoken picture tasks and at the costume table. Her working diagnosis is mixed receptive-expressive language disorder (F80.2). Reading inventory words is a strength, and reading alone cannot account for errors made with the labels covered. Teach her to identify and express participant roles, then check whether a partner can carry out her spoken messages during the costume activity. Investigate reading comprehension separately if concerns persist."
    },
    B: {
      patient: 'Jules, age 6 years 7 months · Grade 1',
      record: [
        ['Referral and history', 'Classmates often misunderstand Jules during guessing games. English is his primary language. Earlier hearing concerns resolved, and a recent audiology evaluation documented hearing within the expected range.'],
        ['Standardized findings', 'Standard scores (mean 100, SD 15): speech sound production 68, receptive language 102, expressive language 98. The examiner understood his sentences more easily when the topic was known.'],
        ['Speech and motor observations', 'Across three naming rounds, “key” sounded like “tea” each time and “goat” like “doat” each time. The same substitutions appeared in conversation. Multisyllabic words had smooth transitions, stable vowels and expected stress. Oral movement and tone were unremarkable. With a placement cue he produced /k/ in isolation but returned to /t/ in conversation.'],
        ['Everyday communication', 'Jules explains game rules in complete sentences and understands unfamiliar rules. His caregiver and teacher hear the same substitutions. He sometimes lets another child give the clues after peers ask him to repeat them.']
      ],
      rubric: [
        'Identifies intact comprehension, sentence formulation, prosody or response to a placement cue.',
        'Identifies predictable substitutions affecting intelligibility and gives a specific example.',
        'Connects repeated naming and conversational findings with listener reports and the speech sound score.',
        'Weighs apraxia or dysarthria against the stable pattern, smooth transitions, expected stress or unremarkable motor findings.',
        'Integrates speech findings, language strengths and the effect on participation in a report paragraph.',
        'Supports a working phonological disorder from the systematic pattern across multiple targets and contexts.',
        'Selects F80.0 for the developmental phonological disorder in this case.',
        'Targets the meaningful sound contrast in words and checks intelligibility or carryover with peers.'
      ],
      model: 'Jules understands directions and explains rules clearly when listeners can identify his words. The low speech sound score, consistent forward substitutions for back sounds in both naming and conversation, and repeated misunderstandings at school support a phonological disorder (F80.0). Smooth transitions and expected stress provide little support for childhood apraxia of speech. Accurate /k/ with a cue is a useful treatment starting point, although the contrast breaks down in conversation. His difficulty being understood limits his participation in games. Practice contrasts that change word meaning and monitor whether unfamiliar listeners understand his clues in connected speech.'
    },
    C: {
      patient: "Imani, age 7 years 2 months · Grade 2",
      record: [
        ["Referral and language history", "Imani often uses the same verb form when describing yesterday and today. Listeners ask whether an event already happened. She has used English from infancy. The evaluating clinician verified that the tense contrasts being sampled are expected in her home variety of English. Recent audiology findings were typical."],
        ["Assessment", "Standard scores (mean 100, SD 15): picture naming 102, listening comprehension 103, sentence formulation 74. Attention and participation were consistent. During a control task she repeated words ending in /t/ or /d/ accurately. The classroom team wonders how she can have language difficulty when her picture-naming score is average."],
        ["Paired probes", "Imani chose the correct picture for eight of nine spoken contrasts about completed versus ongoing actions. When asked to supply the verb in unfamiliar examples, she used the everyday base form for eight of ten completed actions. She also used base forms for irregular past-tense targets that did not require adding a final consonant."],
        ["Everyday communication", "Imani readily joins classroom conversations and names the people involved. At morning check-in a teacher often asks whether her news happened yesterday or is happening today. Her caregiver hears the same pattern when she tells family members about a finished activity."]
      ],
      rubric: [
        "Identifies a specific strength such as picture naming, comprehension of time contrasts, participation or clear word endings in repetition.",
        "Identifies inconsistent marking of completed events and gives an example from the probes.",
        "Links the weak sentence score and expressive probes to misunderstandings in class or at home.",
        "Explains why isolated word retrieval or final-sound production alone does not account for the findings.",
        "Summarizes strengths, the specific expressive weakness and its effect on listeners in a coherent paragraph.",
        "Justifies an expressive language working diagnosis using the receptive and expressive evidence.",
        "Selects F80.1 for the supported expressive language diagnosis.",
        "Recommends practice expressing time contrasts and checks whether a listener can distinguish completed from ongoing events."
      ],
      model: "Imani understands spoken time contrasts and retrieves pictured words readily, but her verb forms often leave listeners unsure when an event occurred. Performance on sentence formulation, elicited verbs and everyday reports supports an expressive language disorder (F80.1). Average naming does not measure her ability to mark tense in sentences. Accurate repetition of final sounds and similar errors on irregular verbs weaken a purely speech-sound explanation. Practice contrasting completed and ongoing actions in sentences, then check whether a listener who missed the event can place it in the right time frame."
    }
  };
  const study = {
    patient: 'Benji, age 7 years 10 months · Grade 2',
    record: [
      ['Referral', 'Benji can show classmates how to build a model but struggles to explain the steps aloud. His hearing evaluation was within expected limits. He has used English at home and school since early childhood.'],
      ['Findings', 'Standard scores (mean 100, SD 15): receptive language 103, expressive language 75, articulation 99. Benji accurately follows unfamiliar two-part oral directions without models. He puts a picture sequence in order independently.'],
      ['Communication sample', 'Asked to explain the sequence to someone who cannot see it, Benji says “He gets it … then there … it goes.” Even with planning time he omits names and links between events. His utterances are clearly articulated.'],
      ['Across settings', 'His caregiver describes similar breakdowns when Benji explains how to make a snack. His teacher reports that he understands science demonstrations and completes the steps, but cannot tell an absent partner what happened.']
    ],
    lessons: [
      ['Find something the child did independently. What could you build on in intervention?', 'Benji followed unfamiliar directions and ordered the pictures without a model. Either observation is stronger evidence of comprehension than simply calling him cooperative.'],
      ['Describe the breakdown so a second observer could recognize it. Pick an example from the communication sample.', 'A listener who cannot see the pictures cannot tell whom “he” refers to or what “it” means. Benji leaves out the names and relationships the listener needs.'],
      ['Compare the test profile with a direct task and an everyday report. Which evidence points in the same direction?', 'His expressive score of 75 fits the vague picture explanation and his difficulty explaining snack preparation at home. His receptive score of 103 fits his independent performance on unfamiliar directions.'],
      ['Name a reasonable alternative. What finding would you expect if it explained the whole pattern?', 'A mixed language disorder would also require evidence of difficulty understanding language. Benji follows novel spoken directions and accurately carries out demonstrations. Clear articulation also makes a primary speech sound disorder less likely to explain the breakdown.'],
      ['Write one paragraph that tells the reader what the combined findings mean and why they matter.', 'Benji understands novel directions and organizes pictured events independently. His spoken explanations, however, omit key referents and connections. The expressive score and the samples from home and school show a consistent difficulty conveying information to listeners who do not share the context. This limits his ability to report back to a classmate despite understanding the activity.'],
      ['State the best-supported working diagnosis and defend the choice in one sentence.', 'Expressive language disorder fits the repeated difficulty formulating explanations alongside age-expected comprehension. Both the pattern across tasks and its effect at school support the working diagnosis.'],
      ['Which diagnostic code names the condition you just justified?', 'F80.1 identifies expressive language disorder in this course example. A CPT evaluation code would identify a service rather than the communication diagnosis.'],
      ['Choose a target, use one strength, and say how you would tell whether communication improved.', 'Use Benji’s accurate picture sequencing to plan a spoken explanation. Practice naming people and linking events, then ask a listener who did not see the sequence to reconstruct it from his words.']
    ]
  };
  // Each choice is paired with the feedback for that clinical decision. The
  // first pair is the key; the form's fixed order is applied below for print and screen.
  function question(concept, loc, stem, ...choices) {
    return {concept, loc, stem, choices};
  }
  const q = question;
  const banks = {
    A: [
      q('e2-early', 'Week 8, slides 12–14', "A child uses one spoken word during snack. The video also shows five silent bids to continue the activity. Which coding change would give the examiner a more accurate picture of intentional communication?",
        ["Count gaze shifts and gestures directed to the partner.", "Partner-directed behaviors can carry a request even without a word."],
        ["Count only vocal attempts occurring after the adult names the snack.", "This would miss the spontaneous nonverbal bids."],
        ["Record each reach as a spoken vocabulary item.", "A reach can communicate without being a word."],
        ["Use the number of crackers taken as the number of requests.", "Taking an item alone does not show an intentional message to a partner."]),
      q('e2-association', 'Week 9, Chapter 5, slides 2–15', "A conditions table is used to prefill a referral form. Which field should NOT be filled from the table before the child is seen?",
        ["Individual communication findings documented today", "A table describes possible associations and cannot supply findings from an individual examination."],
        ["Associated concerns to ask the caregiver about", "The table can guide targeted history questions."],
        ["Prior evaluations to request from the referring team", "Possible associations can identify potentially relevant records."],
        ["Areas to consider when planning initial observations", "Associations can help plan what to examine."]),
      q('e2-errors', 'Week 9, Chapter 14, slide 10', "In a picture-naming sample, the patient uses “ladder” for stairs, then says “ladder” again for a pencil and a drum. How should the examiner describe the sequence?",
        ["A related-word substitution followed by perseveration", "The initial word is related to stairs. Its persistence on unrelated items changes the interpretation of later responses."],
        ["Three semantic substitutions within one category", "Pencils and drums do not share the relevant meaning of ladder."],
        ["A new word followed by two sound substitutions", "Ladder is a real word and the later responses repeat it intact."],
        ["Three circumlocutions for items the patient cannot name", "The patient gives a repeated label instead of describing each object."]),
      q('e2-pfd-definition', 'Week 10 PFD, slide 9; October 26 discussion', "An intake checklist has four PFD domain boxes and labels a child eligible for consideration only when every box is checked. Which test record best exposes the flaw in that rule?",
        ["Age-inappropriate intake with documented feeding-skill dysfunction alone", "The definition allows one or more associated domains."],
        ["Age-appropriate intake with a single disliked vegetable", "The intake requirement is not met."],
        ["Age-appropriate intake with an unrelated medical diagnosis", "A diagnosis outside the feeding concern does not meet the intake condition."],
        ["Age-inappropriate intake with dysfunction documented in all four domains", "The flawed rule and the course definition would both include this example."]),
      q('e2-w12-integration', article, "A journal club plans to repeat the assigned supraglottoplasty study. It already has postoperative caregiver questionnaires. Which missing record would let the group reproduce the study’s before-and-after comparison?",
        ["The same caregivers’ ratings of feeding symptoms before surgery", "This supplies the missing comparison for the reported change."],
        ["A surgeon’s postoperative rating of each child’s airway", "That changes both the observer and the measure."],
        ["A second set of postoperative ratings from the same caregivers", "A repeat after surgery still lacks preoperative observations."],
        ["Preoperative airway images from each child’s examination", "The images document anatomy rather than the corresponding caregiver rating."]),
      q('e2-w10-dysphagia-phases', 'Week 10 Dysphagia, slide 3; October 28 lecture', "A slow-motion recording of a swallow begins as the bolus passes out of the mouth. Pharyngeal clearance is prompt. What can the examiner establish from this clip?",
        ["Clearance is visible, but time spent preparing the bite is unknown.", "The recording begins after preparation. Later clearance cannot reconstruct that interval."],
        ["Prompt clearance shows that chewing was efficient.", "Chewing occurs before the recorded segment."],
        ["The entire swallow was completed at a typical speed.", "Earlier phases are missing, so total time is unknown."],
        ["The tongue must have moved the bite back without delay.", "The clip omits most of oral transport."]),
      q('e2-w10-fluency-sampling', 'Week 10 Fluency, slides 6–8; November 2 lecture', "A school speech recording starts just after a student finishes introducing herself. She says introductions are the hardest part of speaking. Which conclusion is LEAST defensible?",
        ["The recording establishes how fluently she introduces herself.", "The target situation was omitted."],
        ["The recording can describe disfluencies in the segment captured.", "The recorded interval remains available for analysis."],
        ["Another sample should include the opening exchange.", "That would address the missing part of the speaking situation."],
        ["Her description helps identify a context worth sampling.", "Self-report can guide collection of representative speech."]),
      q('e2-w11-valve-airflow', 'Week 11 Speaking Valves, slides 4–7', "A student sketches a one-way speaking valve with an arrow out through the tube during exhalation and another arrow up toward the mouth. Which edit makes the drawing accurate for a functioning valve?",
        ["Remove the outward arrow through the valve.", "The valve closes on exhalation and redirects air toward the upper airway."],
        ["Reverse the arrow toward the mouth during exhalation.", "Exhaled air moves upward toward the larynx."],
        ["Show the valve closing when air enters during inhalation.", "The valve opens to let air enter the tube."],
        ["Move both exhalation arrows below the lungs.", "Exhaled air comes from the lungs and travels toward an outlet."]),
      q('e2-w11-resonance-profile', 'Week 11 Resonance, perceptual assessment and pressure consonants', "Two listeners disagree about a recording. One heard excessively nasal vowels. The other heard a brief escape of air during an oral consonant. Which sample would best help resolve whether both descriptions fit?",
        ["Record oral vowels and pressure consonants in separate controlled targets.", "The sample isolates vowel resonance and consonant emission so each report can be tested."],
        ["Record only sustained nasal consonants at several pitches.", "Those targets normally use nasal resonance and omit oral pressure consonants."],
        ["Repeat only the consonant on which the listeners first disagreed.", "This samples the emission claim but leaves vowel resonance unresolved."],
        ["Have both listeners rate overall intelligibility in conversation.", "A global score cannot distinguish the two reported findings."]),
      q('e2-scales', 'Week 9, Chapter 14, slides 18–19', "A discharge summary uses an improved eye-opening response to claim that a patient now manages everyday decisions independently after TBI. Which edit would make the conclusion defensible?",
        ["Keep the arousal observation and seek separate evidence of functional independence.", "Eye opening informs responsiveness. Independence requires information about function."],
        ["Replace eye opening with the best verbal response and retain the independence claim.", "A verbal response still does not establish everyday independence."],
        ["Combine eye opening and motor response as a community outcome rating.", "The responsiveness scores are not a measure of community participation."],
        ["Describe independence as confirmed whenever the total coma score increases.", "Improvement on that scale does not specify a functional outcome."]),
      q('e2-w10-fluency-measures', 'Week 10 Fluency, measurement slides; Shipley and McAfee, chapter 12', "A fluency log reports 6% repetitions in a 350-word sample. Seven of the events labeled repetitions were actually prolongations. With the word count unchanged, what is the corrected repetition index?",
        ["4%", "Twenty-one repetitions were originally counted. Fourteen remain, and 14 divided by 350 is 4%."],
        ["2%", "Seven removed events account for two percentage points, not the remaining index."],
        ["6%", "The word denominator stays fixed but the repetition count changes."],
        ["8%", "Adding rather than subtracting the reclassified events gives this value."]),
      q('e2-w12-integration', 'Week 12, slides 4–12', "A child’s retell names every character and event. An unfamiliar listener cannot tell why the character left. Which interpretation is LEAST supported by these two findings?",
        ["The child failed to retrieve the names of the characters.", "Character names were present in the retell."],
        ["A list of correct events can still leave the listener confused.", "The listener could not recover the reason for leaving."],
        ["The relationship between the events deserves closer analysis.", "The missing reason concerns how events connect."],
        ["The sample provides evidence about communication beyond vocabulary.", "The listener had difficulty even though the names were available."]),
      q('e2-w12-differential', 'Week 12, slides 13–17, 35–38', 'A child performed poorly on spoken directions in one noisy session and well on equivalent directions in a quiet session. Which conclusion is LEAST justified?',
        ['The first score establishes a receptive disorder.', 'A single discrepant result cannot settle the diagnosis.'],
        ['Listening conditions may have affected performance.', 'The conditions differed and could contribute to the discrepancy.'],
        ['A classroom observation could clarify daily difficulty.', 'Classroom evidence addresses the functional question.'],
        ['Both observations belong in the interpretation.', 'The disagreement itself is useful evidence.']),
      q('e2-w12-coding', 'Week 12, slides 29–34', "A clinic spreadsheet is meant to compare children by communication diagnosis. A column contains only 92523 for every child. Which additional variable is needed to answer the clinic’s question?",
        ["The diagnosis code supported by each evaluation", "A shared service code does not distinguish the conditions found."],
        ["The number of clinicians who delivered the evaluation", "Staffing does not identify the communication diagnosis."],
        ["The number of sessions billed with the same procedure", "Repeating a service does not establish its diagnostic outcome."],
        ["The date on which each procedure was completed", "Dates distinguish visits but not the conditions identified."]),
      q('e2-w12-recommendations', 'Week 12, slides 18–21, 38', 'A child understands the topic but abandons explanations when listeners look confused. Which recommendation targets the documented participation problem?',
        ['Practice clarifying a message when a partner signals confusion.', 'The target addresses breakdowns that end the interaction.'],
        ['Practice naming additional objects from the same topic.', 'The record identifies listener repair as the specific breakdown.'],
        ['Practice repeating longer strings of unrelated words.', 'This changes memory load without practicing partner repair.'],
        ['Practice sorting pictures into familiar topic groups.', 'Sorting does not require explaining or repairing a message.'])
    ],
    B: [
      q('e2-sample', 'Week 8, slides 16–18', "An examiner asks twelve yes/no questions and records twelve single-word replies. All of the following follow from that sample EXCEPT which one?",
        ["The child usually communicates in single words with peers.", "The examiner constrained the answers. Other partners and tasks were not sampled."],
        ["The child answered the examiner’s narrow questions economically.", "The responses fit the question format."],
        ["The examiner supplied few opportunities to elaborate spontaneously.", "Closed questions impose little demand for elaboration."],
        ["An open-ended sample would better test sentence organization.", "That would give the child a reason to produce longer utterances."]),
      q('e2-mlu', 'Week 8, slide 20; October 16 discussion', "Two language samples contain 90 morphemes each. One has 30 utterances and the other has 45. Which interpretation is NOT supported?",
        ["The 30-utterance sample establishes a more advanced language age.", "MLU is a sample measure and cannot determine an exact language age."],
        ["The 30-utterance sample averages 3.0 morphemes per utterance.", "Divide 90 by 30."],
        ["The 45-utterance sample averages 2.0 morphemes per utterance.", "Divide 90 by 45."],
        ["The same morpheme total can yield different mean utterance lengths.", "The number of utterances changes the denominator."]),
      q('e2-aphasia', 'Week 9, Chapter 14, slides 7–12', "After a stroke, a patient gives a fluent “yes” to each spoken question, including two that contradict one another. Which finding would be LEAST useful for deciding whether the patient understands the questions?",
        ["The number of syllables in each fluent verbal answer", "Output length does not establish comprehension of the questions."],
        ["Accuracy when selecting pictures that match spoken messages", "This tests comprehension using another response mode."],
        ["Accuracy in carrying out novel spoken directions without a model", "Acting on a novel spoken command provides a different comprehension check."],
        ["Agreement between spoken answers and independently known facts", "Known facts let the examiner test whether answers track question meaning."]),
      q('e2-pfd-skillspsych', 'Week 10 PFD, slides 9–10 and psychosocial assessment section', 'A child chews accepted foods efficiently. At dinner, refusal increases when a caregiver urges another bite, and the meal often ends. Which assessment question most directly addresses the psychosocial domain?',
        ['What happens before refusal and how do adults respond?', 'The sequence examines mealtime interactions and participation.'],
        ['How effectively does the tongue move a bolus posteriorly?', 'This examines an aspect of feeding skill.'],
        ['Does the usual diet meet estimated energy requirements?', 'This addresses nutritional adequacy.'],
        ['Could pain during meals reflect an esophageal condition?', 'This investigates a medical contributor.']),
      q('e2-w12-integration', article, "A reviewer changes one finding from the assigned paper to “children consumed more calories after surgery.” Which detail would be most important to check before keeping that sentence?",
        ["Whether intake was quantified or caregivers rated satisfaction with intake", "A satisfaction rating cannot be converted into measured calories."],
        ["Whether the questionnaire was administered before and after surgery", "Two time points do not change what the measure captures."],
        ["Whether the children had an airway condition before surgery", "The referral diagnosis does not tell how food intake was measured."],
        ["Whether choking appeared elsewhere in the same questionnaire", "A second symptom does not establish calorie consumption."]),
      q('e2-w10-dysphagia-phases', 'Week 10 Dysphagia, instrumental assessment; October 30 discussion', "A report includes a still image showing contrast in the airway. The referral asks whether entry occurred before or after the swallow. What additional evidence would answer that question?",
        ["The continuous fluoroscopic sequence around that frame", "A sequence shows the timing of entry relative to bolus movement."],
        ["A second still image from the same instant at higher resolution", "Greater detail in one instant cannot establish the sequence."],
        ["The volume of contrast given before imaging started", "Bolus size alone cannot tell when airway entry occurred."],
        ["The clinician’s rating of oral strength after the trial", "A strength rating does not show the timing of airway entry."]),
      q('e2-w10-fluency-impact', 'Week 10 Fluency, speaker impact and avoidance; November 2 discussion', "A teen orders the same food every day to avoid a difficult word. Which inference is LEAST justified by the small number of blocks heard at lunch?",
        ["Stuttering has little influence on the teen’s choices.", "Anticipated difficulty has already changed what the teen orders."],
        ["The spoken sample leaves out words the teen chose to avoid.", "Avoidance changes the words available for observation."],
        ["A self-report could reveal effects the listener missed.", "Speaker impact may be invisible in an overt behavior count."],
        ["The observed frequency applies to the words actually spoken.", "The count describes the recorded sample."]),
      q('e2-w11-valve-evaluation', 'Week 11 Speaking Valves, evaluation panels, slides 5–7', "During team review of a valve assessment, the intake note describes easy inhalation through the tube. A trainee marks the patient ready on that basis. Which unanswered question matters most to that judgment?",
        ["Can air leave through the upper airway during exhalation?", "Inhalation through the tube does not establish an available expiratory route for valve use."],
        ["Can the patient name a picture during unassisted breathing?", "Naming measures language and does not establish an expiratory route."],
        ["Is a longer spoken utterance possible after a deep breath?", "Utterance length cannot substitute for assessment of airway patency."],
        ["Does the patient detect a sound presented beside the bed?", "Auditory detection does not address expiratory airflow."]),
      q('e2-w11-resonance-assessment', 'Week 11 Resonance, oral mechanism and perceptual assessment', "A listener rates a connected speech sample as excessively nasal. The examiner has only a photograph of the repaired palate taken at rest. All of the following would be reasonable entries EXCEPT which one?",
        ["The demonstrated closure gap explains the speech finding.", "Neither the static photo nor the listening judgment demonstrates a closure gap during speech."],
        ["Perceptual findings warrant a closer look at speech function.", "A speech finding supports further functional assessment."],
        ["The photograph documents appearance at the time it was taken.", "Static appearance is what the photo provides."],
        ["Closure during speech remains a question for follow-up.", "The available evidence does not show closure in motion."]),
      q('e2-rhd', 'Week 9, Chapter 14, slides 13–15', "Following a right-hemisphere stroke, a patient describes every person and object in a cartoon yet misses why the final picture is funny. Which contrast should the report document?",
        ["Accurate retrieval of details with difficulty integrating their implied meaning", "The description preserves individual elements but misses their relationship."],
        ["Weak confrontation naming with intact comprehension of the joke", "The patient names the elements and misses the joke."],
        ["Preserved global interpretation with reduced attention to detail", "The observed profile goes in the opposite direction."],
        ["Impaired speech intelligibility with accurate interpretation of the sequence", "The sample describes a meaning-level error rather than speech clarity."]),
      q('e2-w10-fluency-measures', 'Week 10 Fluency, disfluency indexes; assigned chapter 12', "A clinician combines two speech samples. There were 3 disfluencies in the first 50 words and 9 in the next 250. What is the overall word-based index?",
        ["4.0%", "The pooled numerator is 12 and the denominator is 300."],
        ["4.8%", "This averages the two sample percentages while giving unequal sample sizes equal weight."],
        ["3.6%", "This is the second sample’s rate in isolation."],
        ["6.0%", "This is the first sample’s rate in isolation."]),
      q('e2-w12-differential', 'Week 12, slides 13–17; November 20 activity B', "Two children produce the same word differently across trials. Each observation could strengthen a motor-planning hypothesis EXCEPT which one?",
        ["The listener asks for repetition in a noisy classroom.", "A request for repetition shows a communication breakdown but lacks motor-planning specificity."],
        ["Transitions between syllables are repeatedly prolonged.", "Disrupted transitions are a commonly recognized CAS feature."],
        ["Lexical stress repeatedly falls on unexpected syllables.", "Inappropriate prosody provides evidence beyond inconsistency."],
        ["The sequence breaks down as more syllables must be linked.", "Growing sequencing difficulty adds evidence about the movement demand."]),
      q('e2-w12-integration', 'Week 12, slides 4–12 and 38', "A teacher and a caregiver both describe the same incident from a school video. A report calls this “two settings showing the same language breakdown.” Which additional observation would actually establish that point?",
        ["A comparable breakdown during an independently observed home activity", "It adds a second context and a new observation."],
        ["A second rating of the original clip by the caregiver", "This remains the same event and setting."],
        ["A transcript of the clip checked by both adults", "Agreement about transcription does not add a second setting."],
        ["A slower replay of the original school recording", "Replay preserves both the event and its school setting."]),
      q('e2-w12-coding', 'Week 12, slides 29–34; November 20 activity A', "A report pairs F80.2 with the note “expression was evaluated; comprehension was never assessed.” Which revision best addresses the mismatch?",
        ["Clarify the receptive findings before retaining the mixed diagnosis code.", "The mixed code asserts difficulty in both domains. The note supports investigation of the missing domain."],
        ["Keep the mixed code because the expressive score was low.", "An expressive finding supplies no receptive result."],
        ["Use an evaluation service code as the child’s working diagnosis.", "A procedure code records a service."],
        ["Keep both entries and describe the receptive impairment as mild.", "A severity label cannot supply missing evidence."]),
      q('e2-w12-recommendations', 'Week 12, slides 18–21', "A family can practice a communication target at breakfast. The child frequently fails to tell a sibling which of two objects she wants. Which measure would best track whether the target helps at home?",
        ["How often the sibling selects the intended object from her first request", "This records whether the message succeeds in the relevant interaction."],
        ["How many objects she can name from flashcards after breakfast", "Naming alone does not show that a listener can use her request."],
        ["How many practice minutes the caregiver records each morning", "This measures opportunities provided rather than successful communication."],
        ["How many syllables she produces during the whole meal", "Utterance quantity does not establish whether the request was clear."])
    ],
    C: [
      q('e2-methods', 'Week 8, slides 9–11; October 16 lecture', 'A teacher reports that a student loses the thread of group discussions. A one-to-one vocabulary test was average. Which procedure would best investigate the referral concern?',
        ['Observe the student following and contributing to a small-group task.', 'The observation recreates the listening and participation demands in question.'],
        ['Repeat the vocabulary test using the same picture set.', 'Repeating the isolated task still misses group discourse.'],
        ['Collect single-word productions during a naming task.', 'Isolated production does not show whether the student follows a discussion.'],
        ['Compare receptive and expressive scores on isolated word lists.', 'Word-level comparisons leave the original participation question open.']),
      q('e2-dementia', 'Week 9, Chapter 14, slides 21–24', "An older adult has word-finding difficulties. Which observation is LEAST informative about whether the difficulty developed gradually or abruptly?",
        ["The length of the longest pause on today’s naming task", "A current pause does not establish a timeline."],
        ["A spouse first noticed a sudden change during a specific meal", "This anchors a possible abrupt onset."],
        ["Family messages document increasing breakdowns across two years", "Dated examples provide evidence about progression."],
        ["Prior records describe communication before a known medical event", "The earlier baseline allows comparison across the event."]),
      q('e2-hearing', 'Week 9, Chapter 5, hearing and craniofacial associations; Week 8, slide 2', "An audiology report showing typical hearing predates a child’s recurrent ear infections. The current referral describes inconsistent responses in class. Which sentence belongs in the assessment plan?",
        ["Establish current hearing status before attributing today’s listening difficulty.", "The old report precedes the relevant events; it provides a baseline, not a current finding."],
        ["Attribute the present difficulty to the documented infections.", "The history raises a possibility without establishing current impact."],
        ["Treat the earlier hearing result as evidence about today’s classroom access.", "The timing prevents that inference."],
        ["Exclude language assessment because the referral mentions ear infections.", "The history should shape assessment rather than eliminate it."]),
      q('e2-pfd-mednutrition', 'Week 10 PFD, slide 9 and medical/nutrition sections', "A feeding summary reports a steady weight curve. The writer removes the nutritional domain from the assessment plan. Which finding would most directly challenge that edit?",
        ["A dietary analysis identifies inadequate intake of a specific nutrient.", "Adequate weight gain does not establish nutritional adequacy for every nutrient."],
        ["The child prefers the same plate at each meal.", "Plate preference by itself does not document nutritional dysfunction."],
        ["The child needs a cue to move food to the side for chewing.", "That observation directly concerns feeding skill."],
        ["The child protests when a second helping is offered.", "A mealtime response alone does not establish nutrient intake."]),
      q('e2-w10-dysphagia-history', 'October 30 and November 2, laryngomalacia and feeding discussion', "An infant finishes a full bottle early in the morning. The family reports that later feeds take twice as long because the infant repeatedly stops to catch a breath. Which sampling decision would address the discrepancy?",
        ["Observe a typical difficult feed and document pauses alongside intake.", "This examines respiratory interruptions and their relationship to intake where they occur."],
        ["Use the successful morning volume as the estimate for all feeds.", "That would discard the reported variation across the day."],
        ["Time a morning feed and record only the final volume.", "This misses the events associated with later difficulty."],
        ["Ask whether the family prefers the morning or afternoon schedule.", "Preference does not indicate what happens during feeding."]),
      q('e2-w10-dysphagia-adult', 'Week 10 Dysphagia, adult clinical and instrumental assessment; October 30 lecture', "An intake form automatically records “aspiration absent” whenever a bedside examiner leaves the cough box blank. Which replacement most accurately reflects what that blank can establish?",
        ["Cough status undocumented; aspiration status unresolved", "A blank does not establish the absence of cough. Even confirmed absence of cough would not rule out aspiration."],
        ["Cough absent; aspiration unlikely on all consistencies", "The form records neither an explicit negative finding nor trials across all consistencies."],
        ["Silent aspiration present; no cough documented", "Silence in the chart cannot establish airway invasion."],
        ["Airway protection intact throughout the observed meal", "A missing observation does not establish airway protection."]),
      q('e2-w10-fluency-profile', 'Week 10 Fluency, slide 3; November 2 lecture', "A speaker with rapid, uneven bursts believes the entire message was clear. After playback, the speaker identifies the same breakdowns marked by a listener. Which observation has the strongest support?",
        ["Awareness during playback differed from awareness during speaking.", "The two judgments document a change across listening conditions."],
        ["The irregular rate was absent during the original utterance.", "The original recording contains the bursts."],
        ["Playback establishes the diagnosis without sampling other situations.", "One response to playback is insufficient for diagnosis."],
        ["The listener’s difficulty came chiefly from prolonged silent blocks.", "The sample describes irregular rapid bursts rather than prolonged blocks."]),
      q('e2-w11-resonance-profile', 'Week 11 Resonance, perceptual assessment; November 11 discussion', "A clinician samples only vowels and /s/ while investigating a complaint that nasal consonants sound “plugged up.” Which addition best addresses what the first sample missed?",
        ["Words contrasting /m/ with /b/ and /n/ with /d/", "These pairs provide nasal consonants and comparable oral sounds for listening."],
        ["Sustained vowels produced at two additional pitches", "They still omit the consonants named in the referral."],
        ["A longer series of /s/ productions in isolation", "These targets sample an oral pressure sound already included."],
        ["A count of syllables per minute during rapid reading", "Rate does not isolate the nasal consonant contrast."]),
      q('e2-w11-valve-evaluation', 'Week 11 Speaking Valves, supervised trial and documentation panels', "A patient voices a short phrase during a supervised speaking-valve trial. Which entry provides the LEAST evidence about respiratory tolerance?",
        ["Consonant accuracy within the spoken phrase", "This addresses articulation. It does not establish comfortable exhalation or respiratory stability."],
        ["Breathing effort observed throughout the trial", "Increased effort can signal difficulty tolerating the trial."],
        ["Comfort while exhaling through the upper airway", "Exhalation is central to valve tolerance."],
        ["Oxygenation compared with the pretrial baseline", "Changes contribute to judging the respiratory response alongside other observations."]),
      q('e2-w10-fluency-measures', 'Week 10 Fluency, measurement slides; Shipley and McAfee, chapter 12', "A scorer accidentally enters the longest block twice in a timing log. All other blocks were shorter. Which pair of reported measures will be affected?",
        ["Mean duration rises; the maximum stays the same.", "A duplicate above the original mean raises the average without creating a new maximum."],
        ["Mean duration stays the same; the maximum rises.", "Duplicating the maximum does not increase its value."],
        ["Mean duration falls; the maximum stays the same.", "Adding the longest observation raises the mean."],
        ["Mean duration rises; the maximum also rises.", "Only the frequency of the longest duration changes."]),
      q('e2-w10-dysphagia-phases', 'Week 10 Dysphagia, instrumental assessment; October 30 lecture', "A bedside endoscopic report describes pooled secretions before the first bolus. A draft conclusion attributes them to poor chewing of that bolus. Which timestamp would most clearly expose the error?",
        ["The pooling was visible before food was introduced.", "An observation that predates the trial cannot have been caused by chewing that trial’s bolus."],
        ["The clinician reviewed the recording later that afternoon.", "Review time does not determine physiological sequence."],
        ["The endoscope was removed after the final trial.", "Removal time does not explain the earlier pooling."],
        ["A caregiver interview followed the examination.", "Interview timing cannot establish when secretions accumulated."]),
      q('e2-w12-differential', 'Week 12, slides 24–28 and 35–38', "Two report drafts disagree about whether a low listening score reflects receptive difficulty. The only new evidence is a second copy of that same score sheet. Which argument is LEAST defensible?",
        ["Two copies supply independent support for receptive impairment.", "Duplicating a record adds no new measurement."],
        ["A representative comprehension sample could resolve the disagreement.", "A new sample could test the competing interpretations."],
        ["The original administration conditions still warrant review.", "The second copy gives no new information about testing conditions."],
        ["The working interpretation should state what evidence is missing.", "The available evidence still has the original limitations."]),
      q('e2-w12-recommendations', 'Week 12, slides 18–21; November 20 debrief', "A team recorded message accuracy before and after teaching a student to repair misunderstandings. Accuracy stayed the same. Which new observation would still show an improvement in participation?",
        ["The student now finishes ordering lunch without a peer taking over.", "This shows increased participation and independence despite unchanged accuracy."],
        ["The student received the same expressive language score again.", "This is an unchanged test finding."],
        ["The student produced the same number of errors per minute.", "This confirms stable error frequency."],
        ["The student completed the same clinic task in the same amount of time.", "Neither the task nor the performance changed."]),
      q('e2-w12-coding', 'Week 12, slides 29–34', 'Two children received the same speech sound and language evaluation. Their working diagnoses differ. Which coding pattern is consistent with that information?',
        ['The same CPT code and different diagnosis codes', 'The service can be the same while each child’s condition differs.'],
        ['Different CPT codes because the diagnoses differ', 'The diagnosis alone does not determine the service performed.'],
        ['The same diagnosis code because the service matches', 'An evaluation procedure does not determine the disorder.'],
        ['A single CPT code used to identify both conditions', 'CPT identifies services rather than the clients’ diagnoses.']),
      q('e2-w12-integration', 'Week 12, slides 4–12; November 20 case discussion', "Two excerpts from a diagnostic report appear to conflict. In one the child “answered independently”; in the other the examiner supplied the first word of every response. What should the writer clarify before integrating the findings?",
        ["Which responses were spontaneous and which followed a cue", "The level of support changes what can be claimed about independent performance."],
        ["How the overall response count compares with the prior visit", "A total count does not separate cued from independent responses."],
        ["Which result the clinician recorded later in the report", "Report order does not establish that one result supersedes the other."],
        ["Which response the caregiver considers more typical", "The caregiver’s perspective adds context but cannot identify when the examiner cued the response."])
    ]
  };
  const orders = {
    A: [1,3,0,2,3,1,0,2,0,1,3,2,1,0,3],
    B: [2,0,1,3,0,2,1,3,2,1,0,3,0,2,1],
    C: [3,2,1,0,2,3,0,1,1,0,3,2,3,1,0]
  };
  const transferRevision = {A:[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14], B:[1, 3, 5, 6, 8, 9, 10, 11, 13, 14, 15], C:[3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 15]};
  const revised = {A:[2,4,7,9,14], B:[2,7,9,12], C:[2,4,6,9,12]};
  const forms = Object.entries(banks).map(([letter, rows]) => {
    const id = 'e2-final-' + letter.toLowerCase();
    const items = rows.map(({concept, loc, stem, choices}, index) => {
      const answer = orders[letter][index];
      const arranged = choices.slice(1);
      arranged.splice(answer, 0, choices[0]);
      const replacement = revised[letter].includes(index+1);
      const transfer = transferRevision[letter].includes(index+1);
      const itemId = id + '-mc-' + (index+1) + (transfer?'-r3':replacement?'-r2':'');
      return {id:itemId, type:'mc', version:transfer?'final-focus-20261201-v3':replacement||(letter==='B'&&index===4)?'final-20261201-v2':version, concept, stem, points:1, answer,
        options:arranged.map(pair => pair[0]), why:arranged.map(pair => pair[1]), explain:choices[0][1],
        evidence:[concept], src:[{s:'COMD 4756', loc}]};
    });
    const clinical = cases[letter];
    items.push({id:id+'-case'+(letter==='B'?'':'-r2'), type:'list', version:letter==='B'?version:'final-focus-20261201-v3', concept:'e2-w12-integration', responseKind:'clinical',
      stem:prompt, patient:clinical.patient, record:clinical.record, rubric:clinical.rubric.map((line,i)=>steps[i]+' · '+line), modelAnswer:clinical.model,
      explain:'Review your original response against all eight parts of the case. Other clinically supported wording can earn the same self-review credit.',
      evidence:['e2-w12-integration','e2-w12-differential','e2-w12-coding','e2-w12-recommendations'],
      src:[{s:'Original practice case',loc:'Week 12 activities A and B, prompts 1–8; November 20 case discussion'}]});
    return {id, title:'Final Mock '+letter, items};
  });
  window.DXFinalExam = {version, steps, study, forms};
})();
