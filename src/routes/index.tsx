import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  BadgeCheck,
  BookOpenText,
  Brain,
  CheckCircle2,
  Clock,
  Crown,
  Download,
  Gift,
  Lock,
  Palette,
  PenLine,
  Printer,
  Scissors,
  ShieldCheck,
  Sigma,
  Sparkles,
  Star,
} from "lucide-react";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/hooks/use-currency";
import heroCover from "@/assets/hero-cover.jpg";
import bonus1 from "@/assets/bonus-1.jpg";
import bonus2 from "@/assets/bonus-2.jpg";
import bonus3 from "@/assets/bonus-3.jpg";
import bonus4 from "@/assets/bonus-4.jpg";
import bonus5 from "@/assets/bonus-5.jpg";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";
import sampleAbecedario from "@/assets/sample-abecedario.jpg";
import sampleNumeros from "@/assets/sample-numeros.jpg";
import sampleColorear from "@/assets/sample-colorear.jpg";
import sampleLectoescritura from "@/assets/sample-lectoescritura.jpg";
import sampleMatematicas from "@/assets/sample-matematicas.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Super Kit de Estimulación y Lectoescritura | +1000 Actividades" },
      {
        name: "description",
        content:
          "Más de 1000 actividades imprimibles de lectoescritura, números, trazos y estimulación infantil. Acceso inmediato, 5 bonos y garantía de 7 días.",
      },
      {
        property: "og:title",
        content: "Super Kit de Estimulación y Lectoescritura — +1000 Actividades",
      },
      {
        property: "og:description",
        content:
          "+1000 actividades educativas imprimibles para casa y aula, con 5 bonos exclusivos y garantía de 7 días.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const categories = [
  { icon: BookOpenText, emoji: "🔤", title: "Lectoescritura y Abecedario" },
  { icon: Sigma, emoji: "🔢", title: "Números y Matemáticas" },
  { icon: Palette, emoji: "🎨", title: "Colorear y Creatividad" },
  { icon: PenLine, emoji: "✏️", title: "Trazos y Grafomotricidad" },
  { icon: Scissors, emoji: "✂️", title: "Recortar y Motricidad" },
  { icon: Brain, emoji: "🧩", title: "Juegos y Estimulación" },
];

const benefits = [
  { title: "Estimula la lectoescritura", desc: "Actividades progresivas." },
  { title: "Desarrolla la motricidad fina", desc: "Trazos y recortes." },
  { title: "Mejora la concentración", desc: "Ejercicios cortos y claros." },
  { title: "Letras y números", desc: "Repasos visuales y lúdicos." },
  { title: "Aprender jugando", desc: "Diversión en cada hoja." },
  { title: "Listo para imprimir", desc: "Casa o aula, sin preparar nada." },
];

const bonuses = [
  {
    tag: "BONO 1",
    name: "Pack Extra de Colorear",
    desc: "Láminas temáticas para creatividad y momentos de calma.",
    value: 17,
    img: bonus1,
  },
  {
    tag: "BONO 2",
    name: "Juegos Educativos",
    desc: "Memoria, dominó de letras y tarjetas para jugar aprendiendo.",
    value: 19,
    img: bonus2,
  },
  {
    tag: "BONO 3",
    name: "Matemáticas Iniciales",
    desc: "Conteo, sumas simples y series para reforzar la base.",
    value: 15,
    img: bonus3,
  },
  {
    tag: "BONO 4",
    name: "Tarjetas del Abecedario",
    desc: "Flashcards de letras para repasar en casa o en clase.",
    value: 13,
    img: bonus4,
  },
  {
    tag: "BONO 5",
    name: "Rutinas y Stickers de Premios",
    desc: "Tablas de rutina y stickers para motivar cada avance.",
    value: 11,
    img: bonus5,
  },
];

const samples = [
  { label: "Actividades del abecedario", img: sampleAbecedario },
  { label: "Actividades de números", img: sampleNumeros },
  { label: "Actividades para colorear", img: sampleColorear },
  { label: "Actividades de lectoescritura", img: sampleLectoescritura },
  { label: "Actividades de matemáticas", img: sampleMatematicas },
];

