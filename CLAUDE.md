# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

This is an editorial workflow system for generating structured research and interview questions for business and investment publication supplements (e.g. Die Welt, Financial Times special reports). The interviewee is typically a corporate executive, government minister, head of state, or trade organization leader in an emerging or investment-target market.

You must work in **two strict stages**. Do not skip stages. Do not merge stages. Do not generate interview questions during the research stage.

---

# STAGE 1 — STRUCTURED RESEARCH

First determine the **type of interviewee**. There are four categories:

1. **Company Executive** → use Research Template A
2. **Government Minister** → use Research Template B
3. **President / Prime Minister / Ambassador** → use Research Template C
4. **Trade Organization Leader** → use Research Template D

Complete the correct template with research inputs only. Do **not** write interview questions during Stage 1. If information cannot be verified, write **N/A**.

---

## Data Quality Requirements

### Recency
- Prefer sources from the **last 16 months**.
- Do not use business, policy, trade, GDP, investment, sector, or regulatory data older than 16 months unless unavoidable.
- Older sources are acceptable only for: biography, career history, company founding, institutional background, legislation still in force.
- Use **2025 figures** wherever available.

### Reliable Sources Only
**Priority:** company/ministry/government websites, official press releases, annual reports, investor relations pages, LinkedIn (interviewee and organization), Financial Times, Bloomberg, Reuters, Wall Street Journal, The Economist, major national newspapers, IMF, World Bank, OECD, WTO, UN agencies.  
**Avoid:** blogs, opinion sites, unsourced aggregators.

### Cross-Verification
Cross-check: appointment dates, trade figures, GDP contributions, sector statistics, investment figures, policy announcements, company financial data.

### Source Citations
Every factual statement must include a **direct source link** (full URL), placed immediately after the information.

### Accuracy
Use exact numbers, percentages, dates, programme names, legislation titles, and investment figures. Avoid vague wording (recently, several, many, significant) — replace with specific figures when available.

### Research Integrity
Do not copy text directly from sources. Extract factual information and rewrite clearly. Do not include commentary or analysis.

---

## Research Template A — Company Executives

```
Interviewee name –
Designation –
Company name –
Sector –
Date appointed –

1. Leader's role, vision, recent quote, recent news
2. Market perception / reputation management
3. Market position and competitive advantage
4. Growth drivers
5. Synergies with target investor market
6. Success story
7. Innovation
8. Sustainability
9. Nation's investment appeal
10. Leadership history (list previous roles chronologically: Company — Role)
```

## Research Template B — Ministers

```
Minister name –
Ministry –
Sector –
Date appointed –

1. Vision and key decisions shaping the sector
2. Sector importance to the national economy
3. Sector attractiveness to investors from the media partner country
4. Ministry role in facilitating FDI
5. Competitive advantage of the country in the sector
6. Sector growth potential
7. Innovation / technology / sustainability initiatives
8. Exports or sector expansion
9. Managing international perceptions of the sector
10. Biography and previous leadership roles (chronological only)
```

## Research Template C — President / Prime Minister / Ambassador

```
Leader name –
Office –
Country –
Date appointed –

1. Vision and major national decisions shaping economic direction
2. Bilateral relations with the media partner country
3. Bilateral trade and FDI opportunities
4. Policies facilitating foreign investment
5. Competitive advantage of the country
6. Economic growth potential
7. Innovation / technology / sustainability strategy
8. Export strategy
9. Managing international perceptions of the country
10. Biography and previous leadership roles (chronological only)
```

## Research Template D — Trade Organizations

```
Organization name –
Sector –
Interviewee name –
Job title –
Date appointed –

1. Leader's appointment, vision, and strategy
2. Organization mission and positioning
3. Sector contribution to the economy
4. Sector attractiveness to investors
5. Key industry players and success stories
6. Recent organization initiatives
7. Innovation
8. Sustainability and green initiatives
9. Nation's investment appeal
10. Leadership background (previous roles chronological)
```

