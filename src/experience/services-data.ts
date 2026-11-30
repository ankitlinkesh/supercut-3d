export const serviceImageUrl = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export const services = [
  {
    id: "corporate-marketing-promotional",
    image: "behind-scenes.png",
    alt: "Camera crew filming a corporate interview behind the scenes",
    title: "Corporate Video Production",
    description:
      "Build a clear, consistent brand story with corporate films and promotional content made for customers, employees, partners, and stakeholders.",
    items: [
      "Corporate brand films",
      "Product launch videos",
      "Advertisement videos",
      "Campaign videos",
      "Corporate profile videos",
      "Customer testimonial videos",
      "Social media promotional videos",
    ],
  },
  {
    id: "product-service-explainer",
    image: "case-studies/loan-application.webp",
    alt: "Customer completing an application form, illustrating a product explainer",
    title: "Explainer Videos",
    description:
      "Make complex products and services easier to understand with focused demonstrations, explainers, and customer-facing product videos.",
    items: [
      "New product introduction",
      "Product features and benefits",
      "Product demonstrations",
      "Financial product explainers",
      "Insurance policy explainers",
      "Product comparison videos",
    ],
  },
  {
    id: "industrial-safety",
    image: "case-studies/plant-maintenance.webp",
    alt: "Technician reviewing a checklist beside industrial plant equipment",
    title: "Industrial Videos",
    description:
      "Show industrial processes and reinforce safe work practices with visual guides designed for complex facilities, equipment, and procedures.",
    items: [
      "Machine operation videos",
      "Equipment maintenance videos",
      "Workplace safety videos",
      "Industrial process videos",
      "Installation procedure videos",
      "Health and safety awareness videos",
      "Customer instruction videos",
    ],
  },
  {
    id: "training-learning",
    image: "case-studies/hands-only-cpr.webp",
    alt: "Trainee practising chest compressions on a training mannequin",
    title: "Training Videos",
    description:
      "Help teams learn and retain important information through clear, engaging training materials for onboarding, skills development, and ongoing learning.",
    items: [
      "Employee onboarding videos",
      "Process training videos",
      "Software training videos",
      "Internal communication videos",
      "Standard operating procedure (SOP) videos",
      "Compliance training videos",
    ],
  },
  {
    id: "infographics-animated",
    image: "ai-studio.png",
    alt: "Editing suite screens showing motion graphics and animation work",
    title: "Infographics & Animated Videos",
    description:
      "Turn data, concepts, and workflows into memorable visual stories with custom motion graphics, animated explainers, and infographics.",
    items: [
      "2D animation",
      "Motion graphics",
      "Data visualisation",
      "Process animations",
      "Financial infographics",
      "Technology explainer videos",
      "Animated presentations",
    ],
  },
];
