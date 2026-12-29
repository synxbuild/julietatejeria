import type { Metadata } from "next";
import { AdBio, AdHero, AdOffer, AdProof } from "@/components/ads";
import { DayArt } from "@/components/day-art";
import { Faq } from "@/components/faq";
import { InView } from "@/components/in-view";
import { KitArt } from "@/components/kit-art";
import { StickyBuy } from "@/components/sticky-buy";
import { Accent, BuyButton, Float, Footer, Notch, Wordmark } from "@/components/ui";
import { directa as copy } from "@/content-ads";
import "../ads.css";

// Ads page: it stays out of search engines also after the launch.
export const metadata: Metadata = {
  title: "La última dieta · Desafío de 5 días con Juli Tejería",
  description: copy.hero.lead,
  robots: { index: false, follow: false },
};

/** "Directa": everything needed to decide is on the first screen; the rest of the page confirms it. */
export default function Directa() {
  return (
    <>
      <main className="ad" data-landing="directa">
        <AdHero {...copy.hero}><BuyButton cta="hero" checkout>{copy.cta}</BuyButton></AdHero>

        <section className="tried">
          <div className="wrap tried-grid">
            <ul data-view="once">{copy.tried.items.map((t) => <li key={t}>{t}</li>)}</ul>
            <div>
              <p>{copy.tried.text}</p>
              <p className="closing-line" data-view="once"><mark>{copy.tried.closing}</mark></p>
            </div>
          </div>
        </section>

        <section className="audience">
          <Notch from="ink" />
          <Wordmark className="word-blur word-right" />
          <div className="wrap">
            <div className="yes">
              <h2>{copy.audience.title}</h2>
              <ul data-view="once">{copy.audience.items.map((t) => <li key={t}>{t}</li>)}</ul>
              <Float name="strawberry" className="f-aud-1" />
            </div>
          </div>
        </section>

        <section className="kit on-blush">
          <Notch from="paper" />
          <div className="wrap">
            <h2><Accent>{copy.kit.title}</Accent></h2>
            <ul>{copy.kit.items.map((k) => <li key={k.id} className={`kit-${k.id}`}><KitArt id={k.id} /><h3>{k.title}</h3><p>{k.text}</p></li>)}</ul>
          </div>
        </section>

        <section className="days">
          <Notch from="blush" />
          <div className="wrap">
            <h2><Accent>{copy.days.title}</Accent></h2>
            <ol>
              {copy.days.items.map((d) => (
                <li key={d.date} className={`day day-${d.date}`}>
                  <p className="date"><b>{d.date}</b><span>{d.day}</span>{d.date === 13 && <small>Inicio</small>}{d.live && <small>En vivo</small>}</p>
                  <DayArt date={d.date} />
                  <div className="day-text"><h3>{d.title}</h3></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <AdBio {...copy.bio} />
        <AdProof />
        <AdOffer {...copy.offer} cta={copy.cta} />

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
            <BuyButton cta="cierre" checkout light>{copy.cta}</BuyButton>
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
