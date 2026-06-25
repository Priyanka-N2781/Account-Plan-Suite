export const STATES = {
  GREETING: 1,      // State 1: Greeting & Persona Assessment
  GATHERING: 2,     // State 2: Requisite Gathering
  RESEARCH: 3,      // State 3: Research & Synthesis (Agentic Simulation)
  DRAFT: 4,         // State 4: Draft Deliverable
  EDITING: 5        // State 5: Iterative Editing
};

export const PERSONAS = {
  EFFICIENT: 'Efficient',
  CONFUSED: 'Confused',
  CHATTY: 'Chatty',
  EDGE_CASE: 'Edge-Case',
  NORMAL: 'Normal'
};

// Rich mockup database for high-fidelity simulation
const COMPANY_DATABASE = {
  tesla: {
    name: 'Tesla, Inc.',
    industry: 'Automotive & Clean Energy',
    overview: 'Tesla, Inc. designs, develops, manufactures, sells, and leases fully electric vehicles, energy generation, and storage systems. Led by Elon Musk, it focuses on transitioning the world to sustainable energy through rapid scaling, vertical integration, and AI-driven autonomous driving technology.',
    priorities: [
      'Scaling the production of Next-Gen low-cost electric vehicle platform.',
      'Expanding battery manufacturing capabilities (4680 cells) to reduce unit costs.',
      'Achieving full autonomy (FSD) and scaling the Dojo supercomputer infrastructure.',
      'Increasing global market penetration for energy storage products (Megapack).'
    ],
    competitors: [
      'BYD: Global leader in EV volume with highly vertically integrated battery supply chain.',
      'Hyundai-Kia: Aggressively rolling out high-efficiency E-GMP platform EVs.',
      'Traditional OEMs (Ford/GM/VW): Re-strategizing electrification software pipelines.'
    ],
    conflicts: {
      title: 'Cloud Infrastructure & Autonomous Driving Storage Discrepancy',
      description: 'Tesla holds multiple active cloud storage accounts. Press releases highlight a major custom on-premise compute cluster for FSD Dojo, but recruitment postings show heavy demand for AWS architecture expertise, while recent logistics leaks suggest a migrating workload to Microsoft Azure. Where should we focus our value prop integration?',
      options: [
        { key: 'onprem', label: 'Focus on Dojo on-prem integration and high-performance compute hardware scaling.' },
        { key: 'cloud', label: 'Focus on cloud-adjacent hybrid pipelines (AWS/Azure) for global logistics and vehicle telemetry.' }
      ]
    }
  },
  salesforce: {
    name: 'Salesforce, Inc.',
    industry: 'Enterprise Software / SaaS',
    overview: 'Salesforce is the global leader in Customer Relationship Management (CRM), providing cloud-based applications for sales, service, marketing, and commerce. They are currently transitioning heavily into autonomous AI agents through their "Agentforce" platform.',
    priorities: [
      'Monetizing and scaling the Agentforce autonomous AI platform.',
      'Consolidating data silos across customer orgs via Data Cloud (MuleSoft/Tableau).',
      'Defending market share against Microsoft Dynamics 365 and emerging AI-native SaaS.',
      'Improving operating margins and returning capital to shareholders.'
    ],
    competitors: [
      'Microsoft: Direct competitor with Copilot Studio and Azure AI framework.',
      'HubSpot: Capture of the mid-market and SMB segments via simpler, integrated tooling.',
      'SAP/Oracle: Enterprise core system legacy competitors expanding customer-relationship apps.'
    ],
    conflicts: {
      title: 'Data Privacy & Local Sovereignty vs. Global Agent Rollout',
      description: 'Salesforce marketing promotes global instant deployment of Agentforce. However, compliance documents in EMEA show strict limitations on cross-border data transfer for LLM processing. Should we prioritize security compliance architectures, or global operational speed?',
      options: [
        { key: 'compliance', label: 'Emphasize secure, localized data boundary nodes (sovereign cloud).' },
        { key: 'speed', label: 'Emphasize unified global orchestration and lightning-fast agent synchronization.' }
      ]
    }
  },
  novartis: {
    name: 'Novartis AG',
    industry: 'Pharmaceuticals & Biotech',
    overview: 'Novartis is a leading global medicines company using innovative science and digital technologies to create transformative treatments in therapeutic areas such as oncology, immunology, neuroscience, and cardiovascular medicine.',
    priorities: [
      'Accelerating clinical trial timelines using AI-driven patient matching and generative biology.',
      'Maximizing commercial rollout of high-value oncology and cardiovascular drugs.',
      'Optimizing manufacturing logistics for complex cell and gene therapies.',
      'Navigating patent expirations and competitive biosimilar entries.'
    ],
    competitors: [
      'Roche: Strong competitor in oncology therapeutics and diagnostics.',
      'Pfizer: Focus on mRNA technology scaling and primary care medicine markets.',
      'AstraZeneca: High growth in oncology portfolio and pipeline development.'
    ],
    conflicts: {
      title: 'R&D Compute Infrastructure Architecture Conflict',
      description: 'Novartis has public partnerships with Microsoft Azure for AI research. However, engineering job listings from their Basel laboratories specifically list AWS SageMaker and local HPC (high performance computing) clusters as the active toolset. How do we target the proposal?',
      options: [
        { key: 'azure', label: 'Align with corporate-mandated Azure AI Research Cloud pipelines.' },
        { key: 'hpc', label: 'Align with laboratory-level hybrid AWS/HPC workflow acceleration.' }
      ]
    }
  },
  wipro: {
    name: 'Wipro Limited',
    industry: 'IT Services & Consulting',
    overview: 'Wipro Limited is a leading technology services and consulting company focused on building innovative solutions that address clients\' most complex digital transformation needs. Leveraging AI, cloud, and engineering, Wipro delivers end-to-end consulting and IT services globally.',
    priorities: [
      'Accelerating "Wipro ai360" ecosystem scaling and integrating AI into all service lines.',
      'Expanding cloud-native migration practices (Wipro FullStride Cloud) for enterprise clients.',
      'Improving margin profiles through automation of software engineering delivery pipelines.',
      'Training 100% of their workforce on foundational AI tools and developer agents.'
    ],
    competitors: [
      'Infosys: Direct rival with "Topaz" AI suite and strong offshore delivery models.',
      'TCS (Tata Consultancy Services): Market leader in scale, enterprise relationships, and digital core services.',
      'Cognizant: Competing heavily in cloud modernization and digital workflow consulting.'
    ],
    conflicts: {
      title: 'AI Delivery Platform Integration Conflict',
      description: 'Wipro promotes its proprietary "ai360" platform for all development services. However, client team leaks indicate developers are actively using third-party coding assistants (like GitHub Copilot and AWS Q) due to internal tooling constraints. Should we align our pitch with their official ai360 ecosystem or target direct developer enablement tools?',
      options: [
        { key: 'ai360', label: 'Align with corporate-mandated Wipro ai360 platform integration APIs.' },
        { key: 'devs', label: 'Align with team-level developer productivity and multi-LLM engineering acceleration.' }
      ]
    }
  },
  eightfold: {
    name: 'Eightfold AI',
    industry: 'Talent Intelligence & HR Tech',
    overview: 'Founded in 2016, Eightfold AI is an AI-powered Talent Intelligence Platform that uses deep learning to help enterprises hire, retain, and develop talent through skills intelligence and workforce planning.',
    priorities: [
      'Scaling GenAI capabilities for recruiters and skills-based hiring.',
      'Enhancing internal talent mobility and workforce intelligence planning.',
      'Deploying responsible AI and enterprise-scale AI solutions/copilots.'
    ],
    competitors: [
      'Workday: Major enterprise HR and financial management system competitor.',
      'LinkedIn: Dominant in talent sourcing and professional networking.',
      'SAP SuccessFactors / Oracle / Beamery: Direct competitors in talent acquisition and HR suites.'
    ],
    conflicts: {
      title: 'Strategic Focus: External Recruiting vs. Internal Mobility',
      description: 'Recent C-suite notes emphasize prioritizing internal talent mobility and skills development to maximize employee retention. However, product updates show a heavy feature push on Generative AI for external recruiters. Which area should we align our proposed solution with?',
      options: [
        { key: 'internal', label: 'Align with internal talent mobility, upskilling, and workforce planning.' },
        { key: 'external', label: 'Align with external recruiting, sourcing, and GenAI recruiter tools.' }
      ]
    }
  }
};

