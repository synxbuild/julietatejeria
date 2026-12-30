import type { Metadata } from "next";
import { AdBar, AdBio, AdButton, AdHero, AdOffer, AdProof, FiveDays, Moments } from "@/components/ads";
import { Faq } from "@/components/faq";
import { InView } from "@/components/in-view";
import { Accent, Float, Footer, Notch, Wordmark } from "@/components/ui";
import { directa as copy } from "@/content-ads";
import "../ads.css";

// Ads page: it stays out of search engines also after the launch.
export const metadata: Metadata = {
  title: "La última dieta · Desafío de 5 días con Juli Tejería",
  description: copy.description,
  robots: { index: false, follow: false },
};

/** "Directa": everything needed to decide is on the first screen; the rest of the page confirms it. */
export default function Directa() {
  return (
    <>
      <main className="ad" data-landing="directa">
        <AdHero {...copy.hero}><AdButton cta="hero" checkout price /></AdHero>
        <Moments title={copy.moments} />
        <FiveDays {...copy.days} />
        <AdBio {...copy.bio} />
        <AdProof />
        <AdOffer {...copy.offer} />

        <section className="faq">
          <Notch from="offer" />
          <div className="wrap faq-grid">
            <h2>{copy.faqTitle}</h2>
            <Faq items={copy.faq} />
          </div>
        </section>

        <section className="end" data-has-buy>
          <Notch from="paper" />
          <Wordmark className="word-giant" />
          <div className="wrap">
            <h2><Accent>{copy.closing}</Accent></h2>
            <AdButton cta="cierre" checkout price light />
          </div>
          <Float name="berry-2" className="f-end-1 still" />
        </section>
      </main>
      <Footer />
      <AdBar />
      <InView />
    </>
  );
}
