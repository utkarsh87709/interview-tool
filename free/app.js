// Interview Question Generator — Free Version (no API required)
// Templates sourced from: Companies V11.docx, Ministers - Topics Research Template V2.docx,
// PRESIDENT PRIME MINISTER AMBASSADOR TOPICS.docx, Trade organization research V1.docx,
// Port Authority Topics V1.docx, SEZ Research Template V1.docx,
// Tourism Minister Topics.docx, Template City+State Leaders.docx

const TEMPLATES = {

  // ── Source: Companies V11.docx + detailed style rules ──────────────────────
  company: {
    label: "Company Executive",
    numQ: 10,
    topics: [
      {
        label: "Appointment / Role / Vision / Tenure  [Q1]",
        guide: "Q1 is strictly about the person — their appointment moment, what vision they brought in, and how that vision has evolved. Do NOT include company background, recent news, or product descriptions here — those belong in Q2 and Q6. One clean appointment fact is enough for S1.\n→ S1: \"You were appointed [Title] of [Company] in [Month Year].\" That is all. Let S2 open the vision conversation."
      },
      {
        label: "Operations / Mission / What the Company Does  [Q2]",
        guide: "Q2 explains what the company does, how it operates, what it provides, and how it is positioned. No numbers here — scale and metrics sit in Q3. Q2 must always begin with 'You' or 'Your'. Keep S1 to a single, clean operational description.\n→ S1 must start with 'Your company...' E.g. \"Your company operates as [Country]'s [sector] provider, offering [services/products] to [client types].\""
      },
      {
        label: "Market Position / Scale / Sector Significance  [Q3]",
        guide: "Q3 is where all the scale data sits — market share, total assets, client numbers, branch network, users, geographic reach, sector ranking. This is what Q2 is not: Q2 explains what they do; Q3 shows how big and significant they are. Always name the sector. Round off all figures.\n→ S1 must start with 'You hold...' or 'You command...' E.g. \"You hold a 20 percent share of [Country]'s [sector] market, making [Company] the second-largest [type] in the country.\""
      },
      {
        label: "Growth  [Q4]",
        guide: "Growth question. Use recent growth data — revenue, profit, lending, market share, user base. Anchor to what is driving expansion: demand, investment, product development, market entry, strategic priorities. Do not ask a vague 'what are your growth plans' question. Make it meaningful and specific to their role. Round off all figures.\n→ S1: \"[Company] reported [X] percent [metric] growth in [Year], driven by [specific driver].\" One clean stat, then ask what is fuelling it."
      },
      {
        label: "Partnerships / Synergies / Investor Relevance  [Q5]",
        guide: "Usually about cross-border synergies, competitive advantage, investor relevance, or why the media partner country market matters. If the company has a local branch or operation in the media partner country, frame it as a success story — investment, growth, local presence. Must be sensible and specific to this company.\n→ S1: A specific fact about the connection or opportunity. E.g. \"[Company] maintains [X] correspondent relationships with [Media Country] institutions...\" or \"[Company]'s [Media Country] subsidiary has grown its portfolio by [X] percent since [Year]...\""
      },
      {
        label: "Bespoke Success Story / Recent Development  [Q6]",
        guide: "This must feel tailored — not templated. Tie it to one specific, recent, named event: an award, deal, project launch, contract signing, expansion milestone, or record achievement. Include the exact figure, date, and context. This is not a general 'what are you proud of' question.\n→ S1: \"In [Month Year], [Company] [specific event] valued at / recognised as [specific figure or award]...\" — name it precisely."
      },
      {
        label: "Innovation  [Q7]",
        guide: "Innovation: digital transformation, new technology, platform launches, product development, process upgrades, systems overhaul. Anchor S1 to a specific, named initiative. S2 must be broad enough to invite a strategic answer — not a narrow technical question. Do not frame innovation negatively.\n→ S1: \"In [Month Year], [Company] launched/introduced [specific named initiative]...\" S2 should ask how this shapes their broader approach or competitive position."
      },
      {
        label: "Sustainability  [Q8]",
        guide: "Environmental sustainability — not generic CSR or box-ticking language. Focus on credible, specific themes: energy transition, emissions reduction, green finance, circularity, responsible sourcing, sustainable infrastructure, climate resilience. Anchor to a named programme, target, or issuance — not vague commitments.\n→ S1: \"[Company] committed to [specific environmental target] by [Year]...\" or \"[Company] issued a [USD X] green bond in [Month Year] to fund [specific purpose]...\""
      },
      {
        label: "Nation's Investment Appeal  [Q9]",
        guide: "This is where the wider investment case belongs — macro data, FDI inflows, trade flows, sector growth, ease of doing business. Use current data (2025 where available). Round numbers where needed. Ask why now is the right moment or what investors need to understand. Do not repeat data already used in Q3 or Q4.\n→ S1: \"[Country]'s gross domestic product grew by [X] percent in [Year] and is projected to reach [X] percent in [Year]...\" — use exact national economic figures. Expand all abbreviations on first use."
      },
      {
        label: "Leadership  [Q10]",
        guide: "Leadership only. Do not mention the interviewee's current role, title, or company in S1. S1 refers exclusively to prior career: earlier companies, roles, or sectors. S2 asks how those experiences shaped their leadership style, decision-making, or strategic outlook. List previous roles as: Company — Role (no years, earliest first).\n→ E.g. \"[Company A] — [Role]. [Company B] — [Role].\" The app builds the S1 automatically from this list."
      }
    ],
    s2: [
      "How has your vision evolved since your appointment, and which decisions have most defined your tenure?",
      "How do you work to manage your company's reputation, and how do you want it to be perceived by [MEDIA_COUNTRY]-based investors, partners, and users?",
      "How do you describe your market position and key competitive advantages over other players in the [SECTOR] sector?",
      "What are the primary drivers of this growth, and how are you positioning the company to capitalise on them?",
      "What specific investment opportunities would you highlight to [MEDIA_COUNTRY]-based investors, partners, and clients?",
      "What does this achievement demonstrate about the company's capabilities and its appeal as an investment partner?",
      "How does this reflect your broader approach to innovation, and how is it shaping the company's competitive position?",
      "How is sustainability embedded in the company's long-term strategy, and what does it mean in practice for how you operate?",
      "What is your message to investors from [MEDIA_COUNTRY] about why now is the right time to invest in [COUNTRY]?",
      "How have these past experiences shaped your leadership style and approach to running the business?"
    ]
  },

  // ── Source: Ministers - Topics Research Template V2.docx ────────────────────
  minister: {
    label: "Government Minister",
    numQ: 10,
    topics: [
      {
        label: "Vision / Key Decisions Shaping the Sector",
        guide: "Main decisions taken during the current tenure that have shaped the sector most decisively. Include appointment date. Include a direct quote from the minister verbatim if available.\n→ S1: \"You were appointed [Title] of the Ministry of [Name] in [Month Year].\" Never use 'recently' — always give the exact date."
      },
      {
        label: "Sector's Importance to the National Economy",
        guide: "Gross domestic product contribution (%), employment figures, export value, and growth rate compared to national average.\n→ S1: \"The [sector] sector contributes [X] percent of [Country]'s gross domestic product and employs [Y] people...\" — exact figures, expand all abbreviations."
      },
      {
        label: "Sector's Attractiveness for Investors from the Media Partner Country",
        guide: "Most significant opportunities for investors, key players, companies the minister would recommend as a partner. Frame S1 using bilateral trade data with the media partner country.\n→ S1: \"Bilateral trade between [Country] and [Media Country] reached [USD X] in [Year], with the [sector] sector representing a [X] percent share...\" — use official trade statistics."
      },
      {
        label: "Ministry Role in Facilitating Foreign Direct Investment",
        guide: "Ways the ministry is creating a regulatory environment for FDI. Frame S1 using a specific bilateral agreement or recent action.\n→ S1: \"Following the signing of [Agreement Name] in [Month Year]...\" or \"Your Ministry introduced [specific regulation/incentive] in [Month Year]...\" — anchor to a real agreement or reform, never vague."
      },
      {
        label: "Competitive Advantage of the Country in the Sector",
        guide: "Why investors would choose this country over regional peers. Can include a recent success, tax incentives, natural advantages, or strategic data.\n→ S1: A specific statistic or advantage. E.g. \"[Country] ranks [X] in [index] for [sector] competitiveness and offers [specific incentive]...\""
      },
      {
        label: "Sector Growth Potential",
        guide: "Specific growth projections, pipeline projects, government targets, or a recent ministry success with data.\n→ S1: \"The [sector] sector is projected to grow by [X] percent by [Year], driven by [specific driver]...\" — use exact projections from official sources."
      },
      {
        label: "Innovation / Technology / Sustainability",
        guide: "Specific programmes, targets, or investments the ministry is driving. Anchor to a named initiative.\n→ S1: \"The Ministry launched [specific programme name] in [Month Year]...\" — never say 'initiatives are underway' without naming them."
      },
      {
        label: "Exports",
        guide: "Key export markets, export values, growth trends, initiatives to expand exports. If the sector does not export, replace with relevant recent news.\n→ S1: \"[Country] exported [USD X] worth of [sector goods] in [Year], with [Media Country] among the top [X] destinations...\""
      },
      {
        label: "Managing Perceptions in the International Arena",
        guide: "Roadshows, international events, bilateral outreach, global rankings improvements, sector branding campaigns.\n→ S1: A specific ranking, event, or initiative. E.g. \"[Country] improved its ranking in [index] by [X] places in [Year]...\""
      },
      {
        label: "Biography / Management / Leadership Style",
        guide: "List previous roles only — no years, no current role or title. Format exactly as: Organization — Role. Earliest first.\n→ E.g. \"[Organization A] — [Role]. [Organization B] — [Role].\" The app will auto-build the S1 from this list."
      }
    ],
    s2: [
      "What is your vision for the [SECTOR] sector, and what key priorities are being advanced to position it as a cornerstone of [COUNTRY]'s long-term economic development?",
      "How do you assess the sector's current contribution to national growth and its wider role in [COUNTRY]'s economy?",
      "What specific opportunities or partnership models would you highlight for [MEDIA_COUNTRY]-based investors seeking to participate in [COUNTRY]'s [SECTOR] sector?",
      "How is the Ministry strengthening regulatory frameworks, incentives, and international cooperation mechanisms to attract greater FDI from partners such as [MEDIA_COUNTRY] into [COUNTRY]'s [SECTOR] sector?",
      "What factors do you consider to be [COUNTRY]'s main competitive advantages in positioning itself as a regional [SECTOR] hub and preferred investment destination for [MEDIA_COUNTRY] partners?",
      "What are the most significant growth opportunities emerging in the [SECTOR] sector, and how is the Ministry positioning to capitalise on them?",
      "What innovation, technology, or sustainability initiatives is the Ministry driving within the [SECTOR] sector?",
      "What measures are being implemented to further expand export capacity and strengthen [COUNTRY]'s role as a key [SECTOR] partner for [MEDIA_COUNTRY]?",
      "How are you managing [COUNTRY]'s international reputation in the [SECTOR] sector to attract greater investment and strengthen partnerships?",
      "How have your previous roles shaped your approach to leading this ministry?"
    ]
  },

  // ── Source: PRESIDENT PRIME MINISTER AMBASSADOR TOPICS.docx ────────────────
  president: {
    label: "President / Prime Minister / Ambassador",
    numQ: 10,
    topics: [
      {
        label: "Vision / Major National Decisions Shaping Economic Direction",
        guide: "Key economic policy decisions or reforms during the current tenure that have most shaped the country's direction. Include a direct quote verbatim if available.\n→ S1: \"You were appointed [Title] of [Country] in [Month Year].\" Or lead with a major policy decision: \"Your administration launched [specific programme] in [Month Year]...\" — exact date always."
      },
      {
        label: "Bilateral Ties / Relations with the Media Partner Country",
        guide: "Current state of bilateral relations. Recent diplomatic visits, signed agreements, cooperation frameworks with the media partner country.\n→ S1: A specific bilateral event or agreement. E.g. \"[Country] and [Media Country] signed [agreement name] in [Month Year], establishing [specific framework]...\" — never vague."
      },
      {
        label: "Bilateral Trade / FDI Data — Key Sectors to Highlight",
        guide: "Current bilateral trade value. FDI flows. Most attractive sectors for media partner country investors. Use official trade statistics.\n→ S1: \"Bilateral trade between [Country] and [Media Country] reached [USD X] in [Year], with [sector] representing the largest share...\" — exact figures."
      },
      {
        label: "Policies Facilitating Foreign Investment (Tax Incentives / Reforms / Agreements / Treaties)",
        guide: "Specific tax incentives, regulatory reforms, investment frameworks, SEZs, free trade agreements. Name the legislation or programme.\n→ S1: \"Your administration introduced [specific law/framework/incentive] in [Month Year]...\" — anchor to a real reform, never describe it generically."
      },
      {
        label: "Competitive Advantage of the Country",
        guide: "Natural resources, strategic location, workforce, infrastructure, tourism data. Why this country over regional peers.\n→ S1: A specific data point or ranking. E.g. \"[Country] ranks [X] in [global index] and holds [specific resource/advantage]...\" — name it explicitly."
      },
      {
        label: "Economic Growth Potential",
        guide: "Gross domestic product growth rates (recent and projected). IMF and World Bank forecasts. Key growth drivers. Use 2025 data where available.\n→ S1: \"[Country]'s gross domestic product grew by [X] percent in [Year] and is projected to expand by [X] percent in [Year]...\" — always expand Gross Domestic Product on first use."
      },
      {
        label: "Innovation / Technology / Sustainability Strategy (incl. Renewable Energy Targets)",
        guide: "National innovation or digital strategies, renewable energy targets, climate commitments. Include specific programmes, timelines, investment figures.\n→ S1: \"Your administration set a target of [X] percent renewable energy by [Year]...\" or \"[Country] launched [specific national strategy] in [Month Year]...\""
      },
      {
        label: "Export Strategy",
        guide: "Top export sectors and destinations. Export growth rates. New markets being opened. Trade agreements with the media partner country.\n→ S1: \"[Country] exported [USD X] worth of goods in [Year], with [sector] accounting for [X] percent of total exports...\""
      },
      {
        label: "Managing International Perceptions / GDP Growth Messaging",
        guide: "Investment promotion campaigns, global rankings improvements, bilateral outreach. The investment case for the country.\n→ S1: Use exact economic data as shown in the Investment Appeal examples: \"[Country]'s gross domestic product grew by [X] percent in [Year]...\" followed by a supporting fact."
      },
      {
        label: "Biography / Management / Leadership Style",
        guide: "List previous roles only — no years, no current role or title. Format exactly as: Organization — Role. Earliest first.\n→ E.g. \"[Organization A] — [Role]. [Organization B] — [Role].\" The app will auto-build the S1 from this list."
      }
    ],
    s2: [
      "What is your vision for [COUNTRY]'s economic development, and which major decisions have most defined this direction?",
      "How do you assess the current state of bilateral relations between [COUNTRY] and [MEDIA_COUNTRY], and where do you see the greatest opportunities for growth?",
      "What specific opportunities or partnership models would you highlight for [MEDIA_COUNTRY]-based investors seeking to participate in [COUNTRY]'s economy?",
      "How is your administration strengthening regulatory frameworks, incentives, and international cooperation mechanisms to attract greater FDI from partners such as [MEDIA_COUNTRY]?",
      "What factors do you consider to be [COUNTRY]'s main competitive advantages in positioning itself as a preferred investment destination for [MEDIA_COUNTRY] partners?",
      "What are the primary drivers of [COUNTRY]'s economic growth, and how are you positioning the country to capitalise on them?",
      "What is your administration's strategy on innovation, technology, and sustainability, and how does this create opportunities for international partners?",
      "How is [COUNTRY] expanding its export base and growing its presence in international markets?",
      "What is your message to the international business community about [COUNTRY] as a destination for investment and partnership?",
      "How have your previous roles shaped your leadership approach and your vision for [COUNTRY]?"
    ]
  },

  // ── Source: Trade organization research V1.docx ─────────────────────────────
  trade: {
    label: "Trade Organization Leader",
    numQ: 10,
    topics: [
      {
        label: "Leader's Appointment, Vision and Strategy",
        guide: "Appointment date, role title, strategic priorities, and a notable direct quote verbatim if available. Check organization website and LinkedIn.\n→ S1: \"You were appointed [Title] of [Organization] in [Month Year].\" Or lead with a quote: \"You stated: '[quote]' upon your appointment in [Month Year].\""
      },
      {
        label: "Organization's Mission, Values and Positioning",
        guide: "The organization's stated mission. How it is positioned within the sector nationally and internationally. Membership size and scope of representation.\n→ S1 must start with 'Your organization...' — describe what it does in factual terms. E.g. \"Your organization represents [X] member companies across the [sector] sector in [Country]...\""
      },
      {
        label: "Significance of the Sector to the Country's GDP, Employment and Reputation",
        guide: "Gross domestic product contribution (%), employment figures, export value, international standing. Use 2025 figures where available.\n→ S1 must start with 'You represent...' or 'The [sector] sector...' — name the sector explicitly. Round off all figures."
      },
      {
        label: "Sector's Attractiveness to Investors",
        guide: "Most compelling investment opportunities. Existing media partner country investment. Partnership models. Key incentive frameworks.\n→ S1: \"The [sector] sector attracted [USD X] in foreign investment in [Year]...\" or a specific opportunity figure. Round off numbers."
      },
      {
        label: "Key Players and Local Success Stories",
        guide: "Two or three leading companies or joint ventures that illustrate the sector's potential. Include investment values, employment figures, or growth metrics.\n→ S1: Name the companies and their key metric. E.g. \"[Company A] and [Company B] together employ [X] people and generated [USD X] in exports in [Year]...\""
      },
      {
        label: "Recent Organization News and Success (Bespoke Question)",
        guide: "A recent initiative, programme, campaign, or event led by the organization. Include outcomes and data.\n→ S1: \"In [Month Year], your organization launched [specific initiative name]...\" — anchor to a real named programme or event."
      },
      {
        label: "Innovation",
        guide: "Innovation-focused initiatives, technology adoption, digital transformation, R&D programmes. What is the organization driving specifically?\n→ S1: \"Your organization introduced [specific innovation programme] in [Year]...\" — never vague. Always name the initiative."
      },
      {
        label: "CSR, Sustainability and Green Initiatives",
        guide: "Sustainability frameworks, green transition goals, eco-certifications, circular economy initiatives. Anchor to a named programme or measurable target.\n→ S1: \"Your organization set a target of [X] by [Year]...\" or \"In [Month Year], your organization launched [green initiative name]...\""
      },
      {
        label: "Nation's Investment Appeal",
        guide: "Country-level data: gross domestic product growth, FDI inflows, ease of doing business ranking, key sector statistics.\n→ S1: \"[Country]'s gross domestic product grew by [X] percent in [Year]...\" — use exact figures. Expand all abbreviations except USD, IMF, WTO."
      },
      {
        label: "Leadership",
        guide: "List previous roles only — no years, no current role or title. Format exactly as: Organization — Role. Earliest first.\n→ E.g. \"[Organization A] — [Role]. [Organization B] — [Role].\" The app will auto-build the S1 from this list."
      }
    ],
    s2: [
      "What is your strategic vision for the organization, and what priorities have defined your work since taking the role?",
      "How do you define the organization's mission and its positioning within the [SECTOR] sector?",
      "How significant is the [SECTOR] sector to [COUNTRY]'s economy in terms of GDP, employment, and international standing?",
      "What makes the [SECTOR] sector an attractive proposition for [MEDIA_COUNTRY]-based investors, and what specific opportunities exist?",
      "What do these key players and local success stories demonstrate about the [SECTOR] sector's potential for international investors?",
      "What impact are these recent initiatives having, and what do they signal about the organization's direction?",
      "How is the organization driving innovation and technology adoption within the [SECTOR] sector?",
      "What CSR, sustainability, and green initiatives is the organization leading within the sector?",
      "What is your message to investors from [MEDIA_COUNTRY] about why [COUNTRY] is the right destination for capital in the [SECTOR] sector?",
      "How have your previous experiences shaped your leadership approach?"
    ]
  },

  // ── Source: Port Authority Topics V1.docx ──────────────────────────────────
  port: {
    label: "Port Authority",
    numQ: 10,
    topics: [
      {
        label: "Leader's Role, Leader's Vision, Recent Quote, Recent News",
        guide: "Appointment date, vision or strategy since appointment, a notable direct quote verbatim, and one significant recent news item. Check port website and LinkedIn.\n→ S1: \"You were appointed [Title] of [Port Name] in [Month Year].\" Never use 'recently' — always give the exact date."
      },
      {
        label: "Market Perception / Managing Perceptions in the Marketplace",
        guide: "Awards, safety or efficiency rankings, key client relationships, how the port positions itself toward the media partner country.\n→ S1 must start with 'Your port...' — describe what it does and how it is positioned. E.g. \"Your port handles [X] containers annually and has been ranked [X] among [region]'s busiest ports...\""
      },
      {
        label: "Market Position",
        guide: "Volume rankings, throughput data, efficiency metrics, connectivity advantages versus regional peers.\n→ S1 must start with 'You handle...' or 'Your port handles...' — name the key metric and the competitive context. Round off all figures."
      },
      {
        label: "Key Industry",
        guide: "The dominant cargo or passenger segment (tourism/cruises, oil, timber, containers, etc.). Volume, growth trend, key clients or cruise lines, revenue contribution.\n→ S1: \"[Port] handled [X] cruise calls / [X] tonnes of [commodity] in [Year], making it [ranking] in [region]...\""
      },
      {
        label: "Growth",
        guide: "New terminal construction, planned expansions, capital investment programme. Recent traffic increases — with figures and timelines.\n→ S1: \"[Port] is investing [USD X] in a new [terminal/facility], set for completion in [Year], targeting [X] increase in capacity...\""
      },
      {
        label: "Synergies with Target Market",
        guide: "Existing shipping routes, freight operators, or clients from the media partner country. Investment or operational opportunities for media partner country businesses.\n→ S1: A specific existing connection. E.g. \"[Port] already serves [X] operators from [Media Country]...\" or a specific trade route figure."
      },
      {
        label: "Success Story",
        guide: "One landmark achievement: a major contract, record throughput, new route, certification, or award — with exact figures.\n→ S1: \"In [Month Year], [Port]...\" — anchor to a real event with a specific figure or partner name."
      },
      {
        label: "Innovation / Sustainability",
        guide: "Smart port technologies, digitisation, green energy at berth, emissions reduction targets, certifications. Anchor to a named initiative.\n→ S1: \"In [Year], [Port] introduced [specific technology/programme]...\" — always name it; never describe it generically."
      },
      {
        label: "Nation's Investment Appeal",
        guide: "Country-level data: gross domestic product growth, trade volumes, logistics rankings, strategic geographic position.\n→ S1: \"[Country]'s gross domestic product grew by [X] percent in [Year]...\" — use exact figures. Expand all abbreviations except USD, IMF, WTO."
      },
      {
        label: "Leadership Style",
        guide: "List previous roles only — no years, no current role or title. Format exactly as: Organization — Role. Earliest first.\n→ E.g. \"[Organization A] — [Role]. [Organization B] — [Role].\" The app will auto-build the S1 from this list."
      }
    ],
    s2: [
      "What has your vision and strategy been since your appointment, and how has it evolved?",
      "How do you work to manage your port's reputation, and what message do you want to send to [MEDIA_COUNTRY] investors and partners?",
      "How does your port compare to regional competition, and what is your competitive advantage?",
      "What role does this industry play in the port's operations, and how are you strengthening it?",
      "What new infrastructure or expansion investments are you pursuing, and what growth in traffic or throughput has resulted?",
      "Are you already working with operators or investors from [MEDIA_COUNTRY], and what specific investment opportunities do you want to highlight to them?",
      "What achievement are you most proud of, and what does it demonstrate about the port's capabilities?",
      "How are you integrating innovation and sustainability into the port's operations and long-term strategy?",
      "What message would you like to send to potential investors from [MEDIA_COUNTRY] considering expansion into [COUNTRY]?",
      "How have these past experiences shaped your leadership style?"
    ]
  },

  // ── Source: SEZ Research Template V1.docx ──────────────────────────────────
  sez: {
    label: "Special Economic Zone (SEZ)",
    numQ: 10,
    topics: [
      {
        label: "Leader's Role, Leader's Vision, Recent Quote, Establishment Date",
        guide: "Zone name, establishment date, leader's appointment date and title, vision or strategy, and a direct quote verbatim if available.\n→ S1: \"You were appointed [Title] of [Zone Name] in [Month Year], a zone established in [Year].\" Never use 'recently' — give exact dates."
      },
      {
        label: "Market Perception / Managing Perceptions in the Marketplace",
        guide: "Awards, investor satisfaction metrics, ease-of-doing-business data, positioning versus other zones nationally and regionally.\n→ S1 must start with 'Your zone...' — describe how it is positioned and perceived. E.g. \"Your zone has been awarded [award] and ranked [X] among [Country]'s special economic zones...\""
      },
      {
        label: "Market Position — Why Is This SEZ the Best Place to Invest in the Country?",
        guide: "Unique competitive advantages: infrastructure quality, strategic location, sector specialisation, tenant mix, services, incentives. Be specific.\n→ S1 must start with 'You house...' or 'Your zone hosts...' — name the differentiators with data. Round off all figures."
      },
      {
        label: "Growth / Tax and Other Benefits / GDP Contribution",
        guide: "The zone's contribution to the country's gross domestic product. Number of companies and jobs. Tax incentives, customs benefits, repatriation terms.\n→ S1: \"[Zone Name] hosts [X] companies and has contributed [USD X] to [Country]'s gross domestic product, offering [specific tax benefit]...\" — round off figures."
      },
      {
        label: "Synergies with Target Market",
        guide: "Companies from the media partner country already in the zone. Cross-border FDI and trade flows. Co-investment opportunities.\n→ S1: A specific existing connection. E.g. \"[X] companies from [Media Country] are already operating in the zone...\" or a specific trade figure."
      },
      {
        label: "Success Story",
        guide: "A flagship tenant, landmark investment, or major achievement — company name, investment value, jobs created, or milestone.\n→ S1: \"[Company name], a [nationality] investor, committed [USD X] to the zone in [Month Year], creating [X] jobs...\""
      },
      {
        label: "Innovation",
        guide: "Smart zone technologies, digital infrastructure, R&D clusters, tech tenant mix, innovation incentives or hubs. Always name the specific initiative.\n→ S1: \"In [Year], [Zone Name] launched [specific innovation programme/technology]...\" — never describe it generically."
      },
      {
        label: "Sustainability",
        guide: "Green building standards, renewable energy targets, emissions reduction, circular economy initiatives, eco-certifications. Anchor to a named programme or target.\n→ S1: \"[Zone Name] committed to [specific target] by [Year]...\" or \"[Zone Name] achieved [certification] in [Month Year]...\""
      },
      {
        label: "Nation's Investment Appeal — The SEZ as the Best Entry Point from the Media Partner Country",
        guide: "Country-level data combined with why this specific zone is the best gateway for media partner country investors.\n→ S1: \"[Country]'s gross domestic product grew by [X] percent in [Year]...\" followed by the specific SEZ advantage for media partner country investors."
      },
      {
        label: "Leadership Style",
        guide: "List previous roles only — no years, no current role or title. Format exactly as: Organization — Role. Earliest first.\n→ E.g. \"[Organization A] — [Role]. [Organization B] — [Role].\" The app will auto-build the S1 from this list."
      }
    ],
    s2: [
      "What has your vision and strategy been since your appointment, and how has it evolved?",
      "How do you work to manage the zone's reputation in a highly competitive investment landscape?",
      "Why is your zone the best place to invest in [COUNTRY], and what sets it apart from other zones?",
      "What role has the zone played in [COUNTRY]'s GDP growth, and what specific tax or other benefits do investors receive?",
      "What specific synergies and investment opportunities would you highlight for [MEDIA_COUNTRY]-based businesses and investors?",
      "What success story best illustrates the zone's capabilities and its appeal to international investors?",
      "What are the specifics of your innovation drive, and how are you making the zone more competitive and future-ready?",
      "How is the zone integrating sustainability into its operations and investment proposition?",
      "What message would you like to send to investors from [MEDIA_COUNTRY] considering the zone as their gateway into [COUNTRY]?",
      "How have these past experiences shaped your leadership style?"
    ]
  },

  // ── Source: Tourism Minister Topics.docx ───────────────────────────────────
  tourism: {
    label: "Tourism Minister",
    numQ: 9,
    topics: [
      {
        label: "Vision and Strategy",
        guide: "Appointment date, vision for the tourism sector, strategic priorities since taking office. Include a direct quote verbatim from their appointment or a recent statement.\n→ S1: \"You were appointed [Title] in [Month Year].\" Or lead with a quote: \"You stated: '[quote]' upon your appointment in [Month Year].\""
      },
      {
        label: "Branding / Framing Around the Publication",
        guide: "How the country is being branded and promoted as a destination. Named campaigns, slogans, taglines, promotional partnerships.\n→ S1: Describe the campaign or brand. E.g. \"[Country] launched its '[Campaign Name]' tourism campaign in [Year], targeting [specific markets]...\""
      },
      {
        label: "Importance of Tourism to the Economy (GDP, Employment)",
        guide: "Tourism gross domestic product contribution (%), number of jobs supported, visitor arrivals (most recent year), revenue generated. Use 2025 data.\n→ S1: \"Tourism contributes [X] percent of [Country]'s gross domestic product and supports [Y] jobs...\" — exact figures, expand all abbreviations."
      },
      {
        label: "Target Country Market — Importance of Market, Strategy to Market There",
        guide: "Visitor numbers from the media partner country (most recent figures). Direct flights, connectivity, marketing campaigns targeting that audience.\n→ S1: \"[Country] welcomed [X] visitors from [Media Country] in [Year]...\" or \"[Airline] launched direct flights from [Media Country] to [Country] in [Month Year]...\""
      },
      {
        label: "Investment Opportunities for Target Country Investors",
        guide: "Hotel or resort development, tourism infrastructure, hospitality franchises, heritage sites. Licensing frameworks, concession models, priority zones.\n→ S1: A specific opportunity with a figure. E.g. \"[Country] has identified [X] priority hotel development zones, offering [specific incentive] to international investors...\""
      },
      {
        label: "Innovation",
        guide: "Smart tourism platforms, digital ticketing, augmented reality experiences, artificial intelligence-driven services. Name the specific initiative.\n→ S1: \"In [Month Year], [Country] launched [specific platform/technology]...\" — always name it; never say 'a new digital initiative'."
      },
      {
        label: "Sustainability / Ecotourism",
        guide: "Ecotourism initiatives, sustainability certifications, national parks investment, green tourism targets, conservation programmes. Anchor to a specific programme or target.\n→ S1: \"[Country] set a target of [X] certified ecotourism operators by [Year]...\" or \"[Country] launched [named conservation programme] in [Month Year]...\""
      },
      {
        label: "Culture — What Do You Want Visitors to Take Away Culturally?",
        guide: "Specific cultural, historical, or experiential highlights — named sites, traditions, cuisine, experiences. Not generic. Be specific to this country.\n→ S1: A specific cultural fact or asset. E.g. \"[Country] is home to [X] UNESCO World Heritage Sites and a culinary tradition spanning [X] centuries...\""
      },
      {
        label: "Leadership Style",
        guide: "List previous roles only — no years, no current role or title. Format exactly as: Organization — Role. Earliest first.\n→ E.g. \"[Organization A] — [Role]. [Organization B] — [Role].\" The app will auto-build the S1 from this list."
      }
    ],
    s2: [
      "What is your vision for [COUNTRY]'s tourism sector, and what are your strategic priorities since taking office?",
      "How do you want the [MEDIA_COUNTRY] audience to perceive [COUNTRY] as a destination, and what narrative are you building around it?",
      "How significant is tourism to [COUNTRY]'s economy, and what role does it play in employment and GDP?",
      "How important is the [MEDIA_COUNTRY] market to your tourism strategy, and how are you actively targeting it?",
      "What specific investment opportunities in tourism infrastructure and hospitality would you highlight for [MEDIA_COUNTRY]-based investors?",
      "What innovative policies or initiatives are you advancing to develop [COUNTRY]'s tourism offer and attract new visitors?",
      "How is sustainability and ecotourism shaping your approach to growing the sector?",
      "What cultural experience do you most want visitors from [MEDIA_COUNTRY] to take away from their time in [COUNTRY]?",
      "How have these past experiences shaped your leadership style?"
    ]
  },

  // ── Source: Template City+State Leaders.docx ────────────────────────────────
  city: {
    label: "City / State Leader",
    numQ: 8,
    topics: [
      {
        label: "Appointment / Election Victory and Vision for the Province",
        guide: "Appointment or election date, title, vision for the province or city since taking office, and one direct quote verbatim if available.\n→ S1: \"You were appointed [Title] of [Province] in [Month Year].\" Or: \"You were elected [Title] in [Month Year] with [X] percent of the vote.\""
      },
      {
        label: "Importance of the Province to the Economy",
        guide: "Share of national gross domestic product (%), key sectors, employment figures, output data.\n→ S1: \"[Province] contributes [X] percent of [Country]'s gross domestic product and is home to [key sector/industry]...\" — exact figures, expand abbreviations."
      },
      {
        label: "Opportunities for the Media Partner Country and International Investors",
        guide: "Specific sectors open to media partner country investment. Existing businesses from that market. Open projects or tenders. Key industries of mutual interest.\n→ S1: A specific opportunity or existing connection. E.g. \"[X] companies from [Media Country] are already operating in [Province], particularly in [sector]...\""
      },
      {
        label: "Investor Incentives",
        guide: "What makes the province the best place for foreign direct investment in the country? Tax breaks, land grants, fast-track licensing, investment zones, one-stop-shop services.\n→ S1: A specific incentive with a figure or comparison. E.g. \"[Province] offers a [X] percent corporate tax reduction for foreign investors in [sector]...\""
      },
      {
        label: "Tourism",
        guide: "Key tourism assets, visitor numbers, signature cultural or natural experiences, flagship attractions, tourism infrastructure.\n→ S1: \"[Province] welcomed [X] visitors in [Year], with [specific attraction/experience] as the headline draw...\""
      },
      {
        label: "Innovation",
        guide: "Innovation hubs, tech corridors, startup ecosystems, university partnerships, digital infrastructure. Name the specific programme or zone.\n→ S1: \"[Province] launched [specific hub/corridor/programme] in [Month Year]...\" — never describe it generically."
      },
      {
        label: "Sustainability and Environment",
        guide: "Green policies, clean energy targets, climate commitments, urban sustainability programmes. Anchor to a specific target or initiative.\n→ S1: \"[Province] aims to [specific sustainability target] by [Year]...\" or \"In [Month Year], [Province] launched [named green initiative]...\""
      },
      {
        label: "Leadership",
        guide: "List previous roles only — no years, no current role or title. Format exactly as: Organization — Role. Earliest first.\n→ E.g. \"[Organization A] — [Role]. [Organization B] — [Role].\" The app will auto-build the S1 from this list."
      }
    ],
    s2: [
      "Since your appointment, what has been your vision for the province, and which priorities have most defined your tenure?",
      "Given the province's critical role in [COUNTRY]'s economy, what images and values do you want [MEDIA_COUNTRY] investors and partners to associate with it?",
      "What opportunities exist for [MEDIA_COUNTRY] and international investors in key sectors or emerging industries in the province?",
      "What makes the province the best place for foreign direct investment in [COUNTRY], and what specific incentives are available?",
      "What experience do you want visitors from [MEDIA_COUNTRY] to take away from their time in the province?",
      "What innovative policies are you promoting to ensure the province remains a leading business hub?",
      "What particular sustainability and environmental initiatives are you leading to improve residents' quality of life and attract responsible investment?",
      "How has your previous experience in different roles shaped your leadership style?"
    ]
  }
};

