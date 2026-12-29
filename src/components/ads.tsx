/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import { event, proofTwo } from "@/content";
import { ads } from "@/content-ads";
import { WeekCard } from "./art";
import { VideoTestimonials } from "./testimonials";
import { Accent, Band, BuyButton, Float, Icon, Logo, Notch, Seal, Selection, Wordmark } from "./ui";

/** Blocks shared by the Meta Ads versions. Each version sets its own order, copy and sections in between. */

export function AdHero({ title, titleFocus, lead, children }: { title: string; titleFocus: string; lead: string; children: React.ReactNode }) {
  return (
    <>
      <section className="hero" data-has-buy>
        <div className="room" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="lockup"><Logo /><Seal className="seal-ink" /></p>
            <p className="kicker"><Icon name="calendar" />{ads.kicker}</p>
            <h1>{title} <Selection>{titleFocus}</Selection></h1>
            <p className="lead">{lead}</p>
            <ul className="badges">{ads.badges.map((b) => <li key={b.text}><Icon name={b.icon} />{b.text}</li>)}</ul>
            {children}
          </div>
          <div className="hero-stage">
            <Wordmark className="word-giant" />
            <img className="juli" src="/juli/hero.webp" alt="Juli Tejería" fetchPriority="high" />
            <WeekCard />
            <Float name="cherry" className="f-hero-1 still" />
            <Float name="petal-1" className="f-hero-2 still" />
            <Float name="berry-2" className="f-hero-3" />
          </div>
        </div>
      </section>
      <Band words={[<Seal key="seal" />, <Fragment key="dates"><Icon name="calendar" />{event.dates}</Fragment>]} />
    </>
  );
}

export function AdBio({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section className="bio">
      <div className="wrap">
        <div className="bio-card">
          <div className="room" aria-hidden="true" />
          <div className="bio-photo">
            <img src="/juli/bio.webp" alt="Juli en una entrevista, con un conjunto rosa" width={1080} height={1560} loading="lazy" />
          </div>
          <div className="bio-text"><h2><Accent>{title}</Accent></h2>{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <Float name="petal-1" className="f-bio-1 still" />
      </div>
    </section>
  );
}

const videos = proofTwo.videos.filter((v) => ads.proof.videoIds.includes(v.id));
export function AdProof() {
  return (
    <section className="proof">
      <div className="wrap">
        <h2><Accent>{ads.proof.title}</Accent></h2>
        <VideoTestimonials videos={videos} />
      </div>
    </section>
  );
}

const [currency, amount] = event.price.split(" ");
export function AdOffer({ title, text, items, cta }: { title: string; text: string; items: string[]; cta: string }) {
  return (
    <section className="offer" id="inscripcion" data-has-buy>
      <Notch from="paper" />
      <Wordmark className="word-giant" />
      <div className="wrap offer-grid">
        <div className="offer-copy">
          <h2><Accent>{title}</Accent></h2>
          <p>{text}</p>
          <Float name="cherry" className="f-offer-1" />
        </div>
        <div className="price-card">
          <div className="price-top">
            <h3><Seal className="seal-ink" /></h3>
            <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="ticket">
            <div className="price">
              <p className="amount"><small>{currency}</small> {amount}</p>
              <p className="price-facts"><span><Icon name="calendar" />{event.dates}</span><span><Icon name="screen" />100% online</span></p>
            </div>
            <BuyButton cta="precio" checkout>{cta}</BuyButton>
          </div>
        </div>
      </div>
    </section>
  );
}
