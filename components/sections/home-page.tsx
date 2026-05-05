"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpenText,
  CalendarHeart,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Star,
  Users,
  Wine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { contact, images, navItems, offerings, reviews } from "@/lib/content";
import { Header } from "./header";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.55 },
};

export function HomePage() {
  return (
    <main id="top" className="overflow-hidden pb-24 md:pb-0">
      <Header />
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc={images.hero}
        bgImageSrc={images.heroBg}
        eyebrow="Brno-Královo Pole"
        title="Káva, víno a středomořská atmosféra v srdci Králova Pole"
        subtitle="Útulné místo pro snídaně, brunch, schůzky, oslavy i večerní posezení u vína."
        primaryCta={{ label: "Zavolat pro rezervaci", href: contact.phoneHref }}
        secondaryCta={{ label: "Kde nás najdete", href: "#kontakt" }}
        scrollToExpand="Posuňte pro vstup do Muskau"
      >
        <section className="mx-auto grid max-w-6xl gap-8 rounded-2xl border border-cream-100 bg-cream-50 p-5 text-espresso-900 shadow-soft md:grid-cols-[1.15fr_0.85fr] md:p-8">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-burgundy-700">
              Kavárna, vinárna a bar
            </p>
            <h2 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Moderní kavárenské posezení ve II. patře Nového Semilassa
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-espresso-800/78">
              Každý den od 8:00 do 22:00 pro ranní espresso, brunch, pracovní
              schůzku i večer se sklenkou vína. Rezervace přijímáme telefonicky.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href={contact.phoneHref}>
                  <Phone className="h-5 w-5" />
                  Zavolat pro rezervaci
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href="#kontakt">
                  <MapPin className="h-5 w-5" />
                  Kde nás najdete
                </a>
              </Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1">
            {[
              ["Otevřeno", contact.hours, Clock],
              ["Adresa", "Nové Semilasso, II. patro", MapPin],
              ["Hodnocení", "4,7 / 5 přibližně 90 recenzí", Star],
            ].map(([label, value, Icon]) => (
              <div key={label as string} className="rounded-xl border border-espresso-800/10 bg-white/60 p-4">
                <Icon className="mb-4 h-5 w-5 text-burgundy-700" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso-800/55">
                  {label as string}
                </p>
                <p className="mt-1 font-semibold text-espresso-900">{value as string}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollExpandMedia>

      <section id="pribeh" className="container grid gap-10 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28">
        <motion.div {...fadeUp} className="relative min-h-[420px] overflow-hidden rounded-2xl shadow-soft">
          <Image
            src={images.interior}
            alt="Útulný kavárenský interiér s místy k posezení"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 42vw, 100vw"
          />
        </motion.div>
        <motion.div {...fadeUp} className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-burgundy-700">
            O Muskau
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-espresso-900 md:text-5xl">
            Místo pro chvíli optimismu mezi kávou a vínem
          </h2>
          <p className="mt-6 text-lg leading-8 text-espresso-800/78">
            Muskau Café & Wine navazuje na atmosféru Nového Semilassa a příběh
            Hermanna Pückler-Muskau. V každodenním provozu je ale hlavně
            přátelským útočištěm pro setkání, odpočinek a dobré chutě.
          </p>
          <p className="mt-4 text-lg leading-8 text-espresso-800/78">
            Nabídka stojí na středomořských delikatesách, kvalitních vínech nejen
            z Francie, výběrové kávě, brunchi a produktech domácí výroby.
          </p>
        </motion.div>
      </section>

      <section id="menu" className="bg-white/42 py-20 md:py-28">
        <div className="container">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-burgundy-700">
              Co u nás ochutnáte
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-espresso-900 md:text-5xl">
              Ranní káva, brunch i večer se sklenkou vína
            </h2>
          </motion.div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((item, index) => (
              <motion.article
                key={item.title}
                {...fadeUp}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group rounded-2xl border border-espresso-800/10 bg-cream-50/82 p-6 shadow-soft transition hover:-translate-y-1 hover:bg-white"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-burgundy-700 text-cream-50 transition group-hover:bg-gold-500 group-hover:text-espresso-900">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-espresso-900">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-espresso-800/72">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="vinoteka" className="relative overflow-hidden bg-espresso-900 py-20 text-cream-50 md:py-28">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-35 md:block">
          <Image src={images.wine} alt="Lahve kvalitního vína ve vinotéce" fill className="object-cover" sizes="50vw" />
        </div>
        <div className="container relative grid gap-10 md:grid-cols-[0.95fr_1.05fr]">
          <motion.div {...fadeUp}>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-400">
              Vinotéka
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-5xl">
              Vína z celého světa, která nenudí
            </h2>
            <p className="mt-6 text-lg leading-8 text-cream-100/82">
              V nabídce najdete desítky kvalitních vín z Francie, Španělska,
              Itálie, Argentiny, Nového Zélandu, Jihoafrické republiky i Jižní
              Moravy. Řadu z nich lze ochutnat také na skleničku.
            </p>
          </motion.div>
          <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-cream-50/14 bg-cream-50/8 p-6 backdrop-blur">
              <Wine className="h-7 w-7 text-gold-400" />
              <h3 className="mt-5 font-serif text-2xl font-semibold">Na láhev i na skleničku</h3>
              <p className="mt-3 leading-7 text-cream-100/76">
                Ideální pro objevování nových odrůd bez nutnosti objednat celou láhev.
              </p>
            </div>
            <div className="rounded-2xl border border-cream-50/14 bg-cream-50/8 p-6 backdrop-blur">
              <BookOpenText className="h-7 w-7 text-gold-400" />
              <h3 className="mt-5 font-serif text-2xl font-semibold">Knihovnička o víně</h3>
              <p className="mt-3 leading-7 text-cream-100/76">
                Více než 160 publikací o víně a enologii v několika světových jazycích.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="akce" className="container grid gap-8 py-20 md:grid-cols-[1fr_0.9fr] md:py-28">
        <motion.div {...fadeUp} className="rounded-2xl bg-burgundy-700 p-7 text-cream-50 shadow-glow md:p-10">
          <CalendarHeart className="h-9 w-9 text-gold-400" />
          <h2 className="mt-5 font-serif text-4xl font-semibold md:text-5xl">
            Rezervace a uzavřené akce
          </h2>
          <p className="mt-5 text-lg leading-8 text-cream-100/86">
            Stylové a útulné prostředí pro pracovní schůzky, rodinné oslavy,
            firemní večírky i přátelská setkání. Uzavřené akce připravíme až pro
            40 osob.
          </p>
          <Button asChild size="lg" variant="dark" className="mt-7">
            <a href={contact.phoneHref}>
              <Phone className="h-5 w-5" />
              Zavolat na 732 564 034
            </a>
          </Button>
        </motion.div>
        <motion.div {...fadeUp} className="relative min-h-[360px] overflow-hidden rounded-2xl shadow-soft">
          <Image src={images.brunch} alt="Brunch a pohoštění pro posezení v kavárně" fill className="object-cover" sizes="(min-width: 768px) 44vw, 100vw" />
        </motion.div>
      </section>

      <section className="bg-cream-100 py-20 md:py-28">
        <div className="container">
          <motion.div {...fadeUp} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-burgundy-700">
                Recenze
              </p>
              <h2 className="mt-4 font-serif text-4xl font-semibold text-espresso-900 md:text-5xl">
                Hosté se rádi vracejí
              </h2>
            </div>
            <div className="rounded-2xl bg-white px-6 py-5 shadow-soft">
              <div className="flex items-center gap-2 text-gold-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-2 font-semibold text-espresso-900">4,7 / 5 přibližně 90 recenzí</p>
              <p className="text-sm text-espresso-800/62">Cena přibližně 200-300 Kč za osobu</p>
            </div>
          </motion.div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <motion.blockquote
                key={review}
                {...fadeUp}
                className="rounded-2xl border border-espresso-800/10 bg-white/75 p-6 text-lg leading-8 text-espresso-800 shadow-soft"
              >
                “{review}”
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="container py-20 md:py-28">
        <motion.div {...fadeUp} className="grid overflow-hidden rounded-2xl bg-espresso-900 shadow-soft md:grid-cols-[0.95fr_1.05fr]">
          <div className="p-7 text-cream-50 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-400">
              Kontakt
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">
              Najdete nás ve II. patře Nového Semilassa
            </h2>
            <div className="mt-8 grid gap-5">
              {[
                [MapPin, contact.address, contact.addressNote],
                [Phone, contact.phone, "Rezervace pouze telefonicky"],
                [Mail, contact.email, "Rádi odpovíme na dotazy k akcím"],
                [Clock, contact.hours, "Jídlo na místě ano, donáška ne"],
                [Users, contact.parking, "Parkování"],
              ].map(([Icon, title, text]) => (
                <div key={title as string} className="flex gap-4">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-gold-400" />
                  <div>
                    <p className="font-semibold">{title as string}</p>
                    <p className="text-sm leading-6 text-cream-100/72">{text as string}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="dark">
                <a href={contact.phoneHref}>
                  <Phone className="h-4 w-4" />
                  Zavolat
                </a>
              </Button>
              <Button asChild variant="dark">
                <a href={contact.emailHref}>
                  <Mail className="h-4 w-4" />
                  Napsat e-mail
                </a>
              </Button>
            </div>
          </div>
          <div className="relative min-h-[420px] bg-cream-100 p-5 md:p-8">
            <div className="h-full rounded-2xl border border-espresso-800/10 bg-[linear-gradient(135deg,#fffaf0_0%,#ead6b7_100%)] p-6 shadow-soft">
              <div className="flex h-full flex-col justify-between rounded-xl border border-espresso-800/10 bg-white/62 p-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-burgundy-700">
                    Palackého třída 3048/124
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-espresso-900">
                    Brno-Královo Pole
                  </h3>
                  <p className="mt-4 leading-7 text-espresso-800/72">
                    Stylizovaná mapová karta pro rychlou orientaci. Vstup do kavárny
                    je ve II. patře budovy Nové Semilasso.
                  </p>
                </div>
                <Button asChild size="lg" className="mt-8 w-full">
                  <a href={contact.navigationHref} target="_blank" rel="noreferrer">
                    <Navigation className="h-5 w-5" />
                    Navigovat
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
      <MobileReservationBar />
    </main>
  );
}

function Footer() {
  return (
    <footer className="border-t border-espresso-800/10 bg-cream-50 py-10">
      <div className="container grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-serif text-2xl font-semibold text-espresso-900">{contact.name}</p>
          <p className="mt-2 max-w-md leading-7 text-espresso-800/68">{contact.type}</p>
        </div>
        <div>
          <p className="font-semibold text-espresso-900">Rychlé odkazy</p>
          <div className="mt-3 grid gap-2 text-sm text-espresso-800/70">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-burgundy-700">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold text-espresso-900">Kontakt</p>
          <p className="mt-3 text-sm leading-6 text-espresso-800/70">
            {contact.phone}
            <br />
            {contact.email}
            <br />
            {contact.hours}
          </p>
        </div>
      </div>
      <div className="container mt-8 text-sm text-espresso-800/50">
        © 2026 Muskau Café & Wine. Všechna práva vyhrazena.
      </div>
    </footer>
  );
}

function MobileReservationBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cream-100/70 bg-cream-50/94 p-3 shadow-soft backdrop-blur md:hidden">
      <Button asChild size="lg" className="w-full">
        <a href={contact.phoneHref}>
          <Phone className="h-5 w-5" />
          Zavolat pro rezervaci
        </a>
      </Button>
    </div>
  );
}
