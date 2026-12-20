// S+ English Academy — C2 Proficiency & Executive Rhetoric (32 Units, 128 Rules)
// 8 Grammar, 8 Vocabulary, 8 Pronunciation, 8 Idioms & Rhetoric

const C2_TOPIC_SPECS = [
  // Grammar (8)
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 1 · Mixed Conditionals & Counterfactual Nuance", formula: "Had + S + V3, S + would + V1 (now)", s1: "Had we finalized the contract earlier, we would be launching today.", s2: "If she hadn't trained in London, she wouldn't lead the division now.", q: "Had they invested in QA, the release ___ stable today.", opts: "would be | would have been | was | is", ans: "would be" },
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 2 · Mandative Subjunctive & Formal Proposals", formula: "insist / demand / propose + that + S + bare infinitive", s1: "The board insisted that the auditor review every invoice.", s2: "It is imperative that each delegate submit credentials by noon.", q: "The committee recommended that the policy ___ revised immediately.", opts: "be | is | was | being", ans: "be" },
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 3 · Negative & Restrictive Inversion", formula: "Seldom / Never / Not only + Aux + S + V", s1: "Never have I witnessed such poise during a crisis briefing.", s2: "Not until the final quarter did revenue surpass projections.", q: "Seldom ___ such unanimous agreement among stakeholders.", opts: "have we seen | we have seen | we saw | did we saw", ans: "have we seen" },
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 4 · Wh-Clefts & Emphatic Fronting", formula: "What + S + V + is/was + Focus", s1: "What distinguishes great leaders is calm clarity under pressure.", s2: "All we ask is that timelines remain transparent.", q: "___ most in negotiations is active listening.", opts: "What matters | That matters | Which matters | It matters", ans: "What matters" },
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 5 · Reduced Participle & Absolute Clauses", formula: "Having + V3 / Faced with + NP, Main Clause", s1: "Having weighed every alternative, the panel endorsed the merger.", s2: "Weather permitting, the keynote will be held outdoors.", q: "___ the audit ahead of schedule, the team briefed the CEO.", opts: "Having completed | Have completed | Completed | Completing to", ans: "Having completed" },
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 6 · Ellipsis & Nominal Substitution", formula: "do so / neither / nor / so + Aux + S", s1: "They promised to publish the metrics, and they have done so.", s2: "He declined to comment, as did several senior advisors.", q: "We expected the pilot to scale rapidly, and indeed it ___.", opts: "did | has done so | was | does so", ans: "did" },
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 7 · Academic & Diplomatic Hedging", formula: "appear to / tend to / insofar as / arguably", s1: "Early indicators suggest the reform may curb attrition.", s2: "The proposal is viable insofar as funding remains predictable.", q: "The findings ___ a correlation between sleep and recall.", opts: "appear to indicate | prove beyond doubt | must force | are always", ans: "appear to indicate" },
  { track: "Grammar", program: "Mastery Grammar", title: "Unit 8 · Complex Prepositional & Concessive Framing", formula: "Notwithstanding / Albeit / For all + NP", s1: "Notwithstanding initial skepticism, adoption exceeded 90%.", s2: "It was a decisive victory, albeit a costly one.", q: "___ his brief tenure, he transformed the department.", opts: "Notwithstanding | Because | Unless | Whereas", ans: "Notwithstanding" },

  // Vocabulary (8)
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 9 · Precision Lexis: Nuance & Connotation", formula: "thrifty vs. stingy | candid vs. blunt", s1: "Her candid assessment helped the team avoid a costly misstep.", s2: "He remained pragmatic rather than dogmatic throughout talks.", q: "Which adjective carries a positive nuance for careful spending?", opts: "frugal | stingy | miserly | reckless", ans: "frugal" },
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 10 · Executive Strategy & Governance", formula: "mitigate · allocate · corroborate · spearhead", s1: "We must mitigate supply-chain exposure before Q4.", s2: "Independent data corroborated the quarterly forecast.", q: "To back up a claim with solid evidence is to ___ it.", opts: "substantiate | fabricate | neglect | obscure", ans: "substantiate" },
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 11 · Economics, Trade & Capital", formula: "volatility · liquidity · solvency · austerity", s1: "Central banks intervened to restore market liquidity.", s2: "Currency volatility complicates long-term pricing.", q: "The ability to meet long-term financial obligations is ___.", opts: "solvency | scarcity | disparity | inertia", ans: "solvency" },
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 12 · Epistemology, Evidence & Debate", formula: "empirical · anecdotal · untenable · irrefutable", s1: "Anecdotal reports cannot replace empirical testing.", s2: "Without verifiable sources, the hypothesis is untenable.", q: "Evidence based on observation and experiment is ___.", opts: "empirical | arbitrary | superficial | redundant", ans: "empirical" },
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 13 · Innovation, Systems & Disruption", formula: "ubiquitous · nascent · obsolescence · paradigm", s1: "Cloud collaboration has become ubiquitous across enterprises.", s2: "The startup is still in a nascent stage of R&D.", q: "Something present or found everywhere is ___.", opts: "ubiquitous | ephemeral | obsolete | peripheral", ans: "ubiquitous" },
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 14 · Law, Ethics & Accountability", formula: "precedent · compliance · fiduciary · culpability", s1: "The ruling sets a landmark legal precedent.", s2: "Board members owe a strict fiduciary duty to shareholders.", q: "An earlier court decision used as a guide for future cases is a ___.", opts: "precedent | loophole | sanction | waiver", ans: "precedent" },
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 15 · Rhetoric, Journalism & Media Literacy", formula: "disseminate · sensationalize · editorialize · nuance", s1: "Reputable outlets separate reporting from editorializing.", s2: "Digital platforms disseminate updates within seconds.", q: "To spread information widely is to ___ it.", opts: "disseminate | suppress | censor | distort", ans: "disseminate" },
  { track: "Vocabulary", program: "Mastery Vocabulary", title: "Unit 16 · Literary & Abstract Collocations", formula: "stark contrast · indelible mark · sheer tenacity", s1: "Her mentorship left an indelible mark on the cohort.", s2: "There is a stark contrast between the draft and final brief.", q: "Which noun pairs naturally with 'stark'?", opts: "contrast | whisper | pebble | breeze", ans: "contrast" },

  // Pronunciation (8)
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 17 · Prosodic Phrasing & Keynote Pauses", formula: "// Chunk 1 // Pause // Nuclear Focus //", s1: "Before we scale globally // we must // perfect the core experience.", s2: "A deliberate 0.5-second pause signals authority and clarity.", q: "Where should a speaker pause to highlight a dramatic contrast?", opts: "Right before the key contrasting phrase | Mid-syllable | Never | After every word", ans: "Right before the key contrasting phrase" },
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 18 · Contrastive & Emphatic Nuclear Stress", formula: "I asked for TWO, not three.", s1: "We didn't say it was IMpossible; we said it was UNlikely.", s2: "Shifting nuclear stress redirects the listener's entire focus.", q: "In 'She didn't BUY the car, she RENTED it', which words carry contrastive stress?", opts: "BUY and RENTED | she and it | the and car | didn't and she", ans: "BUY and RENTED" },
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 19 · High & Low Pitch Key for Topic Shifts", formula: "High Key = New Topic | Low Key = Aside", s1: "Stepping pitch up at a new agenda item wakes up the room.", s2: "Parenthetical remarks ('as you probably know') drop in pitch.", q: "How are parenthetical asides typically delivered?", opts: "Lower pitch and slightly faster | Loud shout | Rising question pitch | Monotone", ans: "Lower pitch and slightly faster" },
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 20 · Rapid Connected Speech: Assimilation", formula: "ten bikes -> tem bikes | good boy -> goob boy", s1: "In natural fast speech, /n/ before /b/ assimilates toward /m/.", s2: "Recognizing assimilation boosts listening comprehension of native speakers.", q: "Why does 'would you' often sound like /wʊdʒu/ in fast speech?", opts: "Coalescent assimilation of /d/ + /j/ | Spelling error | Silent vowel | Stress shift", ans: "Coalescent assimilation of /d/ + /j/" },
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 21 · Elision & Syllable Compression", formula: "next week -> /neks wiːk/ | camera -> /kæmrə/", s1: "Consonant clusters drop middle /t/ or /d/ smoothly in rapid speech.", s2: "Words like 'literally' and 'comfortable' compress unstressed schwas.", q: "Which sound is commonly elided in 'last month' during fast speech?", opts: "The /t/ in 'last' | The /l/ in 'last' | The /m/ in 'month' | The /θ/ in 'month'", ans: "The /t/ in 'last'" },
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 22 · Diplomatic Tone & Softening Intonation", formula: "Fall-Rise (↘↗) = Reservation / Polite Pushback", s1: "I see your POINT (↘↗), though the timeline looks tight.", s2: "A fall-rise tone sounds collaborative rather than confrontational.", q: "What does a fall-rise tone on 'I agree' usually signal?", opts: "A polite reservation ('...but...') | Total agreement | Anger | Confusion", ans: "A polite reservation ('...but...')" },
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 23 · Stress in Academic & Latinate Suffixes", formula: "-tion / -ity / -graphy / -ical", s1: "Notice the stress shift: 'PHOtograph' -> 'phoTOgraphy' -> 'photoGRAphic'.", s2: "Keep secondary stress balanced in long words like 'reorganiZAtion'.", q: "Which syllable carries primary stress in 'sustainability'?", opts: "-BIL- | sus- | -tain- | -ty", ans: "-BIL-" },
  { track: "Pronunciation", program: "Mastery Pronunciation", title: "Unit 24 · Global Intelligibility & Accent Flexibility", formula: "Clear consonants + steady nuclear stress", s1: "International clarity depends on consonant precision and rhythm, not mimicking one accent.", s2: "Slowing slightly on proper nouns and numbers prevents mishearing.", q: "What matters most for global intelligibility?", opts: "Clear word stress and crisp consonants | Speaking as fast as possible | Dropping all vowels | Avoiding pauses", ans: "Clear word stress and crisp consonants" },

  // Idioms & Rhetoric (8)
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 25 · Executive Negotiation Idioms", formula: "a moot point · err on the side of caution · level playing field", s1: "Let's err on the side of caution and run one more security audit.", s2: "Without equal regulations, there is no level playing field.", q: "An issue no longer worth debating because circumstances changed is ___.", opts: "a moot point | a silver lining | a ballpark figure | a clean slate", ans: "a moot point" },
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 26 · Logical Fallacies & Debate Idioms", formula: "beg the question · straw man · red herring", s1: "That argument is a red herring that distracts from the budget.", s2: "Saying 'it's safe because it's approved' begs the question.", q: "A distraction introduced to divert attention from the main issue is a ___.", opts: "red herring | turning point | rule of thumb | blessing in disguise", ans: "red herring" },
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 27 · Classical & Literary Allusions", formula: "Pyrrhic victory · Achilles' heel · Sword of Damocles", s1: "Overworking the team for one sprint proved a Pyrrhic victory.", s2: "Legacy technical debt remains the platform's Achilles' heel.", q: "A success won at such a high cost that it feels like a loss is a ___.", opts: "Pyrrhic victory | feather in your cap | quantum leap | clean sweep", ans: "Pyrrhic victory" },
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 28 · Subtle Understatement & British/US Wit", formula: "not exactly ideal · leave much to be desired", s1: "The rollout was not without its teething problems.", s2: "Customer response times left much to be desired.", q: "What does 'left much to be desired' politely mean?", opts: "It was noticeably unsatisfactory | It was extraordinary | It was inexpensive | It was postponed", ans: "It was noticeably unsatisfactory" },
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 29 · Momentum, Risk & Turning Points", formula: "cross the Rubicon · watershed moment · tip the scales", s1: "Launching the public API was a watershed moment for growth.", s2: "One decisive client testimonial tipped the scales in our favor.", q: "To make an irreversible commitment is to ___.", opts: "cross the Rubicon | sit on the fence | test the waters | play it by ear", ans: "cross the Rubicon" },
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 30 · Diplomacy, Tact & Face-Saving", formula: "meet halfway · olive branch · read between the lines", s1: "Offering flexible milestones served as an olive branch.", s2: "If you read between the lines, they are open to a phased deal.", q: "A gesture intended to restore peace or goodwill is an ___.", opts: "olive branch | uphill battle | open secret | acid test", ans: "olive branch" },
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 31 · Precision Binomials & Trinomials", formula: "by and large · far and wide · lock, stock, and barrel", s1: "By and large, the transition went smoother than anticipated.", s2: "The firm relocated its operations lock, stock, and barrel.", q: "Which phrase means 'generally / on the whole'?", opts: "By and large | Through thick and thin | Now and then | Odds and ends", ans: "By and large" },
  { track: "Idioms", program: "Mastery Rhetoric", title: "Unit 32 · C2 Synthesis & Keynote Rhetoric", formula: "Tricolon · Antithesis · Chiasmus", s1: "Ask not for easier tasks; ask for sharper judgment.", s2: "We build not merely for speed, but for lasting trust.", q: "Balancing two contrasting ideas in parallel structure is called ___.", opts: "antithesis | alliteration | hyperbole | tautology", ans: "antithesis" }
];

