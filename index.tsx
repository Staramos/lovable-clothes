import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import barber from "@/assets/barber.jpg.asset.json";
import nails from "@/assets/nails.jpg.asset.json";
import makeup from "@/assets/makeup.jpg.asset.json";
import { WhatsappButton } from "@/components/whatsapp-button";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const title = "Zion Beauty Saloon — Hair, Barber, Nails & Makeup in Sonde";
const description =
  "Zion Beauty Saloon on Namugongo Road, Sonde: hairdressing, barber, braids and weaves, nails, makeup, hair training and more at affordable prices. Book on WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const looks = [
  { img: barber, alt: "A barber giving a client a sharp fade", label: "Barber Service" },
  { img: makeup, alt: "A makeup artist working on a smiling client", label: "Makeup" },
  { img: nails, alt: "A manicure with glossy nude and gold nails", label: "Manicure & Pedicure" },
];

function Index() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 md:grid-cols-[1.1fr_0.9fr] md:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-accent-strong" aria-hidden="true" />
            Sonde · Namugongo Road · Open daily 7:30 AM – 10:30 PM
          </p>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] font-semibold tracking-tight text-primary sm:text-7xl lg:text-8xl">
            Look Good!
            <br />
            <span className="italic text-accent-strong">Feel Good!</span>
            <br />
            Do Good!
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            {site.name} is your one-stop beauty home in Sonde — hair, barber, nails, makeup, fashion and hair training, all at affordable prices.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsappButton />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
            >
              See all services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="absolute -inset-3 -z-10 rounded-t-full rounded-b-3xl bg-accent" aria-hidden="true" />
          <img
            src={hero.url}
            alt="A smiling woman with long, neatly styled braids"
            width={1152}
            height={1440}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-t-full rounded-b-3xl object-cover shadow-elegant"
          />
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
              Everything beauty, <span className="italic text-accent-strong">one place</span>
            </h2>
            <p className="max-w-xs text-muted-foreground">Tap any service to see the full list and book.</p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.name}>
                <Link
                  to="/services"
                  className="group grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft"
                >
                  <img
                    src={s.image}
                    alt=""
                    width={480}
                    height={480}
                    loading="lazy"
                    className="size-20 shrink-0 rounded-full border-2 border-accent object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-xl font-semibold text-primary">{s.name}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{s.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
          For ladies <span className="italic text-accent-strong">and</span> gents
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {looks.map((l, i) => (
            <figure key={l.label} className={i === 1 ? "md:translate-y-8" : undefined}>
              <img
                src={l.img.url}
                alt={l.alt}
                width={1472}
                height={1104}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
              />
              <figcaption className="mt-3 font-display text-xl font-semibold text-primary">{l.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-8 pb-20">
        <div className="rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Affordable prices, every day</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Ready for your next look?
          </h2>
          <p className="mx-auto mt-4 max-w-md opacity-85">
            Send us a WhatsApp message on {site.whatsappDisplay} and we will find a time that suits you.
          </p>
          <WhatsappButton className="mt-8" />
        </div>
      </section>
    </main>
  );
}
