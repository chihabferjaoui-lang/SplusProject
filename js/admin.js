import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const config = window.SPLUS_SUPABASE_CONFIG || {
  url: "https://awhcmgyoldepoghxmtfs.supabase.co",
  publishableKey: "sb_publishable_z0XE84bwp4vKDoZ0jAIuHw_dLhUd6jE"
};

let supabase = null;
try {
  if (config.url && config.publishableKey) {
    supabase = createClient(config.url, config.publishableKey);
  }
} catch (e) {
  console.warn("Supabase init warning:", e);
}

// Default Seed Data
const DEFAULT_WORKSPACE_DATA = {
  active_nav: "overview",
  kronos_week: {
    mon: [
      { id: "sess-1", time: "09:00", student: "Sara B.", program: "Business English", teacher: "Chihab", status: "Confirmed" },
      { id: "sess-2", time: "14:00", student: "Omar K.", program: "Exam Preparation", teacher: "Chihab", status: "Confirmed" }
    ],
    tue: [
      { id: "sess-3", time: "09:00", student: "Sara B.", program: "Business English", teacher: "Chihab", status: "Confirmed" },
      { id: "sess-4", time: "11:30", student: "Exam Prep group", program: "Exam Preparation", teacher: "Chihab", status: "Confirmed" },
      { id: "sess-5", time: "14:00", student: "Omar K.", program: "Private Tutoring", teacher: "Chihab", status: "Pending" },
      { id: "sess-6", time: "17:00", student: "Lina M.", program: "Day-to-Day English", teacher: "Chihab", status: "Confirmed" }
    ],
    wed: [
      { id: "sess-7", time: "09:00", student: "Sara B.", program: "Business English", teacher: "Chihab", status: "Confirmed" },
      { id: "sess-8", time: "15:00", student: "Youssef A.", program: "Private Tutoring", teacher: "Chihab", status: "Confirmed" }
    ],
    thu: [
      { id: "sess-9", time: "11:30", student: "Exam Prep group", program: "Exam Preparation", teacher: "Chihab", status: "Confirmed" },
      { id: "sess-10", time: "17:00", student: "Lina M.", program: "Day-to-Day English", teacher: "Chihab", status: "Confirmed" }
    ],
    fri: [
      { id: "sess-11", time: "10:00", student: "Hana R.", program: "Business English", teacher: "Chihab", status: "Confirmed" },
      { id: "sess-12", time: "16:00", student: "Adam A.", program: "Exam Preparation", teacher: "Chihab", status: "Confirmed" }
    ]
  },
  genius_lessons: [
    {
      id: "les-1",
      title: "Writing Business Emails",
      level: "B1",
      program: "Business English",
      duration: "45 min",
      notes: "Master clear subject lines, polite openings, concise requests, and professional sign-offs for client & team communication.",
      exercises: [
        { id: "le-101", type: "Multiple Choice", prompt: "Which subject line is clearest for an urgent project update?", answer: "A) Hi  B) Project Alpha: Updated Delivery Timeline (Action Needed)  C) Quick thing  D) Email -> Answer: B" },
        { id: "le-102", type: "Fill in the Blank", prompt: "Please find ___ the quarterly report for your review.", answer: "attached | enclosed | sent | written -> Answer: attached" },
        { id: "le-103", type: "Flashcard Flip", prompt: "Could you please confirm at your earliest convenience?", answer: "Polite business phrase used to ask for a prompt reply without sounding demanding." }
      ]
    },
    {
      id: "les-2",
      title: "Meeting Vocabulary",
      level: "B2",
      program: "Business English",
      duration: "30 min",
      notes: "Lead Zoom meetings smoothly: set the agenda, invite quieter voices, agree/disagree diplomatically, and wrap up action items.",
      exercises: [
        { id: "le-201", type: "Multiple Choice", prompt: "How do you politely interrupt in an online meeting?", answer: "A) Stop talking.  B) Sorry to jump in, could I add a quick point here?  C) Wait!  D) My turn. -> Answer: B" },
        { id: "le-202", type: "Word Scramble", prompt: "Let's circle back to that point after the demo.", answer: "Let's circle back to that point after the demo." },
        { id: "le-203", type: "Speaking Task", prompt: "Open a 3-person product meeting, state 2 agenda items, and invite your colleague Sarah to share her update.", answer: "Key phrases: Thank you all for joining · Today we will cover · Sarah, over to you" }
      ]
    },
    {
      id: "les-3",
      title: "IELTS Speaking Part 2",
      level: "B2",
      program: "Exam Preparation",
      duration: "60 min",
      notes: "Use the 1-minute prep grid (Who / Where / When / Why / Feeling) to speak smoothly for 2 full minutes with strong linking phrases.",
      exercises: [
        { id: "le-301", type: "Speaking Task", prompt: "Describe a skill you learned that changed your confidence. Speak for 60 seconds using past & present tenses.", answer: "Key phrases: What inspired me was · At first I struggled with · Looking back, it taught me" },
        { id: "le-302", type: "Flashcard Flip", prompt: "To be honest, what stood out most was...", answer: "Natural IELTS fluency opener that buys thinking time while sounding articulate." },
        { id: "le-303", type: "Multiple Choice", prompt: "Which linker smoothly introduces a personal example?", answer: "A) Therefore  B) For instance, when I started...  C) Despite of  D) Because of that -> Answer: B" }
      ]
    },
    {
      id: "les-4",
      title: "Ordering at a Café",
      level: "A2",
      program: "Day-to-Day English",
      duration: "25 min",
      notes: "Sound natural and polite when ordering drinks, asking about ingredients, and paying at a coffee shop or restaurant.",
      exercises: [
        { id: "le-401", type: "Multiple Choice", prompt: "Which sounds most natural and polite to a barista?", answer: "A) Give me a coffee.  B) I want latte now.  C) Could I have an iced latte with oat milk, please?  D) Coffee for me. -> Answer: C" },
        { id: "le-402", type: "Match Pairs", prompt: "Match each café phrase with its meaning:", answer: "To go = Takeaway | Decaf = Without caffeine | Receipt = Proof of payment | Oat milk = Plant-based milk" },
        { id: "le-403", type: "Word Scramble", prompt: "Can I get a medium cappuccino to go please?", answer: "Can I get a medium cappuccino to go please?" }
      ]
    },
    {
      id: "les-5",
      title: "Past Simple Practice",
      level: "A2",
      program: "Day-to-Day English",
      duration: "20 min",
      notes: "Tell lively weekend stories using regular (-ed) and high-frequency irregular verbs (went, saw, spoke, bought, felt).",
      exercises: [
        { id: "le-501", type: "Fill in the Blank", prompt: "Yesterday evening, we ___ to a new café near the beach.", answer: "went | go | going | gone -> Answer: went" },
        { id: "le-502", type: "Word Scramble", prompt: "Did you enjoy the live English class yesterday?", answer: "Did you enjoy the live English class yesterday?" }
      ]
    }
  ],
  genius_courses: [
    {
      id: "crs-1",
      title: "Business English Essentials",
      level: "B1",
      program: "Business English",
      theme: "indigo",
      description: "Complete workplace communication quest covering sharp emails, interactive meetings, idioms, and client follow-ups.",
      lessons: [
        { id: "cl-1", title: "Module 1: Formal Email Structure", duration: "45 min", notes: "Subject lines, polite openings, clear call-to-action, and professional sign-offs." },
        { id: "cl-2", title: "Module 2: Running Effective Meetings", duration: "45 min", notes: "Agenda setting, agreeing/disagreeing diplomatically, and confirming action items." }
      ],
      exercises: [
        { id: "ce-1", type: "Multiple Choice", prompt: "Which closing is most appropriate for a formal client email?", answer: "A) Best regards,  B) See ya!  C) Later  D) Peace -> Answer: A" },
        { id: "ce-2", type: "Fill in the Blank", prompt: "Thank you for your prompt ___; I look forward to our call.", answer: "reply | talking | speaking | saying -> Answer: reply" },
        { id: "ce-3", type: "Word Scramble", prompt: "Could we schedule a quick call tomorrow morning?", answer: "Could we schedule a quick call tomorrow morning?" },
        { id: "ce-4", type: "Flashcard Flip", prompt: "On the same page", answer: "Idiom: Everyone agrees and understands the plan in the same way. Example: Let's meet briefly so we're all on the same page." },
        { id: "ce-5", type: "Writing Prompt", prompt: "Write a 60-word follow-up email summarizing yesterday's meeting with 2 clear action items.", answer: "Include a clear greeting, bulleted action items with owners, and polite closing." }
      ]
    },
    {
      id: "crs-2",
      title: "Speaking Confidence Quest",
      level: "B2",
      program: "Speaking Classes",
      theme: "teal",
      description: "High-energy speaking bootcamp designed for secondary school students and young professionals to think and speak English smoothly.",
      lessons: [
        { id: "cl-201", title: "Stage 1: Thinking in English Without Translating", duration: "35 min", notes: "Use 3-second sentence starters and chunking to eliminate awkward pauses." },
        { id: "cl-202", title: "Stage 2: Storytelling & Persuasive Debates", duration: "40 min", notes: "Structure opinions with Point -> Reason -> Real-life Example." }
      ],
      exercises: [
        { id: "ce-201", type: "Flashcard Flip", prompt: "From my perspective...", answer: "Confident opinion starter used in school debates and group discussions." },
        { id: "ce-202", type: "Multiple Choice", prompt: "What should you do if you forget a specific English word mid-sentence?", answer: "A) Stop speaking completely  B) Switch to another language  C) Describe it with simpler words (paraphrase)  D) Apologize three times -> Answer: C" },
        { id: "ce-203", type: "Speaking Task", prompt: "Give a 45-second opinion on whether schools should teach coding to every student. Include 1 reason and 1 example.", answer: "Key phrases: In my view · The main reason is · For example" }
      ]
    }
  ],
  learner_dispatches: [],
  genius_completed: {},
  core_curriculum_seeded: false,
  era_invoices: [
    {
      id: "INV-0042",
      custNo: "C-000017",
      name: "Sara B.",
      program: "Business English",
      mad: 800,
      due: "12 Nov",
      status: "Overdue",
      statusClass: "overdue",
      address: "14 Example Street, Casablanca",
      phone: "+212 600 000 000",
      email: "sara@example.com",
      reminders: ["Due-date reminder, sent 9 Nov", "Overdue notice, scheduled 13 Nov"]
    },
    {
      id: "INV-0045",
      custNo: "C-000021",
      name: "Omar K.",
      program: "Exam Preparation",
      mad: 500,
      due: "19 Nov",
      status: "Sent",
      statusClass: "sent",
      address: "28 Bd d'Anfa, Casablanca",
      phone: "+212 611 111 111",
      email: "omar@example.com",
      reminders: ["Due-date reminder scheduled 17 Nov"]
    },
    {
      id: "INV-0047",
      custNo: "C-000024",
      name: "Lina M.",
      program: "Day-to-Day English",
      mad: 600,
      due: "22 Nov",
      status: "Sent",
      statusClass: "sent",
      address: "5 Rue Victor Hugo, Rabat",
      phone: "+212 622 222 222",
      email: "lina@example.com",
      reminders: ["Invoice sent on issue"]
    },
    {
      id: "INV-0044",
      custNo: "C-000019",
      name: "Youssef A.",
      program: "Private Tutoring",
      mad: 350,
      due: "10 Nov",
      status: "Paid",
      statusClass: "paid",
      address: "87 Avenue Hassan II, Casablanca",
      phone: "+212 633 333 333",
      email: "youssef@example.com",
      reminders: ["Paid via Bank Transfer"]
    },
    {
      id: "INV-0043",
      custNo: "C-000018",
      name: "Hana R.",
      program: "Business English",
      mad: 800,
      due: "8 Nov",
      status: "Paid",
      statusClass: "paid",
      address: "12 Rue de Fès, Marrakech",
      phone: "+212 644 444 444",
      email: "hana@example.com",
      reminders: ["Receipt sent 8 Nov"]
    },
    {
      id: "INV-0041",
      custNo: "C-000015",
      name: "Adam A.",
      program: "Exam Preparation",
      mad: 500,
      due: "5 Nov",
      status: "Paid",
      statusClass: "paid",
      address: "3 Rue Zerktouni, Casablanca",
      phone: "+212 655 555 555",
      email: "adam@example.com",
      reminders: ["Paid via Cash receipt"]
    }
  ],
  customers: [
    { custNo: "C-000017", name: "Sara B.", email: "sara@example.com", phone: "+212 600 000 000", city: "Casablanca", status: "Active" },
    { custNo: "C-000021", name: "Omar K.", email: "omar@example.com", phone: "+212 611 111 111", city: "Casablanca", status: "Active" },
    { custNo: "C-000024", name: "Lina M.", email: "lina@example.com", phone: "+212 622 222 222", city: "Rabat", status: "Active" },
    { custNo: "C-000019", name: "Youssef A.", email: "youssef@example.com", phone: "+212 633 333 333", city: "Casablanca", status: "Active" },
    { custNo: "C-000018", name: "Hana R.", email: "hana@example.com", phone: "+212 644 444 444", city: "Marrakech", status: "Active" },
    { custNo: "C-000015", name: "Adam A.", email: "adam@example.com", phone: "+212 655 555 555", city: "Casablanca", status: "Active" }
  ],
  notifications: [
    { target: "Sara B.", channel: "Email", topic: "Invoice INV-0042 Overdue", scheduled: "13 Nov 2026, 09:00", attempts: 1, status: "Sent" },
    { target: "Omar K.", channel: "WhatsApp", topic: "Session Reminder (14:00)", scheduled: "17 Nov 2026, 08:30", attempts: 1, status: "Sent" },
    { target: "Lina M.", channel: "In-app", topic: "New Lesson: Writing Business Emails", scheduled: "17 Nov 2026, 10:00", attempts: 1, status: "Delivered" }
  ],
  student_applications: [
    { id: "stu-sample-1", name: "Fatima E.", email: "fatima@example.com", phone: "+212 670 123 456", program: "Business English", level: "B1", status: "Under Review", submitted: "15 Nov 2026" },
    { id: "stu-sample-2", name: "Karim Z.", email: "karim@example.com", phone: "+212 661 987 654", program: "Exam Preparation", level: "B2", status: "Approved", submitted: "14 Nov 2026" },
    { id: "stu-sample-3", name: "Nour H.", email: "nour@example.com", phone: "+212 652 334 455", program: "Day-to-Day English", level: "A2", status: "Contacted", submitted: "12 Nov 2026" }
  ],
  teacher_applications: [
    { id: "tea-sample-1", name: "David M.", email: "david@example.com", phone: "+44 7700 900077", country: "United Kingdom", spec: "CELTA Certified / IELTS", status: "Interviewed", submitted: "10 Nov 2026" },
    { id: "tea-sample-2", name: "Sophie L.", email: "sophie@example.com", phone: "+33 612 345 678", country: "France", spec: "Business Communication & TOEFL", status: "Under Review", submitted: "13 Nov 2026" }
  ],
  class_slots: [
    { program: "Business English (Evening)", starts: "18:00", ends: "19:30", capacity: "8 / 10", status: "Active" },
    { program: "IELTS Exam Preparation", starts: "11:30", ends: "13:00", capacity: "6 / 6 (Full)", status: "Full" },
    { program: "Day-to-Day English A2", starts: "17:00", ends: "18:30", capacity: "4 / 10", status: "Active" }
  ],
  newsletter_subscribers: [
    { email: "subscriber.one@example.com", date: "16 Nov 2026", status: "Active" },
    { email: "learning.pro@example.com", date: "14 Nov 2026", status: "Active" }
  ]
};

const CORE_CURRICULUM_LESSONS = [
  // UNIT 1: A2 ESSENTIAL FOUNDATION
  {
    id: "cam-g-a2-1",
    title: "Present Simple vs. Continuous",
    level: "A2",
    track: "Grammar",
    program: "Grammar · Units 1–8",
    duration: "30 min",
    notes: "Raymond Murphy: Use Present Simple for habits & permanent truths ('She works at a bank'). Use Present Continuous for actions happening right now or temporary situations ('She is working from home this week'). State verbs like know, want, need, and believe rarely take -ing.",
    exercises: [
      { id: "cg-a2-1", type: "Multiple Choice", prompt: "Listen! Someone ___ at the front door right now.", answer: "A) knocks  B) is knocking  C) knock  D) knocked -> Answer: B" },
      { id: "cg-a2-2", type: "Fill in the Blank", prompt: "I ___ three languages, and right now I am learning Business English.", answer: "speak | am speaking | speaks | speaking -> Answer: speak" },
      { id: "cg-a2-3", type: "Match Pairs", prompt: "Match each verb usage rule with the correct example:", answer: "Daily habit = I drink coffee at 8 AM | Happening now = I am drinking tea | State verb = I know the answer | Temporary plan = She is staying in Rabat this month" },
      { id: "cg-a2-4", type: "Word Scramble", prompt: "Are you working on the presentation right now?", answer: "Are you working on the presentation right now?" }
    ]
  },
  {
    id: "cam-p-a2-1",
    title: "Vowel Contrast: /ɪ/ (ship) vs. /iː/ (sheep)",
    level: "A2",
    track: "Pronunciation",
    program: "Pronunciation · Elementary",
    duration: "25 min",
    notes: "Jonathan Marks: Short /ɪ/ (ship, live, sit, bit) is relaxed with lips slightly parted. Long /iː/ (sheep, leave, seat, beat) stretches the lips gently like a smile and holds the vowel longer. Clear length prevents embarrassing mix-ups!",
    exercises: [
      { id: "cp-a2-1", type: "Match Pairs", prompt: "Match each minimal pair by its vowel sound:", answer: "ship = Short /ɪ/ | sheep = Long /iː/ | live (verb) = Short /ɪ/ | leave = Long /iː/" },
      { id: "cp-a2-2", type: "Multiple Choice", prompt: "Which sentence uses the long /iː/ sound for 'seat'?", answer: "A) Please sit here.  B) Please take a seat.  C) It bit me.  D) Fill the cup. -> Answer: B" },
      { id: "cp-a2-3", type: "Speaking Task", prompt: "Read aloud cleanly at normal then slow speed: 'The six sheep need a clean seat on the ship before we leave.'", answer: "Key phrases: six (/ɪ/) · sheep (/iː/) · clean (/iː/) · ship (/ɪ/) · leave (/iː/)" }
    ]
  },
  {
    id: "cam-v-a2-1",
    title: "Everyday Collocations: Make, Do, Have & Take",
    level: "A2",
    track: "Vocabulary",
    program: "Vocabulary · Elementary",
    duration: "25 min",
    notes: "McCarthy & O'Dell: Native speakers pair nouns with specific light verbs: MAKE (a mistake, a decision, coffee, progress), DO (homework, research, your best), HAVE (a break, lunch, a conversation), TAKE (notes, a photo, your time).",
    exercises: [
      { id: "cv-a2-1", type: "Match Pairs", prompt: "Pair each collocation with the natural verb:", answer: "a mistake = make | homework = do | a short break = have | detailed notes = take" },
      { id: "cv-a2-2", type: "Fill in the Blank", prompt: "Don't worry if you ___ a small mistake—that's how you improve!", answer: "make | do | take | have -> Answer: make" },
      { id: "cv-a2-3", type: "Flashcard Flip", prompt: "Take your time", answer: "Everyday Phrase: Means 'do not rush; take as long as you need to speak or decide'." }
    ]
  },
  {
    id: "cam-p-a2-2",
    title: "Regular Past -ed Endings: /t/, /d/, /ɪd/",
    level: "A2",
    track: "Pronunciation",
    program: "Pronunciation · Units 24–26",
    duration: "25 min",
    notes: "Regular Past -ed Rules: Do NOT pronounce -ed as an extra syllable after every verb! Voiceless endings (k, p, s, ch, sh) sound like /t/: worked, stopped, watched. Voiced endings sound like /d/: played, called, lived. ONLY verbs ending in t or d add /ɪd/: wanted, decided, needed.",
    exercises: [
      { id: "cp-a2-4", type: "Match Pairs", prompt: "Match each regular past verb to its -ed pronunciation:", answer: "worked = /t/ ending | played = /d/ ending | wanted = /ɪd/ extra syllable | decided = /ɪd/ extra syllable" },
      { id: "cp-a2-5", type: "Multiple Choice", prompt: "Which past tense verb has an EXTRA /ɪd/ syllable?", answer: "A) walked  B) cleaned  C) waited  D) helped -> Answer: C" },
      { id: "cp-a2-6", type: "Speaking Task", prompt: "Say these 4 verbs without adding an extra syllable where unnecessary: worked, stopped, called, needed.", answer: "Key phrases: worked (/t/) · stopped (/t/) · called (/d/) · needed (/ɪd/)" }
    ]
  },

  // UNIT 2: B1 INTERMEDIATE
  {
    id: "cam-g-b1-1",
    title: "Present Perfect vs. Past Simple",
    level: "B1",
    track: "Grammar",
    program: "Grammar · Units 7–14",
    duration: "40 min",
    notes: "Raymond Murphy: Use Present Perfect (have/has + past participle) when past action connects to NOW or uses unfinished time ('I have lived in Casablanca for 5 years', 'Have you sent the email yet?'). Use Past Simple with finished time markers ('yesterday', 'in 2023', 'two weeks ago').",
    exercises: [
      { id: "cg-b1-1", type: "Multiple Choice", prompt: "Choose the natural Present Perfect / Past Simple sentence:", answer: "A) I have visited London last year.  B) I visited London last year.  C) Did you ever been to London?  D) I am living here since 2021. -> Answer: B" },
      { id: "cg-b1-2", type: "Fill in the Blank", prompt: "Salma has worked at the tech hub ___ 2022.", answer: "since | for | from | ago -> Answer: since" },
      { id: "cg-b1-3", type: "Word Scramble", prompt: "Have you already finished reviewing the grammar unit?", answer: "Have you already finished reviewing the grammar unit?" },
      { id: "cg-b1-4", type: "Flashcard Flip", prompt: "for + duration vs. since + starting point", answer: "Rule: Use 'for' with lengths of time (for 3 years, for two hours). Use 'since' with exact start points (since Monday, since 2020)." }
    ]
  },
  {
    id: "cam-p-b1-1",
    title: "Word Stress & the Schwa Sound /ə/",
    level: "B1",
    track: "Pronunciation",
    program: "Pronunciation · Intermediate",
    duration: "30 min",
    notes: "Mark Hancock: Schwa /ə/ is the most common sound in English—a quick, relaxed 'uh' in UNSTRESSED syllables (a-BOUT /əˈbaʊt/, ba-NA-na /bəˈnɑːnə/, DOC-tor /ˈdɒktə/). Stress shifts in word families: PHO-to-graph (1st), pho-TO-gra-phy (2nd), pho-to-GRAPH-ic (3rd).",
    exercises: [
      { id: "cp-b1-1", type: "Match Pairs", prompt: "Match each word to its stressed syllable:", answer: "photograph = PHO-to-graph | photography = pho-TO-gra-phy | comfortable = COMF-ta-ble | communicate = com-MU-ni-cate" },
      { id: "cp-b1-2", type: "Multiple Choice", prompt: "Which syllable carries the primary word stress in 'development'?", answer: "A) DE-vel-op-ment  B) de-VEL-op-ment  C) de-vel-OP-ment  D) de-vel-op-MENT -> Answer: B" },
      { id: "cp-b1-3", type: "Speaking Task", prompt: "Speak clearly stressing only the capitalized syllables: 'I COM-fort-a-bly com-MU-ni-cate a-BOUT pho-TO-gra-phy.'", answer: "Key phrases: COM-fort-a-bly · com-MU-ni-cate · a-BOUT (/ə/) · pho-TO-gra-phy" }
    ]
  },
  {
    id: "cam-v-b1-1",
    title: "Phrasal Verbs in Daily & Work Life",
    level: "B1",
    track: "Vocabulary",
    program: "Phrasal Verbs · Intermediate",
    duration: "35 min",
    notes: "McCarthy & O'Dell: Core B1 phrasal verbs replace stiff Latin verbs in natural speech: PUT OFF (= postpone), BRING UP (= mention a topic), CARRY OUT (= conduct/execute), LOOK FORWARD TO (+ -ing / noun = feel excited about), RUN OUT OF (= have none left).",
    exercises: [
      { id: "cv-b1-1", type: "Match Pairs", prompt: "Match each phrasal verb to its exact meaning:", answer: "put off = postpone | bring up = mention a topic | carry out = conduct research | run out of = have none left" },
      { id: "cv-b1-2", type: "Fill in the Blank", prompt: "We can't ___ the client meeting any longer—let's confirm today.", answer: "put off | bring up | take over | look after -> Answer: put off" },
      { id: "cv-b1-3", type: "Word Scramble", prompt: "I look forward to meeting your team next Monday.", answer: "I look forward to meeting your team next Monday." },
      { id: "cv-b1-4", type: "Flashcard Flip", prompt: "look forward to + verb-ing", answer: "Grammar Alert: Always use -ing after 'look forward to' (e.g., 'I look forward to hearing from you', NOT 'to hear')." }
    ]
  },
  {
    id: "cam-g-b1-2",
    title: "Future Forms: will, going to & Present Continuous",
    level: "B1",
    track: "Grammar",
    program: "Grammar · Units 19–25",
    duration: "35 min",
    notes: "Future Forms Guide: Use PRESENT CONTINUOUS for fixed calendar appointments ('I'm meeting Sara at 3 PM'). Use BE GOING TO for prior intentions or visible evidence ('Look at those dark clouds—it's going to rain'). Use WILL for instant decisions made right now ('The phone's ringing—I'll get it!').",
    exercises: [
      { id: "cg-b1-5", type: "Multiple Choice", prompt: "Phone rings! You say to your teammate: 'Don't get up—I ___ it.'", answer: "A) am answering  B) will answer  C) going to answer  D) answer -> Answer: B" },
      { id: "cg-b1-6", type: "Fill in the Blank", prompt: "Everything is booked! We ___ to Marrakech on Friday morning.", answer: "are flying | will fly | fly | flew -> Answer: are flying" },
      { id: "cg-b1-7", type: "Writing Prompt", prompt: "Write 3 short sentences about your week: 1 fixed arrangement (Present Continuous), 1 personal goal (going to), and 1 promise (will).", answer: "Example: I'm seeing my tutor on Thursday. I'm going to finish Unit 20. I'll send you the notes." }
    ]
  },

  // UNIT 3: B2 UPPER-INTERMEDIATE
  {
    id: "cam-g-b2-1",
    title: "Conditionals 1, 2 & 3 (+ Unless / Provided)",
    level: "B2",
    track: "Grammar",
    program: "Grammar · Units 38–41",
    duration: "45 min",
    notes: "Conditionals Mastery: 1st Conditional (If + Present, will) for real future possibilities. 2nd Conditional (If + Past Simple, would + V1) for imaginary present/future ('If I had more time, I would practice daily'). 3rd Conditional (If + had + V3, would have + V3) for past regrets ('If she had practiced, she would have passed').",
    exercises: [
      { id: "cg-b2-1", type: "Multiple Choice", prompt: "If I ___ fluent in three languages today, I would apply for the international fellowship.", answer: "A) am  B) were  C) had been  D) would be -> Answer: B" },
      { id: "cg-b2-2", type: "Fill in the Blank", prompt: "If we had left ten minutes earlier, we ___ the train.", answer: "would have caught | would catch | caught | will catch -> Answer: would have caught" },
      { id: "cg-b2-3", type: "Word Scramble", prompt: "Provided you practice daily your fluency will skyrocket.", answer: "Provided you practice daily your fluency will skyrocket." },
      { id: "cg-b2-4", type: "Writing Prompt", prompt: "Write one 2nd Conditional dream scenario and one 3rd Conditional past reflection.", answer: "Check verb pair: (Past Simple + would) and (had + V3 + would have + V3)." }
    ]
  },
  {
    id: "cam-p-b2-1",
    title: "Connected Speech: Linking & Weak Forms",
    level: "B2",
    track: "Pronunciation",
    program: "Pronunciation · Connected Speech",
    duration: "35 min",
    notes: "Connected Speech Guide: Fluent English flows smoothly across word boundaries! Consonant-to-Vowel linking joins final consonants to starting vowels ('pick_it_up', 'an_apple', 'first_of_all'). Function words weaken to schwa: 'cup of tea' -> /kʌp əv tiː/, 'want to' -> /wɒnə/, 'could have' -> /kʊdəv/.",
    exercises: [
      { id: "cp-b2-1", type: "Match Pairs", prompt: "Match each written phrase to its natural connected sound:", answer: "pick it up = pi-ki-tup | first of all = firs-to-vall | could have been = cou-dəv-been | an hour ago = a-nou-rə-go" },
      { id: "cp-b2-2", type: "Multiple Choice", prompt: "Why does 'first of all' sound like one smooth rhythm in natural English?", answer: "A) Every syllable is stressed equally  B) Consonant-to-vowel linking + weak /əv/  C) The 't' is doubled  D) Speakers pause after every word -> Answer: B" },
      { id: "cp-b2-3", type: "Speaking Task", prompt: "Link these phrases smoothly without choppy pauses: 'First of all, pick it up, look at it, and send it over.'", answer: "Key phrases: firs-to-vall · pi-ki-tup · loo-kə-tit · sen-di-to-ver" }
    ]
  },
  {
    id: "cam-v-b2-1",
    title: "Strong Collocations & Idioms in Conversation",
    level: "B2",
    track: "Idioms & Collocations",
    program: "Collocations & Idioms · Upper-Int",
    duration: "35 min",
    notes: "Collocations & Idioms Guide: Sound natural with precision pairings (heavy rain—NOT strong rain; bitter disappointment; high expectations; make a compelling argument) and high-value idioms (hit the nail on the head, sit on the fence, get out of hand, on the same page).",
    exercises: [
      { id: "cv-b2-1", type: "Match Pairs", prompt: "Match each idiom to its true meaning:", answer: "hit the nail on the head = be exactly right | sit on the fence = avoid choosing a side | get out of hand = become uncontrollable | break the ice = ease awkwardness" },
      { id: "cv-b2-2", type: "Fill in the Blank", prompt: "The flight was delayed for three hours because of ___ rain.", answer: "heavy | strong | big | tall -> Answer: heavy" },
      { id: "cv-b2-3", type: "Flashcard Flip", prompt: "Sit on the fence", answer: "Idiom: Stay neutral and avoid making a firm decision when two sides disagree." },
      { id: "cv-b2-4", type: "Multiple Choice", prompt: "When a presenter summarizes the exact core problem, you say:", answer: "A) You broke the ice!  B) You hit the nail on the head!  C) You sat on the fence!  D) You missed the boat! -> Answer: B" }
    ]
  },
  {
    id: "cam-g-b2-2",
    title: "Modals of Deduction (must, might, can't have)",
    level: "B2",
    track: "Grammar",
    program: "Grammar · Units 28–30",
    duration: "35 min",
    notes: "Modals of Deduction Guide: Express logical certainty about the present or past: 95% sure TRUE = MUST ('Her lights are off; she must have gone home'). 50% possible = MIGHT / COULD ('He might have missed the bus'). 95% sure IMPOSSIBLE = CAN'T ('You just ate—you can't be hungry already!').",
    exercises: [
      { id: "cg-b2-5", type: "Multiple Choice", prompt: "Karim's umbrella is dripping wet on the floor. He ___ walked through a storm!", answer: "A) must have  B) can't have  C) mustn't have  D) should have -> Answer: A" },
      { id: "cg-b2-6", type: "Fill in the Blank", prompt: "That ___ be Youssef at the door—he flew to London this morning!", answer: "can't | must | mustn't | should -> Answer: can't" },
      { id: "cg-b2-7", type: "Word Scramble", prompt: "They might have forgotten to attach the final slides.", answer: "They might have forgotten to attach the final slides." }
    ]
  },

  // UNIT 4: C1–C2 ADVANCED & BUSINESS MASTERY
  {
    id: "cam-g-c1-1",
    title: "Inversion, Cleft Sentences & Participles",
    level: "C1",
    track: "Grammar",
    program: "Advanced Grammar · Martin Hewings",
    duration: "45 min",
    notes: "Martin Hewings: Use negative adverbial inversion at the start of a sentence for dramatic emphasis: 'Never have I witnessed...', 'Not only did the campaign boost leads, it also cut costs', 'Seldom do we encounter...'. Use Wh-clefts ('What matters most is clarity') to spotlight key ideas.",
    exercises: [
      { id: "cg-c1-1", type: "Multiple Choice", prompt: "Choose the grammatically accurate inverted C1 sentence:", answer: "A) Not only she speaks English, she writes novels.  B) Not only does she speak English, but she also writes novels.  C) Never I have seen such progress.  D) Seldom we hear feedback like that. -> Answer: B" },
      { id: "cg-c1-2", type: "Fill in the Blank", prompt: "Never ___ I seen a cohort gain fluency so rapidly.", answer: "have | did | am | was -> Answer: have" },
      { id: "cg-c1-3", type: "Word Scramble", prompt: "What truly set her presentation apart was her calm delivery.", answer: "What truly set her presentation apart was her calm delivery." },
      { id: "cg-c1-4", type: "Writing Prompt", prompt: "Rewrite 'I had barely opened my laptop when the client called' using inverted 'Hardly had I...'.", answer: "Target: Hardly had I opened my laptop when the client called." }
    ]
  },
  {
    id: "cam-p-c1-1",
    title: "Contrastive Stress & Executive Intonation",
    level: "C1",
    track: "Pronunciation",
    program: "Pronunciation · Advanced",
    duration: "35 min",
    notes: "Martin Hewings: Contrastive stress shifts meaning without changing a single word ('I asked for TUESDAY's report, not Wednesday's'). Rising intonation on question tags signals genuine curiosity ('You've met Walid, haven't you? ↗'), whereas falling tone signals expected agreement ('Great session, wasn't it? ↘').",
    exercises: [
      { id: "cp-c1-1", type: "Match Pairs", prompt: "Match each intonation pattern to its speaker intention:", answer: "Rising tag (↗) = Genuine question / unsure | Falling tag (↘) = Seeking agreement | Contrastive stress = Correcting or emphasizing one detail | Thought-group pause = Giving listeners processing time" },
      { id: "cp-c1-2", type: "Multiple Choice", prompt: "If your manager says 'We need to cut COSTS, not quality', what is highlighted?", answer: "A) Equal stress everywhere  B) Contrastive focus distinguishing two nouns  C) Rising question pitch  D) Silent consonants -> Answer: B" },
      { id: "cp-c1-3", type: "Speaking Task", prompt: "Deliver this sentence twice—first stressing 'YOUR' team, then stressing 'TODAY': 'We need YOUR team to ship TODAY.'", answer: "Key phrases: YOUR team (contrast) · ship TODAY (urgency) · clear pause" }
    ]
  },
  {
    id: "cam-v-c1-1",
    title: "Academic & Executive Register",
    level: "C1",
    track: "Vocabulary",
    program: "Academic & Business Vocabulary",
    duration: "40 min",
    notes: "Academic & Business Vocabulary: Elevate informal phrasing into crisp C1 precision: replace 'make risk smaller' -> MITIGATE RISK; 'help teamwork grow' -> FOSTER COLLABORATION; 'prove your idea' -> SUBSTANTIATE A CLAIM; 'share budget' -> ALLOCATE RESOURCES.",
    exercises: [
      { id: "cv-c1-1", type: "Match Pairs", prompt: "Upgrade each everyday phrase to C1 executive register:", answer: "reduce danger = mitigate risk | back up with proof = substantiate a claim | divide funds smartly = allocate resources | encourage teamwork = foster collaboration" },
      { id: "cv-c1-2", type: "Fill in the Blank", prompt: "Before expanding to new markets, we must ___ potential currency risks.", answer: "mitigate | shrink | drop | lose -> Answer: mitigate" },
      { id: "cv-c1-3", type: "Flashcard Flip", prompt: "Substantiate a claim", answer: "C1 Academic/Executive Verb Collocation: Provide concrete data, examples, or evidence to prove an argument." },
      { id: "cv-c1-4", type: "Writing Prompt", prompt: "Write a 3-sentence executive summary using at least two C1 verbs: mitigate, foster, allocate, or substantiate.", answer: "Check clear register, formal connectors (Furthermore / Consequently), and concise tone." }
    ]
  },
  {
    id: "cam-v-c1-2",
    title: "Advanced Idioms & Nuanced Collocations",
    level: "C1",
    track: "Idioms & Collocations",
    program: "Idioms · Advanced",
    duration: "35 min",
    notes: "O'Dell & McCarthy: Master subtle C1 expressions used by fluent professionals & IELTS Band 8+ speakers: READ BETWEEN THE LINES (understand hidden meaning), MOVE THE GOALPOSTS (unfairly change rules mid-way), A BLESSING IN DISGUISE (bad event that brings good results), FOOD FOR THOUGHT (an idea worth reflecting on).",
    exercises: [
      { id: "cv-c1-5", type: "Match Pairs", prompt: "Match each C1 idiom to its subtle meaning:", answer: "read between the lines = infer unspoken meaning | move the goalposts = change rules unfairly mid-process | a blessing in disguise = hidden benefit in a setback | food for thought = idea worth serious reflection" },
      { id: "cv-c1-6", type: "Flashcard Flip", prompt: "Move the goalposts", answer: "C1 Idiom: Unfairly change the target, criteria, or rules after someone has already started working toward them." },
      { id: "cv-c1-7", type: "Multiple Choice", prompt: "Her email sounded polite, yet if you ___, she clearly had concerns about the deadline.", answer: "A) break the ice  B) read between the lines  C) hit the road  D) call it a day -> Answer: B" }
    ]
  }
];

