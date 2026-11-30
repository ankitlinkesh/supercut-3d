export type LandingTopic = {
  name: string;
  summary: string;
  points: string[];
};

export type LandingPage = {
  slug: string;
  title: string;
  footerLabel: string;
  description: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  audience: string[];
  challengeTitle: string;
  challenges: { label: string; text: string }[];
  topics: LandingTopic[];
  approach: { step: string; text: string }[];
  note?: string;
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  offerTitle: string;
  offerPoints: string[];
  benefits: { label: string; text: string }[];
  faqs: { q: string; a: string }[];
  briefPlaceholder: string;
};

export const landingPages: LandingPage[] = [
  {
    slug: "video-production-banking-financial-services",
    title: "Video Production for Banking & Financial Services",
    footerLabel: "Banking & Financial Services",
    description:
      "Video production for banks, insurers and financial institutions: product launch videos, insurance explainers, financial product animations and policy awareness videos made clear and on-brand.",
    eyebrow: "Banking · Insurance · Financial services",
    headline: "Financial products,",
    headlineAccent: "explained with clarity.",
    intro:
      "Rates, riders, eligibility, terms. Financial messages carry detail that customers skim and teams struggle to simplify. We turn that detail into calm, well-structured video that respects your review process and your customer's attention.",
    audience: ["Retail & corporate banks", "Insurance providers", "NBFCs & lenders", "Wealth & fintech teams"],
    challengeTitle: "Where financial messaging gets lost",
    challenges: [
      { label: "Density", text: "Feature sheets and policy wordings bury the one thing a customer needs to understand." },
      { label: "Trust", text: "Audiences expect a tone that feels credible and measured, never flashy or vague." },
      { label: "Review cycles", text: "Content passes through product, brand and compliance teams before it can go live." },
    ],
    topics: [
      {
        name: "Banking product launch videos",
        summary: "Introduce accounts, cards, loans or digital banking features with a launch story that leads with the customer benefit.",
        points: ["Benefit-first narrative", "Branch, web and social cutdowns", "Brand-aligned visual system"],
      },
      {
        name: "Insurance explainers",
        summary: "Walk customers through coverage, claims and renewals in plain language, so the policy feels understandable before it is signed.",
        points: ["Coverage and exclusions made visual", "Claims journey walkthroughs", "Multilingual voiceover options"],
      },
      {
        name: "Financial product animations",
        summary: "Use motion graphics to show how interest, returns, EMIs or fund structures work, without overwhelming the viewer with numbers.",
        points: ["Clean data visualisation", "Step-by-step product logic", "Reusable animated assets"],
      },
      {
        name: "Policy awareness videos",
        summary: "Communicate policy updates, customer rights and security reminders in short, structured videos people actually finish.",
        points: ["Fraud and security awareness", "Terms and process changes", "Internal and external versions"],
      },
    ],
    approach: [
      { step: "Brief & source material", text: "We work from your approved product documents, scripts and brand guidelines." },
      { step: "Script for clarity", text: "One idea per scene, plain language, and space for the disclaimers your team requires." },
      { step: "Structured reviews", text: "Defined review rounds so product, brand and compliance stakeholders can comment efficiently." },
      { step: "Deliver for every channel", text: "Formats sized for website, app, branch screens, email and social." },
    ],
    note:
      "We produce communication content. Financial, legal and regulatory accuracy is reviewed and approved by your institution; our videos do not constitute financial advice.",
    ctaTitle: "Have a financial product that needs a clearer story?",
    ctaText: "Share the product or policy you want to explain, and we will propose a concept and format to start the conversation.",
    ctaLabel: "Discuss your financial video",
    offerTitle: "Send the product or policy. We reply with a concept direction.",
    offerPoints: ["A suggested format from the four below", "A scene-by-scene structure that leaves room for disclaimers", "A view on review rounds and channel versions"],
    benefits: [
      { label: "Fewer repeat questions", text: "A clear explainer gives customers and branch teams one consistent way to describe the product." },
      { label: "Built around your approvals", text: "Scripts and storyboards are shared at defined points so compliance comments land before production, not after." },
      { label: "One master, many placements", text: "Website, app, branch screen, email and social versions planned from the start." },
    ],
    faqs: [
      { q: "Who checks the financial and regulatory accuracy?", a: "Your institution does. We script from your approved material and build in review stages for product, brand and compliance teams." },
      { q: "Can disclaimers and terms appear on screen?", a: "Yes. We plan scene timing so required text is legible rather than squeezed into the last frame." },
      { q: "Do you need confidential product documents to start?", a: "No. A short description of the product and audience is enough for a first conversation. Please do not include customer data or confidential figures in this form." },
      { q: "Can we get regional language versions?", a: "Multilingual voiceover and subtitle versions can be scoped as part of the brief." },
    ],
    briefPlaceholder: "e.g. A 90-second explainer for a new term insurance plan, for website and branch screens.",
  },
  {
    slug: "video-production-manufacturing",
    title: "Video Production for Manufacturing",
    footerLabel: "Manufacturing",
    description:
      "Manufacturing video production: machine operation videos, industrial safety videos, manufacturing process animations and equipment demonstration videos for plants, OEMs and industrial teams.",
    eyebrow: "Plants · OEMs · Industrial operations",
    headline: "The shop floor,",
    headlineAccent: "made visible.",
    intro:
      "Complex machines, multi-stage processes and safety-critical steps are hard to explain in a manual. We film and animate industrial work so operators, buyers and partners see exactly how it is done.",
    audience: ["Plant & operations heads", "EHS teams", "OEM sales & marketing", "Technical training teams"],
    challengeTitle: "Why industrial knowledge is hard to share",
    challenges: [
      { label: "Complexity", text: "Machines and processes involve steps that are difficult to describe in text alone." },
      { label: "Access", text: "Buyers and new staff cannot always visit the plant or see equipment running." },
      { label: "Consistency", text: "Instructions vary between shifts, sites and trainers unless there is one clear reference." },
    ],
    topics: [
      {
        name: "Machine operation videos",
        summary: "Clear, step-by-step visual guides for start-up, operation and shutdown, filmed on your equipment.",
        points: ["Close-up control and panel shots", "On-screen step labels", "Shift-friendly short modules"],
      },
      {
        name: "Industrial safety videos",
        summary: "Reinforce your site's safety procedures, PPE requirements and hazard awareness with direct, memorable visuals.",
        points: ["Based on your approved procedures", "Site-specific scenarios", "Induction and refresher formats"],
      },
      {
        name: "Manufacturing process animations",
        summary: "Reveal what happens inside the line, the furnace or the assembly cell with precise 2D and 3D-style animation.",
        points: ["Cutaway and flow visuals", "Process stage breakdowns", "Usable for sales and training"],
      },
      {
        name: "Equipment demonstration videos",
        summary: "Show capability, build quality and key features to buyers who cannot see the equipment in person.",
        points: ["Feature-led demonstrations", "Trade show and sales loops", "Website and catalogue embeds"],
      },
    ],
    approach: [
      { step: "Plant walkthrough", text: "We map the process, equipment and safety constraints with your technical team." },
      { step: "Shot & script plan", text: "A shot list built around the steps that matter, aligned to your SOPs." },
      { step: "On-site production", text: "Filming planned around operations and your site safety rules." },
      { step: "Edit, animate, deliver", text: "Footage and animation combined into versions for training, sales and screens." },
    ],
    note:
      "Safety videos communicate the procedures your organisation defines. Your EHS team remains responsible for safety content and compliance.",
    ctaTitle: "Ready to show how your operation really works?",
    ctaText: "Tell us about the machine, process or safety topic, and we will suggest a practical way to film or animate it.",
    ctaLabel: "Plan a manufacturing video",
    offerTitle: "Describe the machine or process. We suggest how to film or animate it.",
    offerPoints: ["Live action, animation or a mix, with the reasoning", "A first shot and step outline aligned to your SOPs", "Notes on site access and safety planning"],
    benefits: [
      { label: "One reference for every shift", text: "The same visual instruction for every operator, site and trainer." },
      { label: "Show buyers what they cannot visit", text: "Equipment demonstrations that travel to trade shows, sales calls and catalogues." },
      { label: "See inside the process", text: "Animation reveals stages that cameras cannot reach, for training and sales alike." },
    ],
    faqs: [
      { q: "Will filming disrupt production?", a: "Shoots are planned with your team around operating schedules and your site safety rules." },
      { q: "Can you work with confidential processes?", a: "We discuss what can be shown during the walkthrough, and animation can illustrate a process without revealing sensitive detail." },
      { q: "Who approves safety content?", a: "Your EHS team. Our videos communicate the procedures your organisation defines." },
      { q: "Do we need finished SOPs before enquiring?", a: "No. Tell us the topic and audience; we will explain what source material helps at the planning stage." },
    ],
    briefPlaceholder: "e.g. Operator training for a CNC line across two plants, plus a short demo loop for an upcoming trade show.",
  },
  {
    slug: "corporate-training-videos",
    title: "Corporate Training Videos",
    footerLabel: "Corporate Training Videos",
    description:
      "Corporate training video production: employee onboarding, process training, SOP videos and internal communication videos that help teams learn faster and stay aligned.",
    eyebrow: "HR · L&D · Internal communications",
    headline: "Training people",
    headlineAccent: "actually remember.",
    intro:
      "Slide decks get skipped. Long documents go unread. We turn onboarding, processes and internal updates into focused videos your people can watch, rewatch and apply on the job.",
    audience: ["HR & people teams", "Learning & development", "Operations leaders", "Internal comms teams"],
    challengeTitle: "What slows learning down",
    challenges: [
      { label: "Repetition", text: "Trainers explain the same process again and again to every new joiner." },
      { label: "Scale", text: "Distributed teams across sites and time zones need the same message, delivered the same way." },
      { label: "Attention", text: "Long sessions and dense documents compete with real work for employee time." },
    ],
    topics: [
      {
        name: "Employee onboarding",
        summary: "Welcome new joiners with your culture, values, tools and first-week essentials in a consistent, warm format.",
        points: ["Leadership welcome segments", "Culture and values stories", "Day-one practical guides"],
      },
      {
        name: "Process training",
        summary: "Break workflows into short, sequenced modules that show the right way to do the job.",
        points: ["Micro-learning modules", "Screen and on-floor capture", "LMS-ready exports"],
      },
      {
        name: "SOP videos",
        summary: "Convert standard operating procedures into visual references that reduce ambiguity between teams and shifts.",
        points: ["Built from your approved SOPs", "Step numbering on screen", "Easy to update per revision"],
      },
      {
        name: "Internal communication videos",
        summary: "Share announcements, strategy updates and change initiatives so every employee hears the same message.",
        points: ["Leadership messages", "Change and transformation updates", "Town hall and intranet formats"],
      },
    ],
    approach: [
      { step: "Learning goals", text: "We define what each viewer should know or do after watching." },
      { step: "Modular scripting", text: "Content split into short, reusable modules rather than one long film." },
      { step: "Production", text: "Live action, screen capture or animation chosen to suit each topic." },
      { step: "Rollout formats", text: "Files prepared for your LMS, intranet, email and on-site screens." },
    ],
    ctaTitle: "Building a training library or onboarding program?",
    ctaText: "Share the topics and audience, and we will propose a module structure and production approach.",
    ctaLabel: "Start a training video project",
    offerTitle: "Share the topics. We propose a module structure.",
    offerPoints: ["A suggested module list and lengths", "The right production style per topic", "Export formats for your LMS and intranet"],
    benefits: [
      { label: "Trainers explain it once", text: "Recorded modules handle the repeat explanations so trainers can focus on questions and practice." },
      { label: "Same message everywhere", text: "Every site and time zone receives the same content, delivered the same way." },
      { label: "Short enough to finish", text: "Modular videos that fit around real work and can be rewatched on the job." },
    ],
    faqs: [
      { q: "Will the videos work with our LMS?", a: "We prepare files to suit your platform. Share the LMS name in your brief and we will confirm format requirements." },
      { q: "What happens when an SOP changes?", a: "Modules are structured so individual steps can be revised without remaking the whole library." },
      { q: "Can we start with one module?", a: "Yes. Many teams begin with a single topic and expand once the format is agreed." },
      { q: "Do employees need to appear on camera?", a: "Not necessarily. Animation, screen capture and voiceover are options when on-camera participation is not practical." },
    ],
    briefPlaceholder: "e.g. Onboarding series for 300 new joiners a year across three offices, plus five SOP modules.",
  },
  {
    slug: "corporate-marketing-videos",
    title: "Corporate Marketing Videos",
    footerLabel: "Corporate Marketing Videos",
    description:
      "Corporate marketing video production: corporate films, product launches, brand campaigns and promotional videos that give your brand a clear, cinematic story.",
    eyebrow: "Brand · Marketing · Leadership",
    headline: "Your brand story,",
    headlineAccent: "told cinematically.",
    intro:
      "Enterprise brands have depth that rarely fits into a tagline. We shape your positioning, products and people into films and campaigns that feel considered, confident and unmistakably yours.",
    audience: ["CMOs & brand teams", "Product marketing", "Corporate communications", "Founders & leadership"],
    challengeTitle: "Why enterprise marketing blurs together",
    challenges: [
      { label: "Sameness", text: "Corporate content often looks and sounds like everyone else in the category." },
      { label: "Complexity", text: "Sophisticated offerings are hard to compress into a short, persuasive story." },
      { label: "Fragmentation", text: "Campaign assets across channels lose a consistent voice and visual identity." },
    ],
    topics: [
      {
        name: "Corporate films",
        summary: "A flagship film that captures who you are, what you do and why it matters to customers, talent and investors.",
        points: ["Narrative-led structure", "Leadership and team storytelling", "Long and short edits"],
      },
      {
        name: "Product launches",
        summary: "Launch videos that make a new product easy to grasp and exciting to adopt, from teaser to full reveal.",
        points: ["Teaser, hero and feature cuts", "Live action and motion graphics", "Event and web versions"],
      },
      {
        name: "Brand campaigns",
        summary: "Campaign films and asset systems built around one idea, carried consistently across every channel.",
        points: ["Creative concept development", "Multi-format asset families", "Consistent visual language"],
      },
      {
        name: "Promotional videos",
        summary: "Focused promotional content for offers, events and announcements, sized for where your audience is.",
        points: ["Social-first cutdowns", "Event and exhibition loops", "Fast-turnaround variants"],
      },
    ],
    approach: [
      { step: "Positioning", text: "We start from your brand strategy, audience and the single message to land." },
      { step: "Concept", text: "A creative direction with script, look and tone for your review." },
      { step: "Production", text: "Filming, animation and sound designed to the agreed concept." },
      { step: "Campaign assets", text: "Hero film plus cutdowns and formats for each channel." },
    ],
    ctaTitle: "Have a launch, campaign or brand story to tell?",
    ctaText: "Tell us what you are bringing to market, and we will respond with a concept direction to discuss.",
    ctaLabel: "Request a marketing concept",
    offerTitle: "Tell us what you are launching. We respond with a concept direction.",
    offerPoints: ["A creative direction and tone to react to", "A hero film plus cutdown plan", "Format suggestions for each channel"],
    benefits: [
      { label: "A story only you can tell", text: "Concepts rooted in your positioning, so the result does not look like the rest of the category." },
      { label: "Complex offer, short film", text: "We find the single message that makes a sophisticated product easy to grasp." },
      { label: "One voice across channels", text: "Hero film and cutdowns share a visual language from web to event screen to social." },
    ],
    faqs: [
      { q: "How early should we get in touch?", a: "As early as possible. Concept and script stages benefit from time with your brand and product teams." },
      { q: "Do you work from our brand guidelines?", a: "Yes. Concepts are built on your existing identity, positioning and audience." },
      { q: "Can you produce both live action and animation?", a: "Yes. Many launches combine filmed sequences with motion graphics for features and data." },
      { q: "Is the concept a commitment to proceed?", a: "No. The concept direction is a starting point for a conversation about scope." },
    ],
    briefPlaceholder: "e.g. Launch of a new SaaS platform in Q3: a hero film, three feature cuts and event loops.",
  },
];
