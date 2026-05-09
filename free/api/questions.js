import Anthropic from '@anthropic-ai/sdk';

export const config = { runtime: 'edge' };

export default async function handler(request) {
  if (request.method !== 'POST') return reply({ error: 'Method not allowed' }, 405);

  let data;
  try { data = await request.json(); }
  catch { return reply({ error: 'Invalid JSON' }, 400); }

  for (const f of ['name','title','org','country','publication','media_country','template_label','topics','s2_questions','research']) {
    if (!data[f]) return reply({ error: `Missing field: ${f}` }, 400);
  }

  const { name, title, org, country, publication, media_country, template_label, topics, s2_questions, research } = data;

  const fill = s => s
    .replace(/\[MEDIA_COUNTRY\]/g, media_country)
    .replace(/\[COUNTRY\]/g, country)
    .replace(/\[ORG\]/g, org)
    .replace(/\[SECTOR\]/g, 'the sector');

  const researchBlock = topics.map((t, i) =>
    `TOPIC ${i + 1} — ${t}:\n${research[i] || 'N/A'}`
  ).join('\n\n');

  const focusesBlock = s2_questions.map((q, i) => `Q${i + 1}: ${fill(q)}`).join('\n');

  const prompt = `Create 8 interview questions for ${publication} — interview with ${name}, ${title}, ${org}.
Goal: emphasise business and investment opportunities in ${country} for the ${media_country} audience.
Interviewee type: ${template_label}

═══ STYLE RULES — follow exactly ═══

STRUCTURE
- Every question = exactly 2 sentences. Format: [Lead-in sentence]. [Question]?
- S1: brief, factual, assertive — one clean fact that directly supports S2.
- S2: direct, meaningful, aligned with the assigned theme. Not generic.
- Do not write long, cluttered, multi-clause questions.

S1 CONSTRUCTION
- Use active, second-person phrasing: "You were appointed…", "You led…", "You oversaw…", "Your company reported…", "Your ministry launched…"
- Q2 and Q3 must begin with "You" or "Your".
- Q1: S1 = appointment fact only (date, role). Do NOT turn Q1 into a company overview.
- Q2: S1 describes what the company/org/ministry does operationally. No numbers in Q2.
- Q3: S1 uses scale data — market share, assets, clients, rankings, users. Always name the sector. Round off all numbers.
- Q4: S1 uses growth data. Round off numbers. Anchor to specific drivers — not vague plans.
- Q9: S1 uses current macroeconomic or investment data (GDP growth, FDI inflows, trade figures).
- Q10: S1 refers to prior career only — never mention the current role or title. S2 asks how those experiences shaped leadership style or strategic outlook.

DATA RULES
- At least 40% of questions must include a fact, number, date, or direct quote.
- Use direct quotes verbatim in quotation marks if present in the research.
- Use specific dates — never "recently", "previously", or "several years ago".
- Do not repeat the same data point across multiple questions.
- Expand abbreviations: write "gross domestic product", "foreign direct investment", "special economic zone" on first use. Exceptions: USD, IMF, WTO, UN.

TONE
- Professional, editorial, business-focused. Not chatty, not flattering.
- No contractions. No "could you" or "can you". No "Additionally" or "In addition".
- No generic phrases like "tell us about" or "can you elaborate".
- Every question must feel natural to ask this specific person given their role.

FORMAT
- No titles, no bullet points, no numbering, no formatting elements.
- Plain text — copy-paste ready for Microsoft Word.
- Separate each question with one blank line.
- Output ONLY the 8 questions. No preamble, no explanation.

═══ SUGGESTED QUESTION FOCUSES — follow in this exact order ═══
${focusesBlock}

═══ RESEARCH ═══
${researchBlock}`;

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    });

    return reply({ questions: response.content[0].text.trim() });

  } catch (err) {
    const status = err.status === 401 ? 401 : 500;
    return reply({ error: err.message || 'Question generation failed.' }, status);
  }
}

function reply(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