const CORE_CURRICULUM_COURSES = [
  {
    id: "crs-cam-elem",
    title: "Essential English Foundation (A1–A2)",
    level: "A2",
    program: "Essential English",
    theme: "indigo",
    description: "Complete Elementary foundation combining Raymond Murphy's grammar essentials, minimal-pair & -ed pronunciation, and core Make/Do/Have/Take collocations.",
    lessons: [
      { id: "cm-e-1", title: "1. Grammar: Present Simple vs. Continuous", duration: "30 min", notes: "Habits & permanent truths vs. right-now actions + state verbs (know, want, believe)." },
      { id: "cm-e-2", title: "2. Pronunciation: /ɪ/ vs. /iː/ & Regular -ed", duration: "25 min", notes: "Distinguish ship/sheep cleanly and pronounce past -ed endings as /t/, /d/, or /ɪd/ without extra syllables." },
      { id: "cm-e-3", title: "3. Vocabulary: Make, Do, Have & Take", duration: "25 min", notes: "Build automatic everyday collocations: make a mistake, do research, have a break, take notes." }
    ],
    exercises: [
      { id: "cme-1", type: "Multiple Choice", prompt: "Which sentence correctly uses Present Continuous?", answer: "A) She is knowing the answer.  B) Look! It is raining outside right now.  C) Every day I am drinking coffee.  D) He is wanting water. -> Answer: B" },
      { id: "cme-2", type: "Match Pairs", prompt: "Match minimal pairs and past -ed sounds:", answer: "ship = Short /ɪ/ | sheep = Long /iː/ | worked = /t/ sound | wanted = /ɪd/ syllable" },
      { id: "cme-3", type: "Fill in the Blank", prompt: "Always ___ detailed notes during your live Zoom coaching call.", answer: "take | make | do | say -> Answer: take" },
      { id: "cme-4", type: "Word Scramble", prompt: "Could I have an iced coffee to go please?", answer: "Could I have an iced coffee to go please?" }
    ]
  },
  {
    id: "crs-cam-inter",
    title: "Intermediate English Mastery (B1)",
    level: "B1",
    program: "Intermediate English",
    theme: "teal",
    description: "Raymond Murphy's Intermediate Grammar, Mark Hancock's Word Stress & Schwa /ə/, and high-frequency Phrasal Verbs by McCarthy & O'Dell.",
    lessons: [
      { id: "cm-i-1", title: "1. Grammar: Present Perfect vs. Past Simple", duration: "40 min", notes: "Contrast unfinished time (since, for, yet, already) with finished past markers (yesterday, in 2023)." },
      { id: "cm-i-2", title: "2. Pronunciation: Word Stress & Schwa /ə/", duration: "30 min", notes: "Unstress weak syllables smoothly with schwa /ə/ and nail multi-syllable stress patterns." },
      { id: "cm-i-3", title: "3. Phrasal Verbs: Workplace & Daily Fluency", duration: "35 min", notes: "Master put off, bring up, carry out, run out of, and look forward to + -ing." }
    ],
    exercises: [
      { id: "cmi-1", type: "Fill in the Blank", prompt: "Nadia has lived in Casablanca ___ five years.", answer: "for | since | during | ago -> Answer: for" },
      { id: "cmi-2", type: "Match Pairs", prompt: "Match each phrasal verb to its everyday meaning:", answer: "put off = postpone | bring up = mention a topic | carry out = conduct | look forward to = feel excited about" },
      { id: "cmi-3", type: "Multiple Choice", prompt: "Where is the primary stress in 'pho-TO-gra-phy'?", answer: "A) 1st syllable (PHO)  B) 2nd syllable (TO)  C) 3rd syllable (gra)  D) 4th syllable (phy) -> Answer: B" },
      { id: "cmi-4", type: "Speaking Task", prompt: "Tell a 45-second story comparing what you've achieved this year (Present Perfect) vs. what you did last summer (Past Simple).", answer: "Key phrases: Since January I've · Last summer I · Looking forward to" }
    ]
  },
  {
    id: "crs-cam-upper",
    title: "Upper-Intermediate Fluency (B2)",
    level: "B2",
    program: "Upper-Intermediate Fluency",
    theme: "indigo",
    description: "Conditionals & Modals of Deduction, Connected Speech linking, and Upper-Intermediate Idioms & Collocations.",
    lessons: [
      { id: "cm-u-1", title: "1. Grammar: Conditionals & Modals of Deduction", duration: "45 min", notes: "Hypothetical 2nd & 3rd conditionals plus logical certainty (must have, might have, can't have)." },
      { id: "cm-u-2", title: "2. Pronunciation: Connected Speech & Linking", duration: "35 min", notes: "Join consonant-to-vowel boundaries ('pick_it_up', 'first_of_all') and reduce weak forms naturally." },
      { id: "cm-u-3", title: "3. Collocations & Idioms: Natural Conversation", duration: "35 min", notes: "Speak vividly with heavy rain, bitter disappointment, hit the nail on the head, and sit on the fence." }
    ],
    exercises: [
      { id: "cmu-1", type: "Multiple Choice", prompt: "His desk is completely empty and his coat is gone—he ___ left early.", answer: "A) must have  B) can't have  C) wouldn't have  D) should be -> Answer: A" },
      { id: "cmu-2", type: "Match Pairs", prompt: "Match connected speech links and idioms:", answer: "pick it up = pi-ki-tup | first of all = firs-to-vall | sit on the fence = stay neutral | hit the nail on the head = be spot on" },
      { id: "cmu-3", type: "Fill in the Blank", prompt: "If our team ___ earlier, we would have reached the summit before sunset.", answer: "had started | started | would start | starts -> Answer: had started" },
      { id: "cmu-4", type: "Speaking Task", prompt: "Practice connected speech aloud for 45s: answer what you would do if you could live in any city for a year.", answer: "Key phrases: If I lived · first_of_all · what_I'd_love · pick_up_a_language" }
    ]
  },
  {
    id: "crs-cam-adv",
    title: "Advanced & Business Mastery (C1)",
    level: "C1",
    program: "Advanced English Mastery",
    theme: "rose",
    description: "Martin Hewings' Advanced Grammar (Inversion & Clefts), Contrastive Stress & Intonation, and C1 Executive Vocabulary & Idioms by O'Dell & McCarthy.",
    lessons: [
      { id: "cm-a-1", title: "1. Advanced Grammar: Inversion & Clefts", duration: "45 min", notes: "Command formal emphasis with 'Never have I...', 'Not only did...', and Wh-cleft framing." },
      { id: "cm-a-2", title: "2. Advanced Pronunciation: Contrastive Intonation", duration: "35 min", notes: "Shape listener focus with contrastive word stress, thought-group pauses, and rising/falling tags." },
      { id: "cm-a-3", title: "3. Business & Idioms: Executive Register", duration: "40 min", notes: "Deploy C1 verbs (mitigate, substantiate, allocate, foster) and idioms (read between the lines, move the goalposts)." }
    ],
    exercises: [
      { id: "cma-1", type: "Fill in the Blank", prompt: "Not only ___ our learners gain fluency, they also build executive confidence.", answer: "do | are | have | were -> Answer: do" },
      { id: "cma-2", type: "Match Pairs", prompt: "Match each C1 executive expression to its meaning:", answer: "mitigate risk = reduce potential impact | substantiate a claim = back up with data | read between the lines = catch implied meaning | move the goalposts = alter rules mid-way" },
      { id: "cma-3", type: "Word Scramble", prompt: "What truly distinguishes great speakers is contrastive stress.", answer: "What truly distinguishes great speakers is contrastive stress." },
      { id: "cma-4", type: "Writing Prompt", prompt: "Write a 4-sentence executive recommendation using one inverted structure ('Not only did...') and two C1 collocations.", answer: "Include clear framing, precise verbs (mitigate/foster/allocate), and crisp closing." }
    ]
  }
];

function sanitizeLegacyCurriculumText(val) {
  if (typeof val !== "string" || !val) return val;
  return val
    .replace(/\bCambridge\s+/gi, "")
    .replace(/\bEssential\s+Grammar\s+in\s+Use\b/gi, "Essential Grammar")
    .replace(/\bEnglish\s+Grammar\s+in\s+Use\b/gi, "Intermediate Grammar")
    .replace(/\bAdvanced\s+Grammar\s+in\s+Use\b/gi, "Advanced Grammar")
    .replace(/\bGrammar\s+in\s+Use\b/gi, "Grammar")
    .replace(/\bEnglish\s+Pronunciation\s+in\s+Use\s+Advanced\b/gi, "Advanced Pronunciation")
    .replace(/\bAdvanced\s+Pronunciation\s+in\s+Use\b/gi, "Advanced Pronunciation")
    .replace(/\bEnglish\s+Pronunciation\s+in\s+Use\b/gi, "Pronunciation")
    .replace(/\bPronunciation\s+in\s+Use\b/gi, "Pronunciation")
    .replace(/\bEnglish\s+Vocabulary\s+in\s+Use\b/gi, "Vocabulary")
    .replace(/\bVocabulary\s*&\s*Business\s+Vocabulary\s+in\s+Use\b/gi, "Academic & Business Vocabulary")
    .replace(/\bAcademic\s*&\s*Business\s+Vocabulary\s+in\s+Use\b/gi, "Academic & Business Vocabulary")
    .replace(/\bVocabulary\s*&\s*Idioms\s+in\s+Use\b/gi, "Vocabulary & Idioms")
    .replace(/\bVocabulary\s+in\s+Use\b/gi, "Vocabulary")
    .replace(/\bEnglish\s+Phrasal\s+Verbs\s+in\s+Use\b/gi, "Phrasal Verbs")
    .replace(/\bPhrasal\s+Verbs\s+in\s+Use\b/gi, "Phrasal Verbs")
    .replace(/\bEnglish\s+Collocations\s*&\s*Idioms\s+in\s+Use\b/gi, "Collocations & Idioms")
    .replace(/\bCollocations\s*&\s*Idioms\s+in\s+Use\b/gi, "Collocations & Idioms")
    .replace(/\bEnglish\s+Idioms\s+in\s+Use\s+Advanced\b/gi, "Advanced Idioms")
    .replace(/\bBusiness\s*&\s*Idioms\s+in\s+Use\b/gi, "Business & Idioms")
    .replace(/\bIdioms\s+in\s+Use\b/gi, "Idioms")
    .replace(/\bEssential\s+English\s+in\s+Use\b/gi, "Essential English")
    .replace(/\bIntermediate\s+English\s+in\s+Use\b/gi, "Intermediate English")
    .replace(/\bUpper-Intermediate\s+Fluency\s+in\s+Use\b/gi, "Upper-Intermediate Fluency")
    .replace(/\bAdvanced\s*&\s*Business\s+Mastery\s+in\s+Use\b/gi, "Advanced & Business Mastery")
    .replace(/\s+\bin\s+Use\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// State Store loaded from localStorage
const STORAGE_KEY = "splus_workspace_store_v1";

function loadWorkspaceState() {
  let state = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.kronos_week && parsed.era_invoices) {
        state = parsed;
      }
    }
  } catch (e) {
    console.warn("Storage parse error:", e);
  }
  if (!state) {
    state = JSON.parse(JSON.stringify(DEFAULT_WORKSPACE_DATA));
  }
  // Ensure IDs exist on applications and bookings
  (state.student_applications || []).forEach((app, i) => {
    if (!app.id) app.id = `stu-${i}-${Date.now()}`;
  });
  (state.teacher_applications || []).forEach((app, i) => {
    if (!app.id) app.id = `tea-${i}-${Date.now()}`;
  });
  // Ensure Genius Courses & Learner Dispatches exist for older stored states
  if (!Array.isArray(state.genius_courses) || state.genius_courses.length === 0) {
    state.genius_courses = JSON.parse(JSON.stringify(DEFAULT_WORKSPACE_DATA.genius_courses));
  }
  // Enrich legacy starter lessons that lacked interactive exercises/notes
  (state.genius_lessons || []).forEach((lesson) => {
    const def = DEFAULT_WORKSPACE_DATA.genius_lessons.find(d => d.id === lesson.id);
    if (def && (!Array.isArray(lesson.exercises) || lesson.exercises.length === 0)) {
      lesson.exercises = JSON.parse(JSON.stringify(def.exercises));
      if (!lesson.notes) lesson.notes = def.notes;
    } else if (def && def.id === "les-4" && !lesson.exercises.some(x => x.type === "Match Pairs") && lesson.exercises.length === 2) {
      lesson.exercises = JSON.parse(JSON.stringify(def.exercises));
    }
  });
  if (!Array.isArray(state.learner_dispatches)) {
    state.learner_dispatches = [];
  }
  if (!state.genius_completed || typeof state.genius_completed !== "object") {
    state.genius_completed = {};
  }
  const legacySeeded = Boolean(state.core_curriculum_seeded || state.cambridge_curriculum_seeded);
  if ("cambridge_curriculum_seeded" in state) {
    delete state.cambridge_curriculum_seeded;
  }
  // Auto-seed full Core curriculum once for both new and existing workspaces
  if (!legacySeeded) {
    state.genius_lessons = Array.isArray(state.genius_lessons) ? state.genius_lessons : [];
    const existingLessonIds = new Set(state.genius_lessons.map(l => l.id));
    CORE_CURRICULUM_LESSONS.forEach((cl) => {
      if (!existingLessonIds.has(cl.id)) {
        state.genius_lessons.push(JSON.parse(JSON.stringify(cl)));
      }
    });
    const existingCourseIds = new Set((state.genius_courses || []).map(c => c.id));
    CORE_CURRICULUM_COURSES.forEach((cc) => {
      if (!existingCourseIds.has(cc.id)) {
        state.genius_courses.push(JSON.parse(JSON.stringify(cc)));
      }
    });
    state.core_curriculum_seeded = true;
  } else {
    state.core_curriculum_seeded = true;
  }
  // Migrate any previously stored items so no legacy brand/book titles remain while keeping content & authors
  const coreLessonMap = new Map(CORE_CURRICULUM_LESSONS.map(l => [l.id, l]));
  (state.genius_lessons || []).forEach((lesson) => {
    const fresh = coreLessonMap.get(lesson.id);
    if (fresh) {
      lesson.title = fresh.title;
      lesson.track = fresh.track;
      lesson.program = fresh.program;
      lesson.notes = fresh.notes;
      lesson.exercises = JSON.parse(JSON.stringify(fresh.exercises));
    } else {
      if (lesson.title) lesson.title = sanitizeLegacyCurriculumText(lesson.title);
      if (lesson.track) lesson.track = sanitizeLegacyCurriculumText(lesson.track);
      if (lesson.program) lesson.program = sanitizeLegacyCurriculumText(lesson.program);
      if (lesson.notes) lesson.notes = sanitizeLegacyCurriculumText(lesson.notes);
      (lesson.exercises || []).forEach((ex) => {
        if (ex.prompt) ex.prompt = sanitizeLegacyCurriculumText(ex.prompt);
        if (ex.answer) ex.answer = sanitizeLegacyCurriculumText(ex.answer);
      });
    }
  });
  const coreCourseMap = new Map(CORE_CURRICULUM_COURSES.map(c => [c.id, c]));
  (state.genius_courses || []).forEach((course) => {
    const fresh = coreCourseMap.get(course.id);
    if (fresh) {
      course.title = fresh.title;
      course.program = fresh.program;
      course.description = fresh.description;
      course.lessons = JSON.parse(JSON.stringify(fresh.lessons));
      course.exercises = JSON.parse(JSON.stringify(fresh.exercises));
    } else {
      if (course.title) course.title = sanitizeLegacyCurriculumText(course.title);
      if (course.program) course.program = sanitizeLegacyCurriculumText(course.program);
      if (course.description) course.description = sanitizeLegacyCurriculumText(course.description);
      (course.lessons || []).forEach((m) => {
        if (m.title) m.title = sanitizeLegacyCurriculumText(m.title);
        if (m.notes) m.notes = sanitizeLegacyCurriculumText(m.notes);
      });
      (course.exercises || []).forEach((ex) => {
        if (ex.prompt) ex.prompt = sanitizeLegacyCurriculumText(ex.prompt);
        if (ex.answer) ex.answer = sanitizeLegacyCurriculumText(ex.answer);
      });
    }
  });
  return state;
}

let APP_STATE = loadWorkspaceState();

