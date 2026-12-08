export function formatRuleList(rawRule) {
  if (Array.isArray(rawRule)) {
    return rawRule
      .map((entry, idx) => {
        if (Array.isArray(entry)) {
          const [label, body] = entry;
          return `${idx + 1}. ${String(label || "").trim()}: ${String(body || "").trim()}`;
        }
        return `${idx + 1}. ${String(entry || "").trim()}`;
      })
      .filter(Boolean)
      .join("\n");
  }
  return String(rawRule || "").trim();
}

const EX_TYPE_MAP = {
  MC: "Multiple Choice",
  FB: "Fill in the Blank",
  WS: "Word Scramble",
  MP: "Match Pairs",
  FF: "Flashcard Flip",
  ST: "Speaking Task",
  WP: "Writing Prompt"
};

export function expandCompactExercise(lessonId, ruleIdx, spec) {
  if (!spec) return null;
  if (!Array.isArray(spec)) return { ...spec, ruleIndex: ruleIdx + 1 };
  const [code, prompt, answer] = spec;
  const type = EX_TYPE_MAP[code] || code || "Multiple Choice";
  const resolvedPrompt = String(prompt || "").trim();
  const resolvedAnswer = code === "WS" && !answer ? resolvedPrompt : String(answer || "").trim();
  return {
    id: `${lessonId}-rq${ruleIdx + 1}`,
    type,
    prompt: resolvedPrompt,
    answer: resolvedAnswer,
    ruleIndex: ruleIdx + 1
  };
}

export function buildRuleDetails(lessonId, rawRules, practiceTuples) {
  if (!Array.isArray(rawRules) || !Array.isArray(practiceTuples)) return null;
  return rawRules.map((entry, idx) => {
    const title = Array.isArray(entry) ? String(entry[0] || `Rule ${idx + 1}`).trim() : `Rule ${idx + 1}`;
    const body = Array.isArray(entry) ? String(entry[1] || "").trim() : String(entry || "").trim();
    const isWarning = /mistake|avoid|watch out|pitfall|common error|trap|never/i.test(title);
    const p = practiceTuples[idx] || [];
    const rawEx1 = p[0];
    const rawEx2 = p[1];
    const rawExercise = p[2];
    const examples = [rawEx1, rawEx2]
      .filter(Boolean)
      .map((exm, eIdx) => {
        const sentence = Array.isArray(exm) ? String(exm[0] || "").trim() : String(exm?.sentence || "").trim();
        const note = Array.isArray(exm) ? String(exm[1] || "").trim() : String(exm?.note || "").trim();
        return {
          id: `${lessonId}-r${idx + 1}-ex${eIdx + 1}`,
          ruleIndex: idx + 1,
          ruleTitle: title,
          sentence,
          note
        };
      });
    const exercise = expandCompactExercise(lessonId, idx, rawExercise);
    if (exercise) {
      exercise.ruleTitle = title;
    }
    return {
      num: idx + 1,
      title,
      body,
      isWarning,
      examples,
      exercise
    };
  });
}

export function buildUnitLessons({
  idPrefix,
  courseId,
  courseTitle,
  level,
  track,
  program,
  duration = "20 min",
  secondActivityType = "Fill in the Blank",
  specs
}) {
  return specs.map((spec) => {
    const [
      unitNumber,
      topicTitle,
      formula,
      rawRule,
      ex1Sentence,
      ex1Note,
      ex2Sentence,
      ex2Note,
      qPrompt,
      qAnswer,
      act2Prompt,
      act2Answer
    ] = spec;
    const padded = String(unitNumber).padStart(3, "0");
    const rulesText = formatRuleList(rawRule);
    const firstRuleLine = rulesText.split(/\r?\n/)[0] || rulesText;
    return {
      id: `${idPrefix}-u${padded}`,
      courseId,
      courseTitle,
      unitNumber,
      title: `Unit ${unitNumber} · ${topicTitle}`,
      level,
      track,
      program,
      duration,
      rulesFormula: formula,
      rulesText,
      notes: `${formula} — ${firstRuleLine}`,
      examples: [
        { id: `${idPrefix}-ex-${padded}-1`, sentence: ex1Sentence, note: ex1Note },
        { id: `${idPrefix}-ex-${padded}-2`, sentence: ex2Sentence, note: ex2Note }
      ],
      exercises: [
        { id: `${idPrefix}-q1-${padded}`, type: "Multiple Choice", prompt: qPrompt, answer: qAnswer },
        { id: `${idPrefix}-q2-${padded}`, type: secondActivityType, prompt: act2Prompt, answer: act2Answer }
      ]
    };
  });
}
