/* Teaching groups for the December 1 review. The numbered targets refer to Kahoot Q/A. */
(function (L) {
  'use strict';
  const bank = L.finalReview;
  function pair(term, meaning) {
    return '<strong class="e2-term">' + term + '</strong> <span class="e2-definition">' + meaning + '</span>';
  }
  function check(label, explanation) {
    return '<aside class="reading-checkpoint"><b class="checkpoint-label">' + label + '</b><p>' + explanation + '</p></aside>';
  }
  function emphasis(number, words) {
    return '<mark class="e2-emphasis" data-emphasis-source="ARReview-' + number + '">' + words + '</mark>';
  }
  const groups = [
    {
      title: 'Communication approaches', numbers: [1,3,4,5,6],
      recap: 'Identify what the child listens to, what the child sees, and which language supplies the grammar.',
      noteSections: [
        {title:'When hand movements support speechreading', outline:[
          pair('Cued Speech', 'uses handshapes and positions to distinguish speech sounds that look alike on the lips.'),
          'The hand cue supplies phonemic information while the listener watches the speaker’s face.'
        ]},
        {title:'Listening and Spoken Language and simultaneous communication', outline:[
          pair('Listening and Spoken Language', 'emphasizes spoken language and use of amplified residual hearing. The review description also includes speechreading.'),
          {text:pair('Simultaneous communication', 'pairs spoken English with an English-based sign system.'), children:[
            'Watch the sequence of signs. The speaker signs the words in English order. Fingerspelling and natural gestures can also support the message.',
            check('What would you add?', 'Sutherland asked what was missing from the LSL description. The additional clue was '+emphasis(5,'English-based sign language system')+'.')
          ]}
        ]},
        {title:'ASL and bilingual/bicultural education', outline:[
          pair('American Sign Language', 'has its own grammatical structure. English word order is a clue to a different signing system.'),
          pair('Bilingual/bicultural education', 'introduces ASL as the first language and teaches English as a second language in written form.'),
          'The approach also gives the child access to Deaf culture through a primary signed language.'
        ]}
      ]
    },
    {
      title: 'Speech, language, and assessment', numbers:[7,8,9,10,12,13,16],
      recap:'First establish access to the task. Then decide whether the observed difficulty concerns a speech sound, sentence structure, word meaning, or conversational use.',
      noteSections:[
        {title:'Technology and the comparison group',outline:[
          {text:'Check the child’s hearing technology before interpreting a language assessment.',children:[
            'Sutherland also described a listening check before therapy, including the Ling Six sounds.',
            check('Before you interpret the score','If the device cuts out, the response may reflect what the child could hear during the test.')
          ]},
          pair('Normative sample','identifies the group against which performance is compared. A mainstreamed child using spoken language may be assessed relative to typical-hearing classmates.'),
          'Measures standardized on deaf children are also available. The purpose of the comparison helps determine which measure is appropriate.'
        ]},
        {title:'Three factors in language difficulty and common speech errors',outline:[
          'Keep age at onset, degree of hearing loss, and additional disabilities together. Sutherland cited about 40% of children with hearing loss as having an additional disability.',
          'The hearing aid manufacturer is the exception in the review question. The comparison assumes functioning, verified devices.',
          'For mild to moderate hearing loss, the review names affricates, fricatives, and consonant blends among the common production errors.'
        ]},
        {title:'Form, content, and use',outline:[
          pair('Form (syntax)', 'governs sentence structure. In “the cat was chased by the dog,” the dog performs the action. Reversing who chased whom changes the interpretation.'),
          pair('Content (semantics)', 'concerns meaning. Knowing the financial meaning of “bank” but missing the river meaning is a semantic difficulty.'),
          pair('Use (pragmatics)', 'includes initiating an exchange, taking turns, and repairing a communication breakdown.')
        ]}
      ]
    },
    {
      title:'School services, rights, and placement',numbers:[2,14,15,18,19,20,22],
      recap:'Use the question’s setting, the service the student needs, and the direction the student moves between classrooms to choose the answer.',
      noteSections:[
        {title:'School AR, eligibility, and parent participation',outline:[
          'AR services for eligible students are federally mandated in the school setting discussed in class.',
          pair('Louisiana Bulletin 1508','is the Pupil Appraisal Handbook. It sets state criteria for screening, evaluating, and determining eligibility.'),
          'Parents participate in IEP decisions. Sutherland emphasized giving advance notice and arranging meeting times that allow them to attend.',
          'Appropriate evaluation, procedural safeguards, and least restrictive environment are IDEA principles. The Kahoot’s exception is mandatory cochlear implantation.'
        ]},
        {title:'Selective mainstreaming and the resource room',outline:[
          pair('Selective mainstreaming','allows a student in a self-contained program to join general education for selected classes. Art and PE were the examples.'),
          pair('Resource room','provides targeted instruction outside the general classroom for part of the day. A deaf educator might help the student work through difficult science material.'),
          check('Which way is the student moving?','Joining peers for selected classes points to selective mainstreaming. Leaving a mainstream class for targeted help points to resource-room instruction.')
        ]},
        {title:'Accommodations at school and access in public',outline:[
          pair('Section 504','comes from the Rehabilitation Act of 1973. A school plan can provide access through accommodations even when specialized instruction is unnecessary.'),
          pair('ADA Title III','covers places of public accommodation. The PDF names hotels, restaurants, movie theaters, and doctors’ offices.')
        ]}
      ]
    },
    {
      title:'IFSP, IEP, and IDEA age ranges',numbers:[11,17,21,23,28,35],
      recap:'Identify the child’s age, choose the plan, and read the verb before choosing an interval.',
      noteSections:[
        {title:'Birth through two and ages three through 21',outline:[
          pair('IDEA Part C','provides early intervention for infants and toddlers from birth through age two and their families.'),
          pair('IDEA Part B','covers special education and related services for eligible children ages three through 21.'),
          'Sutherland followed the Part C question by asking which ages Part B covers. That distinction appears again in Kahoot 35.'
        ]},
        {title:'The family plan and the school-age plan',outline:[
          pair('Individualized Family Service Plan (IFSP)','addresses early intervention for the young child and family together. Family priorities are part of planning.'),
          pair('Individualized Education Program (IEP)','addresses the student’s educational needs. The six-year-old in the review question has an IEP.')
        ]},
        {title:'Review versus formal reevaluation',outline:[
          {text:'For the IFSP, Sutherland described a plan review every six months and formal evaluation annually.',children:[
            'The team reviews progress and decides whether to change the plan. Formal evaluation involves assessing the child’s current abilities.',
            check('Read the verb',emphasis(21,'Review is different from having an evaluation.')+' Six months answers the IFSP review question.')
          ]},
          'For the IEP, the class comparison was annual review and reevaluation at least every three years. The six-year-old question asks for the minimum reevaluation frequency.'
        ]}
      ]
    },
    {
      title:'Deaf culture, history, and advocacy',numbers:[24,25,26,27,29,30],
      recap:'Connect each name or date with what it represents: a cultural identity, a school, a movement, or community leadership.',
      noteSections:[
        {title:'Identity, labels, and visibility',outline:[
          pair('Capital-D Deaf','refers to cultural identity and community membership. Lowercase deaf describes hearing status in the review distinction.'),
          'The review’s preferred labels are Deaf and hard of hearing. Sutherland discussed older terms such as hearing handicapped.',
          'The term Deaf culture became popular in the 1980s. Sutherland connected Deaf President Now with the visibility of that identity.'
        ]},
        {title:'Educational history and Deaf leadership',outline:[
          'The first formal U.S. school for deaf students was in Connecticut. Sutherland’s follow-up named Gallaudet University as the liberal arts institution in Washington, D.C.',
          pair('National Association of the Deaf (NAD)','was founded in 1880 by Deaf people. Deaf individuals have led the organization and are the people it serves.'),
          check('Match the institution to the clue','“First formal school” calls for Connecticut. “Liberal arts college in Washington, D.C.” calls for Gallaudet.')
        ]},
        {title:'The early cochlear implant debate',outline:[
          'Many in the Deaf community feared that wider use of cochlear implants would threaten Deaf culture and language in the early 1990s.',
          'The review asks why members of the community objected at that time. Their concern centered on the continuity of a language and way of life.'
        ]}
      ]
    },
    {
      title:'Psychosocial effects and counseling',numbers:[31,32,33,34,36,37,38],
      recap:'Identify what the child or family is experiencing, then distinguish an information need from an emotional or social concern.',
      noteSections:[
        {title:'Understanding speech, feelings, and peers',outline:[
          'The consequence emphasized in class was difficulty perceiving other people’s words. Hearing a voice and understanding its spoken message are distinct tasks.',
          pair('Affective vocabulary','includes the words and phrases people use to describe feelings. Limited access to incidental conversations can make it harder to name emotions and recognize them in others.'),
          'A teenager who previously wore hearing aids consistently may begin avoiding them to fit in with peers. The social change matters when counseling the teen.'
        ]},
        {title:'Grief, adaptation, and trust',outline:[
          pair('Healthy acceptance/adaptation','is the final stage on the course’s Kübler-Ross slide. Sutherland emphasized that families can revisit earlier feelings.'),
          check('Listen to the parent','“You shouldn’t feel that way” can invalidate the feeling and damage trust. Give the parent room to describe the experience.')
        ]},
        {title:'Counseling purpose and the family’s role',outline:[
          pair('Content counseling','provides information. Explaining the audiogram, comparing devices, or discussing communication options are examples.'),
          pair('Personal adjustment counseling','helps families process the emotional impact of the child’s hearing loss.'),
          pair('Family-centered care','brings the family’s priorities into shared decisions. Ask which goal would make a difference in daily life.')
        ]}
      ]
    }
  ];
  const ordinary = L.exam3.pool().filter(i => i.reviewType !== 'kahoot');
  groups.forEach((g, i) => {
    g.id = 'topic-' + (i + 1);
    const questions = g.numbers.map(n => bank.items[n - 1]);
    g.concepts = [...new Set(questions.map(q => q.c))];
    g.topics = [...new Set(questions.map(q => q.topic))];
    g.sources = [...new Set(g.numbers.flatMap(n => bank.kahoot[n - 1].s)), ...g.numbers.map(n => 'ARReview-' + n)];
    const practice = ordinary.filter(q => g.concepts.includes(q.c)).map(q => q.id);
    // Space the classroom prompts throughout the fixed section coverage set.
    const boundary = index => Math.floor(practice.length * index / questions.length);
    g.coverageItems = questions.flatMap((q, index) =>
      practice.slice(boundary(index), boundary(index + 1)).concat(q.id));
  });
  bank.focus = {groups, coverageItems:[...new Set(groups.flatMap(g => g.coverageItems))]};
})(globalThis.L);