function saveWorkspaceState() {
  try {
    // Bound collections to prevent QuotaExceededError under extreme volume
    const MAX_ITEMS = 500;
    ['student_applications', 'teacher_applications', 'booking_requests', 'era_invoices', 'notifications'].forEach(key => {
      if (Array.isArray(APP_STATE[key]) && APP_STATE[key].length > MAX_ITEMS) {
        APP_STATE[key] = APP_STATE[key].slice(0, MAX_ITEMS);
      }
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(APP_STATE));
  } catch (e) {
    console.error("Save state error, attempting aggressive pruning:", e);
    try {
      ['student_applications', 'teacher_applications', 'booking_requests', 'era_invoices', 'notifications'].forEach(key => {
        if (Array.isArray(APP_STATE[key])) {
          APP_STATE[key] = APP_STATE[key].slice(0, 100);
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(APP_STATE));
    } catch (err2) {
      console.error("Critical storage error:", err2);
    }
  }
}

// Global Selections & Media Store
const MEDIA_CACHE = new Map();
const BLOB_URL_CACHE = new Map();
const MEDIA_DB_NAME = "splus_genius_media_v1";
const MEDIA_STORE_NAME = "assets";

function openMediaDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(MEDIA_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
        db.createObjectStore(MEDIA_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveMediaAsset(id, value) {
  if (!id || !value) return;
  MEDIA_CACHE.set(id, value);
  try {
    const db = await openMediaDb();
    await new Promise((res, rej) => {
      const tx = db.transaction(MEDIA_STORE_NAME, "readwrite");
      tx.objectStore(MEDIA_STORE_NAME).put(value, id);
      tx.oncomplete = res;
      tx.onerror = () => rej(tx.error);
    });
  } catch (err) {
    console.warn("IndexedDB media save fallback:", err);
  }
}

async function hydrateAllMediaAssets() {
  try {
    const db = await openMediaDb();
    await new Promise((res, rej) => {
      const tx = db.transaction(MEDIA_STORE_NAME, "readonly");
      const store = tx.objectStore(MEDIA_STORE_NAME);
      const req = store.openCursor();
      req.onsuccess = (ev) => {
        const cursor = ev.target.result;
        if (cursor) {
          MEDIA_CACHE.set(cursor.key, cursor.value);
          cursor.continue();
        } else {
          res();
        }
      };
      req.onerror = () => rej(req.error);
    });
  } catch (err) {
    console.warn("Media hydration skipped:", err);
  }
}

function resolveMediaValue(entry) {
  if (!entry) return "";
  if (entry.mediaId && MEDIA_CACHE.has(entry.mediaId)) {
    const cached = MEDIA_CACHE.get(entry.mediaId);
    if (typeof Blob !== "undefined" && cached instanceof Blob) {
      if (BLOB_URL_CACHE.has(entry.mediaId)) return BLOB_URL_CACHE.get(entry.mediaId);
      const url = URL.createObjectURL(cached);
      BLOB_URL_CACHE.set(entry.mediaId, url);
      return url;
    }
    return cached;
  }
  return entry.dataUrl || entry.html || entry.rawText || "";
}

function dataUrlToBlobUrl(dataUrl, key) {
  if (!dataUrl || !dataUrl.startsWith("data:")) return dataUrl;
  if (key && BLOB_URL_CACHE.has(key)) return BLOB_URL_CACHE.get(key);
  try {
    const [meta, b64] = dataUrl.split(",");
    const mimeMatch = meta.match(/data:([^;]+)/);
    const mime = mimeMatch ? mimeMatch[1] : "application/octet-stream";
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blobUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
    if (key) BLOB_URL_CACHE.set(key, blobUrl);
    return blobUrl;
  } catch {
    return dataUrl;
  }
}

let selectedGeniusLesson = APP_STATE.genius_lessons[0] || null;
let selectedGeniusCourse = APP_STATE.genius_courses[0] || null;
let activeGeniusTab = "lessons";
let geniusLessonsViewMode = "path"; // "path" | "grid"
let geniusSoundEnabled = true;
let geniusLevelFilter = "ALL";
let geniusTrackFilter = "ALL";
let geniusSearchQuery = "";
let draftLessonExercises = [];
let draftLessonAttachment = null;
let draftLessonVideo = null;
let draftPreviewState = { pageIdx: 0, zoomed: false };
let dispatchPreviewState = { dispatchId: null, pageIdx: 0, zoomed: false };
let lightboxState = { attachment: null, title: "Lesson Material", pageIdx: 0 };
let selectedEraInvoice = APP_STATE.era_invoices[0] || null;
let editingSessionContext = null;

// Kronos Calendar State & Multi-Date Scroll Engine
let kronosAnchorDate = new Date();
function getTodayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
const TODAY_ISO = getTodayISO();

const LEGACY_DAY_MAP = {
  "2026-11-16": "mon",
  "2026-11-17": "tue",
  "2026-11-18": "wed",
  "2026-11-19": "thu",
  "2026-11-20": "fri",
  "2026-11-21": "sat",
  "2026-11-22": "sun"
};

function getSessionsForDate(dateISO) {
  let list = APP_STATE.kronos_week[dateISO];
  if (Array.isArray(list) && list.length > 0) return list;
  const legacyKey = LEGACY_DAY_MAP[dateISO];
  if (legacyKey && Array.isArray(APP_STATE.kronos_week[legacyKey])) {
    return APP_STATE.kronos_week[legacyKey];
  }
  return list || [];
}

function findSessionAndBucket(id) {
  for (const key of Object.keys(APP_STATE.kronos_week)) {
    const list = APP_STATE.kronos_week[key];
    if (Array.isArray(list)) {
      const idx = list.findIndex(s => s.id === id);
      if (idx !== -1) {
        return { bucket: key, index: idx, session: list[idx] };
      }
    }
  }
  return null;
}

function scrollKronosToToday() {
  const container = document.getElementById("kronosScrollContainer");
  const todayCol = document.querySelector(".kronos-day-col.col-today");
  if (container && todayCol) {
    const containerWidth = container.clientWidth;
    container.scrollTo({
      left: todayCol.offsetLeft - (containerWidth / 2) + (todayCol.offsetWidth / 2),
      behavior: "smooth"
    });
  }
}

// DOM References
const toastEl = document.querySelector("[data-portal-message]");
const navButtons = document.querySelectorAll("[data-nav-target]");
const viewPanels = document.querySelectorAll("[data-admin-panel]");
const sampleToggles = document.querySelectorAll("[data-toggle-sample]");
const userEmailEl = document.querySelector("[data-user-email]");
const signOutBtn = document.querySelector("[data-sign-out]");

function showToast(message, type = "success") {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.className = `admin-toast-message ${type}`;
  toastEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  setTimeout(() => {
    toastEl.className = "admin-toast-message";
  }, 4000);
}

// Pagination & Search Filter State for High Volume Scaling
const PAGINATION = {
  booking_requests: { page: 1, pageSize: 8, search: "" },
  student_applications: { page: 1, pageSize: 8, search: "" },
  teacher_applications: { page: 1, pageSize: 8, search: "" },
  era_invoices: { page: 1, pageSize: 8, search: "" },
  customers: { page: 1, pageSize: 8, search: "" }
};

function renderPaginationBar(tableKey, totalItems) {
  const container = document.querySelector(`[data-pagination="${tableKey}"]`);
  if (!container) return;
  const config = PAGINATION[tableKey];
  const totalPages = Math.max(1, Math.ceil(totalItems / config.pageSize));
  if (config.page > totalPages) config.page = totalPages;

  const startItem = totalItems === 0 ? 0 : (config.page - 1) * config.pageSize + 1;
  const endItem = Math.min(totalItems, config.page * config.pageSize);

  container.innerHTML = `
    <div>Showing <strong>${startItem}–${endItem}</strong> of <strong>${totalItems}</strong> entries</div>
    <div class="table-pagination-controls">
      <button type="button" class="table-pagination-btn" data-page-action="prev" data-table="${tableKey}" ${config.page <= 1 ? "disabled" : ""}>Previous</button>
      <span style="font-weight: 600; padding: 0 4px;">Page ${config.page} / ${totalPages}</span>
      <button type="button" class="table-pagination-btn" data-page-action="next" data-table="${tableKey}" ${config.page >= totalPages ? "disabled" : ""}>Next</button>
    </div>
  `;
}

// View Switching
function switchView(targetView) {
  APP_STATE.active_nav = targetView;
  saveWorkspaceState();
  navButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.navTarget === targetView);
  });
  viewPanels.forEach(panel => {
    panel.hidden = panel.dataset.adminPanel !== targetView;
  });
  renderCurrentView();
  if (targetView === "kronos") {
    setTimeout(scrollKronosToToday, 60);
  }
}

function renderCurrentView() {
  calculateStats();
  renderOverview();
  renderKronos();
  renderGenius();
  renderLiveClassroomView();
  renderEra();
  renderCustomers();
  renderNotifications();
  renderApplications();
  renderClassSlots();
  renderNewsletter();
}

// Calculate dynamic stats
function calculateStats() {
  const allSessions = Object.values(APP_STATE.kronos_week).flat();
  const todaySessions = getSessionsForDate(TODAY_ISO);
  const overdueInvoices = APP_STATE.era_invoices.filter(i => (i.status || "").toLowerCase() === "overdue");
  const uniqueStudents = new Set([
    ...allSessions.map(s => s.student),
    ...APP_STATE.era_invoices.map(i => i.name)
  ]).size;

  const outstandingMAD = APP_STATE.era_invoices
    .filter(i => (i.status || "").toLowerCase() !== "paid")
    .reduce((sum, i) => sum + (Number(i.mad) || 0), 0);

  const paidThisMonthMAD = APP_STATE.era_invoices
    .filter(i => (i.status || "").toLowerCase() === "paid")
    .reduce((sum, i) => sum + (Number(i.mad) || 0), 0);

  // Update Overview stats
  const statStudents = document.querySelector('[data-stat="active_students"]');
  const statOverdue = document.querySelector('[data-stat="overdue_invoices"]');
  const statToday = document.querySelector('[data-stat="sessions_today"]');
  const statLessons = document.querySelector('[data-stat="lessons_week"]');

  if (statStudents) statStudents.textContent = uniqueStudents;
  if (statOverdue) statOverdue.textContent = overdueInvoices.length;
  if (statToday) statToday.textContent = todaySessions.length;
  if (statLessons) statLessons.textContent = APP_STATE.genius_lessons.length;

  // Update Era stats
  const eraOut = document.querySelector('[data-stat="era_outstanding"]');
  const eraPaid = document.querySelector('[data-stat="era_paid_month"]');
  const eraOver = document.querySelector('[data-stat="era_overdue"]');
  const eraRem = document.querySelector('[data-stat="era_reminders"]');

  if (eraOut) eraOut.textContent = outstandingMAD.toLocaleString();
  if (eraPaid) eraPaid.textContent = paidThisMonthMAD.toLocaleString();
  if (eraOver) eraOver.textContent = overdueInvoices.length;
  if (eraRem) eraRem.textContent = APP_STATE.era_invoices.reduce((acc, i) => acc + (i.reminders ? i.reminders.length : 0), 0);
}

// RENDER: OVERVIEW
function renderOverview() {
  const sessionsTbody = document.querySelector('[data-tbody="overview_sessions"]');
  if (sessionsTbody) {
    const todaySessions = getSessionsForDate(TODAY_ISO);
    if (todaySessions.length === 0) {
      sessionsTbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--admin-muted); padding: 18px;">No sessions scheduled for today.</td></tr>`;
    } else {
      sessionsTbody.innerHTML = todaySessions.map(s => {
        const isPending = (s.status || "").toLowerCase() === "pending";
        return `
          <tr>
            <td style="font-weight: 700;">${s.time}</td>
            <td>${s.student}</td>
            <td style="color: var(--admin-muted);">${s.teacher || "Chihab"}</td>
            <td><span class="badge-pill ${isPending ? 'pending' : 'confirmed'}">${s.status}</span></td>
            <td>
              <div class="table-actions-cell">
                <button type="button" class="btn-xs btn-xs-primary" data-action="launch-session-live" data-title="${escapeHtml(`${s.program} · ${s.student}`)}" data-program="${escapeHtml(s.program)}" data-code="SPLUS-${escapeHtml(String(s.id || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-5) || 'LIVE')}">🎥 Live</button>
                ${isPending ? `<button type="button" class="btn-xs btn-xs-success" data-action="approve-session" data-id="${s.id}">Approve</button>` : ''}
                <button type="button" class="btn-xs btn-xs-danger" data-action="delete-session" data-id="${s.id}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  const invoicesTbody = document.querySelector('[data-tbody="overview_invoices"]');
  if (invoicesTbody) {
    const attentionInvoices = APP_STATE.era_invoices.filter(i => (i.status || "").toLowerCase() !== "paid");
    if (attentionInvoices.length === 0) {
      invoicesTbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--admin-muted); padding: 18px;">All invoices are settled!</td></tr>`;
    } else {
      invoicesTbody.innerHTML = attentionInvoices.map(inv => {
        const isOverdue = (inv.status || "").toLowerCase() === "overdue";
        return `
          <tr>
            <td style="font-weight: 650; color: var(--admin-primary);">${inv.id}</td>
            <td>${inv.name}</td>
            <td style="font-weight: 650;">${inv.mad}</td>
            <td><span class="badge-pill ${isOverdue ? 'overdue' : 'due'}">${inv.status}</span></td>
            <td>
              <div class="table-actions-cell">
                <button type="button" class="btn-xs btn-xs-success" data-action="pay-invoice" data-id="${inv.id}">Pay</button>
                <button type="button" class="btn-xs btn-xs-danger" data-action="delete-invoice" data-id="${inv.id}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }
  }
}

// RENDER: KRONOS SCHEDULE (Multi-Date Scrollable Extended Engine)
function renderKronos() {
  const grid = document.getElementById("kronosWeekGrid");
  if (!grid) return;

  const todayStr = TODAY_ISO;
  let pendingCount = 0;
  let totalHours = 0;

  // Generate 28 scrollable days around kronosAnchorDate (-7 days past to +20 days future)
  const daysToShow = [];
  const base = new Date(kronosAnchorDate);
  base.setHours(0, 0, 0, 0);

  for (let offset = -7; offset <= 20; offset++) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const iso = `${yyyy}-${mm}-${dd}`;
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    daysToShow.push({
      dateObj: d,
      iso: iso,
      dayName: dayNames[d.getDay()],
      dayNum: d.getDate(),
      monthName: monthNames[d.getMonth()],
      isToday: iso === todayStr,
      isPast: iso < todayStr
    });
  }

  // Update subtitle
  const subTitle = document.getElementById("kronosWeekSubtitle");
  if (subTitle && daysToShow.length) {
    const startD = daysToShow[0];
    const endD = daysToShow[daysToShow.length - 1];
    subTitle.textContent = `Schedule from ${startD.dayNum} ${startD.monthName} to ${endD.dayNum} ${endD.monthName} ${endD.dateObj.getFullYear()}. Browse past & upcoming dates. Past dates are view-only.`;
  }

  grid.innerHTML = daysToShow.map(dayInfo => {
    const items = getSessionsForDate(dayInfo.iso);
    const colClass = dayInfo.isToday ? "col-today" : (dayInfo.isPast ? "col-past" : "col-future");

    const sessionsHtml = items.length === 0
      ? `<div style="font-size: 11.5px; color: #94a3b8; text-align: center; padding: 24px 0;">No sessions</div>`
      : items.map(item => {
          const isPending = (item.status || "").toLowerCase() === "pending";
          if (isPending) pendingCount++;
          totalHours += 1;
          return `
            <div class="kronos-session-card ${isPending ? 'is-pending' : ''}" data-session-click="${item.id}" data-date="${dayInfo.iso}">
              <div class="kronos-card-header">
                <span class="kronos-session-time">${item.time}</span>
                <span class="badge-pill ${isPending ? 'pending' : 'confirmed'}" style="font-size: 10px; padding: 2px 7px;">${item.status}</span>
              </div>
              <div class="kronos-session-info">${item.student} · ${item.program}</div>
              <div class="kronos-card-actions">
                <button type="button" class="btn-xs btn-xs-primary" data-action="launch-session-live" data-title="${escapeHtml(`${item.program} · ${item.student}`)}" data-program="${escapeHtml(item.program)}" data-code="SPLUS-${escapeHtml(String(item.id || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-5) || 'LIVE')}">🎥 Live</button>
                ${isPending ? `<button type="button" class="btn-xs btn-xs-success" data-action="approve-session" data-id="${item.id}">Approve</button>` : ''}
                <button type="button" class="btn-xs btn-xs-danger" data-action="delete-session" data-id="${item.id}">Delete</button>
              </div>
            </div>
          `;
        }).join("");

    return `
      <div class="kronos-day-col ${colClass}" data-kronos-col="${dayInfo.iso}">
        <div class="kronos-day-header">
          <span>${dayInfo.dayName} ${dayInfo.dayNum} ${dayInfo.monthName}</span>
          ${dayInfo.isToday ? `<span class="today-badge">(Today)</span>` : (dayInfo.isPast ? `<span class="badge-pill overdue" style="font-size: 10px; padding: 1px 6px;">Past</span>` : '')}
        </div>
        <div class="kronos-day-sessions" data-kronos-date="${dayInfo.iso}">
          ${sessionsHtml}
        </div>
        ${dayInfo.isPast ? `
          <button type="button" class="btn-add-session-day btn-disabled-past" disabled title="Past date — booking disabled">Booking closed</button>
        ` : `
          <button type="button" class="btn-add-session-day" data-add-to-date="${dayInfo.iso}">+ Add Session</button>
        `}
      </div>
    `;
  }).join("");

  // Update teacher hours & stats
  const hoursEl = document.querySelector("#btnApproveTimesheet")?.previousElementSibling?.previousElementSibling?.previousElementSibling?.previousElementSibling;
  const pendingTextEl = document.querySelector("#btnApproveTimesheet")?.previousElementSibling?.previousElementSibling?.previousElementSibling;
  if (hoursEl) hoursEl.textContent = `Chihab · ${(totalHours * 1.5).toFixed(1)} h scheduled`;
  if (pendingTextEl) pendingTextEl.textContent = `${pendingCount} sessions waiting for approval`;
}

// RENDER: GENIUS LESSONS, COURSE DESIGNER, INTERACTIVE PLAYER & DISPATCHES
function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeImportedHtml(rawHtml) {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(rawHtml || ""), "text/html");
    doc.querySelectorAll("script, iframe, object, embed, applet, base, meta[http-equiv]").forEach(el => el.remove());
    doc.querySelectorAll("*").forEach(el => {
      [...el.attributes].forEach(attr => {
        const name = attr.name.toLowerCase();
        const val = String(attr.value || "").trim().toLowerCase();
        if (name.startsWith("on")) el.removeAttribute(attr.name);
        if ((name === "href" || name === "src" || name === "action") && val.startsWith("javascript:")) {
          el.removeAttribute(attr.name);
        }
      });
    });
    if (doc.head) {
      const style = doc.createElement("style");
      style.textContent = "img, svg, video, table { max-width: 100%; height: auto; } body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 18px; line-height: 1.6; color: #0e132e; }";
      doc.head.appendChild(style);
    }
    return "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
  } catch {
    return `<!DOCTYPE html><html><body><pre style="white-space:pre-wrap;font-family:inherit;">${escapeHtml(rawHtml)}</pre></body></html>`;
  }
}

function formatInlineRichText(str) {
  return escapeHtml(str)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function renderRichDocumentHtml(rawText) {
  const lines = String(rawText || "").split(/\r?\n/);
  const out = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) { out.push("</ul>"); inUl = false; }
    if (inOl) { out.push("</ol>"); inOl = false; }
  };

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      closeLists();
      continue;
    }
    if (/^---+$/.test(trimmed)) {
      closeLists();
      out.push("<hr>");
      continue;
    }
    const hMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (hMatch) {
      closeLists();
      const lvl = hMatch[1].length;
      out.push(`<h${lvl}>${formatInlineRichText(hMatch[2])}</h${lvl}>`);
      continue;
    }
    if (trimmed.startsWith(">")) {
      closeLists();
      out.push(`<blockquote>${formatInlineRichText(trimmed.slice(1).trim())}</blockquote>`);
      continue;
    }
    if (/^[-*•]\s+/.test(trimmed)) {
      if (inOl) { out.push("</ol>"); inOl = false; }
      if (!inUl) { out.push("<ul>"); inUl = true; }
      out.push(`<li>${formatInlineRichText(trimmed.replace(/^[-*•]\s+/, ""))}</li>`);
      continue;
    }
    if (/^\d+[\.\)]\s+/.test(trimmed)) {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (!inOl) { out.push("<ol>"); inOl = true; }
      out.push(`<li>${formatInlineRichText(trimmed.replace(/^\d+[\.\)]\s+/, ""))}</li>`);
      continue;
    }
    closeLists();
    out.push(`<p>${formatInlineRichText(trimmed)}</p>`);
  }
  closeLists();
  return out.join("") || `<p>${escapeHtml(rawText)}</p>`;
}

function getAttachmentPages(att) {
  if (!att) return [];
  if (Array.isArray(att.pages) && att.pages.length > 0) return att.pages;
  if (att.type === "image") {
    return [{ mediaId: att.mediaId || null, dataUrl: att.dataUrl || "", label: att.name || "Page 1" }];
  }
  return [];
}

function getAttachmentBadge(att) {
  if (!att) return "";
  const pages = getAttachmentPages(att);
  if (att.sourceKind === "pdf" || att.type === "pdf") {
    return pages.length ? `📑 PDF · ${pages.length} page${pages.length === 1 ? "" : "s"}` : "📑 Original PDF";
  }
  if (att.type === "html") return "🌐 Original HTML";
  if (att.type === "rich-doc" || att.type === "text") return "📄 Lesson Sheet";
  if (pages.length) return `🖼️ Book Page${pages.length > 1 ? `s (${pages.length})` : ""}`;
  return `📎 ${att.name || "Material"}`;
}

function renderFaithfulMaterialHtml(att, opts = {}) {
  if (!att) return "";
  const viewerKey = opts.viewerKey || "player";
  const zoomed = Boolean(opts.zoomed);
  const pages = getAttachmentPages(att);
  const origPdfUrl = att.originalMediaId
    ? dataUrlToBlobUrl(MEDIA_CACHE.get(att.originalMediaId) || "", att.originalMediaId)
    : (att.type === "pdf" ? dataUrlToBlobUrl(resolveMediaValue(att), att.mediaId || att.name) : "");

  // 1. Visual Page Deck (Book Page Photos & Rendered PDF Pages)
  if (pages.length > 0) {
    const safeIdx = Math.max(0, Math.min(opts.pageIdx || 0, pages.length - 1));
    const currentPage = pages[safeIdx];
    const imgSrc = resolveMediaValue(currentPage);
    const showPills = pages.length > 1 && pages.length <= 10;

    return `
      <div class="genius-faithful-viewer" data-viewer-key="${escapeHtml(viewerKey)}">
        <div class="genius-faithful-toolbar">
          <div class="genius-faithful-meta">
            <span class="genius-material-badge">${escapeHtml(getAttachmentBadge(att))}</span>
            <span>${escapeHtml(att.name || "Imported Lesson")}</span>
            <span style="color:var(--admin-muted);font-weight:600;">· Page ${safeIdx + 1} / ${pages.length}</span>
          </div>
          <div class="genius-faithful-controls">
            ${pages.length > 1 ? `
              <button type="button" class="btn-xs btn-xs-neutral" data-faithful-page="${safeIdx - 1}" data-viewer="${escapeHtml(viewerKey)}" ${safeIdx === 0 ? "disabled" : ""}>← Prev</button>
              ${showPills ? `<div class="genius-page-pills">${pages.map((_, idx) => `<button type="button" class="genius-page-pill ${idx === safeIdx ? "active" : ""}" data-faithful-page="${idx}" data-viewer="${escapeHtml(viewerKey)}">${idx + 1}</button>`).join("")}</div>` : ""}
              <button type="button" class="btn-xs btn-xs-neutral" data-faithful-page="${safeIdx + 1}" data-viewer="${escapeHtml(viewerKey)}" ${safeIdx === pages.length - 1 ? "disabled" : ""}>Next →</button>
            ` : ""}
            <button type="button" class="btn-xs btn-xs-neutral" data-faithful-zoom="${escapeHtml(viewerKey)}">${zoomed ? "Fit View" : "🔍 Zoom"}</button>
            <button type="button" class="btn-xs btn-xs-primary" data-faithful-lightbox="${escapeHtml(viewerKey)}" data-page="${safeIdx}">⤢ Full View</button>
            ${origPdfUrl ? `<a href="${origPdfUrl}" download="${escapeHtml(att.name || "lesson.pdf")}" class="btn-xs btn-xs-neutral" style="text-decoration:none;">⬇ Original PDF</a>` : ""}
          </div>
        </div>
        <div class="genius-faithful-canvas-wrap ${zoomed ? "is-zoomed" : ""}">
          ${imgSrc
            ? `<img src="${imgSrc}" alt="${escapeHtml(currentPage.label || `Page ${safeIdx + 1}`)}" data-faithful-lightbox="${escapeHtml(viewerKey)}" data-page="${safeIdx}">`
            : `<div style="padding:28px;color:var(--admin-muted);font-size:13px;">Loading original lesson page...</div>`}
        </div>
      </div>
    `;
  }

  // 2. HTML Worksheet (Faithful Sandboxed Frame)
  if (att.type === "html") {
    const htmlContent = resolveMediaValue(att);
    return `
      <div class="genius-faithful-viewer" data-viewer-key="${escapeHtml(viewerKey)}">
        <div class="genius-faithful-toolbar">
          <div class="genius-faithful-meta">
            <span class="genius-material-badge">🌐 Original HTML Lesson</span>
            <span>${escapeHtml(att.name || "Worksheet")}</span>
          </div>
          <div class="genius-faithful-controls">
            <button type="button" class="btn-xs btn-xs-primary" data-faithful-lightbox="${escapeHtml(viewerKey)}" data-page="0">⤢ Full View</button>
          </div>
        </div>
        <iframe class="genius-faithful-html-frame" sandbox="allow-same-origin" title="${escapeHtml(att.name || "Imported Lesson")}" srcdoc="${escapeHtml(htmlContent)}"></iframe>
      </div>
    `;
  }

  // 3. Fallback Native PDF Frame (if pdf.js rendering wasn't available)
  if (att.type === "pdf") {
    const pdfSrc = origPdfUrl;
    return `
      <div class="genius-faithful-viewer" data-viewer-key="${escapeHtml(viewerKey)}">
        <div class="genius-faithful-toolbar">
          <div class="genius-faithful-meta">
            <span class="genius-material-badge">📑 Original PDF</span>
            <span>${escapeHtml(att.name || "Document.pdf")}</span>
          </div>
          <div class="genius-faithful-controls">
            ${pdfSrc ? `<a href="${pdfSrc}" download="${escapeHtml(att.name || "lesson.pdf")}" class="btn-xs btn-xs-primary" style="text-decoration:none;">⬇ Download PDF</a>` : ""}
          </div>
        </div>
        ${pdfSrc
          ? `<iframe class="genius-faithful-html-frame" src="${pdfSrc}" title="${escapeHtml(att.name || "PDF Lesson")}"></iframe>`
          : `<div style="padding:24px;color:var(--admin-muted);font-size:13px;">PDF attached (${escapeHtml(att.name || "lesson.pdf")}).</div>`}
      </div>
    `;
  }

  // 4. Structured Rich Document (Markdown / Formatted Lesson Sheet)
  if (att.type === "rich-doc" || att.type === "text") {
    const raw = resolveMediaValue(att);
    return `
      <div class="genius-faithful-viewer" data-viewer-key="${escapeHtml(viewerKey)}">
        <div class="genius-faithful-toolbar">
          <div class="genius-faithful-meta">
            <span class="genius-material-badge">📄 Lesson Sheet</span>
            <span>${escapeHtml(att.name || "Document")}</span>
          </div>
        </div>
        <div class="genius-rich-doc">${renderRichDocumentHtml(raw)}</div>
      </div>
    `;
  }

  return "";
}

function formatVideoDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatFileSizeMb(bytes) {
  if (!bytes || bytes <= 0) return "";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function parseExternalVideoUrl(rawUrl) {
  const url = String(rawUrl || "").trim();
  if (!/^https?:\/\//i.test(url)) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase();
    if (host.includes("youtube.com") || host.includes("youtu.be")) {
      let vidId = "";
      if (host.includes("youtu.be")) {
        vidId = u.pathname.replace(/^\//, "").split("/")[0];
      } else if (u.pathname.startsWith("/shorts/") || u.pathname.startsWith("/embed/")) {
        vidId = u.pathname.split("/")[2] || "";
      } else {
        vidId = u.searchParams.get("v") || "";
      }
      if (/^[a-zA-Z0-9_-]{6,15}$/.test(vidId)) {
        return { mode: "iframe", embedUrl: `https://www.youtube.com/embed/${vidId}`, label: "YouTube Video" };
      }
    }
    if (host.includes("vimeo.com")) {
      const m = u.pathname.match(/\/(\d{5,15})/);
      if (m) {
        return { mode: "iframe", embedUrl: `https://player.vimeo.com/video/${m[1]}`, label: "Vimeo Video" };
      }
    }
    return { mode: "video", srcUrl: url, label: "Video Link" };
  } catch {
    return null;
  }
}

function renderLessonVideoHtml(video) {
  if (!video) return "";
  const metaParts = [
    video.name || video.label || "Lesson Video",
    video.durationStr || "",
    video.sizeStr || ""
  ].filter(Boolean);

  if (video.kind === "url" && video.url) {
    const parsed = parseExternalVideoUrl(video.url);
    if (!parsed) return "";
    return `
      <div class="genius-video-player-card">
        <div class="genius-video-player-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="genius-video-badge">🎬 ${escapeHtml(parsed.label)}</span>
            <span style="color:var(--admin-muted);font-weight:600;">${escapeHtml(video.url)}</span>
          </div>
          <a href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer" class="btn-xs btn-xs-neutral" style="text-decoration:none;">Open Link ↗</a>
        </div>
        <div class="genius-video-frame">
          ${parsed.mode === "iframe"
            ? `<iframe src="${escapeHtml(parsed.embedUrl)}" title="Lesson Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
            : `<video controls playsinline preload="metadata" src="${escapeHtml(parsed.srcUrl)}"></video>`}
        </div>
      </div>
    `;
  }

  const src = resolveMediaValue(video);
  return `
    <div class="genius-video-player-card">
      <div class="genius-video-player-head">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="genius-video-badge">🎬 Lesson Video</span>
          <span>${escapeHtml(metaParts.join(" · "))}</span>
        </div>
        ${src ? `<a href="${src}" download="${escapeHtml(video.name || "lesson-video.mp4")}" class="btn-xs btn-xs-neutral" style="text-decoration:none;">⬇ Download</a>` : ""}
      </div>
      <div class="genius-video-frame">
        ${src
          ? `<video controls playsinline preload="metadata" src="${src}"></video>`
          : `<div style="padding:36px;color:#cbd5e1;font-size:13px;">Loading uploaded video...</div>`}
      </div>
    </div>
  `;
}

const COURSE_TEMPLATES = {
  cam_grammar: {
    title: "Grammar · Full Track",
    level: "B1",
    program: "Grammar Mastery",
    theme: "indigo",
    description: "Complete Raymond Murphy & Martin Hewings Grammar track from Present/Past contrasts through Conditionals, Modals of Deduction, and C1 Inversion.",
    lessons: [
      { id: "tpl-cg-1", title: "Unit 1: Present Simple, Continuous & Perfect", duration: "35 min", notes: "Habits vs. live actions, state verbs, and connecting past to now with since/for/already." },
      { id: "tpl-cg-2", title: "Unit 2: Conditionals & Modals of Deduction", duration: "40 min", notes: "2nd/3rd conditionals plus must have / might have / can't have deduction." },
      { id: "tpl-cg-3", title: "Unit 3: C1 Inversion & Cleft Sentences", duration: "40 min", notes: "Negative adverbials (Never have I..., Not only did...) and emphatic framing." }
    ],
    exercises: [
      { id: "tcg-1", type: "Multiple Choice", prompt: "Select the natural Present Perfect sentence:", answer: "A) I have seen him yesterday.  B) I've worked here since 2022.  C) Did you ever been there?  D) She knows since Monday. -> Answer: B" },
      { id: "tcg-2", type: "Fill in the Blank", prompt: "Hardly ___ we launched the update when positive feedback arrived.", answer: "had | have | did | were -> Answer: had" },
      { id: "tcg-3", type: "Word Scramble", prompt: "If I had known earlier I would have joined.", answer: "If I had known earlier I would have joined." }
    ]
  },
  cam_pronunciation: {
    title: "Pronunciation · Full Track",
    level: "B1",
    program: "Pronunciation Mastery",
    theme: "teal",
    description: "Master clear international English pronunciation (Jonathan Marks, Mark Hancock & Martin Hewings): vowel length (/ɪ/ vs /iː/), regular -ed endings, schwa /ə/, connected speech linking, and intonation.",
    lessons: [
      { id: "tpl-cp-1", title: "Sound Lab 1: Minimal Pairs & -ed Endings", duration: "25 min", notes: "Contrast ship/sheep, live/leave and master /t/, /d/, /ɪd/ past verb endings." },
      { id: "tpl-cp-2", title: "Sound Lab 2: Word Stress & Schwa /ə/", duration: "30 min", notes: "Relax unstressed vowels into /ə/ and hit primary stress in word families." },
      { id: "tpl-cp-3", title: "Sound Lab 3: Connected Speech & Intonation", duration: "35 min", notes: "Link consonant-to-vowel boundaries and use contrastive emphasis in talks." }
    ],
    exercises: [
      { id: "tcp-1", type: "Match Pairs", prompt: "Match sounds & endings cleanly:", answer: "ship = Short /ɪ/ | sheep = Long /iː/ | worked = /t/ ending | decided = /ɪd/ extra syllable" },
      { id: "tcp-2", type: "Multiple Choice", prompt: "Which syllable is stressed in 'com-MU-ni-cate'?", answer: "A) 1st (com)  B) 2nd (MU)  C) 3rd (ni)  D) 4th (cate) -> Answer: B" },
      { id: "tcp-3", type: "Speaking Task", prompt: "Speak aloud using smooth linking: 'First of all, pick it up and look at it carefully.'", answer: "Key phrases: firs-to-vall · pi-ki-tup · loo-kə-tit" }
    ]
  },
  cam_vocabulary: {
    title: "Vocabulary & Idioms",
    level: "B2",
    program: "Vocabulary Mastery",
    theme: "amber",
    description: "McCarthy & O'Dell: Build natural fluency across everyday Make/Do/Have/Take collocations, workplace Phrasal Verbs, and upper-level Idioms.",
    lessons: [
      { id: "tpl-cv-1", title: "Lexis 1: Make, Do, Have & Take Collocations", duration: "25 min", notes: "Natural verb-noun pairings for everyday and classroom fluency." },
      { id: "tpl-cv-2", title: "Lexis 2: Phrasal Verbs & Idioms", duration: "35 min", notes: "Put off, bring up, carry out, break the ice, hit the nail on the head." }
    ],
    exercises: [
      { id: "tcv-1", type: "Match Pairs", prompt: "Pair each collocation & idiom:", answer: "a decision = make | research = do | put off = postpone | sit on the fence = remain neutral" },
      { id: "tcv-2", type: "Fill in the Blank", prompt: "We need concrete evidence to ___ that claim in the quarterly review.", answer: "substantiate | do | put | tell -> Answer: substantiate" },
      { id: "tcv-3", type: "Flashcard Flip", prompt: "Read between the lines", answer: "Idiom: Understand someone's true hidden feeling or message even when not stated directly." }
    ]
  },
  speaking: {
    title: "Speaking Confidence Quest",
    level: "B1",
    program: "Speaking Classes",
    theme: "teal",
    description: "Turn passive knowledge into fluent, natural English speaking using flashcards, debate prompts, and timed confidence sprints.",
    lessons: [
      { id: "tpl-sp-1", title: "Quest 1: Think Directly in English", duration: "35 min", notes: "Replace word-for-word translation with natural starter chunks and filler phrases." },
      { id: "tpl-sp-2", title: "Quest 2: Express Opinions with Clarity", duration: "40 min", notes: "Use the P-R-E formula (Point, Reason, Example) to sound articulate in discussions." }
    ],
    exercises: [
      { id: "tpl-ex-1", type: "Flashcard Flip", prompt: "What really stood out to me was...", answer: "Natural transition phrase to highlight an important point in conversation." },
      { id: "tpl-ex-2", type: "Multiple Choice", prompt: "Which response sounds most natural when you need 2 seconds to think?", answer: "A) Wait silent  B) That's an interesting question—let me think for a moment.  C) I don't know English. -> Answer: B" },
      { id: "tpl-ex-3", type: "Speaking Task", prompt: "Speak for 45 seconds about a movie or book that inspired you. Include 1 reason and 1 example.", answer: "Key phrases: What I loved most · The main reason · For example" }
    ]
  },
  business: {
    title: "Executive Pitch & Meetings",
    level: "B2",
    program: "Business English",
    theme: "rose",
    description: "Lead international calls, pitch ideas persuasively, and handle tough Q&A with executive composure.",
    lessons: [
      { id: "tpl-bs-1", title: "Sprint 1: The 60-Second Executive Summary", duration: "40 min", notes: "Lead with the outcome, back it with 2 metrics, and state the next step." },
      { id: "tpl-bs-2", title: "Sprint 2: Diplomatic Disagreement", duration: "40 min", notes: "Acknowledge first ('I see your point...'), then pivot ('However, from a data perspective...')." }
    ],
    exercises: [
      { id: "tpl-ex-7", type: "Multiple Choice", prompt: "Which phrase disagrees politely in a stakeholder meeting?", answer: "A) You're completely wrong.  B) That makes no sense.  C) I see where you're coming from, though I'd suggest another angle.  D) Never mind. -> Answer: C" },
      { id: "tpl-ex-8", type: "Flashcard Flip", prompt: "Let's align on next steps.", answer: "Executive closing phrase meaning: Let's agree on who is doing what next." },
      { id: "tpl-ex-9", type: "Writing Prompt", prompt: "Write a 50-word Slack/email recap confirming two decisions from today's sprint review.", answer: "Include key decision, owner, and target date." }
    ]
  }
};

const EXERCISE_EXAMPLES = {
  "Multiple Choice": {
    prompt: "Which phrase politely asks someone to repeat in a meeting?",
    answer: "A) What?  B) Say again!  C) Could you clarify that last point, please?  D) Repeat. -> Answer: C"
  },
  "Fill in the Blank": {
    prompt: "We need to ___ a quick meeting before Friday's launch.",
    answer: "schedule | scheduling | scheduled | schedules -> Answer: schedule"
  },
  "Word Scramble": {
    prompt: "I look forward to hearing from you soon.",
    answer: "I look forward to hearing from you soon."
  },
  "Match Pairs": {
    prompt: "Tap each English expression and its matching meaning:",
    answer: "Break the ice = Start a friendly chat | Touch base = Check in briefly | Wrap up = Finish a meeting | On the same page = Agree on the plan"
  },
  "Flashcard Flip": {
    prompt: "Break the ice",
    answer: "Idiom: Say or do something friendly to make people feel relaxed in a new conversation."
  },
  "Speaking Task": {
    prompt: "Introduce yourself in 45 seconds: share your current goal, favorite hobby, and why you're mastering English.",
    answer: "Key phrases: Currently I'm focusing on · In my free time · My main goal is"
  },
  "Writing Prompt": {
    prompt: "Write a 3-sentence thank-you message to an international teammate who helped you finish a project.",
    answer: "Include appreciation, specific impact, and warm closing."
  }
};

const EXERCISE_HELP_TIPS = {
  "Multiple Choice": "Tip: Format as <code>A) ... B) ... C) ... -&gt; Answer: A</code> for instant interactive grading.",
  "Fill in the Blank": "Tip: Put <code>___</code> in the prompt, and list tile choices like <code>word1 | word2 | word3 -&gt; Answer: word1</code>.",
  "Word Scramble": "Tip: Enter the target English sentence—the player automatically scrambles it into clickable word tiles!",
  "Match Pairs": "Tip: List pairs separated by <code>|</code>, e.g. <code>Term 1 = Meaning 1 | Term 2 = Meaning 2 | Term 3 = Meaning 3</code>.",
  "Flashcard Flip": "Tip: Put the phrase/idiom in Prompt (Front) and its meaning &amp; example in Answer (Back) for a 3D flip card.",
  "Speaking Task": "Tip: Add a speaking scenario in Prompt and optional target phrases separated by <code>·</code> in Answer.",
  "Writing Prompt": "Tip: Describe the writing challenge in Prompt and optional coaching tips in Answer."
};

function populateGeniusLearnerSelects() {
  const customers = APP_STATE.customers || [];
  const datalist = document.getElementById("geniusLearnersDatalist");
  if (datalist) {
    datalist.innerHTML = [
      `<option value="All Learners">All Learners (${customers.length})</option>`,
      ...customers.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.custNo || "")} · ${escapeHtml(c.email || "")}</option>`)
    ].join("");
  }

  ["geniusStudentSelect", "courseSendStudentSelect"].forEach(id => {
    const input = document.getElementById(id);
    if (input && !input.value && customers[0]) {
      input.value = customers[0].name;
    }
  });
}

function switchGeniusTab(tab) {
  activeGeniusTab = tab;
  if (tab !== "player") {
    clearPlayerTimer();
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch {}
    const stage = document.getElementById("geniusPlayerStage");
    if (stage) stage.querySelectorAll("video").forEach(v => v.pause());
  }
  document.querySelectorAll("[data-genius-tab]").forEach(btn => {
    const isActive = btn.dataset.geniusTab === tab;
    btn.classList.toggle("active", isActive);
  });
  document.querySelectorAll("[data-genius-panel]").forEach(panel => {
    panel.hidden = panel.dataset.geniusPanel !== tab;
  });
  if (tab === "player") {
    populatePlayerPicker();
    if (!playerState.steps.length) {
      loadPlayerDefault();
    } else {
      renderInteractivePlayer();
    }
  }
}

function updateGeniusStats() {
  const courses = APP_STATE.genius_courses || [];
  const lessons = APP_STATE.genius_lessons || [];
  const dispatches = APP_STATE.learner_dispatches || [];
  const totalActivities =
    lessons.reduce((sum, l) => sum + ((l.exercises || []).length), 0) +
    courses.reduce((sum, c) => sum + ((c.exercises || []).length), 0);

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setTxt("geniusKpiCourses", courses.length);
  setTxt("geniusKpiLessons", lessons.length);
  setTxt("geniusKpiActivities", totalActivities);
  setTxt("geniusKpiDispatches", dispatches.length);
  setTxt("geniusTabCountLessons", lessons.length);
  setTxt("geniusTabCountCourses", courses.length);
  setTxt("geniusTabCountDispatches", dispatches.length);
}

function playDuoSound(kind) {
  if (!geniusSoundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!window._duoAudioCtx) window._duoAudioCtx = new Ctx();
    const ctx = window._duoAudioCtx;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    const playTone = (freq, start, dur, type = "sine", vol = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(vol, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };
    if (kind === "pop") {
      playTone(540, now, 0.06, "triangle", 0.05);
    } else if (kind === "correct") {
      playTone(523.25, now, 0.11, "triangle", 0.09);
      playTone(659.25, now + 0.09, 0.16, "triangle", 0.09);
    } else if (kind === "wrong") {
      playTone(230, now, 0.14, "sawtooth", 0.05);
      playTone(175, now + 0.11, 0.2, "sawtooth", 0.05);
    } else if (kind === "victory") {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, now + i * 0.09, 0.24, "triangle", 0.09));
    }
  } catch {
    // Ignore blocked audio contexts
  }
}

