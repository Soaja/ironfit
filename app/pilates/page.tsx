import type { Metadata } from "next";
import Link from "next/link";
import FinalCta from "@/components/FinalCta";
import BoxBreathing from "@/components/sub/BoxBreathing";
import SubHero from "@/components/sub/SubHero";
import SubPageShell from "@/components/sub/SubPageShell";
import SubSection from "@/components/sub/SubSection";
import PilatesClasses from "@/components/sub/PilatesClasses";
import { pilatesPage, schedule, services, whatsappHref } from "@/data/gym";

const PILATES = "#B39DDB"; // same lavender as the Pilates category in the timetable
const description = services.find((s) => s.id === "pilates")!.description;

export const metadata: Metadata = {
  title: "Pilates a Ribera | IRONFIT – Core, postura, controllo",
  description: `Pilates e Yogalates a Ribera da IRONFIT. ${description} Orari e prenotazione su WhatsApp.`.slice(0, 155),
  alternates: { canonical: "/pilates" },
  openGraph: { url: "/pilates", title: "Pilates a Ribera | IRONFIT", description },
};

export default function PilatesPage() {
  return (
    <SubPageShell accent={PILATES}>
      <SubHero
        word="Pilates"
        eyebrow="Pilates a Ribera · IRONFIT"
        lines={["Controllo.", "Poi spingi più forte."]}
        text={description}
        whatsapp={{ href: whatsappHref(pilatesPage.whatsappMessage), label: "Prova una lezione" }}
        secondary={{ href: "#orari-pilates", label: "Vedi gli orari" }}
      />

      <SubSection
        id="perche"
        eyebrow="Perché il Pilates"
        title={["Il Pilates che serve", "a chi si allena."]}
        intro="Non è l'opposto della sala pesi: è quello che la rende sostenibile. Core più forte, postura migliore, più controllo in ogni movimento."
        className="bg-iron-black"
      >
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {pilatesPage.benefits.map((b, i) => (
            <li key={b.title} className="sub-card">
              <span className="sub-card-n" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-10 font-display text-[32px] font-extrabold uppercase leading-none">{b.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{b.text}</p>
            </li>
          ))}
        </ul>
      </SubSection>

      <SubSection
        id="respira"
        eyebrow="Prova adesso · 1 minuto"
        title={["Respira con noi."]}
        intro="Nel Pilates il respiro guida il movimento. Prova la respirazione quadrata: quattro fasi da quattro secondi. Segui la luce sul quadrato, come le strisce LED della nostra sala."
        className="sub-calm"
      >
        <BoxBreathing />
      </SubSection>

      <SubSection
        id="orari-pilates"
        eyebrow="Orari · Pilates e Yogalates"
        title={["Trova il tuo", "momento."]}
        intro="Pilates e Yogalates, dal lunedì al venerdì: scegli una lezione e prenota il posto su WhatsApp, ti rispondiamo noi."
        aside={
          schedule.isExample ? (
            <p className="mt-4 inline-flex border border-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
              Orari indicativi · in aggiornamento
            </p>
          ) : null
        }
        className="bg-iron-black"
      >
        <PilatesClasses />
        <Link href="/#orari?corso=pilates" className="panel-link mt-8 inline-flex">
          Calendario completo dei corsi <span aria-hidden="true">→</span>
        </Link>
      </SubSection>

      <SubSection id="per-chi" eyebrow="Per chi è" title={["Per chi è."]} className="sub-calm">
        <ul className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          {pilatesPage.audience.map((a) => (
            <li key={a.title} className="bg-[#111014] p-7 lg:p-9">
              <h3 className="font-display text-[26px] font-extrabold uppercase leading-none">{a.title}</h3>
              <p className="mt-3 text-white/70">{a.text}</p>
            </li>
          ))}
        </ul>
      </SubSection>

      <FinalCta
        title="Stendi il tappetino."
        text="Scrivici e ti diciamo quando iniziare. Ti aspettiamo, al tuo ritmo."
        whatsappMessage={pilatesPage.whatsappMessage}
        whatsappLabel="Prenota una lezione"
      />
    </SubPageShell>
  );
}