// ─── State ────────────────────────────────────────────────────────────────────

let selectedType = null;

// ─── DOM refs ─────────────────────────────────────────────────────────────────

let elType, elName, elTitle, elOrg, elCountry, elPub, elMedia;
let elResearchSection, elResearchTopics, elStage1Actions;
let elStage1, elStage2, elQuestionsContainer, elStage2Meta, elSelectedCount;

// ─── Init ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  elType       = document.getElementById('f-type');
  elName       = document.getElementById('f-name');
  elTitle      = document.getElementById('f-title');
  elOrg        = document.getElementById('f-org');
  elCountry    = document.getElementById('f-country');
  elPub        = document.getElementById('f-pub');
  elMedia      = document.getElementById('f-media');

  elResearchSection  = document.getElementById('research-section');
  elResearchTopics   = document.getElementById('research-topics');
  elStage1Actions    = document.getElementById('stage1-actions');
  elStage1           = document.getElementById('stage-1');
  elStage2           = document.getElementById('stage-2');
  elQuestionsContainer = document.getElementById('questions-container');
  elStage2Meta       = document.getElementById('stage2-meta');
  elSelectedCount    = document.getElementById('selected-count');

  elType.addEventListener('change', onTypeChange);
  document.getElementById('btn-research').addEventListener('click', onGenerateResearch);
  document.getElementById('btn-generate').addEventListener('click', onGenerateQuestions);
  document.getElementById('btn-copy').addEventListener('click', onCopy);
  document.getElementById('btn-download').addEventListener('click', onDownload);
  document.getElementById('btn-back').addEventListener('click', onBack);

  // Save basic fields on input
  [elName, elTitle, elOrg, elCountry, elPub, elMedia].forEach(el => {
    el.addEventListener('input', saveBasicFields);
  });

  restoreSession();
});