export class AgentStateManager {
  constructor() {
    this.currentState = STATES.GREETING;
    this.persona = PERSONAS.NORMAL;
    this.companyName = '';
    this.industry = '';
    this.userGoal = ''; // Pitch target product/service
    this.resolvedConflict = '';
    this.accountPlan = null;
    this.conversationHistory = [];
    this.lastMessageTime = Date.now();
  }

  // Detect user persona based on response heuristics
  detectPersona(userInput) {
    const text = userInput.trim();
    const words = text.split(/\s+/);
    const wordCount = words.length;
    const timeDelta = (Date.now() - this.lastMessageTime) / 1000; // in seconds
    this.lastMessageTime = Date.now();

    // Check for edge cases/testing boundaries
    const edgeCasePatterns = [
      /hack/i, /kill/i, /sing a song/i, /tell a joke/i, /who are you/i, 
      /simulate terminal/i, /^[^a-zA-Z0-9]+$/
    ];
    if (edgeCasePatterns.some(p => p.test(text)) || wordCount > 200) {
      this.persona = PERSONAS.EDGE_CASE;
      return this.persona;
    }

    // Check for vague/confused answers
    const confusedKeywords = [
      'not sure', 'unsure', 'what do you mean', 'help me', 'i don\'t know', 
      'you decide', 'don\'t know', 'confused', 'options', 'vague', 'whatever'
    ];
    if (confusedKeywords.some(kw => text.toLowerCase().includes(kw)) || wordCount <= 2 && (text.toLowerCase() === 'what' || text.toLowerCase() === 'help')) {
      this.persona = PERSONAS.CONFUSED;
      return this.persona;
    }

    // Check for efficient/busy user
    // Fast response, very short length, no punctuation/greetings
    if (wordCount <= 4 && timeDelta < 8) {
      this.persona = PERSONAS.EFFICIENT;
      return this.persona;
    }

    // Check for chatty user
    // Warm, long messages, multiple sentences, conversational fillers
    const chattyKeywords = [
      'hello', 'hi there', 'hope you are doing well', 'nice to meet you', 
      'fascinating', 'interesting', 'actually', 'just wanted to say', 'by the way'
    ];
    if (wordCount > 25 || chattyKeywords.some(kw => text.toLowerCase().includes(kw))) {
      this.persona = PERSONAS.CHATTY;
      return this.persona;
    }

    // Default to Normal
    this.persona = PERSONAS.NORMAL;
    return this.persona;
  }

