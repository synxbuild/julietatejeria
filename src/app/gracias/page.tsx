import type { Metadata } from "next";
import { WeekCard } from "@/components/art";
import { Accent, Footer, Logo, Pending, Seal } from "@/components/ui";
import { thanks } from "@/content-ads";
import "./gracias.css";

export const metadata: Metadata = { title: "Ya tienes tu lugar · La última dieta", robots: { index: false, follow: false } };

const group = process.env.WHATSAPP_GROUP_URL;

/** Anyone can open or reload this page, so it never counts a purchase. */
export default function Gracias() {
  return (
    <>
      <main className="thanks" data-landing="gracias">
        <div className="room" aria-hidden="true" />
        <div className="wrap">
          <p className="lockup"><Logo /><Seal className="seal-ink" /></p>
          <h1><Accent>{thanks.title}</Accent></h1>
          <p className="lead">{thanks.lead}</p>
          <section>
            <h2>{thanks.group.title}</h2>
            <p>{thanks.group.text}</p>
            {group
              ? <a className="group-btn" href={group} data-cta-id="grupo-whatsapp">{thanks.group.cta}</a>
              : <Pending>link del grupo de WhatsApp</Pending>}
          </section>
          <section>
            <h2>{thanks.dates.title}</h2>
            <p>{thanks.dates.text}</p>
            <WeekCard />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
