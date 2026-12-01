(function () {
  const topic = L.EXAM3_DATA.topics.find(t => t.id === 'language-intervention');
  topic.relatedFilm = 'implant-case';
  L.EXAM3_FILMS[topic.relatedFilm] = {
  "title": "Total Communication cochlear implant case",
  "captionLine": 82,
  "path": "assets/exam3/language/films/implant-case",
  "text": "Picture a child who uses cochlear implants, spoken English, and signs. During a listening check, the child raises a hand when a sound begins. That tells us the sound was detected. To check identification, ask the child which sound it was.\n\nNow move from the clinic to the classroom. In quiet, the child follows a conversation. When several people speak at once, the caregiver notices missed words. Record both settings. The caregiver describes everyday listening that a clinic check can miss.\n\nSuppose the child says four out of five target consonants correctly. That gives eighty percent consonants correct in this example. If a listener understands the whole message with gestures, record the gestures too. Understanding the message and producing each consonant are different outcomes.\n\nFinally, look at the goal. It calls for eighty percent accuracy with minimal cues across three sessions. One strong session is encouraging. Track the cue level and the remaining sessions before calling the goal mastered.",
  "chapters": [
    [
      0,
      "Detection and identification"
    ],
    [
      16.02,
      "Listening across settings"
    ],
    [
      31.56,
      "Two measures of speech"
    ],
    [
      47.82004166666667,
      "When does a goal count as mastered?"
    ]
  ],
  "visualNote": "Fictional teaching example based on the assessment and goal-tracking methods in the course cochlear implant presentation, slides 9–19. Numbers and examples in the film are illustrative.",
  "reviewLabel": "Synthetic narration with synchronized English captions."
};
  const section = {
    title: 'Worked case · Total Communication and cochlear implants',
    concepts: ['e3-ls-therapy'], sources: ['ARLS-9', 'ARLS-41', 'ARLS-42'],
    points: [
      'In this fictional Total Communication example, the child uses cochlear implants, spoken English, and signs. The course case presentation illustrates caregiver report (slide 9), speech samples (slides 11 and 15), listening checks (slide 16), and cue-dependent goals (slides 18–19).',
      '<strong class="e2-term">Detection</strong> <span class="e2-definition">means noticing that a sound occurred.</span> To establish identification, the child must indicate which sound occurred.',
      'A caregiver can describe how background talk changes everyday listening. Record the communication supports used when interpreting an intelligibility judgment.',
      '<strong class="e2-term">Percentage of consonants correct</strong> <span class="e2-definition">compares correct consonants with all target consonants in the sample.</span> In this fictional example, four of five gives 80%.',
      '<aside class="reading-checkpoint"><strong class="checkpoint-label">Check your understanding</strong><p>The child meets the accuracy and cue conditions once. If the goal requires three sessions, two more qualifying sessions are needed.</p></aside>',
      '<a class="btn" href="#exam3/topic/language-intervention/film-implant-case">Watch the worked case</a>'
    ]
  };
  const [context, detection, listening, production, checkpoint, watch] = section.points;
  section.outline = [context, {text:detection, children:[listening]}, {text:production, children:[checkpoint]}, watch];
  topic.sections.push(section);
})();
