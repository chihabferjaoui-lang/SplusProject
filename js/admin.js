import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { ACADEMY_CURRICULUM_COURSES } from "./book-courses.js";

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
  // UNIT 1: A1 BEGINNER STARTER
  {
    id: "cam-g-a1-1",
    title: "Verb 'To Be' & Subject Pronouns",
    level: "A1",
    track: "Grammar",
    program: "Beginner Starter · A1",
    duration: "25 min",
    notes: "Use am, is, and are to introduce yourself, talk about your job, and say where people are from: I am (I'm), you/we/they are (you're/we're/they're), he/she/it is (he's/she's/it's). Add 'not' for negatives (I'm not, isn't, aren't).",
    exercises: [
      { id: "cg-a1-1", type: "Multiple Choice", prompt: "Choose the correct sentence:", answer: "A) She are a teacher.  B) She is a teacher.  C) She am a teacher.  D) She be a teacher. -> Answer: B" },
      { id: "cg-a1-2", type: "Fill in the Blank", prompt: "Hi! My name is Sara and I ___ from Casablanca.", answer: "am | is | are | be -> Answer: am" },
      { id: "cg-a1-3", type: "Match Pairs", prompt: "Match each subject pronoun to the right form of 'to be':", answer: "I = am | You / We / They = are | He / She / It = is | Sara and Karim = are" },
      { id: "cg-a1-4", type: "Word Scramble", prompt: "Are you ready for your first English class?", answer: "Are you ready for your first English class?" }
    ]
  },
  {
    id: "cam-p-a1-1",
    title: "Clear Greetings & Everyday Word Sounds",
    level: "A1",
    track: "Pronunciation",
    program: "Pronunciation · Beginner A1",
    duration: "20 min",
    notes: "Practice friendly greetings and clear opening sounds: 'Hello, nice to meet you!', 'Good morning', 'How are you?', and silent letters in common starter words (know, write, Wednesday).",
    exercises: [
      { id: "cp-a1-1", type: "Match Pairs", prompt: "Match each starter question to the natural response:", answer: "How are you? = I'm great, thanks! | Nice to meet you = Nice to meet you too! | Where are you from? = I'm from Morocco | See you soon! = Bye, take care!" },
      { id: "cp-a1-2", type: "Multiple Choice", prompt: "Which letter is silent in 'know' and 'write'?", answer: "A) 'o' and 'e' only  B) 'k' in know and 'w' in write  C) 'n' and 'r'  D) No letters are silent -> Answer: B" },
      { id: "cp-a1-3", type: "Speaking Task", prompt: "Introduce yourself aloud in 3 clear sentences: your name, your city, and why you are learning English.", answer: "Key phrases: Hello, my name is · I am from · I want to learn English for" }
    ]
  },
  {
    id: "cam-v-a1-1",
    title: "Numbers, Days & Everyday Introductions",
    level: "A1",
    track: "Vocabulary",
    program: "Vocabulary · Beginner A1",
    duration: "25 min",
    notes: "Build confidence with daily basics: days of the week (Monday–Sunday), telling time, numbers 1–100, and polite classroom phrases ('Please repeat', 'How do you spell that?').",
    exercises: [
      { id: "cv-a1-1", type: "Match Pairs", prompt: "Match each polite question to when you use it:", answer: "Could you repeat that? = When you didn't hear clearly | How do you spell that? = Checking letters of a word | What time is class? = Checking schedule | Excuse me = Getting polite attention" },
      { id: "cv-a1-2", type: "Fill in the Blank", prompt: "Monday, ___, Wednesday, Thursday, Friday.", answer: "Tuesday | Sunday | Saturday | March -> Answer: Tuesday" },
      { id: "cv-a1-3", type: "Flashcard Flip", prompt: "Could you speak a bit slower, please?", answer: "Essential A1 Class Phrase: Politely ask your teacher or partner to slow down so you can understand every word." }
    ]
  },

  // UNIT 2: A2 ESSENTIAL FOUNDATION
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
  },

  // UNIT 6: C2 MASTERY & RHETORIC
  {
    id: "cam-g-c2-1",
    title: "Subjunctive, Ellipsis & Mixed Conditionals",
    level: "C2",
    track: "Grammar",
    program: "Mastery Grammar · C2",
    duration: "45 min",
    notes: "Command near-native precision with the formal mandative subjunctive ('The board insisted that she chair the committee'), natural ellipsis ('She wanted to attend, though unable to'), and mixed conditionals linking past decisions to present reality ('Had we invested earlier, we would lead the market today').",
    exercises: [
      { id: "cg-c2-1", type: "Multiple Choice", prompt: "Choose the formal C2 sentence using the mandative subjunctive accurately:", answer: "A) The committee demanded that he resigns immediately.  B) The committee demanded that he resign immediately.  C) The committee demanded him to resigning.  D) The committee demanded that he would resigns. -> Answer: B" },
      { id: "cg-c2-2", type: "Fill in the Blank", prompt: "___ we anticipated the regulatory shift last year, our division would now be profitable.", answer: "Had | Have | Were | Should -> Answer: Had" },
      { id: "cg-c2-3", type: "Word Scramble", prompt: "Crucial though cost discipline may be quality must never suffer.", answer: "Crucial though cost discipline may be quality must never suffer." },
      { id: "cg-c2-4", type: "Writing Prompt", prompt: "Write two polished C2 sentences: one using 'Were it not for...' and one using formal ellipsis.", answer: "Example: Were it not for her foresight, the merger would have stalled; the founders agreed to proceed, albeit cautiously." }
    ]
  },
  {
    id: "cam-p-c2-1",
    title: "Rhetorical Pauses, Tempo & Persuasive Cadence",
    level: "C2",
    track: "Pronunciation",
    program: "Pronunciation · Mastery C2",
    duration: "35 min",
    notes: "Refine keynote and executive delivery: control rhetorical silence (pausing 0.5–1 second before a key claim), use pitch range to separate parenthetical asides from core arguments, and vary tempo for gravitas.",
    exercises: [
      { id: "cp-c2-1", type: "Match Pairs", prompt: "Match each delivery technique to its persuasive impact:", answer: "Pre-claim pause = Builds anticipation before main point | Lower pitch aside = Marks parenthetical nuance | Rule of three rhythm = Creates memorable cadence | Slowed closing tempo = Signals authority and finality" },
      { id: "cp-c2-2", type: "Multiple Choice", prompt: "Where does a skilled C2 keynote speaker drop pitch slightly before returning to the main point?", answer: "A) On every noun  B) During a brief parenthetical qualification  C) Only at the end of questions  D) At random intervals -> Answer: B" },
      { id: "cp-c2-3", type: "Speaking Task", prompt: "Deliver a 45-second persuasive argument using a 1-second pause before your main point and a three-part parallel closing.", answer: "Key cues: clear pause · lower parenthetical tone · balanced rule-of-three conclusion" }
    ]
  },
  {
    id: "cam-v-c2-1",
    title: "Nuanced Rhetoric, Hedging & Diplomacy",
    level: "C2",
    track: "Idioms & Collocations",
    program: "Mastery Rhetoric · C2",
    duration: "40 min",
    notes: "Express disagreement, nuance, and subtle critique with diplomatic elegance: 'With respect, that premise begs the question', 'a moot point', 'by and large', 'err on the side of caution', and calibrated hedging ('ostensibly', 'arguably', 'insofar as').",
    exercises: [
      { id: "cv-c2-1", type: "Match Pairs", prompt: "Match each C2 expression to its exact rhetorical sense:", answer: "a moot point = open to debate / no longer relevant | beg the question = assume the point being argued | err on the side of caution = choose the safer path | insofar as = to the extent that" },
      { id: "cv-c2-2", type: "Fill in the Blank", prompt: "Whether the deadline was realistic is now ___, since the client has already approved the extension.", answer: "a moot point | a blessing | on the fence | out of hand -> Answer: a moot point" },
      { id: "cv-c2-3", type: "Flashcard Flip", prompt: "Err on the side of caution", answer: "C2 Collocation: Deliberately take a more careful or conservative approach when risks are uncertain." },
      { id: "cv-c2-4", type: "Writing Prompt", prompt: "Draft a 3-sentence diplomatic rebuttal using 'insofar as' and 'err on the side of caution'.", answer: "Check measured diplomatic tone, precise hedging, and smooth formal connectors." }
    ]
  }
];

