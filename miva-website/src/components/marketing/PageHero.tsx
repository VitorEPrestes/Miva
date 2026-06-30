"use client";

import { type ReactNode } from "react";
import { PageHeading } from "./FadeIn";

interface PageHeroProps {
  label: string;
  title: string;
  highlight: string;
  description: string;
  children?: ReactNode;
}

export function PageHero({ label, title, highlight, description, children }: PageHeroProps) {
  return (
    <section className="relative pt-36 pb-16 md:pt-40 md:pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a2540_0%,_#0c1220_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <PageHeading
          center
          label={label}
          title={title}
          highlight={highlight}
          description={description}
          className="mx-auto max-w-4xl"
        />
        {children && <div className="mx-auto mt-10 max-w-4xl text-center">{children}</div>}
      </div>
    </section>
  );
}