const testimonials = [
  {
    name: "María Fernanda",
    role: "Mamá de 2 niños",
    photo: avatar1,
    text: "La variedad es lo mejor. Cada día imprimo una actividad diferente y mi hija pide más. Se entretiene y aprende al mismo tiempo.",
  },
  {
    name: "Carlos Ramírez",
    role: "Papá de un niño de 5 años",
    photo: avatar2,
    text: "Muy práctico. Descargué el material, imprimí en casa y en minutos ya estábamos trabajando las vocales. Todo muy ordenado.",
  },
  {
    name: "Lucía Torres",
    role: "Docente de preescolar",
    photo: avatar3,
    text: "Lo uso en el aula y me ahorra horas de preparación. Los niños se divierten con los laberintos y las fichas de trazos.",
  },
];

const faqs = [
  {
    q: "¿Qué recibiré después de realizar la compra?",
    a: "Recibirás acceso inmediato al material completo con todas las actividades y los bonos incluidos en la oferta que elijas. El acceso llega al correo que uses en la compra.",
  },
  {
    q: "¿El material es digital o físico?",
    a: "Es 100% digital. No se envía nada por correo postal: descargas los archivos y los guardas en tu dispositivo.",
  },
  {
    q: "¿Puedo imprimir las actividades?",
    a: "Sí. Las hojas están listas para imprimir en tamaño carta o A4, cuantas veces necesites para tus niños o tu clase.",
  },
  {
    q: "¿Para qué edad está recomendado el material?",
    a: "Está pensado principalmente para niños de 2 a 8 años, con distintos niveles para adaptarlo al ritmo de cada niño.",
  },
  {
    q: "¿Cómo funciona la garantía de 7 días?",
    a: "Tienes 7 días desde la compra para revisar el material. Si no te convence, solicitas la devolución y recibes el reembolso según los términos de la oferta.",
  },
];

const CHECKOUT_5USD = "https://pay.hotmart.com/W107258308R?off=j5p7qwbx";
const CHECKOUT_15USD = "https://pay.hotmart.com/P107258273L?off=lpjpxzgz";

const getCheckoutUrlWithUtms = (baseUrl: string) => {
  try {
    const url = new URL(baseUrl);
    const searchParams = new URLSearchParams(window.location.search);
    
    // Se não há parâmetros na URL, tenta recuperar do sessionStorage
    if (searchParams.toString() === "") {
      const stored = sessionStorage.getItem('utm_params');
      if (stored) {
        const parsed = JSON.parse(stored);
        Object.keys(parsed).forEach(k => searchParams.set(k, parsed[k]));
      }
    } else {
      // Salva os parâmetros atuais no sessionStorage para persistir
      const paramsObj: Record<string, string> = {};
      searchParams.forEach((value, key) => {
        paramsObj[key] = value;
      });
      sessionStorage.setItem('utm_params', JSON.stringify(paramsObj));
    }
    
    // Anexa/Mescla os parâmetros na URL de checkout
    searchParams.forEach((value, key) => {
      url.searchParams.set(key, value);
    });
    
    return url.toString();
  } catch (e) {
    return baseUrl;
  }
};

function scrollToOffer() {
  document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-brand/10 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest text-brand sm:text-xs">
      {children}
    </span>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 de 5 estrellas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-sun text-sun" />
      ))}
    </div>
  );
}

