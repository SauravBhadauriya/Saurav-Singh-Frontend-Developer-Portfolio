import { ArrowRight, Download } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import { HoverButton } from "@/components/ui/animated-link";

export default function HeroSection() {
  return (
    <HeroBanner
      id="home"
      title={
        <>
          Saurav
          <br />
          Singh
        </>
      }
      subtitle="Frontend Software Engineer | React, Next.js, TypeScript | React Native, Expo & Shopify"
      description="I'm a frontend software engineer with 3+ years of experience building web and mobile products with React, Next.js, React Native/Expo, and TypeScript. Currently the founder of nyxStack Innovation."
      actions={
        <>
          <HoverButton href="/work" icon={ArrowRight}>
            Explore Work
          </HoverButton>
          <HoverButton href="/Resume/Saurav_Singh_Resume.pdf" download icon={Download}>
            Download Resume
          </HoverButton>
        </>
      }
      aside={{
        label: "Currently",
        title: "Founder",
        detail: "nyxStack Innovation · On-site",
        location: "Bareilly, India",
      }}
    />
  );
}
