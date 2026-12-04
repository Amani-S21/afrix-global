import type { Metadata } from "next";
import { FileCheck, Globe, Rocket, Search, Shield } from "lucide-react";
import { getScopedI18n } from "@/locales/server";
import { ActionLink, CtaBand, MediaZone, PageHero, Section, SectionHeading } from "@/components/site";

export const metadata: Metadata = {
  title: "Talent 4 Startups — Afrix Global",
  description: "Afrix Global Talent 4 Startups",
};

const stepIcons = [Search, FileCheck, Rocket];
const benefitIndexes = [0, 1, 2, 3] as const;
const storyIndexes = [0, 1] as const;

export default async function Talent4StartupsPage() {
  const t = await getScopedI18n("talent4Startups");

  return (
    <>
      <PageHero eyebrow="Talent 4 Startups" title={t("hero.title")} description={t("hero.description")}>
        <ActionLink href="/contact">{t("hero.join")}</ActionLink>
        <ActionLink href="/services" variant="outline">{t("hero.hire")}</ActionLink>
      </PageHero>

      <Section>
        <MediaZone src="/images/talents.jpg" alt={t("hero.imageAlt")} aspect="aspect-[16/9]" />
      </Section>

      <Section>
        <SectionHeading eyebrow={t("steps.eyebrow")} title={t("steps.title")} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {stepIcons.map((Icon, index) => (
            <div key={index} className="flex flex-col gap-6 bg-background p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-border">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{t(`steps.items.${index}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`steps.items.${index}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-card/40">
        <SectionHeading eyebrow={t("benefits.eyebrow")} title={t("benefits.title")} />
        <div className="mt-12 grid gap-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <MediaZone src="/images/talent2.jpg" alt={t("benefits.talent.imageAlt")} aspect="aspect-[4/3]" shape="left" />
            <BenefitBlock icon={Globe} title={t("benefits.talent.title")} description={t("benefits.talent.description")} items={benefitIndexes.map((i) => t(`benefits.talent.items.${i}`))} />
          </div>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <BenefitBlock icon={Shield} title={t("benefits.startups.title")} description={t("benefits.startups.description")} items={benefitIndexes.map((i) => t(`benefits.startups.items.${i}`))} />
            <MediaZone src="/images/talent3.jpg" alt={t("benefits.startups.imageAlt")} aspect="aspect-[4/3]" shape="right" />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={t("stories.eyebrow")} title={t("stories.title")} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2">
          {storyIndexes.map((index) => (
            <figure key={index} className="flex flex-col justify-between gap-8 bg-background p-8">
              <blockquote className="text-lg leading-relaxed text-foreground text-pretty">&ldquo;{t(`stories.items.${index}.quote`)}&rdquo;</blockquote>
              <figcaption>
                <p className="text-sm font-semibold text-foreground">{t(`stories.items.${index}.name`)}</p>
                <p className="text-sm text-muted-foreground">{t(`stories.items.${index}.role`)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <CtaBand title={t("cta.title")} description={t("cta.description")} primary={{ href: "/contact", label: t("cta.primary") }} secondary={{ href: "/projects", label: t("cta.secondary") }} />
    </>
  );
}

function BenefitBlock({ icon: Icon, title, description, items }: { icon: typeof Globe; title: string; description: string; items: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <ul className="mt-6 flex flex-col gap-px overflow-hidden rounded-sm border border-border bg-border">
        {items.map((item) => <li key={item} className="bg-background p-4 text-sm text-foreground">{item}</li>)}
      </ul>
    </div>
  );
}
