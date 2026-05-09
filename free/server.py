import os
import re
import json
from flask import Flask, request, jsonify, send_from_directory

try:
    import anthropic
except ImportError:
    raise SystemExit("Run: pip3 install anthropic flask")

app = Flask(__name__, static_folder='.', static_url_path='')

# Load .env from this directory or the parent app/ directory
def _load_env():
    for path in [os.path.join(os.path.dirname(__file__), '.env'),
                 os.path.join(os.path.dirname(__file__), '..', 'app', '.env')]:
        if os.path.exists(path):
            with open(path) as f:
                for line in f:
                    line = line.strip()
                    if line and not line.startswith('#') and '=' in line:
                        k, v = line.split('=', 1)
                        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))
            break

_load_env()

MODEL = 'claude-sonnet-4-6'


def _client():
    key = os.environ.get('ANTHROPIC_API_KEY', '')
    if not key:
        raise ValueError('ANTHROPIC_API_KEY is not set. Add it to free/.env or app/.env')
    return anthropic.Anthropic(api_key=key)


def _validate(data, fields):
    for f in fields:
        if not data.get(f):
            return f
    return None


# ── Static files ──────────────────────────────────────────────────────────────

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')


# ── Stage 1: Research ─────────────────────────────────────────────────────────

@app.route('/api/research', methods=['POST'])
def research():
    data = request.get_json() or {}
    missing = _validate(data, ['name', 'title', 'org', 'country', 'publication',
                                'media_country', 'template_label', 'topics'])
    if missing:
        return jsonify({'error': f'Missing field: {missing}'}), 400

    name          = data['name']
    title         = data['title']
    org           = data['org']
    country       = data['country']
    publication   = data['publication']
    media_country = data['media_country']
    tmpl_label    = data['template_label']
    topics        = data['topics']           # list of topic label strings
    num           = len(topics)

    topics_block = '\n'.join(f'{i+1}. {t}' for i, t in enumerate(topics))

    prompt = f"""You are conducting structured research for a business and investment publication interview.

INTERVIEWEE: {name}, {title}, {org}
INTERVIEWEE TYPE: {tmpl_label}
COUNTRY IN FOCUS: {country}
PUBLICATION: {publication}
TARGET INVESTOR MARKET: {media_country}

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
{topics_block}

Return ONLY a valid JSON object — no markdown, no explanation, no extra text:
{{
  "topics": [
    "research notes for topic 1",
    "research notes for topic 2",
    ...topic {num} entries total...
  ]
}}"""

    try:
        client = _client()
        resp = client.messages.create(
            model=MODEL,
            max_tokens=4096,
            messages=[{'role': 'user', 'content': prompt}]
        )
        raw = resp.content[0].text.strip()
        # Strip markdown fences if present
        raw = re.sub(r'^```(?:json)?\s*', '', raw)
        raw = re.sub(r'\s*```$', '', raw)

        parsed = json.loads(raw)
        result = parsed.get('topics', [])

    except (json.JSONDecodeError, KeyError):
        # Fallback: split on numbered headings
        result = re.split(r'\n\d+\.\s+', '\n' + raw)
        result = [s.strip() for s in result if s.strip()]

    # Pad or trim to exactly num entries
    while len(result) < num:
        result.append('N/A')
    result = result[:num]

    return jsonify({'research': result})


# ── Stage 2: Questions ────────────────────────────────────────────────────────

@app.route('/api/questions', methods=['POST'])
def questions():
    data = request.get_json() or {}
    missing = _validate(data, ['name', 'title', 'org', 'country', 'publication',
                                'media_country', 'template_label', 'topics',
                                's2_questions', 'research'])
    if missing:
        return jsonify({'error': f'Missing field: {missing}'}), 400

    name          = data['name']
    title         = data['title']
    org           = data['org']
    country       = data['country']
    publication   = data['publication']
    media_country = data['media_country']
    tmpl_label    = data['template_label']
    topics        = data['topics']
    s2_questions  = data['s2_questions']
    research      = data['research']

    num_q = 8

    # Build research block
    research_block = ''
    for i, (topic, notes) in enumerate(zip(topics, research)):
        research_block += f'TOPIC {i+1} — {topic}:\n{notes or "N/A"}\n\n'

    # Build suggested focuses with placeholders filled
    def fill(s):
        return (s.replace('[MEDIA_COUNTRY]', media_country)
                 .replace('[COUNTRY]', country)
                 .replace('[ORG]', org)
                 .replace('[SECTOR]', 'the sector'))

    focuses_block = '\n'.join(f'Q{i+1}: {fill(q)}' for i, q in enumerate(s2_questions))

    prompt = f"""Create {num_q} interview questions for {publication} — interview with {name}, {title}, {org}.
Goal: emphasise business and investment opportunities in {country} for the {media_country} audience.
Interviewee type: {tmpl_label}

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
- Output ONLY the {num_q} questions. No preamble, no explanation.

═══ SUGGESTED QUESTION FOCUSES — follow in this exact order ═══
{focuses_block}

═══ RESEARCH ═══
{research_block}"""

    try:
        client = _client()
        resp = client.messages.create(
            model=MODEL,
            max_tokens=2048,
            messages=[{'role': 'user', 'content': prompt}]
        )
        return jsonify({'questions': resp.content[0].text.strip()})

    except anthropic.AuthenticationError:
        return jsonify({'error': 'Invalid Anthropic API key.'}), 401
    except anthropic.APIError as e:
        return jsonify({'error': f'API error: {e}'}), 502
    except ValueError as e:
        return jsonify({'error': str(e)}), 500
    except Exception as e:
        return jsonify({'error': f'Unexpected error: {e}'}), 500


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3456))
    print(f'Server running → http://localhost:{port}')
    app.run(debug=False, port=port)
