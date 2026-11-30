export const caseStudyServiceLinks = [
  { label: "Corporate Video", href: "#work-corporate-video", services: ["Corporate Video Production", "Video Campaigns", "Brand Films"] },
  { label: "Explainer Videos", href: "#work-explainer-videos", services: ["Explainer Videos"] },
  { label: "Industrial Videos", href: "#work-industrial-videos", services: ["Industrial Videos"] },
  { label: "Training Videos", href: "#work-training-videos", services: ["Training Videos"] },
  { label: "Infographics & Animated Videos", href: "#work-infographics-animated", services: ["Infographics & Animated Videos"] },
] as const;

export function caseStudyFilterFromHash(hash: string) {
  return caseStudyServiceLinks.find((service) => service.href === hash) ?? null;
}
