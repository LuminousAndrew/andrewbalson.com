"use client";

import { motion } from "framer-motion";
import { siteConfig, socialLinks } from "@/lib/site";
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "./social-icons";

const socialIcons = {
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
} as const;

export function SitePage() {
  return (
    <section id="about" className="px-6 pt-12 pb-16 md:px-10 md:pt-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mx-auto w-full max-w-3xl"
      >
        <div className="flex items-start justify-between gap-6">
          <h1 className="text-hero-name text-4xl tracking-tight sm:text-5xl md:text-6xl">
            {siteConfig.name}
          </h1>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-cerulean shrink-0 border border-[rgba(114,213,255,0.35)] px-4 py-1.5 text-[11px] tracking-wide uppercase transition-opacity hover:opacity-80"
          >
            Email
          </a>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-muted-foreground normal-case sm:text-base">
          Hey, I&apos;m Andrew. I was born in rural Kansas, moved to Dallas when
          I was 8, and now am a rising junior at{" "}
          <span className="text-duke">Duke</span>. I&apos;m interested in
          blockchain, monetary policy, and renewable energy.
        </p>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground normal-case sm:text-base">
          {siteConfig.psyche}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground normal-case sm:text-base">
          {siteConfig.psycheClosing}
        </p>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground normal-case sm:text-base">
          {siteConfig.reachMePrefix}{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-cerulean transition-opacity hover:opacity-80"
          >
            {siteConfig.email}
          </a>
        </p>

        <div className="mt-6 flex items-center gap-5">
          {socialLinks.map((link) => {
            const Icon = socialIcons[link.icon];
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-muted-foreground transition-colors hover:text-neon"
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
