import { ExternalLink } from "lucide-react";
import { RevealOnScroll } from "./RevealAnimation";
import { motion } from "framer-motion";

export const experiences = [
  {
    role: "Frontend Engineer",
    company: "Gully Fame India Private Limited",
    location: "New Delhi, India",
    workMode: "Remote",
    period: "Dec 2026 – Present",
    website: { label: "gullyfame.com", href: "https://gullyfame.com/" },
    note: "Weekly talent-battle platform: creators upload clips, the community votes, and winners earn real prizes.",
    highlights: [
      "Build and maintain the cross-platform Gully Fame mobile app for Android and iOS with React Native, Expo (SDK 57), TypeScript, Expo Router, and Redux, covering music, dance, comedy, food, and fashion & beauty battles.",
      "Develop core app features: upcoming, live, and past competitions with rules, entry flows, and live leaderboards, plus the full-screen GullyReel feed with voting, likes, comments, sharing, reporting, and watermarked downloads.",
      "Work on the in-app camera and video editor (trim, split, text, stickers, doodles, filters, music, sound effects, captions, and drafts) using Expo Camera and Vision Camera, with presigned Amazon S3 uploads and a server-side export fallback.",
      "Implement real-time direct messaging and push notifications with Socket.IO and Firebase Cloud Messaging, along with profiles, follows, search, blocking, and account deactivation and deletion.",
      "Build sign-up, sign-in (email/password, OTP, and Google Sign-In), and onboarding flows with JWT refresh-token sessions, plus KYC document upload and status, wallet, coin tipping, referrals, and UPI/bank withdrawal screens.",
      "Integrate the app with the Node.js/Express REST API, covering Razorpay checkout, Twilio SMS OTP, and OpenAI Whisper auto-captions.",
      "Develop the public website (gullyfame.com) in Next.js 16 and TypeScript, with server-rendered pages, structured data, sitemap, and RSS feed, plus About, FAQs, Contact, Community Guidelines, Privacy, Terms, and account-deletion pages.",
      "Build admin panel features for the operations team: creating and running competitions and declaring winners, KYC review, content moderation and user reports, withdrawal approvals, banners, categories, broadcasts, and policy pages.",
      "Prepare Android and iOS builds with EAS Build (preview and production) and Sentry crash reporting, and support Google Play submission (store listing, Data safety, permissions, and content rating).",
    ],
    tags: [
      "React Native", "Expo", "Expo Router", "TypeScript", "Redux", "Next.js 16", "Socket.IO", "Node.js", "Express",
      "MongoDB", "Redis", "Amazon S3", "Firebase", "Razorpay", "Twilio", "OpenAI Whisper", "Sentry", "EAS Build",
    ],
  },
  {
    role: "Web & Mobile Developer",
    company: "Appziaa Softlabs Pvt. Ltd.",
    location: "Delhi, India",
    workMode: "On-site",
    period: "Oct 2023 – Nov 2026",
    website: { label: "rewardsplus.in", href: "https://rewardsplus.in/" },
    note: "Frontend Developer (Oct – Dec 2023), Web Developer (Jan 2024 – Mar 2026), Web & Mobile Developer (Apr – Nov 2026).",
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
        <a
          href={exp.website.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          {exp.website.label} <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
        </a>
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
