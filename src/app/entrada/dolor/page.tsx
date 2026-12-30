import type { Metadata } from "next";
import { AdBar, AdBio, AdButton, AdHero, AdOffer, AdProof, Moments } from "@/components/ads";
import { InView } from "@/components/in-view";
import { Accent, Float, Footer, Notch, Wordmark } from "@/components/ui";
import { dolor as copy } from "@/content-ads";
import "../ads.css";

// Ads page: it stays out of search engines also after the launch.
export const metadata: Metadata = {
  title: "La última dieta · Desafío de 5 días con Juli Tejería",
  description: copy.description,
  robots: { index: false, follow: false },
};

/** "Dolor primero": names the problem, shows the way out, and only then brings in Juli, the proof and the price. */
export default function Dolor() {
  const { cta, ...hero } = copy.hero;
  return (
    <>
      <main className="ad" data-landing="dolor">
        <AdHero {...hero}><AdButton cta="hero">{cta}</AdButton></AdHero>

        <section className="slip">
          <div className="wrap">
            <h2><Accent>{copy.slip.title}</Accent></h2>
            <ol data-view="once">{copy.slip.steps.map((s, i, all) => <li key={s}>{s}{i === all.length - 1 && <small>{copy.slip.last}</small>}</li>)}</ol>
          </div>
        </section>

        <section className="others">
          <Notch from="ink" />
          <div className="wrap others-grid">
            <div>
              <h2><Accent>{copy.others.title}</Accent></h2>
              <p>{copy.others.text}</p>
            </div>
            <ul className="agenda" aria-hidden="true">
              {copy.others.agenda.map((t) => <li key={t}>{t}</li>)}
              <li className="hers">{copy.others.hers.text}<small>{copy.others.hers.note}</small></li>
            </ul>
          </div>
        </section>

        <Moments title={copy.moments}><Notch from="paper" /></Moments>
        <AdBio {...copy.bio} />
        <AdProof />
        <AdOffer {...copy.offer} />

        <section className="end" data-has-buy>
          <Notch from="offer" />
          <Wordmark className="word-giant" />
          <div className="wrap">
            <h2><Accent>{copy.closing.title}</Accent></h2>
            <p>{copy.closing.text}</p>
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
