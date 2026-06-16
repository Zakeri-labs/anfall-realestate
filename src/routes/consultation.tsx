import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { FaqFormSection } from "@/components/site/FaqFormSection";
import { useTranslation } from "react-i18next";
import { MessageCircle, Phone, MapPin, ShieldCheck } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "مشاوره خرید، فروش و سرمایه‌گذاری ملک در دبی — انفال صالح" },
      { name: "description", content: "هدف، بودجه یا ملک فعلی خود را ارسال کنید تا مسیر مناسب خرید، فروش یا سرمایه‌گذاری در دبی با نگاه تحلیلی بررسی شود." },
    ],
  }),
  component: ConsultPage,
});

function ConsultPage() {
  const { t } = useTranslation();
  return (
    <SiteLayout>
      <section className="bg-emerald-gradient text-primary-foreground py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs sm:text-sm text-gold font-medium">{t("consultationPage.heroEyebrow")}</div>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">{t("consultationPage.heroTitle")}</h1>
          <p className="mt-3 text-sm text-primary-foreground/80 max-w-2xl mx-auto">{t("consultationPage.heroSub")}</p>
          <div className="mt-6 grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-sm">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 p-4 rounded-lg bg-gold text-ink font-semibold hover:bg-gold-soft">
              <MessageCircle className="h-4 w-4" />
              {t("consultationPage.whatsappCta")}
            </a>
            <div className="flex items-center justify-center gap-2 p-4 rounded-lg border border-gold/30 bg-white/[0.04]">
              <Phone className="h-4 w-4 text-gold" /> {t("consultationPage.directCall")}
            </div>
            <div className="flex items-center justify-center gap-2 p-4 rounded-lg border border-gold/30 bg-white/[0.04] text-xs">
              <MapPin className="h-4 w-4 text-gold" /> {t("consultationPage.address")}
            </div>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-primary-foreground/80">
            <ShieldCheck className="h-4 w-4 text-gold" /> {t("consultationPage.trustNote")}
          </div>
        </div>
      </section>
      <FaqFormSection />
    </SiteLayout>
  );
}
