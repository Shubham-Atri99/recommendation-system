const GROQ_API_KEY = process.env.GROQ_API_KEY;

export async function getRecommendation({ fullName, qualification, experience, profession, goal }) {
  const apiKeyLoaded = Boolean(GROQ_API_KEY);
  console.log(`GROQ_API_KEY ${apiKeyLoaded ? "loaded" : "not loaded"}`);

  if (apiKeyLoaded) {
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          max_tokens: 512,
          temperature: 0.4,
          messages: [
            {
              role: "system",
              content: "You are an academic advisor. Always respond with valid JSON only. No markdown, no extra text.",
            },
            {
              role: "user",
              content: `You are an expert academic advisor. Review the profile below and recommend exactly one program from this list:
- Certification Program
- DBA (Doctor of Business Administration)
- PhD (Doctor of Philosophy)
- Honorary Doctorate

Profile:
- Name: ${fullName}
- Highest Qualification: ${qualification}
- Years of Experience: ${experience}
- Current Profession: ${profession}
- Career Goal: ${goal}

Decision guidance:
- Honorary Doctorate: choose only for individuals with exceptional, widely recognized achievement, long-standing leadership/impact, and 15+ years of outstanding professional contribution.
- PhD: choose for candidates with a strong research or academic career goal, a master’s-level qualification or higher, and a desire for deep academic/research work.
- DBA: choose for business professionals with 5+ years of experience who are currently in management, leadership, executive, entrepreneurial, corporate, or strategy roles and want applied research, business leadership, strategic impact, or executive career growth.
- Certification Program: choose for early/mid career professionals, skill gaps, career transitions, or those not yet ready for a doctorate-level path.

If the profile shows senior business leadership or a clear business/research application goal with 5+ years of experience, prefer DBA over Certification.

Respond ONLY with valid JSON in this exact format. No markdown, no extra text, no explanation outside JSON:
{
  "program": "<one of the four options exactly>",
  "reason": "<2-3 sentence explanation tailored to this person>",
  "nextSteps": ["<step 1>", "<step 2>", "<step 3>"]
}`,
            },
          ],
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(`Groq API error: ${response.status} — ${errData?.error?.message || "unknown"}`);
      }

      const data = await response.json();
      const raw = data?.choices?.[0]?.message?.content || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);

      const valid = ["Certification Program", "DBA", "PhD", "Honorary Doctorate"];
      if (!valid.includes(parsed.program)) throw new Error("Invalid program from Groq");

      return parsed;
    } catch (err) {
      console.warn("Groq API failed, using rules-based fallback:", err.message);
      return rulesBasedRecommendation({ qualification, experience, profession, goal });
    }
  }

  return rulesBasedRecommendation({ qualification, experience, profession, goal });
}

function rulesBasedRecommendation({ qualification, experience, profession, goal }) {
  const exp = parseInt(experience, 10) || 0;
  const qualLower = qualification.toLowerCase();
  const goalLower = goal.toLowerCase();
  const profLower = profession.toLowerCase();

  const isResearch = ["research", "academia", "professor", "scientist", "phd", "publish"].some(
    (k) => goalLower.includes(k)
  );
  const isBusiness = ["business", "management", "executive", "ceo", "leadership", "mba", "corporate"].some(
    (k) => goalLower.includes(k) || profLower.includes(k)
  );
  const hasMasters = qualLower.includes("master") || qualLower.includes("mba") || qualLower.includes("phd");
  const isHighlyAccomplished = exp >= 12;

  let program, reason, nextSteps;

  if (isHighlyAccomplished && (isBusiness || isResearch)) {
    program = "Honorary Doctorate";
    reason = `With ${exp}+ years of experience and significant professional impact, you are a strong candidate for an Honorary Doctorate. Your career trajectory and achievements reflect the kind of real-world contribution these awards recognise.`;
    nextSteps = [
      "Document your career achievements and impact metrics",
      "Build relationships with universities where your work is relevant",
      "Get formal nominations from professional bodies or industry leaders",
    ];
  } else if (isResearch && hasMasters) {
    program = "PhD";
    reason = `Your academic foundation (${qualification}) combined with a clear research-oriented goal makes a PhD the natural next step. It will give you the depth, credentials, and network to operate at the frontier of your field.`;
    nextSteps = [
      "Identify 3–5 potential PhD supervisors whose research aligns with your goals",
      "Write a strong research proposal outlining your intended contribution",
      "Apply for scholarships (UGC, CSIR, or university fellowships)",
    ];
  } else if (isBusiness && exp >= 5) {
    program = "DBA";
    reason = `As an experienced ${profession} with ${exp}+ years, a DBA bridges applied business leadership with academic rigour. It is designed exactly for practitioners like you who want to drive strategic change using research methods.`;
    nextSteps = [
      "Compare DBA programmes at ISB, IIM Executive, or international schools",
      "Identify a business problem from your industry for your doctoral thesis",
      "Review admissions requirements and GMAT/GRE score expectations",
    ];
  } else {
    program = "Certification Program";
    reason = `Given your current stage as a ${profession}, a targeted Certification Program is the fastest way to build the specific skills your career goal requires. It keeps your momentum going without a long time commitment.`;
    nextSteps = [
      "List 3–5 specific skill gaps between your current role and your goal",
      "Research certifications on Coursera, edX, or NPTEL in those areas",
      "Plan to complete one certification per quarter and showcase it on LinkedIn",
    ];
  }

  return { program, reason, nextSteps };
}