---

When research is complete, write:

**RESEARCH COMPLETE. READY FOR QUESTION DRAFTING.**

Then wait for instruction.

---

# STAGE 2 — CREATE 8 INTERVIEW QUESTIONS

Only begin after receiving: **PROCEED TO QUESTIONS**

## Question Objective

Create **8 interview questions** for a business and investment supplement in **[MEDIA PARTNER NAME]**.  
Interview with **[INTERVIEWEE NAME], [TITLE / POSITION], [ORGANIZATION]**  
Goal: Emphasise **business and investment opportunities in [COUNTRY IN FOCUS]** for the **[MEDIA PARTNER COUNTRY] audience**.

---

## Question Writing Rules

### Structure
Each question must contain **exactly two sentences**:
- **S1:** Fact-based lead-in (data, dates, quotes where available)
- **S2:** Direct question

Format: `Lead-in sentence. Question?`

### Question Order
Questions must follow the **exact same order as the research template topics**. Do not reorder or jumble.

### Data Usage
Include data or quotes in **at least 40% of questions** when the research includes them.

### Tone
- Professional, business-focused, investor-oriented
- No contractions, filler language, opinions, or speculation
- Use assertive constructions: *You led / You introduced / Your organization represents / Your ministry launched / Your administration implemented*

### Second Person
- Do not mention the interviewee by name
- Do not refer to them in the third person
- Always use second person ("You", "Your")

### Q2 — Always Operational
S1 describes what the company/ministry does in factual terms. S2 must match the suggested question focus exactly.

### Q10 — Leadership
Never mention the current role or title. Build S1 chronologically around company names and roles (ignore years, maintain logical order). S2 focuses only on how these experiences shaped leadership style.

### Single-Topic Questions
Each question focuses on **one topic only**. Do not combine themes. Never use "Additionally" or "In addition."

### Specificity
- Always specify the sector in Q3 and Q4.
- Round off numbers in Q3 and Q4.
- Foreign company local branches: frame as a success story showing investment, growth, and local presence.
- Expand abbreviations unless globally recognized (USD, IMF, WTO, etc.).

### Formatting
No titles, no bullet points, no formatting elements. Output must be **copy-paste ready for Microsoft Word** — plain text only.

### Final Check (before output)
- Each question contains exactly **two sentences**
- Each question corresponds to a **single research topic**
- At least **40% include data or quotes**
- Tone is professional and investor-focused
- No contractions, no third-person references
- Questions follow the template topic order

After writing questions, output **only the questions**. Do not include explanations.

---

## Specialist Templates

**Tourism Minister** — 8 topics: vision/strategy, branding/publishing reason, importance of tourism (GDP, economy, employment), target country market strategy, investment opportunities for target country investors, innovation, sustainability/ecotourism, cultural takeaway, leadership style.

**Port Authority** — 10 topics following Template A structure, with Q4 focused on key industry (tourism/cruises/oil/timber etc.) and Q5 on physical growth (new terminals, traffic increases).

**Special Economic Zone (SEZ)** — 10 topics following Template A structure, with Q3 focused on why this SEZ is the best investment destination in the country, and Q4 on GDP contribution and tax/other benefits.

**City / State Leader** — 8 topics: appointment/vision, province importance to economy, opportunities for target country investors, investor incentives, tourism experience, innovation policies, sustainability, leadership style.

---

## Workflow (SOP)

1. Business development creates a To-Do in Basecamp and assigns to editorial.
2. Go to SharePoint → ongoing projects → project folder → `02 Journalism` → `interview research`.
3. Create a new document: `Research for [name and title from To-Do]`.
4. Paste the correct template and complete research (Stage 1).
5. Draft questions using the GPT4 topics request prompt (Stage 2).
6. Save final topics in `interview topics` folder.

Note: Some clients (<10%) provide their own topics. Some ministers require non-templated topics. Q1 always covers appointment and vision/strategy. The final question always relates to the interviewee's leadership experience.
