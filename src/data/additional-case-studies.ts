import { caseStudyImageDescriptions } from "./case-study-image-descriptions";

export type CaseStudy = {
  industry: string;
  service: string;
  title: string;
  challenge: string;
  approach: string;
  result: string;
  brief?: boolean;
  image: string;
  imageAlt: string;
  imageFile?: string;
};

const industries = [
  { name: "Healthcare", slug: "healthcare" },
  { name: "Manufacturing", slug: "manufacturing" },
  { name: "Bank", slug: "bank" },
  { name: "Retail", slug: "retail" },
  { name: "D2C", slug: "d2c" },
  { name: "Insurance", slug: "insurance" },
  { name: "Fintech", slug: "fintech" },
] as const;

type BriefContent = {
  title: string;
  challenge: string;
  approach: string;
  result: string;
};

function serviceBriefs(service: string, prefix: string, content: BriefContent[]): CaseStudy[] {
  return content.map((brief, index) => {
    const industry = industries[index];
    const slug = `${prefix}-${industry.slug}`;
    const imageAlt = caseStudyImageDescriptions[slug];
    if (!imageAlt) throw new Error(`Missing case-study image description: ${slug}`);
    return {
      ...brief,
      industry: industry.name,
      service,
      brief: true,
      image: slug,
      imageFile: `case-studies/${slug}.webp`,
      imageAlt,
    };
  });
}