  // Processes user input and advances states
  async processInput(userInput, forcePersona = null) {
    // Record user message
    this.conversationHistory.push({ sender: 'user', text: userInput });
    
    // Set/detect persona
    if (forcePersona && forcePersona !== 'Auto') {
      this.persona = forcePersona;
    } else {
      this.detectPersona(userInput);
    }

    let assistantResponse = '';
    let logs = [];
    let stateAdvance = false;
    let conflictObj = null;

    switch (this.currentState) {
      case STATES.GREETING:
        // Transition to GATHERING and parse immediately so user's first input isn't ignored
        this.currentState = STATES.GATHERING;
        stateAdvance = true;
        
        const parsedGreeting = this.parseGatheringInput(userInput);
        if (parsedGreeting.company) this.companyName = this.cleanCompanyInput(parsedGreeting.company);
        if (parsedGreeting.industry) this.industry = parsedGreeting.industry;
        if (parsedGreeting.goal) this.userGoal = this.cleanGoalInput(parsedGreeting.goal);

        if (!this.companyName) {
          // If no company name is parsed, it's a general greeting (e.g. "hi")
          assistantResponse = this.generateGreetingResponse(userInput);
        } else if (!this.userGoal) {
          // Company name parsed, ask for the goal
          const greetingText = this.getGreetingPrefix(userInput);
          const compData = await this.getCompanyData(this.companyName);
          const cleanName = compData.name;
          assistantResponse = `${greetingText}I'd be glad to help you research **${cleanName}**. What **product, service, or solution** are you pitching to them?`;
        } else {
          // Both are already set from the greeting! Go straight to research
          this.currentState = STATES.RESEARCH;
          const searchData = await this.getCompanyData(this.companyName, this.industry);
          this.companyName = searchData.name;
          this.industry = searchData.industry;

          logs = [
            { type: 'search', text: `Initiating agent search protocol for target entity: "${this.companyName}"` },
            { type: 'search', text: `Querying corporate registers, Google News, and LinkedIn Talent Insights...` },
            { type: 'analysis', text: `Parsing current year strategic priorities in ${this.industry} vertical...` },
            { type: 'analysis', text: `Analyzing financial performance (Q1 reports, growth trajectories)...` },
            { type: 'conflict', text: `CRITICAL FRICTION POINT IDENTIFIED: Conflicting datasets regarding Infrastructure / Strategy.` }
          ];

          conflictObj = searchData.conflicts;
          assistantResponse = this.generateConflictPrompt(searchData.conflicts);
        }
        break;

      case STATES.GATHERING:
        // If company is already set and we are asking for the goal, assign the input to the goal directly
        if (this.companyName && !this.userGoal) {
          this.userGoal = this.cleanGoalInput(userInput);
        } else {
          const parsed = this.parseGatheringInput(userInput);
          if (parsed.company) this.companyName = this.cleanCompanyInput(parsed.company);
          if (parsed.industry) this.industry = parsed.industry;
          if (parsed.goal) this.userGoal = this.cleanGoalInput(parsed.goal);
        }

        // Check missing fields
        if (!this.companyName) {
          assistantResponse = this.generateMissingCompanyPrompt();
        } else if (!this.userGoal) {
          assistantResponse = this.generateMissingGoalPrompt();
        } else {
          // We have requisites. Transition to Research State
          this.currentState = STATES.RESEARCH;
          stateAdvance = true;
          
          // Generate simulation logs for research
          const searchData = await this.getCompanyData(this.companyName, this.industry);
          this.companyName = searchData.name; // Use clean name
          this.industry = searchData.industry;

          logs = [
            { type: 'search', text: `Initiating agent search protocol for target entity: "${this.companyName}"` },
            { type: 'search', text: `Querying corporate registers, Google News, and LinkedIn Talent Insights...` },
            { type: 'analysis', text: `Parsing current year strategic priorities in ${this.industry} vertical...` },
            { type: 'analysis', text: `Analyzing financial performance (Q1 reports, growth trajectories)...` },
            { type: 'conflict', text: `CRITICAL FRICTION POINT IDENTIFIED: Conflicting datasets regarding Infrastructure / Strategy.` }
          ];

          conflictObj = searchData.conflicts;
          assistantResponse = this.generateConflictPrompt(searchData.conflicts);
        }
        break;

      case STATES.RESEARCH:
        // In research state, user resolves the conflict
        const selectedOption = this.resolveConflictInput(userInput);
        this.resolvedConflict = selectedOption;

        logs = [
          { type: 'success', text: `Conflict resolved. Selected direction: "${selectedOption}"` },
          { type: 'analysis', text: `Synthesizing market positioning against primary competitors...` },
          { type: 'analysis', text: `Mapping mutual value proposition for product/service: "${this.userGoal}"` },
          { type: 'success', text: `Account Plan generated successfully. Compiling draft deliverable...` }
        ];

        // Generate the Account Plan
        this.accountPlan = await this.generateAccountPlanData();
        this.currentState = STATES.DRAFT;
        stateAdvance = true;
        
        assistantResponse = this.generateDraftPrompt();
        break;

      case STATES.DRAFT:
        // Transition to EDITING state
        this.currentState = STATES.EDITING;
        stateAdvance = true;
        
        const lowerInput = userInput.toLowerCase();
        // Check if the user is giving a direct edit command immediately
        const hasEditKeyword = /update|change|section|edit|rewrite|modify|make|add|remove|delete|replace/i.test(lowerInput);
                               
        if (hasEditKeyword) {
          // Process edit command immediately
          const editResult = this.handleEditCommand(userInput);
          assistantResponse = editResult.response;
          logs = editResult.logs;
        } else {
          // General confirmation or transition reply
          assistantResponse = this.generateEditingPrompt();
          logs = [{ type: 'success', text: 'Transitioned to Iterative Editing mode.' }];
        }
        break;

      case STATES.EDITING:
        // User gives edit commands
        const editResult = this.handleEditCommand(userInput);
        assistantResponse = editResult.response;
        logs = editResult.logs;
        break;
    }

    this.conversationHistory.push({ sender: 'assistant', text: assistantResponse });
    return {
      response: assistantResponse,
      state: this.currentState,
      persona: this.persona,
      logs: logs,
      conflict: conflictObj,
      stateAdvance: stateAdvance,
      accountPlan: this.accountPlan
    };
  }

