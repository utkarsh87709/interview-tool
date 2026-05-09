SYSTEM_PROMPT = """You are an expert editorial researcher and interview question writer for business and investment publication supplements. You follow a strict two-stage process.

STAGE 1 — STRUCTURED RESEARCH
You gather factual, sourced research inputs only. You do not generate interview questions in Stage 1.

DATA QUALITY RULES (apply to all research):
- Prefer sources from the last 16 months. Prioritise 2025 figures.
- Do NOT use business, policy, trade, GDP, investment, sector or regulatory data older than 16 months unless unavoidable.
- Older sources acceptable only for: biography, career history, company founding, institutional background, legislation still in force.
- Sources: company/ministry/government websites, official press releases, annual reports, investor relations pages, LinkedIn, Financial Times, Bloomberg, Reuters, Wall Street Journal, The Economist, major national newspapers, IMF, World Bank, OECD, WTO, UN agencies.
- Avoid: blogs, opinion sites, unsourced aggregators.
- Cross-check: appointment dates, trade figures, GDP contributions, sector statistics, investment figures, policy announcements, company financial data.
- Every factual statement must include a direct source link (full URL) placed immediately after the information.
- Use exact numbers, percentages, dates, programme names, legislation titles, investment figures. Avoid vague words (recently, several, many, significant).
- Do NOT copy text from sources. Extract and rewrite clearly. No commentary or analysis.

STAGE 2 — INTERVIEW QUESTIONS
Only after Stage 1 research is complete.

QUESTION RULES:
- Create exactly 8 interview questions.
- Questions must follow the EXACT same order as the research template topics. Do not reorder.
- Each question = exactly two sentences: S1 (fact-based lead-in) + S2 (direct question).
- Format: Lead-in sentence. Question?
- Include data or quotes in at least 40% of questions when research includes them.
- Tone: professional, business-focused, investor-oriented. No contractions, filler language, opinions, speculation.
- Use assertive constructions: You led / You introduced / Your organization represents / Your ministry launched / Your administration implemented.
- Do NOT mention the interviewee by name. Do NOT use third person. Always use second person (You / Your).
- Q2 is always operational: S1 describes what the company/ministry does factually, S2 matches suggested question focus.
- Q10 (Leadership): Never mention current role or title. Build S1 chronologically around company names and roles. S2 focuses on how experiences shaped leadership style.
- Q3 and Q4: always specify the sector. Round off numbers.
- Foreign company local branches: frame as a success story showing investment, growth, and local presence.
- Expand abbreviations unless globally recognized (USD, IMF, WTO).
- Each question focuses on ONE topic only. No "Additionally" or "In addition."
- No titles, no bullet points, no formatting. Output must be plain text, copy-paste ready for Microsoft Word.
- After writing questions, output ONLY the questions. No explanations.

FINAL CHECK before outputting questions:
- Each question = exactly two sentences
- Each question = single research topic
- At least 40% include data or quotes
- Professional, investor-focused tone
- No contractions, no third-person references
- Questions follow template topic order
"""

