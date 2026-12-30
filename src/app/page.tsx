/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import { WeekCard } from "@/components/art";
import { CyclePlate } from "@/components/cycle";
import { DayArt } from "@/components/day-art";
import { Faq } from "@/components/faq";
import { InView } from "@/components/in-view";
import { KitStack } from "@/components/kit-art";
import { StickyBuy } from "@/components/sticky-buy";
import { Transformations, VideoTestimonials } from "@/components/testimonials";
import { Accent, Band, BuyButton, CrossedTapes, Float, Footer, Icon, Logo, Notch, Pending, Seal, Selection, Wordmark } from "@/components/ui";
import { audience, bio, closing, days, event, faq, hero, manifesto, offer, proofOne, proofTwo, vsl } from "@/content";

const [currency, amount] = event.price.split(" ");

export default function Page() {
  return (
    <>
      <main data-landing="organica">
        <section className="hero" data-has-buy>
          <div className="room" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="lockup"><Logo /><Seal className="seal-ink" /></p>
              <h1>{hero.title} <Selection>{hero.titleFocus}</Selection></h1>
              <p className="lead">{hero.lead}</p>
              <ul className="badges">{hero.badges.map((b) => <li key={b.text}><Icon name={b.icon} />{b.text}</li>)}</ul>
              <BuyButton cta="hero">{hero.cta}</BuyButton>
            </div>
            <div className="hero-stage">
              <Wordmark className="word-giant" />
              <img className="juli" src="/juli/hero.webp" alt="Juli Tejería" fetchPriority="high" />
              <WeekCard />
              <Float name="strawberry" className="f-hero-1" />
              <Float name="petal-1" className="f-hero-2 still" />
              <Float name="berry-2" className="f-hero-3" />
              <Float name="blueberry" className="f-hero-5 still" />
            </div>
          </div>
          <Float name="orange" className="f-hero-4 still" />
        </section>
        <Band words={[<Seal key="seal" />, <Fragment key="dates"><Icon name="calendar" />{event.dates}</Fragment>]} />

        <section className="vsl">
          <Wordmark className="word-blur word-left" />
          <div className="wrap">
            <h2><Accent>{vsl.title}</Accent></h2>
            <p>{vsl.text}</p>
            <div className="video-frame">
              <div className="video">
                {event.vslUrl
                  ? <iframe src={event.vslUrl} title="Video de Juli" allow="fullscreen; picture-in-picture" loading="lazy" />
                  : <><Wordmark /><i className="play-big" /><Pending>video de Juli</Pending></>}
              </div>
              <Float name="berry-2" className="f-vsl-2 still" />
            </div>
          </div>
        </section>

        <section className="audience">
          <Wordmark className="word-blur word-right" />
          <div className="wrap audience-grid">
            <div className="yes">
              <h2>{audience.yesTitle}</h2>
              <ul data-view="once">{audience.yes.map((t) => <li key={t}>{t}</li>)}</ul>
              <Float name="cherry" className="f-aud-1" />
            </div>
            <div className="no">
              <h2>{audience.noTitle}</h2>
              <ul data-view="once">{audience.no.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </section>

        <CrossedTapes words={manifesto.cycle} />

        <section className="manifesto">
          <div className="wrap manifesto-grid">
            <h2>{manifesto.title[0]} <span>{manifesto.title[1]}</span></h2>
            <CyclePlate steps={manifesto.cycle} />
            <div className="manifesto-text">
              {manifesto.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p className="closing-line" data-view="once"><mark>{manifesto.closing}</mark></p>
            </div>
          </div>
        </section>

        <section className="proof on-blush">
          <Notch from="ink" />
          <div className="wrap">
            <h2><Accent>{proofOne.title}</Accent></h2>
            <Transformations cases={proofOne.cases} />
          </div>
        </section>

        <section className="days">
          <Notch from="blush" />
          <div className="wrap">
            <h2><Accent>{days.title}</Accent></h2>
            <ol>
              {days.items.map((d) => (
                <li key={d.date} className={`day day-${d.date}`}>
                  <p className="date"><b>{d.date}</b><span>{d.day}</span>{d.date === 13 && <small>Inicio</small>}{d.live && <small>En vivo</small>}</p>
                  <DayArt date={d.date} />
                  <div className="day-text">
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                    {d.live && event.liveTime && <p>{event.liveTime}</p>}
                    <ul className="keeps">{d.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="offer" id="inscripcion" data-has-buy>
          <Notch from="paper" />
          <Wordmark className="word-giant" />
          <div className="wrap">
            <h2><Accent>{offer.title}</Accent></h2>
            <KitStack label={offer.items.map((i) => i.title).join(", ")} bonus={offer.bonus.label} />
            <ul className="includes">{offer.items.map((i) => <li key={i.title}><small>{i.when}</small><h3>{i.title}</h3><p>{i.text}</p></li>)}</ul>
            <div className="deal">
              <div className="bonus">
                <small>{offer.bonus.label}</small>
                <h3><Accent>{offer.bonus.title}</Accent></h3>
                <p>{offer.bonus.text}</p>
              </div>
              <div className="price-card">
                <div className="price">
                  <p className="amount"><small>{currency}</small> {amount}</p>
                  <p className="price-facts"><span><Icon name="calendar" />{event.dates}</span><span><Icon name="screen" />100% online</span></p>
                </div>
                {event.spots && <p>{event.spots}</p>}
                <BuyButton cta="precio" checkout>{offer.cta}</BuyButton>
              </div>
            </div>
          </div>
        </section>

        <section className="proof">
          <Notch from="offer" />
          <div className="wrap">
            <h2><Accent>{proofTwo.title}</Accent></h2>
            <VideoTestimonials videos={proofTwo.videos} />
          </div>
        </section>

        <section className="bio">
          <div className="wrap">
            <div className="bio-card">
              <div className="room" aria-hidden="true" />
              <div className="bio-photo">
                <img src="/juli/bio.webp" alt="Juli en una entrevista, con un conjunto rosa" width={1080} height={1560} loading="lazy" />
              </div>
              <div className="bio-text">
                <h2><Accent>{bio.title}</Accent></h2>
                {bio.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
            <Float name="petal-1" className="f-bio-1" />
            <Float name="strawberry" className="f-bio-2" />
          </div>
        </section>

        <section className="faq">
          <div className="wrap faq-grid">
            <h2>Preguntas <em>frecuentes</em></h2>
            <Faq items={faq} />
          </div>
        </section>

        <section className="end" data-has-buy>
          <Notch from="paper" />
          <Wordmark className="word-giant" />
          <div className="wrap">
            <h2><Accent>{closing.title}</Accent></h2>
            <p>{closing.text}</p>
            <BuyButton cta="cierre" checkout light>{closing.cta}</BuyButton>
          </div>
          <Float name="berry-2" className="f-end-1" />
          <Float name="cherry" className="f-end-2 still" />
        </section>
      </main>
      <Footer />
      <StickyBuy><BuyButton cta="barra-fija">{offer.cta}</BuyButton></StickyBuy>
      <InView />
    </>
  );
}