// ─── Type selection ───────────────────────────────────────────────────────────

function onTypeChange() {
  selectedType = elType.value;
  const rulesCard = document.getElementById('rules-card');
  if (!selectedType || !TEMPLATES[selectedType]) {
    elResearchSection.hidden = true;
    elStage1Actions.hidden = true;
    if (rulesCard) rulesCard.hidden = true;
    return;
  }
  renderResearchTopics(selectedType);
  elResearchSection.hidden = false;
  elStage1Actions.hidden = false;
  if (rulesCard) rulesCard.hidden = false;
  saveBasicFields();
}

// ─── Research topics ──────────────────────────────────────────────────────────

function renderResearchTopics(type) {
  const tmpl = TEMPLATES[type];
  elResearchTopics.innerHTML = '';

  tmpl.topics.forEach((topic, i) => {
    // Split guide into description and S1 hint (separated by \n→)
    const guideParts = topic.guide.split(/\n→\s*/);
    const guideMain = escapeHtml(guideParts[0].trim());
    const guideHint = guideParts[1] ? escapeHtml(guideParts[1].trim()) : null;
    const hintHtml  = guideHint
      ? `<span class="topic-guide-hint">→ ${guideHint}</span>`
      : '';

    const isLeadership = i === tmpl.topics.length - 1;
    const placeholder  = isLeadership
      ? 'List as: Company — Role. Company — Role. (No years, no current role. Earliest first.) The app builds S1 automatically.'
      : 'Write research notes here. The first sentence becomes the question lead-in (S1).';

    const div = document.createElement('div');
    div.className = 'topic-card';
    div.innerHTML = `
      <div class="topic-header">
        <span class="topic-num">${i + 1}</span>
        <div class="topic-meta">
          <div class="topic-label">${escapeHtml(topic.label)}</div>
          <div class="topic-guide">${guideMain}${hintHtml}</div>
        </div>
      </div>
      <textarea
        id="t${i}"
        class="topic-textarea"
        placeholder="${escapeHtml(placeholder)}"
        rows="4"
        spellcheck="true"
      ></textarea>
    `;
    elResearchTopics.appendChild(div);
    div.querySelector('textarea').addEventListener('input', saveResearch);
  });

  loadResearch(type);
}

