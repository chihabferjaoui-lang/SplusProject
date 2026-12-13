// Shared lively SVG illustrations & bonus exercise helpers for S+ English Academy

const TRACK_THEMES = {
  Grammar: {
    bg1: "#4f46e5",
    bg2: "#06b6d4",
    badge: "Grammar Blueprint",
    iconPath: "M4 6h16M4 12h10M4 18h14M17 15l3 3-3 3"
  },
  Vocabulary: {
    bg1: "#0d9488",
    bg2: "#10b981",
    badge: "Word Power",
    iconPath: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
  },
  Pronunciation: {
    bg1: "#e11d48",
    bg2: "#f97316",
    badge: "Voice & Rhythm",
    iconPath: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"
  },
  Idioms: {
    bg1: "#d97706",
    bg2: "#eab308",
    badge: "Natural Expressions",
    iconPath: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
  }
};

function escSvg(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function resolveTrackKey(track = "", program = "", title = "") {
  const hay = `${track} ${program} ${title}`.toLowerCase();
  if (hay.includes("pronun") || hay.includes("sound") || hay.includes("stress") || hay.includes("intonation")) return "Pronunciation";
  if (hay.includes("vocab") || hay.includes("lexis") || hay.includes("word")) return "Vocabulary";
  if (hay.includes("idiom") || hay.includes("rhetoric") || hay.includes("expression")) return "Idioms";
  return "Grammar";
}

export function getLessonIllustrationSvg({ track = "", program = "", level = "B1", title = "", compact = false } = {}) {
  const key = resolveTrackKey(track, program, title);
  const t = TRACK_THEMES[key] || TRACK_THEMES.Grammar;
  const uid = `${key}-${level}`.replace(/[^a-zA-Z0-9]/g, "");
  const h = compact ? 74 : 96;
  const shortTitle = escSvg((title || key).slice(0, 44));

  return `
    <svg viewBox="0 0 420 ${h}" width="100%" height="${h}" role="img" aria-label="${escSvg(key)} visual illustration" style="display:block;border-radius:12px;overflow:hidden;">
      <defs>
        <linearGradient id="grad-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${t.bg1}"/>
          <stop offset="100%" stop-color="${t.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="420" height="${h}" fill="url(#grad-${uid})"/>
      <circle cx="380" cy="18" r="46" fill="rgba(255,255,255,0.14)"/>
      <circle cx="335" cy="${h - 8}" r="32" fill="rgba(255,255,255,0.10)"/>
      <rect x="16" y="${Math.round((h - 44) / 2)}" width="44" height="44" rx="12" fill="rgba(255,255,255,0.22)"/>
      <g transform="translate(26, ${Math.round((h - 24) / 2)})" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="${t.iconPath}"/>
      </g>
      <text x="74" y="${compact ? 30 : 38}" fill="rgba(255,255,255,0.88)" font-family="system-ui,-apple-system,sans-serif" font-size="11" font-weight="700" letter-spacing="0.06em">${escSvg(level.toUpperCase())} · ${escSvg(t.badge.toUpperCase())}</text>
      <text x="74" y="${compact ? 51 : 62}" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="${compact ? 14 : 15}" font-weight="700">${shortTitle}</text>
    </svg>
  `.trim();
}

export function buildBonusExerciseForLesson(lesson) {
  const rules = Array.isArray(lesson?.ruleDetails) ? lesson.ruleDetails : [];
  const firstRule = rules[0];
  const exSentence = firstRule?.examples?.[0]?.sentence || "";
  const title = lesson?.title || "this unit";
  return {
    id: `${lesson?.id || "unit"}-bonus`,
    type: "Speaking & Mastery Challenge",
    prompt: exSentence
      ? `Create 2 original sentences using "${title}" (model: "${exSentence}") and say them aloud twice.`
      : `Summarize the key rules of "${title}" in 3 spoken sentences with clear pronunciation.`,
    answer: `Focus on accuracy across all ${rules.length || 4} rules in ${title}.`
  };
}
