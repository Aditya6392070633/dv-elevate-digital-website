export const portfolio = [
  {
    slug: "gitanjali-art",
    name: "Gitanjali Art",
    url: "gitanjaliart.com",
    category: "E-commerce Website",
    image: "/images/portfolio/Gitanjali-Art.webp",
    summary:
      "A rich, gallery-style storefront for a fine-art brand — built for high-resolution imagery, fast checkout and a calm, editorial feel.",
  },
  {
    slug: "linear-dimension",
    name: "Linear Dimension",
    url: "lineardimension.com",
    category: "Interior Design Website",
    image: "/images/portfolio/Linear-Dimension.webp",
    summary:
      "A portfolio-driven site for an interior design studio, structured around project storytelling and a fast enquiry funnel.",
  },
  {
    slug: "nasamon-consultants",
    name: "Nasamon Consultants",
    url: "nasamonconsultants.com",
    category: "Consulting Website",
    image: "/images/portfolio/Nasamon-Consultants.webp",
    summary:
      "A corporate consulting site engineered for credibility — clear service pages, case studies and a frictionless contact path.",
  },
  {
    slug: "oman-cfo",
    name: "Oman CFO",
    url: "omancfo.com",
    category: "Event Management",
    image: "/images/portfolio/Oman-CFO.webp",
    summary:
      "An event and community platform for finance leaders in Oman, with speaker profiles, agendas and registration built in.",
    related: [
      {
        name: "Oman CFO Summit",
        url: "omancfo.com/summit",
        category: "Event Landing Page",
        summary:
          "A dedicated summit landing page focused on one job: converting visits into confirmed seats.",
      },
    ],
  },
  {
    slug: "humanaid-pharma",
    name: "Humanaid Pharma",
    url: "humanaidpharrma.com",
    category: "Health & Body Care",
    image: "/images/portfolio/Humanaid.webp",
    summary:
      "A healthcare and wellness storefront balancing regulatory clarity with an approachable, trustworthy shopping experience.",
  },
  {
    slug: "livlite",
    name: "Livlite",
    url: "livlite.com",
    category: "Lifestyle Brand",
    image: "/images/portfolio/Livlite.webp",
    summary:
      "A modern lifestyle-brand site with a light, product-first layout designed to keep load times low and conversions high.",
    related: [
      {
        name: "Livlite Collection",
        url: "livlite.com/collections",
        category: "Product Collection Page",
        summary:
          "A dedicated collection experience with filterable product grids and quick-view interactions for faster browsing.",
      },
    ],
  },
  {
    slug: "best-b-ed",
    name: "Best B.Ed",
    url: "bestbed.in",
    category: "Education Platform",
    image: "/images/portfolio/Best-B-Ed.webp",
    summary:
      "An admissions-focused education platform with course listings, counsellor contact forms and a mobile-first layout for on-the-go applicants.",
  },
  {
    slug: "5edge",
    name: "5Edge",
    url: "5edge.com",
    category: "Technology Startup",
    image: "/images/portfolio/5edge.webp",
    summary:
      "A sharp, product-led site for a technology startup — built to explain a complex offering in under thirty seconds.",
  },
  {
    slug: "e2p-systems",
    name: "E2P Systems",
    url: "e2psystems.com",
    category: "Industrial & Manufacturing",
    image: "/images/portfolio/E2PSYSTEMS.webp",
    summary:
      "A systems and engineering company site focused on showcasing capability, certifications and a direct RFQ pathway.",
  },
  {
    slug: "famberz-built",
    name: "Famberz Built",
    url: "famberzbuilt.com",
    category: "Real Estate & Construction",
    image: "/images/portfolio/Famberz-Built.webp",
    summary:
      "A construction and real-estate brand site with project galleries, timelines and a lead-capture form tuned for local search.",
  },
];

export function matchesProjectCategory(project, category) {
  return (
    project.category === category ||
    Boolean(project.related?.some((page) => page.category === category))
  );
}
