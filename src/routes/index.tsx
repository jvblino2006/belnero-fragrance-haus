import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Instagram,
  Mail,
  Phone,
  ArrowUpRight,
  Plus,
  Leaf,
  Sparkles,
  HandHeart,
} from "lucide-react";

import sprayAmber from "@/assets/spray-amber.jpg.asset.json";
import homeSpray from "@/assets/home-spray.jpg.asset.json";
import collectionImg from "@/assets/collection.jpg.asset.json";
import perfumeCrystal from "@/assets/perfume-crystal.jpg.asset.json";
import roller from "@/assets/roller.jpg.asset.json";
import atomizer from "@/assets/atomizer.jpg.asset.json";
import ambientSpray from "@/assets/ambient-spray.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Belnerô — Perfumes que transformam ambientes" },
      {
        name: "description",
        content:
          "Belnerô. Perfumaria artesanal de assinatura. Aromas de longa duração feitos com ingredientes selecionados para transformar ambientes e despertar memórias.",
      },
      { property: "og:title", content: "Belnerô — Aromas & Essências" },
      {
        property: "og:description",
        content:
          "Perfumaria artesanal de assinatura. Home sprays, difusores e perfumes que transformam ambientes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Perfumes", href: "#colecoes" },
  { label: "Home Spray", href: "#colecoes" },
  { label: "Difusores", href: "#colecoes" },
  { label: "Coleções", href: "#colecoes" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const BESTSELLERS = [
  {
    img: perfumeCrystal.url,
    name: "Flor de Ébano",
    volume: "100 ml · Eau de Parfum",
    desc: "Jasmim, âmbar branco e um traço quente de baunilha bourbon.",
    price: "R$ 389",
  },
  {
    img: sprayAmber.url,
    name: "Âmbar Nº 07",
    volume: "200 ml · Perfume Aromatizador",
    desc: "Sândalo cremoso, cedro do atlas e resinas fumadas.",
    price: "R$ 219",
  },
  {
    img: ambientSpray.url,
    name: "Aromas do Essencial",
    volume: "180 ml · Perfume de Ambientes",
    desc: "Bergamota siciliana, folhas de oliveira e almíscar branco.",
    price: "R$ 199",
  },
  {
    img: atomizer.url,
    name: "Nuit Dourée",
    volume: "10 ml · Travel Spray",
    desc: "Íris, pêra Nashi e uma base de cashmeran envolvente.",
    price: "R$ 149",
  },
];

const COLLECTIONS = [
  { name: "Perfumes", count: "12 fragrâncias", img: perfumeCrystal.url },
  { name: "Home Spray", count: "8 aromas", img: homeSpray.url },
  { name: "Difusores", count: "6 composições", img: collectionImg.url },
  { name: "Kits", count: "4 seleções", img: roller.url },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="top" className="min-h-dvh bg-background text-foreground">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Features />
        <BestSellers />
        <Collections />
        <About />
        <Editorial />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

/* -------------------------- Header -------------------------- */

function Header({
  menuOpen,
  setMenuOpen,
}: {
  menuOpen: boolean;
  setMenuOpen: (b: boolean) => void;
}) {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-luxe flex h-20 items-center justify-between md:h-24">
        <button
          aria-label="Buscar"
          className="hidden h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors duration-200 hover:text-foreground md:inline-flex"
        >
          <Search className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <button
          aria-label="Abrir menu"
          onClick={() => setMenuOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center text-foreground md:hidden"
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <Link
          to="/"
          className="font-serif text-2xl tracking-[0.32em] text-foreground md:text-[1.6rem]"
          aria-label="Belnerô — início"
        >
          BELNERÔ
        </Link>

        <div className="flex items-center gap-1">
          <button
            aria-label="Buscar"
            className="inline-flex h-10 w-10 items-center justify-center text-foreground md:hidden"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button
            aria-label="Sacola"
            className="relative inline-flex h-10 w-10 items-center justify-center text-foreground transition-colors duration-200 hover:text-[var(--accent)]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            <span className="absolute right-1.5 top-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </button>
        </div>
      </div>

      {/* Desktop nav row */}
      <nav className="hidden border-t border-foreground/10 md:block">
        <div className="container-luxe">
          <ul className="flex items-center justify-center gap-10 py-4">
            {NAV.map((n) => (
              <li key={n.label}>
                <a
                  href={n.href}
                  className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-foreground/70 transition-colors duration-200 hover:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-background animate-fade-in md:hidden">
          <div className="flex h-20 items-center justify-between px-5">
            <span className="font-serif text-xl tracking-[0.3em]">BELNERÔ</span>
            <button
              aria-label="Fechar menu"
              onClick={() => setMenuOpen(false)}
              className="h-10 w-10 inline-flex items-center justify-center"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <ul className="mt-8 space-y-1 px-6">
            {NAV.map((n) => (
              <li key={n.label}>
                <a
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-border py-5 font-serif text-2xl"
                >
                  {n.label}
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

/* --------------------------- Hero --------------------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#e9dfd0]">
      <div className="grid min-h-[100dvh] grid-cols-1 md:grid-cols-12">
        <div className="col-span-1 flex items-end pb-16 pt-40 md:col-span-6 md:items-center md:py-32">
          <div className="container-luxe md:pr-0">
            <p className="eyebrow animate-fade-up">Coleção Assinatura · 2026</p>
            <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.05] tracking-tight text-foreground animate-fade-up md:text-[4.25rem]">
              Perfumes que
              <br />
              transformam ambientes
              <br />
              <em className="italic text-[var(--accent)]">e despertam memórias.</em>
            </h1>
            <p
              className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground animate-fade-up"
              style={{ animationDelay: "120ms" }}
            >
              Fragrâncias artesanais compostas em pequenos lotes, com matérias-primas
              selecionadas e uma assinatura olfativa serena, envolvente e duradoura.
            </p>
            <div
              className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
              style={{ animationDelay: "220ms" }}
            >
              <a
                href="#colecoes"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-primary-foreground transition-colors duration-300 hover:bg-[var(--primary-hover)]"
              >
                Conheça a coleção
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
              <a
                href="#sobre"
                className="text-[0.72rem] font-medium uppercase tracking-[0.24em] text-foreground/70 underline underline-offset-8 decoration-[var(--accent)]/60 transition-colors hover:text-foreground"
              >
                Nossa filosofia
              </a>
            </div>
          </div>
        </div>

        <div className="relative col-span-1 min-h-[70vh] md:col-span-6 md:min-h-full">
          <img
            src={sprayAmber.url}
            alt="Perfume Belnerô aromatizador em frasco âmbar"
            className="absolute inset-0 h-full w-full object-cover animate-fade-in"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#e9dfd0]/60 via-transparent to-transparent md:from-[#e9dfd0]" />
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="border-t border-foreground/10 bg-background/60 backdrop-blur-sm">
        <div className="container-luxe flex flex-wrap items-center justify-between gap-4 py-5 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
          <span>Envio para todo o Brasil</span>
          <span className="hidden md:inline">Amostras em toda compra</span>
          <span>Frete grátis acima de R$ 350</span>
          <span className="hidden md:inline">Embalagem-presente</span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Features ------------------------- */

const FEATURES = [
  {
    icon: Sparkles,
    title: "Longa duração",
    body: "Concentrações elevadas e fixadores naturais que preservam a fragrância por horas em ambientes e pele.",
  },
  {
    icon: Leaf,
    title: "Ingredientes selecionados",
    body: "Essências importadas, óleos essenciais e absolutos escolhidos por perfumistas e envelhecidos com cuidado.",
  },
  {
    icon: HandHeart,
    title: "Produção artesanal",
    body: "Cada frasco é composto, envasado e etiquetado manualmente em pequenos lotes numerados.",
  },
];

function Features() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-luxe grid gap-10 md:grid-cols-3 md:gap-8">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <div key={title} className="group">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-[var(--accent)] transition-colors duration-300 group-hover:border-[var(--accent)]">
              <Icon className="h-4 w-4" strokeWidth={1.25} />
            </div>
            <h3 className="font-serif text-2xl">{title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------- Best Sellers ----------------------- */

function BestSellers() {
  return (
    <section id="bestsellers" className="bg-[var(--secondary-bg)] py-24 md:py-32">
      <div className="container-luxe">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Mais desejados</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Best sellers</h2>
          </div>
          <a
            href="#colecoes"
            className="text-[0.72rem] font-medium uppercase tracking-[0.24em] text-foreground/70 underline underline-offset-8 decoration-[var(--accent)]/60 hover:text-foreground"
          >
            Ver todos os produtos
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {BESTSELLERS.map((p) => (
            <ProductCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  img,
  name,
  volume,
  desc,
  price,
}: {
  img: string;
  name: string;
  volume: string;
  desc: string;
  price: string;
}) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-card">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <button
          aria-label={`Adicionar ${name} à sacola`}
          className="absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100 hover:bg-[var(--primary-hover)]"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      <div className="mt-5">
        <p className="text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">
          {volume}
        </p>
        <h3 className="mt-2 font-serif text-2xl leading-tight">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {desc}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-serif text-lg">{price}</span>
          <span className="text-[0.65rem] uppercase tracking-[0.24em] text-[var(--accent)]">
            Adicionar
          </span>
        </div>
      </div>
    </article>
  );
}

/* ------------------------ Collections ----------------------- */

function Collections() {
  return (
    <section id="colecoes" className="py-24 md:py-32">
      <div className="container-luxe">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow">Coleções</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Uma perfumaria pensada por cômodos e por momentos.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((c, i) => (
            <a
              key={c.name}
              href="#bestsellers"
              className={`group relative block overflow-hidden rounded-sm ${
                i === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div className={`relative ${i === 0 ? "aspect-[4/5] lg:aspect-auto lg:h-full" : "aspect-[4/5]"}`}>
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-foreground/0 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[var(--secondary-bg)]">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.28em] opacity-80">
                      {c.count}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl md:text-4xl">{c.name}</h3>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.25}
                  />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- About -------------------------- */

function About() {
  return (
    <section id="sobre" className="bg-[var(--secondary-bg)] py-24 md:py-32">
      <div className="container-luxe grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm md:aspect-[5/6]">
            <img
              src={collectionImg.url}
              alt="Coleção Belnerô em cena editorial"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center md:col-span-5">
          <p className="eyebrow">Nossa filosofia</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-[3rem]">
            Um convite silencioso ao <em className="italic text-[var(--accent)]">essencial</em>.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              A Belnerô nasce do desejo de traduzir memórias em fragrâncias. Cada
              composição é pensada como um pequeno ritual — uma pausa sensorial no
              meio do dia, uma assinatura discreta que perfuma o ambiente sem
              anunciar-se.
            </p>
            <p>
              Trabalhamos com perfumistas independentes e matérias-primas nobres,
              respeitando o tempo da maturação e o gesto artesanal em cada etapa.
              O resultado é uma coleção sóbria, elegante e profundamente pessoal.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { n: "12+", l: "Fragrâncias" },
              { n: "100%", l: "Artesanal" },
              { n: "2019", l: "Fundação" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-serif text-3xl text-foreground">{s.n}</p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ Editorial ------------------------- */

function Editorial() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-luxe grid gap-8 md:grid-cols-3">
        <figure className="md:col-span-1">
          <div className="aspect-[3/4] overflow-hidden rounded-sm">
            <img src={roller.url} alt="Roll-on Belnerô" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-4 text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">
            Nº 01 · Roll-on de bolsa
          </figcaption>
        </figure>
        <blockquote className="flex flex-col justify-center md:col-span-1">
          <p className="font-serif text-2xl leading-snug md:text-[1.75rem]">
            “Não vendemos apenas um perfume — oferecemos um instante de silêncio
            aromático, uma forma delicada de habitar o próprio espaço.”
          </p>
          <footer className="mt-8 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
            Bel Nero · Fundadora & Perfumista
          </footer>
        </blockquote>
        <figure className="md:col-span-1 md:mt-24">
          <div className="aspect-[3/4] overflow-hidden rounded-sm">
            <img src={atomizer.url} alt="Travel spray Belnerô" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <figcaption className="mt-4 text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground">
            Nº 02 · Travel spray dourado
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------ Newsletter ------------------------ */

function Newsletter() {
  return (
    <section className="bg-primary py-24 text-primary-foreground md:py-32">
      <div className="container-luxe grid gap-10 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-primary-foreground/60">
            Cartas Belnerô
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-[3rem]">
            Receba as próximas coleções antes de todos.
          </h2>
        </div>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full flex-col gap-4 sm:flex-row"
        >
          <label className="sr-only" htmlFor="nl-email">Seu email</label>
          <input
            id="nl-email"
            type="email"
            required
            placeholder="seu@email.com"
            className="w-full border-b border-primary-foreground/30 bg-transparent px-1 py-4 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full border border-primary-foreground/40 px-7 py-4 text-[0.7rem] font-medium uppercase tracking-[0.24em] transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Inscrever-se
          </button>
        </form>
      </div>
    </section>
  );
}

/* --------------------------- Footer ------------------------- */

function Footer() {
  return (
    <footer id="contato" className="border-t border-border bg-background">
      <div className="container-luxe py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-serif text-3xl tracking-[0.28em]">BELNERÔ</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Aromas & Essências. Perfumaria artesanal composta em pequenos lotes,
              com envio para todo o Brasil.
            </p>
          </div>
          <FooterCol
            title="Navegar"
            items={["Perfumes", "Home Spray", "Difusores", "Kits", "Coleções"]}
          />
          <FooterCol
            title="Ateliê"
            items={["Nossa história", "Perfumistas", "Sustentabilidade", "Imprensa"]}
          />
          <div className="md:col-span-2">
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
              Contato
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:atelier@belnero.com"
                  className="inline-flex items-center gap-2 hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} /> atelier@belnero.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5500000000000"
                  className="inline-flex items-center gap-2 hover:text-[var(--accent)]"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  className="inline-flex items-center gap-2 hover:text-[var(--accent)]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.5} /> @belnero
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Belnerô. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Política de privacidade</a>
            <a href="#" className="hover:text-foreground">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="md:col-span-3">
      <p className="text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
        {title}
      </p>
      <ul className="mt-4 space-y-3 text-sm">
        {items.map((i) => (
          <li key={i}>
            <a href="#colecoes" className="text-foreground/80 hover:text-[var(--accent)]">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
