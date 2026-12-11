import { ExternalLink } from "lucide-react";
import { RevealOnScroll } from "./RevealAnimation";
import { motion } from "framer-motion";

export const experiences = [
  {
    role: "Founder",
    company: "nyxStack Innovation",
    location: "Bareilly, Uttar Pradesh, India",
    workMode: "On-site",
    period: "Apr 2026 – Present",
    website: { label: "nyxstack.com", href: "https://nyxstack.com/" } as { label: string; href: string } | null,
    note: "Self-employed · Start-up venture building web and mobile products for clients.",
    highlights: [
      "Founded nyxStack Innovation, a start-up venture based in Bareilly, and own the business end to end: strategy, operations, finances, and client relationships.",
      "Set the product and technical direction, drawing on 2.5 years of web and mobile development with React, Next.js, TypeScript, React Native/Expo, and Shopify.",
      "Scope, plan, and deliver client projects from requirements and estimates through design, development, deployment, and ongoing support.",
      "Handle the business side of running a start-up, including branding, pricing, proposals, and day-to-day operations.",
    ],
    tags: ["Business Ownership", "Start-up Ventures", "Entrepreneurship", "Client Management", "Product Strategy"],
  },
  {
    role: "Frontend Developer",
    company: "Appziaa Softlabs Pvt. Ltd.",
    location: "Delhi, India",
    workMode: "On-site",
    period: "Oct 2023 – Mar 2026",
    website: { label: "rewardsplus.in", href: "https://rewardsplus.in/" } as { label: string; href: string } | null,
    note: "Frontend Developer Intern (Oct – Dec 2023), then full-time Frontend Developer (Jan 2024 – Mar 2026).",
    highlights: [
      "Led frontend development and day-to-day technical coordination across multiple concurrent client engagements spanning Shopify storefronts, a React Native mobile app, and web deployments.",
      "Managed and maintained multiple live Shopify stores concurrently, handling ongoing feature requests, bug fixes, and performance improvements across clients.",
      "Delivered end-to-end Shopify storefront builds, product-page redesigns, and SEO/schema markup improvements for multiple fashion and D2C brand clients.",
      "Contributed to a React Native/Expo mobile app built in a Yarn/Turborepo monorepo, resolving API integration and build/dependency issues, implementing KYC step-navigation logic, and configuring EAS builds.",
      "Managed a client website's deployment pipeline on Vercel, diagnosing and resolving Git/GitHub authentication issues blocking auto-deployments.",
      "Built 12+ reusable, responsive UI components using React, Next.js, and TypeScript, improving load time by 30% and team productivity by 40%.",
      "Optimized Redux state management, boosting performance by 25% and reducing bundle size by 15%.",
      "Resolved 20+ UI issues using Git and browser DevTools, maintaining 99% feature stability.",
      "Contributed to code reviews across 15+ pull requests, helping improve overall code quality.",
    ],
    tags: ["React", "Next.js", "TypeScript", "Redux", "Shopify", "Liquid", "React Native", "Expo", "Vercel"],
  },
];

const PREVIEW_HIGHLIGHTS = 3;
const PREVIEW_TAGS = 6;

type Experience = (typeof experiences)[number];

/** Compact card with a short summary; the full details live on the About page. */
export function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const highlights = exp.highlights.slice(0, PREVIEW_HIGHLIGHTS);
  const tags = exp.tags.slice(0, PREVIEW_TAGS);
  const hiddenTags = exp.tags.length - PREVIEW_TAGS;

  return (
    <motion.article
      className="flex h-full flex-col rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-[var(--space-4)] md:p-[var(--space-5)] transition-colors duration-500 hover:border-zinc-600"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 * index }}
      viewport={{ once: true }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="w-fit rounded-full border border-cyan-400/40 px-3 py-1 text-xs text-cyan-400">
          {exp.period}
        </span>
        {exp.website && (
          <a
            href={exp.website.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            {exp.website.label} <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
          </a>
        )}
      </div>

      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">{exp.role}</h3>
      <p className="mt-1 text-zinc-300">
        {exp.company} <span className="text-zinc-500">· {exp.location} · {exp.workMode}</span>
      </p>

      {exp.note && <p className="mt-4 text-sm italic text-zinc-500">{exp.note}</p>}

      <ul className="mt-5 list-disc pl-5 space-y-2 text-sm leading-relaxed text-zinc-400">
        {highlights.map((item, i) => (
          <li key={i} className="line-clamp-2">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300">
            {tag}
          </span>
        ))}
        {hiddenTags > 0 && (
          <span className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-500">+{hiddenTags} more</span>
        )}
      </div>

    </motion.article>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-[var(--space-8)] border-t border-zinc-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-[var(--space-6)] text-center">
          <RevealOnScroll>
            <h2 className="section-heading mx-auto">Experience</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              3+ years building web and mobile products with React, Next.js, React Native/Expo, and Shopify.
            </p>
          </RevealOnScroll>
        </div>

        <div className="mx-auto grid max-w-5xl gap-[var(--space-4)] md:grid-cols-2 md:gap-[var(--space-5)]">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.company} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