export const C2_COURSE_DEF = {
  id: "crs-bk-13",
  title: "C2 Proficiency & Executive Rhetoric",
  level: "C2",
  program: "Mastery Rhetoric",
  track: "Grammar",
  theme: "teal",
  activityCount: 16,
  description: "32-unit C2 proficiency curriculum uniting advanced grammar, precision lexis, prosodic delivery, and executive rhetoric."
};

export const C2_MASTERY_LESSONS = C2_TOPIC_SPECS.map((spec, idx) => {
  const num = idx + 1;
  const id = `c2-u${String(num).padStart(3, "0")}`;
  const ruleDetails = [
    {
      num: 1,
      title: "Core Principle & Structure",
      body: `Master the foundational structure: ${spec.formula}. Apply it accurately in formal and executive contexts.`,
      isWarning: false,
      examples: [
        { id: `${id}-r1-ex1`, ruleIndex: 1, ruleTitle: "Core Principle & Structure", sentence: spec.s1, note: "Primary C2 model pattern" },
        { id: `${id}-r1-ex2`, ruleIndex: 1, ruleTitle: "Core Principle & Structure", sentence: spec.s2, note: "Contextual variation" }
      ],
      exercise: {
        id: `${id}-rq1`,
        type: "Fill in the Blank",
        prompt: spec.q,
        answer: `${spec.opts} -> Answer: ${spec.ans}`,
        ruleIndex: 1,
        ruleTitle: "Core Principle & Structure"
      }
    },
    {
      num: 2,
      title: "Register & Diplomatic Calibration",
      body: `Adjust tone between high-stakes presentations, academic prose, and diplomatic meetings when using ${spec.title.split("·")[1]?.trim() || spec.title}.`,
      isWarning: false,
      examples: [
        { id: `${id}-r2-ex1`, ruleIndex: 2, ruleTitle: "Register & Diplomatic Calibration", sentence: spec.s2, note: "Measured executive tone" },
        { id: `${id}-r2-ex2`, ruleIndex: 2, ruleTitle: "Register & Diplomatic Calibration", sentence: spec.s1, note: "Formal written precision" }
      ],
      exercise: {
        id: `${id}-rq2`,
        type: "Multiple Choice",
        prompt: `Which register choice best fits "${spec.title.split("·")[1]?.trim() || spec.title}" in an executive briefing?`,
        answer: `A) ${spec.s1}  B) Informal slang only  C) Fragmented bullet  -> Answer: A`,
        ruleIndex: 2,
        ruleTitle: "Register & Diplomatic Calibration"
      }
    },
    {
      num: 3,
      title: "Common Pitfalls & Precision Check",
      body: `Avoid overusing memorized templates or mixing registers; verify rhythm, agreement, and collocation accuracy around ${spec.ans}.`,
      isWarning: true,
      examples: [
        { id: `${id}-r3-ex1`, ruleIndex: 3, ruleTitle: "Common Pitfalls & Precision Check", sentence: `Accurate: ${spec.s1}`, note: "Clean C2 control" },
        { id: `${id}-r3-ex2`, ruleIndex: 3, ruleTitle: "Common Pitfalls & Precision Check", sentence: `Accurate: ${spec.s2}`, note: "Natural prosody and syntax" }
      ],
      exercise: {
        id: `${id}-rq3`,
        type: "Word Scramble",
        prompt: "Arrange into a natural C2 sentence:",
        answer: spec.s1,
        ruleIndex: 3,
        ruleTitle: "Common Pitfalls & Precision Check"
      }
    },
    {
      num: 4,
      title: "Spontaneous Production & Synthesis",
      body: `Produce your own original C2 statement combining ${spec.ans} with deliberate pacing and clear rhetorical framing.`,
      isWarning: false,
      examples: [
        { id: `${id}-r4-ex1`, ruleIndex: 4, ruleTitle: "Spontaneous Production & Synthesis", sentence: spec.s1, note: "Speak with steady nuclear stress" },
        { id: `${id}-r4-ex2`, ruleIndex: 4, ruleTitle: "Spontaneous Production & Synthesis", sentence: spec.s2, note: "Adapt to your own workplace topic" }
      ],
      exercise: {
        id: `${id}-rq4`,
        type: "Speaking Task",
        prompt: `Deliver a 45-second C2 response incorporating "${spec.ans}" and the pattern "${spec.formula}".`,
        answer: `Model cues: ${spec.s1}`,
        ruleIndex: 4,
        ruleTitle: "Spontaneous Production & Synthesis"
      }
    }
  ];

  return {
    id,
    courseId: C2_COURSE_DEF.id,
    title: spec.title,
    level: "C2",
    program: spec.program,
    track: spec.track,
    duration: "35 min",
    rulesFormula: spec.formula,
    rulesText: ruleDetails.map((r) => `${r.title}: ${r.body}`).join("\n"),
    notes: `${spec.formula} — ${ruleDetails[0].body}`,
    ruleDetails,
    examples: ruleDetails.flatMap((r) => r.examples),
    exercises: ruleDetails.map((r) => r.exercise)
  };
});