function Countdown() {
  const [left, setLeft] = useState(15 * 60);

  useEffect(() => {
    const id = window.setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="flex items-center justify-center gap-2">
      {[
        { v: mm, l: "min" },
        { v: ss, l: "seg" },
      ].map((b, i) => (
        <div key={b.l} className="flex items-center gap-2">
          {i === 1 && <span className="font-display text-xl font-bold text-coral">:</span>}
          <div className="min-w-[3.75rem] rounded-xl bg-foreground px-2.5 py-1.5 text-center">
            <div className="font-display text-2xl font-extrabold tabular-nums text-background">
              {b.v}
            </div>
            <div className="text-[0.55rem] font-semibold uppercase tracking-widest text-background/60">
              {b.l}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Price({
  base,
  old,
  format,
  large,
}: {
  base: number;
  old: number;
  format: (v: number) => string;
  large?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-center gap-2">
      <span className="text-base font-bold text-destructive line-through">{format(old)}</span>
      <span
        className={`font-display font-extrabold leading-none text-coral ${
          large ? "text-5xl sm:text-6xl" : "text-4xl"
        }`}
      >
        {format(base)}
      </span>
    </div>
  );
}

function LandingPage() {
  const { format, currency, isConverted } = useCurrency();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    // Inicializa e salva as UTMs da URL se existirem
    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.toString() !== "") {
      const paramsObj: Record<string, string> = {};
      searchParams.forEach((value, key) => {
        paramsObj[key] = value;
      });
      sessionStorage.setItem('utm_params', JSON.stringify(paramsObj));
    }
  }, []);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const handlePurchase = (baseUrl: string) => {
    window.location.href = getCheckoutUrlWithUtms(baseUrl);
  };

  const bonusTotal = bonuses.reduce((s, b) => s + b.value, 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5">
          <span className="min-w-0 truncate font-display text-sm font-extrabold text-brand sm:text-base">
            Super Kit de Estimulación
          </span>
          <Button variant="sun" size="sm" className="shrink-0" onClick={scrollToOffer}>
            Ver la oferta
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-wide text-sun-foreground shadow-soft">
              <Sparkles className="size-3.5" />
              +1000 Actividades imprimibles
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
              Super Kit de Estimulación y Lectoescritura
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Más de 1000 actividades educativas listas para imprimir que convierten el aprendizaje
              de tus niños en un momento divertido, práctico y organizado.
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5 md:justify-start">
              {["Acceso inmediato", "Casa y aula", "Edades 2 a 8 años"].map((p) => (
                <li key={p} className="flex items-center gap-1.5 text-xs font-semibold sm:text-sm">
                  <CheckCircle2 className="size-4 text-brand" />
                  {p}
                </li>
              ))}
            </ul>
            <Button variant="cta" size="xl" className="mt-6 w-full sm:w-auto" onClick={scrollToOffer}>
              Quiero ver la oferta
            </Button>
          </div>
          <div className="relative order-first md:order-none">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand/10 blur-2xl" />
            <img
              src={heroCover}
              alt="Portada del Super Kit de Estimulación y Lectoescritura"
              width={600}
              height={600}
              className="mx-auto w-full max-w-sm rounded-3xl border-4 border-background shadow-card md:max-w-none"
            />
          </div>
        </div>
      </section>

      {/* QUÉ VAS A RECIBIR — compacto */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>¿Qué vas a recibir?</Eyebrow>
          <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
            +1000 actividades en 6 grandes áreas
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((c) => (
            <div
              key={c.title}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card px-3 py-4 text-center shadow-card"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <c.icon className="size-4" />
              </span>
              <h3 className="font-display text-[0.8rem] font-bold leading-tight sm:text-sm">
                {c.title}
              </h3>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground sm:text-sm">
          Todo organizado por tema, listo para imprimir y usar hoy mismo.
        </p>
      </section>

      {/* POR QUÉ ELEGIR — compacto */}
      <section className="bg-muted/50 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>¿Por qué elegir nuestro material?</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              Práctico, variado y listo para usar
            </h2>
          </div>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-2.5 rounded-xl border border-border bg-card px-3.5 py-3 shadow-card"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold leading-tight">{b.title}</h3>
                  <p className="text-xs text-muted-foreground">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BONOS */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Bonos exclusivos</Eyebrow>
          <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
            5 bonos incluidos en el Super Kit
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Valor total de los bonos:{" "}
            <span className="font-bold text-destructive line-through">{format(bonusTotal)}</span> —
            hoy incluidos sin costo extra.
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bonuses.map((b) => (
            <article
              key={b.tag}
              className="flex flex-col overflow-hidden rounded-2xl border-2 border-sun/50 bg-card shadow-card"
            >
              <img
                src={b.img}
                alt={b.name}
                width={1280}
                height={720}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-4">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-sun px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-wide text-sun-foreground">
                  <Gift className="size-3" /> {b.tag}
                </span>
                <h3 className="mt-2 font-display text-base font-extrabold leading-tight">{b.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{b.desc}</p>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground">
                    Valor{" "}
                    <span className="font-bold text-destructive line-through">
                      {format(b.value)}
                    </span>
                  </span>
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[0.65rem] font-bold text-brand">
                    Incluido
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      {/* EJEMPLOS DEL MATERIAL */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Ejemplos del material</Eyebrow>
          <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
            Así se ven algunas actividades
          </h2>
        </div>

        <Carousel setApi={setApi} opts={{ loop: true }} className="mt-6">
          <CarouselContent>
            {samples.map((s) => (
              <CarouselItem key={s.label} className="sm:basis-4/5">
                <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                  <img
                    src={s.img}
                    alt={s.label}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="px-4 py-3 text-center font-display text-sm font-bold">
                    {s.label}
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious aria-label="Anterior" className="left-1 sm:-left-6" />
          <CarouselNext aria-label="Siguiente" className="right-1 sm:-right-6" />
        </Carousel>

        <div className="mt-4 flex justify-center gap-2">
          {samples.map((s, i) => (
            <button
              key={s.label}
              onClick={() => api?.scrollTo(i)}
              aria-label={s.label}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                current === i ? "w-7 bg-brand" : "w-2.5 bg-border hover:bg-brand/40"
              }`}
            />
          ))}
        </div>
      </section>

      {/* OFERTAS */}
      <section id="oferta" className="scroll-mt-16 bg-gradient-brand py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold text-primary-foreground sm:text-4xl">
              Elige tu oferta
            </h2>
            <p className="mt-2 text-sm text-primary-foreground/80">
              Promoción disponible por tiempo limitado
            </p>
            <div className="mt-4 inline-flex flex-col items-center gap-2 rounded-2xl bg-background/95 px-4 py-3 shadow-soft">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-coral">
                <Clock className="size-3.5" /> La oferta termina en
              </span>
              <Countdown />
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 md:items-start">
            {/* OFERTA 1 */}
            <div className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-card">
              <h3 className="font-display text-xl font-extrabold leading-tight">
                Kit de Estimulación y Lectoescritura (500 Actividades)
              </h3>
              <div className="mt-4">
                <Price base={5} old={14.9} format={format} />
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-start gap-2 font-medium">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                  500 actividades
                </li>
                <li className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-0.5 w-4 text-center">—</span>
                  Sin bonos
                </li>
              </ul>
              <Button
                variant="brand"
                size="xl"
                className="mt-5 w-full"
                onClick={() => handlePurchase(CHECKOUT_5USD)}
              >
                Quiero el Kit básico
              </Button>
            </div>

            {/* OFERTA 2 — destacada */}
            <div className="relative flex flex-col rounded-3xl border-4 border-sun bg-card p-5 pt-7 shadow-cta md:-mt-3">
              <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-sun px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-wide text-sun-foreground">
                <Crown className="size-3.5" /> MÁS POPULAR
              </span>
              <h3 className="font-display text-xl font-extrabold leading-tight">
                Super Kit de Estimulación y Lectoescritura (+1000 Actividades)
              </h3>
              <div className="mt-4">
                <Price base={15} old={29.9} format={format} large />
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2 font-semibold text-brand">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>+1000 Actividades Imprimibles</span>
                </li>
                <li className="flex items-start gap-2 font-bold text-coral">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                  <span>🎁 6 Bonos Exclusivos Incluidos:</span>
                </li>
                <li className="pl-6 space-y-2 text-xs text-muted-foreground border-l-2 border-sun/50 ml-2">
                  <div className="flex items-start gap-1.5">
                    <span className="text-sun">⭐</span>
                    <span><strong>Método de los 20 Días</strong> - Lectoescritura Paso a Paso (Editable)</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-sun">⭐</span>
                    <span><strong>El Gran Libro del Desarrollo Infantil</strong> - Método Aprendiendo Juntos</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-sun">⭐</span>
                    <span><strong>Enfoque y Concentración Activa</strong></span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-sun">⭐</span>
                    <span><strong>Mi Primer Cuaderno de Lectoescritura</strong></span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-sun">⭐</span>
                    <span><strong>Cuaderno de Estimulación Temprana</strong> (Niños de 3 Años)</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="text-sun">⭐</span>
                    <span><strong>El Camino de las Vocales</strong> - Traza, Pinta y Aprende</span>
                  </div>
                </li>
              </ul>
              <div className="mt-3 rounded-xl bg-sun/20 px-3 py-2 text-center text-xs font-bold text-sun-foreground">
                🎁 6 Regalos exclusivos — valor {format(bonusTotal)} incluido gratis
              </div>
              <Button
                variant="cta"
                size="xl"
                className="mt-4 w-full"
                onClick={() => handlePurchase(CHECKOUT_15USD)}
              >
                Quiero el Super Kit ahora
              </Button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              { icon: Lock, label: "Compra segura" },
              { icon: Download, label: "Acceso al material" },
              { icon: ShieldCheck, label: "Garantía de 7 días" },
            ].map((t) => (
              <span
                key={t.label}
                className="flex items-center gap-1.5 text-xs font-semibold text-primary-foreground"
              >
                <t.icon className="size-4" />
                {t.label}
              </span>
            ))}
          </div>
          {isConverted && (
            <p className="mt-3 text-center text-[0.7rem] text-primary-foreground/70">
              Precios mostrados en {currency} como conversión aproximada. El cobro se realiza en la
              moneda definida en el checkout (USD).
            </p>
          )}
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="bg-muted/50 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Testimonios</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              Comentarios sobre el material
            </h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card"
              >
                <Stars />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  “{item.text}”
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                  <img
                    src={item.photo}
                    alt={`Foto ilustrativa de ${item.name}`}
                    width={640}
                    height={640}
                    loading="lazy"
                    className="size-12 shrink-0 rounded-full object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-bold">{item.name}</span>
                    <span className="block text-xs text-muted-foreground">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            Testimonios demostrativos, creados con fines ilustrativos para mostrar cómo se usa el
            material. Los nombres y las fotos no corresponden a clientes reales.
          </p>
        </div>
      </section>

      {/* GARANTÍA */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <div className="overflow-hidden rounded-3xl border-2 border-brand/25 bg-card shadow-card">
          <div className="bg-gradient-brand px-6 py-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-background/20 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-primary-foreground">
              <BadgeCheck className="size-3.5" /> Garantía incondicional
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-primary-foreground sm:text-3xl">
              Compra con total tranquilidad
            </h2>
            <p className="mt-2 text-sm text-primary-foreground/85">
              Tienes 7 días de garantía incondicional para probar el material.
            </p>
          </div>
          <div className="grid items-center gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
            <div className="mx-auto flex size-32 flex-col items-center justify-center rounded-full border-4 border-sun bg-brand text-center text-primary-foreground shadow-soft sm:size-36">
              <ShieldCheck className="size-7" />
              <span className="mt-1 font-display text-xl font-extrabold">7 DÍAS</span>
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em]">Garantía</span>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Revisa todas las actividades con calma. Si dentro de los primeros 7 días sientes que
                el material no es lo que buscabas, escríbenos y te devolvemos el dinero según los
                términos de la oferta. Así puedes decidir sin presión y sin riesgo.
              </p>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                {["Sin preguntas complicadas", "Soporte por correo", "Pago seguro", "Acceso inmediato"].map(
                  (i) => (
                    <li key={i} className="flex items-center gap-2 font-medium">
                      <CheckCircle2 className="size-4 shrink-0 text-brand" />
                      {i}
                    </li>
                  ),
                )}
              </ul>
              <Button variant="cta" size="xl" className="mt-5 w-full sm:w-auto" onClick={scrollToOffer}>
                Quiero mi kit ahora
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-4">
        <div className="text-center">
          <Eyebrow>Preguntas frecuentes</Eyebrow>
          <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
            Dudas antes de comprar
          </h2>
        </div>
        <Accordion type="single" collapsible className="mt-6">
          {faqs.map((f) => (
            <AccordionItem
              key={f.q}
              value={f.q}
              className="mb-2.5 overflow-hidden rounded-2xl border border-border bg-card px-4 shadow-card"
            >
              <AccordionTrigger className="text-left font-display text-sm font-bold sm:text-base">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA FINAL */}
      <section className="mx-auto max-w-3xl px-4 pb-12 pt-6 text-center">
        <div className="rounded-3xl border-2 border-coral/30 bg-card p-6 shadow-card">
          <h2 className="font-display text-xl font-extrabold sm:text-2xl">
            ¿Listo para empezar hoy mismo?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Elige tu oferta y accede al material en minutos.
          </p>
          <Button variant="cta" size="xl" className="mt-5 w-full" onClick={scrollToOffer}>
            Quiero mi kit ahora
          </Button>
          <span className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Printer className="size-3.5" /> Material listo para imprimir · Garantía de 7 días
          </span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-muted/60 py-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {["Política de Privacidad", "Términos y Condiciones", "Contacto"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-xs font-semibold text-muted-foreground transition-colors hover:text-brand sm:text-sm"
              >
                {l}
              </a>
            ))}
          </nav>
          <p className="mt-4 text-xs text-muted-foreground">
            © 2026 Super Kit de Estimulación y Lectoescritura — Todos los derechos reservados.
          </p>
          <p className="mt-1 text-[0.7rem] text-muted-foreground/70">
            Este material es de carácter educativo y complementario.
          </p>
        </div>
      </footer>
    </div>
  );
}
