import Anthropic from '@anthropic-ai/sdk';

export const config = { runtime: 'edge' };

export default async function handler(request) {
  if (request.method !== 'POST') return reply({ error: 'Method not allowed' }, 405);

  let data;
  try { data = await request.json(); }
  catch { return reply({ error: 'Invalid JSON' }, 400); }

  for (const f of ['name','title','org','country','publication','media_country','template_label','topics']) {
    if (!data[f]) return reply({ error: `Missing field: ${f}` }, 400);
  }

  const { name, title, org, country, publication, media_country, template_label, topics } = data;
  const num = topics.length;
  const topicsBlock = topics.map((t, i) => `${i + 1}. ${t}`).join('\n');

  const prompt = `You are conducting structured research for a business and investment publication interview.

INTERVIEWEE: ${name}, ${title}, ${org}
TYPE: ${template_label}
COUNTRY IN FOCUS: ${country}
PUBLICATION: ${publication}
TARGET INVESTOR MARKET: ${media_country}

Research each numbered topic below and provide concise, factual notes for each.

DATA QUALITY RULES:
- Prefer data from the last 16 months. Use 2025 figures where available.
- Use exact numbers, percentages, dates, programme names, investment figures.
- Never write "recently" or "several" — always give specific dates and figures.
- Include source URLs after key facts where possible.
- If a fact cannot be verified write N/A for that point.
- Do not copy text from sources — rewrite clearly. No commentary or analysis.
- Write 2–4 sentences per topic.

TOPICS:
${topicsBlock}

Return ONLY a valid JSON object — no markdown, no explanation, no extra text:
{
  "topics": [
    "research notes for topic 1",
    "research notes for topic 2",
    ...${num} entries total...
  ]
}`;

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    });

    let raw = response.content[0].text.trim()
      .replace(/^```(?:json)?\s*/m, '').replace(/\s*```$/m, '');

    let result;
    try {
      result = JSON.parse(raw).topics || [];
    } catch {
      result = raw.split(/\n\d+\.\s+/).map(s => s.trim()).filter(Boolean);
    }

    while (result.length < num) result.push('N/A');
    return reply({ research: result.slice(0, num) });

  } catch (err) {
    const status = err.status === 401 ? 401 : 500;
    return reply({ error: err.message || 'Research generation failed.' }, status);
  }
}

function reply(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