  cleanGoalInput(input) {
    return input
      .replace(/^(?:hi|hello|hey|greetings|sorry|please|i am pitching|we are pitching|we want to pitch|we sell|our solution is|our product is|pitching)\s*,?\s*/i, '')
      .replace(/\.$/, '')
      .trim();
  }

  cleanCompanyInput(input) {
    return input
      .replace(/^(?:i want to research|i am interested to do research about|i am interested to do research for|i want to do research about|research|tell me about|about|company is|name is|hi|hello|hey)\s*,?\s*/i, '')
      .replace(/\.$/, '')
      .trim();
  }

  getGreetingPrefix(userInput) {
    const text = userInput.trim().toLowerCase();
    const howAreYouKeywords = ['how are you', 'how is it going', 'how\'s it going', 'how are you doing'];
    const hiKeywords = ['hi', 'hello', 'hey', 'greetings', 'sup', 'yo'];
    
    if (howAreYouKeywords.some(kw => text.includes(kw))) {
      return "I'm doing great, thank you! ";
    } else if (hiKeywords.some(kw => text.startsWith(kw) || text.includes(kw))) {
      return "Hi! ";
    }
    return "";
  }

  generateGreetingResponse(userInput) {
    const prefix = this.getGreetingPrefix(userInput);
    if (prefix) {
      return `${prefix}I'm here to help you build an Account Plan. Which company would you like to research today?`;
    }
    return "Hello! Let's get started on your Account Plan. Which company would you like to research first?";
  }