function duoSpeakText(text, rate = 1.0) {
  if (!text || typeof window.speechSynthesis === "undefined") {
    showToast("Voice audio is not supported in this browser.", "error");
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(String(text).replace(/___/g, "blank"));
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const enVoice = voices.find(v => /^en[-_](US|GB)/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (enVoice) utt.voice = enVoice;
    utt.lang = enVoice?.lang || "en-US";
    utt.rate = rate;
    utt.pitch = 1.03;
    window.speechSynthesis.speak(utt);
  } catch {
    // Fallback quietly
  }
}

function renderDuoMascotSvg(mood = "idle") {
  const isHappy = mood === "happy" || mood === "victory";
  const isOops = mood === "oops";
  const eyeLeft = isHappy
    ? `<path d="M22 36 Q26 31 30 36" stroke="#1e1b4b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : `<circle cx="26" cy="36" r="4.3" fill="#ffffff"/><circle cx="26.8" cy="36" r="2.5" fill="#1e1b4b"/><circle cx="27.6" cy="34.8" r="0.9" fill="#ffffff"/>`;
  const eyeRight = isHappy
    ? `<path d="M38 36 Q42 31 46 36" stroke="#1e1b4b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    : `<circle cx="42" cy="36" r="4.3" fill="#ffffff"/><circle cx="41.2" cy="36" r="2.5" fill="#1e1b4b"/><circle cx="42" cy="34.8" r="0.9" fill="#ffffff"/>`;
  const brows = isOops
    ? `<path d="M22 30 L29 32" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/><path d="M46 30 L39 32" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>`
    : "";
  const mouth = isOops
    ? `<path d="M31.5 46 Q34 44.5 36.5 46" stroke="#3124a8" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<path d="M30.5 44.5 Q34 48 37.5 44.5" stroke="#3124a8" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const victoryBubbles = mood === "victory"
    ? `<rect x="4" y="4" width="14" height="10" rx="4" fill="#b654d8"/><rect x="50" y="5" width="14" height="10" rx="4" fill="#2ed1c7"/>`
    : "";

  return `
    <svg viewBox="0 0 68 68" width="66" height="66" aria-hidden="true">
      <defs>
        <linearGradient id="splusFoxCoat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4a3cc9"/>
          <stop offset="100%" stop-color="#3124a8"/>
        </linearGradient>
        <linearGradient id="splusScarf" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2d67e8"/>
          <stop offset="100%" stop-color="#2ed1c7"/>
        </linearGradient>
      </defs>
      ${victoryBubbles}
      <!-- Signature large listening Fennec ears styled in S+ purple speech-bubble tones -->
      <path d="M19 29 L7 6 Q18 7 28 21 Z" fill="#5a3380"/>
      <path d="M18 27 L11 11 Q18 12 25 22 Z" fill="#b654d8"/>
      <path d="M49 29 L61 6 Q50 7 40 21 Z" fill="#5a3380"/>
      <path d="M50 27 L57 11 Q50 12 43 22 Z" fill="#b654d8"/>
      <!-- Head -->
      <ellipse cx="34" cy="37" rx="20" ry="17" fill="url(#splusFoxCoat)"/>
      <!-- Cream fennec cheeks & muzzle -->
      <path d="M15 39 Q20 34 27 38 Q34 40 41 38 Q48 34 53 39 Q50 52 34 53 Q18 52 15 39 Z" fill="#f8f7ff"/>
      <ellipse cx="22" cy="42" rx="3.4" ry="2" fill="${isOops ? "#fca5a5" : "#2ed1c7"}" opacity="0.45"/>
      <ellipse cx="46" cy="42" rx="3.4" ry="2" fill="${isOops ? "#fca5a5" : "#2ed1c7"}" opacity="0.45"/>
      ${brows}
      ${eyeLeft}
      ${eyeRight}
      <!-- Nose & Smile -->
      <polygon points="31.5,41 36.5,41 34,44" fill="#1e1b4b"/>
      ${mouth}
      <!-- S+ Turquoise & Royal Blue Scarf + Badge -->
      <path d="M19 52 Q34 58 49 52 L46 61 Q34 65 22 61 Z" fill="url(#splusScarf)"/>
      <rect x="26" y="54" width="16" height="11" rx="5.5" fill="#ffffff" stroke="#3124a8" stroke-width="1.4"/>
      <text x="34" y="62" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" font-weight="900" fill="#2d67e8">S+</text>
    </svg>
  `;
}

function parseMatchPairs(raw) {
  const chunks = String(raw || "")
    .split(/\s*(?:\||;|\n)+\s*/)
    .map(s => s.trim())
    .filter(Boolean);
  const pairs = [];
  chunks.forEach((chunk, idx) => {
    const eqIdx = chunk.indexOf("=");
    const sepIdx = eqIdx !== -1 ? eqIdx : chunk.indexOf(":");
    if (sepIdx > 0) {
      const left = chunk.slice(0, sepIdx).trim();
      const right = chunk.slice(sepIdx + 1).trim();
      if (left && right) {
        pairs.push({ id: `pair-${idx}`, left, right });
      }
    }
  });
  return pairs;
}

function getTrackBadgeHtml(track) {
  if (!track) return "";
  let cls = "";
  if (track.includes("Pronunciation")) cls = "track-pron";
  else if (track.includes("Vocabulary")) cls = "track-vocab";
  else if (track.includes("Idiom")) cls = "track-idiom";
  return `<span class="genius-track-badge ${cls}">${escapeHtml(track)}</span>`;
}

function restoreCoreCurriculum() {
  APP_STATE.genius_lessons = APP_STATE.genius_lessons || [];
  APP_STATE.genius_courses = APP_STATE.genius_courses || [];
  const lessonIds = new Set(APP_STATE.genius_lessons.map(l => l.id));
  const courseIds = new Set(APP_STATE.genius_courses.map(c => c.id));
  let addedLessons = 0;
  let addedCourses = 0;

  CORE_CURRICULUM_LESSONS.forEach(cl => {
    if (!lessonIds.has(cl.id)) {
      APP_STATE.genius_lessons.push(JSON.parse(JSON.stringify(cl)));
      addedLessons += 1;
    }
  });
  CORE_CURRICULUM_COURSES.forEach(cc => {
    if (!courseIds.has(cc.id)) {
      APP_STATE.genius_courses.push(JSON.parse(JSON.stringify(cc)));
      addedCourses += 1;
    }
  });
  APP_STATE.core_curriculum_seeded = true;
  if (!selectedGeniusLesson && APP_STATE.genius_lessons.length) selectedGeniusLesson = APP_STATE.genius_lessons[0];
  if (!selectedGeniusCourse && APP_STATE.genius_courses.length) selectedGeniusCourse = APP_STATE.genius_courses[0];
  saveWorkspaceState();
  renderGenius();
  if (addedLessons || addedCourses) {
    showToast(`Added ${addedLessons} curriculum lesson(s) & ${addedCourses} course(s)!`, "success");
  } else {
    showToast("Full core curriculum is already loaded in your library!", "success");
  }
}

function renderGenius() {
  populateGeniusLearnerSelects();
  updateGeniusStats();

  document.querySelectorAll("[data-genius-view]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.geniusView === geniusLessonsViewMode);
  });

  const grid = document.querySelector('[data-tbody="genius_lessons"]');
  if (grid) {
    let lessons = APP_STATE.genius_lessons || [];
    if (geniusLevelFilter !== "ALL") {
      lessons = lessons.filter(l => (l.level || "").toUpperCase() === geniusLevelFilter);
    }
    if (geniusTrackFilter !== "ALL") {
      lessons = lessons.filter(l => (l.track || "").toLowerCase() === geniusTrackFilter.toLowerCase());
    }
    if (geniusSearchQuery) {
      const q = geniusSearchQuery.toLowerCase();
      lessons = lessons.filter(l =>
        (l.title || "").toLowerCase().includes(q) ||
        (l.program || "").toLowerCase().includes(q) ||
        (l.track || "").toLowerCase().includes(q) ||
        (l.notes || "").toLowerCase().includes(q)
      );
    }

    const completedMap = APP_STATE.genius_completed || {};

    if (lessons.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--admin-muted);padding:28px;border:1px dashed var(--admin-border);border-radius:12px;">No matching lessons found. Try clearing filters or click "📚 Core Curriculum".</div>`;
    } else if (geniusLessonsViewMode === "path") {
      // Group into S+ Academy CEFR Units
      const unitOrder = [
        { key: "foundation", label: "Unit 1 · Everyday Foundation (Essential)", levels: ["A1", "A2"], theme: "indigo", desc: "Present habits, /ɪ/ vs /iː/, past -ed endings & Make/Do/Have/Take collocations" },
        { key: "intermediate", label: "Unit 2 · Fluency & Workplace (Intermediate)", levels: ["B1"], theme: "blue", desc: "Present Perfect vs. Past, Word Stress & Schwa /ə/, Phrasal Verbs & Future forms" },
        { key: "upper", label: "Unit 3 · Speaking & Debate (Upper-Intermediate)", levels: ["B2"], theme: "purple", desc: "Conditionals, Modals of Deduction, Connected Speech & Idioms/Collocations" },
        { key: "mastery", label: "Unit 4 · Executive Mastery (Advanced)", levels: ["C1", "C2"], theme: "teal", desc: "Inversion & Clefts, Contrastive Intonation, C1 Register & Nuanced Idioms" }
      ];
      const units = unitOrder.map(u => ({
        ...u,
        items: lessons.filter(l => u.levels.includes((l.level || "B1").toUpperCase()))
      })).filter(u => u.items.length > 0);

      const firstIncomplete = lessons.find(l => !completedMap[`lesson:${l.id}`]);
      const activeTargetId = firstIncomplete ? firstIncomplete.id : lessons[0]?.id;
      const offsetPattern = [0, 1, 2, 1, 0, 4, 5, 4];

      grid.innerHTML = `
        <div class="duo-path-wrap">
          ${units.map((unit) => {
            const doneCount = unit.items.filter(l => Boolean(completedMap[`lesson:${l.id}`])).length;
            return `
              <section class="duo-unit-card">
                <div class="duo-unit-header theme-${unit.theme}">
                  <div>
                    <div class="duo-unit-kicker">${escapeHtml(unit.levels.join(" / "))} · ${doneCount}/${unit.items.length} Completed</div>
                    <div class="duo-unit-title">${escapeHtml(unit.label)}</div>
                    <div style="font-size:12.5px;opacity:0.92;margin-top:2px;">${escapeHtml(unit.desc)}</div>
                  </div>
                  <span style="background:rgba(255,255,255,0.22);padding:5px 12px;border-radius:999px;font-size:12px;font-weight:800;">
                    ${doneCount === unit.items.length ? "👑 Unit Mastered" : "🔥 Active Path"}
                  </span>
                </div>
                <div class="duo-path-rail">
                  ${unit.items.map((lesson, idx) => {
                    const isSelected = selectedGeniusLesson && selectedGeniusLesson.id === lesson.id;
                    const isDone = Boolean(completedMap[`lesson:${lesson.id}`]);
                    const isCurrent = lesson.id === activeTargetId;
                    const exCount = Array.isArray(lesson.exercises) ? lesson.exercises.length : 0;
                    const xpTotal = 50 + exCount * 35;
                    const offsetCls = `offset-${offsetPattern[idx % offsetPattern.length]}`;
                    const trackIcon = lesson.track?.includes("Pronunciation") ? "🎙️"
                      : (lesson.track?.includes("Vocabulary") ? "📗"
                      : (lesson.track?.includes("Idiom") ? "📙"
                      : (lesson.track?.includes("Grammar") ? "📘" : "★")));
                    const nodeIcon = isDone ? "👑" : (lesson.video ? "🎬" : (lesson.attachment ? "📖" : trackIcon));
                    const nodeColorCls = isDone
                      ? "is-done"
                      : (unit.theme === "blue" ? "is-blue" : (unit.theme === "purple" ? "is-purple" : (unit.theme === "teal" ? "is-teal" : "")));
                    return `
                      <div class="duo-node-slot ${offsetCls} ${isCurrent ? "is-current" : ""}" data-lesson-id="${escapeHtml(lesson.id)}">
                        ${isCurrent && !isDone ? `<div class="duo-start-pill">START</div>` : ""}
                        <div class="duo-node-circle-wrap">
                          <span class="duo-node-ring" aria-hidden="true"></span>
                          <button type="button"
                            class="duo-node-btn ${nodeColorCls} ${isSelected ? "is-selected-ring" : ""}"
                            data-action="play-lesson"
                            data-id="${escapeHtml(lesson.id)}"
                            title="Play ${escapeHtml(lesson.title)}">
                            ${nodeIcon}
                          </button>
                        </div>
                        <div class="duo-node-caption">
                          <div class="duo-node-caption-title">${escapeHtml(lesson.title)}</div>
                          <div class="duo-node-caption-meta">
                            ${lesson.track ? getTrackBadgeHtml(lesson.track) : `<span>${escapeHtml(lesson.level || "B1")}</span>`}
                            <span>· ⚡ ${xpTotal} XP</span>
                            <span>· 🧩 ${exCount}</span>
                            ${lesson.video ? `<span>· 🎬 Video</span>` : ""}
                            ${isDone ? `<span style="color:#46a302;font-weight:800;">· ✓ Done</span>` : ""}
                          </div>
                          <div class="duo-node-caption-actions">
                            <button type="button" class="btn-xs btn-xs-success" data-action="play-lesson" data-id="${escapeHtml(lesson.id)}">▶ Play</button>
                            <button type="button" class="btn-xs btn-xs-primary" data-action="teach-live-lesson" data-id="${escapeHtml(lesson.id)}" title="Teach this lesson in Live Zoom Classroom">🎥 Live</button>
                            <button type="button" class="btn-xs btn-xs-neutral" data-action="select-lesson" data-id="${escapeHtml(lesson.id)}">Select</button>
                            <button type="button" class="btn-xs btn-xs-danger" data-action="delete-lesson" data-id="${escapeHtml(lesson.id)}">Delete</button>
                          </div>
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>
              </section>
            `;
          }).join("")}
        </div>
      `;
    } else {
      grid.innerHTML = lessons.map((lesson) => {
        const isSelected = selectedGeniusLesson && selectedGeniusLesson.id === lesson.id;
        const isDone = Boolean(completedMap[`lesson:${lesson.id}`]);
        const exCount = Array.isArray(lesson.exercises) ? lesson.exercises.length : 0;
        const xpTotal = 50 + exCount * 35;
        return `
          <article class="genius-lesson-card ${isSelected ? 'is-selected' : ''}" data-lesson-id="${escapeHtml(lesson.id)}">
            <div>
              <div class="genius-lesson-meta-row">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="badge-pill sent">${escapeHtml(lesson.level || "B1")}</span>
                  ${lesson.track ? getTrackBadgeHtml(lesson.track) : `<span style="font-size:12px;font-weight:600;color:var(--admin-muted);">${escapeHtml(lesson.program || "English")}</span>`}
                  ${lesson.attachment ? `<span class="genius-material-badge">${escapeHtml(getAttachmentBadge(lesson.attachment))}</span>` : ""}
                  ${lesson.video ? `<span class="genius-video-badge">🎬 Video${lesson.video.durationStr ? ` · ${escapeHtml(lesson.video.durationStr)}` : ""}</span>` : ""}
                  ${isDone ? `<span class="badge-pill confirmed">✓ Mastered</span>` : ""}
                </div>
                <span class="genius-xp-pill">⚡ ${xpTotal} XP</span>
              </div>
              <h3 class="genius-lesson-title" style="margin-top:10px;">${escapeHtml(lesson.title)}</h3>
              <p class="genius-lesson-notes">${escapeHtml(lesson.notes || (lesson.attachment || lesson.video ? "Faithful multimedia lesson ready to view, play, and assign to learners." : "Interactive live lesson ready to preview and push to learners."))}</p>
              ${(() => {
                const pages = getAttachmentPages(lesson.attachment);
                const thumb = pages.length ? resolveMediaValue(pages[0]) : "";
                if (!thumb) return "";
                return `
                  <div class="genius-lesson-thumb-strip">
                    <img src="${thumb}" alt="${escapeHtml(lesson.title)} preview">
                    <div style="font-size:12px;color:#475569;line-height:1.4;">
                      <strong style="color:var(--admin-text);display:block;">Original layout preserved</strong>
                      <span>${pages.length} page${pages.length === 1 ? "" : "s"} · Press ▶ Play to view full page</span>
                    </div>
                  </div>
                `;
              })()}
            </div>
            <div class="genius-lesson-footer">
              <span style="font-size:12px;color:var(--admin-muted);">⏱ ${escapeHtml(lesson.duration || "45 min")} · 🧩 ${exCount} ${exCount === 1 ? "activity" : "activities"}</span>
              <div class="table-actions-cell">
                <button type="button" class="btn-xs btn-xs-success" data-action="play-lesson" data-id="${escapeHtml(lesson.id)}">▶ Play</button>
                <button type="button" class="btn-xs btn-xs-primary" data-action="teach-live-lesson" data-id="${escapeHtml(lesson.id)}" title="Teach this lesson in Live Zoom Classroom">🎥 Live</button>
                <button type="button" class="btn-xs btn-xs-neutral" data-action="select-lesson" data-id="${escapeHtml(lesson.id)}">Select</button>
                <button type="button" class="btn-xs btn-xs-danger" data-action="delete-lesson" data-id="${escapeHtml(lesson.id)}">Delete</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }
  }

  updateGeniusSelection(true);
  renderGeniusCourses();
  renderGeniusDispatches();
  populatePlayerPicker();
}

function updateGeniusSelection(syncInput = false) {
  const titleEl = document.getElementById("geniusSelectedLessonTitle");
  const nameInput = document.getElementById("geniusPushLessonName");
  const previewTitle = document.getElementById("geniusPreviewTitle");
  const previewMeta = document.getElementById("geniusPreviewMeta");
  const dueDateInput = document.getElementById("geniusDueDate");

  if (syncInput && nameInput && selectedGeniusLesson) {
    nameInput.value = selectedGeniusLesson.title;
  }

  const typedTitle = nameInput ? nameInput.value.trim() : "";
  const effectiveTitle = typedTitle || (selectedGeniusLesson ? selectedGeniusLesson.title : "");
  const dueVal = dueDateInput ? dueDateInput.value : "Fri 20 Nov";

  if (effectiveTitle) {
    if (titleEl) titleEl.textContent = selectedGeniusLesson ? `Selected: ${selectedGeniusLesson.title}` : `Custom lesson`;
    if (previewTitle) previewTitle.textContent = `New lesson: ${effectiveTitle}`;
    const dur = selectedGeniusLesson ? selectedGeniusLesson.duration : "45 min";
    const exCount = selectedGeniusLesson && Array.isArray(selectedGeniusLesson.exercises) ? selectedGeniusLesson.exercises.length : 0;
    const xpTotal = 50 + exCount * 35;
    const exLabel = exCount > 0 ? ` · ${exCount} interactive activit${exCount > 1 ? "ies" : "y"}` : "";
    if (previewMeta) previewMeta.textContent = `About ${dur}${exLabel} · ⚡ ${xpTotal} XP · due ${dueVal}`;
  } else {
    if (titleEl) titleEl.textContent = `No lesson selected`;
    if (previewTitle) previewTitle.textContent = `Enter a lesson name above`;
    if (previewMeta) previewMeta.textContent = ``;
  }
}

function renderGeniusCourses() {
  const listEl = document.getElementById("geniusCoursesList");
  if (!listEl) return;
  const courses = APP_STATE.genius_courses || [];
  if (!selectedGeniusCourse && courses.length > 0) {
    selectedGeniusCourse = courses[0];
  }

  if (courses.length === 0) {
    listEl.innerHTML = `<div style="font-size:13px;color:var(--admin-muted);padding:12px 0;">No courses yet. Pick a fun template below or click "+ Blank".</div>`;
  } else {
    listEl.innerHTML = courses.map(c => {
      const isSelected = selectedGeniusCourse && selectedGeniusCourse.id === c.id;
      const lCount = (c.lessons || []).length;
      const eCount = (c.exercises || []).length;
      const xpTotal = lCount * 50 + eCount * 35;
      return `
        <div class="genius-course-item ${isSelected ? 'is-selected' : ''}" data-select-course="${escapeHtml(c.id)}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <strong style="font-size:13.5px;color:var(--admin-text);">${escapeHtml(c.title)}</strong>
            <span class="badge-pill sent">${escapeHtml(c.level || "B1")}</span>
          </div>
          <div style="font-size:12px;color:var(--admin-muted);margin-top:4px;">${escapeHtml(c.program || "English")} · ${lCount} modules · ${eCount} activities</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
            <span class="genius-xp-pill">⚡ ${xpTotal} XP</span>
            <button type="button" class="btn-xs btn-xs-success" data-action="play-course" data-id="${escapeHtml(c.id)}">▶ Play</button>
          </div>
        </div>
      `;
    }).join("");
  }

  loadCourseIntoEditor(selectedGeniusCourse);
}

function updateCourseBanner(course) {
  const banner = document.getElementById("geniusCourseBanner");
  const titleEl = document.getElementById("courseBannerTitle");
  const metaEl = document.getElementById("courseBannerMeta");
  const statsEl = document.getElementById("courseBannerStats");
  if (!banner || !titleEl || !metaEl || !statsEl) return;

  const theme = (course && course.theme) || "indigo";
  banner.className = `genius-course-banner theme-${theme}`;
  document.querySelectorAll("[data-course-theme]").forEach(dot => {
    dot.classList.toggle("active", dot.dataset.courseTheme === theme);
  });

  if (!course) {
    metaEl.textContent = "GENIUS COURSE STUDIO";
    titleEl.textContent = "Select or Create a Course";
    statsEl.textContent = "Add modules & interactive games to launch";
    return;
  }

  const lCount = (course.lessons || []).length;
  const eCount = (course.exercises || []).length;
  const xpTotal = lCount * 50 + eCount * 35;
  metaEl.textContent = `${course.level || "B1"} · ${course.program || "English"}`;
  titleEl.textContent = course.title || "Untitled Course";
  statsEl.textContent = `${lCount} module${lCount === 1 ? "" : "s"} · ${eCount} interactive activit${eCount === 1 ? "y" : "ies"} · ⚡ ${xpTotal} XP total`;
}

function populateCourseLibraryLinker() {
  const sel = document.getElementById("courseLinkLessonSelect");
  if (!sel) return;
  const lessons = APP_STATE.genius_lessons || [];
  if (lessons.length === 0) {
    sel.innerHTML = `<option value="">No lessons in library yet</option>`;
    return;
  }
  sel.innerHTML = lessons.map(l => {
    const tag = l.attachment ? ` · ${getAttachmentBadge(l.attachment)}` : "";
    const vidTag = l.video ? " · 🎬 Video" : "";
    return `<option value="${escapeHtml(l.id)}">${escapeHtml(l.title)} (${escapeHtml(l.level || "B1")}${escapeHtml(tag)}${escapeHtml(vidTag)})</option>`;
  }).join("");
}

function loadCourseIntoEditor(course) {
  const idEl = document.getElementById("courseEditId");
  const titleEl = document.getElementById("courseTitleInput");
  const levelEl = document.getElementById("courseLevelSelect");
  const progEl = document.getElementById("courseProgramInput");
  const descEl = document.getElementById("courseDescInput");
  const lessonsEl = document.getElementById("courseLessonsBuilderList");
  const exEl = document.getElementById("courseExercisesBuilderList");

  updateCourseBanner(course);
  populateCourseLibraryLinker();

  if (!idEl || !titleEl) return;
  if (!course) {
    idEl.value = "";
    titleEl.value = "";
    levelEl.value = "B1";
    progEl.value = "Business English";
    descEl.value = "";
    if (lessonsEl) lessonsEl.innerHTML = `<div style="font-size:12.5px;color:var(--admin-muted);">Save or create a course to add modules.</div>`;
    if (exEl) exEl.innerHTML = `<div style="font-size:12.5px;color:var(--admin-muted);">Save or create a course to add interactive activities.</div>`;
    return;
  }

  idEl.value = course.id;
  titleEl.value = course.title || "";
  levelEl.value = course.level || "B1";
  progEl.value = course.program || "";
  descEl.value = course.description || "";

  if (lessonsEl) {
    const lessons = course.lessons || [];
    lessonsEl.innerHTML = lessons.length === 0
      ? `<div style="font-size:12.5px;color:var(--admin-muted);">No modules added yet. Add your first lesson module or insert an imported lesson below!</div>`
      : lessons.map((l, idx) => `
          <div class="genius-item-row">
            <div>
              <strong style="font-size:13.5px;color:var(--admin-text);">${idx + 1}. ${escapeHtml(l.title)}</strong>
              <span class="genius-xp-pill" style="margin-left:6px;">+50 XP</span>
              ${l.attachment ? `<span class="genius-material-badge" style="margin-left:6px;">${escapeHtml(getAttachmentBadge(l.attachment))}</span>` : ""}
              ${l.video ? `<span class="genius-video-badge" style="margin-left:6px;">🎬 Video</span>` : ""}
              <span style="font-size:12px;color:var(--admin-muted);margin-left:6px;">(${escapeHtml(l.duration || "45 min")})</span>
              ${l.notes ? `<div style="font-size:12px;color:#475569;margin-top:3px;">${escapeHtml(l.notes)}</div>` : ""}
            </div>
            <div class="genius-item-controls">
              <button type="button" class="btn-xs btn-xs-neutral" data-move-course-lesson="${escapeHtml(l.id)}" data-dir="-1" ${idx === 0 ? "disabled" : ""} aria-label="Move module up">↑</button>
              <button type="button" class="btn-xs btn-xs-neutral" data-move-course-lesson="${escapeHtml(l.id)}" data-dir="1" ${idx === lessons.length - 1 ? "disabled" : ""} aria-label="Move module down">↓</button>
              <button type="button" class="btn-xs btn-xs-danger" data-remove-course-lesson="${escapeHtml(l.id)}">Remove</button>
            </div>
          </div>
        `).join("");
  }

  if (exEl) {
    const exs = course.exercises || [];
    exEl.innerHTML = exs.length === 0
      ? `<div style="font-size:12.5px;color:var(--admin-muted);">No interactive activities added yet. Add quizzes, scrambles, or flashcards below!</div>`
      : exs.map((ex, idx) => `
          <div class="genius-item-row">
            <div>
              <span class="badge-pill sent" style="margin-right:6px;">${escapeHtml(ex.type)}</span>
              <span class="genius-xp-pill" style="margin-right:6px;">+35 XP</span>
              <strong style="font-size:13px;color:var(--admin-text);">${idx + 1}. ${escapeHtml(ex.prompt)}</strong>
              ${ex.answer ? `<div style="font-size:12px;color:#475569;margin-top:3px;">Key / Back: ${escapeHtml(ex.answer)}</div>` : ""}
            </div>
            <div class="genius-item-controls">
              <button type="button" class="btn-xs btn-xs-neutral" data-move-course-ex="${escapeHtml(ex.id)}" data-dir="-1" ${idx === 0 ? "disabled" : ""} aria-label="Move activity up">↑</button>
              <button type="button" class="btn-xs btn-xs-neutral" data-move-course-ex="${escapeHtml(ex.id)}" data-dir="1" ${idx === exs.length - 1 ? "disabled" : ""} aria-label="Move activity down">↓</button>
              <button type="button" class="btn-xs btn-xs-danger" data-remove-course-ex="${escapeHtml(ex.id)}">Remove</button>
            </div>
          </div>
        `).join("");
  }
}

function renderGeniusDispatches() {
  const tbody = document.querySelector('[data-tbody="genius_dispatches"]');
  if (!tbody) return;
  const list = APP_STATE.learner_dispatches || [];
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--admin-muted);padding:24px;">No lessons or courses sent yet. Push a lesson or send a full course to see it here.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(d => {
    const isCourse = d.kind === "course";
    const hasVid = Boolean(d.video) || (d.lessons || []).some(l => Boolean(l.video));
    const summary = isCourse
      ? `${(d.lessons || []).length} modules · ${(d.exercises || []).length} activities${hasVid ? " · 🎬 Video" : ""}`
      : `${d.duration || "45 min"}${(d.exercises || []).length ? ` · ${d.exercises.length} activities` : ""}${hasVid ? " · 🎬 Video" : ""}`;
    return `
      <tr>
        <td style="font-weight:650;">${escapeHtml(d.learner)}</td>
        <td><span class="badge-pill ${isCourse ? 'confirmed' : 'sent'}">${isCourse ? 'Full Course' : 'Lesson'}</span></td>
        <td style="font-weight:600;">${escapeHtml(d.title)}</td>
        <td style="color:var(--admin-muted);font-size:12.5px;">${escapeHtml(summary)}</td>
        <td>${escapeHtml(d.dueDate || "—")}</td>
        <td style="color:var(--admin-muted);font-size:12.5px;">${escapeHtml(d.sentAt || "—")}</td>
        <td>
          <div class="table-actions-cell">
            <button type="button" class="btn-xs btn-xs-success" data-action="play-dispatch" data-id="${escapeHtml(d.id)}">▶ Play</button>
            <button type="button" class="btn-xs btn-xs-primary" data-action="preview-dispatch" data-id="${escapeHtml(d.id)}">View</button>
            <button type="button" class="btn-xs btn-xs-danger" data-action="delete-dispatch" data-id="${escapeHtml(d.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function renderNewLessonExercisesDraft() {
  const el = document.getElementById("newLessonExercisesList");
  if (!el) return;
  if (draftLessonExercises.length === 0) {
    el.innerHTML = `<div style="font-size:12px;color:var(--admin-muted);">No exercises added yet. Add interactive exercises below.</div>`;
    return;
  }
  el.innerHTML = draftLessonExercises.map((ex, idx) => `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;background:#fff;border:1px solid var(--admin-border);border-radius:6px;font-size:12.5px;">
      <div>
        <span class="badge-pill sent" style="margin-right:6px;">${escapeHtml(ex.type)}</span>
        <strong>${idx + 1}. ${escapeHtml(ex.prompt)}</strong>
        ${ex.answer ? `<span style="color:var(--admin-muted);margin-left:6px;">(${escapeHtml(ex.answer)})</span>` : ""}
      </div>
      <button type="button" class="btn-xs btn-xs-danger" data-remove-draft-ex="${idx}">Remove</button>
    </div>
  `).join("");
}

// =========================================================
// GENIUS INTERACTIVE COURSE & LESSON PLAYER (GAME MODE)
// =========================================================
let playerState = {
  sourceKey: "",
  title: "",
  level: "B1",
  steps: [],
  currentIndex: 0,
  xp: 0,
  hearts: 5,
  maxHearts: 5,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  gradedTotal: 0,
  stepCompleted: false,
  feedback: null, // { ok: boolean, message: string }
  selectedDraft: null, // staged MC letter or Fill-in-Blank word prior to CHECK
  mcChosen: null,
  scramblePool: [],
  scrambleChosenIndices: [],
  matchLeftPool: [],
  matchRightPool: [],
  matchPickedLeft: null,
  matchPickedRight: null,
  matchSolvedIds: [],
  matchErrorIds: null,
  reviewQueuedKeys: [],
  completionSaved: false,
  flashcardFlipped: false,
  materialPageIdx: 0,
  materialZoomed: false,
  timerRemaining: 45,
  timerInterval: null
};

function clearPlayerTimer() {
  if (playerState.timerInterval) {
    clearInterval(playerState.timerInterval);
    playerState.timerInterval = null;
  }
}

function spawnConfetti() {
  const layer = document.createElement("div");
  layer.className = "genius-confetti-layer";
  const colors = ["#58cc02", "#ffc800", "#1cb0f6", "#ce82ff", "#ff9600", "#ff4b4b"];
  for (let i = 0; i < 34; i++) {
    const piece = document.createElement("div");
    piece.className = "genius-confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = `${-10 - Math.random() * 20}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 1900);
}

function populatePlayerPicker() {
  const picker = document.getElementById("geniusPlayerPicker");
  if (!picker) return;
  const courses = APP_STATE.genius_courses || [];
  const lessons = APP_STATE.genius_lessons || [];
  const options = [];
  if (courses.length) {
    options.push(`<optgroup label="Interactive Courses">`);
    courses.forEach(c => {
      options.push(`<option value="course:${escapeHtml(c.id)}">📚 ${escapeHtml(c.title)} (${escapeHtml(c.level || "B1")})</option>`);
    });
    options.push(`</optgroup>`);
  }
  if (lessons.length) {
    options.push(`<optgroup label="Individual Lessons">`);
    lessons.forEach(l => {
      options.push(`<option value="lesson:${escapeHtml(l.id)}">🧩 ${escapeHtml(l.title)} (${escapeHtml(l.level || "B1")})</option>`);
    });
    options.push(`</optgroup>`);
  }
  picker.innerHTML = options.join("");
  if (playerState.sourceKey) {
    picker.value = playerState.sourceKey;
  }
}

function loadPlayerDefault() {
  const lessons = APP_STATE.genius_lessons || [];
  const courses = APP_STATE.genius_courses || [];
  if (selectedGeniusLesson) {
    launchInteractivePlayer("lesson", selectedGeniusLesson.id, false);
  } else if (lessons[0]) {
    launchInteractivePlayer("lesson", lessons[0].id, false);
  } else if (selectedGeniusCourse) {
    launchInteractivePlayer("course", selectedGeniusCourse.id, false);
  } else if (courses[0]) {
    launchInteractivePlayer("course", courses[0].id, false);
  }
}

function buildStepsForSource(kind, item) {
  const steps = [];
  if (kind === "course") {
    (item.lessons || []).forEach((mod, i) => {
      steps.push({
        kind: "module",
        badge: `Module ${i + 1} · ${mod.duration || "45 min"}`,
        title: mod.title,
        notes: mod.notes || ((mod.attachment || mod.video) ? "" : (item.description || "Discuss key concepts and apply them in live practice.")),
        attachment: mod.attachment || null,
        video: mod.video || null
      });
    });
    (item.exercises || []).forEach((ex, i) => {
      steps.push({
        kind: "exercise",
        badge: `Challenge ${i + 1} · ${ex.type}`,
        ex
      });
    });
  } else {
    steps.push({
      kind: "module",
      badge: `Lesson · ${item.duration || "45 min"} · ${item.level || "B1"}`,
      title: item.title,
      notes: item.notes || ((item.attachment || item.video) ? "" : `Program: ${item.program || "English"}. Review key vocabulary and complete the interactive practice.`),
      attachment: item.attachment || null,
      video: item.video || null
    });
    (item.exercises || []).forEach((ex, i) => {
      steps.push({
        kind: "exercise",
        badge: `Challenge ${i + 1} · ${ex.type}`,
        ex
      });
    });
  }
  return steps;
}

function launchInteractivePlayer(kind, id, switchTab = true, customItem = null) {
  clearPlayerTimer();
  let item = customItem;
  if (!item) {
    item = kind === "course"
      ? (APP_STATE.genius_courses || []).find(c => c.id === id)
      : (APP_STATE.genius_lessons || []).find(l => l.id === id);
  }
  if (!item) {
    showToast("Select a course or lesson to play.", "error");
    return;
  }

  const steps = buildStepsForSource(kind, item);
  playerState = {
    sourceKey: `${kind}:${item.id}`,
    title: item.title,
    level: item.level || "B1",
    steps,
    currentIndex: 0,
    xp: 0,
    hearts: 5,
    maxHearts: 5,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    gradedTotal: 0,
    stepCompleted: false,
    feedback: null,
    selectedDraft: null,
    mcChosen: null,
    scramblePool: [],
    scrambleChosenIndices: [],
    matchLeftPool: [],
    matchRightPool: [],
    matchPickedLeft: null,
    matchPickedRight: null,
    matchSolvedIds: [],
    matchErrorIds: null,
    reviewQueuedKeys: [],
    completionSaved: false,
    flashcardFlipped: false,
    materialPageIdx: 0,
    materialZoomed: false,
    timerRemaining: 45,
    timerInterval: null
  };

  if (switchTab) {
    switchGeniusTab("player");
  }
  populatePlayerPicker();
  const picker = document.getElementById("geniusPlayerPicker");
  if (picker && !customItem) picker.value = playerState.sourceKey;
  prepareCurrentStepState();
  renderInteractivePlayer();
}

function prepareCurrentStepState() {
  clearPlayerTimer();
  playerState.stepCompleted = false;
  playerState.feedback = null;
  playerState.selectedDraft = null;
  playerState.mcChosen = null;
  playerState.flashcardFlipped = false;
  playerState.materialPageIdx = 0;
  playerState.materialZoomed = false;
  playerState.timerRemaining = 45;
  playerState.scramblePool = [];
  playerState.scrambleChosenIndices = [];
  playerState.matchLeftPool = [];
  playerState.matchRightPool = [];
  playerState.matchPickedLeft = null;
  playerState.matchPickedRight = null;
  playerState.matchSolvedIds = [];
  playerState.matchErrorIds = null;

  const step = playerState.steps[playerState.currentIndex];
  if (step && step.kind === "exercise") {
    const type = step.ex.type || "";
    if (type === "Word Scramble") {
      const sentence = (step.ex.answer || step.ex.prompt || "").trim();
      const words = sentence.split(/\s+/).filter(Boolean);
      const shuffled = words.map((w, i) => ({ w, i }));
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      if (shuffled.length > 1 && shuffled.map(x => x.w).join(" ") === words.join(" ")) {
        [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
      }
      playerState.scramblePool = shuffled;
    } else if (type === "Fill in the Blank") {
      const parsed = parseChoiceString(step.ex.answer || "");
      playerState.scramblePool = parsed.options.map((o, i) => ({ w: o.text, letter: o.letter, i }));
    } else if (type === "Match Pairs") {
      const pairs = parseMatchPairs(step.ex.answer || "");
      const left = pairs.map(p => ({ id: p.id, text: p.left }));
      const right = pairs.map(p => ({ id: p.id, text: p.right }));
      for (let i = right.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [right[i], right[j]] = [right[j], right[i]];
      }
      if (right.length > 1 && right.every((r, idx) => r.id === left[idx].id)) {
        [right[0], right[1]] = [right[1], right[0]];
      }
      playerState.matchLeftPool = left;
      playerState.matchRightPool = right;
    }
  }
}

function parseChoiceString(raw) {
  const parts = String(raw || "").split("->");
  const optionsRaw = (parts[0] || "").trim();
  const ansPart = (parts[1] || "").replace(/Answer\s*:/i, "").trim();

  if (optionsRaw.includes("|")) {
    const tiles = optionsRaw.split("|").map(s => s.trim()).filter(Boolean);
    return {
      options: tiles.map((text, idx) => ({ letter: String.fromCharCode(65 + idx), text })),
      correctText: ansPart,
      correctLetter: ""
    };
  }

  const regex = /([A-Da-d])\)\s*([^]*?)(?=(?:\s+[A-Da-d]\))|$)/g;
  const options = [];
  let match;
  while ((match = regex.exec(optionsRaw)) !== null) {
    options.push({ letter: match[1].toUpperCase(), text: match[2].trim() });
  }
  const correctLetter = ansPart.replace(/[^A-Da-d]/g, "").slice(0, 1).toUpperCase();
  return { options, correctLetter, correctText: ansPart };
}

function getStepAudioText(step) {
  if (!step) return "";
  if (step.kind === "module") {
    return `${step.title}. ${step.notes || ""}`.trim();
  }
  const ex = step.ex || {};
  if (ex.type === "Word Scramble") return ex.answer || ex.prompt || "";
  if (ex.type === "Flashcard Flip") return ex.prompt || "";
  if (ex.type === "Fill in the Blank") {
    const parsed = parseChoiceString(ex.answer || "");
    return String(ex.prompt || "").replace(/___+/g, parsed.correctText || "blank");
  }
  return ex.prompt || "";
}

function awardPlayerXp(amount, isGraded = false, isCorrect = true, step = null) {
  if (isGraded) playerState.gradedTotal += 1;
  if (isCorrect) {
    playerState.xp += amount;
    playerState.streak += 1;
    if (playerState.streak > playerState.bestStreak) playerState.bestStreak = playerState.streak;
    if (isGraded) playerState.correctCount += 1;
    if (playerState.streak > 0 && playerState.streak % 2 === 0) {
      playerState.xp += 10; // streak combo bonus
    }
    playDuoSound("correct");
  } else {
    playerState.streak = 0;
    playerState.hearts = Math.max(0, playerState.hearts - 1);
    playDuoSound("wrong");
    // Re-queue missed graded step once at the end just like Duolingo
    if (step && step.ex && !step.isReview) {
      const rKey = step.ex.id || `${step.ex.type}:${step.ex.prompt}`;
      if (!playerState.reviewQueuedKeys.includes(rKey)) {
        playerState.reviewQueuedKeys.push(rKey);
        playerState.steps.push({
          kind: "exercise",
          badge: `Review · ${step.ex.type}`,
          ex: step.ex,
          isReview: true
        });
      }
    }
  }
}

