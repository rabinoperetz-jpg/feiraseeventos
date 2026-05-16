import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Sparkles,
  Megaphone,
  Target,
  Users,
  Clapperboard,
  BarChart3,
  Check,
  Crown,
  ShieldCheck,
  Globe2,
  TrendingUp,
  Zap,
  ArrowRight,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

const WA = "https://wa.me/5511940494942";

const portals = [
  { name: "g1", color: "from-red-500 to-red-700" },
  { name: "ge", color: "from-emerald-500 to-emerald-700" },
  { name: "gshow", color: "from-orange-400 to-orange-600" },
  { name: "receitas", color: "from-pink-500 to-fuchsia-700" },
  { name: "cartola", color: "from-amber-500 to-orange-700" },
  { name: "globoplay", color: "from-rose-500 to-red-700" },
];

const benefits = [
  { icon: Crown, title: "Autoridade de marca imediata", desc: "Sua empresa ao lado de gigantes da mídia nacional." },
  { icon: Globe2, title: "Alcance milionário", desc: "+100 milhões de usuários únicos por mês." },
  { icon: Target, title: "Segmentação estratégica", desc: "Geolocalização, interesses, gênero e faixa etária." },
  { icon: TrendingUp, title: "Geração de leads qualificados", desc: "Tráfego pronto para converter em vendas." },
  { icon: Clapperboard, title: "Produção audiovisual profissional", desc: "Criativos que valorizam sua marca." },
  { icon: BarChart3, title: "Relatórios completos", desc: "Métricas detalhadas e insights de performance." },
];

const steps = [
  { n: "01", title: "Definição estratégica de objetivo", desc: "Branding, engajamento ou vendas — alinhamos a campanha à meta do seu negócio." },
  { n: "02", title: "Segmentação inteligente", desc: "Geolocalização, interesses, gênero e faixa etária para impactar quem realmente importa." },
  { n: "03", title: "Destino da campanha", desc: "Site, WhatsApp, redes sociais ou landing page — sua audiência onde você precisa." },
];

const packages = [
  {
    name: "Pacote 1",
    tagline: "Especial Publicitário",
    insertions: "75 Mil Inserções",
    price: "4.800",
    features: [
      "Produção Audiovisual",
      "Panfletagem Digital 50 mil",
      "Relatórios de Métricas",
      "Presença nos portais Globo",
    ],
    featured: false,
  },
  {
    name: "Pacote 2",
    tagline: "Mais Escolhido",
    insertions: "150 Mil Inserções + Globoplay",
    price: "7.600",
    features: [
      "Produção Audiovisual",
      "Panfletagem Digital 100 mil",
      "13 mil inserções Globoplay + Portais Globo",
      "Relatórios de Métricas",
    ],
    featured: true,
  },
  {
    name: "Pacote 3",
    tagline: "Performance Máxima",
    insertions: "300 Mil Inserções + Globoplay",
    price: "12.800",
    features: [
      "Produção Audiovisual",
      "Panfletagem Digital 100 mil",
      "26 mil inserções Globoplay + Portais Globo",
      "Matéria Feiras & Eventos + YouTube impulsionado",
      "Relatórios de Métricas",
    ],
    featured: false,
  },
];