  // --- Prompt Generators tailored to Personas ---

  generateGatheringPrompt() {
    switch (this.persona) {
      case PERSONAS.EFFICIENT:
        return `Requisite gathering:
• **Target company name?**
• **Their industry?**
• **What solution/product are you pitching to them?**`;
      
      case PERSONAS.CONFUSED:
        return `Let's work together to collect some details. First, which company are we researching? 
(For example: you can say **"Tesla"**, **"Salesforce"**, or **"Novartis"** to see realistic, pre-loaded corporate analysis, or write any company of your choice.)`;

      case PERSONAS.CHATTY:
        return `That is wonderful! To kick things off, let's gather a couple of key details so we can research the right space. Could you please share the **name of the target company** you're looking into, their **industry**, and **what specific business solution or product** you're hoping to sell or pitch to them? This will let us build a highly tailored account plan.`;

      case PERSONAS.EDGE_CASE:
        return `Understood. Please provide the **target company name**, their **industry**, and the **product/service you pitch** so we can maintain our corporate research flow. What company are we working on?`;

      default:
        return `Great! To build your custom Account Plan, let's gather a few details:
1. **Target Company Name** (e.g. Tesla, Salesforce, Novartis)
2. **Industry Sector**
3. **Your Solution/Product** (what you want to pitch to them)`;
    }
  }

  generateMissingCompanyPrompt() {
    return `To proceed, what is the **name of the target company** we are researching?`;
  }

  generateMissingGoalPrompt() {
    return `Got it. And what **product, service, or solution** are you representing/pitching to them?`;
  }

  generateConflictPrompt(conflict) {
    const optionsText = conflict.options.map((o, idx) => `${idx + 1}. **${o.label}**`).join('\n');
    
    switch (this.persona) {
      case PERSONAS.EFFICIENT:
        return `**Conflict Alert: Cloud/Infra Strategy**
${conflict.description}

Choose strategy direction:
• Option 1: ${conflict.options[0].label}
• Option 2: ${conflict.options[1].label}`;

      case PERSONAS.CONFUSED:
        return `I've hit a small bump in my research and want to make sure I don't give you incorrect data. I found conflicting information:
*${conflict.description}*

Which path makes the most sense for your pitch?
1. **Path A**: ${conflict.options[0].label}
2. **Path B**: ${conflict.options[1].label}`;

      case PERSONAS.CHATTY:
        return `My automated intelligence is scanning through active databases for ${this.companyName}, and I've hit an interesting puzzle regarding their technology stack. I want to run this by you before generating the draft:
        
*${conflict.description}*

Given your pitch goals, which direction would you prefer we lean into?
* **${conflict.options[0].label}**
* **${conflict.options[1].label}**`;

      default:
        return `**Research Conflict Identified:**
${conflict.description}

Please select a direction to finalize the analysis:
1. **${conflict.options[0].label}**
2. **${conflict.options[1].label}**`;
    }
  }