// Illustrative briefs, not commissioned projects or verified client results.
// Every service follows the same seven-industry order.
export const additionalCaseStudies: CaseStudy[] = [
  ...serviceBriefs("Corporate Video Production", "corporate", [
    {
      title: "A Hospital Brand Built Around Patient Care",
      challenge: "Introduce a healthcare network's people, facilities and approach to patient support.",
      approach: "Propose a corporate film combining leadership interviews, staff stories and consent-based facility footage, with clinical and privacy review before publication.",
      result: "Help patients and partners understand the organisation without promising clinical outcomes.",
    },
    {
      title: "From Factory Capability to Customer Confidence",
      challenge: "Show prospective buyers how a manufacturer approaches production, quality and delivery.",
      approach: "Plan a capability film following materials through approved production stages, supported by engineer interviews and verified quality-process information.",
      result: "Give procurement teams a clearer view of manufacturing capabilities and a reason to start a technical discussion.",
    },
    {
      title: "A Bank's Digital Branch Launch",
      challenge: "Introduce a new digital-first branch experience while making human support visible.",
      approach: "Create a launch-film concept featuring branch access, assisted digital services and staff guidance, using bank-approved scripts and anonymised customer scenarios.",
      result: "Build awareness of the branch and its service options without implying universal access or product eligibility.",
    },
    {
      title: "A Retail Brand's Next Chapter",
      challenge: "Communicate a retailer's refreshed store experience to shoppers and business partners.",
      approach: "Develop a brand film around merchandising, customer service and the shopping journey, with launch cutdowns for store screens and social channels.",
      result: "Create a consistent introduction to the refreshed brand and encourage store discovery.",
    },
    {
      title: "The People Behind a D2C Brand",
      challenge: "Help a direct-to-consumer brand explain what makes its products and purpose distinctive.",
      approach: "Propose a founder-led brand story with product close-ups, design decisions and verified sourcing details, adapted into short launch assets.",
      result: "Give prospective customers a clearer understanding of the brand without unsupported product-performance claims.",
    },
    {
      title: "Insurance With a Human Face",
      challenge: "Introduce an insurer's service philosophy beyond technical policy language.",
      approach: "Plan a corporate profile featuring service teams and clearly labelled customer scenarios, with insurer review of all product and claims references.",
      result: "Help audiences understand the insurer's role and support channels without promising coverage or claim acceptance.",
    },
    {
      title: "Introducing a Fintech Payments Platform",
      challenge: "Explain a fintech company's purpose and payment capabilities to prospective business customers.",
      approach: "Develop a corporate launch film combining leadership context, a merchant scenario and a reviewed product walkthrough using demonstration data.",
      result: "Support informed product enquiries without guaranteeing transaction speed, availability or business growth.",
    },
  ]),
  ...serviceBriefs("Explainer Videos", "explainer", [
    {
      title: "From Appointment Booking to Follow-Up",
      challenge: "Make a healthcare provider's appointment and patient-support journey easier to navigate.",
      approach: "Storyboard a patient-friendly explainer covering booking, preparation, check-in and follow-up contact, with accessibility, privacy and clinical review.",
      result: "Help patients prepare for their visit and find support without replacing individual medical advice.",
    },
    {
      title: "How a Custom Component Gets Made",
      challenge: "Help manufacturing buyers understand the steps between a technical enquiry and an order.",
      approach: "Propose an animated journey through drawing review, material selection, quotation, prototyping and production approval, using the manufacturer's actual process.",
      result: "Clarify buyer inputs and approval points without promising unverified production timelines.",
    },
    {
      title: "Opening a Business Bank Account",
      challenge: "Explain business-account onboarding and the information applicants may need.",
      approach: "Create a step-by-step explainer covering application, document submission, verification and the bank's decision, with current requirements reviewed by the bank.",
      result: "Help applicants understand the process without guaranteeing account opening or approval time.",
    },
    {
      title: "Click, Collect and Return",
      challenge: "Explain a retailer's click-and-collect and returns options in plain language.",
      approach: "Map order placement, collection notifications, identity checks and return requests into a short explainer using approved store policies.",
      result: "Help shoppers choose the right next step without implying every purchase is eligible for return.",
    },
    {
      title: "Choosing the Right D2C Product",
      challenge: "Help online shoppers compare a D2C brand's product variants.",
      approach: "Propose a product explainer comparing intended uses, sizes, materials and care requirements through close-ups and simple on-screen graphics.",
      result: "Support more informed product selection without inventing comparative performance or health claims.",
    },
    {
      title: "Understanding a Policy Renewal",
      challenge: "Make insurance renewal notices, dates and policy changes easier to understand.",
      approach: "Plan an explainer covering renewal documents, premium review, changes to terms and how to ask questions, subject to insurer review.",
      result: "Help policyholders review their options without implying automatic renewal or unchanged coverage.",
    },
    {
      title: "How Merchant Payment Reconciliation Works",
      challenge: "Explain how a fintech dashboard connects transactions, fees and settlement records.",
      approach: "Animate a sample transaction from payment to reconciliation, showing report fields, exceptions and support routes with fictional data.",
      result: "Help merchants interpret their records without guaranteeing settlement dates or error-free reconciliation.",
    },
  ]),
  ...serviceBriefs("Industrial Videos", "industrial", [
    {
      title: "A Safer Hospital Equipment Handover",
      challenge: "Explain the operational handover of maintained hospital equipment to authorised staff.",
      approach: "Propose a facilities-focused video covering identification, service records and handover checks, based on manufacturer instructions and hospital-approved procedures.",
      result: "Reinforce documented handover responsibilities without substituting for clinical or equipment certification.",
    },
    {
      title: "Preparing a Production Line for Changeover",
      challenge: "Make an approved manufacturing changeover sequence easier for operators to follow.",
      approach: "Plan a machine-specific film showing authorised shutdown, isolation, setup checks and supervised restart, reviewed by engineering and plant safety teams.",
      result: "Support consistent use of approved changeover procedures rather than present generic instructions as safe for every machine.",
    },
    {
      title: "ATM Maintenance: An Authorised Workflow",
      challenge: "Help authorised banking service teams understand maintenance coordination at an ATM site.",
      approach: "Propose a restricted operational video covering service authorisation, public-area safety, vendor handover and reporting, excluding access codes and exploitable security details.",
      result: "Clarify safe coordination and escalation without exposing bank security procedures.",
    },
    {
      title: "Safe Operations in a Retail Distribution Centre",
      challenge: "Communicate warehouse movement and loading-area responsibilities to retail logistics teams.",
      approach: "Develop a site-specific operational video showing designated pedestrian routes, loading coordination and approved handling practices, reviewed by the site's safety lead.",
      result: "Build awareness of local operating rules without replacing mandatory equipment training.",
    },
    {
      title: "A D2C Fulfilment Line, Step by Step",
      challenge: "Explain how a growing D2C operation prepares, packs and dispatches orders.",
      approach: "Plan a fulfilment-floor film showing approved workstation setup, quality checks, packaging and dispatch handover, with site-specific equipment guidance.",
      result: "Help teams understand the fulfilment sequence and quality checkpoints without claiming measured productivity gains.",
    },
    {
      title: "Documenting an Industrial Property Risk Survey",
      challenge: "Help insurance field teams understand the coordination and documentation of a plant visit.",
      approach: "Propose an operational video covering site induction, authorised observation, evidence recording and escalation, with insurer and site-safety review.",
      result: "Improve understanding of survey responsibilities without presenting the video as a coverage decision or safety certification.",
    },
    {
      title: "Payment Terminal Installation and Handover",
      challenge: "Explain the approved installation workflow for fintech field-service partners.",
      approach: "Develop a terminal-specific film covering site readiness, authorised setup, demonstration transactions and merchant handover using test data, with vendor review.",
      result: "Clarify installation checkpoints without revealing credentials, sensitive configuration or live payment information.",
    },
  ]),
  ...serviceBriefs("Training Videos", "training", [
    {
      title: "Patient Information: A Privacy-First Induction",
      challenge: "Introduce healthcare employees to their responsibilities when handling patient information.",
      approach: "Propose scenario-based training covering identity checks, appropriate access, discreet communication and incident reporting, reviewed against the provider's policies.",
      result: "Support privacy awareness without claiming that a video alone establishes legal compliance.",
    },
    {
      title: "Quality Inspection for New Operators",
      challenge: "Help new manufacturing operators recognise inspection checkpoints and escalation routes.",
      approach: "Plan modular training using approved samples, inspection records and defect-reporting scenarios, reviewed by the quality team.",
      result: "Reinforce consistent documentation and escalation without replacing competency assessment.",
    },
    {
      title: "Recognising and Escalating Banking Fraud",
      challenge: "Help bank employees recognise suspicious customer interactions and follow reporting procedures.",
      approach: "Create fictional branch and digital-service scenarios with decision pauses, approved escalation steps and compliance-team review.",
      result: "Strengthen recognition and reporting awareness without promising prevention of every fraud attempt.",
    },
    {
      title: "Service Recovery at the Retail Counter",
      challenge: "Prepare retail staff to respond consistently to complaints and return requests.",
      approach: "Propose short role-play modules covering listening, policy checks, de-escalation and supervisor handover, adapted to the retailer's procedures.",
      result: "Help staff practise clear, respectful responses without making unsupported satisfaction claims.",
    },
    {
      title: "Customer Support for a D2C Subscription",
      challenge: "Train support teams to explain recurring orders, changes and cancellations accurately.",
      approach: "Plan screen-led lessons using a demonstration account and scenarios for subscription changes, billing questions and escalation under approved policies.",
      result: "Support consistent customer guidance without obscuring cancellation terms or promising refunds outside policy.",
    },
    {
      title: "A Clearer Insurance Needs Conversation",
      challenge: "Help insurance service teams communicate policy information without overpromising.",
      approach: "Develop role-play training on asking questions, explaining exclusions, recording disclosures and routing advice requests to authorised staff, with insurer review.",
      result: "Reinforce accurate communication without presenting the training as regulatory accreditation.",
    },
    {
      title: "Handling a Disputed Digital Payment",
      challenge: "Prepare fintech support agents to guide users through a payment-dispute enquiry.",
      approach: "Propose scenario-based lessons covering secure verification, evidence requests, case tracking and escalation, aligned with the provider's approved process.",
      result: "Help agents explain next steps without promising reversals, refunds or resolution times.",
    },
  ]),
  ...serviceBriefs("Infographics & Animated Videos", "animation", [
    {
      title: "The Patient Journey, Visually Explained",
      challenge: "Make the stages of a hospital visit easier for patients and families to understand.",
      approach: "Propose an accessible animated map of registration, consultation, tests and follow-up, reviewed by clinical teams and adapted to actual service pathways.",
      result: "Help audiences navigate the visit without implying a fixed pathway or guaranteed medical outcome.",
    },
    {
      title: "From Raw Material to Finished Product",
      challenge: "Explain a manufacturing process that is difficult to show clearly with live footage alone.",
      approach: "Storyboard process animations and labelled cutaways showing material flow, key transformations and inspection points, validated by engineering staff.",
      result: "Give non-specialist stakeholders a clearer view of the process without disclosing confidential production details.",
    },
    {
      title: "Reading a Bank Statement With Confidence",
      challenge: "Help customers understand common statement entries and account activity.",
      approach: "Animate a fictional statement with callouts for credits, debits, fees, balances and where to query an unfamiliar entry, using bank-approved terminology.",
      result: "Support statement literacy without giving personalised financial advice or implying fees are identical across products.",
    },
    {
      title: "Retail Inventory: From Stockroom to Shelf",
      challenge: "Explain how stock levels, replenishment and sales information connect.",
      approach: "Propose motion graphics following fictional inventory through receiving, allocation, shelf replenishment and stock review, clearly labelling sample figures.",
      result: "Make inventory concepts easier to discuss without presenting illustrative data as actual trading results.",
    },
    {
      title: "What Goes Into a D2C Order",
      challenge: "Show customers how an online order moves from purchase to delivery.",
      approach: "Create an animated order journey covering confirmation, picking, packing, dispatch and tracking, with brand-approved packaging and delivery information.",
      result: "Set clearer expectations without guaranteeing delivery dates or inventing sustainability claims.",
    },
    {
      title: "Premiums, Deductibles and Policy Limits",
      challenge: "Help audiences understand insurance terms that can be confused with one another.",
      approach: "Propose animated definitions and clearly labelled fictional examples, with insurer review and reminders that actual cover depends on policy terms.",
      result: "Build familiarity with policy vocabulary without promising coverage or a specific claim payout.",
    },
    {
      title: "A Merchant's Payment Dashboard in Motion",
      challenge: "Make fintech reporting concepts approachable for business owners.",
      approach: "Animate a sample dashboard showing transaction volume, fees, refunds and settlement status, using fictional figures and reviewed metric definitions.",
      result: "Help merchants interpret dashboard information without presenting sample figures as verified results or forecasts.",
    },
  ]),
];