const faqs = [
  { q: "Como funciona?", a: "Definimos o objetivo da sua campanha, segmentamos o público ideal e veiculamos sua marca nos maiores portais do Brasil com produção audiovisual profissional e relatórios completos." },
  { q: "Onde meus anúncios aparecem?", a: "Nos principais portais da Globo: G1, GE, Gshow, Receitas, Cartola e na plataforma Globoplay, além de impulsionamento em redes sociais e YouTube." },
  { q: "Posso segmentar público?", a: "Sim. Trabalhamos com segmentação por geolocalização, interesses, gênero e faixa etária, garantindo que sua mensagem chegue ao público certo." },
  { q: "Vocês produzem os criativos?", a: "Sim. Toda a produção audiovisual está incluída nos pacotes, com vídeos profissionais que valorizam sua marca e geram resultado." },
  { q: "Como recebo as métricas?", a: "Você recebe relatórios completos com dados detalhados de alcance, engajamento e performance da campanha — total transparência." },
];

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Animated orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 grid-pattern opacity-40" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full blur-3xl orb"
        style={{ background: "radial-gradient(circle, oklch(0.6 0.25 270 / 0.5), transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[500px] w-[500px] rounded-full blur-3xl orb"
        style={{ background: "radial-gradient(circle, oklch(0.6 0.25 240 / 0.4), transparent 70%)", animationDelay: "2s" }}
      />

      <div className="mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--color-neon)" }} />
            Parceiros Oficiais da Globo
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-balance text-4xl font-bold leading-[1.05] sm:text-5xl md:text-7xl">
            Coloque Sua Marca Nos{" "}
            <span className="text-gradient">Maiores Portais</span>{" "}
            Do Brasil
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
            Alcance milhões de pessoas com campanhas estratégicas na Globo Ads, G1, GE, Gshow,
            Receitas, Cartola e Globoplay.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="glass-strong glow-border rounded-3xl p-2 sm:p-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/aMKK2g-uVtE?rel=0"
                  title="Feiras & Eventos + Globo Ads"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold sm:text-base"
            >
              Quero Anunciar Agora
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-glow inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold sm:text-base"
            >
              Receber Proposta
            </a>
          </div>
        </Reveal>

        {/* Portals */}
        <Reveal delay={0.6}>
          <div className="mt-16">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted-foreground">Veiculação em</p>
            <div className="mx-auto grid max-w-md grid-cols-3 place-items-center gap-4 sm:gap-6">
              {portals.map((p) => (
                <div
                  key={p.name}
                  className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${p.color} text-xs font-bold text-white shadow-lg sm:h-20 sm:w-20 sm:text-sm`}
                  style={{ boxShadow: "0 8px 24px oklch(0.2 0.1 265 / 0.6)" }}
                >
                  {p.name}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Mockup */}
        <Reveal delay={0.7}>
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="glass-strong glow-border rounded-3xl p-3 sm:p-4">
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 p-6 text-left">
                <div className="mb-4 flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                  <span className="ml-3 text-xs text-muted-foreground">globo.com</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="aspect-video rounded-lg bg-gradient-to-br from-blue-600 to-purple-700 p-3 text-xs font-semibold">
                    SUA MARCA <br /> EM DESTAQUE
                  </div>
                  <div className="aspect-video rounded-lg bg-gradient-to-br from-slate-700 to-slate-800" />
                  <div className="aspect-video rounded-lg bg-gradient-to-br from-slate-700 to-slate-800" />
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-12 rounded-md bg-slate-800/60" />
                  ))}
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] blur-3xl" style={{ background: "radial-gradient(circle, oklch(0.6 0.25 265 / 0.4), transparent 70%)" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="beneficios" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Por que escolher</p>
          <h2 className="text-balance text-3xl font-bold sm:text-5xl">
            Sua Empresa No <span className="text-gradient">Topo Da Atenção</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="glass glow-hover h-full rounded-2xl p-7 text-left">
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: "var(--gradient-primary)", boxShadow: "0 0 30px oklch(0.7 0.2 260 / 0.5)" }}
                >
                  <b.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[400px] -translate-y-1/2 blur-3xl"
        style={{ background: "radial-gradient(ellipse at center, oklch(0.5 0.22 270 / 0.25), transparent 60%)" }}
      />
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Como Funciona</p>
          <h2 className="text-balance text-3xl font-bold sm:text-5xl">
            Como Sua Campanha <span className="text-gradient">Ganha Escala</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.15}>
              <div className="glass glow-hover h-full rounded-2xl p-8 text-left">
                <div
                  className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl font-display text-xl font-bold"
                  style={{ background: "var(--gradient-primary)", boxShadow: "0 0 30px oklch(0.7 0.2 260 / 0.5)" }}
                >
                  {s.n}
                </div>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section id="pacotes" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Propostas Comerciais</p>
          <h2 className="text-balance text-3xl font-bold sm:text-5xl">
            Escolha Seu <span className="text-gradient">Pacote De Crescimento</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Três caminhos estratégicos para colocar sua marca em evidência nacional.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`relative h-full overflow-hidden rounded-3xl p-8 text-left ${
                  p.featured ? "glass-strong glow-border lg:scale-105 lg:py-10" : "glass glow-hover"
                }`}
              >
                {p.featured && (
                  <>
                    <div className="absolute -top-px left-1/2 -translate-x-1/2 rounded-b-full px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-white" style={{ background: "var(--gradient-primary)" }}>
                      ★ Mais Escolhido
                    </div>
                    <div
                      className="pointer-events-none absolute -inset-px -z-10 rounded-3xl opacity-60 blur-2xl"
                      style={{ background: "radial-gradient(circle at top, oklch(0.6 0.25 270 / 0.7), transparent 70%)" }}
                    />
                  </>
                )}

                <div className="mb-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {p.tagline}
                </div>
                <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                <p
                  className={`mt-3 text-sm font-semibold ${p.featured ? "text-gradient" : "text-foreground/80"}`}
                >
                  {p.insertions}
                </p>

                <div className="my-6 flex items-baseline gap-1">
                  <span className="text-sm text-muted-foreground">R$</span>
                  <span className="font-display text-5xl font-bold tracking-tight">{p.price}</span>
                  <span className="text-sm text-muted-foreground">,00</span>
                </div>

                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                        style={{ background: "var(--gradient-primary)" }}
                      >
                        <Check className="h-3 w-3 text-white" strokeWidth={3} />
                      </span>
                      <span className="text-foreground/90">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ${
                    p.featured ? "btn-primary" : "btn-ghost-glow"
                  }`}
                >
                  Contratar Pacote
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <p className="mt-10 text-xs text-muted-foreground">
            Investimento único · Pagamento facilitado · Início imediato após aprovação
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function SocialProof() {
  const items = [
    { icon: ShieldCheck, title: "Parceiros Oficiais da Globo", desc: "Operação certificada e auditada." },
    { icon: Globe2, title: "Presença nos principais portais", desc: "G1, GE, Gshow, Cartola, Receitas, Globoplay." },
    { icon: Target, title: "Estratégia profissional", desc: "Planejamento dedicado para cada campanha." },
    { icon: Crown, title: "Credibilidade nacional", desc: "Sua marca ao lado das maiores referências." },
  ];
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Credibilidade</p>
          <h2 className="text-balance text-3xl font-bold sm:text-5xl">
            Parceiros Oficiais, <span className="text-gradient">Alcance Real</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="glass glow-hover h-full rounded-2xl p-6 text-center">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "var(--gradient-primary)", boxShadow: "0 0 24px oklch(0.7 0.2 260 / 0.5)" }}>
                  <it.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-sm font-semibold">{it.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stats */}
        <Reveal delay={0.3}>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { v: "+100M", l: "Usuários únicos/mês" },
              { v: "+300k", l: "Inserções por campanha" },
              { v: "6", l: "Portais Globo" },
              { v: "100%", l: "Métricas transparentes" },
            ].map((s) => (
              <div key={s.l} className="glass-strong rounded-2xl px-4 py-6">
                <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">{s.v}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Urgency() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl glass-strong glow-border p-10 text-center sm:p-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{ background: "radial-gradient(ellipse at top, oklch(0.6 0.25 270 / 0.4), transparent 60%)" }}
            />
            <Megaphone className="mx-auto h-10 w-10" style={{ color: "var(--color-neon)" }} />
            <h2 className="mt-6 text-balance font-display text-3xl font-bold leading-tight sm:text-5xl">
              As melhores campanhas <br className="hidden sm:block" />
              começam com <span className="text-gradient">posicionamento</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-muted-foreground">
              Quanto antes sua marca entra em evidência, maior sua vantagem competitiva.
            </p>
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold sm:text-base"
            >
              Falar Com Especialista
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="text-center">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">FAQ</p>
            <h2 className="text-balance text-3xl font-bold sm:text-5xl">
              Perguntas <span className="text-gradient">Frequentes</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <Accordion type="single" collapsible className="mt-12 space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass overflow-hidden rounded-2xl border-0 px-6"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 text-center">
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold sm:text-base"
            >
              Quero Anunciar Agora
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border/30 py-12">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="flex items-center justify-center gap-2 font-display text-base font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: "var(--gradient-primary)" }}>
            <span className="h-3 w-3 rounded-full bg-white" />
          </span>
          <span className="text-gradient">Feiras & Eventos × Globo Ads</span>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Parceiros oficiais da Globo · Especialistas em mídia digital nacional
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Atendimento:{" "}
          <a href={WA} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-gradient">
            (11) 94049-4942
          </a>
        </p>
        <p className="mt-6 text-[11px] text-muted-foreground/70">
          © {new Date().getFullYear()} Feiras & Eventos. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <Benefits />
        <HowItWorks />
        <Packages />
        <SocialProof />
        <Urgency />
        <FAQ />
        <Footer />
      </main>
      <WhatsAppFloat />
    </>
  );
}