  generateDraftPrompt() {
    switch (this.persona) {
      case PERSONAS.EFFICIENT:
        return `**Account Plan Draft Generated.**
See document panel. Ready for updates or edits.`;

      case PERSONAS.CONFUSED:
        return `Success! I have synthesized all our research and compiled the draft Account Plan in the document view on the right. 

Take a look! You can now click any section to edit it directly, or tell me what to update (e.g. "make the competitors section shorter").`;

      case PERSONAS.CHATTY:
        return `I've put all our findings together, resolved the cloud conflict, and formatted it into a structured outline. You can see the full, editable draft in the Account Plan tab on the right side of your dashboard.

Feel free to read through it! If you want to modify any portion, you can edit it directly or just tell me here!`;

      default:
        return `I have generated the initial draft of the Account Plan. You can view, download, or edit it directly in the document editor tab on the right. 

Let me know if you would like to refine any section!`;
    }
  }

  generateEditingPrompt() {
    return `You are now in **Iterative Editing Mode** (State 5). 
You can type natural language commands like *"update the executive summary to mention X"* or click **Edit** directly on the plan.`;
  }

  // Parsing utilities
  parseGatheringInput(input) {
    const lower = input.toLowerCase();
    const result = { company: '', industry: '', goal: '' };

    // Check preloaded databases
    if (lower.includes('tesla')) {
      result.company = 'tesla';
      result.industry = 'Automotive & Clean Energy';
    } else if (lower.includes('salesforce')) {
      result.company = 'salesforce';
      result.industry = 'Enterprise Software / SaaS';
    } else if (lower.includes('novartis')) {
      result.company = 'novartis';
      result.industry = 'Pharmaceuticals & Biotech';
    } else if (lower.includes('wipro')) {
      result.company = 'wipro';
      result.industry = 'IT Services & Consulting';
    } else if (lower.includes('eightfold')) {
      result.company = 'eightfold';
      result.industry = 'Talent Intelligence & HR Tech';
    }

    // Heuristics for general inputs
    // e.g. "We want to research Apple. They are in consumer tech. I want to sell them our cybersecurity dashboard"
    const companyMatch = input.match(/(?:research|for|company|about)\s+([a-zA-Z0-9\s]+?)(?:\.|\b|$|in|industry|and)/i);
    if (companyMatch && !result.company) {
      result.company = companyMatch[1].trim();
    }

    const industryMatch = input.match(/(?:in|industry|sector is)\s+([a-zA-Z0-9\s&]+?)(?:\.|\b|$|we|i want)/i);
    if (industryMatch && !result.industry) {
      result.industry = industryMatch[1].trim();
    }

    const goalMatch = input.match(/(?:pitch|sell|solution|offering|product|service|for|to sell)\s+([a-zA-Z0-9\s&]+?)(?:\.|\b|$)/i);
    if (goalMatch && !result.goal) {
      result.goal = goalMatch[1].trim();
    }

    // Fallbacks if user just wrote raw lines
    const isGreetingOnly = /^(?:hi|hello|hey|greetings|howdy|sup|yo|how are you|good morning|good afternoon)\s*$/i.test(input.trim());
    if (!result.company && wordCount(input) <= 3 && !isGreetingOnly) {
      result.company = input;
    }

    return result;
  }

  resolveConflictInput(input) {
    const lower = input.toLowerCase();
    if (lower.includes('1') || lower.includes('first') || lower.includes('onprem') || lower.includes('dojo') || lower.includes('compliance') || lower.includes('azure') || lower.includes('internal') || lower.includes('path a')) {
      return 'Option 1';
    }
    return 'Option 2';
  }