function renderInteractivePlayer() {
  const stage = document.getElementById("geniusPlayerStage");
  const heartsEl = document.getElementById("geniusHudHearts");
  const xpEl = document.getElementById("geniusHudXp");
  const streakEl = document.getElementById("geniusHudStreak");
  const stepEl = document.getElementById("geniusHudStep");
  const fillEl = document.getElementById("geniusPlayerProgressFill");
  const soundBtn = document.getElementById("btnPlayerSoundToggle");
  if (!stage) return;

  const total = playerState.steps.length;
  const idx = playerState.currentIndex;
  const completedSteps = playerState.stepCompleted ? Math.min(idx + 1, total) : Math.min(idx, total);
  const pct = total === 0 ? 0 : Math.round((completedSteps / total) * 100);

  if (heartsEl) heartsEl.textContent = playerState.hearts > 0 ? `❤️ ${playerState.hearts}` : "💔 0";
  if (xpEl) xpEl.textContent = `⚡ ${playerState.xp} XP`;
  if (streakEl) streakEl.textContent = `🔥 ${playerState.streak}`;
  if (stepEl) stepEl.textContent = total === 0 ? "0 / 0" : (idx >= total ? "Done!" : `${idx + 1} / ${total}`);
  if (fillEl) fillEl.style.width = `${idx >= total ? 100 : pct}%`;
  if (soundBtn) {
    soundBtn.textContent = geniusSoundEnabled ? "🔊 SFX" : "🔇 Muted";
    soundBtn.setAttribute("aria-pressed", String(geniusSoundEnabled));
  }

  if (total === 0) {
    stage.innerHTML = `<div class="genius-stage-card" style="text-align:center;"><h3 class="genius-stage-title">No modules or activities yet</h3><p style="color:#64748b;">Add at least one module or activity, then press Play!</p></div>`;
    return;
  }

  // Victory Screen
  if (idx >= total) {
    const acc = playerState.gradedTotal > 0 ? Math.round((playerState.correctCount / playerState.gradedTotal) * 100) : 100;
    if (!playerState.completionSaved && playerState.sourceKey) {
      playerState.completionSaved = true;
      APP_STATE.genius_completed = APP_STATE.genius_completed || {};
      APP_STATE.genius_completed[playerState.sourceKey] = {
        xp: playerState.xp,
        accuracy: acc,
        completedAt: new Date().toISOString()
      };
      saveWorkspaceState();
      renderGenius();
      playDuoSound("victory");
      spawnConfetti();
    }

    stage.innerHTML = `
      <div class="genius-victory-card">
        <div style="display:flex;justify-content:center;margin-bottom:8px;">${renderDuoMascotSvg("victory")}</div>
        <div class="genius-stage-kicker" style="background:#d7ffb8;color:#2e7000;">Lesson Complete!</div>
        <h3 class="genius-stage-title" style="font-size:26px;">Awesome! "${escapeHtml(playerState.title)}" Mastered</h3>
        <p style="color:#64748b;margin:0;">Every step and interactive challenge has been completed.</p>
        <div class="genius-victory-stats">
          <div class="genius-victory-stat" style="border:2px solid #ffc800;background:#fffbeb;"><strong style="color:#b45309;">⚡ ${playerState.xp}</strong><span>Total XP</span></div>
          <div class="genius-victory-stat" style="border:2px solid #58cc02;background:#f0fdf4;"><strong style="color:#2e7000;">${acc}%</strong><span>Accuracy</span></div>
          <div class="genius-victory-stat" style="border:2px solid #1cb0f6;background:#eff6ff;"><strong style="color:#1899d6;">🔥 ${playerState.bestStreak}x</strong><span>Best Streak</span></div>
        </div>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
          <button type="button" class="duo-btn-ghost" id="btnVictoryReplay">↻ Practice Again</button>
          <button type="button" class="duo-btn-green" id="btnVictoryBackPath">Continue Path →</button>
        </div>
      </div>
    `;
    return;
  }

  const step = playerState.steps[idx];
  const isLast = idx === total - 1;
  const audioText = getStepAudioText(step);

  if (step.kind === "module") {
    const videoHtml = step.video ? renderLessonVideoHtml(step.video) : "";
    const materialHtml = step.attachment
      ? renderFaithfulMaterialHtml(step.attachment, {
          viewerKey: "player",
          pageIdx: playerState.materialPageIdx,
          zoomed: playerState.materialZoomed
        })
      : "";
    const mood = playerState.stepCompleted ? "happy" : "idle";
    stage.innerHTML = `
      <div class="genius-stage-card">
        <div class="genius-stage-kicker">📖 ${escapeHtml(step.badge)}</div>
        <div class="duo-prompt-row">
          <div class="duo-mascot-avatar">${renderDuoMascotSvg(mood)}</div>
          <div class="duo-speech-bubble">
            <h3 class="genius-stage-title" style="margin-bottom:4px;">${escapeHtml(step.title)}</h3>
            ${audioText ? `
              <div class="duo-audio-toolbar">
                <button type="button" class="duo-audio-btn" data-duo-speak="normal">🔊 Listen</button>
                <button type="button" class="duo-audio-btn" data-duo-speak="slow">🐢 Slow</button>
              </div>
            ` : ""}
          </div>
        </div>
        ${step.notes ? `<div class="genius-stage-notes">${escapeHtml(step.notes)}</div>` : ""}
        ${videoHtml}
        ${materialHtml}
        <div class="duo-bottom-bar ${playerState.stepCompleted ? "is-correct" : ""}">
          ${playerState.stepCompleted ? `
            <div class="duo-feedback-badge-row">
              <div class="duo-feedback-circle">✓</div>
              <div>
                <div style="font-weight:850;font-size:16px;">Module Complete! +50 XP</div>
                <div style="font-size:13px;opacity:0.9;">Ready for the interactive challenges ahead.</div>
              </div>
            </div>
            <button type="button" class="duo-btn-green" data-player-nav="next">${isLast ? "Finish & View Score 🏆" : "Continue →"}</button>
          ` : `
            <button type="button" class="duo-btn-ghost" data-player-nav="prev" ${idx === 0 ? "disabled" : ""}>← Previous</button>
            <button type="button" class="duo-btn-green" id="btnCompleteModuleStep">Got It! +50 XP →</button>
          `}
        </div>
      </div>
    `;
    return;
  }

  const ex = step.ex;
  const type = ex.type || "Multiple Choice";
  let bodyHtml = "";
  let canCheck = false;
  let customFooterAction = null;

  if (type === "Multiple Choice") {
    const parsed = parseChoiceString(ex.answer || "");
    if (parsed.options.length >= 2) {
      canCheck = Boolean(playerState.selectedDraft);
      bodyHtml = `
        <div class="genius-mc-options">
          ${parsed.options.map((opt, optIdx) => {
            let cls = "";
            if (playerState.stepCompleted) {
              if (opt.letter === parsed.correctLetter) cls = "is-correct";
              else if (playerState.mcChosen === opt.letter) cls = "is-wrong";
            } else if (playerState.selectedDraft === opt.letter) {
              cls = "is-selected";
            }
            return `
              <button type="button" class="genius-mc-btn ${cls}" data-mc-letter="${escapeHtml(opt.letter)}" ${playerState.stepCompleted ? "disabled" : ""}>
                <span class="genius-mc-letter">${optIdx + 1}</span>
                <span style="flex:1;">${escapeHtml(opt.text)}</span>
                <span style="font-size:11.5px;opacity:0.55;font-weight:750;">${escapeHtml(opt.letter)}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    } else {
      customFooterAction = `<button type="button" class="duo-btn-green" id="btnGenericClaimXp">Mark Answered (+35 XP)</button>`;
      bodyHtml = `<div class="genius-stage-notes">${escapeHtml(ex.answer || "Discuss and verify with your instructor.")}</div>`;
    }
  } else if (type === "Fill in the Blank") {
    const parsed = parseChoiceString(ex.answer || "");
    const tiles = parsed.options.length ? parsed.options : [{ letter: "A", text: parsed.correctText || "answer" }];
    canCheck = Boolean(playerState.selectedDraft);
    bodyHtml = `
      <p style="font-size:13px;color:#64748b;margin:0 0 8px;font-weight:650;">Tap a word tile to fill the blank, then press Check:</p>
      <div class="genius-word-bank">
        ${tiles.map(t => {
          let cls = "";
          if (playerState.stepCompleted) {
            if (t.text.toLowerCase() === (parsed.correctText || "").toLowerCase()) cls = "is-correct";
            else if (playerState.mcChosen === t.text) cls = "is-wrong";
          } else if (playerState.selectedDraft === t.text) {
            cls = "in-answer";
          }
          return `<button type="button" class="genius-word-chip ${cls}" data-blank-word="${escapeHtml(t.text)}" ${playerState.stepCompleted ? "disabled" : ""}>${escapeHtml(t.text)}</button>`;
        }).join("")}
      </div>
    `;
  } else if (type === "Word Scramble") {
    const chosenWords = playerState.scrambleChosenIndices.map(poolIdx => ({
      poolIdx,
      word: playerState.scramblePool[poolIdx]?.w || ""
    }));
    canCheck = chosenWords.length > 0;
    bodyHtml = `
      <p style="font-size:13px;color:#64748b;margin:0 0 6px;font-weight:650;">Tap word tiles in order to build the English sentence:</p>
      <div class="genius-scramble-dropzone" aria-label="Your sentence">
        ${chosenWords.length === 0
          ? `<span style="color:#94a3b8;font-size:13px;">Tap word tiles below...</span>`
          : chosenWords.map(item => `<button type="button" class="genius-word-chip in-answer" data-scramble-remove="${item.poolIdx}" ${playerState.stepCompleted ? "disabled" : ""}>${escapeHtml(item.word)}</button>`).join("")}
      </div>
      <div class="genius-word-bank">
        ${playerState.scramblePool.map((item, poolIdx) => {
          const used = playerState.scrambleChosenIndices.includes(poolIdx);
          return `<button type="button" class="genius-word-chip" data-scramble-pick="${poolIdx}" ${used || playerState.stepCompleted ? "disabled" : ""}>${escapeHtml(item.w)}</button>`;
        }).join("")}
      </div>
      ${!playerState.stepCompleted && chosenWords.length > 0 ? `<button type="button" class="btn-xs btn-xs-neutral" id="btnScrambleClear">↻ Clear tiles</button>` : ""}
    `;
  } else if (type === "Match Pairs") {
    const solvedSet = new Set(playerState.matchSolvedIds || []);
    const errLeft = playerState.matchErrorIds?.left;
    const errRight = playerState.matchErrorIds?.right;
    customFooterAction = !playerState.stepCompleted
      ? `<span style="font-size:13px;color:#64748b;font-weight:700;">Matched ${solvedSet.size} / ${playerState.matchLeftPool.length} pairs</span>`
      : "";
    bodyHtml = `
      <p style="font-size:13px;color:#64748b;margin:0 0 8px;font-weight:650;">Tap a card on the left, then tap its matching meaning on the right:</p>
      <div class="duo-match-grid">
        <div class="duo-match-col">
          ${playerState.matchLeftPool.map(item => {
            const isMatched = solvedSet.has(item.id);
            const isPicked = playerState.matchPickedLeft === item.id;
            const isErr = errLeft === item.id;
            return `<button type="button" class="duo-match-card ${isMatched ? "is-matched" : (isErr ? "is-mismatch" : (isPicked ? "is-picked" : ""))}" data-match-left="${escapeHtml(item.id)}" ${isMatched || playerState.stepCompleted ? "disabled" : ""}>${escapeHtml(item.text)}</button>`;
          }).join("")}
        </div>
        <div class="duo-match-col">
          ${playerState.matchRightPool.map(item => {
            const isMatched = solvedSet.has(item.id);
            const isPicked = playerState.matchPickedRight === item.id;
            const isErr = errRight === item.id;
            return `<button type="button" class="duo-match-card ${isMatched ? "is-matched" : (isErr ? "is-mismatch" : (isPicked ? "is-picked" : ""))}" data-match-right="${escapeHtml(item.id)}" ${isMatched || playerState.stepCompleted ? "disabled" : ""}>${escapeHtml(item.text)}</button>`;
          }).join("")}
        </div>
      </div>
    `;
  } else if (type === "Flashcard Flip") {
    customFooterAction = `<button type="button" class="duo-btn-green" id="btnFlashcardMastered">Got It! +35 XP</button>`;
    bodyHtml = `
      <div class="genius-flashcard-scene">
        <div class="genius-flashcard ${playerState.flashcardFlipped ? "is-flipped" : ""}" id="btnFlipFlashcard" role="button" tabindex="0" aria-label="Flip flashcard">
          <div class="genius-flashcard-face genius-flashcard-front">
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#1cb0f6;margin-bottom:8px;">Tap to Flip</div>
            <div style="font-size:22px;font-weight:850;color:#3c3c3c;">${escapeHtml(ex.prompt)}</div>
            <div class="genius-flashcard-hint">Click anywhere on card to reveal meaning</div>
          </div>
          <div class="genius-flashcard-face genius-flashcard-back">
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;opacity:0.85;margin-bottom:8px;">Meaning &amp; Usage</div>
            <div style="font-size:16.5px;font-weight:650;line-height:1.55;">${escapeHtml(ex.answer || "Practice using this expression in your own sentence!")}</div>
            <div class="genius-flashcard-hint">Click again to flip back</div>
          </div>
        </div>
      </div>
      ${!playerState.stepCompleted ? `<div style="text-align:center;"><button type="button" class="duo-btn-ghost" id="btnFlashcardToggle">↻ Flip Card</button></div>` : ""}
    `;
  } else if (type === "Speaking Task") {
    const phrases = (ex.answer || "").replace(/^Key phrases\s*:\s*/i, "").split("·").map(s => s.trim()).filter(Boolean);
    customFooterAction = `<button type="button" class="duo-btn-green" id="btnGenericClaimXp">I Spoke Out Loud (+35 XP)</button>`;
    bodyHtml = `
      <div class="genius-timer-box">
        <div class="genius-timer-readout" id="geniusSpeakingTimerReadout">00:${String(playerState.timerRemaining).padStart(2, "0")}</div>
        <button type="button" class="duo-btn-ghost" id="btnSpeakingTimerToggle">${playerState.timerInterval ? "⏸ Pause" : "▶ Start 45s Timer"}</button>
        <button type="button" class="duo-btn-ghost" id="btnSpeakingTimerReset">↻ Reset</button>
      </div>
      ${phrases.length ? `
        <div style="margin:10px 0 14px;">
          <div style="font-size:12px;font-weight:750;color:#64748b;margin-bottom:6px;">Target phrases to include:</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${phrases.map(p => `<span class="badge-pill sent">${escapeHtml(p)}</span>`).join("")}
          </div>
        </div>
      ` : ""}
    `;
  } else {
    customFooterAction = `<button type="button" class="duo-btn-green" id="btnWritingSubmit">Submit Writing (+35 XP)</button>`;
    bodyHtml = `
      <textarea id="geniusWritingInput" class="admin-input" rows="4" placeholder="Type your English response here..." ${playerState.stepCompleted ? "disabled" : ""}></textarea>
      <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0 4px;font-size:12px;color:#64748b;">
        <span id="geniusWritingWordCount">0 words</span>
        ${ex.answer ? `<span>Tip: ${escapeHtml(ex.answer)}</span>` : ""}
      </div>
    `;
  }

  // Render prompt text (with live blank highlight for Fill in the Blank)
  let displayPromptHtml = "";
  if (type === "Word Scramble") {
    displayPromptHtml = "Translate / Build the sentence:";
  } else if (type === "Flashcard Flip") {
    displayPromptHtml = "Tap &amp; master this key expression:";
  } else if (type === "Fill in the Blank") {
    const filled = playerState.stepCompleted ? (playerState.mcChosen || "___") : (playerState.selectedDraft || "___");
    const slotCls = playerState.stepCompleted
      ? (playerState.feedback?.ok ? "is-correct" : "is-wrong")
      : "";
    displayPromptHtml = escapeHtml(ex.prompt || "").replace(/___+/g, `<span class="duo-blank-slot ${slotCls}">${escapeHtml(filled)}</span>`);
  } else {
    displayPromptHtml = escapeHtml(ex.prompt || "");
  }

  const mood = playerState.stepCompleted ? (playerState.feedback?.ok === false ? "oops" : "happy") : "idle";
  const barCls = playerState.stepCompleted
    ? (playerState.feedback?.ok === false ? "is-wrong" : "is-correct")
    : "";

  stage.innerHTML = `
    <div class="genius-stage-card">
      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <span class="genius-stage-kicker" style="margin-bottom:0;">🎮 ${escapeHtml(step.badge)}</span>
        ${step.isReview ? `<span class="duo-review-pill">🔁 Previous Mistake · Review</span>` : ""}
      </div>

      ${playerState.hearts === 0 ? `
        <div class="genius-feedback-banner error" style="margin:0 0 14px;">
          <span>💔 Out of hearts! Practice mistakes carefully or refill to keep going.</span>
          <button type="button" class="btn-xs btn-xs-primary" id="btnRefillHearts">❤️ Refill Hearts</button>
        </div>
      ` : ""}

      <div class="duo-prompt-row">
        <div class="duo-mascot-avatar">${renderDuoMascotSvg(mood)}</div>
        <div class="duo-speech-bubble">
          <h3 class="genius-stage-title" style="margin:0;font-size:20px;">${displayPromptHtml}</h3>
          ${audioText && type !== "Match Pairs" ? `
            <div class="duo-audio-toolbar">
              <button type="button" class="duo-audio-btn" data-duo-speak="normal">🔊 Listen</button>
              <button type="button" class="duo-audio-btn" data-duo-speak="slow">🐢 Slow</button>
            </div>
          ` : ""}
        </div>
      </div>

      ${bodyHtml}

      <div class="duo-bottom-bar ${barCls}">
        ${playerState.stepCompleted ? `
          <div class="duo-feedback-badge-row">
            <div class="duo-feedback-circle">${playerState.feedback?.ok === false ? "✕" : "✓"}</div>
            <div>
              <div style="font-weight:850;font-size:16px;">${playerState.feedback?.ok === false ? "Good try!" : "Awesome!"}</div>
              <div style="font-size:13.5px;font-weight:600;">${escapeHtml(playerState.feedback?.message || "")}</div>
            </div>
          </div>
          <button type="button" class="${playerState.feedback?.ok === false ? "duo-btn-red" : "duo-btn-green"}" data-player-nav="next">
            ${isLast ? "Finish & View Score 🏆" : "Continue →"}
          </button>
        ` : `
          <button type="button" class="duo-btn-ghost" data-player-nav="next">Skip</button>
          ${customFooterAction || `<button type="button" class="duo-btn-green" id="btnDuoCheckStep" ${canCheck ? "" : "disabled"}>Check</button>`}
        `}
      </div>
    </div>
  `;
}

// RENDER: ERA INVOICES
function renderEra() {
  const tbody = document.querySelector('[data-tbody="era_invoices"]');
  if (!tbody) return;

  const cfg = PAGINATION.era_invoices;
  let list = APP_STATE.era_invoices || [];

  if (cfg.search) {
    const s = cfg.search.toLowerCase();
    list = list.filter(inv =>
      (inv.id && inv.id.toLowerCase().includes(s)) ||
      (inv.name && inv.name.toLowerCase().includes(s)) ||
      (inv.custNo && inv.custNo.toLowerCase().includes(s)) ||
      (inv.program && inv.program.toLowerCase().includes(s)) ||
      (inv.status && inv.status.toLowerCase().includes(s))
    );
  }

  const total = list.length;
  renderPaginationBar("era_invoices", total);

  const start = (cfg.page - 1) * cfg.pageSize;
  const paginated = list.slice(start, start + cfg.pageSize);

  if (paginated.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--admin-muted); padding: 24px;">${cfg.search ? 'No matching invoices found.' : 'No invoices found. Click "New invoice" to create one.'}</td></tr>`;
    if (!list.length) {
      selectedEraInvoice = null;
      updateEraCustomerCard();
    }
    return;
  }

  tbody.innerHTML = paginated.map((inv) => {
    const isSelected = selectedEraInvoice && selectedEraInvoice.id === inv.id;
    return `
      <tr class="clickable ${isSelected ? 'row-selected' : ''}" data-invoice-id="${inv.id}">
        <td style="font-weight: 650; color: var(--admin-primary);">${inv.id}</td>
        <td style="color: var(--admin-muted);">${inv.custNo}</td>
        <td style="font-weight: 600;">${inv.name}</td>
        <td>${inv.program}</td>
        <td style="font-weight: 700;">${inv.mad}</td>
        <td style="color: var(--admin-muted);">${inv.due}</td>
        <td><span class="badge-pill ${inv.statusClass || (inv.status === 'Paid' ? 'paid' : (inv.status === 'Overdue' ? 'overdue' : 'sent'))}">${inv.status}</span></td>
        <td>
          <div class="table-actions-cell">
            <button type="button" class="btn-xs btn-xs-primary" data-action="view-arabic-invoice" data-id="${inv.id}">فاتورة</button>
            <button type="button" class="btn-xs btn-xs-danger" data-action="delete-invoice" data-id="${inv.id}">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  updateEraCustomerCard();
}

function updateEraCustomerCard() {
  const numEl = document.getElementById("eraCustNumber");
  const nameEl = document.getElementById("eraCustName");
  const metaEl = document.getElementById("eraCustMeta");
  const remindersEl = document.getElementById("eraCustReminders");

  if (!selectedEraInvoice) {
    if (numEl) numEl.textContent = "No invoice selected";
    if (nameEl) nameEl.textContent = "—";
    if (metaEl) metaEl.textContent = "Select an invoice to view customer details.";
    if (remindersEl) remindersEl.innerHTML = "";
    return;
  }

  if (numEl) numEl.textContent = `Customer ${selectedEraInvoice.custNo}`;
  if (nameEl) nameEl.textContent = selectedEraInvoice.name;
  if (metaEl) {
    metaEl.innerHTML = `
      ${selectedEraInvoice.address || "Casablanca, Morocco"}<br>
      ${selectedEraInvoice.phone || "+212 600 000 000"}<br>
      ${selectedEraInvoice.email || "student@example.com"}
    `;
  }
  if (remindersEl) {
    remindersEl.innerHTML = (selectedEraInvoice.reminders || []).map(r => `<div>${r}</div>`).join("");
  }
}

// RENDER: CUSTOMERS
function renderCustomers() {
  const tbody = document.querySelector('[data-tbody="customers_list"]');
  if (!tbody) return;

  const cfg = PAGINATION.customers;
  let list = APP_STATE.customers || [];

  if (cfg.search) {
    const s = cfg.search.toLowerCase();
    list = list.filter(c =>
      (c.name && c.name.toLowerCase().includes(s)) ||
      (c.email && c.email.toLowerCase().includes(s)) ||
      (c.custNo && c.custNo.toLowerCase().includes(s)) ||
      (c.city && c.city.toLowerCase().includes(s)) ||
      (c.phone && c.phone.toLowerCase().includes(s)) ||
      (c.status && c.status.toLowerCase().includes(s))
    );
  }

  const total = list.length;
  // Render pagination into dedicated container
  const paginationEl = document.getElementById("paginationCustomers");
  if (paginationEl) {
    const totalPages = Math.max(1, Math.ceil(total / cfg.pageSize));
    if (cfg.page > totalPages) cfg.page = totalPages;
    const start = (cfg.page - 1) * cfg.pageSize + 1;
    const end = Math.min(cfg.page * cfg.pageSize, total);
    let html = `<span style="font-size:12px;color:var(--admin-muted);margin-right:8px;">${total === 0 ? "0" : start}–${end} of ${total}</span>`;
    for (let p = 1; p <= totalPages; p++) {
      html += `<button type="button" class="page-btn${p === cfg.page ? " active" : ""}" data-page-customers="${p}">${p}</button>`;
    }
    paginationEl.innerHTML = html;
  }

  const start = (cfg.page - 1) * cfg.pageSize;
  const paginated = list.slice(start, start + cfg.pageSize);

  if (paginated.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--admin-muted);padding:24px;">${cfg.search ? "No matching customers found." : "No customers yet. Approved applications auto-create customer profiles, or add one manually."}</td></tr>`;
    return;
  }

  tbody.innerHTML = paginated.map(c => `
    <tr>
      <td style="font-weight:650;color:var(--admin-primary);">${c.custNo}</td>
      <td style="font-weight:600;">${c.name}</td>
      <td>${c.email}</td>
      <td>${c.phone || "—"}</td>
      <td>${c.city || "—"}</td>
      <td><span class="badge-pill ${(c.status||"").toLowerCase() === "active" ? "confirmed" : "overdue"}">${c.status || "Active"}</span></td>
      <td>
        <div class="table-actions-cell">
          <button type="button" class="btn-xs btn-xs-primary" data-action="edit-customer" data-custno="${c.custNo}">Edit</button>
          <button type="button" class="btn-xs btn-xs-danger" data-action="delete-customer" data-custno="${c.custNo}">Delete</button>
        </div>
      </td>
    </tr>
  `).join("");
}

// RENDER: NOTIFICATIONS
function renderNotifications() {
  const tbody = document.querySelector('[data-tbody="notifications_list"]');
  if (!tbody) return;
  tbody.innerHTML = APP_STATE.notifications.map(n => `
    <tr>
      <td style="font-weight: 600;">${n.target}</td>
      <td><span class="badge-pill sent">${n.channel}</span></td>
      <td>${n.topic}</td>
      <td style="color: var(--admin-muted);">${n.scheduled}</td>
      <td>${n.attempts}</td>
      <td><span class="badge-pill confirmed">${n.status}</span></td>
    </tr>
  `).join("");
}