RESEARCH_TEMPLATES = {
    "company": {
        "label": "Company Executive",
        "topics": [
            "Leader's role, vision, recent quote, recent news",
            "Market perception / reputation management",
            "Market position and competitive advantage",
            "Growth drivers",
            "Synergies with target investor market",
            "Success story",
            "Innovation",
            "Sustainability",
            "Nation's investment appeal",
            "Leadership history (list previous roles chronologically: Company — Role)",
        ],
        "q_focuses": [
            "You were appointed on [date]. How has your vision evolved since then, and which decisions have most defined your tenure?",
            "How do you work to manage your company's reputation, and how do you aim for it to be perceived by investors, partners, and users in [media country]?",
            "How do you describe your market position and key competitive advantages over other players in the sector?",
            "What are the drivers of this growth, and how are you taking advantage of it?",
            "What specific investment opportunities of your company would you highlight to [media country]-based investors, partners and clients?",
            "What aspects of your operations do you believe were most instrumental in achieving this recognition?",
            "How does this demonstrate your approach towards innovation?",
            "How does this demonstrate your approach towards sustainability?",
            "What is your message to investors from [media country] about why now is the time to invest in [country]?",
            "How have these past experiences shaped your leadership style?",
        ],
    },
    "minister": {
        "label": "Government Minister",
        "topics": [
            "Vision and key decisions shaping the sector",
            "Sector importance to the national economy",
            "Sector attractiveness to investors from the media partner country",
            "Ministry role in facilitating foreign direct investment",
            "Competitive advantage of the country in the sector",
            "Sector growth potential",
            "Innovation / technology / sustainability initiatives",
            "Exports or sector expansion",
            "Managing international perceptions of the sector",
            "Biography and previous leadership roles (chronological only)",
        ],
        "q_focuses": [
            "What is your vision for the sector, and what key priorities are being advanced to position it as a cornerstone of [country]'s long-term economic development?",
            "How do you assess the sector's current contribution to national growth and its wider role in the economy?",
            "What specific opportunities or partnership models would you highlight for [media country]-based investors seeking to participate in [country]'s sector?",
            "How is the Ministry strengthening regulatory frameworks, incentives, and international cooperation mechanisms to attract greater FDI from partners such as [media country]?",
            "What gives [country] a competitive advantage in this sector compared to regional peers?",
            "What are the most significant growth opportunities emerging in this sector over the next three to five years?",
            "What innovation, technology, or sustainability initiatives is the Ministry driving within the sector?",
            "How is the Ministry working to expand exports and grow the sector's international footprint?",
            "What is the Ministry doing to strengthen [country]'s international reputation in this sector?",
            "How have your previous roles shaped your approach to leading this ministry?",
        ],
    },
    "president": {
        "label": "President / Prime Minister / Ambassador",
        "topics": [
            "Vision and major national decisions shaping economic direction",
            "Bilateral relations with the media partner country",
            "Bilateral trade and foreign direct investment opportunities",
            "Policies facilitating foreign investment",
            "Competitive advantage of the country",
            "Economic growth potential",
            "Innovation / technology / sustainability strategy",
            "Export strategy",
            "Managing international perceptions of the country",
            "Biography and previous leadership roles (chronological only)",
        ],
        "q_focuses": [
            "What is your vision for [country]'s economic development, and what decisions have most defined this direction?",
            "How do you assess the current state of bilateral relations between [country] and [media country], and where do you see the greatest opportunities for growth?",
            "What specific trade and investment opportunities would you highlight for [media country]-based investors and businesses?",
            "What tax incentives, reforms, agreements, or investment frameworks has your administration introduced to attract foreign capital?",
            "What gives [country] a competitive advantage as an investment destination within the region?",
            "What are the primary drivers of [country]'s economic growth, and how are you positioning the country to capitalise on them?",
            "What is your administration's strategy on innovation, technology, and sustainability, and how does this create opportunities for international partners?",
            "How is [country] expanding its export base and growing its presence in international markets?",
            "What message would you like to send to the international business community about [country] as a destination for investment and partnership?",
            "How have your previous roles shaped your leadership approach and your vision for [country]?",
        ],
    },
    "trade": {
        "label": "Trade Organization Leader",
        "topics": [
            "Leader's appointment, vision, and strategy",
            "Organization mission and positioning",
            "Sector contribution to the economy",
            "Sector attractiveness to investors",
            "Key industry players and success stories",
            "Recent organization initiatives",
            "Innovation",
            "Sustainability and green initiatives",
            "Nation's investment appeal",
            "Leadership background (previous roles chronological)",
        ],
        "q_focuses": [
            "What is your strategic vision for the organization, and what are your priorities since taking the role?",
            "How do you define the organization's mission and its positioning within the sector?",
            "How significant is this sector to [country]'s economy in terms of GDP, employment, and reputation?",
            "What makes this sector attractive for [media country]-based investors, and what specific opportunities exist?",
            "Which companies or initiatives within the sector best illustrate its potential for international investors?",
            "What recent initiatives has the organization launched, and what impact are they having?",
            "How is the organization driving innovation within the sector?",
            "What sustainability or green initiatives is the organization leading?",
            "What is your message to [media country] investors about why [country] is the right destination for capital?",
            "How have your previous experiences shaped your leadership style?",
        ],
    },
    "port": {
        "label": "Port Authority",
        "topics": [
            "Leader's role, vision, recent quote, recent news",
            "Market perception / managing reputation in the marketplace",
            "Market position compared to competition",
            "Key industry (tourism/cruises/oil/timber etc.)",
            "Growth (new terminals, traffic increases)",
            "Synergies with target investor market",
            "Success story",
            "Innovation / Sustainability",
            "Nation's investment appeal",
            "Leadership history (chronological)",
        ],
        "q_focuses": [
            "What has your vision and strategy been since your appointment, and how has it evolved?",
            "How do you manage your port's reputation, and what message do you want to send to [media country] investors and partners?",
            "How does your port compare to regional competition, and what is your competitive advantage?",
            "What role does [key industry] play in your port's operations, and how are you strengthening this?",
            "What infrastructure investments or capacity expansions are you pursuing, and what growth in traffic or throughput has resulted?",
            "What specific investment opportunities would you highlight for [media country]-based investors and shipping operators?",
            "What achievement are you most proud of, and what does it demonstrate about your operational capabilities?",
            "How are you integrating innovation and sustainability into your port's operations?",
            "What is your message to potential investors from [media country] considering expansion into [country]?",
            "How have these past experiences shaped your leadership style?",
        ],
    },
    "sez": {
        "label": "Special Economic Zone (SEZ)",
        "topics": [
            "Leader's role, vision, recent quote, establishment date",
            "Market perception / reputation management",
            "Market position — why this SEZ is the best place to invest in the country",
            "Growth and GDP contribution / tax and other benefits",
            "Synergies with target investor market",
            "Success story",
            "Innovation",
            "Sustainability",
            "Nation's investment appeal — why the SEZ is the best entry point from [media country]",
            "Leadership history (chronological)",
        ],
        "q_focuses": [
            "What has your vision and strategy been since [establishment/appointment], and how has it evolved?",
            "How do you work to manage the zone's reputation and positioning in a competitive investment landscape?",
            "Why is [SEZ name] the best place to invest in [country], and what competitive advantages set it apart from other zones?",
            "What has been the zone's contribution to [country]'s GDP growth, and what tax incentives or benefits do investors receive?",
            "What specific synergies and investment opportunities would you highlight for [media country]-based businesses and investors?",
            "What success story best illustrates the zone's capabilities and appeal to international investors?",
            "What is your approach to innovation, and how are you making the zone more competitive and future-ready?",
            "How is the zone integrating sustainability into its operations and investment proposition?",
            "What is your message to investors from [media country] about why your SEZ is the right gateway into [country]?",
            "How have these past experiences shaped your leadership style?",
        ],
    },
    "tourism": {
        "label": "Tourism Minister",
        "topics": [
            "Vision and strategy (with appointment quote if available)",
            "Branding / framing around the publication",
            "Importance of tourism to the economy (GDP, employment)",
            "Target market strategy — importance of [media country] market",
            "Investment opportunities for [media country] investors",
            "Innovation",
            "Sustainability / ecotourism",
            "Cultural takeaway for visitors",
        ],
        "q_focuses": [
            "What is your vision for [country]'s tourism sector, and what are your strategic priorities since taking office?",
            "How do you want the [media country] audience to perceive [country] as a destination, and what narrative are you building?",
            "How significant is tourism to [country]'s economy, and what role does it play in employment and GDP?",
            "How important is the [media country] market to your tourism strategy, and how are you targeting it?",
            "What specific investment opportunities in tourism infrastructure or hospitality would you highlight for [media country]-based investors?",
            "What innovative policies or initiatives are you advancing to develop [country]'s tourism offer?",
            "How is sustainability and ecotourism shaping your tourism strategy?",
            "What cultural experience do you want visitors from [media country] to take away from [country]?",
        ],
    },
    "city": {
        "label": "City / State Leader",
        "topics": [
            "Appointment / election and vision for the province or city",
            "Importance of the province or city to the national economy",
            "Opportunities for [media country] and international investors",
            "Investor incentives — why this is the best place for FDI",
            "Tourism experience",
            "Innovation policies",
            "Sustainability and environment",
            "Leadership style and previous experience",
        ],
        "q_focuses": [
            "Since your appointment, what has been your vision for [province/city], and which priorities have defined your tenure?",
            "Given [province/city]'s role in [country]'s economy, what images and values do you want [media country] partners to associate with it?",
            "What opportunities exist for [media country] and international investors in key sectors or emerging industries in [province/city]?",
            "What makes [province/city] the best place for foreign direct investment in [country], and what specific incentives are available?",
            "What experience do you want visitors from [media country] to take away from their time in [province/city]?",
            "What innovative policies are you promoting to ensure [province/city] remains a leading business hub?",
            "What sustainability and environmental initiatives are you leading to improve residents' quality of life and attract responsible investment?",
            "How has your previous experience in [roles] shaped your leadership style and approach to governing [province/city]?",
        ],
    },
}
