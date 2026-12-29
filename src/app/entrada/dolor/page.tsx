import type { Metadata } from "next";
import { AdBio, AdHero, AdOffer, AdProof } from "@/components/ads";
import { InView } from "@/components/in-view";
import { StickyBuy } from "@/components/sticky-buy";
import { Accent, BuyButton, Float, Footer, Notch, Wordmark } from "@/components/ui";
import { dolor as copy } from "@/content-ads";
import "../ads.css";

// Ads page: it stays out of search engines also after the launch.
export const metadata: Metadata = {
  title: "La última dieta · Desafío de 5 días con Juli Tejería",
  description: copy.hero.lead,
  robots: { index: false, follow: false },
};

/** "Dolor primero": names the problem, shows the way out, and only then brings in Juli, the proof and the price. */
export default function Dolor() {
  return (
    <>
      <main className="ad" data-landing="dolor">
        <AdHero {...copy.hero}><BuyButton cta="hero" stub={copy.hero.stub}>{copy.hero.cta}</BuyButton></AdHero>

        <section className="slip">
          <div className="wrap">
            <h2><Accent>{copy.slip.title}</Accent></h2>
            <ol data-view="once">{copy.slip.steps.map((s) => <li key={s.quote}><b>{s.quote}</b><p>{s.text}</p></li>)}</ol>
          </div>
        </section>

        <section className="others">
          <Notch from="ink" />
          <div className="wrap others-grid">
            <div className="others-text">
              <h2><Accent>{copy.others.title}</Accent></h2>
              {copy.others.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="agenda" aria-hidden="true">
              {copy.others.agenda.map((t) => <li key={t}>{t}</li>)}
              <li className="hers">{copy.others.hers.text}<small>{copy.others.hers.note}</small></li>
            </ul>
          </div>
        </section>

        <section className="way">
          <div className="wrap">
            <div className="way-card">
              <div><h2><Accent>{copy.way.title}</Accent></h2><p>{copy.way.text}</p></div>
              <p className="ask">{copy.way.ask}</p>
              <Float name="strawberry" className="f-way still" />
            </div>
          </div>
        </section>

        <AdBio {...copy.bio} />
        <AdProof />
        <AdOffer {...copy.offer} cta={copy.cta} />

        <section className="end" data-has-buy>
          <Notch from="offer" />
          <Wordmark className="word-giant" />
          <div className="wrap">
            <h2><Accent>{copy.closing.title}</Accent></h2>
            <p>{copy.closing.text}</p>
            <p><b>{copy.closing.last}</b></p>
            <BuyButton cta="cierre" checkout light>{copy.closing.cta}</BuyButton>
          </div>
          <Float name="berry-2" className="f-end-1 still" />
        </section>
      </main>
      <Footer />
      <StickyBuy label={copy.cta} checkout />
      <InView />
    </>
  );
}