// ─── Stage 1: Generate Research (API) ────────────────────────────────────────

async function onGenerateResearch() {
  const meta = getBasicFields();
  const missing = validateFields(meta);
  if (missing.length) { showFieldErrors(missing); return; }

  const tmpl = TEMPLATES[meta.type];
  setLoading('research', true);
  clearStage1Error();

  try {
    const res = await fetch('/api/research', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:           meta.name,
        title:          meta.title,
        org:            meta.org,
        country:        meta.country,
        publication:    meta.pub,
        media_country:  meta.media,
        interviewee_type: meta.type,
        template_label: tmpl.label,
        topics:         tmpl.topics.map(t => t.label),
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Research generation failed.');

    // Fill textareas with AI-generated research
    (data.research || []).forEach((text, i) => {
      const ta = document.getElementById(`t${i}`);
      if (ta && text && text !== 'N/A') ta.value = text;
    });
    saveResearch();

    // Unlock Generate Questions
    const btnQ = document.getElementById('btn-generate');
    btnQ.disabled = false;
    btnQ.dataset.ready = '1';

    const hint = document.getElementById('action-hint');
    if (hint) hint.innerHTML = 'Research generated. Review and edit the topics below, then click <strong>Generate Questions →</strong>';

  } catch (err) {
    showStage1Error(err.message);
  } finally {
    setLoading('research', false);
  }
}

// ─── Stage 2: Generate Questions (API) ───────────────────────────────────────

async function onGenerateQuestions() {
  const meta = getBasicFields();
  const tmpl = TEMPLATES[meta.type];
  const research = getResearchData(tmpl.topics.length);

  setLoading('generate', true);
  clearStage1Error();

  try {
    const res = await fetch('/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:             meta.name,
        title:            meta.title,
        org:              meta.org,
        country:          meta.country,
        publication:      meta.pub,
        media_country:    meta.media,
        interviewee_type: meta.type,
        template_label:   tmpl.label,
        topics:           tmpl.topics.map(t => t.label),
        s2_questions:     tmpl.s2,
        research:         research,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Question generation failed.');

    const questions = (data.questions || '')
      .split(/\n\n+/)
      .map(q => q.trim())
      .filter(Boolean);

    renderStage2(questions, meta);
    elStage1.hidden = true;
    elStage2.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });

  } catch (err) {
    showStage1Error(err.message);
  } finally {
    setLoading('generate', false);
  }
}

