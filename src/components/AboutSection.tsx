import { MapPin, Calendar, Code, Briefcase } from "lucide-react";
import { RevealOnScroll, SlideInFromLeft, SlideInFromRight } from "./RevealAnimation";
import { motion } from "framer-motion";

export const details = [
  { icon: MapPin, label: "Location", value: "Bareilly, Uttar Pradesh - 243503" },
  { icon: Calendar, label: "Experience", value: "3+ Years" },
  { icon: Briefcase, label: "Current Role", value: "Frontend Engineer, Gully Fame India" },
  { icon: Code, label: "Main Tech Stack", value: "React.js, Next.js, TypeScript, React Native, Expo, Shopify" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-[var(--space-8)] border-t border-zinc-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-[var(--space-6)] text-center">
          <RevealOnScroll>
            <h2 className="section-heading mx-auto">About Me</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Frontend Software Engineer with 3+ years of experience building web and mobile
              products with React, Next.js, React Native/Expo, and TypeScript.
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-4)] md:gap-[var(--space-5)]">
          <SlideInFromLeft width="100%" delay={0.3} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-[var(--space-4)] md:p-[var(--space-5)] lg:p-10 transition-colors duration-500 hover:border-zinc-600">
              <div className="space-y-5 text-base lg:text-lg leading-relaxed text-zinc-300">
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  I am a frontend-focused software engineer with 3+ years of experience building web and mobile
                products with React, Next.js, React Native/Expo, and TypeScript.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  I'm currently a Frontend Engineer at Gully Fame India, building its weekly talent-battle Android and
                iOS apps, Next.js 16 website, and admin panel, including a full-screen video feed, an in-app video
                editor, real-time chat, live leaderboards, and KYC, wallet, and withdrawal flows. Previously I led web
                and mobile development at Appziaa Softlabs, delivering 14+ Shopify storefronts for fashion and D2C brands.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  I'm a strong problem-solver and team player with a track record of shipping reliable,
                  well-tested features, and I care about web performance, SEO, and clean, maintainable code.
                </motion.p>
              </div>
            </div>
          </SlideInFromLeft>

          <SlideInFromRight width="100%" delay={0.5} className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-[var(--space-4)] md:p-[var(--space-5)] lg:p-10 transition-colors duration-500 hover:border-zinc-600">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white mb-8">Personal Details</h3>

              <div className="space-y-6">
                {details.map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <div className="rounded-full border border-zinc-800 bg-zinc-950 p-3">
                      <item.icon className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{item.label}</h4>
                      <p className="text-zinc-400">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </SlideInFromRight>
        </div>
      </div>
    </section>
  );
}