// RENDER: APPLICATIONS
function renderApplications() {
  const bTbody = document.querySelector('[data-tbody="booking_requests"]');
  if (bTbody) {
    const cfg = PAGINATION.booking_requests;
    let list = APP_STATE.booking_requests || [];
    if (cfg.search) {
      const s = cfg.search.toLowerCase();
      list = list.filter(r =>
        (r.name && r.name.toLowerCase().includes(s)) ||
        (r.reference && r.reference.toLowerCase().includes(s)) ||
        (r.email && r.email.toLowerCase().includes(s)) ||
        (r.phone && r.phone.toLowerCase().includes(s)) ||
        (r.program && r.program.toLowerCase().includes(s))
      );
    }
    const total = list.length;
    renderPaginationBar("booking_requests", total);

    const start = (cfg.page - 1) * cfg.pageSize;
    const paginated = list.slice(start, start + cfg.pageSize);

    if (paginated.length === 0) {
      bTbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--admin-muted); padding: 18px;">${cfg.search ? 'No matching bookings found.' : 'No online booking requests yet. Submissions from booking.html will appear here automatically.'}</td></tr>`;
    } else {
      bTbody.innerHTML = paginated.map(req => {
        const isPending = (req.status || "").toLowerCase() === "pending";
        return `
          <tr>
            <td style="font-weight: 700; color: var(--admin-primary);">${req.reference}</td>
            <td style="font-weight: 600;">${req.name}</td>
            <td>${req.email || "—"}</td>
            <td>${req.phone || "—"}</td>
            <td>${req.program || "English Course"}</td>
            <td>${req.preferredDate || ""} ${req.preferredTime || ""}</td>
            <td><span class="badge-pill ${isPending ? 'pending' : 'confirmed'}">${req.status}</span></td>
            <td>
              <div class="table-actions-cell">
                ${isPending ? `<button type="button" class="btn-xs btn-xs-success" data-action="approve-booking" data-ref="${req.reference}">Approve to Kronos</button>` : ''}
                <button type="button" class="btn-xs btn-xs-danger" data-action="delete-booking" data-ref="${req.reference}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  const sTbody = document.querySelector('[data-tbody="student_applications"]');
  if (sTbody) {
    const cfg = PAGINATION.student_applications;
    let list = APP_STATE.student_applications || [];
    if (cfg.search) {
      const s = cfg.search.toLowerCase();
      list = list.filter(app =>
        (app.name && app.name.toLowerCase().includes(s)) ||
        (app.email && app.email.toLowerCase().includes(s)) ||
        (app.phone && app.phone.toLowerCase().includes(s)) ||
        (app.program && app.program.toLowerCase().includes(s)) ||
        (app.level && app.level.toLowerCase().includes(s)) ||
        (app.status && app.status.toLowerCase().includes(s))
      );
    }
    const total = list.length;
    renderPaginationBar("student_applications", total);

    const start = (cfg.page - 1) * cfg.pageSize;
    const paginated = list.slice(start, start + cfg.pageSize);

    if (paginated.length === 0) {
      sTbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--admin-muted); padding: 18px;">${cfg.search ? 'No matching applications found.' : 'No student applications received yet. Submissions from apply.html will appear here.'}</td></tr>`;
    } else {
      sTbody.innerHTML = paginated.map(app => {
        const isApproved = (app.status || "").toLowerCase() === "approved";
        const isDenied = (app.status || "").toLowerCase() === "denied" || (app.status || "").toLowerCase() === "rejected";
        return `
          <tr>
            <td style="font-weight: 600;">${app.name}</td>
            <td>${app.email || "—"}</td>
            <td>${app.phone || "—"}</td>
            <td>${app.program}</td>
            <td><span class="badge-pill sent">${app.level}</span></td>
            <td><span class="badge-pill ${isApproved ? 'confirmed' : (isDenied ? 'overdue' : 'pending')}">${app.status}</span></td>
            <td style="color: var(--admin-muted);">${app.submitted}</td>
            <td>
              <div class="table-actions-cell">
                ${!isApproved ? `<button type="button" class="btn-xs btn-xs-success" data-action="approve-student-app" data-id="${app.id}">Approve & Transfer to Kronos</button>` : `<span class="badge-pill confirmed" style="font-size: 11px;">In Kronos</span>`}
                ${!isDenied ? `<button type="button" class="btn-xs btn-xs-danger" data-action="deny-student-app" data-id="${app.id}">Deny</button>` : ''}
                <button type="button" class="btn-xs btn-xs-danger" data-action="delete-student-app" data-id="${app.id}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  const tTbody = document.querySelector('[data-tbody="teacher_applications"]');
  if (tTbody) {
    const cfg = PAGINATION.teacher_applications;
    let list = APP_STATE.teacher_applications || [];
    if (cfg.search) {
      const s = cfg.search.toLowerCase();
      list = list.filter(app =>
        (app.name && app.name.toLowerCase().includes(s)) ||
        (app.email && app.email.toLowerCase().includes(s)) ||
        (app.phone && app.phone.toLowerCase().includes(s)) ||
        (app.country && app.country.toLowerCase().includes(s)) ||
        (app.spec && app.spec.toLowerCase().includes(s)) ||
        (app.status && app.status.toLowerCase().includes(s))
      );
    }
    const total = list.length;
    renderPaginationBar("teacher_applications", total);

    const start = (cfg.page - 1) * cfg.pageSize;
    const paginated = list.slice(start, start + cfg.pageSize);

    if (paginated.length === 0) {
      tTbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--admin-muted); padding: 18px;">${cfg.search ? 'No matching teachers found.' : 'No teacher applications received yet. Submissions from teacher-apply.html will appear here.'}</td></tr>`;
    } else {
      tTbody.innerHTML = paginated.map(app => {
        const isApproved = (app.status || "").toLowerCase() === "approved";
        const isDenied = (app.status || "").toLowerCase() === "denied" || (app.status || "").toLowerCase() === "rejected";
        return `
          <tr>
            <td style="font-weight: 600;">${app.name}</td>
            <td>${app.email || "—"}</td>
            <td>${app.phone || "—"}</td>
            <td>${app.country || "—"}</td>
            <td>${app.spec}</td>
            <td><span class="badge-pill ${isApproved ? 'confirmed' : (isDenied ? 'overdue' : 'pending')}">${app.status}</span></td>
            <td style="color: var(--admin-muted);">${app.submitted}</td>
            <td>
              <div class="table-actions-cell">
                ${!isApproved ? `<button type="button" class="btn-xs btn-xs-success" data-action="approve-teacher-app" data-id="${app.id}">Approve</button>` : ''}
                ${!isDenied ? `<button type="button" class="btn-xs btn-xs-danger" data-action="deny-teacher-app" data-id="${app.id}">Deny</button>` : ''}
                <button type="button" class="btn-xs btn-xs-danger" data-action="delete-teacher-app" data-id="${app.id}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }
  }
}

// RENDER: CLASS SLOTS
function renderClassSlots() {
  const tbody = document.querySelector('[data-tbody="class_slots"]');
  if (!tbody) return;
  tbody.innerHTML = APP_STATE.class_slots.map(slot => `
    <tr>
      <td style="font-weight: 600;">${slot.program}</td>
      <td>${slot.starts}</td>
      <td>${slot.ends}</td>
      <td>${slot.capacity}</td>
      <td><span class="badge-pill ${slot.status === 'Active' ? 'confirmed' : 'overdue'}">${slot.status}</span></td>
    </tr>
  `).join("");
}

// RENDER: NEWSLETTER
function renderNewsletter() {
  const tbody = document.querySelector('[data-tbody="newsletter_subscribers"]');
  if (!tbody) return;
  tbody.innerHTML = APP_STATE.newsletter_subscribers.map(sub => `
    <tr>
      <td style="font-weight: 600;">${sub.email}</td>
      <td style="color: var(--admin-muted);">${sub.date}</td>
      <td><span class="badge-pill confirmed">${sub.status}</span></td>
    </tr>
  `).join("");
}

// Populate Arabic Invoice Modal
function populateArabicInvoiceModal(inv) {
  const modalId = document.getElementById("invModalId");
  const modalDate = document.getElementById("invModalDate");
  const modalDueDate = document.getElementById("invModalDueDate");
  const modalBalance = document.getElementById("invModalBalance");
  const modalAmountDue = document.getElementById("invModalAmountDue");
  const modalStudent = document.getElementById("invModalStudent");
  const modalProgName = document.getElementById("invModalProgName");
  const itemQty = document.getElementById("invItemQty");
  const itemRate = document.getElementById("invItemRate");
  const itemTotal = document.getElementById("invItemTotal");
  const summarySubtotal = document.getElementById("invSummarySubtotal");
  const summaryPaid = document.getElementById("invSummaryPaid");

  const todayStr = new Date().toLocaleDateString('fr-FR');
  if (modalId) modalId.textContent = inv.id;
  if (modalDate) modalDate.textContent = todayStr;
  if (modalDueDate) modalDueDate.textContent = inv.due || "25/11/2026";
  if (modalBalance) modalBalance.textContent = (inv.status === 'Paid') ? "0,00 MAD" : `${inv.mad},00 MAD`;
  if (modalAmountDue) modalAmountDue.textContent = `${inv.mad},00`;
  if (modalStudent) modalStudent.textContent = inv.name;
  if (modalProgName) modalProgName.textContent = `دورة اللغة الإنجليزية (${inv.program})`;

  const sessions = 8;
  const rate = (inv.mad / sessions).toFixed(2).replace(/\./g, ",");
  if (itemQty) itemQty.textContent = sessions;
  if (itemRate) itemRate.textContent = rate;
  if (itemTotal) itemTotal.textContent = `${inv.mad},00`;
  if (summarySubtotal) summarySubtotal.textContent = `${inv.mad},00`;
  if (summaryPaid) summaryPaid.textContent = (inv.status === 'Paid') ? `${inv.mad},00` : `0,00`;
}

// SETUP ALL EVENT LISTENERS
function setupEvents() {
  // Navigation Tabs
  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      switchView(btn.dataset.navTarget);
    });
  });

  // Real-time table search inputs
  document.querySelectorAll("[data-search-table]").forEach(input => {
    input.addEventListener("input", (e) => {
      const tableKey = e.target.dataset.searchTable;
      if (PAGINATION[tableKey]) {
        PAGINATION[tableKey].search = e.target.value.trim();
        PAGINATION[tableKey].page = 1;
        if (tableKey === "era_invoices") renderEra();
        else renderApplications();
      }
    });
  });

  // Sample data toggle / Clear data toggle
  sampleToggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
      const confirmClear = confirm("Do you want to clear fictitious demo data and start with an empty real workspace? (Cancel will reset back to sample demonstration data)");
      if (confirmClear) {
        APP_STATE.kronos_week = { mon: [], tue: [], wed: [], thu: [], fri: [] };
        APP_STATE.era_invoices = [];
        APP_STATE.genius_lessons = [];
        selectedGeniusLesson = null;
        selectedEraInvoice = null;
        saveWorkspaceState();
        renderCurrentView();
        showToast("Cleared fictitious data! You now have an empty, real workspace ready for your entries.", "success");
      } else {
        APP_STATE = JSON.parse(JSON.stringify(DEFAULT_WORKSPACE_DATA));
        selectedGeniusLesson = APP_STATE.genius_lessons[0];
        selectedEraInvoice = APP_STATE.era_invoices[0];
        saveWorkspaceState();
        renderCurrentView();
        showToast("Reset to sample demonstration data.", "success");
      }
    });
  });

  // Global Delegated Click Handler for all dynamic Action Buttons
  document.addEventListener("click", (e) => {
    // 1. Delete Session
    const btnDelSession = e.target.closest('[data-action="delete-session"]');
    if (btnDelSession) {
      e.stopPropagation();
      const id = btnDelSession.dataset.id;
      const found = findSessionAndBucket(id);
      if (found) {
        const removed = APP_STATE.kronos_week[found.bucket].splice(found.index, 1)[0];
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Session for ${removed.student} (${removed.time}) deleted successfully!`, "success");
      }
      return;
    }

    // 2. Approve Session
    const btnApproveSession = e.target.closest('[data-action="approve-session"]');
    if (btnApproveSession) {
      e.stopPropagation();
      const id = btnApproveSession.dataset.id;
      const found = findSessionAndBucket(id);
      if (found) {
        found.session.status = "Confirmed";
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Session for ${found.session.student} is now Confirmed!`, "success");
      }
      return;
    }

    // 3. Click Session Card to Edit
    const sessionCard = e.target.closest('[data-session-click]');
    if (sessionCard && !e.target.closest('.kronos-card-actions')) {
      const id = sessionCard.dataset.sessionClick;
      const found = findSessionAndBucket(id);
      if (found) {
        const { bucket, session } = found;
        editingSessionContext = { id, bucket };
        document.getElementById("editSessionId").value = session.id;
        document.getElementById("editSessionDay").value = bucket;
        document.getElementById("editSessionStudent").value = session.student;
        document.getElementById("editSessionProgram").value = session.program;

        const legacyReverseMap = {
          "mon": "2026-11-16",
          "tue": "2026-11-17",
          "wed": "2026-11-18",
          "thu": "2026-11-19",
          "fri": "2026-11-20",
          "sat": "2026-11-21",
          "sun": "2026-11-22"
        };
        const editDateInput = document.getElementById("editSessionDate");
        if (editDateInput) {
          editDateInput.value = session.date || legacyReverseMap[bucket] || bucket;
        }

        document.getElementById("editSessionTime").value = session.time;
        document.getElementById("editSessionStatus").value = session.status;
        openModal("modalEditSession");
      }
      return;
    }

    // 4. Quick Add Session to specific date
    const btnAddDate = e.target.closest('[data-add-to-date]');
    if (btnAddDate) {
      const dateVal = btnAddDate.dataset.addToDate;
      if (dateVal < TODAY_ISO) {
        showToast("Cannot book sessions on past dates. Booking is disabled.", "error");
        return;
      }
      const sessionDateInput = document.getElementById("sessionDate");
      if (sessionDateInput) {
        sessionDateInput.value = dateVal;
        sessionDateInput.min = TODAY_ISO;
      }
      openModal("modalBookSession");
      return;
    }

    // 5. Delete Invoice
    const btnDelInvoice = e.target.closest('[data-action="delete-invoice"]');
    if (btnDelInvoice) {
      e.stopPropagation();
      const id = btnDelInvoice.dataset.id;
      const idx = APP_STATE.era_invoices.findIndex(i => i.id === id);
      if (idx !== -1) {
        APP_STATE.era_invoices.splice(idx, 1);
        if (selectedEraInvoice && selectedEraInvoice.id === id) {
          selectedEraInvoice = APP_STATE.era_invoices[0] || null;
        }
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Invoice ${id} has been deleted.`, "success");
      }
      return;
    }

    // 6. Pay Invoice
    const btnPayInvoice = e.target.closest('[data-action="pay-invoice"]');
    if (btnPayInvoice) {
      e.stopPropagation();
      const id = btnPayInvoice.dataset.id;
      const inv = APP_STATE.era_invoices.find(i => i.id === id);
      if (inv) {
        inv.status = "Paid";
        inv.statusClass = "paid";
        inv.reminders = inv.reminders || [];
        inv.reminders.unshift(`Payment of MAD ${inv.mad} received on ${new Date().toLocaleDateString('fr-FR')}`);
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Invoice ${id} marked as Paid!`, "success");
      }
      return;
    }

    // 7. Select Invoice Row
    const invoiceRow = e.target.closest('[data-invoice-id]');
    if (invoiceRow && !e.target.closest('.table-actions-cell')) {
      const id = invoiceRow.dataset.invoiceId;
      selectedEraInvoice = APP_STATE.era_invoices.find(i => i.id === id) || null;
      renderEra();
      return;
    }

    // 8. View / Edit Arabic Invoice
    const btnViewAr = e.target.closest('[data-action="view-arabic-invoice"]');
    if (btnViewAr) {
      e.stopPropagation();
      const id = btnViewAr.dataset.id;
      const inv = APP_STATE.era_invoices.find(i => i.id === id);
      if (inv) {
        selectedEraInvoice = inv;
        populateArabicInvoiceModal(inv);
        openModal("modalArabicInvoice");
      }
      return;
    }

    // 9. Select / Play Lesson Card
    const btnPlayLesson = e.target.closest('[data-action="play-lesson"]');
    if (btnPlayLesson) {
      e.stopPropagation();
      const id = btnPlayLesson.dataset.id;
      const found = (APP_STATE.genius_lessons || []).find(l => l.id === id);
      if (found) selectedGeniusLesson = found;
      launchInteractivePlayer("lesson", id, true);
      return;
    }

    const btnSelectLesson = e.target.closest('[data-action="select-lesson"]');
    if (btnSelectLesson) {
      e.stopPropagation();
      const id = btnSelectLesson.dataset.id;
      selectedGeniusLesson = APP_STATE.genius_lessons.find(l => l.id === id) || null;
      renderGenius();
      return;
    }

    const lessonRow = e.target.closest('[data-lesson-id]');
    if (lessonRow && !e.target.closest('.table-actions-cell')) {
      const id = lessonRow.dataset.lessonId;
      selectedGeniusLesson = APP_STATE.genius_lessons.find(l => l.id === id) || null;
      renderGenius();
      return;
    }

    // 10. Delete Lesson
    const btnDelLesson = e.target.closest('[data-action="delete-lesson"]');
    if (btnDelLesson) {
      e.stopPropagation();
      const id = btnDelLesson.dataset.id;
      const idx = APP_STATE.genius_lessons.findIndex(l => l.id === id);
      if (idx !== -1) {
        const removed = APP_STATE.genius_lessons.splice(idx, 1)[0];
        if (selectedGeniusLesson && selectedGeniusLesson.id === id) {
          selectedGeniusLesson = APP_STATE.genius_lessons[0] || null;
        }
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Lesson "${removed.title}" deleted.`, "success");
      }
      return;
    }

    // 11. Modal open buttons (data-modal-open)
    const btnModalOpen = e.target.closest('[data-modal-open]');
    if (btnModalOpen) {
      const modalTarget = btnModalOpen.dataset.modalOpen;
      if (modalTarget === "book_session") openModal("modalBookSession");
      if (modalTarget === "new_lesson") {
        draftLessonExercises = [];
        draftLessonAttachment = null;
        draftLessonVideo = null;
        draftPreviewState = { pageIdx: 0, zoomed: false };
        const previewEl = document.getElementById("newLessonFilePreview");
        const statusEl = document.getElementById("newLessonOcrStatus");
        const fileEl = document.getElementById("newLessonFileInput");
        const clearBtn = document.getElementById("btnClearLessonImport");
        const vidPreview = document.getElementById("newLessonVideoPreview");
        const vidStatus = document.getElementById("newLessonVideoStatus");
        const vidInput = document.getElementById("newLessonVideoInput");
        const vidUrl = document.getElementById("newLessonVideoUrl");
        const vidClear = document.getElementById("btnClearLessonVideo");
        if (previewEl) { previewEl.innerHTML = ""; previewEl.style.display = "none"; }
        if (statusEl) { statusEl.textContent = ""; statusEl.style.display = "none"; }
        if (fileEl) fileEl.value = "";
        if (clearBtn) clearBtn.hidden = true;
        if (vidPreview) { vidPreview.innerHTML = ""; vidPreview.style.display = "none"; }
        if (vidStatus) { vidStatus.textContent = ""; vidStatus.style.display = "none"; }
        if (vidInput) vidInput.value = "";
        if (vidUrl) vidUrl.value = "";
        if (vidClear) vidClear.hidden = true;
        renderNewLessonExercisesDraft();
        openModal("modalNewLesson");
      }
      if (modalTarget === "new_invoice") openModal("modalNewInvoice");
      if (modalTarget === "new_customer") {
        document.getElementById("modalCustomerTitle").textContent = "Add Customer";
        document.getElementById("editCustomerCustNo").value = "";
        document.getElementById("formCustomer").reset();
        document.getElementById("custStatus").value = "Active";
        const delBtn = document.getElementById("btnDeleteCustomerModal");
        if (delBtn) delBtn.style.display = "none";
        openModal("modalCustomer");
      }
      return;
    }

    // 12. Modal close buttons
    const btnModalClose = e.target.closest('[data-modal-close]');
    if (btnModalClose) {
      const backdrop = btnModalClose.closest('.admin-modal-backdrop');
      if (backdrop) {
        backdrop.querySelectorAll('video').forEach(v => v.pause());
        backdrop.hidden = true;
      }
      return;
    }

    // 14. Approve Booking Request -> Transfer/confirm on exact requested date in Kronos
    const btnApproveBooking = e.target.closest('[data-action="approve-booking"]');
    if (btnApproveBooking) {
      e.stopPropagation();
      const ref = btnApproveBooking.dataset.ref;
      const req = (APP_STATE.booking_requests || []).find(r => r.reference === ref);
      if (req) {
        req.status = "Confirmed";
        const targetDate = /^\d{4}-\d{2}-\d{2}$/.test(req.preferredDate || "") ? req.preferredDate : TODAY_ISO;
        const targetTime = (req.preferredTime && req.preferredTime !== "Flexible") ? req.preferredTime : "14:00";

        let existingSession = null;
        Object.keys(APP_STATE.kronos_week).forEach(bucket => {
          const list = APP_STATE.kronos_week[bucket] || [];
          const idx = list.findIndex(sess => sess.reference === ref);
          if (idx !== -1) {
            existingSession = list.splice(idx, 1)[0];
          }
        });

        APP_STATE.kronos_week[targetDate] = APP_STATE.kronos_week[targetDate] || [];
        if (existingSession) {
          existingSession.status = "Confirmed";
          existingSession.date = targetDate;
          existingSession.time = targetTime || existingSession.time;
          APP_STATE.kronos_week[targetDate].push(existingSession);
        } else {
          APP_STATE.kronos_week[targetDate].push({
            id: `sess-booking-${Date.now()}`,
            time: targetTime,
            student: req.name || "Student",
            program: req.program || "English Course",
            teacher: "Chihab",
            status: "Confirmed",
            date: targetDate,
            reference: req.reference,
            phone: req.phone || "",
            email: req.email || ""
          });
        }

        saveWorkspaceState();
        renderCurrentView();
        showToast(`Booking ${ref} for ${req.name} approved & added to Kronos on ${targetDate}!`, "success");
      }
      return;
    }

    // 15. Delete Booking Request
    const btnDeleteBooking = e.target.closest('[data-action="delete-booking"]');
    if (btnDeleteBooking) {
      e.stopPropagation();
      const ref = btnDeleteBooking.dataset.ref;
      if (APP_STATE.booking_requests) {
        const idx = APP_STATE.booking_requests.findIndex(r => r.reference === ref);
        if (idx !== -1) {
          APP_STATE.booking_requests.splice(idx, 1);
          Object.keys(APP_STATE.kronos_week).forEach(day => {
            APP_STATE.kronos_week[day] = (APP_STATE.kronos_week[day] || []).filter(s => s.reference !== ref);
          });
          saveWorkspaceState();
          renderCurrentView();
          showToast(`Booking request ${ref} removed.`, "success");
        }
      }
      return;
    }

    // Pagination Next / Prev controls
    const btnPage = e.target.closest('[data-page-action]');
    if (btnPage) {
      e.stopPropagation();
      const action = btnPage.dataset.pageAction;
      const table = btnPage.dataset.table;
      if (PAGINATION[table]) {
        if (action === "prev" && PAGINATION[table].page > 1) {
          PAGINATION[table].page--;
        } else if (action === "next") {
          PAGINATION[table].page++;
        }
        if (table === "era_invoices") renderEra();
        else renderApplications();
      }
      return;
    }

    // 16. Approve Student Application -> Automatically transfer to Kronos & Customers
    const btnApproveApp = e.target.closest('[data-action="approve-student-app"]');
    if (btnApproveApp) {
      e.stopPropagation();
      const id = btnApproveApp.dataset.id;
      const app = (APP_STATE.student_applications || []).find(a => a.id === id);
      if (app) {
        app.status = "Approved";

        // Determine dynamic target ISO date from preferredDate or preferredSchedule
        let targetDate = TODAY_ISO;
        if (/^\d{4}-\d{2}-\d{2}$/.test(app.preferredDate || "")) {
          targetDate = app.preferredDate;
        } else {
          const schedLower = (app.schedule || "").toLowerCase();
          const weekdayMap = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
          const matchedDay = Object.keys(weekdayMap).find(k => schedLower.includes(k));
          if (matchedDay !== undefined) {
            const d = new Date();
            d.setHours(12, 0, 0, 0);
            const diff = (weekdayMap[matchedDay] - d.getDay() + 7) % 7;
            d.setDate(d.getDate() + diff);
            targetDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
          }
        }

        // Create confirmed session in Kronos
        const newSession = {
          id: `sess-app-${Date.now()}`,
          time: app.preferredTime || "14:00",
          student: app.name,
          program: app.program || "English Program",
          teacher: "Chihab",
          status: "Confirmed",
          date: targetDate,
          reference: `APP-${Date.now().toString().slice(-4)}`,
          phone: app.phone || "",
          email: app.email || ""
        };

        APP_STATE.kronos_week[targetDate] = APP_STATE.kronos_week[targetDate] || [];
        APP_STATE.kronos_week[targetDate].push(newSession);

        // Add to Customers list
        const custNo = `C-0000${Math.floor(30 + Math.random() * 50)}`;
        APP_STATE.customers.unshift({
          custNo: custNo,
          name: app.name,
          email: app.email,
          phone: app.phone,
          city: "Casablanca",
          status: "Active"
        });

        // Add to Era Invoices
        const newInvId = `INV-00${Math.floor(50 + Math.random() * 50)}`;
        APP_STATE.era_invoices.unshift({
          id: newInvId,
          custNo: custNo,
          name: app.name,
          program: app.program || "English Program",
          mad: 800,
          due: "25 Nov",
          status: "Sent",
          statusClass: "sent",
          address: "Casablanca, Morocco",
          phone: app.phone || "+212 600 000 000",
          email: app.email || "student@example.com",
          reminders: ["Enrollment invoice generated upon approval"]
        });

        saveWorkspaceState();
        renderCurrentView();
        showToast(`Application for ${app.name} approved! Transferred to Kronos schedule and Customers.`, "success");
      }
      return;
    }

    // 17. Deny Student Application
    const btnDenyApp = e.target.closest('[data-action="deny-student-app"]');
    if (btnDenyApp) {
      e.stopPropagation();
      const id = btnDenyApp.dataset.id;
      const app = (APP_STATE.student_applications || []).find(a => a.id === id);
      if (app) {
        app.status = "Denied";
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Application for ${app.name} marked as Denied.`, "success");
      }
      return;
    }

    // 18. Delete Student Application
    const btnDeleteApp = e.target.closest('[data-action="delete-student-app"]');
    if (btnDeleteApp) {
      e.stopPropagation();
      const id = btnDeleteApp.dataset.id;
      if (APP_STATE.student_applications) {
        const idx = APP_STATE.student_applications.findIndex(a => a.id === id);
        if (idx !== -1) {
          const removed = APP_STATE.student_applications.splice(idx, 1)[0];
          saveWorkspaceState();
          renderCurrentView();
          showToast(`Application for ${removed.name} removed.`, "success");
        }
      }
      return;
    }

    // 19. Teacher Application Actions (Approve / Deny / Delete)
    const btnApproveTeach = e.target.closest('[data-action="approve-teacher-app"]');
    if (btnApproveTeach) {
      e.stopPropagation();
      const id = btnApproveTeach.dataset.id;
      const app = (APP_STATE.teacher_applications || []).find(a => a.id === id);
      if (app) {
        app.status = "Approved";
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Teacher application for ${app.name} approved!`, "success");
      }
      return;
    }

    const btnDenyTeach = e.target.closest('[data-action="deny-teacher-app"]');
    if (btnDenyTeach) {
      e.stopPropagation();
      const id = btnDenyTeach.dataset.id;
      const app = (APP_STATE.teacher_applications || []).find(a => a.id === id);
      if (app) {
        app.status = "Denied";
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Teacher application for ${app.name} marked as Denied.`, "success");
      }
      return;
    }

    const btnDeleteTeach = e.target.closest('[data-action="delete-teacher-app"]');
    if (btnDeleteTeach) {
      e.stopPropagation();
      const id = btnDeleteTeach.dataset.id;
      if (APP_STATE.teacher_applications) {
        const idx = APP_STATE.teacher_applications.findIndex(a => a.id === id);
        if (idx !== -1) {
          const removed = APP_STATE.teacher_applications.splice(idx, 1)[0];
          saveWorkspaceState();
          renderCurrentView();
          showToast(`Teacher application for ${removed.name} deleted.`, "success");
        }
      }
      return;
    }

    // 13. Click backdrop to close
    if (e.target.classList.contains('admin-modal-backdrop')) {
      e.target.querySelectorAll('video').forEach(v => v.pause());
      e.target.hidden = true;
    }

    // 20. Customer pagination
    const pageCustomerBtn = e.target.closest('[data-page-customers]');
    if (pageCustomerBtn) {
      PAGINATION.customers.page = parseInt(pageCustomerBtn.dataset.pageCustomers, 10);
      renderCustomers();
      return;
    }

    // 21. Edit Customer
    const btnEditCustomer = e.target.closest('[data-action="edit-customer"]');
    if (btnEditCustomer) {
      e.stopPropagation();
      const custNo = btnEditCustomer.dataset.custno;
      const c = (APP_STATE.customers || []).find(x => x.custNo === custNo);
      if (c) {
        document.getElementById("modalCustomerTitle").textContent = "Edit Customer";
        document.getElementById("editCustomerCustNo").value = custNo;
        document.getElementById("custName").value = c.name || "";
        document.getElementById("custEmail").value = c.email || "";
        document.getElementById("custPhone").value = c.phone || "";
        document.getElementById("custCity").value = c.city || "";
        document.getElementById("custStatus").value = c.status || "Active";
        const delBtn = document.getElementById("btnDeleteCustomerModal");
        if (delBtn) delBtn.style.display = "";
        openModal("modalCustomer");
      }
      return;
    }

    // 22. Delete Customer (table button)
    const btnDeleteCustomer = e.target.closest('[data-action="delete-customer"]');
    if (btnDeleteCustomer) {
      e.stopPropagation();
      const custNo = btnDeleteCustomer.dataset.custno;
      const idx = (APP_STATE.customers || []).findIndex(x => x.custNo === custNo);
      if (idx !== -1) {
        const removed = APP_STATE.customers.splice(idx, 1)[0];
        saveWorkspaceState();
        renderCustomers();
        showToast(`Customer ${removed.name} (${removed.custNo}) deleted.`, "success");
      }
      return;
    }
  });

  // Cross-tab real-time sync for online bookings and applications
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      APP_STATE = loadWorkspaceState();
      renderCurrentView();
    }
  });
  window.addEventListener("splus-data-updated", () => {
    APP_STATE = loadWorkspaceState();
    renderCurrentView();
  });

  // Customer Card Actions in Era
  const btnDeleteInvoiceCard = document.getElementById("btnDeleteInvoice");
  if (btnDeleteInvoiceCard) {
    btnDeleteInvoiceCard.addEventListener("click", () => {
      if (!selectedEraInvoice) return;
      const id = selectedEraInvoice.id;
      const idx = APP_STATE.era_invoices.findIndex(i => i.id === id);
      if (idx !== -1) {
        APP_STATE.era_invoices.splice(idx, 1);
        selectedEraInvoice = APP_STATE.era_invoices[0] || null;
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Invoice ${id} has been deleted.`, "success");
      }
    });
  }

  const btnRecordPaymentCard = document.getElementById("btnRecordPayment");
  if (btnRecordPaymentCard) {
    btnRecordPaymentCard.addEventListener("click", () => {
      if (!selectedEraInvoice) return;
      selectedEraInvoice.status = "Paid";
      selectedEraInvoice.statusClass = "paid";
      selectedEraInvoice.reminders = selectedEraInvoice.reminders || [];
      selectedEraInvoice.reminders.unshift(`Payment of MAD ${selectedEraInvoice.mad} recorded on ${new Date().toLocaleDateString('fr-FR')}`);
      saveWorkspaceState();
      renderCurrentView();
      showToast(`Payment recorded for invoice ${selectedEraInvoice.id}.`, "success");
    });
  }

  const btnSendReminderCard = document.getElementById("btnSendReminder");
  if (btnSendReminderCard) {
    btnSendReminderCard.addEventListener("click", () => {
      if (!selectedEraInvoice) return;
      selectedEraInvoice.reminders = selectedEraInvoice.reminders || [];
      selectedEraInvoice.reminders.unshift(`Reminder sent today to ${selectedEraInvoice.email}`);
      updateEraCustomerCard();
      saveWorkspaceState();
      showToast(`Reminder dispatched to ${selectedEraInvoice.name} (${selectedEraInvoice.email}).`, "success");
    });
  }

  const btnViewArabicInvoiceCard = document.getElementById("btnViewArabicInvoice");
  if (btnViewArabicInvoiceCard) {
    btnViewArabicInvoiceCard.addEventListener("click", () => {
      if (!selectedEraInvoice) return;
      populateArabicInvoiceModal(selectedEraInvoice);
      openModal("modalArabicInvoice");
    });
  }

  // Save Edits from Arabic Invoice back to Era State
  const btnSaveArabicInvoice = document.getElementById("btnSaveArabicInvoice");
  if (btnSaveArabicInvoice) {
    btnSaveArabicInvoice.addEventListener("click", () => {
      if (!selectedEraInvoice) return;
      const newStudent = document.getElementById("invModalStudent")?.textContent.trim();
      const newAmountRaw = document.getElementById("invItemTotal")?.textContent.replace(/[^0-9]/g, '');
      const newDue = document.getElementById("invModalDueDate")?.textContent.trim();

      if (newStudent) selectedEraInvoice.name = newStudent;
      if (newAmountRaw) selectedEraInvoice.mad = Number(newAmountRaw) || selectedEraInvoice.mad;
      if (newDue) selectedEraInvoice.due = newDue;

      saveWorkspaceState();
      renderCurrentView();
      closeModal("modalArabicInvoice");
      showToast(`Changes saved directly to invoice ${selectedEraInvoice.id}!`, "success");
    });
  }

  // Recalculate Arabic Invoice fields live on edit
  const itemQty = document.getElementById("invItemQty");
  const itemRate = document.getElementById("invItemRate");
  const itemTotal = document.getElementById("invItemTotal");
  const amountDue = document.getElementById("invModalAmountDue");
  const summarySubtotal = document.getElementById("invSummarySubtotal");

  function recalcInvoice() {
    if (!itemQty || !itemRate || !itemTotal) return;
    const q = parseFloat(itemQty.textContent.replace(/,/g, ".")) || 0;
    const r = parseFloat(itemRate.textContent.replace(/,/g, ".")) || 0;
    const tot = (q * r).toFixed(2).replace(/\./g, ",");
    itemTotal.textContent = tot;
    if (amountDue) amountDue.textContent = tot;
    if (summarySubtotal) summarySubtotal.textContent = tot;
  }

  if (itemQty) itemQty.addEventListener("input", recalcInvoice);
  if (itemRate) itemRate.addEventListener("input", recalcInvoice);

  // ── CUSTOMER MODULE: Add / Edit / Delete / Search / Pagination ──

  // Search input
  const searchCustomersInput = document.getElementById("searchCustomers");
  if (searchCustomersInput) {
    searchCustomersInput.addEventListener("input", (e) => {
      PAGINATION.customers.search = e.target.value.trim();
      PAGINATION.customers.page = 1;
      renderCustomers();
    });
  }

  // Form submit (Add or Edit)
  const formCustomer = document.getElementById("formCustomer");
  if (formCustomer) {
    formCustomer.addEventListener("submit", (e) => {
      e.preventDefault();
      const editingCustNo = document.getElementById("editCustomerCustNo").value.trim();
      const name  = document.getElementById("custName").value.trim();
      const email = document.getElementById("custEmail").value.trim();
      const phone = document.getElementById("custPhone").value.trim() || "—";
      const city  = document.getElementById("custCity").value.trim() || "—";
      const status = document.getElementById("custStatus").value;

      if (editingCustNo) {
        // Edit existing
        const c = (APP_STATE.customers || []).find(x => x.custNo === editingCustNo);
        if (c) {
          c.name = name; c.email = email; c.phone = phone; c.city = city; c.status = status;
          saveWorkspaceState();
          renderCustomers();
          closeModal("modalCustomer");
          showToast(`Customer ${name} updated successfully.`, "success");
        }
      } else {
        // Add new
        const newNo = `C-${String(Date.now()).slice(-6)}`;
        APP_STATE.customers = APP_STATE.customers || [];
        APP_STATE.customers.unshift({ custNo: newNo, name, email, phone, city, status });
        saveWorkspaceState();
        renderCustomers();
        closeModal("modalCustomer");
        showToast(`Customer ${name} added (${newNo}).`, "success");
      }
    });
  }

  // Delete from modal
  const btnDeleteCustomerModal = document.getElementById("btnDeleteCustomerModal");
  if (btnDeleteCustomerModal) {
    btnDeleteCustomerModal.addEventListener("click", () => {
      const custNo = document.getElementById("editCustomerCustNo").value.trim();
      if (!custNo) return;
      const idx = (APP_STATE.customers || []).findIndex(x => x.custNo === custNo);
      if (idx !== -1) {
        const removed = APP_STATE.customers.splice(idx, 1)[0];
        saveWorkspaceState();
        renderCustomers();
        closeModal("modalCustomer");
        showToast(`Customer ${removed.name} deleted.`, "success");
      }
    });
  }

  // Genius: Sub-tabs, Filters, Course Designer, Templates, Interactive Player & Dispatches
  const lessonSearchEl = document.getElementById("geniusLessonSearch");
  if (lessonSearchEl) {
    lessonSearchEl.addEventListener("input", (e) => {
      geniusSearchQuery = e.target.value.trim();
      renderGenius();
    });
  }

  const courseExTypeEl = document.getElementById("courseAddExType");
  if (courseExTypeEl) {
    courseExTypeEl.addEventListener("change", () => {
      const tipEl = document.getElementById("courseExHelperTip");
      if (tipEl) tipEl.innerHTML = EXERCISE_HELP_TIPS[courseExTypeEl.value] || "";
    });
  }

  const btnFillExExample = document.getElementById("btnFillExExample");
  if (btnFillExExample) {
    btnFillExExample.addEventListener("click", () => {
      const type = document.getElementById("courseAddExType")?.value || "Multiple Choice";
      const ex = EXERCISE_EXAMPLES[type] || EXERCISE_EXAMPLES["Multiple Choice"];
      const p = document.getElementById("courseAddExPrompt");
      const a = document.getElementById("courseAddExAnswer");
      if (p) p.value = ex.prompt;
      if (a) a.value = ex.answer;
    });
  }

  const btnGeniusPlayActive = document.getElementById("btnGeniusPlayActive");
  if (btnGeniusPlayActive) {
    btnGeniusPlayActive.addEventListener("click", () => {
      if (activeGeniusTab === "lessons" && selectedGeniusLesson) {
        launchInteractivePlayer("lesson", selectedGeniusLesson.id, true);
      } else if (selectedGeniusCourse) {
        launchInteractivePlayer("course", selectedGeniusCourse.id, true);
      } else if (selectedGeniusLesson) {
        launchInteractivePlayer("lesson", selectedGeniusLesson.id, true);
      } else {
        showToast("Create a lesson or course first to play.", "error");
      }
    });
  }

  const btnPlaySelectedLesson = document.getElementById("btnPlaySelectedLesson");
  if (btnPlaySelectedLesson) {
    btnPlaySelectedLesson.addEventListener("click", () => {
      if (!selectedGeniusLesson) {
        showToast("Select a lesson first.", "error");
        return;
      }
      launchInteractivePlayer("lesson", selectedGeniusLesson.id, true);
    });
  }

  const btnPlaySelectedCourse = document.getElementById("btnPlaySelectedCourse");
  if (btnPlaySelectedCourse) {
    btnPlaySelectedCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) {
        showToast("Select or create a course first.", "error");
        return;
      }
      selectedGeniusCourse.title = document.getElementById("courseTitleInput")?.value.trim() || selectedGeniusCourse.title;
      selectedGeniusCourse.level = document.getElementById("courseLevelSelect")?.value || selectedGeniusCourse.level;
      selectedGeniusCourse.program = document.getElementById("courseProgramInput")?.value.trim() || selectedGeniusCourse.program;
      selectedGeniusCourse.description = document.getElementById("courseDescInput")?.value.trim() || selectedGeniusCourse.description;
      saveWorkspaceState();
      launchInteractivePlayer("course", selectedGeniusCourse.id, true);
    });
  }

  const playerPicker = document.getElementById("geniusPlayerPicker");
  if (playerPicker) {
    playerPicker.addEventListener("change", (e) => {
      const [kind, id] = String(e.target.value || "").split(":");
      if (kind && id) launchInteractivePlayer(kind, id, false);
    });
  }

  const btnPlayerExit = document.getElementById("btnPlayerExit");
  if (btnPlayerExit) {
    btnPlayerExit.addEventListener("click", () => {
      switchGeniusTab("lessons");
    });
  }

  const btnPlayerRestart = document.getElementById("btnPlayerRestart");
  if (btnPlayerRestart) {
    btnPlayerRestart.addEventListener("click", () => {
      const [kind, id] = String(playerState.sourceKey || "").split(":");
      if (kind && id) launchInteractivePlayer(kind, id, false);
    });
  }

  const btnPlayerSoundToggle = document.getElementById("btnPlayerSoundToggle");
  if (btnPlayerSoundToggle) {
    btnPlayerSoundToggle.addEventListener("click", () => {
      geniusSoundEnabled = !geniusSoundEnabled;
      if (geniusSoundEnabled) playDuoSound("pop");
      renderInteractivePlayer();
    });
  }

  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "geniusWritingInput") {
      const words = e.target.value.trim().split(/\s+/).filter(Boolean).length;
      const wc = document.getElementById("geniusWritingWordCount");
      if (wc) wc.textContent = `${words} word${words === 1 ? "" : "s"}`;
    }
  });

  document.addEventListener("keydown", (e) => {
    const card = e.target && e.target.closest ? e.target.closest("#btnFlipFlashcard") : null;
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      playerState.flashcardFlipped = !playerState.flashcardFlipped;
      card.classList.toggle("is-flipped", playerState.flashcardFlipped);
      return;
    }

    // Duolingo keyboard shortcuts (1-4 to pick MC option, Enter to Check/Continue) when Player is active
    if (activeGeniusTab === "player" && currentView === "genius") {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const step = playerState.steps[playerState.currentIndex];
      if (!step) return;
      if (!playerState.stepCompleted && step.kind === "exercise" && step.ex.type === "Multiple Choice") {
        const num = parseInt(e.key, 10);
        if (num >= 1 && num <= 4) {
          const btns = document.querySelectorAll("[data-mc-letter]");
          if (btns[num - 1]) {
            btns[num - 1].click();
          }
          return;
        }
      }
      if (e.key === "Enter") {
        const checkBtn = document.getElementById("btnDuoCheckStep");
        const nextBtn = document.querySelector('[data-player-nav="next"]');
        const modBtn = document.getElementById("btnCompleteModuleStep");
        if (playerState.stepCompleted && nextBtn) {
          e.preventDefault();
          nextBtn.click();
        } else if (checkBtn && !checkBtn.disabled) {
          e.preventDefault();
          checkBtn.click();
        } else if (modBtn) {
          e.preventDefault();
          modBtn.click();
        }
      }
    }
  });

  const btnRestoreCore = document.getElementById("btnRestoreCoreCurriculum");
  if (btnRestoreCore) {
    btnRestoreCore.addEventListener("click", () => {
      restoreCoreCurriculum();
    });
  }

  document.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-genius-view]");
    if (viewBtn) {
      geniusLessonsViewMode = viewBtn.dataset.geniusView === "grid" ? "grid" : "path";
      renderGenius();
      return;
    }

    const levelChip = e.target.closest("[data-genius-level]");
    if (levelChip) {
      geniusLevelFilter = levelChip.dataset.geniusLevel;
      document.querySelectorAll("[data-genius-level]").forEach(c => c.classList.toggle("active", c === levelChip));
      renderGenius();
      return;
    }

    const trackChip = e.target.closest("[data-genius-track]");
    if (trackChip) {
      geniusTrackFilter = trackChip.dataset.geniusTrack;
      document.querySelectorAll("[data-genius-track]").forEach(c => c.classList.toggle("active", c === trackChip));
      renderGenius();
      return;
    }

    const tabBtn = e.target.closest("[data-genius-tab]");
    if (tabBtn) {
      switchGeniusTab(tabBtn.dataset.geniusTab);
      return;
    }

    const tplBtn = e.target.closest("[data-course-template]");
    if (tplBtn) {
      const key = tplBtn.dataset.courseTemplate;
      const tpl = COURSE_TEMPLATES[key];
      if (tpl) {
        const cloned = JSON.parse(JSON.stringify(tpl));
        cloned.id = `crs-${Date.now()}`;
        cloned.lessons = cloned.lessons.map((l, idx) => ({ ...l, id: `cl-${Date.now()}-${idx}` }));
        cloned.exercises = cloned.exercises.map((x, idx) => ({ ...x, id: `ce-${Date.now()}-${idx}` }));
        APP_STATE.genius_courses = APP_STATE.genius_courses || [];
        APP_STATE.genius_courses.unshift(cloned);
        selectedGeniusCourse = cloned;
        saveWorkspaceState();
        renderGenius();
        showToast(`Template "${cloned.title}" added! Press Play to test it.`, "success");
      }
      return;
    }

    const themeDot = e.target.closest("[data-course-theme]");
    if (themeDot && selectedGeniusCourse) {
      selectedGeniusCourse.theme = themeDot.dataset.courseTheme;
      saveWorkspaceState();
      updateCourseBanner(selectedGeniusCourse);
      return;
    }

    const playCourseBtn = e.target.closest('[data-action="play-course"]');
    if (playCourseBtn) {
      e.stopPropagation();
      const cId = playCourseBtn.dataset.id;
      selectedGeniusCourse = (APP_STATE.genius_courses || []).find(c => c.id === cId) || selectedGeniusCourse;
      launchInteractivePlayer("course", cId, true);
      return;
    }

    const courseItem = e.target.closest("[data-select-course]");
    if (courseItem) {
      const cId = courseItem.dataset.selectCourse;
      selectedGeniusCourse = (APP_STATE.genius_courses || []).find(c => c.id === cId) || null;
      renderGeniusCourses();
      return;
    }

    const moveCourseLesson = e.target.closest("[data-move-course-lesson]");
    if (moveCourseLesson && selectedGeniusCourse) {
      const lId = moveCourseLesson.dataset.moveCourseLesson;
      const dir = parseInt(moveCourseLesson.dataset.dir, 10);
      const list = selectedGeniusCourse.lessons || [];
      const i = list.findIndex(l => l.id === lId);
      const target = i + dir;
      if (i !== -1 && target >= 0 && target < list.length) {
        [list[i], list[target]] = [list[target], list[i]];
        saveWorkspaceState();
        renderGeniusCourses();
      }
      return;
    }

    const moveCourseEx = e.target.closest("[data-move-course-ex]");
    if (moveCourseEx && selectedGeniusCourse) {
      const exId = moveCourseEx.dataset.moveCourseEx;
      const dir = parseInt(moveCourseEx.dataset.dir, 10);
      const list = selectedGeniusCourse.exercises || [];
      const i = list.findIndex(x => x.id === exId);
      const target = i + dir;
      if (i !== -1 && target >= 0 && target < list.length) {
        [list[i], list[target]] = [list[target], list[i]];
        saveWorkspaceState();
        renderGeniusCourses();
      }
      return;
    }

    const rmCourseLesson = e.target.closest("[data-remove-course-lesson]");
    if (rmCourseLesson && selectedGeniusCourse) {
      const lId = rmCourseLesson.dataset.removeCourseLesson;
      selectedGeniusCourse.lessons = (selectedGeniusCourse.lessons || []).filter(l => l.id !== lId);
      saveWorkspaceState();
      renderGenius();
      return;
    }

    const rmCourseEx = e.target.closest("[data-remove-course-ex]");
    if (rmCourseEx && selectedGeniusCourse) {
      const exId = rmCourseEx.dataset.removeCourseEx;
      selectedGeniusCourse.exercises = (selectedGeniusCourse.exercises || []).filter(x => x.id !== exId);
      saveWorkspaceState();
      renderGenius();
      return;
    }

    const rmDraftEx = e.target.closest("[data-remove-draft-ex]");
    if (rmDraftEx) {
      const idx = parseInt(rmDraftEx.dataset.removeDraftEx, 10);
      if (!Number.isNaN(idx)) {
        draftLessonExercises.splice(idx, 1);
        renderNewLessonExercisesDraft();
      }
      return;
    }

    // Duolingo Audio Speak
    const speakBtn = e.target.closest("[data-duo-speak]");
    if (speakBtn) {
      const step = playerState.steps[playerState.currentIndex];
      const text = getStepAudioText(step);
      duoSpeakText(text, speakBtn.dataset.duoSpeak === "slow" ? 0.68 : 1.0);
      return;
    }

    // Refill Hearts
    if (e.target.closest("#btnRefillHearts")) {
      playerState.hearts = playerState.maxHearts;
      playDuoSound("correct");
      renderInteractivePlayer();
      return;
    }

    // Player interactions
    if (e.target.closest("#btnCompleteModuleStep")) {
      if (!playerState.stepCompleted) {
        playerState.stepCompleted = true;
        awardPlayerXp(50, false, true);
        playerState.feedback = { ok: true, message: "Module completed! +50 XP earned." };
        renderInteractivePlayer();
      }
      return;
    }

    // Multiple Choice: stage selection before CHECK
    const mcBtn = e.target.closest("[data-mc-letter]");
    if (mcBtn && !playerState.stepCompleted) {
      playerState.selectedDraft = mcBtn.dataset.mcLetter;
      playDuoSound("pop");
      renderInteractivePlayer();
      return;
    }

    // Fill in the Blank: stage word tile into blank slot before CHECK
    const blankBtn = e.target.closest("[data-blank-word]");
    if (blankBtn && !playerState.stepCompleted) {
      playerState.selectedDraft = blankBtn.dataset.blankWord;
      playDuoSound("pop");
      renderInteractivePlayer();
      return;
    }

    // Word Scramble tiles
    const pickScramble = e.target.closest("[data-scramble-pick]");
    if (pickScramble && !playerState.stepCompleted) {
      const poolIdx = parseInt(pickScramble.dataset.scramblePick, 10);
      if (!playerState.scrambleChosenIndices.includes(poolIdx)) {
        playerState.scrambleChosenIndices.push(poolIdx);
        playDuoSound("pop");
        renderInteractivePlayer();
      }
      return;
    }

    const removeScramble = e.target.closest("[data-scramble-remove]");
    if (removeScramble && !playerState.stepCompleted) {
      const poolIdx = parseInt(removeScramble.dataset.scrambleRemove, 10);
      playerState.scrambleChosenIndices = playerState.scrambleChosenIndices.filter(i => i !== poolIdx);
      playDuoSound("pop");
      renderInteractivePlayer();
      return;
    }

    if (e.target.closest("#btnScrambleClear") && !playerState.stepCompleted) {
      playerState.scrambleChosenIndices = [];
      renderInteractivePlayer();
      return;
    }

    // Match Pairs card taps
    const matchLeftBtn = e.target.closest("[data-match-left]");
    const matchRightBtn = e.target.closest("[data-match-right]");
    if ((matchLeftBtn || matchRightBtn) && !playerState.stepCompleted) {
      playerState.matchErrorIds = null;
      if (matchLeftBtn) {
        playerState.matchPickedLeft = matchLeftBtn.dataset.matchLeft;
        playDuoSound("pop");
      } else if (matchRightBtn) {
        playerState.matchPickedRight = matchRightBtn.dataset.matchRight;
        playDuoSound("pop");
      }

      if (playerState.matchPickedLeft && playerState.matchPickedRight) {
        const leftId = playerState.matchPickedLeft;
        const rightId = playerState.matchPickedRight;
        playerState.matchPickedLeft = null;
        playerState.matchPickedRight = null;
        if (leftId === rightId) {
          if (!playerState.matchSolvedIds.includes(leftId)) {
            playerState.matchSolvedIds.push(leftId);
          }
          if (playerState.matchSolvedIds.length >= playerState.matchLeftPool.length) {
            playerState.stepCompleted = true;
            awardPlayerXp(35, true, true);
            spawnConfetti();
            playerState.feedback = { ok: true, message: "All pairs matched! +35 XP earned." };
          } else {
            playDuoSound("correct");
          }
        } else {
          playerState.matchErrorIds = { left: leftId, right: rightId };
          playerState.hearts = Math.max(0, playerState.hearts - 1);
          playDuoSound("wrong");
        }
      }
      renderInteractivePlayer();
      return;
    }

    // Unified Duolingo CHECK button for Multiple Choice, Fill in the Blank & Word Scramble
    if (e.target.closest("#btnDuoCheckStep") && !playerState.stepCompleted) {
      const step = playerState.steps[playerState.currentIndex];
      const type = step?.ex?.type || "";
      if (type === "Multiple Choice") {
        const chosen = playerState.selectedDraft;
        if (!chosen) return;
        const parsed = parseChoiceString(step.ex.answer || "");
        const ok = !parsed.correctLetter || chosen === parsed.correctLetter;
        playerState.mcChosen = chosen;
        playerState.stepCompleted = true;
        awardPlayerXp(ok ? 35 : 0, true, ok, step);
        if (ok) spawnConfetti();
        playerState.feedback = {
          ok,
          message: ok
            ? "Spot on! +35 XP earned."
            : `Correct answer: ${parsed.correctLetter || "highlighted above"}. Added to review queue!`
        };
        renderInteractivePlayer();
      } else if (type === "Fill in the Blank") {
        const chosen = playerState.selectedDraft;
        if (!chosen) return;
        const parsed = parseChoiceString(step.ex.answer || "");
        const target = (parsed.correctText || "").trim().toLowerCase();
        const ok = !target || chosen.trim().toLowerCase() === target;
        playerState.mcChosen = chosen;
        playerState.stepCompleted = true;
        awardPlayerXp(ok ? 35 : 0, true, ok, step);
        if (ok) spawnConfetti();
        playerState.feedback = {
          ok,
          message: ok
            ? `Nice fit! "${chosen}" completes the sentence. +35 XP`
            : `Correct solution: "${parsed.correctText}". Added to review queue!`
        };
        renderInteractivePlayer();
      } else if (type === "Word Scramble") {
        const target = (step.ex.answer || step.ex.prompt || "").trim();
        const attempt = playerState.scrambleChosenIndices.map(i => playerState.scramblePool[i]?.w || "").join(" ").trim();
        const normalize = s => s.toLowerCase().replace(/[.,!?]+$/g, "").replace(/\s+/g, " ").trim();
        const ok = normalize(attempt) === normalize(target);
        playerState.stepCompleted = true;
        awardPlayerXp(ok ? 35 : 0, true, ok, step);
        if (ok) spawnConfetti();
        playerState.feedback = {
          ok,
          message: ok
            ? "Perfect sentence order! +35 XP earned."
            : `Correct sentence: "${target}". Added to review queue!`
        };
        renderInteractivePlayer();
      }
      return;
    }

    if (e.target.closest("#btnFlipFlashcard") || e.target.closest("#btnFlashcardToggle")) {
      playerState.flashcardFlipped = !playerState.flashcardFlipped;
      playDuoSound("pop");
      const card = document.getElementById("btnFlipFlashcard");
      if (card) card.classList.toggle("is-flipped", playerState.flashcardFlipped);
      return;
    }

    if (e.target.closest("#btnFlashcardMastered") && !playerState.stepCompleted) {
      playerState.stepCompleted = true;
      awardPlayerXp(35, false, true);
      spawnConfetti();
      playerState.feedback = { ok: true, message: "Expression mastered! +35 XP added to your score." };
      renderInteractivePlayer();
      return;
    }

    if (e.target.closest("#btnSpeakingTimerToggle")) {
      if (playerState.timerInterval) {
        clearPlayerTimer();
      } else {
        if (playerState.timerRemaining <= 0) playerState.timerRemaining = 45;
        playerState.timerInterval = setInterval(() => {
          playerState.timerRemaining = Math.max(0, playerState.timerRemaining - 1);
          const readout = document.getElementById("geniusSpeakingTimerReadout");
          if (readout) readout.textContent = `00:${String(playerState.timerRemaining).padStart(2, "0")}`;
          if (playerState.timerRemaining === 0) {
            clearPlayerTimer();
            playDuoSound("correct");
            const btn = document.getElementById("btnSpeakingTimerToggle");
            if (btn) btn.textContent = "▶ Start 45s Timer";
          }
        }, 1000);
      }
      const btn = document.getElementById("btnSpeakingTimerToggle");
      if (btn) btn.textContent = playerState.timerInterval ? "⏸ Pause" : "▶ Start 45s Timer";
      return;
    }

    if (e.target.closest("#btnSpeakingTimerReset")) {
      clearPlayerTimer();
      playerState.timerRemaining = 45;
      const readout = document.getElementById("geniusSpeakingTimerReadout");
      if (readout) readout.textContent = "00:45";
      const btn = document.getElementById("btnSpeakingTimerToggle");
      if (btn) btn.textContent = "▶ Start 45s Timer";
      return;
    }

    if (e.target.closest("#btnGenericClaimXp") && !playerState.stepCompleted) {
      clearPlayerTimer();
      playerState.stepCompleted = true;
      awardPlayerXp(35, false, true);
      spawnConfetti();
      playerState.feedback = { ok: true, message: "Challenge completed! +35 XP earned." };
      renderInteractivePlayer();
      return;
    }

    if (e.target.closest("#btnWritingSubmit") && !playerState.stepCompleted) {
      const txt = document.getElementById("geniusWritingInput")?.value.trim() || "";
      if (txt.length < 10) {
        showToast("Write at least a sentence before submitting.", "error");
        return;
      }
      playerState.stepCompleted = true;
      awardPlayerXp(35, false, true);
      spawnConfetti();
      playerState.feedback = { ok: true, message: "Great writing response! +35 XP earned." };
      renderInteractivePlayer();
      return;
    }

    const navPlayer = e.target.closest("[data-player-nav]");
    if (navPlayer) {
      const dir = navPlayer.dataset.playerNav;
      if (dir === "prev" && playerState.currentIndex > 0) {
        playerState.currentIndex -= 1;
        prepareCurrentStepState();
        renderInteractivePlayer();
      } else if (dir === "next") {
        playerState.currentIndex += 1;
        if (playerState.currentIndex >= playerState.steps.length) {
          clearPlayerTimer();
        } else {
          prepareCurrentStepState();
        }
        renderInteractivePlayer();
      }
      return;
    }

    if (e.target.closest("#btnVictoryReplay")) {
      const [kind, id] = String(playerState.sourceKey || "").split(":");
      if (kind && id) launchInteractivePlayer(kind, id, false);
      return;
    }

    if (e.target.closest("#btnVictoryBackPath")) {
      switchGeniusTab("lessons");
      return;
    }

    const btnPlayDispatch = e.target.closest('[data-action="play-dispatch"]');
    if (btnPlayDispatch) {
      const id = btnPlayDispatch.dataset.id;
      const d = (APP_STATE.learner_dispatches || []).find(x => x.id === id);
      if (d) {
        launchInteractivePlayer(d.kind === "course" ? "course" : "lesson", d.id, true, d);
      }
      return;
    }

    const btnPreviewDispatch = e.target.closest('[data-action="preview-dispatch"]');
    if (btnPreviewDispatch) {
      const id = btnPreviewDispatch.dataset.id;
      const d = (APP_STATE.learner_dispatches || []).find(x => x.id === id);
      if (d) {
        dispatchPreviewState = { dispatchId: id, pageIdx: 0, zoomed: false };
        renderDispatchPreviewModal(d);
        openModal("modalDispatchPreview");
      }
      return;
    }

    const faithfulPageBtn = e.target.closest("[data-faithful-page]");
    if (faithfulPageBtn) {
      const viewer = faithfulPageBtn.dataset.viewer;
      const nextIdx = parseInt(faithfulPageBtn.dataset.faithfulPage, 10);
      if (Number.isNaN(nextIdx) || nextIdx < 0) return;
      if (viewer === "player") {
        playerState.materialPageIdx = nextIdx;
        renderInteractivePlayer();
      } else if (viewer === "draft") {
        draftPreviewState.pageIdx = nextIdx;
        renderDraftImportPreview();
      } else if (viewer === "dispatch") {
        dispatchPreviewState.pageIdx = nextIdx;
        const d = (APP_STATE.learner_dispatches || []).find(x => x.id === dispatchPreviewState.dispatchId);
        if (d) renderDispatchPreviewModal(d);
      }
      return;
    }

    const faithfulZoomBtn = e.target.closest("[data-faithful-zoom]");
    if (faithfulZoomBtn) {
      const viewer = faithfulZoomBtn.dataset.faithfulZoom;
      if (viewer === "player") {
        playerState.materialZoomed = !playerState.materialZoomed;
        renderInteractivePlayer();
      } else if (viewer === "draft") {
        draftPreviewState.zoomed = !draftPreviewState.zoomed;
        renderDraftImportPreview();
      } else if (viewer === "dispatch") {
        dispatchPreviewState.zoomed = !dispatchPreviewState.zoomed;
        const d = (APP_STATE.learner_dispatches || []).find(x => x.id === dispatchPreviewState.dispatchId);
        if (d) renderDispatchPreviewModal(d);
      }
      return;
    }

    const faithfulLightboxBtn = e.target.closest("[data-faithful-lightbox]");
    if (faithfulLightboxBtn) {
      const viewer = faithfulLightboxBtn.dataset.faithfulLightbox;
      const pageIdx = parseInt(faithfulLightboxBtn.dataset.page || "0", 10) || 0;
      let att = null;
      let title = "Lesson Material";
      if (viewer === "player") {
        const step = playerState.steps[playerState.currentIndex];
        att = step?.attachment || null;
        title = step?.title || playerState.title || title;
      } else if (viewer === "draft") {
        att = draftLessonAttachment;
        title = document.getElementById("newLessonTitle")?.value.trim() || att?.name || title;
      } else if (viewer === "dispatch") {
        const d = (APP_STATE.learner_dispatches || []).find(x => x.id === dispatchPreviewState.dispatchId);
        att = d?.attachment || null;
        title = d?.title || title;
      }
      if (att) openMaterialLightbox(att, title, pageIdx);
      return;
    }

    if (e.target.closest("#btnLightboxPrev")) {
      const pages = getAttachmentPages(lightboxState.attachment);
      if (pages.length && lightboxState.pageIdx > 0) {
        lightboxState.pageIdx -= 1;
        renderMaterialLightbox();
      }
      return;
    }

    if (e.target.closest("#btnLightboxNext")) {
      const pages = getAttachmentPages(lightboxState.attachment);
      if (pages.length && lightboxState.pageIdx < pages.length - 1) {
        lightboxState.pageIdx += 1;
        renderMaterialLightbox();
      }
      return;
    }

    const btnDeleteDispatch = e.target.closest('[data-action="delete-dispatch"]');
    if (btnDeleteDispatch) {
      const id = btnDeleteDispatch.dataset.id;
      APP_STATE.learner_dispatches = (APP_STATE.learner_dispatches || []).filter(x => x.id !== id);
      saveWorkspaceState();
      renderGenius();
      showToast("Dispatched item removed.", "success");
      return;
    }
  });

  // Live preview when typing lesson name or due date
  const pushNameInput = document.getElementById("geniusPushLessonName");
  const pushDueInput = document.getElementById("geniusDueDate");
  if (pushNameInput) pushNameInput.addEventListener("input", () => updateGeniusSelection(false));
  if (pushDueInput) pushDueInput.addEventListener("input", () => updateGeniusSelection(false));

  // Lesson actions
  const btnPushLesson = document.getElementById("btnPushLesson");
  if (btnPushLesson) {
    btnPushLesson.addEventListener("click", () => {
      const customName = document.getElementById("geniusPushLessonName")?.value.trim();
      const lessonTitle = customName || (selectedGeniusLesson ? selectedGeniusLesson.title : "");
      if (!lessonTitle) {
        showToast("Please enter or select a lesson name first.", "error");
        return;
      }
      const student = document.getElementById("geniusStudentSelect")?.value || "All Learners";
      const dueDate = document.getElementById("geniusDueDate")?.value.trim() || "Fri 20 Nov";

      APP_STATE.learner_dispatches = APP_STATE.learner_dispatches || [];
      APP_STATE.learner_dispatches.unshift({
        id: `disp-${Date.now()}`,
        kind: "lesson",
        learner: student,
        title: lessonTitle,
        level: selectedGeniusLesson?.level || "B1",
        program: selectedGeniusLesson?.program || "English Course",
        duration: selectedGeniusLesson?.duration || "45 min",
        format: selectedGeniusLesson?.format || "Structured Lesson",
        notes: selectedGeniusLesson?.notes || "",
        attachment: selectedGeniusLesson?.attachment ? JSON.parse(JSON.stringify(selectedGeniusLesson.attachment)) : null,
        video: selectedGeniusLesson?.video ? JSON.parse(JSON.stringify(selectedGeniusLesson.video)) : null,
        exercises: selectedGeniusLesson?.exercises ? JSON.parse(JSON.stringify(selectedGeniusLesson.exercises)) : [],
        dueDate: dueDate,
        sentAt: new Date().toLocaleDateString("fr-FR")
      });

      APP_STATE.notifications = APP_STATE.notifications || [];
      APP_STATE.notifications.unshift({
        target: student,
        channel: "Genius Lesson",
        topic: `Pushed Lesson: ${lessonTitle} (due ${dueDate})`,
        scheduled: "Immediate",
        attempts: 1,
        status: "Delivered"
      });

      saveWorkspaceState();
      renderCurrentView();
      showToast(`Lesson "${lessonTitle}" pushed to ${student}!`, "success");
    });
  }

  // Course Designer handlers
  function createNewCourseDraft() {
    const newCourse = {
      id: `crs-${Date.now()}`,
      title: "New Custom Course",
      level: "B1",
      program: "General English",
      theme: "indigo",
      description: "",
      lessons: [],
      exercises: []
    };
    APP_STATE.genius_courses = APP_STATE.genius_courses || [];
    APP_STATE.genius_courses.unshift(newCourse);
    selectedGeniusCourse = newCourse;
    saveWorkspaceState();
    switchGeniusTab("courses");
    renderGenius();
    document.getElementById("courseTitleInput")?.focus();
  }

  const btnGeniusNewCourse = document.getElementById("btnGeniusNewCourse");
  if (btnGeniusNewCourse) btnGeniusNewCourse.addEventListener("click", createNewCourseDraft);
  const btnCourseCreateQuick = document.getElementById("btnCourseCreateQuick");
  if (btnCourseCreateQuick) btnCourseCreateQuick.addEventListener("click", createNewCourseDraft);

  const btnSaveCourse = document.getElementById("btnSaveCourse");
  if (btnSaveCourse) {
    btnSaveCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) {
        createNewCourseDraft();
      }
      selectedGeniusCourse.title = document.getElementById("courseTitleInput")?.value.trim() || "Untitled Course";
      selectedGeniusCourse.level = document.getElementById("courseLevelSelect")?.value || "B1";
      selectedGeniusCourse.program = document.getElementById("courseProgramInput")?.value.trim() || "English";
      selectedGeniusCourse.description = document.getElementById("courseDescInput")?.value.trim() || "";
      saveWorkspaceState();
      renderGenius();
      showToast(`Course "${selectedGeniusCourse.title}" saved!`, "success");
    });
  }

  const btnDeleteCourse = document.getElementById("btnDeleteCourse");
  if (btnDeleteCourse) {
    btnDeleteCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) return;
      const title = selectedGeniusCourse.title;
      APP_STATE.genius_courses = (APP_STATE.genius_courses || []).filter(c => c.id !== selectedGeniusCourse.id);
      selectedGeniusCourse = APP_STATE.genius_courses[0] || null;
      saveWorkspaceState();
      renderGenius();
      showToast(`Course "${title}" deleted.`, "success");
    });
  }

  const btnAddLessonToCourse = document.getElementById("btnAddLessonToCourse");
  if (btnAddLessonToCourse) {
    btnAddLessonToCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) {
        showToast("Create or select a course first.", "error");
        return;
      }
      const titleInput = document.getElementById("courseAddLessonTitle");
      const durInput = document.getElementById("courseAddLessonDuration");
      const notesInput = document.getElementById("courseAddLessonNotes");
      const title = titleInput?.value.trim();
      if (!title) {
        showToast("Enter a module title to add to this course.", "error");
        return;
      }
      selectedGeniusCourse.lessons = selectedGeniusCourse.lessons || [];
      selectedGeniusCourse.lessons.push({
        id: `cl-${Date.now()}`,
        title,
        duration: durInput?.value.trim() || "45 min",
        notes: notesInput?.value.trim() || ""
      });
      if (titleInput) titleInput.value = "";
      if (notesInput) notesInput.value = "";
      saveWorkspaceState();
      renderGenius();
      showToast(`Module "${title}" added to course.`, "success");
    });
  }

  const btnAddExToCourse = document.getElementById("btnAddExToCourse");
  if (btnAddExToCourse) {
    btnAddExToCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) {
        showToast("Create or select a course first.", "error");
        return;
      }
      const type = document.getElementById("courseAddExType")?.value || "Multiple Choice";
      const promptInput = document.getElementById("courseAddExPrompt");
      const answerInput = document.getElementById("courseAddExAnswer");
      const prompt = promptInput?.value.trim();
      if (!prompt) {
        showToast("Enter an activity question or prompt.", "error");
        return;
      }
      selectedGeniusCourse.exercises = selectedGeniusCourse.exercises || [];
      selectedGeniusCourse.exercises.push({
        id: `ce-${Date.now()}`,
        type,
        prompt,
        answer: answerInput?.value.trim() || ""
      });
      if (promptInput) promptInput.value = "";
      if (answerInput) answerInput.value = "";
      saveWorkspaceState();
      renderGenius();
      showToast("Interactive activity added to course!", "success");
    });
  }

  const btnSendWholeCourse = document.getElementById("btnSendWholeCourse");
  if (btnSendWholeCourse) {
    btnSendWholeCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) {
        showToast("Select or create a course first.", "error");
        return;
      }
      selectedGeniusCourse.title = document.getElementById("courseTitleInput")?.value.trim() || selectedGeniusCourse.title;
      selectedGeniusCourse.level = document.getElementById("courseLevelSelect")?.value || selectedGeniusCourse.level;
      selectedGeniusCourse.program = document.getElementById("courseProgramInput")?.value.trim() || selectedGeniusCourse.program;
      selectedGeniusCourse.description = document.getElementById("courseDescInput")?.value.trim() || selectedGeniusCourse.description;

      const learner = document.getElementById("courseSendStudentSelect")?.value || "All Learners";
      const dueDate = document.getElementById("courseSendDueDate")?.value.trim() || "Fri 20 Nov";

      APP_STATE.learner_dispatches = APP_STATE.learner_dispatches || [];
      APP_STATE.learner_dispatches.unshift({
        id: `disp-${Date.now()}`,
        kind: "course",
        learner,
        title: selectedGeniusCourse.title,
        level: selectedGeniusCourse.level,
        program: selectedGeniusCourse.program,
        description: selectedGeniusCourse.description,
        lessons: JSON.parse(JSON.stringify(selectedGeniusCourse.lessons || [])),
        exercises: JSON.parse(JSON.stringify(selectedGeniusCourse.exercises || [])),
        dueDate,
        sentAt: new Date().toLocaleDateString("fr-FR")
      });

      APP_STATE.notifications = APP_STATE.notifications || [];
      APP_STATE.notifications.unshift({
        target: learner,
        channel: "Genius Course",
        topic: `Sent Full Course: ${selectedGeniusCourse.title} (${(selectedGeniusCourse.lessons || []).length} modules, ${(selectedGeniusCourse.exercises || []).length} activities)`,
        scheduled: "Immediate",
        attempts: 1,
        status: "Delivered"
      });

      saveWorkspaceState();
      renderCurrentView();
      showToast(`Full course "${selectedGeniusCourse.title}" sent to ${learner}!`, "success");
    });
  }

  // Render Helpers for Dispatch Preview, Draft Import Preview & Lightbox
  function renderDispatchPreviewModal(d) {
    const titleEl = document.getElementById("dispatchPreviewTitle");
    const bodyEl = document.getElementById("dispatchPreviewBody");
    if (titleEl) titleEl.textContent = `${d.kind === "course" ? "Course" : "Lesson"}: ${d.title} (${d.learner})`;
    if (!bodyEl) return;
    const lessonsHtml = (d.lessons || []).length
      ? `<h4 style="margin:12px 0 6px;">Modules</h4><ul style="padding-left:18px;margin:0;">${d.lessons.map(l => `<li><strong>${escapeHtml(l.title)}</strong> (${escapeHtml(l.duration || "45 min")})${l.notes ? ` — ${escapeHtml(l.notes)}` : ""}</li>`).join("")}</ul>`
      : "";
    const exHtml = (d.exercises || []).length
      ? `<h4 style="margin:14px 0 6px;">Interactive Activities</h4><ol style="padding-left:18px;margin:0;">${d.exercises.map(ex => `<li><span class="badge-pill sent">${escapeHtml(ex.type)}</span> <strong>${escapeHtml(ex.prompt)}</strong>${ex.answer ? `<div style="color:var(--admin-muted);font-size:12.5px;">Answer/Options: ${escapeHtml(ex.answer)}</div>` : ""}</li>`).join("")}</ol>`
      : "";
    const videoHtml = d.video ? renderLessonVideoHtml(d.video) : "";
    const attHtml = d.attachment
      ? renderFaithfulMaterialHtml(d.attachment, {
          viewerKey: "dispatch",
          pageIdx: dispatchPreviewState.pageIdx,
          zoomed: dispatchPreviewState.zoomed
        })
      : "";
    bodyEl.innerHTML = `
      <div><strong>Learner:</strong> ${escapeHtml(d.learner)} · <strong>Level:</strong> ${escapeHtml(d.level || "B1")} · <strong>Due:</strong> ${escapeHtml(d.dueDate || "—")}</div>
      ${d.format ? `<div style="color:var(--admin-muted);margin-top:4px;">Format: ${escapeHtml(d.format)}</div>` : ""}
      ${d.description ? `<p style="margin-top:8px;">${escapeHtml(d.description)}</p>` : ""}
      ${d.notes ? `<p style="margin-top:8px;white-space:pre-line;">${escapeHtml(d.notes)}</p>` : ""}
      ${videoHtml}
      ${attHtml}
      ${lessonsHtml}
      ${exHtml}
    `;
  }

  function openMaterialLightbox(attachment, title, pageIdx = 0) {
    lightboxState = { attachment, title: title || "Lesson Material", pageIdx };
    renderMaterialLightbox();
    openModal("modalMaterialLightbox");
  }

  function renderMaterialLightbox() {
    const titleEl = document.getElementById("lightboxTitle");
    const indEl = document.getElementById("lightboxPageIndicator");
    const prevBtn = document.getElementById("btnLightboxPrev");
    const nextBtn = document.getElementById("btnLightboxNext");
    const bodyEl = document.getElementById("lightboxBody");
    if (!bodyEl || !lightboxState.attachment) return;

    if (titleEl) titleEl.textContent = lightboxState.title;
    const pages = getAttachmentPages(lightboxState.attachment);
    if (pages.length > 0) {
      const idx = Math.max(0, Math.min(lightboxState.pageIdx, pages.length - 1));
      lightboxState.pageIdx = idx;
      if (indEl) indEl.textContent = `Page ${idx + 1} / ${pages.length}`;
      if (prevBtn) { prevBtn.hidden = pages.length <= 1; prevBtn.disabled = idx === 0; }
      if (nextBtn) { nextBtn.hidden = pages.length <= 1; nextBtn.disabled = idx === pages.length - 1; }
      const src = resolveMediaValue(pages[idx]);
      bodyEl.innerHTML = src
        ? `<img src="${src}" alt="${escapeHtml(pages[idx].label || `Page ${idx + 1}`)}">`
        : `<div style="color:#cbd5e1;padding:40px;">Unable to load page preview.</div>`;
    } else if (lightboxState.attachment.type === "html") {
      if (indEl) indEl.textContent = "Original HTML";
      if (prevBtn) prevBtn.hidden = true;
      if (nextBtn) nextBtn.hidden = true;
      const htmlContent = resolveMediaValue(lightboxState.attachment);
      bodyEl.innerHTML = `<iframe class="genius-faithful-html-frame" style="height:78vh;border-radius:8px;" sandbox="allow-same-origin" title="${escapeHtml(lightboxState.title)}" srcdoc="${escapeHtml(htmlContent)}"></iframe>`;
    }
  }

  function renderDraftImportPreview() {
    const previewEl = document.getElementById("newLessonFilePreview");
    const clearBtn = document.getElementById("btnClearLessonImport");
    if (!previewEl) return;
    if (!draftLessonAttachment) {
      previewEl.innerHTML = "";
      previewEl.style.display = "none";
      if (clearBtn) clearBtn.hidden = true;
      return;
    }
    if (clearBtn) clearBtn.hidden = false;
    previewEl.style.display = "block";
    previewEl.innerHTML = renderFaithfulMaterialHtml(draftLessonAttachment, {
      viewerKey: "draft",
      pageIdx: draftPreviewState.pageIdx,
      zoomed: draftPreviewState.zoomed
    });
  }

  function renderDraftVideoPreview() {
    const previewEl = document.getElementById("newLessonVideoPreview");
    const clearBtn = document.getElementById("btnClearLessonVideo");
    if (!previewEl) return;
    if (!draftLessonVideo) {
      previewEl.innerHTML = "";
      previewEl.style.display = "none";
      if (clearBtn) clearBtn.hidden = true;
      return;
    }
    if (clearBtn) clearBtn.hidden = false;
    previewEl.style.display = "block";
    previewEl.innerHTML = renderLessonVideoHtml(draftLessonVideo);
  }

  function probeVideoDuration(blobUrl) {
    return new Promise((resolve) => {
      const v = document.createElement("video");
      v.preload = "metadata";
      v.onloadedmetadata = () => resolve(formatVideoDuration(v.duration));
      v.onerror = () => resolve("");
      v.src = blobUrl;
    });
  }

  async function handleLessonVideoFile(file) {
    if (!file || !file.type.startsWith("video/")) {
      showToast("Please select a valid video file (MP4, WebM, MOV).", "error");
      return;
    }
    const statusEl = document.getElementById("newLessonVideoStatus");
    const titleEl = document.getElementById("newLessonTitle");
    const urlInput = document.getElementById("newLessonVideoUrl");
    if (urlInput) urlInput.value = "";
    if (titleEl && !titleEl.value.trim()) {
      titleEl.value = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    }
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.textContent = `Uploading "${file.name}" (${formatFileSizeMb(file.size)}) into lesson...`;
    }

    const mediaId = `vid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    await saveMediaAsset(mediaId, file);
    const blobUrl = resolveMediaValue({ mediaId });
    const durationStr = await probeVideoDuration(blobUrl);

    draftLessonVideo = {
      kind: "file",
      mediaId,
      name: file.name,
      mime: file.type,
      sizeStr: formatFileSizeMb(file.size),
      durationStr
    };

    renderDraftVideoPreview();
    if (statusEl) {
      statusEl.textContent = `Ready! Video "${file.name}"${durationStr ? ` (${durationStr})` : ""} attached to this lesson.`;
    }
  }

  function handleLessonVideoUrl(rawUrl) {
    const trimmed = String(rawUrl || "").trim();
    const statusEl = document.getElementById("newLessonVideoStatus");
    const fileInput = document.getElementById("newLessonVideoInput");
    if (!trimmed) {
      if (draftLessonVideo && draftLessonVideo.kind === "url") {
        draftLessonVideo = null;
        if (statusEl) { statusEl.textContent = ""; statusEl.style.display = "none"; }
        renderDraftVideoPreview();
      }
      return;
    }
    const parsed = parseExternalVideoUrl(trimmed);
    if (!parsed) {
      if (statusEl) {
        statusEl.style.display = "block";
        statusEl.textContent = "Enter a valid http(s) YouTube, Vimeo, or MP4 video URL.";
      }
      return;
    }
    if (fileInput) fileInput.value = "";
    draftLessonVideo = {
      kind: "url",
      url: trimmed,
      label: parsed.label,
      name: parsed.label
    };
    renderDraftVideoPreview();
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.textContent = `${parsed.label} linked to this lesson.`;
    }
  }

  // Insert an existing / imported Library Lesson into the selected Course (preserving faithful material, video & exercises)
  const btnLinkLessonToCourse = document.getElementById("btnLinkLessonToCourse");
  if (btnLinkLessonToCourse) {
    btnLinkLessonToCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) {
        showToast("Create or select a course first.", "error");
        return;
      }
      const lessonId = document.getElementById("courseLinkLessonSelect")?.value;
      const libLesson = (APP_STATE.genius_lessons || []).find(l => l.id === lessonId);
      if (!libLesson) {
        showToast("Select a lesson from the Library first.", "error");
        return;
      }
      selectedGeniusCourse.lessons = selectedGeniusCourse.lessons || [];
      selectedGeniusCourse.lessons.push({
        id: `cl-${Date.now()}`,
        linkedLessonId: libLesson.id,
        title: libLesson.title,
        duration: libLesson.duration || "45 min",
        notes: libLesson.notes || "",
        attachment: libLesson.attachment ? JSON.parse(JSON.stringify(libLesson.attachment)) : null,
        video: libLesson.video ? JSON.parse(JSON.stringify(libLesson.video)) : null
      });
      if (Array.isArray(libLesson.exercises) && libLesson.exercises.length) {
        selectedGeniusCourse.exercises = selectedGeniusCourse.exercises || [];
        libLesson.exercises.forEach((ex, i) => {
          selectedGeniusCourse.exercises.push({
            id: `ce-${Date.now()}-${i}`,
            type: ex.type,
            prompt: ex.prompt,
            answer: ex.answer || ""
          });
        });
      }
      saveWorkspaceState();
      renderGenius();
      showToast(`Inserted "${libLesson.title}" (with original material) into course!`, "success");
    });
  }

  // Faithful Lesson Importer (PDF -> high-res page frames, Images -> lossless/crisp pages, HTML -> sandboxed layout, Markdown -> rich blocks, JSON -> native lesson)
  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  function optimizePageImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 1600;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // Keep sharp PNG for small screenshots/diagrams, high-quality WebP/JPEG for large photos
          if (file.type === "image/png" && file.size <= 700000 && scale === 1) {
            resolve(reader.result);
          } else {
            resolve(canvas.toDataURL("image/jpeg", 0.88));
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function renderPdfToFaithfulPages(file, statusEl) {
    const arrayBuffer = await file.arrayBuffer();
    if (!window.pdfjsLib) {
      if (statusEl) {
        statusEl.style.display = "block";
        statusEl.textContent = "Loading faithful PDF page renderer...";
      }
      const pdfjsMod = await import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.min.mjs");
      try {
        const wRes = await fetch("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.worker.min.mjs");
        if (wRes.ok) {
          const wBlobUrl = URL.createObjectURL(new Blob([await wRes.text()], { type: "application/javascript" }));
          pdfjsMod.GlobalWorkerOptions.workerSrc = wBlobUrl;
        }
      } catch {
        // Fallback below if worker blob fetch fails
      }
      window.pdfjsLib = pdfjsMod;
    }

    let pdf;
    try {
      pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    } catch {
      pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer, disableWorker: true }).promise;
    }
    const totalPages = pdf.numPages;
    const maxPages = Math.min(totalPages, 20);
    const pages = [];

    for (let p = 1; p <= maxPages; p++) {
      if (statusEl) {
        statusEl.textContent = `Rendering original PDF layout faithfully (Page ${p} of ${maxPages})...`;
      }
      const page = await pdf.getPage(p);
      const baseViewport = page.getViewport({ scale: 1 });
      const targetScale = Math.min(2.0, Math.max(1.35, 1300 / baseViewport.width));
      const viewport = page.getViewport({ scale: targetScale });
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
      const pageDataUrl = canvas.toDataURL("image/jpeg", 0.88);
      const mediaId = `media-${Date.now()}-p${p}-${Math.random().toString(36).slice(2, 6)}`;
      await saveMediaAsset(mediaId, pageDataUrl);
      pages.push({ mediaId, label: `Page ${p}` });
    }
    return { pages, totalPages };
  }

  async function handleImportedLessonFiles(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const statusEl = document.getElementById("newLessonOcrStatus");
    const titleEl = document.getElementById("newLessonTitle");
    const formatEl = document.getElementById("newLessonFormat");
    const levelEl = document.getElementById("newLessonLevel");
    const progEl = document.getElementById("newLessonProgram");
    const durEl = document.getElementById("newLessonDuration");
    const notesEl = document.getElementById("newLessonNotes");

    const first = files[0];
    if (titleEl && !titleEl.value.trim()) {
      titleEl.value = first.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    }
    if (formatEl) formatEl.value = "Imported Book Page / File";
    draftPreviewState = { pageIdx: 0, zoomed: false };

    try {
      // Case 0: Video file selected/dropped in main import zone
      if (first.type.startsWith("video/")) {
        await handleLessonVideoFile(first);
        return;
      }

      // Case 1: Image(s) — Book pages / worksheets (1 or multiple)
      if (files.every(f => f.type.startsWith("image/"))) {
        if (statusEl) {
          statusEl.style.display = "block";
          statusEl.textContent = `Preserving ${files.length} original page image(s)...`;
        }
        const pages = [];
        for (let i = 0; i < files.length; i++) {
          const dataUrl = await optimizePageImage(files[i]);
          const mediaId = `media-${Date.now()}-img${i}-${Math.random().toString(36).slice(2, 6)}`;
          await saveMediaAsset(mediaId, dataUrl);
          pages.push({ mediaId, label: files.length > 1 ? `Page ${i + 1} (${files[i].name})` : files[i].name });
        }
        draftLessonAttachment = {
          type: "pages",
          sourceKind: "image",
          name: files.length === 1 ? first.name : `${files.length} Book Pages`,
          pages
        };
        renderDraftImportPreview();
        if (statusEl) {
          statusEl.textContent = `Ready! ${pages.length} original page${pages.length === 1 ? "" : "s"} preserved faithfully in website-compatible viewer.`;
        }
        return;
      }

      // Case 2: PDF Document — Render faithful high-res pages + keep original PDF
      if (first.type === "application/pdf" || first.name.toLowerCase().endsWith(".pdf")) {
        const origDataUrl = await fileToDataUrl(first);
        const origMediaId = `media-${Date.now()}-pdf-${Math.random().toString(36).slice(2, 6)}`;
        await saveMediaAsset(origMediaId, origDataUrl);

        try {
          const { pages, totalPages } = await renderPdfToFaithfulPages(first, statusEl);
          draftLessonAttachment = {
            type: "pages",
            sourceKind: "pdf",
            name: first.name,
            originalMediaId: origMediaId,
            pages
          };
          renderDraftImportPreview();
          if (statusEl) {
            statusEl.textContent = `Ready! Imported ${pages.length}${totalPages > pages.length ? ` of ${totalPages}` : ""} PDF page(s) faithfully without converting to text.`;
          }
        } catch (pdfErr) {
          console.warn("PDF page canvas fallback:", pdfErr);
          draftLessonAttachment = {
            type: "pdf",
            sourceKind: "pdf",
            name: first.name,
            mediaId: origMediaId
          };
          renderDraftImportPreview();
          if (statusEl) {
            statusEl.textContent = `PDF "${first.name}" attached in native faithful viewer.`;
          }
        }
        return;
      }

      // Case 3: HTML / Web Lesson Worksheet
      if (first.type === "text/html" || /\.(html?|xhtml)$/i.test(first.name)) {
        const rawHtml = await first.text();
        const safeHtml = sanitizeImportedHtml(rawHtml);
        const mediaId = `media-${Date.now()}-html-${Math.random().toString(36).slice(2, 6)}`;
        await saveMediaAsset(mediaId, safeHtml);
        draftLessonAttachment = {
          type: "html",
          sourceKind: "html",
          name: first.name,
          mediaId
        };
        renderDraftImportPreview();
        if (statusEl) {
          statusEl.style.display = "block";
          statusEl.textContent = `HTML lesson "${first.name}" imported with original layout & formatting preserved!`;
        }
        return;
      }

      // Case 4: JSON Genius Lesson Export
      if (first.type === "application/json" || first.name.toLowerCase().endsWith(".json")) {
        const rawJson = await first.text();
        const parsed = JSON.parse(rawJson);
        if (titleEl && parsed.title) titleEl.value = parsed.title;
        if (levelEl && parsed.level) levelEl.value = parsed.level;
        if (progEl && parsed.program) progEl.value = parsed.program;
        if (durEl && parsed.duration) durEl.value = parsed.duration;
        if (formatEl && parsed.format) formatEl.value = parsed.format;
        if (notesEl && parsed.notes) notesEl.value = parsed.notes;
        if (Array.isArray(parsed.exercises)) {
          draftLessonExercises = parsed.exercises.map((ex, i) => ({
            id: ex.id || `lex-${Date.now()}-${i}`,
            type: ex.type || "Multiple Choice",
            prompt: ex.prompt || "",
            answer: ex.answer || ""
          }));
          renderNewLessonExercisesDraft();
        }
        draftLessonAttachment = parsed.attachment || null;
        draftLessonVideo = parsed.video || null;
        renderDraftImportPreview();
        renderDraftVideoPreview();
        if (statusEl) {
          statusEl.style.display = "block";
          statusEl.textContent = `Structured lesson "${parsed.title || first.name}" imported faithfully!`;
        }
        return;
      }

      // Case 5: Markdown / Structured Document (rendered as formatted rich sheet, NOT plain textarea dump)
      const rawText = await first.text();
      const mediaId = `media-${Date.now()}-doc-${Math.random().toString(36).slice(2, 6)}`;
      await saveMediaAsset(mediaId, rawText);
      draftLessonAttachment = {
        type: "rich-doc",
        sourceKind: "doc",
        name: first.name,
        mediaId
      };
      renderDraftImportPreview();
      if (statusEl) {
        statusEl.style.display = "block";
        statusEl.textContent = `Document "${first.name}" preserved as a formatted S+ lesson sheet.`;
      }
    } catch (err) {
      console.error("Import lesson error:", err);
      if (statusEl) {
        statusEl.style.display = "block";
        statusEl.textContent = "Could not import this file. Try a PDF, image(s), video, HTML, Markdown, or JSON file.";
      }
      showToast("Failed to import lesson file.", "error");
    }
  }

  const newLessonFileInput = document.getElementById("newLessonFileInput");
  if (newLessonFileInput) {
    newLessonFileInput.addEventListener("change", (e) => {
      handleImportedLessonFiles(e.target.files);
    });
  }

  const newLessonDropzone = document.getElementById("newLessonDropzone");
  if (newLessonDropzone) {
    ["dragenter", "dragover"].forEach(evt => {
      newLessonDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        newLessonDropzone.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach(evt => {
      newLessonDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        newLessonDropzone.classList.remove("is-dragover");
      });
    });
    newLessonDropzone.addEventListener("drop", (e) => {
      const files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length) handleImportedLessonFiles(files);
    });
  }

  const btnClearLessonImport = document.getElementById("btnClearLessonImport");
  if (btnClearLessonImport) {
    btnClearLessonImport.addEventListener("click", () => {
      draftLessonAttachment = null;
      draftPreviewState = { pageIdx: 0, zoomed: false };
      const fileEl = document.getElementById("newLessonFileInput");
      const statusEl = document.getElementById("newLessonOcrStatus");
      if (fileEl) fileEl.value = "";
      if (statusEl) { statusEl.textContent = ""; statusEl.style.display = "none"; }
      renderDraftImportPreview();
    });
  }

  // Dedicated Video Upload & URL Link handlers inside Create Lesson Modal
  const newLessonVideoInput = document.getElementById("newLessonVideoInput");
  if (newLessonVideoInput) {
    newLessonVideoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleLessonVideoFile(file);
    });
  }

  const newLessonVideoUrl = document.getElementById("newLessonVideoUrl");
  if (newLessonVideoUrl) {
    newLessonVideoUrl.addEventListener("input", (e) => {
      handleLessonVideoUrl(e.target.value);
    });
  }

  const newLessonVideoDropzone = document.getElementById("newLessonVideoDropzone");
  if (newLessonVideoDropzone) {
    ["dragenter", "dragover"].forEach(evt => {
      newLessonVideoDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        newLessonVideoDropzone.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach(evt => {
      newLessonVideoDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        newLessonVideoDropzone.classList.remove("is-dragover");
      });
    });
    newLessonVideoDropzone.addEventListener("drop", (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleLessonVideoFile(file);
    });
  }

  const btnClearLessonVideo = document.getElementById("btnClearLessonVideo");
  if (btnClearLessonVideo) {
    btnClearLessonVideo.addEventListener("click", () => {
      draftLessonVideo = null;
      const vidInput = document.getElementById("newLessonVideoInput");
      const vidUrl = document.getElementById("newLessonVideoUrl");
      const vidStatus = document.getElementById("newLessonVideoStatus");
      if (vidInput) vidInput.value = "";
      if (vidUrl) vidUrl.value = "";
      if (vidStatus) { vidStatus.textContent = ""; vidStatus.style.display = "none"; }
      renderDraftVideoPreview();
    });
  }

  // Create Lesson modal: add exercise to draft
  const btnAddLessonEx = document.getElementById("btnAddLessonEx");
  if (btnAddLessonEx) {
    btnAddLessonEx.addEventListener("click", () => {
      const type = document.getElementById("lessonExType")?.value || "Multiple Choice";
      const promptEl = document.getElementById("lessonExPrompt");
      const answerEl = document.getElementById("lessonExAnswer");
      const prompt = promptEl?.value.trim();
      if (!prompt) {
        showToast("Enter an exercise question/prompt first.", "error");
        return;
      }
      draftLessonExercises.push({
        id: `lex-${Date.now()}`,
        type,
        prompt,
        answer: answerEl?.value.trim() || ""
      });
      if (promptEl) promptEl.value = "";
      if (answerEl) answerEl.value = "";
      renderNewLessonExercisesDraft();
    });
  }

  const btnDeleteLessonCard = document.getElementById("btnDeleteLesson");
  if (btnDeleteLessonCard) {
    btnDeleteLessonCard.addEventListener("click", () => {
      if (!selectedGeniusLesson) return;
      const id = selectedGeniusLesson.id;
      const idx = APP_STATE.genius_lessons.findIndex(l => l.id === id);
      if (idx !== -1) {
        const removed = APP_STATE.genius_lessons.splice(idx, 1)[0];
        selectedGeniusLesson = APP_STATE.genius_lessons[0] || null;
        saveWorkspaceState();
        renderCurrentView();
        showToast(`Lesson "${removed.title}" deleted.`, "success");
      }
    });
  }

  // Approve All Timesheets
  const btnApproveTimesheet = document.getElementById("btnApproveTimesheet");
  if (btnApproveTimesheet) {
    btnApproveTimesheet.addEventListener("click", () => {
      let approvedCount = 0;
      Object.keys(APP_STATE.kronos_week).forEach(day => {
        APP_STATE.kronos_week[day].forEach(s => {
          if (s.status === "Pending") {
            s.status = "Confirmed";
            approvedCount++;
          }
        });
      });
      saveWorkspaceState();
      renderCurrentView();
      showToast(`Approved ${approvedCount} pending session(s). Timesheet is fully confirmed!`, "success");
    });
  }

  // Kronos Scroll & Date Navigation Buttons
  const btnScrollLeft = document.getElementById("kronosScrollLeft");
  if (btnScrollLeft) {
    btnScrollLeft.addEventListener("click", () => {
      const container = document.getElementById("kronosScrollContainer");
      if (container) container.scrollBy({ left: -420, behavior: "smooth" });
    });
  }

  const btnScrollRight = document.getElementById("kronosScrollRight");
  if (btnScrollRight) {
    btnScrollRight.addEventListener("click", () => {
      const container = document.getElementById("kronosScrollContainer");
      if (container) container.scrollBy({ left: 420, behavior: "smooth" });
    });
  }

  const btnToday = document.getElementById("kronosTodayBtn");
  if (btnToday) {
    btnToday.addEventListener("click", () => {
      kronosAnchorDate = new Date();
      renderKronos();
      setTimeout(scrollKronosToToday, 60);
    });
  }

  const jumpInput = document.getElementById("kronosJumpDate");
  if (jumpInput) {
    jumpInput.addEventListener("change", (e) => {
      const targetDate = e.target.value;
      if (!targetDate) return;
      kronosAnchorDate = new Date(targetDate + "T12:00:00");
      renderKronos();
      setTimeout(() => {
        const col = document.querySelector(`[data-kronos-col="${targetDate}"]`);
        const container = document.getElementById("kronosScrollContainer");
        if (col && container) {
          container.scrollTo({
            left: col.offsetLeft - (container.clientWidth / 2) + (col.offsetWidth / 2),
            behavior: "smooth"
          });
          col.style.boxShadow = "0 0 0 3px var(--admin-primary)";
          setTimeout(() => { col.style.boxShadow = ""; }, 1500);
        }
      }, 80);
    });
  }

  // Submit Book Session
  const formBookSession = document.getElementById("formBookSession");
  if (formBookSession) {
    formBookSession.addEventListener("submit", (e) => {
      e.preventDefault();
      const student = document.getElementById("sessionStudentName").value.trim();
      const prog = document.getElementById("sessionProgram").value.trim();
      const dateVal = document.getElementById("sessionDate").value;
      const time = document.getElementById("sessionTime").value.trim();
      const teacher = document.getElementById("sessionTeacher").value.trim() || "Chihab";

      if (dateVal < TODAY_ISO) {
        showToast("Cannot book sessions on past dates. Booking is disabled for past dates.", "error");
        return;
      }

      const newSession = {
        id: `sess-${Date.now()}`,
        time: time,
        student: student,
        program: prog,
        teacher: teacher,
        status: "Confirmed",
        date: dateVal
      };

      APP_STATE.kronos_week[dateVal] = APP_STATE.kronos_week[dateVal] || [];
      APP_STATE.kronos_week[dateVal].push(newSession);
      saveWorkspaceState();
      renderCurrentView();
      closeModal("modalBookSession");
      formBookSession.reset();
      showToast(`Session booked for ${student} on ${dateVal} at ${time}.`, "success");
    });
  }

  // Submit Edit Session
  const formEditSession = document.getElementById("formEditSession");
  if (formEditSession) {
    formEditSession.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!editingSessionContext) return;
      const { id } = editingSessionContext;
      const newDate = document.getElementById("editSessionDate").value;
      const newStudent = document.getElementById("editSessionStudent").value.trim();
      const newProg = document.getElementById("editSessionProgram").value.trim();
      const newTime = document.getElementById("editSessionTime").value.trim();
      const newStatus = document.getElementById("editSessionStatus").value;

      const found = findSessionAndBucket(id);
      if (found) {
        APP_STATE.kronos_week[found.bucket].splice(found.index, 1);
        const session = found.session;
        session.student = newStudent;
        session.program = newProg;
        session.time = newTime;
        session.status = newStatus;
        session.date = newDate;

        APP_STATE.kronos_week[newDate] = APP_STATE.kronos_week[newDate] || [];
        APP_STATE.kronos_week[newDate].push(session);

        saveWorkspaceState();
        renderCurrentView();
        closeModal("modalEditSession");
        showToast("Session updated successfully!", "success");
      }
    });
  }

  // Modal Delete Session from Edit Dialog
  const btnModalDeleteSession = document.getElementById("btnModalDeleteSession");
  if (btnModalDeleteSession) {
    btnModalDeleteSession.addEventListener("click", () => {
      if (!editingSessionContext) return;
      const { id } = editingSessionContext;
      const found = findSessionAndBucket(id);
      if (found) {
        APP_STATE.kronos_week[found.bucket].splice(found.index, 1);
        saveWorkspaceState();
        renderCurrentView();
        closeModal("modalEditSession");
        showToast("Session deleted from schedule.", "success");
      }
    });
  }

  // Submit New Lesson (with Format, Notes & Exercises)
  const formNewLesson = document.getElementById("formNewLesson");
  if (formNewLesson) {
    formNewLesson.addEventListener("submit", (e) => {
      e.preventDefault();
      const format = document.getElementById("newLessonFormat")?.value || "Structured Lesson + Exercises";
      const title = document.getElementById("newLessonTitle").value.trim();
      const level = document.getElementById("newLessonLevel").value;
      const prog = document.getElementById("newLessonProgram").value.trim();
      const duration = document.getElementById("newLessonDuration").value.trim();
      const notes = document.getElementById("newLessonNotes")?.value.trim() || "";

      const newLesson = {
        id: `les-${Date.now()}`,
        format,
        title,
        level,
        program: prog,
        duration,
        notes,
        attachment: draftLessonAttachment ? JSON.parse(JSON.stringify(draftLessonAttachment)) : null,
        video: draftLessonVideo ? JSON.parse(JSON.stringify(draftLessonVideo)) : null,
        exercises: JSON.parse(JSON.stringify(draftLessonExercises))
      };

      APP_STATE.genius_lessons.unshift(newLesson);
      selectedGeniusLesson = newLesson;
      draftLessonExercises = [];
      draftLessonAttachment = null;
      draftLessonVideo = null;
      draftPreviewState = { pageIdx: 0, zoomed: false };
      saveWorkspaceState();
      renderCurrentView();
      closeModal("modalNewLesson");
      formNewLesson.reset();
      const statusEl = document.getElementById("newLessonOcrStatus");
      const vidStatus = document.getElementById("newLessonVideoStatus");
      if (statusEl) { statusEl.textContent = ""; statusEl.style.display = "none"; }
      if (vidStatus) { vidStatus.textContent = ""; vidStatus.style.display = "none"; }
      renderDraftImportPreview();
      renderDraftVideoPreview();
      renderNewLessonExercisesDraft();
      showToast(
        newLesson.attachment || newLesson.video
          ? `Lesson "${title}" saved with multimedia content!`
          : `Lesson "${title}" (${newLesson.exercises.length} exercise(s)) added to library!`,
        "success"
      );
    });
  }

  // Submit New Invoice
  const formNewInvoice = document.getElementById("formNewInvoice");
  if (formNewInvoice) {
    formNewInvoice.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("invStudentName").value.trim();
      const program = document.getElementById("invProgram").value.trim();
      const mad = Number(document.getElementById("invAmount").value) || 500;
      const due = document.getElementById("invDueDate").value.trim();

      const newInvId = `INV-00${Math.floor(48 + Math.random() * 50)}`;
      const newCustNo = `C-0000${Math.floor(25 + Math.random() * 30)}`;

      const newInv = {
        id: newInvId,
        custNo: newCustNo,
        name: name,
        program: program,
        mad: mad,
        due: due,
        status: "Sent",
        statusClass: "sent",
        address: "Casablanca, Morocco",
        phone: "+212 600 000 000",
        email: `${name.toLowerCase().replace(/\s+/g, '')}@example.com`,
        reminders: [`Invoice generated on ${new Date().toLocaleDateString('fr-FR')}`]
      };

      APP_STATE.era_invoices.unshift(newInv);
      selectedEraInvoice = newInv;
      saveWorkspaceState();
      renderCurrentView();
      closeModal("modalNewInvoice");
      formNewInvoice.reset();
      showToast(`Invoice ${newInvId} generated for ${name} (MAD ${mad})!`, "success");
    });
  }

  // Sign out button
  if (signOutBtn) {
    signOutBtn.addEventListener("click", async () => {
      if (supabase) {
        await supabase.auth.signOut();
      }
      window.location.href = "admin-login.html";
    });
  }
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

// Check Supabase Auth
async function checkSupabaseAuth() {
  if (!supabase) return;
  try {
    const { data: userRes } = await supabase.auth.getUser();
    if (userRes && userRes.user) {
      if (userEmailEl) userEmailEl.textContent = userRes.user.email;
    } else {
      if (userEmailEl) userEmailEl.textContent = "admin@splusacademy.com";
    }
  } catch (err) {
    console.log("Supabase session check:", err);
  }
}

// ============================================================
// LIVE CLASSROOM (ZOOM-INTEGRATED TEACHING STUDIO)
// ============================================================
let activeOverlayRoomCode = "";

function buildStudentInviteLink(roomCode) {
  const u = new URL("live-classroom.html", window.location.href);
  u.searchParams.set("room", roomCode);
  u.searchParams.set("role", "student");
  return u.toString();
}

async function copyStudentInviteLink(roomCode) {
  const url = buildStudentInviteLink(roomCode);
  try {
    await navigator.clipboard.writeText(url);
    showToast(`Student invite link copied (${roomCode})!`, "success");
  } catch {
    showToast(`Student link: ${url}`, "success");
  }
}

function generateAdminRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `SPLUS-${suffix}`;
}

function acquireAdminLiveMediaSync() {
  if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext || window.location.protocol === "file:") {
    return Promise.resolve(null);
  }
  const pAudio = navigator.mediaDevices.getUserMedia({ audio: true }).catch(() => null);
  const pVideo = navigator.mediaDevices
    .getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } })
    .catch((err) => {
      if (err?.name === "OverconstrainedError") {
        return navigator.mediaDevices.getUserMedia({ video: true }).catch(() => null);
      }
      return null;
    });
  return Promise.all([pAudio, pVideo]).then(([aStream, vStream]) => {
    const tracks = [];
    if (aStream) tracks.push(...aStream.getAudioTracks());
    if (vStream) tracks.push(...vStream.getVideoTracks());
    return tracks.length ? new MediaStream(tracks) : null;
  });
}

async function openIntegratedLiveClassroom(opts = {}) {
  // Capture permissions synchronously inside click handler before any await
  const initialMediaPromise = acquireAdminLiveMediaSync();

  const code = (opts.code || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 24)
    || generateAdminRoomCode();
  const title = (opts.title || `S+ Live Class · ${code}`).trim();
  const program = (opts.program || "Live English Class").trim();
  const lesson = opts.lesson || null;
  const waitingRoomEnabled = Boolean(opts.waitingRoomEnabled);

  if (!window.location.hostname.endsWith(".github.io")) {
    try {
      await fetch("api/live-rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          title,
          program,
          hostName: "Chihab (Teacher)",
          lesson,
          waitingRoomEnabled
        })
      });
    } catch (err) {
      console.warn("Live room registration warning:", err);
    }
  }

  const initialStream = await initialMediaPromise;

  activeOverlayRoomCode = code;
  const titleEl = document.getElementById("overlayRoomTitle");
  const codeEl = document.getElementById("overlayRoomCode");
  const mountEl = document.getElementById("liveClassroomMount");
  const overlay = document.getElementById("modalLiveClassroomOverlay");
  const directBtn = document.getElementById("btnOverlayOpenDirect");

  const syncDirectUrl = (rCode, rTitle) => {
    if (!directBtn) return;
    const directUrl = new URL("live-classroom.html", window.location.href);
    directUrl.searchParams.set("room", rCode);
    directUrl.searchParams.set("role", "host");
    directUrl.searchParams.set("name", "Chihab (Teacher)");
    if (rTitle) directUrl.searchParams.set("title", rTitle);
    if (lesson?.id) directUrl.searchParams.set("lessonId", lesson.id);
    directBtn.href = directUrl.toString();
  };

  if (titleEl) titleEl.textContent = title;
  if (codeEl) codeEl.textContent = `Room: ${code}`;
  syncDirectUrl(code, title);

  if (overlay) overlay.hidden = false;
  if (mountEl && window.SPlusLiveClassroom?.mount) {
    try {
      await window.SPlusLiveClassroom.mount(mountEl, {
        room: code,
        role: "host",
        name: "Chihab (Teacher)",
        title,
        lessonId: lesson?.id || "",
        lesson,
        waitingRoomEnabled,
        initialStream,
        onClose: closeIntegratedLiveClassroom,
        onRoomChange: ({ roomCode: nextCode, roomTitle: nextTitle }) => {
          if (!nextCode) return;
          activeOverlayRoomCode = nextCode;
          if (codeEl) codeEl.textContent = `Room: ${nextCode}`;
          if (titleEl && nextTitle) titleEl.textContent = nextTitle;
          syncDirectUrl(nextCode, nextTitle || title);
        }
      });
    } catch (err) {
      console.error("Failed to mount integrated live classroom:", err);
      showToast("Could not open live classroom overlay.", "error");
    }
  }
  renderLiveClassroomView();
}

function closeIntegratedLiveClassroom() {
  window.SPlusLiveClassroom?.unmount?.();
  const overlay = document.getElementById("modalLiveClassroomOverlay");
  if (overlay) overlay.hidden = true;
  activeOverlayRoomCode = "";
  renderLiveClassroomView();
}

async function renderLiveClassroomView() {
  const selectEl = document.getElementById("liveRoomLessonSelect");
  if (selectEl) {
    const prev = selectEl.value;
    const lessons = APP_STATE.genius_lessons || [];
    selectEl.innerHTML = `<option value="">None (Video Stage only)</option>` +
      lessons.map(l => `<option value="${escapeHtml(l.id)}">[${escapeHtml(l.level || "B1")}] ${escapeHtml(l.title)}</option>`).join("");
    if (lessons.some(l => l.id === prev)) selectEl.value = prev;
  }

  const listEl = document.getElementById("liveRoomsList");
  if (!listEl) return;

  try {
    let rooms = [];
    if (!window.location.hostname.endsWith(".github.io")) {
      const resp = await fetch("api/live-rooms");
      if (resp.ok) {
        const data = await resp.json();
        rooms = Array.isArray(data.rooms) ? data.rooms : [];
      } else {
        rooms = (await window.SPlusLiveClassroom?.fetchLobbyRooms?.()) || [];
      }
    } else {
      rooms = (await window.SPlusLiveClassroom?.fetchLobbyRooms?.()) || [];
    }

    if (rooms.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center;padding:30px 18px;border:1px dashed var(--admin-border);border-radius:12px;color:var(--admin-muted);">
          No active classrooms right now. Click <strong>Start Instant Live Class</strong> or fill the form on the right to launch a live lesson!
        </div>
      `;
      return;
    }

    listEl.innerHTML = rooms.map((r) => {
      const isLive = r.status === "live";
      return `
        <div class="live-room-card ${isLive ? "is-live" : ""}">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="live-room-code">${escapeHtml(r.code)}</span>
              <span class="badge-pill ${isLive ? "confirmed" : "sent"}">${isLive ? `● ${r.participantCount} Live` : "Ready"}</span>
              ${r.waitingCount > 0 ? `<span class="badge-pill pending">${r.waitingCount} Waiting</span>` : ""}
              ${r.locked ? `<span class="badge-pill overdue">🔒 Locked</span>` : ""}
            </div>
            <div style="font-weight:750;font-size:15px;color:var(--admin-text);">${escapeHtml(r.title)}</div>
            <div style="font-size:12.5px;color:var(--admin-muted);margin-top:2px;">
              ${escapeHtml(r.program)}${r.lessonTitle ? ` · 📖 ${escapeHtml(r.lessonTitle)}` : ""}
            </div>
          </div>
          <div class="table-actions-cell">
            <button type="button" class="btn-xs btn-xs-primary" data-live-room-join="${escapeHtml(r.code)}" data-live-room-title="${escapeHtml(r.title)}">🎥 Host Live</button>
            <button type="button" class="btn-xs btn-xs-neutral" data-live-room-copy="${escapeHtml(r.code)}">🔗 Invite</button>
            <button type="button" class="btn-xs btn-xs-danger" data-live-room-end="${escapeHtml(r.code)}">End</button>
          </div>
        </div>
      `;
    }).join("");
  } catch {
    listEl.innerHTML = `<div style="color:var(--admin-muted);padding:16px;">No active classrooms right now. Click <strong>Start Instant Live Class</strong> to begin.</div>`;
  }
}

