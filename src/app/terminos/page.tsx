import type { Metadata } from "next";
import Link from "next/link";
import { Accent, Footer, Logo, Pending, Seal } from "@/components/ui";
import { terms } from "@/content";

export const metadata: Metadata = {
  title: "Términos y condiciones · La última dieta",
  description: "Condiciones de participación en La última dieta, el reto online de 5 días con Juli Tejería.",
};

export default function Terms() {
  return (
    <>
      <main>
        <header className="legal-head">
          <div className="room" aria-hidden="true" />
          <div className="wrap">
            <p className="lockup"><Link href="/" aria-label="Volver al inicio"><Logo /></Link><Seal className="seal-ink" /></p>
            <h1><Accent>{terms.title}</Accent></h1>
            <p>{terms.lead}</p>
          </div>
        </header>
        <div className="wrap legal">
          {terms.sections.map((s, i) => (
            <section key={s.title}>
              <h2>{i + 1}. {s.title}</h2>
              {s.text.map((p) => <p key={p}>{p}</p>)}
              {s.pending && <p><Pending>{s.pending}</Pending></p>}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
