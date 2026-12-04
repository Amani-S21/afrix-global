import type { Metadata } from "next";
import { getScopedI18n } from "@/locales/server";
import { PageHero, Section, SectionHeading, MediaZone, CtaBand, ActionLink } from "@/components/site";
import { Rocket, Code, Users, Network, Building, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "Innovation Hub — Afrix Global",
  description: "Afrix Global Innovation Hub",
};

const activityIcons = [Rocket, Code, Users, Network, Building, Target];

export default async function InnovationHubPage() {
  const t = await getScopedI18n("innovationHub");

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} description={t("hero.description")}>
        <ActionLink href="/contact">{t("hero.cta")}</ActionLink>
      </PageHero>

      <Section>
        <MediaZone src="/images/brand.jpg" alt={t("imageAlt")} aspect="aspect-[16/9]" />
      </Section>

      <Section className="bg-card/40">
        <SectionHeading eyebrow={t("activities.eyebrow")} title={t("activities.title")} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {activityIcons.map((Icon, index) => (
            <div key={index} className="flex flex-col gap-6 bg-background p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-border">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{t(`activities.items.${index}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`activities.items.${index}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <MediaZone src="/images/hubcross.jpg" alt={t("goal.imageAlt")} aspect="aspect-[4/3]" shape="right" />
          <div>
            <SectionHeading eyebrow={t("goal.eyebrow")} title={t("goal.title")} description={t("goal.description")} />
            <ActionLink href="/contact" className="mt-8">{t("hero.cta")}</ActionLink>
          </div>
        </div>
      </Section>

      <CtaBand
        title={t("cta.title")}
        description={t("cta.description")}
        primary={{ href: "/contact", label: t("cta.primary") }}
        secondary={{ href: "/projects", label: t("cta.secondary") }}
      />
    </>
  );
}