const CORE_CURRICULUM_COURSES = [
  {
    id: "crs-cam-a1",
    title: "Beginner English Starter (A1)",
    level: "A1",
    program: "Beginner English",
    theme: "blue",
    description: "Warm, step-by-step A1 starter course covering the verb 'to be', everyday greetings, numbers & days, and polite classroom phrases.",
    lessons: [
      { id: "cm-b-1", title: "1. Grammar: Verb 'To Be' & Pronouns", duration: "25 min", notes: "Introduce yourself, talk about your city and work with am, is, and are." },
      { id: "cm-b-2", title: "2. Speaking & Sounds: Everyday Greetings", duration: "20 min", notes: "Speak clearly in first conversations and recognize common silent letters." },
      { id: "cm-b-3", title: "3. Vocabulary: Numbers, Days & Polite Questions", duration: "25 min", notes: "Ask people to repeat or spell words smoothly during live classes." }
    ],
    exercises: [
      { id: "cmb-1", type: "Fill in the Blank", prompt: "Hello! I ___ Karim and this is my friend Lina.", answer: "am | is | are | be -> Answer: am" },
      { id: "cmb-2", type: "Match Pairs", prompt: "Match each everyday phrase to its meaning:", answer: "Nice to meet you = Greeting someone new | Could you repeat that? = Asking to hear again | Excuse me = Getting polite attention | See you Monday = Saying goodbye until next week" },
      { id: "cmb-3", type: "Word Scramble", prompt: "Where are you from and what do you do?", answer: "Where are you from and what do you do?" },
      { id: "cmb-4", type: "Speaking Task", prompt: "Say hello, share your name and city, and say one thing you enjoy doing on weekends.", answer: "Key phrases: Hello, my name is · I am from · On weekends I like" }
    ]
  },
  {
    id: "crs-cam-elem",
    title: "Elementary English Foundation (A2)",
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
  },
  {
    id: "crs-cam-c2",
    title: "Proficiency & Rhetoric Mastery (C2)",
    level: "C2",
    program: "Mastery English",
    theme: "teal",
    description: "Near-native C2 mastery combining mandative subjunctive & mixed conditionals, persuasive keynote cadence, and diplomatic rhetoric.",
    lessons: [
      { id: "cm-m-1", title: "1. Mastery Grammar: Subjunctive, Ellipsis & Mixed Conditionals", duration: "45 min", notes: "Produce concise, authoritative structures without redundancy." },
      { id: "cm-m-2", title: "2. Keynote Delivery: Rhetorical Pauses & Cadence", duration: "35 min", notes: "Use deliberate pauses, pitch contrast, and parallel phrasing." },
      { id: "cm-m-3", title: "3. Diplomacy & Hedging: Nuanced Expressions", duration: "40 min", notes: "Disagree constructively with moot point, insofar as, and err on the side of caution." }
    ],
    exercises: [
      { id: "cmm-1", type: "Multiple Choice", prompt: "Choose the natural C2 sentence:", answer: "A) Had we known earlier, we would adjust now.  B) Had we known earlier, the rollout would be smooth today.  C) If we know earlier, it was smoother.  D) Were we known earlier, we adjusted. -> Answer: B" },
      { id: "cmm-2", type: "Match Pairs", prompt: "Match each C2 phrase to its nuanced role:", answer: "insofar as = to the extent that | a moot point = irrelevant to debate now | beg the question = assume what needs proving | err on the side of caution = take the safer route" },
      { id: "cmm-3", type: "Fill in the Blank", prompt: "The board insisted that the director ___ transparent metrics prior to Friday's vote.", answer: "provide | provides | provided | providing -> Answer: provide" },
      { id: "cmm-4", type: "Speaking Task", prompt: "Deliver a 60-second diplomatic response conceding a point while offering an alternative recommendation.", answer: "Key cues: deliberate pause · insofar as · err on the side of caution" }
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
  // Auto-seed full Core curriculum (including A1 & C2 additions) for new and existing workspaces
  if (!legacySeeded || !state.cefr_a1_c2_seeded) {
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
    state.cefr_a1_c2_seeded = true;
  } else {
    state.core_curriculum_seeded = true;
    state.cefr_a1_c2_seeded = true;
  }
  if (!state.book_courses_v1_seeded) {
    const existingBookCourseIds = new Set((state.genius_courses || []).map(c => c.id));
    ACADEMY_CURRICULUM_COURSES.forEach((course) => {
      if (!existingBookCourseIds.has(course.id)) {
        state.genius_courses.push(JSON.parse(JSON.stringify(course)));
      }
    });
    state.book_courses_v1_seeded = true;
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
let currentStaffRole = null; // "admin" | "teacher" | null
let currentStaffUser = null;
let currentSupabaseToken = "";
let backendTeachers = [];
let backendStudents = [];
let backendFluencyGrades = [];
let fluencyStudentRoster = [];
let teacherScopedKronos = null;
let irisGuides = [];
let activeIrisSlug = "overview";
let backendFreeTrials = [];
let freeTrialStats = { total: 0, completed: 0, scheduled: 0, pending: 0 };
let freeTrialStatusFilter = "all";
let freeTrialSearchQuery = "";
const HAS_LOCAL_API = !window.location.hostname.endsWith(".github.io") && window.location.protocol !== "file:";

function isTeacherMode() {
  return currentStaffRole === "teacher";
}

function getStaffRequestHeaders(extra = {}) {
  const headers = {
    "X-Requested-With": "SPlusWorkspace",
    ...extra
  };
  if (currentSupabaseToken) {
    headers.Authorization = `Bearer ${currentSupabaseToken}`;
  }
  return headers;
}

async function syncAdminScheduleToServer() {
  if (!HAS_LOCAL_API || currentStaffRole !== "admin") return;
  try {
    await fetch("api/admin/schedule", {
      method: "PUT",
      credentials: "same-origin",
      headers: getStaffRequestHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ kronos_week: APP_STATE.kronos_week || {} })
    });
  } catch {
    // Keep local state resilient if offline
  }
}

function saveWorkspaceState() {
  if (isTeacherMode()) return;
  try {
    // Bound collections to prevent QuotaExceededError under extreme volume
    const MAX_ITEMS = 500;
    ['student_applications', 'teacher_applications', 'booking_requests', 'era_invoices', 'notifications'].forEach(key => {
      if (Array.isArray(APP_STATE[key]) && APP_STATE[key].length > MAX_ITEMS) {
        APP_STATE[key] = APP_STATE[key].slice(0, MAX_ITEMS);
      }
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(APP_STATE));
    syncAdminScheduleToServer();
  } catch (e) {
    console.error("Save state error, attempting aggressive pruning:", e);
    try {
      ['student_applications', 'teacher_applications', 'booking_requests', 'era_invoices', 'notifications'].forEach(key => {
        if (Array.isArray(APP_STATE[key])) {
          APP_STATE[key] = APP_STATE[key].slice(0, 100);
        }
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(APP_STATE));
      syncAdminScheduleToServer();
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
let draftLessonSteps = [];
let lessonBuilderSeq = 1;
let draftLessonAttachment = null;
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

function sessionMatchesCurrentTeacher(session) {
  if (!isTeacherMode()) return true;
  if (!session || !currentStaffUser) return false;
  const uEmail = String(currentStaffUser.email || "").trim().toLowerCase();
  const uName = String(currentStaffUser.fullName || "").trim().toLowerCase();
  const sEmail = String(session.teacherEmail || "").trim().toLowerCase();
  const sName = String(session.teacher || "").trim().toLowerCase();
  if (sEmail) return uEmail !== "" && sEmail === uEmail;
  return uName !== "" && sName === uName;
}

function getSessionsForDate(dateISO) {
  const source = isTeacherMode() ? (teacherScopedKronos || {}) : (APP_STATE.kronos_week || {});
  let list = source[dateISO];
  if (Array.isArray(list) && list.length > 0) {
    return isTeacherMode() ? list.filter(sessionMatchesCurrentTeacher) : list;
  }
  const legacyKey = LEGACY_DAY_MAP[dateISO];
  if (legacyKey && Array.isArray(source[legacyKey])) {
    return isTeacherMode() ? source[legacyKey].filter(sessionMatchesCurrentTeacher) : source[legacyKey];
  }
  const base = list || [];
  return isTeacherMode() ? base.filter(sessionMatchesCurrentTeacher) : base;
}

function findSessionAndBucket(id) {
  if (isTeacherMode()) return null;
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
  if (!currentStaffRole) return;
  const effectiveView = isTeacherMode()
    ? (targetView === "iris" || targetView === "live_classroom" || targetView === "fluency_grading" ? targetView : "kronos")
    : targetView;
  if (!isTeacherMode()) {
    APP_STATE.active_nav = effectiveView;
    saveWorkspaceState();
  }
  document.querySelectorAll("[data-nav-target]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.navTarget === effectiveView);
  });
  document.querySelectorAll("[data-admin-panel]").forEach(panel => {
    panel.hidden = panel.dataset.adminPanel !== effectiveView;
  });
  renderCurrentView();
  if (effectiveView === "kronos") {
    setTimeout(scrollKronosToToday, 60);
  }
}

function renderCurrentView() {
  if (!currentStaffRole) return;
  if (isTeacherMode()) {
    renderKronos();
    renderLiveClassroomView();
    renderFluencyGradingView();
    renderIrisView();
    return;
  }
  calculateStats();
  renderOverview();
  renderKronos();
  renderGenius();
  renderLiveClassroomView();
  renderFluencyGradingView();
  renderEra();
  renderCustomers();
  renderNotifications();
  renderApplications();
  renderClassSlots();
  renderNewsletter();
  renderTeachers();
  renderFreeTrialsView();
  renderIrisView();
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

  const teacherOnly = isTeacherMode();
  const kronosTitleEl = document.querySelector('[data-admin-panel="kronos"] .admin-view-titles h1');
  if (kronosTitleEl) {
    kronosTitleEl.textContent = teacherOnly ? "My Schedule" : "Schedule";
  }

  const todayStr = TODAY_ISO;
  let pendingCount = 0;
  let totalHours = 0;
  let visibleSessionCount = 0;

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
    subTitle.textContent = teacherOnly
      ? `Your personal teaching schedule (${startD.dayNum} ${startD.monthName} – ${endD.dayNum} ${endD.monthName} ${endD.dateObj.getFullYear()}). Showing only sessions assigned to you.`
      : `Schedule from ${startD.dayNum} ${startD.monthName} to ${endD.dayNum} ${endD.monthName} ${endD.dateObj.getFullYear()}. Browse past & upcoming dates. Past dates are view-only.`;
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
          visibleSessionCount += 1;
          const teacherBadge = !teacherOnly && item.teacher
            ? `<div style="font-size: 11px; color: var(--admin-muted); margin-top: 2px;">Teacher: ${escapeHtml(item.teacher)}</div>`
            : "";
          return `
            <div class="kronos-session-card ${isPending ? 'is-pending' : ''}" ${teacherOnly ? "" : `data-session-click="${escapeHtml(item.id)}"`} data-date="${escapeHtml(dayInfo.iso)}">
              <div class="kronos-card-header">
                <span class="kronos-session-time">${escapeHtml(item.time)}</span>
                <span class="badge-pill ${isPending ? 'pending' : 'confirmed'}" style="font-size: 10px; padding: 2px 7px;">${escapeHtml(item.status)}</span>
              </div>
              <div class="kronos-session-info">${escapeHtml(item.student)} · ${escapeHtml(item.program)}</div>
              ${teacherBadge}
              <div class="kronos-card-actions">
                <button type="button" class="btn-xs btn-xs-primary" data-action="launch-session-live" data-title="${escapeHtml(`${item.program} · ${item.student}`)}" data-program="${escapeHtml(item.program)}" data-code="SPLUS-${escapeHtml(String(item.id || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-5) || 'LIVE')}">🎥 Live</button>
                <button type="button" class="btn-xs btn-xs-neutral" data-action="grade-session-fluency" data-student="${escapeHtml(item.student || "")}" data-email="${escapeHtml(item.email || "")}" data-session="${escapeHtml(`${item.program || "English Class"} · ${item.time || ""}`)}">🎯 Grade Fluency</button>
                ${(!teacherOnly && isPending) ? `<button type="button" class="btn-xs btn-xs-success" data-action="approve-session" data-id="${escapeHtml(item.id)}">Approve</button>` : ''}
                ${!teacherOnly ? `<button type="button" class="btn-xs btn-xs-danger" data-action="delete-session" data-id="${escapeHtml(item.id)}">Delete</button>` : ''}
              </div>
            </div>
          `;
        }).join("");

    const footerHtml = teacherOnly
      ? `<div style="font-size: 11.5px; color: var(--admin-muted); text-align: center; padding: 8px 0;">Assigned sessions only</div>`
      : (dayInfo.isPast
          ? `<button type="button" class="btn-add-session-day btn-disabled-past" disabled title="Past date — booking disabled">Booking closed</button>`
          : `<button type="button" class="btn-add-session-day" data-add-to-date="${escapeHtml(dayInfo.iso)}">+ Add Session</button>`);

    return `
      <div class="kronos-day-col ${colClass}" data-kronos-col="${escapeHtml(dayInfo.iso)}">
        <div class="kronos-day-header">
          <span>${escapeHtml(dayInfo.dayName)} ${dayInfo.dayNum} ${escapeHtml(dayInfo.monthName)}</span>
          ${dayInfo.isToday ? `<span class="today-badge">(Today)</span>` : (dayInfo.isPast ? `<span class="badge-pill overdue" style="font-size: 10px; padding: 1px 6px;">Past</span>` : '')}
        </div>
        <div class="kronos-day-sessions" data-kronos-date="${escapeHtml(dayInfo.iso)}">
          ${sessionsHtml}
        </div>
        ${footerHtml}
      </div>
    `;
  }).join("");

  // Update teacher hours & stats
  const hoursEl = document.querySelector("#btnApproveTimesheet")?.previousElementSibling?.previousElementSibling?.previousElementSibling?.previousElementSibling
    || document.querySelector('[data-admin-panel="kronos"] .grid-2col-70-30 > .admin-card:last-child > div[style*="font-weight: 650"]');
  const pendingTextEl = document.querySelector('[data-admin-panel="kronos"] .grid-2col-70-30 > .admin-card:last-child > p');
  const displayTeacherName = teacherOnly
    ? (currentStaffUser?.fullName || "Teacher")
    : "Academy schedule";
  if (hoursEl) hoursEl.textContent = `${displayTeacherName} · ${(totalHours * 1.5).toFixed(1)} h scheduled`;
  if (pendingTextEl) {
    pendingTextEl.textContent = teacherOnly
      ? `${visibleSessionCount} assigned session${visibleSessionCount === 1 ? "" : "s"} in view`
      : `${pendingCount} sessions waiting for approval`;
  }
}

// RENDER: GENIUS LESSONS, COURSE LIBRARY, INTERACTIVE PLAYER & DISPATCHES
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

// Course Library uses existing APP_STATE.genius_courses & CORE_CURRICULUM_COURSES.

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
        (l.rulesFormula || "").toLowerCase().includes(q) ||
        (l.rulesText || "").toLowerCase().includes(q) ||
        (l.notes || "").toLowerCase().includes(q)
      );
    }

    const completedMap = APP_STATE.genius_completed || {};

    if (lessons.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--admin-muted);padding:28px;border:1px dashed var(--admin-border);border-radius:12px;">No matching lessons found. Try clearing filters or click "📚 Core Curriculum".</div>`;
    } else if (geniusLessonsViewMode === "path") {
      // Group into S+ Academy CEFR Units (A1 through C2)
      const unitOrder = [
        { key: "beginner", label: "Unit 1 · Beginner Starter (A1)", levels: ["A1"], theme: "blue", desc: "Verb 'to be', everyday greetings, numbers, days & polite classroom phrases" },
        { key: "foundation", label: "Unit 2 · Everyday Foundation (A2)", levels: ["A2"], theme: "indigo", desc: "Present habits, /ɪ/ vs /iː/, past -ed endings & Make/Do/Have/Take collocations" },
        { key: "intermediate", label: "Unit 3 · Fluency & Workplace (B1)", levels: ["B1"], theme: "green", desc: "Present Perfect vs. Past, Word Stress & Schwa /ə/, Phrasal Verbs & Future forms" },
        { key: "upper", label: "Unit 4 · Speaking & Debate (B2)", levels: ["B2"], theme: "purple", desc: "Conditionals, Modals of Deduction, Connected Speech & Idioms/Collocations" },
        { key: "advanced", label: "Unit 5 · Executive & Academic Fluency (C1)", levels: ["C1"], theme: "amber", desc: "Inversion & Clefts, Contrastive Intonation, C1 Register & Nuanced Idioms" },
        { key: "mastery", label: "Unit 6 · Mastery & Rhetoric (C2)", levels: ["C2"], theme: "teal", desc: "Mandative subjunctive, ellipsis, mixed conditionals, rhetorical pauses & diplomacy" }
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
                            <span class="badge-pill sent" style="padding:1px 7px;font-size:10.5px;">${escapeHtml(lesson.level || "B1")}</span>
                            ${lesson.track ? getTrackBadgeHtml(lesson.track) : ""}
                            <span>· ⚡ ${xpTotal} XP</span>
                            <span>· 🧩 ${exCount}</span>
                            ${(lesson.rulesFormula || lesson.rulesText) ? `<span>· 📘 Rules</span>` : ""}
                            ${Array.isArray(lesson.examples) && lesson.examples.length ? `<span>· 💡 ${lesson.examples.length}</span>` : ""}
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
                  ${(lesson.rulesFormula || lesson.rulesText) ? `<span class="badge-pill" style="background:#ddf4ff;color:#0369a1;">📘 Rules &amp; Form</span>` : ""}
                  ${Array.isArray(lesson.examples) && lesson.examples.length ? `<span class="badge-pill" style="background:#f3e8ff;color:#7e22ce;">💡 ${lesson.examples.length} Example${lesson.examples.length === 1 ? "" : "s"}</span>` : ""}
                  ${lesson.attachment ? `<span class="genius-material-badge">${escapeHtml(getAttachmentBadge(lesson.attachment))}</span>` : ""}
                  ${lesson.video ? `<span class="genius-video-badge">🎬 Video${lesson.video.durationStr ? ` · ${escapeHtml(lesson.video.durationStr)}` : ""}</span>` : ""}
                  ${isDone ? `<span class="badge-pill confirmed">✓ Mastered</span>` : ""}
                </div>
                <span class="genius-xp-pill">⚡ ${xpTotal} XP</span>
              </div>
              <h3 class="genius-lesson-title" style="margin-top:10px;">${escapeHtml(lesson.title)}</h3>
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
    listEl.innerHTML = `<div style="font-size:13px;color:var(--admin-muted);padding:12px 0;">No courses loaded in the library yet. Click "Restore Library" above to reload the existing courses.</div>`;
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

  if (!course) {
    metaEl.textContent = "GENIUS COURSE LIBRARY";
    titleEl.textContent = "Select a Course";
    statsEl.textContent = "Choose a course from the Course Library to preview, play, or send";
    return;
  }

  const lCount = (course.lessons || []).length;
  const eCount = (course.exercises || []).length;
  const xpTotal = lCount * 50 + eCount * 35;
  metaEl.textContent = `${course.level || "B1"} · ${course.program || "English"}`;
  titleEl.textContent = course.title || "Untitled Course";
  statsEl.textContent = `${lCount} module${lCount === 1 ? "" : "s"} · ${eCount} interactive activit${eCount === 1 ? "y" : "ies"} · ⚡ ${xpTotal} XP total`;
}

function loadCourseIntoEditor(course) {
  const overviewEl = document.getElementById("courseLibraryOverview");
  const lessonsEl = document.getElementById("courseLessonsBuilderList");
  const exEl = document.getElementById("courseExercisesBuilderList");

  updateCourseBanner(course);

  if (!course) {
    if (overviewEl) overviewEl.textContent = "Select an existing course from the Course Library to inspect its modules and interactive activities.";
    if (lessonsEl) lessonsEl.innerHTML = `<div style="font-size:12.5px;color:var(--admin-muted);">No course selected.</div>`;
    if (exEl) exEl.innerHTML = `<div style="font-size:12.5px;color:var(--admin-muted);">No course selected.</div>`;
    return;
  }

  if (overviewEl) {
    overviewEl.textContent = course.description || "Structured S+ Academy curriculum course.";
  }

  if (lessonsEl) {
    const lessons = course.lessons || [];
    lessonsEl.innerHTML = lessons.length === 0
      ? `<div style="font-size:12.5px;color:var(--admin-muted);">No modules listed in this course.</div>`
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
          </div>
        `).join("");
  }

  if (exEl) {
    const exs = course.exercises || [];
    exEl.innerHTML = exs.length === 0
      ? `<div style="font-size:12.5px;color:var(--admin-muted);">No interactive activities listed in this course.</div>`
      : exs.map((ex, idx) => `
          <div class="genius-item-row">
            <div>
              <span class="badge-pill sent" style="margin-right:6px;">${escapeHtml(ex.type)}</span>
              <span class="genius-xp-pill" style="margin-right:6px;">+35 XP</span>
              <strong style="font-size:13px;color:var(--admin-text);">${idx + 1}. ${escapeHtml(ex.prompt)}</strong>
              ${ex.answer ? `<div style="font-size:12px;color:#475569;margin-top:3px;">Key / Back: ${escapeHtml(ex.answer)}</div>` : ""}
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

function nextBuilderStepId() {
  lessonBuilderSeq += 1;
  return `bstep-${Date.now()}-${lessonBuilderSeq}`;
}

function createEmptyBuilderStep(kind = "rules") {
  const id = nextBuilderStepId();
  if (kind === "examples") {
    return { id, kind: "examples", examples: [], video: null, videoUrlInput: "", videoStatus: "" };
  }
  if (kind === "exercises") {
    return { id, kind: "exercises", activeType: "Multiple Choice", exercises: [] };
  }
  return { id, kind: "rules", rulesFormula: "", rulesText: "" };
}

function getBuilderStepLabel(kind) {
  if (kind === "examples") return "Examples & Video";
  if (kind === "exercises") return "Interactive Exercises";
  return "Rules & Form";
}

function isBuilderStepComplete(step) {
  if (!step) return false;
  if (step.kind === "rules") return Boolean((step.rulesFormula || "").trim() || (step.rulesText || "").trim());
  if (step.kind === "examples") return (step.examples || []).length > 0 || Boolean(step.video);
  if (step.kind === "exercises") return (step.exercises || []).length > 0;
  return false;
}

function updateDuoBuilderProgress() {
  const titleVal = document.getElementById("newLessonTitle")?.value.trim() || "";
  const totalSteps = draftLessonSteps.length;
  const doneSteps = draftLessonSteps.filter(isBuilderStepComplete).length;

  let pct = titleVal ? 15 : 0;
  if (totalSteps > 0) {
    pct += Math.round((doneSteps / totalSteps) * 85);
  }

  const fillEl = document.getElementById("duoBuilderProgressFill");
  if (fillEl) fillEl.style.width = `${Math.min(100, pct)}%`;

  const xpBadge = document.getElementById("duoBuilderXpBadge");
  if (xpBadge) {
    let xpTotal = 0;
    draftLessonSteps.forEach(step => {
      if (step.kind === "rules" && isBuilderStepComplete(step)) xpTotal += 25;
      if (step.kind === "examples" && isBuilderStepComplete(step)) xpTotal += 25;
      if (step.kind === "exercises") xpTotal += (step.exercises || []).length * 35;
    });
    xpBadge.textContent = `⚡ ${xpTotal} XP`;
  }

  const pillsEl = document.getElementById("lessonBuilderStepPills");
  if (pillsEl) {
    pillsEl.innerHTML = draftLessonSteps.map((step, idx) => `
      <span class="duo-builder-step-pill ${isBuilderStepComplete(step) ? "is-done" : ""}">
        ${idx + 1} · ${escapeHtml(getBuilderStepLabel(step.kind))}
      </span>
    `).join("");
  }
}

function renderExerciseTemplateInputsHtml(stepId, type = "Multiple Choice") {
  const sid = escapeHtml(stepId);
  if (type === "Multiple Choice") {
    return `
      <input type="hidden" id="stepExMcCorrect-${sid}" value="A">
      <div class="admin-field-group" style="margin-bottom:10px;">
        <label for="stepExPrompt-${sid}" style="font-weight:750;">Question / Prompt</label>
        <input type="text" id="stepExPrompt-${sid}" class="admin-input" placeholder="e.g. Which sentence correctly uses Present Continuous?">
      </div>
      <div style="font-size:12px;font-weight:750;color:#475569;">4 Answer Tiles (click A/B/C/D to mark the correct choice):</div>
      <div class="duo-mc-builder-grid">
        ${["A", "B", "C", "D"].map((letter, idx) => `
          <div class="duo-mc-builder-row ${idx === 0 ? "is-correct-choice" : ""}" data-step-mc-row="${sid}:${letter}">
            <button type="button" class="genius-mc-letter" data-step-mc-pick="${sid}:${letter}" title="Mark ${letter} as correct" style="cursor:pointer;border:none;">${letter}</button>
            <input type="text" id="stepExOpt${letter}-${sid}" class="admin-input" placeholder="Option ${letter}..." style="border:none;background:transparent;padding:6px 4px;box-shadow:none;">
          </div>
        `).join("")}
      </div>
    `;
  }
  if (type === "Fill in the Blank") {
    return `
      <div class="admin-field-group" style="margin-bottom:10px;">
        <label for="stepExPrompt-${sid}" style="font-weight:750;">Sentence with Blank (use ___ for the blank slot)</label>
        <input type="text" id="stepExPrompt-${sid}" class="admin-input" placeholder="e.g. Look! The team ___ preparing the presentation right now.">
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        <div>
          <label for="stepExBlankCorrect-${sid}" style="font-size:11.5px;font-weight:800;color:#2e7000;display:block;margin-bottom:3px;">✓ Correct Missing Word</label>
          <input type="text" id="stepExBlankCorrect-${sid}" class="admin-input" placeholder="e.g. is" style="border-color:#86efac;background:#f0fdf4;">
        </div>
        <div>
          <label for="stepExBlankD1-${sid}" style="font-size:11.5px;font-weight:700;color:#64748b;display:block;margin-bottom:3px;">Word Bank Distractor 1</label>
          <input type="text" id="stepExBlankD1-${sid}" class="admin-input" placeholder="e.g. are">
        </div>
        <div>
          <label for="stepExBlankD2-${sid}" style="font-size:11.5px;font-weight:700;color:#64748b;display:block;margin-bottom:3px;">Word Bank Distractor 2</label>
          <input type="text" id="stepExBlankD2-${sid}" class="admin-input" placeholder="e.g. does">
        </div>
        <div>
          <label for="stepExBlankD3-${sid}" style="font-size:11.5px;font-weight:700;color:#64748b;display:block;margin-bottom:3px;">Word Bank Distractor 3 (Opt.)</label>
          <input type="text" id="stepExBlankD3-${sid}" class="admin-input" placeholder="e.g. were">
        </div>
      </div>
    `;
  }
  if (type === "Word Scramble") {
    return `
      <div class="admin-field-group" style="margin-bottom:10px;">
        <label for="stepExPrompt-${sid}" style="font-weight:750;">Target English Sentence (shuffled automatically into interactive word tiles)</label>
        <input type="text" id="stepExPrompt-${sid}" data-step-scramble-input="${sid}" class="admin-input" placeholder="e.g. She is checking her emails right now">
      </div>
      <div style="font-size:11.5px;font-weight:750;color:#64748b;margin-bottom:6px;">Live Word Tile Preview:</div>
      <div id="stepScramblePreview-${sid}" class="genius-word-bank" style="margin:0;min-height:40px;background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:8px;">
        <span style="font-size:12px;color:#94a3b8;">Type a sentence above to preview interactive tiles...</span>
      </div>
    `;
  }
  if (type === "Match Pairs") {
    return `
      <div class="admin-field-group" style="margin-bottom:10px;">
        <label for="stepExPrompt-${sid}" style="font-weight:750;">Instruction Header</label>
        <input type="text" id="stepExPrompt-${sid}" class="admin-input" placeholder="e.g. Match each form with its usage">
      </div>
      <div style="font-size:12px;font-weight:750;color:#475569;">Tap-to-Match Cards (fill 2 to 4 pairs):</div>
      <div class="duo-pair-builder-grid">
        ${[0, 1, 2, 3].map(idx => `
          <div class="duo-pair-builder-row">
            <input type="text" id="stepPairLeft${idx}-${sid}" class="admin-input" placeholder="Left card ${idx + 1}...">
            <span style="font-weight:900;color:#94a3b8;text-align:center;">⇄</span>
            <input type="text" id="stepPairRight${idx}-${sid}" class="admin-input" placeholder="Matching right card ${idx + 1}...">
          </div>
        `).join("")}
      </div>
    `;
  }
  if (type === "Flashcard Flip") {
    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div>
          <label for="stepExPrompt-${sid}" style="font-size:12px;font-weight:750;display:block;margin-bottom:4px;">Front of Card (Term / Rule Cue)</label>
          <input type="text" id="stepExPrompt-${sid}" class="admin-input" placeholder="e.g. at the moment">
        </div>
        <div>
          <label for="stepExBack-${sid}" style="font-size:12px;font-weight:750;display:block;margin-bottom:4px;">Back of Card (Meaning &amp; Example)</label>
          <input type="text" id="stepExBack-${sid}" class="admin-input" placeholder="e.g. Signal phrase for Present Continuous">
        </div>
      </div>
    `;
  }
  if (type === "Speaking Task") {
    return `
      <div class="admin-field-group" style="margin-bottom:10px;">
        <label for="stepExPrompt-${sid}" style="font-weight:750;">Speaking Prompt (45s Timer in Player)</label>
        <input type="text" id="stepExPrompt-${sid}" class="admin-input" placeholder="e.g. Describe 3 things your team is working on this week.">
      </div>
      <div>
        <label for="stepExPhrases-${sid}" style="font-size:12px;font-weight:750;display:block;margin-bottom:4px;">Target Phrases to Highlight (separate with " · " or commas)</label>
        <input type="text" id="stepExPhrases-${sid}" class="admin-input" placeholder="e.g. Right now we are, Currently, This week we are">
      </div>
    `;
  }
  return `
    <div class="admin-field-group" style="margin-bottom:10px;">
      <label for="stepExPrompt-${sid}" style="font-weight:750;">Writing Prompt</label>
      <input type="text" id="stepExPrompt-${sid}" class="admin-input" placeholder="e.g. Write 3 sentences comparing what you do daily vs. today.">
    </div>
    <div>
      <label for="stepExTip-${sid}" style="font-size:12px;font-weight:750;display:block;margin-bottom:4px;">Helpful Grammar Tip (Optional)</label>
      <input type="text" id="stepExTip-${sid}" class="admin-input" placeholder="e.g. Use always/usually for habits and right now for actions in progress.">
    </div>
  `;
}

function buildExerciseFromStepTemplate(step) {
  const sid = step.id;
  const type = step.activeType || "Multiple Choice";
  const prompt = document.getElementById(`stepExPrompt-${sid}`)?.value.trim() || "";

  if (type === "Multiple Choice") {
    if (!prompt) return { error: "Enter a Multiple Choice question first." };
    const letters = ["A", "B", "C", "D"];
    const filled = letters
      .map(l => ({ l, val: document.getElementById(`stepExOpt${l}-${sid}`)?.value.trim() || "" }))
      .filter(x => x.val);
    if (filled.length < 2) {
      return { error: "Fill at least 2 answer choices for Multiple Choice." };
    }
    const picked = document.getElementById(`stepExMcCorrect-${sid}`)?.value || "A";
    const validCorrect = filled.some(x => x.l === picked) ? picked : filled[0].l;
    const optString = filled.map(x => `${x.l}) ${x.val}`).join("  ");
    return {
      id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      prompt,
      answer: `${optString} -> Answer: ${validCorrect}`
    };
  }

  if (type === "Fill in the Blank") {
    if (!prompt) return { error: "Enter a sentence with ___ for the blank." };
    const finalPrompt = prompt.includes("___") ? prompt : `${prompt} ___`;
    const correct = document.getElementById(`stepExBlankCorrect-${sid}`)?.value.trim() || "";
    if (!correct) return { error: "Enter the correct missing word for the blank." };
    const distractors = ["D1", "D2", "D3"]
      .map(k => document.getElementById(`stepExBlank${k}-${sid}`)?.value.trim() || "")
      .filter(Boolean);
    const allTiles = [correct, ...distractors];
    for (let i = allTiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allTiles[i], allTiles[j]] = [allTiles[j], allTiles[i]];
    }
    return {
      id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      prompt: finalPrompt,
      answer: `${allTiles.join(" | ")} -> Answer: ${correct}`
    };
  }

  if (type === "Word Scramble") {
    if (!prompt || prompt.split(/\s+/).filter(Boolean).length < 2) {
      return { error: "Enter a target sentence with at least 2 words for Word Scramble." };
    }
    return {
      id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      prompt,
      answer: prompt
    };
  }

  if (type === "Match Pairs") {
    const pairs = [];
    for (let i = 0; i < 4; i++) {
      const l = document.getElementById(`stepPairLeft${i}-${sid}`)?.value.trim() || "";
      const r = document.getElementById(`stepPairRight${i}-${sid}`)?.value.trim() || "";
      if (l && r) pairs.push(`${l} = ${r}`);
    }
    if (pairs.length < 2) {
      return { error: "Fill at least 2 matching pairs (Left & Right cards)." };
    }
    return {
      id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      prompt: prompt || "Match each item on the left with its meaning on the right",
      answer: pairs.join(" | ")
    };
  }

  if (type === "Flashcard Flip") {
    if (!prompt) return { error: "Enter the front term of the Flashcard first." };
    const back = document.getElementById(`stepExBack-${sid}`)?.value.trim() || "";
    return {
      id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      prompt,
      answer: back
    };
  }

  if (type === "Speaking Task") {
    if (!prompt) return { error: "Enter a speaking prompt first." };
    const rawPhrases = document.getElementById(`stepExPhrases-${sid}`)?.value.trim() || "";
    const normalized = rawPhrases
      ? `Key phrases: ${rawPhrases.split(/\s*(?:·|,|;|\|)+\s*/).filter(Boolean).join(" · ")}`
      : "";
    return {
      id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      prompt,
      answer: normalized
    };
  }

  if (!prompt) return { error: "Enter a writing prompt first." };
  const tip = document.getElementById(`stepExTip-${sid}`)?.value.trim() || "";
  return {
    id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    type,
    prompt,
    answer: tip
  };
}

function renderStepCardHeaderHtml(step, idx) {
  const label = getBuilderStepLabel(step.kind);
  const sid = escapeHtml(step.id);
  const total = draftLessonSteps.length;
  return `
    <div class="step-card-header">
      <div class="step-card-header-left">
        <span class="step-drag-handle" title="Drag to change step order" aria-label="Drag to reorder step">⋮⋮ Drag</span>
        <span class="duo-step-badge ${step.kind}" style="margin-bottom:0;">Step ${idx + 1} · ${escapeHtml(label)}</span>
      </div>
      <div class="step-card-actions">
        <button type="button" class="btn-xs btn-xs-neutral" data-move-step-up="${sid}" ${idx === 0 ? "disabled" : ""} title="Move step up">↑</button>
        <button type="button" class="btn-xs btn-xs-neutral" data-move-step-down="${sid}" ${idx === total - 1 ? "disabled" : ""} title="Move step down">↓</button>
        <button type="button" class="btn-xs btn-xs-primary" data-duplicate-step="${sid}" title="Duplicate this step">⧉ Duplicate Step</button>
        <button type="button" class="btn-xs btn-xs-danger" data-remove-step="${sid}" title="Remove this step">✕ Remove Step</button>
      </div>
    </div>
  `;
}

function renderLessonBuilderSteps() {
  const host = document.getElementById("lessonBuilderStepsHost");
  if (!host) return;

  if (draftLessonSteps.length === 0) {
    host.innerHTML = `
      <div class="duo-builder-step" style="text-align:center;border-style:dashed;color:#64748b;">
        <strong>No lesson steps yet</strong>
        <div style="font-size:12.5px;margin-top:4px;">Use the "+ Add Step to Lesson" buttons below to add Rules &amp; Form, Examples + Video, or Interactive Exercises.</div>
      </div>
    `;
    updateDuoBuilderProgress();
    return;
  }

  const exTypes = [
    "Multiple Choice",
    "Fill in the Blank",
    "Word Scramble",
    "Match Pairs",
    "Flashcard Flip",
    "Speaking Task",
    "Writing Prompt"
  ];

  host.innerHTML = draftLessonSteps.map((step, idx) => {
    const sid = escapeHtml(step.id);
    const headerHtml = renderStepCardHeaderHtml(step, idx);

    if (step.kind === "rules") {
      return `
        <div class="duo-builder-step is-rules" draggable="true" data-builder-step-id="${sid}">
          ${headerHtml}
          <div class="duo-prompt-row" style="margin-bottom:12px;">
            <div class="duo-mascot-avatar" aria-hidden="true">${renderDuoMascotSvg("idle")}</div>
            <div class="duo-speech-bubble">
              <div style="font-weight:850;font-size:15.5px;color:#1e293b;">Write the Rules &amp; Form</div>
              <div style="font-size:12.5px;color:#64748b;margin-top:2px;">Appears as Step ${idx + 1} inside the Lesson Player. Drag the handle above to change step order.</div>
            </div>
          </div>

          <div class="admin-field-group" style="margin-bottom:10px;">
            <label for="stepFormula-${sid}">Form / Pattern Structure</label>
            <input type="text" id="stepFormula-${sid}" data-step-formula="${sid}" class="admin-input" value="${escapeHtml(step.rulesFormula || "")}" placeholder="e.g. Subject + am / is / are + verb-ing (happening now)" style="background:#f8fbff;border-color:#bae6fd;font-weight:700;">
          </div>
          <div class="admin-field-group" style="margin-bottom:0;">
            <label for="stepRules-${sid}">Rules Breakdown</label>
            <textarea id="stepRules-${sid}" data-step-rules="${sid}" class="admin-input" rows="3" placeholder="Explain when &amp; how to use this form, key signal words, or common exceptions..." style="background:#f8fbff;border-color:#bae6fd;">${escapeHtml(step.rulesText || "")}</textarea>
          </div>
        </div>
      `;
    }

    if (step.kind === "examples") {
      const examples = Array.isArray(step.examples) ? step.examples : [];
      const examplesHtml = examples.length === 0
        ? `<div style="font-size:12px;color:var(--admin-muted);padding:10px 12px;border:1.5px dashed #ddd6fe;border-radius:12px;background:#faf5ff;">Empty example slot — add example sentences below before uploading your explanation video.</div>`
        : examples.map((exm, eIdx) => `
            <div class="duo-example-item">
              <div style="display:flex;align-items:flex-start;gap:10px;min-width:0;">
                <span class="duo-example-num">${eIdx + 1}</span>
                <div style="min-width:0;">
                  <div class="duo-example-sentence">${escapeHtml(exm.sentence)}</div>
                  ${exm.note ? `<div class="duo-example-note">${escapeHtml(exm.note)}</div>` : ""}
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                <button type="button" class="btn-xs btn-xs-neutral" data-step-dup-example="${sid}:${eIdx}" title="Duplicate example">Duplicate</button>
                <button type="button" class="btn-xs btn-xs-danger" data-step-remove-example="${sid}:${eIdx}">Remove</button>
              </div>
            </div>
          `).join("");

      const videoPreviewHtml = step.video ? renderLessonVideoHtml(step.video) : "";
      const videoStatusStyle = step.videoStatus ? "display:block;" : "display:none;";

      return `
        <div class="duo-builder-step is-examples" draggable="true" data-builder-step-id="${sid}">
          ${headerHtml}
          <div class="duo-prompt-row" style="margin-bottom:12px;">
            <div class="duo-mascot-avatar" aria-hidden="true">${renderDuoMascotSvg("idle")}</div>
            <div class="duo-speech-bubble">
              <div style="font-weight:850;font-size:15.5px;color:#1e293b;">Add Examples &amp; Upload Your Video Explaining Them</div>
              <div style="font-size:12.5px;color:#64748b;margin-top:2px;">Learners read these examples and watch your explanation video as Step ${idx + 1}.</div>
            </div>
          </div>

          <div class="duo-example-list" data-step-examples-list="${sid}">${examplesHtml}</div>

          <div style="display:grid;grid-template-columns:1.4fr 1fr auto;gap:8px;align-items:end;margin-bottom:12px;">
            <div>
              <label for="stepExSentence-${sid}" style="font-size:11.5px;color:var(--admin-muted);display:block;margin-bottom:3px;font-weight:700;">Example Sentence</label>
              <input type="text" id="stepExSentence-${sid}" class="admin-input" placeholder="e.g. She is preparing the quarterly report right now.">
            </div>
            <div>
              <label for="stepExNote-${sid}" style="font-size:11.5px;color:var(--admin-muted);display:block;margin-bottom:3px;font-weight:700;">Quick Note (Optional)</label>
              <input type="text" id="stepExNote-${sid}" class="admin-input" placeholder="e.g. Temporary action happening now">
            </div>
            <button type="button" class="duo-audio-btn" data-step-add-example="${sid}" style="height:40px;color:#7e22ce;border-color:#ddd6fe;">+ Add Example</button>
          </div>

          <div class="genius-video-upload-box" data-step-video-dropzone="${sid}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <label for="stepVideoInput-${sid}" style="font-weight:750;font-size:13.5px;color:#1d4ed8;margin:0;">🎬 Video Explaining Rules &amp; Examples (MP4 / WebM / MOV or Link)</label>
              <button type="button" class="btn-xs btn-xs-neutral" data-step-clear-video="${sid}" ${step.video ? "" : "hidden"}>Remove video</button>
            </div>
            <p style="font-size:12px;color:var(--admin-muted);margin:0 0 8px 0;">Upload a video from your computer or paste a video link explaining the examples above.</p>
            <div class="genius-video-upload-inputs">
              <input type="file" id="stepVideoInput-${sid}" data-step-video-input="${sid}" class="admin-input" accept="video/mp4,video/webm,video/quicktime,video/*" style="padding:6px;background:#fff;">
              <input type="url" id="stepVideoUrl-${sid}" data-step-video-url="${sid}" value="${escapeHtml(step.videoUrlInput || "")}" class="admin-input" placeholder="Or paste YouTube / Vimeo / MP4 URL...">
            </div>
            <div data-step-video-status="${sid}" style="font-size:12px;color:#1d4ed8;margin-top:6px;font-weight:600;${videoStatusStyle}">${escapeHtml(step.videoStatus || "")}</div>
            <div data-step-video-preview="${sid}" style="margin-top:10px;${step.video ? "display:block;" : "display:none;"}">${videoPreviewHtml}</div>
          </div>
        </div>
      `;
    }

    // step.kind === "exercises"
    const exercises = Array.isArray(step.exercises) ? step.exercises : [];
    const activeType = step.activeType || "Multiple Choice";
    const exListHtml = exercises.length === 0
      ? `<div style="font-size:12px;color:var(--admin-muted);padding:10px 12px;border:1.5px dashed #bbf7d0;border-radius:12px;background:#f0fdf4;">No exercises added yet — use the template cards below to build activities.</div>`
      : exercises.map((ex, eIdx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#fff;border:2px solid #e5e5e5;border-bottom:4px solid #cecece;border-radius:12px;font-size:12.5px;">
            <div style="min-width:0;">
              <span class="badge-pill sent" style="margin-right:6px;">${escapeHtml(ex.type)}</span>
              <span class="genius-xp-pill" style="margin-right:6px;">+35 XP</span>
              <strong>${eIdx + 1}. ${escapeHtml(ex.prompt)}</strong>
              ${ex.answer ? `<div style="color:var(--admin-muted);font-size:12px;margin-top:3px;">${escapeHtml(ex.answer)}</div>` : ""}
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button type="button" class="btn-xs btn-xs-neutral" data-step-dup-ex="${sid}:${eIdx}" title="Duplicate exercise">Duplicate</button>
              <button type="button" class="btn-xs btn-xs-danger" data-step-remove-ex="${sid}:${eIdx}">Remove</button>
            </div>
          </div>
        `).join("");

    return `
      <div class="duo-builder-step is-exercises" draggable="true" data-builder-step-id="${sid}">
        ${headerHtml}
        <div class="duo-prompt-row" style="margin-bottom:12px;">
          <div class="duo-mascot-avatar" aria-hidden="true">${renderDuoMascotSvg("happy")}</div>
          <div class="duo-speech-bubble">
            <div style="font-weight:850;font-size:15.5px;color:#1e293b;">Build Interactive Exercises (+35 XP each)</div>
            <div style="font-size:12.5px;color:#64748b;margin-top:2px;">Choose an activity style below and fill the empty template cards for Step ${idx + 1}.</div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;" data-step-exercises-list="${sid}">${exListHtml}</div>

        <div class="duo-type-pills" role="tablist" aria-label="Exercise type">
          ${exTypes.map(t => `<button type="button" class="duo-type-pill ${activeType === t ? "is-active" : ""}" data-step-ex-type="${sid}:${escapeHtml(t)}">${escapeHtml(t)}</button>`).join("")}
        </div>

        <div id="stepExTemplate-${sid}" style="background:#f8fafc;border:2px dashed #cbd5e1;border-radius:14px;padding:14px;">
          ${renderExerciseTemplateInputsHtml(step.id, activeType)}
        </div>

        <div style="display:flex;justify-content:flex-end;margin-top:10px;">
          <button type="button" class="duo-audio-btn" data-step-add-ex="${sid}" style="color:#2e7000;border-color:#a5ed6e;background:#f0fdf4;">+ Add Exercise to Step</button>
        </div>
      </div>
    `;
  }).join("");

  updateDuoBuilderProgress();
}

