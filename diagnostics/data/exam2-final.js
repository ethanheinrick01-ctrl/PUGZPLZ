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
      q('e2-association', 'Week 9, Chapter 5, slides 2–15', "Two siblings have the same syndrome. The older child has hearing loss. The younger child sometimes misses spoken directions. Which inference is NOT supported?",
        ["The younger child’s difficulty has the same cause as the older child’s.", "A shared syndrome and a sibling’s hearing result cannot establish the younger child’s hearing status or the cause of missed directions."],
        ["The older child’s hearing history belongs in the family interview.", "It is relevant family information when investigating communication concerns."],
        ["The missed directions warrant questions about the younger child’s listening.", "The observation identifies a difficulty that needs individual follow-up."],
        ["Current hearing findings would help interpret the younger child’s responses.", "They would provide evidence about this child’s auditory access."]),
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
      q('e2-w12-integration', article, "One family reports unchanged choking after supraglottoplasty. Which statement about that observation fits the assigned study?",
        ["An individual rating can stay the same as the group’s ratings improve.", "The paper found improvement in caregiver-reported swallowing across the group. It did not establish improvement in every child."],
        ["An unchanged rating contradicts the improvement reported for the group.", "A group result can include individual families who report no change."],
        ["The unchanged rating establishes that breathing during feeds also stayed the same.", "Choking and breathing concerns were rated separately."],
        ["The group finding justifies recording improvement for this child.", "The child’s own rating is the evidence for the individual record."]),
      q('e2-w10-dysphagia-phases', 'Week 10 Dysphagia, slide 3; October 28 lecture', "A video begins as chewing ends. It shows the tongue propel the bolus, the bolus enter the pharynx, and then the bolus enter the esophagus. Which interval is NOT measurable from this recording?",
        ["Time spent forming the bolus", "Preparation began before the recording started."],
        ["Time from posterior tongue propulsion to pharyngeal entry", "The start of propulsion and entry into the pharynx are both visible."],
        ["Time from pharyngeal entry to esophageal entry", "Both points marking this interval appear on the recording."],
        ["Time between the end of chewing and the start of propulsion", "The recording begins at the first event and includes the second."]),
      q('e2-w10-fluency-sampling', 'Week 10 Fluency, slides 6–8; November 2 lecture', "A school speech recording starts just after a student finishes introducing herself. She says introductions are the hardest part of speaking. Which conclusion is LEAST defensible?",
        ["The recording establishes how fluently she introduces herself.", "The target situation was omitted."],
        ["The recording can describe disfluencies in the segment captured.", "The recorded interval remains available for analysis."],
        ["Another sample should include the opening exchange.", "That would address the missing part of the speaking situation."],
        ["Her description helps identify a context worth sampling.", "Self-report can guide collection of representative speech."]),
      q('e2-w11-valve-airflow', 'Week 11 Speaking Valves, slides 4–7', "During a model demonstration, the valve opens on inhalation but leaks outward on exhalation. Which prediction is NOT consistent with that leak?",
        ["All exhaled air is redirected through the upper airway.", "If some air exits through the valve, that portion is unavailable for upper-airway airflow."],
        ["Some exhaled air escapes at the tube opening.", "Outward leakage provides this second exit."],
        ["Less exhaled air is available to pass the vocal folds at the same lung output.", "Diverting part of a fixed expired volume leaves less for the upper-airway route."],
        ["Air can still enter the tube on the next inhalation.", "The stated fault concerns closure on exhalation. Opening on inhalation is preserved."]),
      q('e2-w11-resonance-profile', 'Week 11 Resonance, slides 7–10; November 11 discussion of structural and learned errors', "A placement cue eliminates nasal turbulence on /s/. Vowels still sound hypernasal. Which interpretation best fits the change?",
        ["A learned consonant pattern may coexist with a separate resonance problem.", "The cue changed one consonant behavior while the abnormal vowel resonance persisted. Assess the remaining finding separately."],
        ["A learned consonant pattern accounts for both findings.", "The vowel finding persisted when the consonant production changed."],
        ["The response to the cue confirms adequate closure across speech sounds.", "Success on one sound cannot establish closure across the whole sample."],
        ["The persistent vowel finding establishes a structural cause for the original /s/.", "A structural conclusion about the consonant does not follow from the vowel finding or the cue response."]),
      q('e2-scales', 'Week 9, Chapter 14, slides 18–19', "A patient’s eye-opening response improves after TBI. The family asks whether he can now manage everyday decisions independently. Which finding would best answer their question?",
        ["His level of assistance during everyday decisions", "This measures the function the family is asking about."],
        ["His best eye-opening response during the morning exam", "This describes arousal during the examination."],
        ["His best motor response to a command", "This contributes to the assessment of responsiveness."],
        ["His total Glasgow Coma Scale score over the past day", "The score tracks responsiveness rather than independent decision-making."]),
      q('e2-w10-fluency-measures', 'Week 10 Fluency, measurement slides; Shipley and McAfee, chapter 12', "A fluency log reports 6% repetitions in a 350-word sample. Seven of the events labeled repetitions were actually prolongations. With the word count unchanged, what is the corrected repetition index?",
        ["4%", "Twenty-one repetitions were originally counted. Fourteen remain, and 14 divided by 350 is 4%."],
        ["2%", "Seven removed events account for two percentage points, not the remaining index."],
        ["6%", "The word denominator stays fixed but the repetition count changes."],
        ["8%", "Adding rather than subtracting the reclassified events gives this value."]),
      q('e2-w12-integration', 'Week 12, slides 4–12', "A child names the characters and describes each action in a story. Listeners can identify what happened but cannot explain why the final action occurred. Which feature is LEAST evident in the retell?",
        ["A causal link between events", "Listeners could identify the actions but could not recover the reason for the final action."],
        ["Identification of the characters", "The child explicitly named the characters."],
        ["Description of the individual actions", "The child described the actions well enough for listeners to identify them."],
        ["Communication of what happened in the story", "The listeners correctly identified what occurred. Their difficulty concerned the relationship between events."]),
      q('e2-w12-differential', 'Week 12, slides 13–17, 35–38', 'A child performed poorly on spoken directions in one noisy session and well on equivalent directions in a quiet session. Which conclusion is LEAST justified?',
        ['The first score establishes a receptive disorder.', 'A single discrepant result cannot settle the diagnosis.'],
        ['Listening conditions may have affected performance.', 'The conditions differed and could contribute to the discrepancy.'],
        ['A classroom observation could clarify daily difficulty.', 'Classroom evidence addresses the functional question.'],
        ['Both observations belong in the interpretation.', 'The disagreement itself is useful evidence.']),
      q('e2-w12-coding', 'Week 12, slides 29–34', "A child receives a combined speech and language evaluation on Monday and individual communication therapy on Friday. The diagnosis is the same. Which coding decision is NOT justified?",
        ["Carry Monday’s evaluation procedure code over to Friday’s treatment.", "The service changed. The evaluation procedure does not describe the treatment delivered."],
        ["Retain the supported diagnosis code for both visits.", "The same underlying disorder is documented at both encounters."],
        ["Report the combined evaluation as Monday’s service.", "Monday’s code should identify the evaluation that actually took place."],
        ["Use the individual treatment procedure code for Friday.", "Friday’s service is individual treatment, as documented."]),
      q('e2-w12-recommendations', 'Week 12, slides 18–21, 38', "A partner in a barrier game sees two boys, one holding an umbrella and one carrying a ball. A child says, “Give me the one with him.” The partner asks, “Which boy?” Which response best repairs the message?",
        ["“The boy holding the umbrella.”", "This supplies an identifying detail that distinguishes the intended picture."],
        ["“Listen carefully. I mean the boy.”", "Calling attention to the message leaves the referent ambiguous."],
        ["“I said the one with him in it.”", "This repeats the same ambiguous reference in a longer sentence."],
        ["“The one I told you about first.”", "The original message never established which boy the child meant."])
    ],
    B: [
      q('e2-sample', 'Week 8, slides 16–18', "An examiner asks twelve yes/no questions and gets twelve one-word answers. The sample supports all of the following conclusions EXCEPT which one?",
        ["The child typically uses one-word messages with peers.", "The constrained exchange cannot establish how the child speaks with another partner."],
        ["The examiner provided few opportunities to elaborate.", "Closed questions can be answered briefly."],
        ["The responses fit the demands of these questions.", "A single word is sufficient to answer a yes/no question."],
        ["Longer conversational turns still need to be sampled.", "This interaction did not elicit them."]),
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
      q('e2-w12-integration', article, "Which follow-up measure would test whether the greater satisfaction with intake reported in the assigned article corresponded to a change in calories consumed?",
        ["Compare measured energy intake before and after surgery.", "A paired measure of energy consumed can address the calorie question directly."],
        ["Compare caregivers’ satisfaction ratings across the two visits.", "That repeats the perception measure without quantifying energy."],
        ["Compare the time spent feeding at the two visits.", "Duration can change even when energy intake stays the same."],
        ["Compare the number of feedings per day at the two visits.", "Frequency alone does not give the energy consumed per feeding."]),
      q('e2-w10-dysphagia-phases', 'Week 10 Dysphagia, slide 21; Shipley & McAfee, chapter 16, aspiration and videofluoroscopic assessment', "Fluoroscopy shows a bolus clear the mouth and pass through the pharynx. Material left in the pharynx then moves below the vocal folds as the airway reopens. Which event is shown?",
        ["Aspiration after the swallow", "Material from pharyngeal residue passes below the vocal folds after the swallow."],
        ["Aspiration before the swallow", "This would require airway entry before the pharyngeal swallow began."],
        ["Penetration without aspiration", "The material went below the vocal folds, beyond the boundary for penetration alone."],
        ["Pharyngeal residue without airway invasion", "Residue was present, but some of it subsequently entered the airway."]),
      q('e2-w10-fluency-impact', 'Week 10 Fluency, speaker impact and avoidance; November 2 discussion', "A teen orders the same food every day to avoid a difficult word. Which inference is LEAST justified by the small number of blocks heard at lunch?",
        ["Stuttering has little influence on the teen’s choices.", "Anticipated difficulty has already changed what the teen orders."],
        ["The spoken sample leaves out words the teen chose to avoid.", "Avoidance changes the words available for observation."],
        ["A self-report could reveal effects the listener missed.", "Speaker impact may be invisible in an overt behavior count."],
        ["The observed frequency applies to the words actually spoken.", "The count describes the recorded sample."]),
      q('e2-w11-valve-evaluation', 'Week 11 Speaking Valves, evaluation panels, slides 5–7', "A patient is alert, has a baseline oxygen reading within the team’s target, and inhales comfortably through the open tracheostomy tube. Which additional finding most directly addresses readiness for redirected airflow?",
        ["The upper airway permits comfortable exhalation.", "The valve redirects exhaled air. The team must establish that the upper-airway route is available."],
        ["The patient follows a one-step direction consistently.", "Participation supports the evaluation but does not establish expiratory patency."],
        ["Breathing effort is stable while the open tube is in use.", "This documents baseline tolerance with the existing route."],
        ["The patient manages oral secretions at baseline.", "Secretion management informs readiness but does not demonstrate upper-airway exhalation."]),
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
      q('e2-w12-differential', 'Week 12, slides 13–17; November 20 activity B', "A child produces some words differently across repetitions. Each additional finding supports investigation of speech motor planning EXCEPT which one?",
        ["Predictable substitutions that follow the same sound rule across words.", "A stable rule-governed pattern supports a phonological explanation for those errors. It can coexist with a motor concern."],
        ["Disrupted movement between syllables as word length increases.", "Difficulty sequencing movements supports investigation of motor planning."],
        ["Unexpected changes in stress on repeated multisyllabic words.", "Inappropriate prosody is relevant to the motor-planning hypothesis."],
        ["Inconsistent vowel errors across productions of familiar words.", "Vowel variability adds evidence of inconsistency beyond a stable substitution rule."]),
      q('e2-w12-integration', 'Week 12, slides 4–12 and 38', "A clinician and teacher both rate the same classroom recording. Which additional sample would best establish whether the observed word-finding pattern occurs in another setting?",
        ["A home conversation about an unfamiliar event", "This adds independent communication evidence from another setting."],
        ["A second conversation during the same classroom activity", "It samples another exchange but leaves the setting unchanged."],
        ["A new classroom recording rated by the caregiver", "The observer changes, but the interaction still took place in the classroom."],
        ["A second transcription of the original classroom conversation", "A new transcription adds no new interaction or setting."]),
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
      q('e2-methods', 'Week 8, slides 9–11; October 16 lecture', "The referral concerns a student’s ability to follow group discussion. Which observation would add the LEAST to what an average single-word vocabulary score already tells you?",
        ["Accuracy on a second comparable picture-vocabulary task", "This mainly repeats the single-word construct and leaves group discussion unsampled."],
        ["Responses when classmates shift topics during group work", "These sample tracking a changing discussion."],
        ["Ability to clarify which classmate a speaker is referring to", "This probes reference tracking in the interaction."],
        ["Contributions after two classmates offer different explanations", "These show whether the student can follow and connect turns."]),
      q('e2-dementia', 'Week 9, Chapter 14, slides 21–24', "An older adult has word-finding difficulties. Which observation is LEAST informative about whether the difficulty developed gradually or abruptly?",
        ["The length of the longest pause on today’s naming task", "A current pause does not establish a timeline."],
        ["A spouse first noticed a sudden change during a specific meal", "This anchors a possible abrupt onset."],
        ["Family messages document increasing breakdowns across two years", "Dated examples provide evidence about progression."],
        ["Prior records describe communication before a known medical event", "The earlier baseline allows comparison across the event."]),
      q('e2-hearing', 'Week 9, Chapter 5, hearing and craniofacial associations; Week 8, slide 2', "A typical audiogram predates a child’s recurrent ear infections. The teacher now reports inconsistent responses to spoken instructions. Which conclusion is LEAST supported?",
        ["The earlier thresholds establish the child’s present hearing status.", "The thresholds were measured before the intervening ear history."],
        ["The audiogram provides a baseline for comparison.", "It documents an individual finding at a known earlier time."],
        ["Current hearing evidence would help interpret the teacher’s report.", "Access to the signal matters when assessing a response to speech."],
        ["The ear history warrants follow-up during assessment planning.", "It raises a question without establishing the cause of the classroom behavior."]),
      q('e2-pfd-mednutrition', 'Week 10 PFD, slide 9 and medical/nutrition sections', "A feeding summary reports a steady weight curve. The writer removes the nutritional domain from the assessment plan. Which finding would most directly challenge that edit?",
        ["A dietary analysis identifies inadequate intake of a specific nutrient.", "Adequate weight gain does not establish nutritional adequacy for every nutrient."],
        ["The child prefers the same plate at each meal.", "Plate preference by itself does not document nutritional dysfunction."],
        ["The child needs a cue to move food to the side for chewing.", "That observation directly concerns feeding skill."],
        ["The child protests when a second helping is offered.", "A mealtime response alone does not establish nutrient intake."]),
      q('e2-w12-integration', article, "After supraglottoplasty a caregiver reports easier breathing at meals, but a swallow study still shows airway invasion. Which interpretation best reconciles the findings?",
        ["The family noticed a symptom change while airway invasion remains documented.", "Everyday breathing concerns and instrumental airway findings describe different outcomes and can coexist."],
        ["The improved breathing report establishes that airway invasion has resolved.", "Caregiver observation does not override a current instrumental finding."],
        ["The airway finding establishes that breathing at meals could not have improved.", "An instrumental result does not invalidate a change in an everyday symptom."],
        ["The two findings indicate opposite changes in the same measured outcome.", "The caregiver report and the swallow study measured different aspects of feeding."]),
      q('e2-w10-dysphagia-adult', 'Week 10 Dysphagia, adult clinical and instrumental assessment; October 30 lecture', "An intake form automatically records “aspiration absent” whenever a bedside examiner leaves the cough box blank. Which replacement most accurately reflects what that blank can establish?",
        ["Cough status undocumented; aspiration status unresolved", "A blank does not establish the absence of cough. Even confirmed absence of cough would not rule out aspiration."],
        ["Cough absent; aspiration unlikely on all consistencies", "The form records neither an explicit negative finding nor trials across all consistencies."],
        ["Silent aspiration present; no cough documented", "Silence in the chart cannot establish airway invasion."],
        ["Airway protection intact throughout the observed meal", "A missing observation does not establish airway protection."]),
      q('e2-w10-fluency-profile', 'Week 10 Fluency, slides 3, 7 and 11; November 2 lecture', "Two speakers have the same average speaking rate. One becomes hard to understand during brief, irregular bursts. Which comparison would best test whether the bursts account for that difference?",
        ["Compare rate and intelligibility within and between bursts.", "This preserves local changes in rate and allows the examiner to test whether clarity changes at the same points."],
        ["Compare total syllables per minute across the full recordings.", "This repeats the overall measure that concealed the local difference."],
        ["Compare the two speakers’ average duration of silent blocks.", "Block duration addresses a different fluency feature and does not measure the rate of syllables within a burst."],
        ["Compare the proportion of words repeated across the recordings.", "Repetition frequency does not show whether accelerated segments coincide with reduced clarity."]),
      q('e2-w11-resonance-profile', 'Week 11 Resonance, perceptual assessment; November 11 discussion', "A child’s /m/ and /n/ sound unusually oral. Which comparison most directly tests the suspected resonance difference?",
        ["Nasal consonants paired with oral stops at the same places of articulation", "Comparing /m/ with /b/ and /n/ with /d/ helps the listener attend to the nasal–oral contrast."],
        ["Oral stops paired with other oral stops at different places", "The comparison changes oral placement while omitting the nasal targets."],
        ["Voiced oral stops paired with their voiceless counterparts", "This isolates voicing rather than the affected nasal–oral distinction."],
        ["Sustained oral vowels produced at high and low pitches", "The comparison varies pitch and does not sample the consonants in the referral."]),
      q('e2-w11-valve-evaluation', 'Week 11 Speaking Valves, supervised trial and documentation panels', "A patient voices a short phrase during a supervised speaking-valve trial. Which entry provides the LEAST evidence about respiratory tolerance?",
        ["Consonant accuracy within the spoken phrase", "This addresses articulation. It does not establish comfortable exhalation or respiratory stability."],
        ["Breathing effort observed throughout the trial", "Increased effort can signal difficulty tolerating the trial."],
        ["Comfort while exhaling through the upper airway", "Exhalation is central to valve tolerance."],
        ["Oxygenation compared with the pretrial baseline", "Changes contribute to judging the respiratory response alongside other observations."]),
      q('e2-w10-fluency-measures', 'Week 10 Fluency, measurement slides; Shipley and McAfee, chapter 12', "A scorer counts the longest block twice. Every other block was shorter. Which change to the duration summary follows from this error?",
        ["Higher mean, same maximum", "Adding a value above the original mean raises the mean. The longest observed duration is unchanged."],
        ["Same mean, higher maximum", "A duplicate of the maximum is still the same value."],
        ["Lower mean, same maximum", "Adding the longest observation cannot lower the mean."],
        ["Higher mean, higher maximum", "The mean rises, but the duplicate creates no new longest duration."]),
      q('e2-w10-dysphagia-phases', 'Week 10 Dysphagia, instrumental assessment; October 30 lecture', "Before an endoscopic swallow trial, clear secretions are visible. After a dyed purée trial, dyed material remains in the pharynx. Which chart entry is NOT supported?",
        ["Both observations show residue from the purée.", "The pretrial material was present before the purée was offered."],
        ["Secretions were visible before the bolus trial.", "This preserves the baseline observation."],
        ["Material from the purée remained after the swallow.", "The post-trial observation identifies dyed bolus material in the pharynx."],
        ["The pretrial and post-trial observations describe different material.", "The timing and appearance separate the two observations."]),
      q('e2-w12-differential', 'Week 12, slides 24–28 and 35–38', "A child scored poorly when required to explain the meaning of spoken sentences. Without having to speak, the child accurately matches new sentences of equal complexity to pictures. Which conclusion is LEAST defensible?",
        ["The first task established a comprehension deficit independent of expression.", "The first response required spoken formulation. Performance changed when that demand was removed."],
        ["The response format may explain part of the discrepancy.", "The two tasks differ in how the child shows understanding."],
        ["Comprehension deserves assessment with more than one response format.", "The contrasting evidence warrants a clearer estimate of understanding."],
        ["Spoken formulation remains relevant to the working differential.", "Producing the explanation was a demand unique to the difficult task."]),
      q('e2-w12-recommendations', 'Week 12, slides 18–21; November 20 debrief', "A student is learning to repair misunderstood messages at lunch. Which follow-up finding measures participation most directly?",
        ["The student now completes lunch orders without a peer taking over.", "It captures independence during the everyday activity that prompted the goal."],
        ["The student names the pictured foods more accurately in treatment.", "This is performance on a naming task."],
        ["The student uses longer sentences in a structured ordering script.", "This is a change in language form under structured conditions."],
        ["The student repeats a model clarification with fewer clinician cues.", "This measures acquisition of the repair response during supported practice."]),
      q('e2-w12-coding', 'Week 12, slides 29–34', 'Two children received the same speech sound and language evaluation. Their working diagnoses differ. Which coding pattern is consistent with that information?',
        ['The same CPT code and different diagnosis codes', 'The service can be the same while each child’s condition differs.'],
        ['Different CPT codes because the diagnoses differ', 'The diagnosis alone does not determine the service performed.'],
        ['The same diagnosis code because the service matches', 'An evaluation procedure does not determine the disorder.'],
        ['A single CPT code used to identify both conditions', 'CPT identifies services rather than the clients’ diagnoses.']),
      q('e2-w12-integration', 'Week 12, slides 4–12; November 20 case discussion', "A child completes two of six sentences independently. A first-word cue elicits three additional completions. Which report statement does NOT preserve the distinction between independent and cued performance?",
        ["The child independently formulated five of the six sentences.", "Five is the combined count. Only two were independent."],
        ["The child completed two sentences before receiving any cues.", "This preserves the independent baseline."],
        ["Three additional sentences were completed after a first-word cue.", "This attributes the additional responses to the supported condition."],
        ["Five sentences were completed across both conditions.", "This is the total when independent and cued responses are combined."])
    ]
  };
  const orders = {
    A: [1,3,0,2,3,1,0,2,0,1,3,2,1,0,3],
    B: [2,0,1,3,0,2,1,3,2,1,0,3,0,2,1],
    C: [3,2,1,0,2,3,0,1,1,0,3,2,3,1,0]
  };
  const transferRevision = {A:[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14], B:[1, 3, 5, 6, 8, 9, 10, 11, 13, 14, 15], C:[3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 15]};
  const revised = {A:[2,4,7,9,14], B:[2,7,9,12], C:[2,4,6,9,12]};
  const dnaEdits = {A:[2, 5, 6, 8, 9, 10, 12, 14, 15], B:[1, 5, 6, 8, 12, 13], C:[1, 3, 5, 7, 8, 10, 11, 12, 13, 15]};
  const newTasks = {A:[5, 8, 9, 14, 15], B:[5, 6], C:[5, 7, 12, 15]};
  // Stable question identities belong to the authored rows. Fixed presentation sequences
  // vary the topic order between forms and apply equally to print and new attempts.
  const presentation = {
    B:[4, 10, 2, 13, 8, 1, 5, 12, 14, 7, 6, 15, 3, 9, 11],
    C:[12, 4, 8, 2, 15, 10, 9, 3, 13, 5, 14, 6, 1, 11, 7]
  };
  const forms = Object.entries(banks).map(([letter, rows]) => {
    const id = 'e2-final-' + letter.toLowerCase();
    const authored = rows.map(({concept, loc, stem, choices}, index) => {
      const answer = orders[letter][index];
      const arranged = choices.slice(1);
      arranged.splice(answer, 0, choices[0]);
      const replacement = revised[letter].includes(index+1);
      const transfer = transferRevision[letter].includes(index+1);
      const newTask = newTasks[letter].includes(index+1);
      const oldSuffix = transfer ? '-r3' : replacement ? '-r2' : '';
      const oldVersion = replacement || (letter==='B' && index===4) ? 'final-20261201-v2' : version;
      const previousVersion = transfer ? 'final-focus-20261201-v3' : oldVersion;
      const itemId = id + '-mc-' + (index+1) + (newTask ? '-r4' : oldSuffix);
      const itemVersion = dnaEdits[letter].includes(index+1) ? 'final-dna-20261201-v4' : previousVersion;
      return {id:itemId, type:'mc', version:itemVersion, concept, stem, points:1, answer,
        options:arranged.map(pair => pair[0]), why:arranged.map(pair => pair[1]), explain:choices[0][1],
        evidence:loc===article?['e2-focus-article-source',concept]:[concept], src:[{s:'COMD 4756', loc}]};
    });
    const items = presentation[letter] ? presentation[letter].map(number => authored[number-1]) : authored;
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