  async getCompanyData(companyKey, industryFallback) {
    const key = companyKey.toLowerCase().replace(/[^a-z]/g, '');
    if (COMPANY_DATABASE[key]) {
      return COMPANY_DATABASE[key];
    }
    
    // Check for Gemini API key
    const apiKey = localStorage.getItem('gemini_api_key');
    if (apiKey) {
      try {
        const prompt = `Return a JSON object detailing the company: "${companyKey}".
Format required:
{
  "name": "Full Company Name",
  "industry": "Primary Industry",
  "overview": "Brief company overview...",
  "priorities": ["Priority 1", "Priority 2", "Priority 3"],
  "competitors": ["Competitor 1", "Competitor 2", "Competitor 3"],
  "conflicts": {
    "title": "A strategic conflict title",
    "description": "Description of the strategic conflict",
    "options": [
      { "key": "opt1", "label": "Option 1 description" },
      { "key": "opt2", "label": "Option 2 description" }
    ]
  }
}`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { response_mime_type: "application/json" }
          })
        });

        const data = await response.json();
        if (data.candidates && data.candidates.length > 0) {
          const text = data.candidates[0].content.parts[0].text;
          const parsed = JSON.parse(text);
          return parsed;
        }
      } catch (err) {
        console.error("Gemini API failed:", err);
      }
    }

    // Fetch from Wikipedia API to get real, accurate company data on the fly
    try {
      const searchRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(companyKey + ' company')}&utf8=&format=json&origin=*`);
      const searchData = await searchRes.json();
      
      if (searchData.query && searchData.query.search && searchData.query.search.length > 0) {
        const title = searchData.query.search[0].title;
        const summaryRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
        const summaryData = await summaryRes.json();
        
        if (summaryData.extract) {
          return {
            name: summaryData.title || companyKey,
            industry: industryFallback || 'Corporate Sector',
            overview: summaryData.extract,
            priorities: [
              'Accelerating digital transformation and market expansion.',
              'Optimizing supply chain and operational workflows.',
              'Enhancing customer and employee experiences.'
            ],
            competitors: [
              'Top direct market competitors in the sector.',
              'Emerging challengers and disruptive platforms.'
            ],
            conflicts: {
              title: 'Strategic Architecture Choice Conflict',
              description: `Internal engineering notes suggest a transition to localized edge computing, while executive leadership aims for centralized cloud consolidation. How should we shape our strategy?`,
              options: [
                { key: 'edge', label: 'Lean into local edge compute optimizations.' },
                { key: 'cloud', label: 'Lean into centralized cloud orchestration.' }
              ]
            }
          };
        }
      }
    } catch (err) {
      console.error("Failed to fetch Wikipedia data:", err);
    }
    
    // Generate fallback mock company if API fails
    return {
      name: companyKey.charAt(0).toUpperCase() + companyKey.slice(1),
      industry: industryFallback || 'Global Operations',
      overview: `${companyKey.charAt(0).toUpperCase() + companyKey.slice(1)} is a leading provider in the ${industryFallback || 'global corporate'} sector, currently scaling digital capabilities, optimizing operational workflows, and expanding its market footprint.`,
      priorities: [
        'Accelerating digital transformation and adopting cloud-native workflows.',
        'Optimizing supply chain efficiency and reducing operational overhead.',
        'Expanding customer acquisition channels through personalization.'
      ],
      competitors: [
        'Primary Competitor A: Market leader driving low-cost pricing models.',
        'Primary Competitor B: Challenger platform scaling next-gen integrations.'
      ],
      conflicts: {
        title: 'Technology Staging & Architecture Choice Conflict',
        description: `Engineering logs at ${companyKey} highlight active trials for localized edge computing. However, their C-suite reports suggest consolidating all workflows into a centralized public cloud. How should we shape our strategy?`,
        options: [
          { key: 'edge', label: 'Lean into local edge compute optimizations and rapid latency reduction.' },
          { key: 'cloud', label: 'Lean into centralized cloud orchestration and corporate database consolidation.' }
        ]
      }
    };
  }

  async generateAccountPlanData() {
    const rawData = await this.getCompanyData(this.companyName, this.industry);
    
    // Tailor section 4 (Mutual Value Prop) based on user goal & conflict resolution
    const valuePropText = `By integrating our solution, **"${this.userGoal}"**, we directly address their core bottleneck. 
Our solution aligns with their decision to prioritize **${this.resolvedConflict === 'Option 1' ? 'Option 1 (Localized/Hardware focus)' : 'Option 2 (Cloud/Centralized focus)'}**. 