function setupLiveClassroomEvents() {
  const formCreate = document.getElementById("formCreateLiveRoom");
  if (formCreate) {
    formCreate.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("liveRoomTitle")?.value.trim() || "S+ Live English Class";
      const program = document.getElementById("liveRoomProgram")?.value || "Live English Class";
      const lessonId = document.getElementById("liveRoomLessonSelect")?.value || "";
      const code = document.getElementById("liveRoomCodeInput")?.value.trim() || "";
      const waitingRoomEnabled = Boolean(document.getElementById("liveRoomWaitingRoom")?.checked);
      const lesson = (APP_STATE.genius_lessons || []).find(l => l.id === lessonId) || null;
      openIntegratedLiveClassroom({ code, title, program, lesson, waitingRoomEnabled });
    });
  }

  document.getElementById("btnInstantLiveClass")?.addEventListener("click", () => {
    openIntegratedLiveClassroom({
      title: "S+ Instant Live Class",
      program: "Live English Coaching"
    });
  });

  document.getElementById("btnAdminRandomizeRoomCode")?.addEventListener("click", () => {
    const input = document.getElementById("liveRoomCodeInput");
    const nextCode = generateAdminRoomCode();
    if (input) {
      input.value = nextCode;
      input.focus();
    }
    showToast(`New room code ready: ${nextCode}`, "success");
  });

  document.getElementById("btnRefreshLiveRooms")?.addEventListener("click", () => {
    renderLiveClassroomView();
  });

  document.getElementById("btnOverlayCopyInvite")?.addEventListener("click", () => {
    if (activeOverlayRoomCode) copyStudentInviteLink(activeOverlayRoomCode);
  });

  document.getElementById("btnOverlayCloseClassroom")?.addEventListener("click", closeIntegratedLiveClassroom);

  window.addEventListener("message", (event) => {
    if (event.data && event.data.type === "splus:live-classroom-closed") {
      closeIntegratedLiveClassroom();
    } else if (event.data && event.data.type === "splus:live-room-code-changed" && event.data.roomCode) {
      activeOverlayRoomCode = event.data.roomCode;
      const codeEl = document.getElementById("overlayRoomCode");
      const titleEl = document.getElementById("overlayRoomTitle");
      const directBtn = document.getElementById("btnOverlayOpenDirect");
      if (codeEl) codeEl.textContent = `Room: ${event.data.roomCode}`;
      if (titleEl && event.data.roomTitle) titleEl.textContent = event.data.roomTitle;
      if (directBtn) {
        const directUrl = new URL("live-classroom.html", window.location.href);
        directUrl.searchParams.set("room", event.data.roomCode);
        directUrl.searchParams.set("role", "host");
        directUrl.searchParams.set("name", "Chihab (Teacher)");
        if (event.data.roomTitle) directUrl.searchParams.set("title", event.data.roomTitle);
        directBtn.href = directUrl.toString();
      }
    }
  });

  document.addEventListener("click", async (e) => {
    const sessBtn = e.target.closest('[data-action="launch-session-live"]');
    if (sessBtn) {
      e.stopPropagation();
      openIntegratedLiveClassroom({
        code: sessBtn.dataset.code || "",
        title: sessBtn.dataset.title || "S+ Live Lesson",
        program: sessBtn.dataset.program || "Live English"
      });
      return;
    }

    const teachBtn = e.target.closest('[data-action="teach-live-lesson"]');
    if (teachBtn) {
      e.stopPropagation();
      const lesson = (APP_STATE.genius_lessons || []).find(l => l.id === teachBtn.dataset.id);
      if (lesson) {
        openIntegratedLiveClassroom({
          title: `Live Lesson: ${lesson.title}`,
          program: lesson.program || lesson.track || "S+ Core Curriculum",
          lesson
        });
      }
      return;
    }

    const joinRoomBtn = e.target.closest("[data-live-room-join]");
    if (joinRoomBtn) {
      openIntegratedLiveClassroom({
        code: joinRoomBtn.dataset.liveRoomJoin,
        title: joinRoomBtn.dataset.liveRoomTitle
      });
      return;
    }

    const copyRoomBtn = e.target.closest("[data-live-room-copy]");
    if (copyRoomBtn) {
      copyStudentInviteLink(copyRoomBtn.dataset.liveRoomCopy);
      return;
    }

    const endRoomBtn = e.target.closest("[data-live-room-end]");
    if (endRoomBtn) {
      const code = endRoomBtn.dataset.liveRoomEnd;
      try {
        if (!window.location.hostname.endsWith(".github.io")) {
          await fetch(`api/live-rooms/${encodeURIComponent(code)}`, { method: "DELETE" });
        }
        showToast(`Classroom ${code} ended.`, "success");
        renderLiveClassroomView();
      } catch {
        showToast("Could not end classroom.", "error");
      }
    }
  });
}

// Initial Boot
document.addEventListener("DOMContentLoaded", async () => {
  try {
    setupLiveClassroomEvents();
  } catch (err) {
    console.error("Live classroom setup error:", err);
  }
  try {
    setupEvents();
  } catch (err) {
    console.error("Workspace setup error:", err);
  }
  renderCurrentView();
  checkSupabaseAuth();
  setTimeout(scrollKronosToToday, 100);
  await hydrateAllMediaAssets();
  renderGenius();
  if (activeGeniusTab === "player" && playerState.steps.length) {
    renderInteractivePlayer();
  }
});
