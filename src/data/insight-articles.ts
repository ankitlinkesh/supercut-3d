export type InsightArticle = {
  slug: string;
  title: string;
  category: string;
  desc: string;
  introduction: string[];
  sections: {
    id: string;
    title: string;
    paragraphs: string[];
    bullets?: string[];
    example?: { title: string; text: string };
  }[];
  takeaway: string;
};

export const articles: InsightArticle[] = [
  {
    slug: "how-to-create-viral-content-without-relying-on-luck",
    category: "Strategy",
    title: "How to Create Viral Content Without Relying on Luck",
    desc: "A practical framework for making videos useful, memorable and worth sharing—without promising virality.",
    introduction: [
      "You cannot schedule a viral moment. You can, however, make deliberate decisions that give a video a better reason to be watched and shared. The useful question is not “How do we make this go viral?” It is “Why would a specific person send this to someone else?”",
      "For enterprise brands, that distinction matters. A clear explanation shared with the right buying team can be more valuable than a large audience with no interest in the product. Start with relevance, build a strong creative idea, and treat distribution as part of production—not an afterthought.",
    ],
    sections: [
      {
        id: "define-the-audience",
        title: "1. Start with one audience and one useful idea",
        paragraphs: [
          "A video aimed at everyone usually has to explain too much. Choose a recognisable audience, a situation they face, and a single idea that helps them. Write the audience and the intended action into your brief before discussing camera angles or animation styles.",
          "The idea should be easy to repeat in a sentence. If a viewer cannot tell a colleague what the video is about, the concept may need simplifying. Put secondary messages into a follow-up video rather than forcing them into the same edit.",
        ],
        example: {
          title: "A manufacturing example",
          text: "Instead of “Everything our factory can do,” try “Three questions procurement teams should ask before approving a custom component.” The second concept gives a defined audience a practical reason to watch and share.",
        },
      },
      {
        id: "give-people-a-reason",
        title: "2. Give people a reason to pass it on",
        paragraphs: [
          "Shareability is not the same as sensationalism. People also share content because it answers a recurring question, explains something confusing, or expresses an experience they recognise. Pick the reason that fits both the audience and the brand.",
          "For regulated or safety-sensitive topics, clarity should never come at the expense of accuracy. A striking opening must still lead to a fair explanation. Have the appropriate product, compliance or safety owner review the script before production.",
        ],
        bullets: [
          "Practical value: a checklist, demonstration or explanation someone can use.",
          "Recognition: an everyday problem described in a way the audience immediately understands.",
          "A fresh perspective: a familiar process shown from a revealing angle.",
          "A useful conversation starter: something a team can discuss before making a decision.",
        ],
      },
      {
        id: "opening-and-payoff",
        title: "3. Connect the opening to a real payoff",
        paragraphs: [
          "Open with the problem, question or visual that makes the video relevant. Avoid a long logo sequence before the viewer knows why to care. This does not mean hiding the brand; it means introducing the brand through something meaningful.",
          "Then deliver what the opening promises. Use a simple progression: recognise the situation, show the explanation or demonstration, and finish with a useful next step. Captions, readable graphics and purposeful editing should make the idea accessible even when someone watches without sound.",
        ],
        example: {
          title: "A stronger opening",
          text: "“Still explaining the same onboarding step in every meeting?” creates a specific expectation. Follow it with a clear demonstration of that step—not an unrelated montage or an exaggerated promise about productivity.",
        },
      },
      {
        id: "plan-distribution",
        title: "4. Design for where the video will travel",
        paragraphs: [
          "A video shared in a sales email has a different job from a short social post. Decide which channels matter before shooting so you can capture the framing, supporting footage and alternate openings each placement needs.",
          "Prepare a small set of purposeful versions rather than one master file cropped indiscriminately. Check on-screen text at real phone size, keep important visuals clear of platform controls, and include a relevant caption or introduction when publishing. Make sharing easy, but do not rely on a “please share” instruction to make the idea valuable.",
        ],
      },
      {
        id: "measure-and-improve",
        title: "5. Measure relevance, not just reach",
        paragraphs: [
          "Choose success measures that match the brief. Shares and watch time can help you understand attention; qualified enquiries, resource downloads or product-page visits can show whether that attention leads somewhere useful. Set up those measurements before launch.",
          "Review where viewers leave, what questions appear in comments, and which versions bring relevant traffic. Use those observations to improve the next concept. One popular post is not a repeatable strategy, and a modest-view video can still do important work for a specialist audience.",
        ],
        bullets: [
          "Before production: define the audience, message and next action.",
          "Before publishing: check accessibility, accuracy, channel fit and tracking.",
          "After publishing: compare attention with meaningful audience actions.",
        ],
      },
    ],
    takeaway: "Do not promise virality. Build a video around a recognisable audience need, a clear payoff and a thoughtful distribution plan. That is a process your team can repeat—even when the algorithm is unpredictable.",
  },
  {
    slug: "the-shift-to-lo-fi-high-converting-ads",
    category: "Trends",
    title: "The Shift to Lo-Fi High-Converting Ads",
    desc: "When conversational, creator-style videos make sense—and how to choose between lo-fi and cinematic production.",
    introduction: [
      "An informal product demonstration can feel more relevant than a polished brand montage in a fast-moving feed. But that does not make lo-fi video automatically more effective. Production style is a creative choice to test, not a shortcut to conversions.",
      "For enterprise marketers, the opportunity is to use a more direct human voice without losing accuracy, accessibility or brand standards. The right mix depends on the message, the placement and how much confidence a viewer needs before taking the next step.",
    ],
    sections: [
      {
        id: "what-lo-fi-means",
        title: "1. Lo-fi is a presentation style, not an absence of planning",
        paragraphs: [
          "Lo-fi creative often uses a conversational presenter, everyday settings, direct-to-camera delivery and straightforward editing. It can resemble content people already encounter in a social feed. It should still have a clear script, intelligible sound and an intentional structure.",
          "A rushed recording with poor lighting, tiny captions or an unclear message is not more authentic simply because it looks unpolished. Plan the explanation carefully, then choose a delivery that feels natural to the person speaking.",
        ],
      },
      {
        id: "when-to-use-it",
        title: "2. Match the style to the audience's question",
        paragraphs: [
          "Conversational formats are useful when the viewer needs to see a product used, hear a common objection addressed, or understand one practical benefit. A founder explaining a design choice can be compelling because the speaker has something specific to say.",
          "More controlled production is often valuable when you need detailed product visuals, a complex industrial demonstration, consistent enterprise branding or a substantial company introduction. Neither approach wins by default. Choose the presentation that makes the message easiest to understand and believe.",
        ],
        bullets: [
          "Product question: show a clear demonstration with an informed presenter.",
          "Brand introduction: consider a carefully produced film with a consistent visual identity.",
          "Complex workflow: combine a human explanation with animation or screen recording.",
          "Customer experience: use genuine, permissioned testimony rather than scripted claims presented as spontaneous reviews.",
        ],
      },
      {
        id: "protect-trust",
        title: "3. Keep authenticity honest",
        paragraphs: [
          "A creator-style ad should not pretend to be an independent recommendation if it is paid advertising. Follow the disclosure requirements that apply to the channel and market. Obtain permission for people, locations, music, customer stories and product footage.",
          "Do not give a paid actor a fabricated personal experience or present an invented review as a customer testimonial. Where a presenter is demonstrating a scenario, make that context clear. In financial services, insurance or healthcare, route product claims through the relevant internal reviewer.",
        ],
        example: {
          title: "A responsible product demonstration",
          text: "A presenter can show how to navigate a finance app using approved demonstration data. They should not imply that using the app guarantees returns, loan approval or a personal financial outcome.",
        },
      },
      {
        id: "production-basics",
        title: "4. Keep the production essentials",
        paragraphs: [
          "Even an informal video needs a clean signal. Record in a quiet environment, keep the main subject visible, and make product details legible. Use captions that fit the placement and leave enough time to read them. Check both sound-on and sound-off viewing.",
          "Record several natural takes rather than asking a presenter to imitate a personality that is not theirs. Capture close-ups or screen recordings where they clarify the explanation. The audience should never have to work around a shaky shot to understand the key point.",
        ],
        bullets: [
          "One clear promise in the opening, followed by the demonstration that fulfils it.",
          "Accurate captions and readable product labels.",
          "An honest account of limitations and relevant conditions.",
          "A next step that matches the landing page or enquiry process.",
        ],
      },
      {
        id: "test-the-format",
        title: "5. Test lo-fi against a fair comparison",
        paragraphs: [
          "Compare different treatments of the same proposition, not unrelated campaigns. Keep the audience, offer, destination and measurement setup as consistent as practical. Otherwise, you may credit the production style for a difference caused by something else.",
          "Review qualified outcomes as well as early attention. A video may generate inexpensive clicks but poor enquiries, or attract fewer clicks from people who are a better fit. Check lead quality with the team handling the responses before deciding which version deserves more investment.",
        ],
      },
      {
        id: "build-a-mix",
        title: "6. Build a creative mix, not a style rule",
        paragraphs: [
          "You do not have to choose between polished and personal. A carefully produced corporate film can introduce the organisation, while shorter presenter-led clips answer practical questions. Animation can simplify a process that neither live-action format explains well on its own.",
          "Plan these assets together so they share approved facts and a coherent message. That gives your campaign variety without forcing every topic into the same format.",
        ],
      },
    ],
    takeaway: "The best production style is the one that serves the message and earns informed attention. Keep the human delivery, keep the production basics, and let a fair test—not a trend label—guide your next decision.",
  },
  {
    slug: "ab-testing-video-hooks-a-masterclass",
    category: "Performance",
    title: "A/B Testing Video Hooks: A Masterclass",
    desc: "How to test video openings fairly, learn from audience behaviour and connect attention to qualified enquiries.",
    introduction: [
      "The opening of a video helps a viewer decide whether the rest is relevant. That makes it worth testing—but a stronger opening is not necessarily the one with the loudest claim or the highest view count.",
      "A useful hook test asks a focused question, changes one important element and evaluates the outcome that matters to the campaign. Use this practical process to make clearer creative decisions and build a repeatable approach to learning.",
    ],
    sections: [
      {
        id: "choose-the-question",
        title: "1. Turn a creative opinion into a testable question",
        paragraphs: [
          "Start with a specific uncertainty. Will procurement managers respond better to a visible product demonstration or a question about their current process? Will new users understand a software benefit faster through a screen recording or a presenter?",
          "Write down the audience, the two approaches and the decision the test will inform. Avoid a vague objective such as “find the best ad.” You need to know what will change in the next production round if one version performs better.",
        ],
        example: {
          title: "An example hypothesis",
          text: "For operations teams evaluating a maintenance platform, opening with an inspection-record demonstration may bring more qualified demo enquiries than opening with a general statement about digital transformation. This is a question to test, not a promised outcome.",
        },
      },
      {
        id: "build-variants",
        title: "2. Create meaningfully different openings",
        paragraphs: [
          "Test distinct ways into the same message. A problem-led question, a clear demonstration and a useful fact can each introduce a concept differently. Small changes to the colour of a subtitle may not answer your bigger creative question.",
          "Keep the rest of the video stable when testing the hook: the core explanation, offer and call to action should remain comparable. Match the opening to the body so the viewer receives what the first few seconds promised.",
        ],
        bullets: [
          "Problem-led: name a recognisable frustration without exaggerating it.",
          "Demonstration-led: show the product or process doing something useful.",
          "Question-led: raise a specific issue the video genuinely answers.",
          "Human-led: let an informed speaker introduce the message in their own voice.",
        ],
      },
      {
        id: "fair-test",
        title: "3. Set up a fair comparison",
        paragraphs: [
          "Use the platform's experiment or split-testing tools where available. Keep targeting, placements, offer, landing page, attribution settings and campaign timing consistent as far as possible. Name the assets clearly so the version in your reporting matches the version your team approved.",
          "Choose a decision rule and a realistic testing budget before launch. Decide what level of evidence you need and how long your conversion cycle takes. Do not stop the test simply because one version gets the first enquiry; early results can change as more people see the ads.",
        ],
      },
      {
        id: "measure-the-right-things",
        title: "4. Separate attention from business value",
        paragraphs: [
          "Early retention can tell you whether an opening holds attention. Click-through rate can indicate interest in the next step. Neither measure alone establishes whether the campaign is reaching the right people.",
          "For lead generation, connect ad reporting to completed forms and the quality of those enquiries. Check that form events are not duplicated, distinguish spam from valid leads, and allow for the delay between a click and an eventual sales conversation.",
        ],
        bullets: [
          "Attention: use consistently defined watch and retention metrics.",
          "Intent: review relevant clicks and visits to the intended destination.",
          "Conversion: count real, completed actions rather than button clicks alone.",
          "Quality: review whether the resulting enquiries match the campaign's audience.",
        ],
      },
      {
        id: "interpret-results",
        title: "5. Look for evidence, including uncertainty",
        paragraphs: [
          "Calculate cost per qualified enquiry using the same definition for each variant. If one version attracts cheaper leads but most are unsuitable, it may not be the stronger business choice. Review the entire journey rather than optimising an isolated metric.",
          "Small samples can produce dramatic-looking percentage differences. If there are too few meaningful outcomes, record the test as inconclusive instead of declaring a winner. Use a suitable statistical method or a qualified analyst for important spending decisions, and avoid presenting correlation as proof of causation.",
        ],
        example: {
          title: "A useful reading of mixed signals",
          text: "If a question-led opening holds attention but a demonstration-led version brings better-fit enquiries, the next test could combine the question with earlier product proof. That is a learning to investigate, not evidence that the hybrid will automatically win.",
        },
      },
      {
        id: "build-a-learning-library",
        title: "6. Keep a creative learning record",
        paragraphs: [
          "Save the hypothesis, scripts, audience, test dates, spend, outcome definitions and limitations alongside the assets. Note what you learned about the message—not just which file had the lowest cost on a particular day.",
          "Repeat promising ideas with fresh footage or a different relevant audience before treating them as rules. Creative fatigue, seasonality and changes to the offer can all affect what happens next. A learning record helps your team make a more informed decision without pretending the future is certain.",
        ],
      },
    ],
    takeaway: "A useful hook test improves a decision, not just a dashboard. Change one meaningful element, compare like with like, measure qualified actions and keep the learning—even when the result is inconclusive.",
  },
];

export function getReadingTime(article: InsightArticle): number {
  const text = [
    ...article.introduction,
    ...article.sections.flatMap(section => [
      section.title,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      section.example?.title ?? "",
      section.example?.text ?? "",
    ]),
    article.takeaway,
  ].join(" ");
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}
