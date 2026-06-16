import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { OpportunitiesSection } from "@/components/site/OpportunitiesSection";
import { FinalCta } from "@/components/site/FinalCta";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/opportunities")({
  head: () => ({
    meta: [
      { title: "فرصت‌های دبی با فیلتر تحلیلی — انفال صالح" },
      { name: "description", content: "نمونه مسیرهای قابل بررسی در بازار ملک دبی؛ off-plan، آماده‌تحویل و ویلا بر اساس بودجه، سازنده، منطقه و زمان‌بندی." },
    ],
  }),
  component: OppsPage,
});

function OppsPage() {
  const { t } = useTranslation();
  return (
    <SiteLayout>
      <section className="bg-emerald-gradient text-primary-foreground py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs sm:text-sm text-gold font-medium">{t("nav.opportunities")}</div>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">{t("opportunitiesPage.heroTitle")}</h1>
          <p className="mt-3 text-sm text-primary-foreground/80 max-w-2xl mx-auto">{t("opportunitiesPage.heroSub")}</p>
        </div>
      </section>
      <OpportunitiesSection />
      <FinalCta />
    </SiteLayout>
  );
}