function setLoading(which, on) {
  const btn   = document.getElementById(`btn-${which}`);
  const label = document.getElementById(`${which}-label`);
  const spin  = document.getElementById(`${which}-spinner`);
  if (!btn) return;
  // Keep "Generate Questions" disabled until research is ready
  btn.disabled = on || (which === 'generate' && !btn.dataset.ready);
  if (label) label.textContent = on
    ? (which === 'research' ? 'Generating research…' : 'Generating questions…')
    : (which === 'research' ? 'Generate Research'    : 'Generate Questions →');
  if (spin) spin.classList.toggle('hidden', !on);
}

function showStage1Error(msg) {
  const el = document.getElementById('stage1-error');
  if (el) { el.textContent = msg; el.classList.remove('hidden'); }
}

function clearStage1Error() {
  const el = document.getElementById('stage1-error');
  if (el) el.classList.add('hidden');
}

// ─── Stage 2 ──────────────────────────────────────────────────────────────────

function renderStage2(questions, meta) {
  elStage2Meta.textContent =
    `${meta.name} — ${meta.title}, ${meta.org} | ${meta.pub} (${meta.media} audience)`;

  elQuestionsContainer.innerHTML = '';

  questions.forEach((q, i) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.innerHTML = `
      <div class="q-card-header">
        <label class="q-label">
          <input type="checkbox" class="q-check" data-index="${i}" checked />
          Q${i + 1}
        </label>
      </div>
      <textarea class="q-textarea" data-index="${i}" rows="4">${escapeHtml(q)}</textarea>
    `;
    elQuestionsContainer.appendChild(card);
    card.querySelector('.q-check').addEventListener('change', updateSelectedCount);
  });

  updateSelectedCount();
}