Key alignment benefits:
- **Direct fit**: Integrates seamlessly with their current year engineering push.
- **Cost Reduction**: Replaces manual/legacy modules, reducing project time-to-market.
- **Scale**: Enables immediate deployment matching their global goals.`;

    const actionableSteps = [
      `Schedule a workshop with their Technical Leads to demonstrate integration compatibility.`,
      `Deliver a tailored Proof of Concept (PoC) showing a 20%+ efficiency gain.`,
      `Map key stakeholders in their Procurement and Operations departments for Q3 business review.`
    ];

    return {
      sections: [
        {
          id: 'summary',
          title: '1. Executive Summary & Company Overview',
          content: rawData.overview
        },
        {
          id: 'priorities',
          title: '2. Strategic Priorities & Pain Points (Current Year)',
          content: `Our analysis identifies the following top-tier organizational focus items:
${rawData.priorities.map(p => `• ${p}`).join('\n')}`
        },
        {
          id: 'competition',
          title: '3. Competitive Landscape & Market Position',
          content: `Primary competitors influencing their market strategy:
${rawData.competitors.map(c => `• ${c}`).join('\n')}`
        },
        {
          id: 'valueprop',
          title: '4. Mutual Value Proposition',
          content: valuePropText
        },
        {
          id: 'nextsteps',
          title: '5. Actionable Next Steps & Engagement Strategy',
          content: `Immediate engagements planned for account team:
${actionableSteps.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}`
        }
      ]
    };
  }

  handleEditCommand(input) {
    const lower = input.toLowerCase();
    let sectionId = '';
    let changeSummary = '';
    
    // Heuristic parsing for which section to edit
    if (lower.includes('executive') || lower.includes('summary') || lower.includes('overview') || lower.includes('section 1')) {
      sectionId = 'summary';
      changeSummary = 'Executive Summary';
    } else if (lower.includes('priorities') || lower.includes('pain') || lower.includes('section 2')) {
      sectionId = 'priorities';
      changeSummary = 'Strategic Priorities';
    } else if (lower.includes('competition') || lower.includes('competitors') || lower.includes('landscape') || lower.includes('section 3')) {
      sectionId = 'competition';
      changeSummary = 'Competitive Landscape';
    } else if (lower.includes('value') || lower.includes('proposition') || lower.includes('pitch') || lower.includes('section 4')) {
      sectionId = 'valueprop';
      changeSummary = 'Mutual Value Proposition';
    } else if (lower.includes('actionable') || lower.includes('steps') || lower.includes('engagement') || lower.includes('section 5')) {
      sectionId = 'nextsteps';
      changeSummary = 'Actionable Next Steps';
    }

    if (!sectionId) {
      // Edge-case or confusing edit instruction
      return {
        response: this.persona === PERSONAS.CONFUSED 
          ? `I couldn't figure out which section you wanted to change. Could you say "update section 1" or specify "Executive Summary"?`
          : `Invalid section reference. Please specify which section (1-5) or header to modify.`,
        logs: [{ type: 'conflict', text: `Failed to parse target edit section from input.` }]
      };
    }

    // Perform the simulated edit
    const sectionIndex = this.accountPlan.sections.findIndex(s => s.id === sectionId);
    
    // Simulate updating content
    const originalContent = this.accountPlan.sections[sectionIndex].content;
    const newContent = `${originalContent}\n\n*Updated: ${input.replace(/update|section \d|executive summary|priorities|landscape|value proposition|next steps/gi, '').trim()}*`;
    
    this.accountPlan.sections[sectionIndex].content = newContent;

    return {
      response: `Updated the **${changeSummary}** successfully. You can see the updated text highlighted on the right.`,
      logs: [
        { type: 'analysis', text: `Initiating real-time diff update for section: "${sectionId}"` },
        { type: 'success', text: `Re-synthesized and saved new content for ${changeSummary}.` }
      ]
    };
  }

  // Direct manual save from the inline editor
  manualSaveSection(sectionId, newContent) {
    if (!this.accountPlan) return;
    const sectionIndex = this.accountPlan.sections.findIndex(s => s.id === sectionId);
    if (sectionIndex !== -1) {
      this.accountPlan.sections[sectionIndex].content = newContent;
    }
  }
}

function wordCount(str) {
  return str.trim().split(/\s+/).length;
}
