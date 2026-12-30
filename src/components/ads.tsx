/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import { event, proofTwo } from "@/content";
import { ads } from "@/content-ads";
import { WeekCard } from "./art";
import { AutoPick } from "./auto-pick";
import { DayArt } from "./day-art";
import { KitArt, type KitId } from "./kit-art";
import { StickyBuy } from "./sticky-buy";
import { VideoTestimonials } from "./testimonials";
import { Accent, Band, BuyButton, Float, Icon, Logo, Notch, Seal, Selection, Wordmark } from "./ui";

/** Blocks shared by the Meta Ads versions. Each version sets its own order, copy and sections in between. */

const [currency, amount] = event.price.split(" ");

/** The shared button with the words of these pages. */
export function AdButton({ children = ads.cta, ...rest }: Partial<React.ComponentProps<typeof BuyButton>> & { cta: string }) {
  return <BuyButton {...rest}>{children}</BuyButton>;
}

export function AdBar() {
  return (
    <StickyBuy>
      <div className="bar"><p><b>{event.price}</b>{event.dates}</p><AdButton cta="barra-fija" checkout /></div>
    </StickyBuy>
  );
}

/** Juli steps out of the frame: its sides are where the photo itself ends. The image is a cut-out in /juli/hero-<photo>.webp. */
export function AdHero({ title, titleFocus, photo, children }: { title: string; titleFocus: string; photo: "cake" | "talk"; children: React.ReactNode }) {
  return (
    <>
      <section className={`hero hero-${photo}`} data-has-buy>
        <div className="room" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="lockup"><Logo /><Seal className="seal-ink" /></p>
            <p className="kicker"><Icon name="calendar" />{ads.kicker}</p>
            <h1>{title} <Selection>{titleFocus}</Selection></h1>
            <p className="lead">{ads.lead}</p>
            <ul className="gets">{ads.gets.map((g) => <li key={g.text}><Icon name={g.icon} />{g.text}</li>)}</ul>
            {children}
          </div>
          <div className="hero-stage">
            <Wordmark className="word-giant" />
            <picture className="pop">
              <source media="(max-width: 767px)" srcSet={`/juli/hero-${photo}-mobile.webp`} />
              <img src={`/juli/hero-${photo}.webp`} alt={photo === "cake" ? "Juli Tejería con una torta de frutillas" : "Juli Tejería"} fetchPriority="high" />
            </picture>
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

const { hint, start, items: moments } = ads.moments;
/** What happens to her and the day that works on it. It plays by itself; plain radios and CSS, so tapping works before any script loads. */
export function Moments({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="moments">
      {children}
      <div className="wrap">
        <h2><Accent>{title}</Accent></h2>
        <div className="moments-box" role="group" aria-labelledby="moments-hint">
          {moments.map((m) => <input key={m.date} type="radio" name="moment" id={`moment-${m.date}`} />)}
          <p id="moments-hint">{hint}</p>
          <div className="picks">{moments.map((m) => <label key={m.date} htmlFor={`moment-${m.date}`}><Icon name={m.icon} />{m.text}</label>)}</div>
          <AutoPick />
          <div className="replies" data-has-buy>
            <div aria-live="polite">
              {[start, ...moments].map((m) => <p key={m.date} className={`reply reply-${m.date}`}><b>{m.date}</b><span><small>{m.day}</small>{m.reply}</span></p>)}
            </div>
            <AdButton cta="momento" checkout />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FiveDays({ title, items }: { title: string; items: { day: string; date: number; title: string; live?: boolean }[] }) {
  return (
    <section className="five">
      <Notch from="ink" />
      <div className="wrap">
        <h2><Accent>{title}</Accent></h2>
        <ol>
          {items.map((d) => (
            <li key={d.date} className={`five-${d.date}`}>
              <p><b>{d.date}</b>{d.day}{d.live && <small>En vivo</small>}</p>
              <DayArt date={d.date} />
              <h3>{d.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AdBio({ title, text, photo }: { title: string; text: string; photo: { src: string; alt: string } }) {
  return (
    <section className="bio">
      <div className="wrap">
        <div className="bio-card">
          <div className="room" aria-hidden="true" />
          <div className="bio-photo">
            <img {...photo} width={1080} height={1560} loading="lazy" />
          </div>
          <div className="bio-text"><h2><Accent>{title}</Accent></h2><p>{text}</p></div>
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

const PARTS: Exclude<KitId, "workbook">[] = ["guide", "map", "meditation", "letters", "routine", "live"];
/** What she gets, one tile each, with the price as the tile that stands out. */
export function AdOffer({ title }: { title: string }) {
  return (
    <section className="offer" id="inscripcion">
      <Notch from="paper" />
      <Wordmark className="word-giant" />
      <div className="wrap">
        <h2><Accent>{title}</Accent></h2>
        <div className="bento">
          <ul className="parts">
            {PARTS.map((id) => (
              <li key={id} className={`part-${id}`}>
                {id === "live"
                  ? <div className="k-art"><img src="/juli/webinar.webp" alt="" width={960} height={600} loading="lazy" /><small>{ads.liveDate}</small></div>
                  : <KitArt id={id} />}
                <h3>{ads.parts[id]}</h3>
              </li>
            ))}
            <li className="part-workbook"><KitArt id="workbook" /><h3><small>{ads.bonus}</small>{ads.parts.workbook}</h3></li>
          </ul>
          <div className="buy" data-has-buy>
            <Seal />
            <ul>
              {PARTS.map((id) => <li key={id}>{ads.parts[id]}{id === "live" && ` del ${ads.liveDate.toLowerCase()}`}</li>)}
              <li>{ads.group}</li>
              <li>{ads.bonus}: {ads.parts.workbook}</li>
            </ul>
            <p className="amount"><small>{currency}</small> {amount}</p>
            <p className="buy-facts"><span><Icon name="calendar" />{event.dates}</span><span><Icon name="screen" />100% online</span></p>
            <AdButton cta="precio" checkout light />
          </div>
        </div>
        <h3 className="easy-title">{ads.steps.title}</h3>
        <ol className="easy">{ads.steps.items.map((s, i) => <li key={s.text}><b>{`0${i + 1}`}</b><Icon name={s.icon} /><span>{s.text}</span></li>)}</ol>
      </div>
    </section>
  );
}