function updateSelectedCount() {
  const total = document.querySelectorAll('.q-check').length;
  const selected = document.querySelectorAll('.q-check:checked').length;
  elSelectedCount.textContent = `${selected} of ${total} selected`;
  elSelectedCount.className = selected === 8 ? 'count-badge count-ok' : 'count-badge';
}

// ─── Export ───────────────────────────────────────────────────────────────────

function getSelectedText() {
  const checks = document.querySelectorAll('.q-check');
  const texts = [];
  checks.forEach((cb, i) => {
    if (!cb.checked) return;
    const ta = document.querySelector(`.q-textarea[data-index="${i}"]`);
    if (ta && ta.value.trim()) texts.push(ta.value.trim());
  });
  return texts;
}

function onCopy() {
  const qs = getSelectedText();
  if (!qs.length) { alert('No questions selected.'); return; }
  navigator.clipboard.writeText(qs.join('\n\n')).then(() => {
    const btn = document.getElementById('btn-copy');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy Selected';
      btn.classList.remove('copied');
    }, 2200);
  });
}

function onDownload() {
  const qs = getSelectedText();
  if (!qs.length) { alert('No questions selected.'); return; }
  const name = elName.value.trim() || 'Interview';
  const blob = new Blob([qs.join('\n\n')], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = `${name.replace(/\s+/g, '_')}_Questions.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function onBack() {
  elStage2.hidden = true;
  elStage1.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getBasicFields() {
  return {
    type:    elType.value,
    name:    elName.value.trim(),
    title:   elTitle.value.trim(),
    org:     elOrg.value.trim(),
    country: elCountry.value.trim(),
    pub:     elPub.value.trim(),
    media:   elMedia.value.trim(),
  };
}

function validateFields(meta) {
  const required = ['type','name','title','org','country','pub','media'];
  return required.filter(k => !meta[k]);
}

const FIELD_IDS = { type:'f-type', name:'f-name', title:'f-title', org:'f-org',
  country:'f-country', pub:'f-pub', media:'f-media' };

function showFieldErrors(missing) {
  // Clear existing errors
  document.querySelectorAll('.field-error').forEach(el => el.classList.remove('field-error'));
  missing.forEach(key => {
    const el = document.getElementById(FIELD_IDS[key]);
    if (el) el.classList.add('field-error');
  });
  const first = document.getElementById(FIELD_IDS[missing[0]]);
  if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  // Remove error class on input
  missing.forEach(key => {
    const el = document.getElementById(FIELD_IDS[key]);
    if (el) el.addEventListener('input', () => el.classList.remove('field-error'), { once: true });
  });
}

function getResearchData(count) {
  return Array.from({ length: count }, (_, i) => {
    const ta = document.getElementById(`t${i}`);
    return ta ? ta.value.trim() : '';
  });
}

function firstSentence(text) {
  if (!text) return '';
  const trimmed = text.trim();
  // A period ends a sentence only if NOT immediately followed by a digit (decimal point guard: 3.7, USD 1.5 bn)
  // or another period (...). ! and ? always end a sentence.
  const m = trimmed.match(/^[\s\S]+?(?:[!?]|\.(?!\d|\.))(?=\s|$)/);
  if (m) return m[0].trim();
  return trimmed.split('\n')[0].trim();
}

// Builds the Q10 leadership S1 from a "Company — Role" list.
// Rules (from Chatgpt Clarifications.docx):
//   • Never mention current role or title
//   • Ignore years — maintain logical (chronological) order
//   • Mention specific companies and roles only, no project descriptions
//   • Use assertive constructions: "You served as...", "You held..."
function buildLeadershipS1(text) {
  if (!text || !text.trim()) return '';

  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
  const roles = [];

  for (const line of lines) {
    // Match "Company — Role", "Company – Role", "Company - Role", or "Company: Role"
    const m = line.match(/^(.+?)\s*(?:[—–\-]|:)\s*(.+)$/);
    if (m) {
      const company = m[1].trim().replace(/\.$/, '');
      const role    = m[2].trim().replace(/\.$/, '');
      // Skip if it looks like it contains a year-only line or is clearly a current-role marker
      roles.push({ company, role });
    }
  }

  if (!roles.length) return firstSentence(text);

  if (roles.length === 1) {
    return `You served as ${roles[0].role} at ${roles[0].company}.`;
  }
  if (roles.length === 2) {
    return `You served as ${roles[0].role} at ${roles[0].company} and ${roles[1].role} at ${roles[1].company}.`;
  }
  const allButLast = roles.slice(0, -1).map(r => `${r.role} at ${r.company}`).join(', ');
  const last = roles[roles.length - 1];
  return `You served as ${allButLast}, and ${last.role} at ${last.company}.`;
}

function fillPlaceholders(s, meta) {
  return s
    .replace(/\[MEDIA_COUNTRY\]/g, meta.media)
    .replace(/\[COUNTRY\]/g, meta.country)
    .replace(/\[SECTOR\]/g, meta.sector || 'the sector')
    .replace(/\[ORG\]/g, meta.org);
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ─── Persistence ──────────────────────────────────────────────────────────────

function saveBasicFields() {
  try {
    localStorage.setItem('iq_basic', JSON.stringify(getBasicFields()));
  } catch {}
}

function saveResearch() {
  if (!selectedType || !TEMPLATES[selectedType]) return;
  try {
    const count = TEMPLATES[selectedType].topics.length;
    const data = getResearchData(count);
    localStorage.setItem(`iq_research_${selectedType}`, JSON.stringify(data));
  } catch {}
}

function loadResearch(type) {
  try {
    const saved = JSON.parse(localStorage.getItem(`iq_research_${type}`));
    if (!Array.isArray(saved)) return;
    saved.forEach((val, i) => {
      const ta = document.getElementById(`t${i}`);
      if (ta && val) ta.value = val;
    });
  } catch {}
}

function restoreSession() {
  try {
    const basic = JSON.parse(localStorage.getItem('iq_basic'));
    if (!basic) return;
    if (basic.type)    elType.value    = basic.type;
    if (basic.name)    elName.value    = basic.name;
    if (basic.title)   elTitle.value   = basic.title;
    if (basic.org)     elOrg.value     = basic.org;
    if (basic.country) elCountry.value = basic.country;
    if (basic.pub)     elPub.value     = basic.pub;
    if (basic.media)   elMedia.value   = basic.media;

    if (basic.type && TEMPLATES[basic.type]) {
      selectedType = basic.type;
      renderResearchTopics(basic.type);
      elResearchSection.hidden = false;
      elStage1Actions.hidden = false;
      const rulesCard = document.getElementById('rules-card');
      if (rulesCard) rulesCard.hidden = false;
    }
  } catch {}
}