function resetNewLessonBuilderTemplate() {
  draftLessonSteps = [
    createEmptyBuilderStep("rules"),
    createEmptyBuilderStep("examples"),
    createEmptyBuilderStep("exercises")
  ];
  draftLessonAttachment = null;
  draftPreviewState = { pageIdx: 0, zoomed: false };

  const form = document.getElementById("formNewLesson");
  if (form) form.reset();

  const previewEl = document.getElementById("newLessonFilePreview");
  const statusEl = document.getElementById("newLessonOcrStatus");
  const fileEl = document.getElementById("newLessonFileInput");
  const clearBtn = document.getElementById("btnClearLessonImport");

  if (previewEl) { previewEl.innerHTML = ""; previewEl.style.display = "none"; }
  if (statusEl) { statusEl.textContent = ""; statusEl.style.display = "none"; }
  if (fileEl) fileEl.value = "";
  if (clearBtn) clearBtn.hidden = true;

  renderLessonBuilderSteps();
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
        notes: "",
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
  } else if (Array.isArray(item.customSteps) && item.customSteps.length > 0) {
    let attachmentConsumed = false;
    let stepNum = 0;
    item.customSteps.forEach((cStep) => {
      if (cStep.kind === "rules") {
        if ((cStep.rulesFormula || "").trim() || (cStep.rulesText || "").trim()) {
          stepNum += 1;
          steps.push({
            kind: "rules",
            badge: `Step ${stepNum} · Rules & Form · ${item.level || "B1"}`,
            title: item.title,
            rulesFormula: cStep.rulesFormula || "",
            rulesText: cStep.rulesText || ""
          });
        }
      } else if (cStep.kind === "examples") {
        const examples = Array.isArray(cStep.examples) ? cStep.examples : [];
        const useAtt = !attachmentConsumed && item.attachment ? item.attachment : null;
        if (examples.length > 0 || cStep.video || useAtt) {
          if (useAtt) attachmentConsumed = true;
          stepNum += 1;
          steps.push({
            kind: "examples",
            badge: `Step ${stepNum} · Examples & Video · ${item.duration || "45 min"}`,
            title: item.title,
            examples,
            video: cStep.video || null,
            attachment: useAtt
          });
        }
      } else if (cStep.kind === "exercises") {
        (cStep.exercises || []).forEach((ex) => {
          stepNum += 1;
          steps.push({
            kind: "exercise",
            badge: `Step ${stepNum} · ${ex.type}`,
            ex
          });
        });
      }
    });
    if (item.attachment && !attachmentConsumed) {
      steps.unshift({
        kind: "module",
        badge: `Lesson Material · ${item.level || "B1"}`,
        title: item.title,
        notes: "",
        attachment: item.attachment,
        video: null
      });
    }
    if (steps.length === 0) {
      steps.push({
        kind: "module",
        badge: `Lesson · ${item.duration || "45 min"} · ${item.level || "B1"}`,
        title: item.title,
        notes: "",
        attachment: item.attachment || null,
        video: item.video || null
      });
    }
  } else {
    const hasRules = Boolean((item.rulesFormula || "").trim() || (item.rulesText || "").trim());
    const examples = Array.isArray(item.examples) ? item.examples : [];
    const hasExamples = examples.length > 0;

    if (hasRules || hasExamples) {
      if (hasRules) {
        steps.push({
          kind: "rules",
          badge: `Step 1 · Rules & Form · ${item.level || "B1"}`,
          title: item.title,
          rulesFormula: item.rulesFormula || "",
          rulesText: item.rulesText || ""
        });
      }
      if (hasExamples || item.video || item.attachment) {
        steps.push({
          kind: "examples",
          badge: `${hasRules ? "Step 2" : "Step 1"} · Examples & Video · ${item.duration || "45 min"}`,
          title: item.title,
          examples,
          video: item.video || null,
          attachment: item.attachment || null
        });
      }
    } else {
      steps.push({
        kind: "module",
        badge: `Lesson · ${item.duration || "45 min"} · ${item.level || "B1"}`,
        title: item.title,
        notes: "",
        attachment: item.attachment || null,
        video: item.video || null
      });
    }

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
  if (step.kind === "rules") {
    return [step.title, step.rulesFormula, step.rulesText].filter(Boolean).join(". ").trim();
  }
  if (step.kind === "examples") {
    const exmText = (step.examples || []).map(x => x.sentence).filter(Boolean).join(". ");
    return exmText || `${step.title || ""}`.trim();
  }
  if (step.kind === "module") {
    return `${step.title || ""}`.trim();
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
    // Re-queue missed graded step once at the end for spaced review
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

  if (step.kind === "rules") {
    const mood = playerState.stepCompleted ? "happy" : "idle";
    stage.innerHTML = `
      <div class="genius-stage-card">
        <div class="genius-stage-kicker" style="background:#ddf4ff;color:#0284c7;">📘 ${escapeHtml(step.badge)}</div>
        <div class="duo-prompt-row">
          <div class="duo-mascot-avatar">${renderDuoMascotSvg(mood)}</div>
          <div class="duo-speech-bubble">
            <h3 class="genius-stage-title" style="margin-bottom:4px;">${escapeHtml(step.title)} · Rules &amp; Form</h3>
            ${audioText ? `
              <div class="duo-audio-toolbar">
                <button type="button" class="duo-audio-btn" data-duo-speak="normal">🔊 Listen</button>
                <button type="button" class="duo-audio-btn" data-duo-speak="slow">🐢 Slow</button>
              </div>
            ` : ""}
          </div>
        </div>
        ${step.rulesFormula ? `<div class="duo-formula-pill">🧩 ${escapeHtml(step.rulesFormula)}</div>` : ""}
        ${step.rulesText ? `<div class="duo-rule-card">${escapeHtml(step.rulesText)}</div>` : ""}
        <div class="duo-bottom-bar ${playerState.stepCompleted ? "is-correct" : ""}">
          ${playerState.stepCompleted ? `
            <div class="duo-feedback-badge-row">
              <div class="duo-feedback-circle">✓</div>
              <div>
                <div style="font-weight:850;font-size:16px;">Rules Mastered! +25 XP</div>
                <div style="font-size:13px;opacity:0.9;">Next up: examples &amp; explanation video.</div>
              </div>
            </div>
            <button type="button" class="duo-btn-green" data-player-nav="next">${isLast ? "Finish & View Score 🏆" : "Continue to Examples →"}</button>
          ` : `
            <button type="button" class="duo-btn-ghost" data-player-nav="prev" ${idx === 0 ? "disabled" : ""}>← Previous</button>
            <button type="button" class="duo-btn-green" id="btnCompleteModuleStep">Got the Rules! +25 XP →</button>
          `}
        </div>
      </div>
    `;
    return;
  }

  if (step.kind === "examples") {
    const mood = playerState.stepCompleted ? "happy" : "idle";
    const videoHtml = step.video ? renderLessonVideoHtml(step.video) : "";
    const materialHtml = step.attachment
      ? renderFaithfulMaterialHtml(step.attachment, {
          viewerKey: "player",
          pageIdx: playerState.materialPageIdx,
          zoomed: playerState.materialZoomed
        })
      : "";
    const examplesHtml = (step.examples || []).length
      ? `
        <div class="duo-example-list">
          ${step.examples.map((exm, i) => `
            <div class="duo-example-item">
              <div style="display:flex;align-items:flex-start;gap:10px;min-width:0;">
                <span class="duo-example-num">${i + 1}</span>
                <div style="min-width:0;">
                  <div class="duo-example-sentence">${escapeHtml(exm.sentence)}</div>
                  ${exm.note ? `<div class="duo-example-note">${escapeHtml(exm.note)}</div>` : ""}
                </div>
              </div>
              <button type="button" class="duo-audio-btn" data-duo-speak-text="${escapeHtml(exm.sentence)}" title="Listen to example">🔊</button>
            </div>
          `).join("")}
        </div>
      `
      : "";

    stage.innerHTML = `
      <div class="genius-stage-card">
        <div class="genius-stage-kicker" style="background:#f3e8ff;color:#7e22ce;">💡 ${escapeHtml(step.badge)}</div>
        <div class="duo-prompt-row">
          <div class="duo-mascot-avatar">${renderDuoMascotSvg(mood)}</div>
          <div class="duo-speech-bubble">
            <h3 class="genius-stage-title" style="margin-bottom:4px;">${escapeHtml(step.title)} · Examples &amp; Video</h3>
            ${audioText ? `
              <div class="duo-audio-toolbar">
                <button type="button" class="duo-audio-btn" data-duo-speak="normal">🔊 Listen All</button>
                <button type="button" class="duo-audio-btn" data-duo-speak="slow">🐢 Slow</button>
              </div>
            ` : ""}
          </div>
        </div>
        ${examplesHtml}
        ${videoHtml}
        ${materialHtml}
        <div class="duo-bottom-bar ${playerState.stepCompleted ? "is-correct" : ""}">
          ${playerState.stepCompleted ? `
            <div class="duo-feedback-badge-row">
              <div class="duo-feedback-circle">✓</div>
              <div>
                <div style="font-weight:850;font-size:16px;">Examples Reviewed! +25 XP</div>
                <div style="font-size:13px;opacity:0.9;">Time to test your skills with interactive challenges!</div>
              </div>
            </div>
            <button type="button" class="duo-btn-green" data-player-nav="next">${isLast ? "Finish & View Score 🏆" : "Start Exercises →"}</button>
          ` : `
            <button type="button" class="duo-btn-ghost" data-player-nav="prev" ${idx === 0 ? "disabled" : ""}>← Previous</button>
            <button type="button" class="duo-btn-green" id="btnCompleteModuleStep">Got It! +25 XP →</button>
          `}
        </div>
      </div>
    `;
    return;
  }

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
      <td style="font-weight:650;color:var(--admin-primary);">${escapeHtml(c.custNo)}</td>
      <td style="font-weight:600;">${escapeHtml(c.name)}</td>
      <td>${escapeHtml(c.email)}</td>
      <td>${escapeHtml(c.phone || "—")}</td>
      <td>${escapeHtml(c.city || "—")}</td>
      <td><span class="badge-pill ${(c.status||"").toLowerCase() === "active" ? "confirmed" : "overdue"}">${escapeHtml(c.status || "Active")}</span></td>
      <td>
        <div class="table-actions-cell">
          <button type="button" class="btn-xs btn-xs-neutral" data-action="prefill-student-login" data-name="${escapeHtml(c.name || "")}" data-email="${escapeHtml(c.email || "")}" data-phone="${escapeHtml(c.phone || "")}">Set Login</button>
          <button type="button" class="btn-xs btn-xs-primary" data-action="edit-customer" data-custno="${escapeHtml(c.custNo)}">Edit</button>
          <button type="button" class="btn-xs btn-xs-danger" data-action="delete-customer" data-custno="${escapeHtml(c.custNo)}">Delete</button>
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
  const slots = Array.isArray(APP_STATE.class_slots) ? APP_STATE.class_slots : [];
  if (!slots.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--admin-muted);padding:20px;">No class slots configured yet. Click + Add Class to create one.</td></tr>`;
    return;
  }
  tbody.innerHTML = slots.map((slot, idx) => `
    <tr>
      <td style="font-weight: 600;">${escapeHtml(slot.program)}</td>
      <td>${escapeHtml(slot.starts)}</td>
      <td>${escapeHtml(slot.ends)}</td>
      <td>${escapeHtml(slot.capacity)}</td>
      <td><span class="badge-pill ${slot.status === 'Active' ? 'confirmed' : 'overdue'}">${escapeHtml(slot.status)}</span></td>
      <td>
        <button type="button" class="btn-xs btn-danger" data-action="delete-class-slot" data-index="${idx}">Delete</button>
      </td>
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
    // 1. Delete Session (Admin only)
    const btnDelSession = e.target.closest('[data-action="delete-session"]');
    if (btnDelSession) {
      e.stopPropagation();
      if (isTeacherMode()) return;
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

    // 1b. Delete Class Slot
    const btnDelSlot = e.target.closest('[data-action="delete-class-slot"]');
    if (btnDelSlot) {
      e.stopPropagation();
      const idx = Number(btnDelSlot.dataset.index);
      if (Number.isInteger(idx) && Array.isArray(APP_STATE.class_slots) && APP_STATE.class_slots[idx]) {
        const removed = APP_STATE.class_slots.splice(idx, 1)[0];
        saveWorkspaceState();
        renderClassSlots();
        showToast(`Class slot "${removed.program}" deleted!`, "success");
      }
      return;
    }

    // 2. Approve Session (Admin only)
    const btnApproveSession = e.target.closest('[data-action="approve-session"]');
    if (btnApproveSession) {
      e.stopPropagation();
      if (isTeacherMode()) return;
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

    // 3. Click Session Card to Edit (Admin only)
    const sessionCard = e.target.closest('[data-session-click]');
    if (sessionCard && !e.target.closest('.kronos-card-actions')) {
      if (isTeacherMode()) return;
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
        populateSessionTeacherSelects();
        const editTeacherSel = document.getElementById("editSessionTeacher");
        if (editTeacherSel) {
          const targetVal = session.teacherEmail || session.teacher || "Chihab";
          const matchedOption = Array.from(editTeacherSel.options).find(
            opt => opt.value.toLowerCase() === String(targetVal).toLowerCase() ||
                   (opt.dataset.teacherName || "").toLowerCase() === String(session.teacher || "").toLowerCase()
          );
          if (matchedOption) {
            editTeacherSel.value = matchedOption.value;
          } else {
            editTeacherSel.value = "Chihab";
          }
        }
        document.getElementById("editSessionStatus").value = session.status;
        openModal("modalEditSession");
      }
      return;
    }

    // 4. Quick Add Session to specific date (Admin only)
    const btnAddDate = e.target.closest('[data-add-to-date]');
    if (btnAddDate) {
      if (isTeacherMode()) return;
      const dateVal = btnAddDate.dataset.addToDate;
      if (dateVal < TODAY_ISO) {
        showToast("Cannot book sessions on past dates. Booking is disabled.", "error");
        return;
      }
      populateSessionTeacherSelects();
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
        resetNewLessonBuilderTemplate();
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

  // Genius: Sub-tabs, Filters, Course Library, Interactive Player & Dispatches
  const lessonSearchEl = document.getElementById("geniusLessonSearch");
  if (lessonSearchEl) {
    lessonSearchEl.addEventListener("input", (e) => {
      geniusSearchQuery = e.target.value.trim();
      renderGenius();
    });
  }

  const btnGeniusCourseLibrary = document.getElementById("btnGeniusCourseLibrary");
  if (btnGeniusCourseLibrary) {
    btnGeniusCourseLibrary.addEventListener("click", () => {
      switchGeniusTab("courses");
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
        showToast("Create or select a lesson or choose a course from the Course Library to play.", "error");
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
        showToast("Select a course from the Course Library first.", "error");
        return;
      }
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

    // Player keyboard shortcuts (1-4 to pick MC option, Enter to Check/Continue) when Player is active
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

  const btnRestoreCoreLibrary = document.getElementById("btnRestoreCoreLibrary");
  if (btnRestoreCoreLibrary) {
    btnRestoreCoreLibrary.addEventListener("click", () => {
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

    // Builder Step Controls: Move, Duplicate, Remove, Add Step, Examples, Exercises
    const addStepBtn = e.target.closest("[data-add-builder-step]");
    if (addStepBtn) {
      const kind = addStepBtn.dataset.addBuilderStep || "rules";
      draftLessonSteps.push(createEmptyBuilderStep(kind));
      renderLessonBuilderSteps();
      showToast(`Added new ${getBuilderStepLabel(kind)} step.`, "success");
      return;
    }

    const dupStepBtn = e.target.closest("[data-duplicate-step]");
    if (dupStepBtn) {
      const sid = dupStepBtn.dataset.duplicateStep;
      const idx = draftLessonSteps.findIndex(s => s.id === sid);
      if (idx !== -1) {
        const clone = JSON.parse(JSON.stringify(draftLessonSteps[idx]));
        clone.id = nextBuilderStepId();
        if (Array.isArray(clone.examples)) {
          clone.examples = clone.examples.map((exm, i) => ({
            ...exm,
            id: `exm-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`
          }));
        }
        if (Array.isArray(clone.exercises)) {
          clone.exercises = clone.exercises.map((ex, i) => ({
            ...ex,
            id: `lex-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`
          }));
        }
        draftLessonSteps.splice(idx + 1, 0, clone);
        renderLessonBuilderSteps();
        showToast(`Step ${idx + 1} duplicated!`, "success");
      }
      return;
    }

    const rmStepBtn = e.target.closest("[data-remove-step]");
    if (rmStepBtn) {
      const sid = rmStepBtn.dataset.removeStep;
      const idx = draftLessonSteps.findIndex(s => s.id === sid);
      if (idx !== -1) {
        draftLessonSteps.splice(idx, 1);
        renderLessonBuilderSteps();
        showToast("Step removed.", "success");
      }
      return;
    }

    const moveUpBtn = e.target.closest("[data-move-step-up]");
    if (moveUpBtn) {
      const sid = moveUpBtn.dataset.moveStepUp;
      const idx = draftLessonSteps.findIndex(s => s.id === sid);
      if (idx > 0) {
        [draftLessonSteps[idx - 1], draftLessonSteps[idx]] = [draftLessonSteps[idx], draftLessonSteps[idx - 1]];
        renderLessonBuilderSteps();
      }
      return;
    }

    const moveDownBtn = e.target.closest("[data-move-step-down]");
    if (moveDownBtn) {
      const sid = moveDownBtn.dataset.moveStepDown;
      const idx = draftLessonSteps.findIndex(s => s.id === sid);
      if (idx !== -1 && idx < draftLessonSteps.length - 1) {
        [draftLessonSteps[idx], draftLessonSteps[idx + 1]] = [draftLessonSteps[idx + 1], draftLessonSteps[idx]];
        renderLessonBuilderSteps();
      }
      return;
    }

    const addStepExampleBtn = e.target.closest("[data-step-add-example]");
    if (addStepExampleBtn) {
      const sid = addStepExampleBtn.dataset.stepAddExample;
      const step = draftLessonSteps.find(s => s.id === sid);
      const sentenceEl = document.getElementById(`stepExSentence-${sid}`);
      const noteEl = document.getElementById(`stepExNote-${sid}`);
      const sentence = sentenceEl?.value.trim() || "";
      if (!sentence) {
        showToast("Enter an example sentence first.", "error");
        return;
      }
      if (step) {
        step.examples = step.examples || [];
        step.examples.push({
          id: `exm-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          sentence,
          note: noteEl?.value.trim() || ""
        });
        renderLessonBuilderSteps();
      }
      return;
    }

    const dupStepExampleBtn = e.target.closest("[data-step-dup-example]");
    if (dupStepExampleBtn) {
      const [sid, rawIdx] = dupStepExampleBtn.dataset.stepDupExample.split(":");
      const idx = parseInt(rawIdx, 10);
      const step = draftLessonSteps.find(s => s.id === sid);
      if (step && Array.isArray(step.examples) && !Number.isNaN(idx) && step.examples[idx]) {
        const clone = { ...step.examples[idx], id: `exm-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` };
        step.examples.splice(idx + 1, 0, clone);
        renderLessonBuilderSteps();
      }
      return;
    }

    const rmStepExampleBtn = e.target.closest("[data-step-remove-example]");
    if (rmStepExampleBtn) {
      const [sid, rawIdx] = rmStepExampleBtn.dataset.stepRemoveExample.split(":");
      const idx = parseInt(rawIdx, 10);
      const step = draftLessonSteps.find(s => s.id === sid);
      if (step && Array.isArray(step.examples) && !Number.isNaN(idx)) {
        step.examples.splice(idx, 1);
        renderLessonBuilderSteps();
      }
      return;
    }

    const clearStepVideoBtn = e.target.closest("[data-step-clear-video]");
    if (clearStepVideoBtn) {
      const sid = clearStepVideoBtn.dataset.stepClearVideo;
      const step = draftLessonSteps.find(s => s.id === sid);
      if (step) {
        step.video = null;
        step.videoUrlInput = "";
        step.videoStatus = "";
        renderLessonBuilderSteps();
      }
      return;
    }

    const stepExTypePill = e.target.closest("[data-step-ex-type]");
    if (stepExTypePill) {
      const colonIdx = stepExTypePill.dataset.stepExType.indexOf(":");
      const sid = stepExTypePill.dataset.stepExType.slice(0, colonIdx);
      const type = stepExTypePill.dataset.stepExType.slice(colonIdx + 1);
      const step = draftLessonSteps.find(s => s.id === sid);
      if (step) {
        step.activeType = type;
        const tplHost = document.getElementById(`stepExTemplate-${sid}`);
        if (tplHost) {
          tplHost.innerHTML = renderExerciseTemplateInputsHtml(sid, type);
          const stepEl = tplHost.closest("[data-builder-step-id]");
          if (stepEl) {
            stepEl.querySelectorAll("[data-step-ex-type]").forEach(btn => {
              btn.classList.toggle("is-active", btn.dataset.stepExType === `${sid}:${type}`);
            });
          }
        }
      }
      return;
    }

    const stepMcPickBtn = e.target.closest("[data-step-mc-pick]");
    if (stepMcPickBtn) {
      const [sid, letter] = stepMcPickBtn.dataset.stepMcPick.split(":");
      const hiddenCorrect = document.getElementById(`stepExMcCorrect-${sid}`);
      if (hiddenCorrect) hiddenCorrect.value = letter;
      document.querySelectorAll(`[data-step-mc-row^="${sid}:"]`).forEach(row => {
        row.classList.toggle("is-correct-choice", row.dataset.stepMcRow === `${sid}:${letter}`);
      });
      return;
    }

    const addStepExBtn = e.target.closest("[data-step-add-ex]");
    if (addStepExBtn) {
      const sid = addStepExBtn.dataset.stepAddEx;
      const step = draftLessonSteps.find(s => s.id === sid);
      if (!step) return;
      const built = buildExerciseFromStepTemplate(step);
      if (built.error) {
        showToast(built.error, "error");
        return;
      }
      step.exercises = step.exercises || [];
      step.exercises.push(built);
      renderLessonBuilderSteps();
      return;
    }

    const dupStepExBtn = e.target.closest("[data-step-dup-ex]");
    if (dupStepExBtn) {
      const [sid, rawIdx] = dupStepExBtn.dataset.stepDupEx.split(":");
      const idx = parseInt(rawIdx, 10);
      const step = draftLessonSteps.find(s => s.id === sid);
      if (step && Array.isArray(step.exercises) && !Number.isNaN(idx) && step.exercises[idx]) {
        const clone = { ...step.exercises[idx], id: `lex-${Date.now()}-${Math.random().toString(36).slice(2, 5)}` };
        step.exercises.splice(idx + 1, 0, clone);
        renderLessonBuilderSteps();
      }
      return;
    }

    const rmStepExBtn = e.target.closest("[data-step-remove-ex]");
    if (rmStepExBtn) {
      const [sid, rawIdx] = rmStepExBtn.dataset.stepRemoveEx.split(":");
      const idx = parseInt(rawIdx, 10);
      const step = draftLessonSteps.find(s => s.id === sid);
      if (step && Array.isArray(step.exercises) && !Number.isNaN(idx)) {
        step.exercises.splice(idx, 1);
        renderLessonBuilderSteps();
      }
      return;
    }

    // Audio Speak
    const speakTextBtn = e.target.closest("[data-duo-speak-text]");
    if (speakTextBtn) {
      duoSpeakText(speakTextBtn.dataset.duoSpeakText, 1.0);
      return;
    }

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
        const curStep = playerState.steps[playerState.currentIndex];
        const xpAmt = curStep && curStep.kind === "module" ? 50 : 25;
        playerState.stepCompleted = true;
        awardPlayerXp(xpAmt, false, true);
        playerState.feedback = {
          ok: true,
          message: `${curStep?.kind === "rules" ? "Rules mastered!" : (curStep?.kind === "examples" ? "Examples reviewed!" : "Module completed!")} +${xpAmt} XP earned.`
        };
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

    // Unified CHECK button for Multiple Choice, Fill in the Blank & Word Scramble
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
        format: selectedGeniusLesson?.format || "3-Stage Interactive Lesson",
        notes: "",
        rulesFormula: selectedGeniusLesson?.rulesFormula || "",
        rulesText: selectedGeniusLesson?.rulesText || "",
        examples: selectedGeniusLesson?.examples ? JSON.parse(JSON.stringify(selectedGeniusLesson.examples)) : [],
        customSteps: selectedGeniusLesson?.customSteps ? JSON.parse(JSON.stringify(selectedGeniusLesson.customSteps)) : null,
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

  // Course Library dispatch handler
  const btnSendWholeCourse = document.getElementById("btnSendWholeCourse");
  if (btnSendWholeCourse) {
    btnSendWholeCourse.addEventListener("click", () => {
      if (!selectedGeniusCourse) {
        showToast("Select a course from the Course Library first.", "error");
        return;
      }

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
      ? `<h4 style="margin:12px 0 6px;">Modules</h4><ul style="padding-left:18px;margin:0;">${d.lessons.map(l => `<li><strong>${escapeHtml(l.title)}</strong> (${escapeHtml(l.duration || "45 min")})</li>`).join("")}</ul>`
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
    const hasCustomSteps = Array.isArray(d.customSteps) && d.customSteps.length > 0;
    const customStepsHtml = hasCustomSteps
      ? d.customSteps.map((s, idx) => {
          if (s.kind === "rules" && ((s.rulesFormula || "").trim() || (s.rulesText || "").trim())) {
            return `<div style="margin-top:12px;"><h4 style="margin:0 0 6px;">Step ${idx + 1} · Rules &amp; Form</h4>${s.rulesFormula ? `<div class="duo-formula-pill">🧩 ${escapeHtml(s.rulesFormula)}</div>` : ""}${s.rulesText ? `<div class="duo-rule-card">${escapeHtml(s.rulesText)}</div>` : ""}</div>`;
          }
          if (s.kind === "examples" && ((s.examples || []).length || s.video)) {
            const exmList = (s.examples || []).map((exm, i) => `<div class="duo-example-item"><div style="display:flex;align-items:flex-start;gap:10px;"><span class="duo-example-num">${i + 1}</span><div><div class="duo-example-sentence">${escapeHtml(exm.sentence)}</div>${exm.note ? `<div class="duo-example-note">${escapeHtml(exm.note)}</div>` : ""}</div></div></div>`).join("");
            return `<div style="margin-top:12px;"><h4 style="margin:0 0 6px;">Step ${idx + 1} · Examples &amp; Video</h4>${exmList ? `<div class="duo-example-list">${exmList}</div>` : ""}${s.video ? renderLessonVideoHtml(s.video) : ""}</div>`;
          }
          if (s.kind === "exercises" && (s.exercises || []).length) {
            return `<div style="margin-top:12px;"><h4 style="margin:0 0 6px;">Step ${idx + 1} · Interactive Activities</h4><ol style="padding-left:18px;margin:0;">${s.exercises.map(ex => `<li><span class="badge-pill sent">${escapeHtml(ex.type)}</span> <strong>${escapeHtml(ex.prompt)}</strong>${ex.answer ? `<div style="color:var(--admin-muted);font-size:12.5px;">Answer/Options: ${escapeHtml(ex.answer)}</div>` : ""}</li>`).join("")}</ol></div>`;
          }
          return "";
        }).join("")
      : "";
    const rulesHtml = !hasCustomSteps && (d.rulesFormula || d.rulesText)
      ? `<div style="margin-top:12px;"><h4 style="margin:0 0 6px;">Step 1 · Rules &amp; Form</h4>${d.rulesFormula ? `<div class="duo-formula-pill">🧩 ${escapeHtml(d.rulesFormula)}</div>` : ""}${d.rulesText ? `<div class="duo-rule-card">${escapeHtml(d.rulesText)}</div>` : ""}</div>`
      : "";
    const examplesHtml = !hasCustomSteps && Array.isArray(d.examples) && d.examples.length
      ? `<div style="margin-top:12px;"><h4 style="margin:0 0 6px;">Step 2 · Examples</h4><div class="duo-example-list">${d.examples.map((exm, i) => `<div class="duo-example-item"><div style="display:flex;align-items:flex-start;gap:10px;"><span class="duo-example-num">${i + 1}</span><div><div class="duo-example-sentence">${escapeHtml(exm.sentence)}</div>${exm.note ? `<div class="duo-example-note">${escapeHtml(exm.note)}</div>` : ""}</div></div></div>`).join("")}</div></div>`
      : "";
    bodyEl.innerHTML = `
      <div><strong>Learner:</strong> ${escapeHtml(d.learner)} · <strong>Level:</strong> ${escapeHtml(d.level || "B1")} · <strong>Due:</strong> ${escapeHtml(d.dueDate || "—")}</div>
      ${d.format ? `<div style="color:var(--admin-muted);margin-top:4px;">Format: ${escapeHtml(d.format)}</div>` : ""}
      ${customStepsHtml}
      ${rulesHtml}
      ${examplesHtml}
      ${!hasCustomSteps ? videoHtml : ""}
      ${attHtml}
      ${lessonsHtml}
      ${!hasCustomSteps ? exHtml : ""}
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

  function getOrCreateExamplesStep(targetStepId = null) {
    if (targetStepId) {
      const found = draftLessonSteps.find(s => s.id === targetStepId && s.kind === "examples");
      if (found) return found;
    }
    let first = draftLessonSteps.find(s => s.kind === "examples");
    if (!first) {
      first = createEmptyBuilderStep("examples");
      draftLessonSteps.push(first);
      renderLessonBuilderSteps();
    }
    return first;
  }

  function updateStepVideoUi(step) {
    if (!step) return;
    const previewEl = document.querySelector(`[data-step-video-preview="${step.id}"]`);
    const statusEl = document.querySelector(`[data-step-video-status="${step.id}"]`);
    const clearBtn = document.querySelector(`[data-step-clear-video="${step.id}"]`);
    if (statusEl) {
      statusEl.textContent = step.videoStatus || "";
      statusEl.style.display = step.videoStatus ? "block" : "none";
    }
    if (previewEl) {
      if (step.video) {
        previewEl.style.display = "block";
        previewEl.innerHTML = renderLessonVideoHtml(step.video);
      } else {
        previewEl.innerHTML = "";
        previewEl.style.display = "none";
      }
    }
    if (clearBtn) clearBtn.hidden = !step.video;
    updateDuoBuilderProgress();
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

  async function handleLessonVideoFile(file, targetStepId = null) {
    if (!file || !file.type.startsWith("video/")) {
      showToast("Please select a valid video file (MP4, WebM, MOV).", "error");
      return;
    }
    const step = getOrCreateExamplesStep(targetStepId);
    const titleEl = document.getElementById("newLessonTitle");
    const urlInput = document.getElementById(`stepVideoUrl-${step.id}`);
    step.videoUrlInput = "";
    if (urlInput) urlInput.value = "";
    if (titleEl && !titleEl.value.trim()) {
      titleEl.value = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    }
    step.videoStatus = `Uploading "${file.name}" (${formatFileSizeMb(file.size)}) into lesson...`;
    updateStepVideoUi(step);

    const mediaId = `vid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    await saveMediaAsset(mediaId, file);
    const blobUrl = resolveMediaValue({ mediaId });
    const durationStr = await probeVideoDuration(blobUrl);

    step.video = {
      kind: "file",
      mediaId,
      name: file.name,
      mime: file.type,
      sizeStr: formatFileSizeMb(file.size),
      durationStr
    };
    step.videoStatus = `Ready! Video "${file.name}"${durationStr ? ` (${durationStr})` : ""} attached to this step.`;
    updateStepVideoUi(step);
  }

  function handleLessonVideoUrl(rawUrl, targetStepId = null) {
    const step = getOrCreateExamplesStep(targetStepId);
    step.videoUrlInput = rawUrl || "";
    const trimmed = String(rawUrl || "").trim();
    const fileInput = document.getElementById(`stepVideoInput-${step.id}`);
    if (!trimmed) {
      if (step.video && step.video.kind === "url") {
        step.video = null;
        step.videoStatus = "";
        updateStepVideoUi(step);
      }
      return;
    }
    const parsed = parseExternalVideoUrl(trimmed);
    if (!parsed) {
      step.videoStatus = "Enter a valid http(s) YouTube, Vimeo, or MP4 video URL.";
      updateStepVideoUi(step);
      return;
    }
    if (fileInput) fileInput.value = "";
    step.video = {
      kind: "url",
      url: trimmed,
      label: parsed.label,
      name: parsed.label
    };
    step.videoStatus = `${parsed.label} linked to this step.`;
    updateStepVideoUi(step);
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
    const formulaEl = document.getElementById("newLessonRulesFormula");
    const rulesEl = document.getElementById("newLessonRulesText");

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
        if (Array.isArray(parsed.customSteps) && parsed.customSteps.length) {
          draftLessonSteps = JSON.parse(JSON.stringify(parsed.customSteps));
        } else {
          const rulesStep = createEmptyBuilderStep("rules");
          rulesStep.rulesFormula = parsed.rulesFormula || "";
          rulesStep.rulesText = parsed.rulesText || "";

          const examplesStep = createEmptyBuilderStep("examples");
          examplesStep.examples = Array.isArray(parsed.examples)
            ? parsed.examples.map((exm, i) => ({
                id: exm.id || `exm-${Date.now()}-${i}`,
                sentence: exm.sentence || "",
                note: exm.note || ""
              })).filter(x => x.sentence)
            : [];
          examplesStep.video = parsed.video || null;

          const exercisesStep = createEmptyBuilderStep("exercises");
          exercisesStep.exercises = Array.isArray(parsed.exercises)
            ? parsed.exercises.map((ex, i) => ({
                id: ex.id || `lex-${Date.now()}-${i}`,
                type: ex.type || "Multiple Choice",
                prompt: ex.prompt || "",
                answer: ex.answer || ""
              }))
            : [];

          draftLessonSteps = [rulesStep, examplesStep, exercisesStep];
        }
        draftLessonAttachment = parsed.attachment || null;
        renderDraftImportPreview();
        renderLessonBuilderSteps();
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

  // Interactive Lesson Builder Steps Host: Live sync, Video Drop, Drag-and-Drop Reorder
  const lessonBuilderStepsHost = document.getElementById("lessonBuilderStepsHost");
  if (lessonBuilderStepsHost) {
    let draggedStepId = null;
    let lastPointerWasControl = false;

    const clearDropIndicators = () => {
      lessonBuilderStepsHost.querySelectorAll("[data-builder-step-id]").forEach(el => {
        el.classList.remove("is-dragging", "is-drop-before", "is-drop-after");
      });
    };

    lessonBuilderStepsHost.addEventListener("pointerdown", (e) => {
      lastPointerWasControl = Boolean(e.target.closest("input, textarea, select, button, a, label, video"));
    });

    lessonBuilderStepsHost.addEventListener("dragstart", (e) => {
      if (lastPointerWasControl) {
        e.preventDefault();
        return;
      }
      const card = e.target.closest("[data-builder-step-id]");
      if (!card) return;
      draggedStepId = card.dataset.builderStepId;
      card.classList.add("is-dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", draggedStepId);
      }
    });

    lessonBuilderStepsHost.addEventListener("dragover", (e) => {
      const dropzone = e.target.closest("[data-step-video-dropzone]");
      if (dropzone && e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files")) {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
        return;
      }
      if (!draggedStepId) return;
      const targetCard = e.target.closest("[data-builder-step-id]");
      if (!targetCard || targetCard.dataset.builderStepId === draggedStepId) return;
      e.preventDefault();
      lessonBuilderStepsHost.querySelectorAll("[data-builder-step-id]").forEach(el => {
        el.classList.remove("is-drop-before", "is-drop-after");
      });
      const rect = targetCard.getBoundingClientRect();
      const placeAfter = e.clientY > rect.top + rect.height / 2;
      targetCard.classList.add(placeAfter ? "is-drop-after" : "is-drop-before");
    });

    lessonBuilderStepsHost.addEventListener("dragleave", (e) => {
      const dropzone = e.target.closest("[data-step-video-dropzone]");
      if (dropzone && !dropzone.contains(e.relatedTarget)) {
        dropzone.classList.remove("is-dragover");
      }
    });

    lessonBuilderStepsHost.addEventListener("drop", (e) => {
      const dropzone = e.target.closest("[data-step-video-dropzone]");
      if (dropzone && e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
        handleLessonVideoFile(e.dataTransfer.files[0], dropzone.dataset.stepVideoDropzone);
        return;
      }
      if (!draggedStepId) return;
      e.preventDefault();
      const targetCard = e.target.closest("[data-builder-step-id]");
      const targetStepId = targetCard?.dataset.builderStepId;
      if (targetCard && targetStepId && targetStepId !== draggedStepId) {
        const fromIdx = draftLessonSteps.findIndex(s => s.id === draggedStepId);
        let toIdx = draftLessonSteps.findIndex(s => s.id === targetStepId);
        if (fromIdx !== -1 && toIdx !== -1) {
          const rect = targetCard.getBoundingClientRect();
          const placeAfter = e.clientY > rect.top + rect.height / 2;
          const [moved] = draftLessonSteps.splice(fromIdx, 1);
          toIdx = draftLessonSteps.findIndex(s => s.id === targetStepId);
          draftLessonSteps.splice(placeAfter ? toIdx + 1 : toIdx, 0, moved);
          renderLessonBuilderSteps();
          showToast("Step order updated.", "success");
        }
      }
      draggedStepId = null;
      clearDropIndicators();
    });

    lessonBuilderStepsHost.addEventListener("dragend", () => {
      draggedStepId = null;
      lastPointerWasControl = false;
      clearDropIndicators();
    });

    lessonBuilderStepsHost.addEventListener("input", (e) => {
      const formulaInput = e.target.closest("[data-step-formula]");
      if (formulaInput) {
        const step = draftLessonSteps.find(s => s.id === formulaInput.dataset.stepFormula);
        if (step) {
          step.rulesFormula = formulaInput.value;
          updateDuoBuilderProgress();
        }
        return;
      }

      const rulesInput = e.target.closest("[data-step-rules]");
      if (rulesInput) {
        const step = draftLessonSteps.find(s => s.id === rulesInput.dataset.stepRules);
        if (step) {
          step.rulesText = rulesInput.value;
          updateDuoBuilderProgress();
        }
        return;
      }

      const vidUrlInput = e.target.closest("[data-step-video-url]");
      if (vidUrlInput) {
        handleLessonVideoUrl(vidUrlInput.value, vidUrlInput.dataset.stepVideoUrl);
        return;
      }

      const scrambleInput = e.target.closest("[data-step-scramble-input]");
      if (scrambleInput) {
        const sid = scrambleInput.dataset.stepScrambleInput;
        const preview = document.getElementById(`stepScramblePreview-${sid}`);
        if (preview) {
          const words = scrambleInput.value.trim().split(/\s+/).filter(Boolean);
          preview.innerHTML = words.length
            ? words.map(w => `<span class="genius-word-chip" style="cursor:default;">${escapeHtml(w)}</span>`).join("")
            : `<span style="font-size:12px;color:#94a3b8;">Type a sentence above to preview interactive tiles...</span>`;
        }
      }
    });

    lessonBuilderStepsHost.addEventListener("change", (e) => {
      const vidInput = e.target.closest("[data-step-video-input]");
      if (vidInput) {
        const file = vidInput.files && vidInput.files[0];
        if (file) handleLessonVideoFile(file, vidInput.dataset.stepVideoInput);
      }
    });
  }

  const titleHudInput = document.getElementById("newLessonTitle");
  if (titleHudInput) {
    titleHudInput.addEventListener("input", updateDuoBuilderProgress);
  }

  const btnResetLessonTemplate = document.getElementById("btnResetLessonTemplate");
  if (btnResetLessonTemplate) {
    btnResetLessonTemplate.addEventListener("click", () => {
      resetNewLessonBuilderTemplate();
      showToast("Empty lesson template reset.", "success");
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
      if (isTeacherMode()) return;
      const student = document.getElementById("sessionStudentName").value.trim();
      const prog = document.getElementById("sessionProgram").value.trim();
      const dateVal = document.getElementById("sessionDate").value;
      const time = document.getElementById("sessionTime").value.trim();
      const teacherSel = document.getElementById("sessionTeacher");
      const selectedOpt = teacherSel?.selectedOptions?.[0];
      const teacher = selectedOpt?.dataset?.teacherName || teacherSel?.value?.trim() || "Chihab";
      const teacherEmail = (selectedOpt?.dataset?.teacherEmail || "").trim().toLowerCase();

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
        teacherEmail: teacherEmail,
        status: "Confirmed",
        date: dateVal
      };

      APP_STATE.kronos_week[dateVal] = APP_STATE.kronos_week[dateVal] || [];
      APP_STATE.kronos_week[dateVal].push(newSession);
      saveWorkspaceState();
      renderCurrentView();
      closeModal("modalBookSession");
      formBookSession.reset();
      populateSessionTeacherSelects();
      showToast(`Session booked for ${student} (${teacher}) on ${dateVal} at ${time}.`, "success");
    });
  }

  // Submit Edit Session
  const formEditSession = document.getElementById("formEditSession");
  if (formEditSession) {
    formEditSession.addEventListener("submit", (e) => {
      e.preventDefault();
      if (isTeacherMode() || !editingSessionContext) return;
      const { id } = editingSessionContext;
      const newDate = document.getElementById("editSessionDate").value;
      const newStudent = document.getElementById("editSessionStudent").value.trim();
      const newProg = document.getElementById("editSessionProgram").value.trim();
      const newTime = document.getElementById("editSessionTime").value.trim();
      const newStatus = document.getElementById("editSessionStatus").value;
      const teacherSel = document.getElementById("editSessionTeacher");
      const selectedOpt = teacherSel?.selectedOptions?.[0];
      const newTeacher = selectedOpt?.dataset?.teacherName || teacherSel?.value?.trim() || "Chihab";
      const newTeacherEmail = (selectedOpt?.dataset?.teacherEmail || "").trim().toLowerCase();

      const found = findSessionAndBucket(id);
      if (found) {
        APP_STATE.kronos_week[found.bucket].splice(found.index, 1);
        const session = found.session;
        session.student = newStudent;
        session.program = newProg;
        session.time = newTime;
        session.status = newStatus;
        session.date = newDate;
        session.teacher = newTeacher;
        session.teacherEmail = newTeacherEmail;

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
      if (isTeacherMode() || !editingSessionContext) return;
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

  // Submit New Lesson (Ordered Custom Steps: Rules/Form, Examples/Video, Exercises)
  const formNewLesson = document.getElementById("formNewLesson");
  if (formNewLesson) {
    formNewLesson.addEventListener("submit", (e) => {
      e.preventDefault();
      const format = document.getElementById("newLessonFormat")?.value || "3-Stage Interactive Lesson";
      const title = document.getElementById("newLessonTitle").value.trim();
      const level = document.getElementById("newLessonLevel").value;
      const prog = document.getElementById("newLessonProgram").value.trim();
      const duration = document.getElementById("newLessonDuration").value.trim();

      const customSteps = JSON.parse(JSON.stringify(draftLessonSteps));
      const firstRules = customSteps.find(s => s.kind === "rules" && ((s.rulesFormula || "").trim() || (s.rulesText || "").trim()));
      const allExamples = [];
      let primaryVideo = null;
      const allExercises = [];

      customSteps.forEach(s => {
        if (s.kind === "examples") {
          if (Array.isArray(s.examples)) allExamples.push(...s.examples);
          if (!primaryVideo && s.video) primaryVideo = s.video;
        } else if (s.kind === "exercises" && Array.isArray(s.exercises)) {
          allExercises.push(...s.exercises);
        }
      });

      const newLesson = {
        id: `les-${Date.now()}`,
        format,
        title,
        level,
        program: prog,
        duration,
        notes: "",
        rulesFormula: firstRules?.rulesFormula?.trim() || "",
        rulesText: firstRules?.rulesText?.trim() || "",
        examples: allExamples,
        customSteps,
        attachment: draftLessonAttachment ? JSON.parse(JSON.stringify(draftLessonAttachment)) : null,
        video: primaryVideo,
        exercises: allExercises
      };

      APP_STATE.genius_lessons.unshift(newLesson);
      selectedGeniusLesson = newLesson;
      saveWorkspaceState();
      renderCurrentView();
      closeModal("modalNewLesson");
      resetNewLessonBuilderTemplate();
      launchInteractivePlayer("lesson", newLesson.id, true);
      showToast(`Lesson "${title}" saved and ready in the Planner!`, "success");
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
      if (HAS_LOCAL_API) {
        await fetch("api/auth/logout", {
          method: "POST",
          credentials: "same-origin",
          headers: { "X-Requested-With": "SPlusWorkspace" }
        }).catch(() => null);
      }
      if (supabase) {
        await supabase.auth.signOut().catch(() => null);
      }
      window.location.replace("admin-login.html");
    });
  }

  setupTeacherManagementEvents();
  setupStudentManagementEvents();
  setupFluencyGradingEvents();
  setupFreeTrialEvents();
  setupIrisEvents();

  const btnAddClassSlot = document.getElementById("btnAddClassSlot");
  const addClassSlotCard = document.getElementById("addClassSlotCard");
  const btnCancelAddClassSlot = document.getElementById("btnCancelAddClassSlot");
  const addClassSlotForm = document.getElementById("addClassSlotForm");

  if (btnAddClassSlot && addClassSlotCard) {
    btnAddClassSlot.addEventListener("click", () => {
      addClassSlotCard.hidden = !addClassSlotCard.hidden;
      if (!addClassSlotCard.hidden) {
        document.getElementById("slotProgramInput")?.focus();
      }
    });
  }
  if (btnCancelAddClassSlot && addClassSlotCard) {
    btnCancelAddClassSlot.addEventListener("click", () => {
      addClassSlotCard.hidden = true;
      addClassSlotForm?.reset();
    });
  }
  if (addClassSlotForm) {
    addClassSlotForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const program = String(document.getElementById("slotProgramInput")?.value || "").trim();
      const starts = String(document.getElementById("slotStartsInput")?.value || "").trim();
      const ends = String(document.getElementById("slotEndsInput")?.value || "").trim();
      const capNum = parseInt(document.getElementById("slotCapacityInput")?.value || "10", 10);
      const status = String(document.getElementById("slotStatusInput")?.value || "Active");

      if (program.length < 2) {
        showToast("Please enter a class or program name.", "error");
        return;
      }
      if (!starts || !ends || ends <= starts) {
        showToast("End time must be after start time.", "error");
        return;
      }
      const capacity = Number.isFinite(capNum) && capNum >= 1 && capNum <= 200 ? capNum : 10;
      if (!Array.isArray(APP_STATE.class_slots)) APP_STATE.class_slots = [];
      APP_STATE.class_slots.push({
        id: `slot-${Date.now()}`,
        program,
        starts,
        ends,
        capacity: status === "Full" ? `${capacity} / ${capacity} (Full)` : `0 / ${capacity}`,
        status
      });
      saveWorkspaceState();
      renderClassSlots();
      addClassSlotForm.reset();
      if (addClassSlotCard) addClassSlotCard.hidden = true;
      showToast(`Class slot "${program}" added!`, "success");
    });
  }
}

function openModal(id) {
  if (isTeacherMode() && id !== "modalLiveClassroomOverlay") return;
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

function populateSessionTeacherSelects() {
  if (isTeacherMode()) return;
  const options = [
    { value: "Chihab", name: "Chihab", email: "", label: "Chihab (Lead Teacher)" }
  ];
  const seen = new Set(["chihab"]);
  (backendTeachers || []).forEach((t) => {
    const email = String(t.email || "").trim().toLowerCase();
    const name = String(t.fullName || "Teacher").trim();
    const key = email || name.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    options.push({
      value: email || name,
      name,
      email,
      label: email ? `${name} (${email})` : name
    });
  });

  ["sessionTeacher", "editSessionTeacher", "ftModalTeacher"].forEach((selectId) => {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    const prev = sel.value;
    const extraPrefix = selectId === "ftModalTeacher"
      ? `<option value="Unassigned">Unassigned</option>`
      : "";
    sel.innerHTML = extraPrefix + options.map((opt) => (
      `<option value="${escapeHtml(opt.value)}" data-teacher-name="${escapeHtml(opt.name)}" data-teacher-email="${escapeHtml(opt.email)}">${escapeHtml(opt.label)}</option>`
    )).join("");
    if (prev && ([...sel.options].some((o) => o.value === prev))) {
      sel.value = prev;
    } else if (selectId === "ftModalTeacher") {
      sel.value = "Unassigned";
    }
  });
}

function renderTeachers() {
  if (isTeacherMode()) return;
  const tbody = document.querySelector('[data-tbody="teachers_list"]');
  if (!tbody) return;

  if (!backendTeachers || backendTeachers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--admin-muted);padding:24px;">No teacher accounts created yet. Use the form on the right to create a restricted teacher account.</td></tr>`;
    return;
  }

  tbody.innerHTML = backendTeachers.map((t) => `
    <tr>
      <td style="font-weight:650;">${escapeHtml(t.fullName || "Teacher")}</td>
      <td>${escapeHtml(t.email || "—")}</td>
      <td>${escapeHtml(t.specialization || "General English")}</td>
      <td><span class="badge-pill sent">Own schedule only · No Era</span></td>
      <td><span class="badge-pill confirmed">${escapeHtml(t.status || "Active")}</span></td>
      <td>
        <div class="table-actions-cell">
          <button type="button" class="btn-xs btn-xs-danger" data-action="delete-teacher" data-id="${escapeHtml(t.id)}" data-source="${escapeHtml(t.source || "local")}">Remove</button>
        </div>
      </td>
    </tr>
  `).join("");
}

async function loadBackendTeachers() {
  if (currentStaffRole !== "admin") return;
  const merged = [];
  const seenEmails = new Set();

  if (supabase && currentSupabaseToken) {
    try {
      const resp = await fetch(`${config.url.replace(/\/$/, "")}/functions/v1/admin-users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: config.publishableKey,
          Authorization: `Bearer ${currentSupabaseToken}`
        },
        body: JSON.stringify({ action: "list-teachers" })
      });
      if (resp.ok) {
        const data = await resp.json();
        (data.teachers || []).forEach((t) => {
          const key = String(t.email || "").toLowerCase();
          if (key) seenEmails.add(key);
          merged.push({ ...t, source: "supabase" });
        });
      }
    } catch {
      // Edge function optional if not deployed yet
    }
  }

  if (HAS_LOCAL_API) {
    try {
      const resp = await fetch("api/admin/teachers", {
        credentials: "same-origin",
        cache: "no-store",
        headers: getStaffRequestHeaders()
      });
      if (resp.ok) {
        const data = await resp.json();
        (data.teachers || []).forEach((t) => {
          const key = String(t.email || "").toLowerCase();
          if (key && seenEmails.has(key)) {
            const existing = merged.find((m) => String(m.email || "").toLowerCase() === key);
            if (existing) existing.localId = t.id;
            return;
          }
          if (key) seenEmails.add(key);
          merged.push({ ...t, source: "local", localId: t.id });
        });
      }
    } catch {
      // Keep available teachers list
    }
  }

  backendTeachers = merged;
  populateSessionTeacherSelects();
  renderTeachers();
}

function setupTeacherManagementEvents() {
  const formCreate = document.getElementById("formCreateTeacher");
  if (formCreate) {
    formCreate.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (currentStaffRole !== "admin") {
        showToast("Only administrators can create teacher accounts.", "error");
        return;
      }

      const fullName = document.getElementById("teacherFullName")?.value.trim() || "";
      const email = document.getElementById("teacherEmail")?.value.trim().toLowerCase() || "";
      const specialization = document.getElementById("teacherSpecialization")?.value.trim() || "";
      const password = document.getElementById("teacherPassword")?.value || "";
      const submitBtn = document.getElementById("btnCreateTeacherSubmit");

      if (fullName.length < 2) {
        showToast("Enter the teacher's full name (at least 2 characters).", "error");
        return;
      }
      if (password.length < 8) {
        showToast("Teacher password must be at least 8 characters.", "error");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      try {
        let created = false;
        let lastError = "";

        if (HAS_LOCAL_API) {
          const resp = await fetch("api/admin/teachers", {
            method: "POST",
            credentials: "same-origin",
            headers: getStaffRequestHeaders({ "Content-Type": "application/json" }),
            body: JSON.stringify({ fullName, email, specialization, password })
          });
          const payload = await resp.json().catch(() => ({}));
          if (!resp.ok) {
            throw new Error(payload?.error || "Could not create teacher account.");
          }
          created = true;
        }

        if (supabase && currentSupabaseToken) {
          const edgeResp = await fetch(`${config.url.replace(/\/$/, "")}/functions/v1/admin-users`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: config.publishableKey,
              Authorization: `Bearer ${currentSupabaseToken}`
            },
            body: JSON.stringify({ action: "create-teacher", fullName, email, specialization, password })
          }).catch(() => null);
          if (edgeResp && edgeResp.ok) {
            created = true;
          } else if (!created && edgeResp) {
            const errPayload = await edgeResp.json().catch(() => ({}));
            lastError = errPayload?.error || "Could not create teacher account.";
          }
        }

        if (!created) {
          throw new Error(lastError || "Teacher creation service is not reachable.");
        }

        formCreate.reset();
        await loadBackendTeachers();
        showToast(`Teacher account created for ${fullName}. Access is limited to their own schedule only.`, "success");
      } catch (err) {
        showToast(err.message || "Failed to create teacher account.", "error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  document.getElementById("btnRefreshTeachers")?.addEventListener("click", () => {
    loadBackendTeachers();
  });

  document.addEventListener("click", async (e) => {
    const delBtn = e.target.closest('[data-action="delete-teacher"]');
    if (!delBtn || currentStaffRole !== "admin") return;
    e.stopPropagation();

    const id = delBtn.dataset.id;
    const source = delBtn.dataset.source || "local";
    const matchedTeacher = (backendTeachers || []).find((t) => String(t.id) === String(id));
    try {
      if (source === "supabase" && supabase && currentSupabaseToken) {
        const resp = await fetch(`${config.url.replace(/\/$/, "")}/functions/v1/admin-users`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: config.publishableKey,
            Authorization: `Bearer ${currentSupabaseToken}`
          },
          body: JSON.stringify({ action: "delete-teacher", userId: id })
        });
        if (!resp.ok) {
          const payload = await resp.json().catch(() => ({}));
          throw new Error(payload?.error || "Could not remove teacher.");
        }
        if (HAS_LOCAL_API && matchedTeacher?.localId) {
          await fetch(`api/admin/teachers/${encodeURIComponent(matchedTeacher.localId)}`, {
            method: "DELETE",
            credentials: "same-origin",
            headers: getStaffRequestHeaders()
          }).catch(() => null);
        }
      } else if (HAS_LOCAL_API) {
        const resp = await fetch(`api/admin/teachers/${encodeURIComponent(id)}`, {
          method: "DELETE",
          credentials: "same-origin",
          headers: getStaffRequestHeaders()
        });
        if (!resp.ok) {
          const payload = await resp.json().catch(() => ({}));
          throw new Error(payload?.error || "Could not remove teacher.");
        }
      }
      await loadBackendTeachers();
      showToast("Teacher account removed.", "success");
    } catch (err) {
      showToast(err.message || "Could not remove teacher.", "error");
    }
  });
}

function renderBackendStudents() {
  if (isTeacherMode()) return;
  const tbody = document.querySelector('[data-tbody="students_list"]');
  if (!tbody) return;

  if (!backendStudents || backendStudents.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--admin-muted);padding:24px;">No student portal login accounts created yet. Students can self-register at Student Login or you can create one on the right.</td></tr>`;
    return;
  }

  tbody.innerHTML = backendStudents.map((s) => `
    <tr>
      <td style="font-weight:650;">${escapeHtml(s.fullName || "Student")}</td>
      <td>${escapeHtml(s.email || "—")}</td>
      <td><span class="badge-pill confirmed">${escapeHtml(s.status || "Active")}</span></td>
      <td>
        <div class="table-actions-cell">
          <button type="button" class="btn-xs btn-xs-neutral" data-action="prefill-student-reset" data-name="${escapeHtml(s.fullName || "")}" data-email="${escapeHtml(s.email || "")}" data-phone="${escapeHtml(s.phone || "")}">Reset Password</button>
          <button type="button" class="btn-xs btn-xs-danger" data-action="delete-student" data-id="${escapeHtml(s.id)}">Remove</button>
        </div>
      </td>
    </tr>
  `).join("");
}

async function loadBackendStudents() {
  if (currentStaffRole !== "admin" || !HAS_LOCAL_API) return;
  try {
    const resp = await fetch("api/admin/students", {
      credentials: "same-origin",
      cache: "no-store",
      headers: getStaffRequestHeaders()
    });
    if (resp.ok) {
      const data = await resp.json();
      backendStudents = Array.isArray(data.students) ? data.students : [];
    }
  } catch {
    // Keep available list if request fails
  }
  renderBackendStudents();
}

function setupStudentManagementEvents() {
  const formCreateStudent = document.getElementById("formCreateStudent");
  if (formCreateStudent) {
    formCreateStudent.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (currentStaffRole !== "admin") {
        showToast("Only administrators can manage student login accounts.", "error");
        return;
      }

      const fullName = document.getElementById("studentAcctFullName")?.value.trim() || "";
      const email = document.getElementById("studentAcctEmail")?.value.trim().toLowerCase() || "";
      const phone = document.getElementById("studentAcctPhone")?.value.trim() || "";
      const password = document.getElementById("studentAcctPassword")?.value || "";
      const submitBtn = document.getElementById("btnCreateStudentSubmit");

      if (fullName.length < 2) {
        showToast("Enter the student's full name (at least 2 characters).", "error");
        return;
      }
      if (password.length < 8) {
        showToast("Student password must be at least 8 characters.", "error");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      try {
        if (!HAS_LOCAL_API) {
          throw new Error("Student account management server is unavailable.");
        }
        const resp = await fetch("api/admin/students", {
          method: "POST",
          credentials: "same-origin",
          headers: getStaffRequestHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({ fullName, email, phone, password })
        });
        const payload = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          throw new Error(payload?.error || "Could not save student login.");
        }
        formCreateStudent.reset();
        await loadBackendStudents();
        showToast(
          payload.updated
            ? `Student password updated for ${fullName} (${email}).`
            : `Student login created for ${fullName} (${email}).`,
          "success"
        );
      } catch (err) {
        showToast(err.message || "Failed to save student login.", "error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  document.getElementById("btnRefreshStudents")?.addEventListener("click", () => {
    loadBackendStudents();
  });

  document.addEventListener("click", async (e) => {
    const prefillBtn = e.target.closest('[data-action="prefill-student-login"], [data-action="prefill-student-reset"]');
    if (prefillBtn && currentStaffRole === "admin") {
      e.stopPropagation();
      const nameInput = document.getElementById("studentAcctFullName");
      const emailInput = document.getElementById("studentAcctEmail");
      const phoneInput = document.getElementById("studentAcctPhone");
      const passInput = document.getElementById("studentAcctPassword");
      if (nameInput) nameInput.value = prefillBtn.dataset.name || "";
      if (emailInput) emailInput.value = prefillBtn.dataset.email || "";
      if (phoneInput) phoneInput.value = prefillBtn.dataset.phone || "";
      document.getElementById("formCreateStudent")?.scrollIntoView({ behavior: "smooth", block: "center" });
      passInput?.focus();
      return;
    }

    const delBtn = e.target.closest('[data-action="delete-student"]');
    if (!delBtn || currentStaffRole !== "admin") return;
    e.stopPropagation();

    const id = delBtn.dataset.id;
    try {
      const resp = await fetch(`api/admin/students/${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "same-origin",
        headers: getStaffRequestHeaders()
      });
      if (!resp.ok) {
        const payload = await resp.json().catch(() => ({}));
        throw new Error(payload?.error || "Could not remove student login.");
      }
      await loadBackendStudents();
      showToast("Student login removed.", "success");
    } catch (err) {
      showToast(err.message || "Could not remove student login.", "error");
    }
  });
}

function getMergedFluencyRoster() {
  const map = new Map();
  const addEntry = (id, fullName, email) => {
    const cleanName = String(fullName || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanName || /group/i.test(cleanName)) return;
    const key = cleanEmail || cleanName.toLowerCase();
    if (!map.has(key)) {
      map.set(key, { id: String(id || ""), fullName: cleanName, email: cleanEmail });
    } else if (id && !map.get(key).id) {
      map.get(key).id = String(id);
    }
  };

  (fluencyStudentRoster || []).forEach((s) => addEntry(s.id, s.fullName, s.email));

  if (isTeacherMode()) {
    Object.values(teacherScopedKronos || {}).flat().forEach((sess) => {
      addEntry("", sess?.student, sess?.email);
    });
  } else {
    (backendStudents || []).forEach((s) => addEntry(s.id, s.fullName, s.email));
    (APP_STATE.customers || []).forEach((c) => addEntry("", c.name, c.email));
    Object.values(APP_STATE.kronos_week || {}).flat().forEach((sess) => {
      addEntry("", sess?.student, sess?.email);
    });
  }

  return [...map.values()].sort((a, b) => a.fullName.localeCompare(b.fullName));
}

function syncFluencyScorePreview() {
  const f = Number(document.getElementById("gradeSpokenFluency")?.value ?? 80);
  const p = Number(document.getElementById("gradePronunciation")?.value ?? 80);
  const v = Number(document.getElementById("gradeVocabulary")?.value ?? 80);
  const c = Number(document.getElementById("gradeConfidence")?.value ?? 80);
  const overall = Math.round((f + p + v + c) / 4);

  const pairs = [
    ["valSpokenFluency", f],
    ["valPronunciation", p],
    ["valVocabulary", v],
    ["valConfidence", c],
    ["gradeOverallPreview", overall]
  ];
  pairs.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = `${Math.round(val)}%`;
  });
}

function resetFluencyGradeForm() {
  const form = document.getElementById("formGradeFluency");
  if (!form) return;
  form.reset();
  const editId = document.getElementById("fluencyEditId");
  const studentId = document.getElementById("fluencyStudentId");
  const heading = document.getElementById("fluencyFormHeading");
  const submitBtn = document.getElementById("btnSubmitFluencyGrade");
  if (editId) editId.value = "";
  if (studentId) studentId.value = "";
  if (heading) heading.textContent = "Grade Student Fluency";
  if (submitBtn) submitBtn.textContent = "Publish Fluency Breakdown";
  ["gradeSpokenFluency", "gradePronunciation", "gradeVocabulary", "gradeConfidence"].forEach((id) => {
    const slider = document.getElementById(id);
    if (slider) slider.value = "80";
  });
  syncFluencyScorePreview();
}

function renderFluencyGradingView() {
  const picker = document.getElementById("fluencyStudentPicker");
  if (picker) {
    const prevVal = picker.value;
    const roster = getMergedFluencyRoster();
    picker.innerHTML = `<option value="">— Choose from roster or enter below —</option>` + roster.map((st) => {
      const label = st.email ? `${st.fullName} (${st.email})` : st.fullName;
      return `<option value="${escapeHtml(`${st.id}||${st.fullName}||${st.email}`)}">${escapeHtml(label)}</option>`;
    }).join("");
    if (prevVal && [...picker.options].some((o) => o.value === prevVal)) {
      picker.value = prevVal;
    }
  }

  const tbody = document.querySelector('[data-tbody="fluency_grades_list"]');
  if (!tbody) return;

  if (!backendFluencyGrades || backendFluencyGrades.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--admin-muted);padding:24px;">No fluency grades published yet. Grade a student on the right to unlock their Fluency Skill Breakdown in the Student Portal.</td></tr>`;
    return;
  }

  tbody.innerHTML = backendFluencyGrades.map((g) => {
    const dateLabel = g.gradedAt ? new Date(g.gradedAt).toLocaleDateString() : "Today";
    const subEmail = g.studentEmail ? `<div style="font-size:11.5px;color:var(--admin-muted);">${escapeHtml(g.studentEmail)}</div>` : "";
    const notesLine = g.teacherNotes ? `<div style="font-size:11.5px;color:#475569;margin-top:3px;">${escapeHtml(g.teacherNotes)}</div>` : "";
    return `
      <tr>
        <td>
          <div style="font-weight:650;">${escapeHtml(g.studentName || "Student")}</div>
          ${subEmail}
        </td>
        <td>
          <div style="font-weight:600;">${escapeHtml(g.sessionTitle || "Live Speaking Evaluation")}</div>
          ${notesLine}
        </td>
        <td style="font-size:12px;line-height:1.55;">
          <div>Fluency: <strong>${escapeHtml(g.spokenFluency)}%</strong> · Clarity: <strong>${escapeHtml(g.pronunciationClarity)}%</strong></div>
          <div>Vocab: <strong>${escapeHtml(g.activeVocabulary)}%</strong> · Confidence: <strong>${escapeHtml(g.liveConfidence)}%</strong></div>
        </td>
        <td><span class="badge-pill confirmed">${escapeHtml(g.overallScore)}%</span></td>
        <td>
          <div style="font-weight:600;font-size:12.5px;">${escapeHtml(g.gradedByName || "Teacher")}</div>
          <div style="font-size:11.5px;color:var(--admin-muted);">${escapeHtml(dateLabel)}</div>
        </td>
        <td>
          <div class="table-actions-cell">
            <button type="button" class="btn-xs btn-xs-neutral" data-action="edit-fluency-grade" data-id="${escapeHtml(g.id)}">Edit</button>
            <button type="button" class="btn-xs btn-xs-danger" data-action="delete-fluency-grade" data-id="${escapeHtml(g.id)}">Remove</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

async function loadStaffFluencyGrades() {
  if (!currentStaffRole || !HAS_LOCAL_API) return;
  try {
    const resp = await fetch("api/staff/fluency-grades", {
      credentials: "same-origin",
      cache: "no-store",
      headers: getStaffRequestHeaders()
    });
    if (resp.ok) {
      const data = await resp.json();
      backendFluencyGrades = Array.isArray(data.grades) ? data.grades : [];
      fluencyStudentRoster = Array.isArray(data.students) ? data.students : [];
    }
  } catch {
    // Keep existing list on temporary error
  }
  renderFluencyGradingView();
}

function setupFluencyGradingEvents() {
  ["gradeSpokenFluency", "gradePronunciation", "gradeVocabulary", "gradeConfidence"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", syncFluencyScorePreview);
  });
  syncFluencyScorePreview();

  const picker = document.getElementById("fluencyStudentPicker");
  picker?.addEventListener("change", () => {
    if (!picker.value) return;
    const [stId = "", stName = "", stEmail = ""] = picker.value.split("||");
    const idEl = document.getElementById("fluencyStudentId");
    const nameEl = document.getElementById("fluencyStudentName");
    const emailEl = document.getElementById("fluencyStudentEmail");
    if (idEl) idEl.value = stId;
    if (nameEl) nameEl.value = stName;
    if (emailEl) emailEl.value = stEmail;
  });

  document.getElementById("btnResetFluencyForm")?.addEventListener("click", () => {
    resetFluencyGradeForm();
  });

  document.getElementById("btnRefreshFluencyGrades")?.addEventListener("click", () => {
    loadStaffFluencyGrades();
  });

  const form = document.getElementById("formGradeFluency");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentStaffRole) return;

    const editId = document.getElementById("fluencyEditId")?.value.trim() || "";
    const studentId = document.getElementById("fluencyStudentId")?.value.trim() || "";
    const studentName = document.getElementById("fluencyStudentName")?.value.trim() || "";
    const studentEmail = document.getElementById("fluencyStudentEmail")?.value.trim().toLowerCase() || "";
    const sessionTitle = document.getElementById("fluencySessionTitle")?.value.trim() || "";
    const teacherNotes = document.getElementById("fluencyTeacherNotes")?.value.trim() || "";

    const spokenFluency = Number(document.getElementById("gradeSpokenFluency")?.value ?? 80);
    const pronunciationClarity = Number(document.getElementById("gradePronunciation")?.value ?? 80);
    const activeVocabulary = Number(document.getElementById("gradeVocabulary")?.value ?? 80);
    const liveConfidence = Number(document.getElementById("gradeConfidence")?.value ?? 80);
    const submitBtn = document.getElementById("btnSubmitFluencyGrade");

    if (studentName.length < 2) {
      showToast("Please enter the student's name (at least 2 characters).", "error");
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      const resp = await fetch("api/staff/fluency-grades", {
        method: "POST",
        credentials: "same-origin",
        headers: getStaffRequestHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          id: editId,
          studentId,
          studentName,
          studentEmail,
          sessionTitle,
          teacherNotes,
          spokenFluency,
          pronunciationClarity,
          activeVocabulary,
          liveConfidence
        })
      });
      const payload = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(payload?.error || "Could not save fluency evaluation.");
      }
      resetFluencyGradeForm();
      await loadStaffFluencyGrades();
      showToast(
        `Fluency Skill Breakdown published for ${studentName} (${payload.grade?.overallScore ?? Math.round((spokenFluency + pronunciationClarity + activeVocabulary + liveConfidence) / 4)}%).`,
        "success"
      );
    } catch (err) {
      showToast(err.message || "Failed to publish fluency breakdown.", "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  document.addEventListener("click", async (e) => {
    const kronosGradeBtn = e.target.closest('[data-action="grade-session-fluency"]');
    if (kronosGradeBtn && currentStaffRole) {
      e.stopPropagation();
      resetFluencyGradeForm();
      const nameEl = document.getElementById("fluencyStudentName");
      const emailEl = document.getElementById("fluencyStudentEmail");
      const sessEl = document.getElementById("fluencySessionTitle");
      if (nameEl) nameEl.value = kronosGradeBtn.dataset.student || "";
      if (emailEl) emailEl.value = kronosGradeBtn.dataset.email || "";
      if (sessEl) sessEl.value = kronosGradeBtn.dataset.session || "";
      switchView("fluency_grading");
      document.getElementById("formGradeFluency")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const editBtn = e.target.closest('[data-action="edit-fluency-grade"]');
    if (editBtn && currentStaffRole) {
      e.stopPropagation();
      const target = (backendFluencyGrades || []).find((g) => String(g.id) === String(editBtn.dataset.id));
      if (!target) return;
      document.getElementById("fluencyEditId").value = target.id || "";
      document.getElementById("fluencyStudentId").value = target.studentId || "";
      document.getElementById("fluencyStudentName").value = target.studentName || "";
      document.getElementById("fluencyStudentEmail").value = target.studentEmail || "";
      document.getElementById("fluencySessionTitle").value = target.sessionTitle || "";
      document.getElementById("fluencyTeacherNotes").value = target.teacherNotes || "";
      document.getElementById("gradeSpokenFluency").value = String(target.spokenFluency ?? 80);
      document.getElementById("gradePronunciation").value = String(target.pronunciationClarity ?? 80);
      document.getElementById("gradeVocabulary").value = String(target.activeVocabulary ?? 80);
      document.getElementById("gradeConfidence").value = String(target.liveConfidence ?? 80);
      const heading = document.getElementById("fluencyFormHeading");
      const submitBtn = document.getElementById("btnSubmitFluencyGrade");
      if (heading) heading.textContent = `Update Grade · ${target.studentName}`;
      if (submitBtn) submitBtn.textContent = "Update Fluency Breakdown";
      syncFluencyScorePreview();
      document.getElementById("formGradeFluency")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const delBtn = e.target.closest('[data-action="delete-fluency-grade"]');
    if (delBtn && currentStaffRole) {
      e.stopPropagation();
      const id = delBtn.dataset.id;
      try {
        const resp = await fetch(`api/staff/fluency-grades/${encodeURIComponent(id)}`, {
          method: "DELETE",
          credentials: "same-origin",
          headers: getStaffRequestHeaders()
        });
        const payload = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          throw new Error(payload?.error || "Could not remove fluency evaluation.");
        }
        await loadStaffFluencyGrades();
        showToast("Fluency evaluation removed.", "success");
      } catch (err) {
        showToast(err.message || "Could not remove fluency evaluation.", "error");
      }
    }
  });
}

function applyTeacherAccessRestrictions(teacherInfo) {
  // Permanently remove all non-schedule / non-live-classroom / non-fluency-grading / non-Iris panels (including Era invoices, Overview, Customers, etc.)
  document.querySelectorAll('[data-admin-panel]:not([data-admin-panel="kronos"]):not([data-admin-panel="live_classroom"]):not([data-admin-panel="fluency_grading"]):not([data-admin-panel="iris"])').forEach((panel) => {
    panel.remove();
  });
  document.querySelectorAll('[data-nav-target]:not([data-nav-target="kronos"]):not([data-nav-target="live_classroom"]):not([data-nav-target="fluency_grading"]):not([data-nav-target="iris"])').forEach((btn) => {
    btn.remove();
  });
  document.querySelectorAll(".admin-nav-group-title").forEach((el) => el.remove());

  const kronosBtn = document.querySelector('[data-nav-target="kronos"]');
  if (kronosBtn) {
    kronosBtn.textContent = "My Schedule";
    kronosBtn.classList.add("active");
  }

  const irisSubtitle = document.getElementById("irisSubtitle");
  if (irisSubtitle) {
    irisSubtitle.textContent = "Internal S+ Academy support guidelines & troubleshooting. Payment and invoice guides are restricted to administrators.";
  }

  // Remove invoice, billing, admin-creation, and session-editing controls/modals from DOM
  [
    "#modalNewInvoice",
    "#modalArabicInvoice",
    "#modalCustomer",
    "#modalNewLesson",
    "#modalBookSession",
    "#modalEditSession",
    "#modalFreeTrial",
    "#modalDispatchPreview",
    "#modalMaterialLightbox",
    '[data-toggle-sample]',
    '[data-modal-open="book_session"]',
    "#btnApproveTimesheet"
  ].forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => el.remove());
  });

  // Scrub financial & admin data from in-memory state
  APP_STATE.era_invoices = [];
  APP_STATE.customers = [];
  APP_STATE.booking_requests = [];
  APP_STATE.student_applications = [];
  APP_STATE.teacher_applications = [];
  APP_STATE.newsletter_subscribers = [];
  APP_STATE.notifications = [];

  document.title = "My Schedule | S+ Academy";
  if (userEmailEl) {
    userEmailEl.textContent = `Teacher · ${teacherInfo?.fullName || teacherInfo?.email || "Account"}`;
  }
}

// ============================================================
// IRIS · CUSTOMER SUPPORT MODULE (ADMIN SIDEBAR)
// ============================================================
const IRIS_PLANNED_SCOPE = {
  payment: {
    audience: "Owner Only",
    description: "How to handle unconfirmed bookings after payment, refund checks, and invoice or receipt questions (owner-only, with Stripe support planned later).",
    note: "Below is the operational summary for your review. Once you're ready, we can add the full step-by-step flowcharts and copy-paste replies."
  },
  scheduling: {
    audience: "Owner & Teachers",
    description: "Helping students reschedule a lesson, handling missed classes, stepping in if a teacher is late, and clearing up time zone mix-ups.",
    note: "Operational summary is ready below. Full step-by-step flowcharts will be added next."
  },
  lessons: {
    audience: "Owner & Teachers",
    description: "Helping students find assigned lessons, adjusting difficulty if a lesson feels too hard or easy, and handling teacher change requests.",
    note: "Operational summary is ready below. Full step-by-step flowcharts will be added later."
  },
  technical: {
    audience: "Owner & Teachers",
    description: "Quick audio, video, and connection troubleshooting during live classes.",
    note: "Operational summary is ready below. Full step-by-step flowcharts will be added later."
  },
  faq: {
    audience: "Internal Draft (Unpublished)",
    description: "20 to 30 short, friendly student questions and answers across Access, Payment, Scheduling, Lessons, and Technical.",
    note: "Kept private here until you ask to publish it for students."
  }
};

function extractIrisPendingGuidelines(overviewMd) {
  const map = {};
  const md = String(overviewMd || "");
  const sectionMatch = md.match(/###\s+5\.\s+Baseline Guidelines[^\n]*\n([\s\S]*?)(?=\n---|$)/i);
  const block = sectionMatch ? sectionMatch[1] : md;
  const chunks = block.split(/\n(?=####\s+)/);
  for (const chunk of chunks) {
    const trimmed = chunk.trim();
    if (!trimmed.startsWith("#### ")) continue;
    const lines = trimmed.split("\n");
    const headerMatch = lines[0].match(/^####\s+([a-z0-9_-]+)\s*·\s*(.+)$/);
    if (!headerMatch) continue;
    const slug = String(headerMatch[1] || "").trim().toLowerCase();
    const heading = String(headerMatch[2] || "").trim();
    const bullets = lines
      .slice(1)
      .map((l) => l.trim())
      .filter((l) => l.startsWith("- "))
      .map((l) => l.replace(/^-\s+/, "").trim());
    if (slug && bullets.length) {
      map[slug] = { heading, bullets };
    }
  }
  return map;
}

function formatIrisInlineText(rawText) {
  let safe = escapeHtml(String(rawText || ""));
  safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  safe = safe.replace(/\*\*/g, "");
  safe = safe.replace(/`([^`]+)`/g, "$1");
  return safe;
}

function parseMermaidFlow(mermaidCode) {
  const lines = String(mermaidCode || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const nodes = new Map();
  const edges = [];

  function registerNode(rawToken) {
    const token = String(rawToken || "").trim();
    if (!token) return null;
    const squareMatch = token.match(/^([A-Za-z0-9_]+)\[([^\]]+)\]$/);
    if (squareMatch) {
      const id = squareMatch[1];
      const label = squareMatch[2].trim();
      const lower = label.toLowerCase();
      let kind = "action";
      if (lower.startsWith("problem:")) kind = "start";
      else if (lower.startsWith("outcome:")) kind = "outcome";
      nodes.set(id, { id, label, kind });
      return id;
    }
    const diamondMatch = token.match(/^([A-Za-z0-9_]+)\{([^}]+)\}$/);
    if (diamondMatch) {
      const id = diamondMatch[1];
      const label = diamondMatch[2].trim();
      nodes.set(id, { id, label, kind: "decision" });
      return id;
    }
    const plainMatch = token.match(/^([A-Za-z0-9_]+)$/);
    if (plainMatch) {
      const id = plainMatch[1];
      if (!nodes.has(id)) {
        nodes.set(id, { id, label: id, kind: "action" });
      }
      return id;
    }
    return null;
  }

  for (const line of lines) {
    if (/^flowchart\b/i.test(line) || /^graph\b/i.test(line)) continue;
    const arrowMatch = line.match(/^(.+?)\s*-->(?:\|([^|]+)\|)?\s*(.+)$/);
    if (!arrowMatch) continue;
    const fromId = registerNode(arrowMatch[1]);
    const edgeLabel = (arrowMatch[2] || "").trim();
    const toId = registerNode(arrowMatch[3]);
    if (fromId && toId) {
      edges.push({ from: fromId, label: edgeLabel, to: toId });
    }
  }

  const nodeList = Array.from(nodes.values());
  const outgoingMap = new Map();
  edges.forEach((edge) => {
    if (!outgoingMap.has(edge.from)) outgoingMap.set(edge.from, []);
    outgoingMap.get(edge.from).push(edge);
  });

  if (nodeList.length > 0 && nodeList[0].kind === "action") {
    nodeList[0].kind = "start";
  }
  nodeList.forEach((node) => {
    if (node.kind === "action" && (!outgoingMap.has(node.id) || outgoingMap.get(node.id).length === 0)) {
      node.kind = "outcome";
    }
  });

  return { nodes, nodeList, outgoingMap };
}

function renderMermaidFlowHtml(mermaidCode, issueTitle) {
  const { nodes, nodeList, outgoingMap } = parseMermaidFlow(mermaidCode);
  if (!nodeList.length) {
    return `<pre>${escapeHtml(mermaidCode)}</pre>`;
  }

  const nodesHtml = nodeList.map((node) => {
    const cls = node.kind === "start"
      ? "is-start"
      : node.kind === "decision"
        ? "is-decision"
        : node.kind === "outcome"
          ? "is-outcome"
          : "";
    const outEdges = outgoingMap.get(node.id) || [];
    const branchesHtml = outEdges.length ? `
      <div class="iris-flow-branches">
        ${outEdges.map((edge) => {
          const targetLabel = nodes.get(edge.to)?.label || edge.to;
          const lowerLbl = edge.label.toLowerCase();
          const badgeClass = lowerLbl === "yes" ? "is-yes" : lowerLbl === "no" ? "is-no" : "is-next";
          const badgeText = edge.label ? edge.label : "Next";
          return `
            <span class="iris-flow-edge">
              <span class="iris-edge-label ${badgeClass}">${escapeHtml(badgeText)}</span>
              <span>&rarr; ${escapeHtml(targetLabel)}</span>
            </span>
          `;
        }).join("")}
      </div>
    ` : "";

    return `
      <div class="iris-flow-node ${cls}">
        <div>${node.kind === "decision" ? "&#9670; " : ""}${escapeHtml(node.label)}</div>
        ${branchesHtml}
      </div>
    `;
  }).join("");

  return `
    <div class="iris-flow-wrap">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
        <strong style="font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;color:#475569;">Decision Flowchart · ${escapeHtml(issueTitle)}</strong>
        <button type="button" class="btn-xs btn-xs-neutral" data-action="copy-iris-mermaid" data-mermaid="${escapeHtml(mermaidCode)}">Copy Mermaid</button>
      </div>
      <div class="iris-flow-list">${nodesHtml}</div>
      <details class="iris-mermaid-details">
        <summary style="cursor:pointer;color:#475569;font-weight:600;">View Mermaid diagram code</summary>
        <pre>${escapeHtml(mermaidCode)}</pre>
      </details>
    </div>
  `;
}

function renderIrisOverviewHtml(overviewGuide) {
  const isTeacher = isTeacherMode();
  const guideCards = (irisGuides || []).filter((g) => g.slug !== "overview");
  const baselineMap = extractIrisPendingGuidelines(overviewGuide?.contentMd || "");

  const indexCardsHtml = guideCards.map((g) => {
    const planned = IRIS_PLANNED_SCOPE[g.slug] || {};
    const baseline = baselineMap[g.slug];
    let audience = g.audience === "admin_only" ? "Owner Only" : "Owner & Teachers";
    let scope = planned.description || "Operational support guide.";
    if (g.slug === "access") {
      audience = "Owner & Teachers";
      scope = "Student login failures, password resets, and missing Zoom / live classroom links.";
    }
    const statusBadge = g.ready
      ? `<span class="badge-pill confirmed">Ready</span>`
      : baseline
        ? `<span class="badge-pill sent">Guideline Ready</span>`
        : `<span class="badge-pill pending">Pending</span>`;

    return `
      <div class="iris-status-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="font-size:15px;color:var(--admin-text);">${escapeHtml(g.title)}</strong>
          ${statusBadge}
        </div>
        <div style="font-size:12px;color:#4338ca;font-weight:650;">Audience: ${escapeHtml(audience)}</div>
        <p style="margin:0;font-size:13px;color:#475569;line-height:1.5;flex:1;">${escapeHtml(scope)}</p>
        <div style="margin-top:4px;">
          <button type="button" class="btn-xs ${g.ready ? "btn-xs-primary" : "btn-xs-neutral"}" data-open-iris-slug="${escapeHtml(g.slug)}">
            ${g.ready ? "Open guide" : "Read guideline"}
          </button>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="iris-notice-banner">
      <strong>Iris Critical Rules (Staff-Only):</strong>
      Iris lives exclusively inside this authenticated staff workspace and must never appear on public or student pages.
      ${isTeacher
        ? "Payment, refund, and invoice guides are restricted strictly to the academy Owner (admin) and hidden from teacher accounts."
        : "Payment, refund, and invoice guides are enforced as Owner-only via server checks and Supabase RLS (teachers and students cannot access them)."}
    </div>

    <div class="iris-status-grid">
      <div class="iris-status-card">
        <strong style="font-size:15px;color:var(--admin-text);">Support Channels &amp; Response Targets</strong>
        <div style="font-size:13px;color:#334155;line-height:1.55;">
          <div><strong>Email:</strong> contact.englishcourse94@gmail.com</div>
          <div><strong>WhatsApp / Phone:</strong> +212 718 613 036</div>
          <div><strong>Standard SLA:</strong> Reply within <strong>24 hours</strong> (prioritize before/during live classes).</div>
          <div><strong>Refund reviews:</strong> 3 business days review, 5–10 business days processing.</div>
        </div>
      </div>

      <div class="iris-status-card">
        <strong style="font-size:15px;color:var(--admin-text);">Iris Guide &amp; Flowchart Standards</strong>
        <div style="font-size:13px;color:#334155;line-height:1.55;">
          <div>1. Mermaid flowchart (6–12 boxes, diamond Yes/No checks) + plain-text steps.</div>
          <div>2. Clear role on every step (<strong>Student</strong>, <strong>Teacher</strong>, or <strong>Owner</strong>).</div>
          <div>3. Reference only existing S+ Academy pages &amp; modules.</div>
          <div>4. Friendly ready-to-send reply strictly under 80 words matching site policies.</div>
        </div>
      </div>
    </div>

    <div class="admin-card" style="padding:18px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
        <h3 style="margin:0;font-size:16px;font-weight:750;">Iris Support Guides</h3>
        <span style="font-size:12.5px;color:var(--admin-muted);">Built one group at a time · Review ready sections first</span>
      </div>
      <div class="iris-status-grid" style="margin-bottom:0;">
        ${indexCardsHtml}
      </div>
    </div>
  `;
}

function renderIrisGuideIssuesHtml(guide) {
  const md = String(guide.contentMd || "").trim();
  const parts = md.split(/\n---\n/);
  const headerPart = parts[0] || "";

  const metaLines = headerPart
    .split("\n")
    .filter((l) => /^\*\*(Scope|Access Level|Support Contact|Target Response Time):\*\*/i.test(l.trim()))
    .map((l) => `<div>${formatIrisInlineText(l.trim())}</div>`)
    .join("");

  const sectionChunks = md.split(/\n(?=##\s+\d+\.)/).slice(1);
  if (!sectionChunks.length) {
    return `<div class="admin-card"><pre style="white-space:pre-wrap;font-family:inherit;margin:0;">${escapeHtml(md)}</pre></div>`;
  }

  const issuesHtml = sectionChunks.map((chunk) => {
    const lines = chunk.trim().split("\n");
    const heading = (lines[0] || "").replace(/^##\s+/, "").trim();

    const handledLine = lines.find((l) => /^\*\*Handled by:\*\*/i.test(l.trim())) || "";
    const featuresLine = lines.find((l) => /^\*\*Platform features used:\*\*/i.test(l.trim())) || "";

    const mermaidMatch = chunk.match(/```mermaid\s*\n([\s\S]*?)```/);
    const mermaidCode = mermaidMatch ? mermaidMatch[1].trim() : "";

    const stepsMatch = chunk.match(/###\s+Plain-Text Steps\s*\n([\s\S]*?)(?=\n###\s+|$)/i);
    const stepsRaw = stepsMatch ? stepsMatch[1].trim() : "";
    const stepItems = [];
    stepsRaw.split("\n").forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      const topMatch = trimmed.match(/^\d+\.\s+(.+)$/);
      if (topMatch) {
        stepItems.push({ text: topMatch[1], subs: [] });
      } else if (trimmed.startsWith("-") && stepItems.length > 0) {
        stepItems[stepItems.length - 1].subs.push(trimmed.replace(/^-\s+/, ""));
      } else if (stepItems.length > 0) {
        stepItems[stepItems.length - 1].text += " " + trimmed;
      }
    });

    const stepsHtml = stepItems.map((item) => {
      const subsHtml = item.subs.length
        ? `<ul style="margin:6px 0 4px;padding-left:18px;">${item.subs.map((s) => `<li>${formatIrisInlineText(s)}</li>`).join("")}</ul>`
        : "";
      return `<li>${formatIrisInlineText(item.text)}${subsHtml}</li>`;
    }).join("");

    const replyMatch = chunk.match(/###\s+Ready-to-Send Reply[^\n]*\n([\s\S]*?)(?=\n---|\n##\s+|$)/i);
    const replyRaw = replyMatch ? replyMatch[1].trim() : "";
    const wordCountMatch = replyRaw.match(/\*\((\d+\s*words)\)\*/i);
    const wordCountLabel = wordCountMatch ? wordCountMatch[1] : "";
    const replyLines = replyRaw
      .split("\n")
      .filter((l) => !/^\*\(\d+\s*words\)\*$/i.test(l.trim()))
      .map((l) => l.replace(/^>\s?/, ""));
    const replyPlainText = replyLines
      .join("\n")
      .replace(/\*\*/g, "")
      .replace(/`/g, "")
      .trim();

    return `
      <article class="iris-issue-card">
        <div class="iris-issue-header">
          <div>
            <h3 class="iris-issue-title">${escapeHtml(heading)}</h3>
            <div class="iris-meta-row">
              ${handledLine ? `<span class="iris-meta-pill">${formatIrisInlineText(handledLine)}</span>` : ""}
              ${featuresLine ? `<span class="iris-meta-pill">${formatIrisInlineText(featuresLine)}</span>` : ""}
            </div>
          </div>
        </div>

        ${mermaidCode ? renderMermaidFlowHtml(mermaidCode, heading) : ""}

        <div class="iris-columns-2">
          <div class="iris-steps-box">
            <h4>Plain-Text Steps</h4>
            <ol>${stepsHtml}</ol>
          </div>

          <div class="iris-reply-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <h4 style="margin:0;">Ready-to-Send Reply ${wordCountLabel ? `<span style="font-weight:500;color:#64748b;">(${escapeHtml(wordCountLabel)})</span>` : ""}</h4>
              <button type="button" class="btn-xs btn-xs-primary" data-action="copy-iris-reply" data-reply="${escapeHtml(replyPlainText)}">Copy Reply</button>
            </div>
            <blockquote class="iris-reply-quote">${formatIrisInlineText(replyPlainText)}</blockquote>
          </div>
        </div>
      </article>
    `;
  }).join("");

  return `
    ${metaLines ? `<div class="iris-notice-banner">${metaLines}</div>` : ""}
    ${issuesHtml}
  `;
}

function renderIrisView() {
  const tabsEl = document.getElementById("irisGuideTabs");
  const mountEl = document.getElementById("irisContentMount");
  if (!tabsEl || !mountEl) return;

  const visibleGuides = (irisGuides || []).filter((g) => {
    if (isTeacherMode() && (g.audience === "admin_only" || g.category === "payment")) {
      return false;
    }
    return true;
  });

  if (!visibleGuides.length) {
    tabsEl.innerHTML = "";
    mountEl.innerHTML = `<div class="admin-card" style="color:var(--admin-muted);">Iris guides are not loaded yet. Click Refresh to reload.</div>`;
    return;
  }

  if (!visibleGuides.some((g) => g.slug === activeIrisSlug)) {
    activeIrisSlug = visibleGuides[0].slug;
  }

  tabsEl.innerHTML = visibleGuides.map((g) => {
    const isActive = g.slug === activeIrisSlug;
    let badgeHtml = "";
    if (g.slug !== "overview") {
      badgeHtml = g.ready
        ? `<span class="iris-tab-badge">Ready</span>`
        : `<span class="iris-tab-badge is-pending">Pending</span>`;
    }
    return `
      <button type="button" class="iris-tab-btn${isActive ? " active" : ""}" role="tab" aria-selected="${isActive ? "true" : "false"}" data-iris-tab="${escapeHtml(g.slug)}">
        <span>${escapeHtml(g.title)}</span>
        ${badgeHtml}
      </button>
    `;
  }).join("");

  const selectedGuide = visibleGuides.find((g) => g.slug === activeIrisSlug) || visibleGuides[0];
  if (selectedGuide.slug === "overview") {
    mountEl.innerHTML = renderIrisOverviewHtml(selectedGuide);
    return;
  }

  if (!selectedGuide.ready) {
    const planned = IRIS_PLANNED_SCOPE[selectedGuide.slug] || {};
    const overviewGuide = visibleGuides.find((g) => g.slug === "overview");
    const baselineMap = extractIrisPendingGuidelines(overviewGuide?.contentMd || "");
    const baseline = baselineMap[selectedGuide.slug];
    const bulletsHtml = baseline && baseline.bullets.length
      ? `
        <div class="iris-steps-box" style="margin-top:14px;">
          <h4>${escapeHtml(baseline.heading || `${selectedGuide.title} · Operational Guideline`)}</h4>
          <ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.6;color:#334155;">
            ${baseline.bullets.map((b) => `<li style="margin-bottom:8px;">${formatIrisInlineText(b)}</li>`).join("")}
          </ul>
        </div>
      `
      : "";
    mountEl.innerHTML = `
      <div class="iris-issue-card">
        <div class="iris-issue-header">
          <div>
            <h3 class="iris-issue-title">Iris · ${escapeHtml(selectedGuide.title)}</h3>
            <div class="iris-meta-row">
              <span class="iris-meta-pill"><strong>Audience:</strong> ${escapeHtml(planned.audience || "Staff")}</span>
              <span class="iris-meta-pill"><strong>Status:</strong> ${baseline ? "Guideline ready · Flowcharts pending" : "Pending review"}</span>
            </div>
          </div>
        </div>
        <p style="margin:0 0 8px;font-size:14px;color:#334155;line-height:1.55;">${escapeHtml(planned.description || "This Iris support group is scheduled in the build order.")}</p>
        <p style="margin:0;font-size:13px;color:#64748b;">${escapeHtml(planned.note || "Pending confirmation to draft full flowcharts.")}</p>
        ${bulletsHtml}
      </div>
    `;
    return;
  }

  mountEl.innerHTML = renderIrisGuideIssuesHtml(selectedGuide);
}

const IRIS_GUIDE_ORDER = ["overview", "access", "payment", "scheduling", "lessons", "technical", "faq"];

function sortIrisGuides(list) {
  return [...list].sort((a, b) => {
    const ai = IRIS_GUIDE_ORDER.indexOf(a.slug);
    const bi = IRIS_GUIDE_ORDER.indexOf(b.slug);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
}

async function loadIrisGuides() {
  if (!currentStaffRole) return;
  let loaded = [];

  if (HAS_LOCAL_API) {
    try {
      const resp = await fetch("api/iris/guides", {
        credentials: "same-origin",
        cache: "no-store",
        headers: getStaffRequestHeaders()
      });
      if (resp.ok) {
        const data = await resp.json();
        if (Array.isArray(data?.guides)) {
          loaded = data.guides;
        }
      }
    } catch {
      // Fallback below if running static without local API
    }
  }

  if (!loaded.length && supabase && currentSupabaseToken) {
    try {
      const { data: rows } = await supabase
        .from("iris_guides")
        .select("slug, title, category, audience, content_md");
      if (Array.isArray(rows) && rows.length > 0) {
        loaded = rows.map((r) => ({
          slug: r.slug,
          title: r.title,
          category: r.category,
          audience: r.audience,
          ready: Boolean(r.content_md && String(r.content_md).trim().length > 0),
          contentMd: r.content_md || ""
        }));
      }
    } catch {
      // Fallback to static docs below if table is empty or migration hasn't been applied yet
    }
  }

  if (!loaded.length) {
    const staticSpecs = [
      { slug: "overview", title: "Overview & Guidelines", category: "guidelines", audience: "staff", path: "docs/iris/README.md" },
      { slug: "access", title: "Access", category: "access", audience: "staff", path: "docs/iris/access.md" }
    ];
    const fetched = await Promise.all(staticSpecs.map(async (spec) => {
      try {
        const resp = await fetch(spec.path, { cache: "no-store" });
        const md = resp.ok ? await resp.text() : "";
        return {
          slug: spec.slug,
          title: spec.title,
          category: spec.category,
          audience: spec.audience,
          ready: md.trim().length > 0,
          contentMd: md
        };
      } catch {
        return { slug: spec.slug, title: spec.title, category: spec.category, audience: spec.audience, ready: false, contentMd: "" };
      }
    }));

    const pendingSpecs = [
      { slug: "payment", title: "Payment", category: "payment", audience: "admin_only" },
      { slug: "scheduling", title: "Scheduling", category: "scheduling", audience: "staff" },
      { slug: "lessons", title: "Lessons", category: "lessons", audience: "staff" },
      { slug: "technical", title: "Technical", category: "technical", audience: "staff" },
      { slug: "faq", title: "Student FAQ (Draft)", category: "faq", audience: "admin_only" }
    ].map((spec) => ({ ...spec, ready: false, contentMd: "" }));

    loaded = [...fetched, ...pendingSpecs];
  }

  if (isTeacherMode()) {
    loaded = loaded.filter((g) => g.audience !== "admin_only" && g.category !== "payment");
  }

  irisGuides = sortIrisGuides(loaded);
  renderIrisView();
}

function setupIrisEvents() {
  const refreshBtn = document.getElementById("btnRefreshIris");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", async () => {
      await loadIrisGuides();
      showToast("Iris support guides refreshed.", "success");
    });
  }

  const irisPanel = document.querySelector('[data-admin-panel="iris"]');
  if (irisPanel) {
    irisPanel.addEventListener("click", async (e) => {
      const tabBtn = e.target.closest("[data-iris-tab]");
      if (tabBtn) {
        activeIrisSlug = tabBtn.dataset.irisTab || "overview";
        renderIrisView();
        return;
      }

      const openSlugBtn = e.target.closest("[data-open-iris-slug]");
      if (openSlugBtn) {
        activeIrisSlug = openSlugBtn.dataset.openIrisSlug || "overview";
        renderIrisView();
        return;
      }

      const copyReplyBtn = e.target.closest('[data-action="copy-iris-reply"]');
      if (copyReplyBtn) {
        const text = copyReplyBtn.dataset.reply || "";
        try {
          await navigator.clipboard.writeText(text);
          showToast("Ready-to-send reply copied to clipboard.", "success");
        } catch {
          showToast("Could not access clipboard. Please copy manually.", "error");
        }
        return;
      }

      const copyMermaidBtn = e.target.closest('[data-action="copy-iris-mermaid"]');
      if (copyMermaidBtn) {
        const code = copyMermaidBtn.dataset.mermaid || "";
        try {
          await navigator.clipboard.writeText(code);
          showToast("Mermaid diagram syntax copied.", "success");
        } catch {
          showToast("Could not access clipboard. Please copy manually.", "error");
        }
      }
    });
  }
}

async function loadTeacherScopedSchedule(supabaseUserId = null) {
  let scoped = {};

  if (HAS_LOCAL_API) {
    try {
      const resp = await fetch("api/teacher/schedule", {
        credentials: "same-origin",
        cache: "no-store",
        headers: getStaffRequestHeaders()
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data?.teacher) {
          currentStaffUser = { ...currentStaffUser, ...data.teacher };
        }
        if (data?.kronos_week && typeof data.kronos_week === "object") {
          scoped = data.kronos_week;
        }
      }
    } catch {
      // Continue to Supabase query if configured
    }
  }

  if (supabase && supabaseUserId) {
    try {
      const { data: rows } = await supabase
        .from("class_sessions")
        .select("id, starts_at, ends_at, meeting_label, status, class_slots(title)")
        .eq("teacher_id", supabaseUserId)
        .order("starts_at", { ascending: true });

      if (Array.isArray(rows)) {
        rows.forEach((row) => {
          const start = row.starts_at ? new Date(row.starts_at) : null;
          if (!start || Number.isNaN(start.getTime())) return;
          const dateISO = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
          const timeStr = `${String(start.getHours()).padStart(2, "0")}:${String(start.getMinutes()).padStart(2, "0")}`;
          scoped[dateISO] = scoped[dateISO] || [];
          if (!scoped[dateISO].some((s) => s.id === row.id)) {
            scoped[dateISO].push({
              id: row.id,
              time: timeStr,
              student: row.meeting_label || "Class Session",
              program: row.class_slots?.title || "English Class",
              teacher: currentStaffUser?.fullName || "Teacher",
              teacherEmail: currentStaffUser?.email || "",
              status: row.status === "scheduled" ? "Confirmed" : String(row.status || "Confirmed"),
              date: dateISO
            });
          }
        });
      }
    } catch {
      // Ignore if class_sessions query is unavailable
    }
  }

  teacherScopedKronos = scoped;
}

function revealWorkspaceShell() {
  document.body.classList.remove("admin-auth-pending");
  const gate = document.getElementById("adminAuthGate");
  if (gate) gate.remove();
}

// Verify Backend Auth & Role before revealing any panel
async function verifyBackendAccess() {
  let resolvedRole = null;
  let resolvedUser = null;
  let supabaseUserId = null;

  if (supabase) {
    try {
      const { data: sessData } = await supabase.auth.getSession();
      const session = sessData?.session || null;
      if (session?.access_token) {
        const { data: userRes } = await supabase.auth.getUser();
        const user = userRes?.user || null;
        if (user) {
          const { data: roleRows } = await supabase
            .from("user_roles")
            .select("role")
            .eq("user_id", user.id);
          const roleSet = new Set((roleRows || []).map((r) => r.role));
          if (roleSet.has("admin")) {
            resolvedRole = "admin";
          } else if (roleSet.has("teacher")) {
            resolvedRole = "teacher";
          } else {
            await supabase.auth.signOut().catch(() => null);
          }

          if (resolvedRole) {
            currentSupabaseToken = session.access_token;
            supabaseUserId = user.id;
            resolvedUser = {
              id: user.id,
              email: String(user.email || "").toLowerCase(),
              fullName: String(user.user_metadata?.full_name || user.email || ""),
              specialization: String(user.user_metadata?.specialization || "")
            };
          }
        }
      }
    } catch (err) {
      console.log("Supabase session check:", err);
    }
  }

  if (!resolvedRole && HAS_LOCAL_API) {
    try {
      const resp = await fetch("api/auth/session", {
        credentials: "same-origin",
        cache: "no-store"
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data?.authenticated && (data.role === "admin" || data.role === "teacher")) {
          resolvedRole = data.role;
          resolvedUser = data.user || null;
        }
      }
    } catch {
      // Handled by redirect below
    }
  }

  if (!resolvedRole) {
    window.location.replace("admin-login.html");
    return false;
  }

  currentStaffRole = resolvedRole;
  currentStaffUser = resolvedUser;

  if (resolvedRole === "teacher") {
    applyTeacherAccessRestrictions(resolvedUser);
    await loadTeacherScopedSchedule(supabaseUserId);
    await Promise.all([loadStaffFluencyGrades(), loadIrisGuides()]);
    switchView("kronos");
    revealWorkspaceShell();
    return true;
  }

  if (userEmailEl) {
    userEmailEl.textContent = resolvedUser?.email || "admin@splusacademy.com";
  }
  await syncAdminScheduleToServer();
  await Promise.all([loadBackendTeachers(), loadBackendStudents(), loadStaffFluencyGrades(), loadAdminFreeTrials(), loadIrisGuides()]);
  switchView(APP_STATE.active_nav || "overview");
  revealWorkspaceShell();
  return true;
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

function getLiveHostDisplayName() {
  if (isTeacherMode()) {
    return `${currentStaffUser?.fullName || "Teacher"} (Teacher)`;
  }
  return currentStaffUser?.fullName ? `${currentStaffUser.fullName}` : "Chihab (Teacher)";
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

  const resolvedHostName = getLiveHostDisplayName();

  if (!window.location.hostname.endsWith(".github.io")) {
    try {
      await fetch("api/live-rooms", {
        method: "POST",
        credentials: "same-origin",
        headers: getStaffRequestHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          code,
          title,
          program,
          hostName: resolvedHostName,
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
    directUrl.searchParams.set("name", resolvedHostName);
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
        isStaffHost: true,
        staffToken: currentSupabaseToken || "",
        name: resolvedHostName,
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
      const resp = await fetch("api/live-rooms", {
        credentials: "same-origin",
        cache: "no-store",
        headers: getStaffRequestHeaders()
      });
      if (resp.ok) {
        const data = await resp.json();
        rooms = Array.isArray(data.rooms) ? data.rooms : [];
      } else {
        rooms = (await window.SPlusLiveClassroom?.fetchLobbyRooms?.()) || [];
      }
    } else {
      rooms = (await window.SPlusLiveClassroom?.fetchLobbyRooms?.()) || [];
    }

    if (isTeacherMode() && currentStaffUser?.email) {
      const myEmail = String(currentStaffUser.email).trim().toLowerCase();
      rooms = rooms.filter((r) => !r.hostEmail || String(r.hostEmail).trim().toLowerCase() === myEmail);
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
        directUrl.searchParams.set("name", getLiveHostDisplayName());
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
          const resp = await fetch(`api/live-rooms/${encodeURIComponent(code)}`, {
            method: "DELETE",
            credentials: "same-origin",
            headers: getStaffRequestHeaders()
          });
          if (!resp.ok) {
            const payload = await resp.json().catch(() => ({}));
            throw new Error(payload?.error || "Could not end classroom.");
          }
        }
        showToast(`Classroom ${code} ended.`, "success");
        renderLiveClassroomView();
      } catch (err) {
        showToast(err.message || "Could not end classroom.", "error");
      }
    }
  });
}

// ============================================================
// FREE TRIALS MANAGEMENT (ADMIN ONLY)
// ============================================================
function getFreeTrialStatusBadgeClass(status) {
  switch (String(status || "").trim()) {
    case "Completed":
      return "trial-done";
    case "Converted":
      return "trial-converted";
    case "Scheduled":
      return "sent";
    case "No-show":
      return "trial-noshow";
    default:
      return "pending";
  }
}

function getFreeTrialStatusLabel(status) {
  if (status === "Completed") return "Did Free Trial";
  if (status === "Converted") return "Did Trial · Converted";
  return status || "Pending";
}

function updateFreeTrialNavAndStats() {
  const trials = Array.isArray(backendFreeTrials) ? backendFreeTrials : [];
  const total = trials.length;
  const didTrial = trials.filter((t) => t.didTrial || t.status === "Completed" || t.status === "Converted").length;
  const scheduled = trials.filter((t) => t.status === "Scheduled").length;
  const pending = trials.filter((t) => t.status === "Pending").length;

  freeTrialStats = { total, completed: didTrial, scheduled, pending };

  const statMap = [
    ["ft_total", total],
    ["ft_completed", didTrial],
    ["ft_scheduled", scheduled],
    ["ft_pending", pending]
  ];
  statMap.forEach(([key, val]) => {
    const el = document.querySelector(`[data-stat="${key}"]`);
    if (el) el.textContent = String(val);
  });

  const navBadge = document.getElementById("navFreeTrialsCount");
  if (navBadge) {
    if (pending > 0) {
      navBadge.textContent = String(pending);
      navBadge.hidden = false;
    } else {
      navBadge.hidden = true;
    }
  }
}

async function loadAdminFreeTrials() {
  if (currentStaffRole !== "admin" || !HAS_LOCAL_API) return;
  try {
    const resp = await fetch("api/admin/free-trials", {
      credentials: "same-origin",
      cache: "no-store",
      headers: getStaffRequestHeaders()
    });
    if (resp.ok) {
      const data = await resp.json().catch(() => ({}));
      backendFreeTrials = Array.isArray(data.trials) ? data.trials : [];
      if (data.stats) freeTrialStats = data.stats;
    }
  } catch {
    // Keep existing list on transient error
  }
  renderFreeTrialsView();
}

function renderFreeTrialsView() {
  if (isTeacherMode()) return;
  updateFreeTrialNavAndStats();

  const tbody = document.querySelector('[data-tbody="free_trials_list"]');
  if (!tbody) return;

  const query = freeTrialSearchQuery.trim().toLowerCase();
  const filtered = (backendFreeTrials || []).filter((t) => {
    if (freeTrialStatusFilter === "DidTrial") {
      if (!(t.didTrial || t.status === "Completed" || t.status === "Converted")) return false;
    } else if (freeTrialStatusFilter !== "all" && t.status !== freeTrialStatusFilter) {
      return false;
    }

    if (!query) return true;
    const haystack = [
      t.reference,
      t.fullName,
      t.email,
      t.phone,
      t.program,
      t.learnerGroup,
      t.estimatedLevel || t.level,
      t.assignedTeacher,
      t.trialNotes,
      t.status
    ].filter(Boolean).join(" ").toLowerCase();
    return haystack.includes(query);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--admin-muted);padding:26px;">${
      backendFreeTrials.length === 0
        ? "No free trial bookings yet. Website requests from Book a Free Trial Lesson appear here automatically."
        : "No free trial entries match this filter or search."
    }</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((t) => {
    const badgeClass = getFreeTrialStatusBadgeClass(t.status);
    const badgeLabel = getFreeTrialStatusLabel(t.status);
    const dateVal = t.scheduledDate || t.preferredDate || "—";
    const timeVal = t.scheduledTime || t.preferredTime || "—";
    const completedText = t.completedAt
      ? `<div class="ft-completed-note">Trial done: ${escapeHtml(new Date(t.completedAt).toLocaleDateString())}</div>`
      : "";
    const repeatBadge = Number(t.previousTrialsCount) > 0
      ? `<div class="ft-repeat-tag">Repeat requester (${escapeHtml(String(Number(t.previousTrialsCount) + 1))}x)</div>`
      : "";
    const goalsLine = t.goals
      ? `<div style="font-size:11.5px;color:#475569;margin-top:3px;">Goal: ${escapeHtml(t.goals)}</div>`
      : "";
    const notesLine = t.trialNotes
      ? `<div style="font-size:11.5px;color:#475569;margin-top:3px;">${escapeHtml(t.trialNotes)}</div>`
      : "";
    const canMarkDone = t.status !== "Completed" && t.status !== "Converted";
    const canConvert = t.status !== "Converted";

    return `
      <tr>
        <td style="font-weight:700;color:var(--admin-primary);white-space:nowrap;">
          <div>${escapeHtml(t.reference || "FT-BOOKING")}</div>
          <div style="font-size:11px;font-weight:500;color:var(--admin-muted);">${escapeHtml(t.createdAt ? new Date(t.createdAt).toLocaleDateString() : "")}</div>
        </td>
        <td>
          <div style="font-weight:650;">${escapeHtml(t.fullName || "Student")}</div>
          <div style="font-size:12px;color:var(--admin-muted);">${escapeHtml(t.phone || "—")}</div>
          ${t.email ? `<div style="font-size:12px;color:var(--admin-muted);">${escapeHtml(t.email)}</div>` : ""}
          ${repeatBadge}
        </td>
        <td>
          <div style="font-weight:600;">${escapeHtml(t.program || "General Trial Assessment")}</div>
          <div style="font-size:12px;color:var(--admin-muted);">${escapeHtml(t.learnerGroup || "Adults")} · ${escapeHtml(t.estimatedLevel || t.level || "Not sure yet")}</div>
          ${goalsLine}
        </td>
        <td style="white-space:nowrap;">
          <div style="font-weight:650;">${escapeHtml(dateVal)}</div>
          <div style="font-size:12px;color:var(--admin-muted);">${escapeHtml(timeVal)}</div>
        </td>
        <td>
          <div style="font-weight:600;">${escapeHtml(t.assignedTeacher || "Unassigned")}</div>
          ${notesLine}
          ${completedText}
        </td>
        <td style="white-space:nowrap;">
          <span class="badge-pill ${badgeClass}">${escapeHtml(badgeLabel)}</span>
        </td>
        <td>
          <div class="table-actions-cell">
            ${canMarkDone ? `<button type="button" class="btn-xs btn-xs-success" data-action="ft-mark-completed" data-id="${escapeHtml(t.id)}">Did Trial ✓</button>` : ""}
            <button type="button" class="btn-xs btn-xs-primary" data-action="ft-schedule-kronos" data-id="${escapeHtml(t.id)}">Kronos</button>
            <button type="button" class="btn-xs btn-xs-neutral" data-action="ft-edit" data-id="${escapeHtml(t.id)}">Edit</button>
            ${canConvert ? `<button type="button" class="btn-xs btn-xs-neutral" data-action="ft-mark-converted" data-id="${escapeHtml(t.id)}">Convert</button>` : ""}
            <button type="button" class="btn-xs btn-xs-danger" data-action="ft-delete" data-id="${escapeHtml(t.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function openFreeTrialModal(trial = null) {
  if (isTeacherMode()) return;
  populateSessionTeacherSelects();

  const titleEl = document.getElementById("modalFreeTrialTitle");
  const idEl = document.getElementById("ftModalId");
  const nameEl = document.getElementById("ftModalName");
  const phoneEl = document.getElementById("ftModalPhone");
  const emailEl = document.getElementById("ftModalEmail");
  const groupEl = document.getElementById("ftModalGroup");
  const programEl = document.getElementById("ftModalProgram");
  const levelEl = document.getElementById("ftModalLevel");
  const statusEl = document.getElementById("ftModalStatus");
  const teacherEl = document.getElementById("ftModalTeacher");
  const dateEl = document.getElementById("ftModalDate");
  const timeEl = document.getElementById("ftModalTime");
  const goalsEl = document.getElementById("ftModalGoals");
  const notesEl = document.getElementById("ftModalNotes");
  const submitEl = document.getElementById("btnSaveFreeTrial");

  if (trial) {
    if (titleEl) titleEl.textContent = `Edit Free Trial · ${trial.reference || trial.fullName}`;
    if (idEl) idEl.value = trial.id || "";
    if (nameEl) nameEl.value = trial.fullName || "";
    if (phoneEl) phoneEl.value = trial.phone || "";
    if (emailEl) emailEl.value = trial.email || "";
    const setSelectWithFallback = (sel, val, fallback) => {
      if (!sel) return;
      const resolved = val || fallback;
      if (![...sel.options].some((o) => o.value === resolved)) {
        const opt = document.createElement("option");
        opt.value = resolved;
        opt.textContent = resolved;
        sel.appendChild(opt);
      }
      sel.value = resolved;
    };

    setSelectWithFallback(groupEl, trial.learnerGroup, "Adults");
    setSelectWithFallback(programEl, trial.program, "General Trial Assessment");
    setSelectWithFallback(levelEl, trial.estimatedLevel || trial.level, "Not sure yet");
    if (statusEl) statusEl.value = trial.status || "Pending";
    setSelectWithFallback(teacherEl, trial.assignedTeacher, "Unassigned");
    if (dateEl) dateEl.value = trial.scheduledDate || trial.preferredDate || TODAY_ISO;
    if (timeEl) timeEl.value = trial.scheduledTime || trial.preferredTime || "17:00";
    if (goalsEl) goalsEl.value = trial.goals || "";
    if (notesEl) notesEl.value = trial.trialNotes || "";
    if (submitEl) submitEl.textContent = "Update Free Trial";
  } else {
    if (titleEl) titleEl.textContent = "Log Free Trial Lesson";
    document.getElementById("formFreeTrial")?.reset();
    if (idEl) idEl.value = "";
    if (statusEl) statusEl.value = "Completed";
    if (teacherEl) teacherEl.value = "Chihab";
    if (dateEl) dateEl.value = TODAY_ISO;
    if (timeEl) timeEl.value = "17:00";
    if (submitEl) submitEl.textContent = "Save Free Trial";
  }

  openModal("modalFreeTrial");
}

async function patchFreeTrial(id, payload, successMessage) {
  const resp = await fetch(`api/admin/free-trials/${encodeURIComponent(id)}`, {
    method: "PATCH",
    credentials: "same-origin",
    headers: getStaffRequestHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload)
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data.ok) {
    throw new Error(data.error || "Could not update free trial.");
  }
  await loadAdminFreeTrials();
  if (successMessage) showToast(successMessage, "success");
  return data.trial;
}

async function deleteFreeTrialRecord(id) {
  const resp = await fetch(`api/admin/free-trials/${encodeURIComponent(id)}`, {
    method: "DELETE",
    credentials: "same-origin",
    headers: getStaffRequestHeaders()
  });
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok || !data.ok) {
    throw new Error(data.error || "Could not delete free trial.");
  }
  await loadAdminFreeTrials();
  showToast("Free trial record removed.", "success");
}

async function sendFreeTrialToKronos(trial) {
  const targetDate = /^\d{4}-\d{2}-\d{2}$/.test(trial.scheduledDate || trial.preferredDate || "")
    ? (trial.scheduledDate || trial.preferredDate)
    : TODAY_ISO;
  const targetTime = /^\d{2}:\d{2}$/.test(trial.scheduledTime || trial.preferredTime || "")
    ? (trial.scheduledTime || trial.preferredTime)
    : "17:00";

  const teacherSelVal = trial.assignedTeacher && trial.assignedTeacher !== "Unassigned"
    ? trial.assignedTeacher
    : "Chihab";
  const matchedTeacher = (backendTeachers || []).find((t) =>
    String(t.email || "").toLowerCase() === teacherSelVal.toLowerCase()
    || String(t.fullName || "").toLowerCase() === teacherSelVal.toLowerCase()
  );

  APP_STATE.kronos_week[targetDate] = APP_STATE.kronos_week[targetDate] || [];
  const alreadyIdx = APP_STATE.kronos_week[targetDate].findIndex((s) => s.reference === trial.reference);
  const sessionEntry = {
    id: alreadyIdx !== -1 ? APP_STATE.kronos_week[targetDate][alreadyIdx].id : `sess-trial-${Date.now()}`,
    time: targetTime,
    student: `${trial.fullName} (Free Trial)`,
    program: `Free Trial · ${trial.program || "General Fluency"}`,
    teacher: matchedTeacher ? matchedTeacher.fullName : teacherSelVal,
    teacherEmail: matchedTeacher ? matchedTeacher.email : "",
    status: "Confirmed",
    date: targetDate,
    reference: trial.reference,
    phone: trial.phone || "",
    email: trial.email || ""
  };

  if (alreadyIdx !== -1) {
    APP_STATE.kronos_week[targetDate][alreadyIdx] = sessionEntry;
  } else {
    APP_STATE.kronos_week[targetDate].push(sessionEntry);
  }

  saveWorkspaceState();
  await syncAdminScheduleToServer();
  renderCurrentView();

  await patchFreeTrial(
    trial.id,
    {
      status: trial.status === "Completed" || trial.status === "Converted" ? trial.status : "Scheduled",
      assignedTeacher: sessionEntry.teacher,
      scheduledDate: targetDate,
      scheduledTime: targetTime
    },
    `Free trial ${trial.reference} added to Kronos for ${targetDate} at ${targetTime}.`
  );
}

function setupFreeTrialEvents() {
  document.getElementById("btnRefreshFreeTrials")?.addEventListener("click", () => {
    loadAdminFreeTrials();
  });

  document.getElementById("btnOpenAddFreeTrial")?.addEventListener("click", () => {
    openFreeTrialModal(null);
  });

  document.getElementById("freeTrialsSearch")?.addEventListener("input", (e) => {
    freeTrialSearchQuery = e.target.value || "";
    renderFreeTrialsView();
  });

  document.querySelectorAll("[data-ft-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      freeTrialStatusFilter = btn.dataset.ftFilter || "all";
      document.querySelectorAll("[data-ft-filter]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderFreeTrialsView();
    });
  });

  document.getElementById("formFreeTrial")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (currentStaffRole !== "admin") return;

    const id = document.getElementById("ftModalId")?.value.trim() || "";
    const submitBtn = document.getElementById("btnSaveFreeTrial");
    const payload = {
      fullName: document.getElementById("ftModalName")?.value.trim() || "",
      phone: document.getElementById("ftModalPhone")?.value.trim() || "",
      email: document.getElementById("ftModalEmail")?.value.trim().toLowerCase() || "",
      learnerGroup: document.getElementById("ftModalGroup")?.value || "Adults",
      program: document.getElementById("ftModalProgram")?.value || "General Trial Assessment",
      estimatedLevel: document.getElementById("ftModalLevel")?.value || "Not sure yet",
      status: document.getElementById("ftModalStatus")?.value || "Pending",
      assignedTeacher: document.getElementById("ftModalTeacher")?.value || "Unassigned",
      scheduledDate: document.getElementById("ftModalDate")?.value || "",
      scheduledTime: document.getElementById("ftModalTime")?.value || "",
      goals: document.getElementById("ftModalGoals")?.value.trim() || "",
      trialNotes: document.getElementById("ftModalNotes")?.value.trim() || ""
    };

    if (payload.fullName.length < 2) {
      showToast("Please enter the student's full name.", "error");
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      if (id) {
        await patchFreeTrial(id, payload, `Free trial updated for ${payload.fullName}.`);
      } else {
        const resp = await fetch("api/admin/free-trials", {
          method: "POST",
          credentials: "same-origin",
          headers: getStaffRequestHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            ...payload,
            preferredDate: payload.scheduledDate || TODAY_ISO,
            preferredTime: payload.scheduledTime || "17:00"
          })
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok || !data.ok) {
          throw new Error(data.error || "Could not save free trial.");
        }
        await loadAdminFreeTrials();
        showToast(`Free trial logged for ${payload.fullName} (${data.trial?.reference || "Saved"}).`, "success");
      }
      closeModal("modalFreeTrial");
    } catch (err) {
      showToast(err.message || "Could not save free trial.", "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  document.addEventListener("click", async (e) => {
    if (currentStaffRole !== "admin") return;

    const btnDone = e.target.closest('[data-action="ft-mark-completed"]');
    if (btnDone) {
      e.stopPropagation();
      const id = btnDone.dataset.id;
      const trial = backendFreeTrials.find((t) => String(t.id) === String(id));
      if (!trial) return;
      try {
        await patchFreeTrial(id, { status: "Completed" }, `${trial.fullName} marked as Completed (Did Free Trial).`);
      } catch (err) {
        showToast(err.message || "Could not update trial status.", "error");
      }
      return;
    }

    const btnConvert = e.target.closest('[data-action="ft-mark-converted"]');
    if (btnConvert) {
      e.stopPropagation();
      const id = btnConvert.dataset.id;
      const trial = backendFreeTrials.find((t) => String(t.id) === String(id));
      if (!trial) return;
      try {
        await patchFreeTrial(id, { status: "Converted" }, `${trial.fullName} marked as Converted (Enrolled Student).`);
      } catch (err) {
        showToast(err.message || "Could not convert free trial.", "error");
      }
      return;
    }

    const btnKronos = e.target.closest('[data-action="ft-schedule-kronos"]');
    if (btnKronos) {
      e.stopPropagation();
      const id = btnKronos.dataset.id;
      const trial = backendFreeTrials.find((t) => String(t.id) === String(id));
      if (!trial) return;
      try {
        await sendFreeTrialToKronos(trial);
      } catch (err) {
        showToast(err.message || "Could not schedule free trial to Kronos.", "error");
      }
      return;
    }

    const btnEdit = e.target.closest('[data-action="ft-edit"]');
    if (btnEdit) {
      e.stopPropagation();
      const id = btnEdit.dataset.id;
      const trial = backendFreeTrials.find((t) => String(t.id) === String(id));
      if (trial) openFreeTrialModal(trial);
      return;
    }

    const btnDel = e.target.closest('[data-action="ft-delete"]');
    if (btnDel) {
      e.stopPropagation();
      const id = btnDel.dataset.id;
      try {
        await deleteFreeTrialRecord(id);
      } catch (err) {
        showToast(err.message || "Could not delete free trial.", "error");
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

  const allowed = await verifyBackendAccess();
  if (!allowed) return;

  setTimeout(scrollKronosToToday, 100);
  if (!isTeacherMode()) {
    await hydrateAllMediaAssets();
    renderGenius();
    if (activeGeniusTab === "player" && playerState.steps.length) {
      renderInteractivePlayer();
    }
  }
});
