import type { ReactNode } from "react";

import { SmartImage } from "./SmartImage";

export function PageBanner({
  image,
  eyebrow,
  title,
  text,
  children,
}: {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-deep">
      <SmartImage
        src={image}
        alt=""
        priority
        className="absolute! inset-0 -z-10 h-full w-full"
        imgClassName="object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary-deep/90 via-primary-deep/65 to-primary-deep/20" />
      <div className="container-site py-20 md:py-28">
        <div className="max-w-xl animate-fade-up text-primary-foreground">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-5xl leading-[1.05] md:text-6xl">{title}</h1>
          <p className="mt-5 text-base leading-relaxed text-primary-foreground/85 md:text-lg">
            {text}
          </p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl leading-tight text-primary md:text-5xl">{title}</h2>
      <span
        className={`mt-5 block h-px w-16 bg-gold ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {text && <p className="mt-5 leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}
