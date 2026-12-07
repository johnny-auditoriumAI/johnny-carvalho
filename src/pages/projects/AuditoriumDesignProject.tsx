import { ArrowLeft, ArrowRight, Box, Lightbulb, MonitorSmartphone, Rocket } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import AuditoriumMark from "@/components/AuditoriumMark";
import uiControl from "@/assets/projects/auditorium-ui-control.webp";
import uiVenues from "@/assets/projects/auditorium-ui-venues.webp";
import uiTutorial from "@/assets/projects/auditorium-ui-tutorial.webp";
import uiPhoneReasoning from "@/assets/projects/auditorium-ui-phone-reasoning.webp";
import uiPhoneControls from "@/assets/projects/auditorium-ui-phone-controls.webp";
import uiPhoneNav from "@/assets/projects/auditorium-ui-phone-nav.webp";
import edgeEnclosure from "@/assets/projects/auditorium-edge-enclosure.png";
import cadExploded from "@/assets/projects/auditorium-cad-exploded.webp";
import cadDrawing from "@/assets/projects/auditorium-cad-drawing.webp";

// The CAD panels sit on the brand's paper ground, as on the Auditorium AI
// experience page, so the renders read the way they do in the product.
const PAPER = "#F2ECE3";
const INK = "#0A0B0D";
const INK_SOFT = "#46484A";
const RUST = "#C53D23";
const MONO = { fontFamily: "'JetBrains Mono', monospace" };

const AuditoriumDesignProject = () => {
  const { language, t } = useLanguage();

  const content = {
    en: {
      badge: "Professional Project · Auditorium AI",
      title: "Operator Console & Edge Box",
      role: "Lead Design Engineer",
      period: "Summer 2026",
      subtitle:
        "The two surfaces of an automated stage-lighting product: the dashboard an operator drives mid-show, and the enclosure that sits in the venue.",
      overview:
        "Auditorium AI listens to a venue's music and drives its DMX lighting rig automatically. An operator still needs to see what the system is doing and step in when the room calls for it, and the hardware has to be set up by people who are not lighting technicians. During my summer as Lead Design Engineer I worked on both ends of that: the operator dashboard, and the CAD for the box it runs on.",
      uiTitle: "The Operator Console",
      uiIntro:
        "Between June 2 and June 13, 2026 I made 51 commits to the dashboard's frontend, pairing with an AI coding assistant for implementation. The work was less about new features than about making one screen legible under pressure: an operator glances at it in a dark room, mid-set, often on a phone.",
      uiStats: [
        { value: "51", label: "frontend commits" },
        { value: "14 → 3", label: "background shades, now a surface ramp" },
        { value: "3", label: "typefaces, one job each" },
        { value: "2", label: "form factors: desktop and phone" },
      ],
      uiMainCaption:
        "Control Manager at my last commit (June 13, 2026), shown with demo data: the live rig in the centre, the system's reasoning and operator instructions beneath it, manual overrides and presets in the right rail.",
      decisionsTitle: "Design decisions",
      decisions: [
        {
          title: "Type with a job",
          body: "Montserrat for display and headings, Inter for everything read, JetBrains Mono with tabular figures for channel data. It replaced Oswald and five separate monospace stacks.",
        },
        {
          title: "Three surfaces, not fourteen",
          body: "About fourteen near-duplicate dark greys collapsed into three tokens: screen base, panels, and raised menus. Depth now means something.",
        },
        {
          title: "Buttons look like buttons",
          body: "One shared button system with consistent hover, focus and disabled states. Status tags were flattened to a dot and a label so they stop reading as clickable.",
        },
        {
          title: "Emphasis by subtraction",
          body: "The brand gradient had spread to nearly every button and heading, which flattened all emphasis. I reserved it for data visualisation and the main action buttons, and took the energy meter and multiplier off the control screen.",
        },
        {
          title: "AI as the surface, not the pitch",
          body: "Panels renamed to plain Reasoning and Instructions, and the “AI Hub” label dropped, so the AI is presented as the control surface itself rather than an advertised tool.",
        },
        {
          title: "A stage you can read at a glance",
          body: "Fixtures drawn by role (washes as circles, moving heads as trapezoids with a pan pointer, specials as diamonds), intensity shown as glow, inside a pan-and-zoom world that keeps spacing fixed across screen sizes.",
        },
      ],
      venuesCaption: "Venue Manager: the fixture patch, with DMX start channel and footprint in tabular mono.",
      tutorialCaption: "Guided tour: the rig is framed before the tour starts, so each highlighted control is already on screen.",
      phoneTitle: "On the phone",
      phoneBody:
        "The hamburger became a top-bar chip naming the active section, opening a slide-over drawer. Reasoning and manual controls share one bottom bar that the operator switches with a tap or a swipe.",
      phoneCaptions: ["Reasoning pane", "Controls pane", "Navigation drawer"],
      cadTitle: "The Edge Box Enclosure",
      cadIntro:
        "The edge box is the venue-side computer: it takes audio in, runs the lighting engine, and sends DMX out to the fixtures. I designed its 3D-printed enclosure in Fusion 360 as a two-part shell, a black body and a rust lid carrying the wordmark and a knob, packaging a mini PC, an audio interface, a DMX interface and Neutrik panel connectors.",
      cadStats: [
        { value: "191 × 188 × 118", unit: "mm", label: "overall envelope, body and lid" },
        { value: "8", unit: "", label: "parts in the assembly, excluding screws" },
        { value: "2", unit: "", label: "printed parts: body and lid" },
      ],
      heroCaption: "The finished enclosure: rust lid with the wordmark and knob, black body with venting and panel connectors.",
      explodedTitle: "Exploded assembly",
      explodedCaption: "Rendered from the CAD export. Balloon numbers match the parts list.",
      partsHeader: ["No.", "Part", "Role"],
      parts: [
        { name: "Knob cap", role: "Lid-mounted control" },
        { name: "Lid V4.1", role: "Printed top panel with the wordmark" },
        { name: "Audio interface", role: "Audio in from the venue" },
        { name: "DMX USB interface", role: "DMX out to the rig" },
        { name: "Neutrik NCJ6FI-V", role: "Combo XLR / ¼″ panel jack" },
        { name: "Mini PC", role: "Runs the lighting engine" },
        { name: "Neutrik NC3FAH", role: "XLR panel connector" },
        { name: "Body V4.1.1", role: "Printed shell with side venting" },
      ],
      drawingTitle: "Drawing sheet",
      drawingCaption:
        "Generated from the same CAD: third-angle top, front and right views with an isometric. Dimensions in millimetres, measured from the model.",
      contributions: [
        "51 frontend commits on the operator dashboard",
        "Typography tokens: three typefaces, tabular figures for data",
        "Three-level surface ramp replacing ~14 greys",
        "Shared button and status-tag styles",
        "Stage viewer redesign with pan and zoom",
        "Phone navigation and swipeable control bar",
        "Guided tour that frames the rig first",
        "Enclosure design in Fusion 360",
        "Component packaging and panel layout",
        "3D-printed body and lid",
      ],
      tools: ["Fusion 360", "3D Printing", "React", "TypeScript", "CSS", "Responsive Design", "Interaction Design", "Git"],
      reflection:
        "Working on the screen and the box in the same summer made the overlap obvious: both are interfaces for someone with their hands full in a dark room. On the dashboard, most of the gains came from taking things away: fourteen greys down to three, one button style, fewer labels announcing the AI. On the enclosure the pressure ran the other way, fitting everything the software needs into one printed shell with every connector reachable from outside. In both cases the job was the same: decide what the operator should never have to think about.",
      experienceLink: "Read about the full internship",
    },
    pt: {
      badge: "Projeto Profissional · Auditorium AI",
      title: "Console do Operador & Edge Box",
      role: "Engenheiro de Design Líder",
      period: "Verão de 2026",
      subtitle:
        "As duas superfícies de um produto de iluminação cênica automatizada: o painel que o operador conduz durante o show e o invólucro que fica no local do evento.",
      overview:
        "A Auditorium AI ouve a música de um local e controla automaticamente seu rig de iluminação DMX. Mesmo assim, o operador precisa ver o que o sistema está fazendo e intervir quando o público pede, e o hardware precisa ser instalado por pessoas que não são técnicos de iluminação. Durante meu verão como Engenheiro de Design Líder trabalhei nas duas pontas: o painel do operador e o CAD da caixa em que ele roda.",
      uiTitle: "O Console do Operador",
      uiIntro:
        "Entre 2 e 13 de junho de 2026 fiz 51 commits no frontend do painel, trabalhando com um assistente de programação com IA na implementação. O trabalho foi menos sobre novos recursos e mais sobre tornar uma única tela legível sob pressão: o operador olha para ela numa sala escura, no meio do set, muitas vezes pelo celular.",
      uiStats: [
        { value: "51", label: "commits no frontend" },
        { value: "14 → 3", label: "tons de fundo, agora uma escala de superfícies" },
        { value: "3", label: "fontes, cada uma com uma função" },
        { value: "2", label: "formatos: desktop e celular" },
      ],
      uiMainCaption:
        "Control Manager no meu último commit (13 de junho de 2026), com dados de demonstração: o rig ao vivo no centro, o raciocínio do sistema e as instruções do operador abaixo, controles manuais e presets na coluna da direita.",
      decisionsTitle: "Decisões de design",
      decisions: [
        {
          title: "Cada fonte com uma função",
          body: "Montserrat para títulos, Inter para todo o texto de leitura, JetBrains Mono com algarismos tabulares para dados de canais. Substituiu a Oswald e cinco pilhas monoespaçadas diferentes.",
        },
        {
          title: "Três superfícies, não quatorze",
          body: "Cerca de quatorze cinzas escuros quase idênticos viraram três tokens: base da tela, painéis e menus elevados. Profundidade agora tem significado.",
        },
        {
          title: "Botões parecem botões",
          body: "Um sistema de botões compartilhado com estados consistentes de hover, foco e desabilitado. As tags de status viraram um ponto e um rótulo, para não parecerem clicáveis.",
        },
        {
          title: "Ênfase por subtração",
          body: "O gradiente da marca tinha se espalhado por quase todos os botões e títulos, o que anulava a ênfase. Reservei-o para visualização de dados e para os botões de ação principais, e tirei o medidor e o multiplicador de energia da tela de controle.",
        },
        {
          title: "A IA como superfície, não como propaganda",
          body: "Os painéis passaram a se chamar simplesmente Reasoning e Instructions, e o rótulo “AI Hub” saiu, para que a IA seja a própria superfície de controle e não uma ferramenta anunciada.",
        },
        {
          title: "Um palco legível num relance",
          body: "Refletores desenhados pela função (washes como círculos, moving heads como trapézios com indicador de pan, especiais como losangos), intensidade mostrada como brilho, num mundo com pan e zoom que mantém o espaçamento em qualquer tela.",
        },
      ],
      venuesCaption: "Venue Manager: o patch de refletores, com canal DMX inicial e número de canais em fonte mono tabular.",
      tutorialCaption: "Tour guiado: o rig é enquadrado antes do tour começar, então cada controle destacado já está na tela.",
      phoneTitle: "No celular",
      phoneBody:
        "O menu hambúrguer virou um chip na barra superior com o nome da seção ativa, que abre uma gaveta lateral. Raciocínio e controles manuais dividem uma barra inferior que o operador alterna com um toque ou um deslize.",
      phoneCaptions: ["Painel de raciocínio", "Painel de controles", "Gaveta de navegação"],
      cadTitle: "O Invólucro do Edge Box",
      cadIntro:
        "O edge box é o computador que fica no local: recebe o áudio, roda o motor de iluminação e envia DMX para os refletores. Projetei seu invólucro impresso em 3D no Fusion 360 como uma carcaça de duas partes, um corpo preto e uma tampa rust com a marca e um botão giratório, acomodando um mini PC, uma interface de áudio, uma interface DMX e conectores de painel Neutrik.",
      cadStats: [
        { value: "191 × 188 × 118", unit: "mm", label: "envelope total, corpo e tampa" },
        { value: "8", unit: "", label: "peças na montagem, sem contar parafusos" },
        { value: "2", unit: "", label: "peças impressas: corpo e tampa" },
      ],
      heroCaption: "O invólucro finalizado: tampa rust com a marca e o botão, corpo preto com ventilação e conectores de painel.",
      explodedTitle: "Vista explodida",
      explodedCaption: "Renderizada a partir da exportação do CAD. Os números dos balões correspondem à lista de peças.",
      partsHeader: ["Nº", "Peça", "Função"],
      parts: [
        { name: "Capa do botão", role: "Controle montado na tampa" },
        { name: "Tampa V4.1", role: "Painel superior impresso com a marca" },
        { name: "Interface de áudio", role: "Entrada de áudio do local" },
        { name: "Interface DMX USB", role: "Saída DMX para o rig" },
        { name: "Neutrik NCJ6FI-V", role: "Conector combo XLR / ¼″ de painel" },
        { name: "Mini PC", role: "Roda o motor de iluminação" },
        { name: "Neutrik NC3FAH", role: "Conector XLR de painel" },
        { name: "Corpo V4.1.1", role: "Carcaça impressa com ventilação lateral" },
      ],
      drawingTitle: "Folha de desenho",
      drawingCaption:
        "Gerada a partir do mesmo CAD: vistas superior, frontal e lateral direita no terceiro diedro, mais uma isométrica. Cotas em milímetros, medidas no modelo.",
      contributions: [
        "51 commits no frontend do painel do operador",
        "Tokens de tipografia: três fontes, algarismos tabulares para dados",
        "Escala de três superfícies substituindo ~14 cinzas",
        "Estilos compartilhados de botões e tags de status",
        "Redesign do visualizador do palco com pan e zoom",
        "Navegação no celular e barra de controles com deslize",
        "Tour guiado que enquadra o rig primeiro",
        "Projeto do invólucro no Fusion 360",
        "Acomodação dos componentes e layout dos painéis",
        "Corpo e tampa impressos em 3D",
      ],
      tools: ["Fusion 360", "Impressão 3D", "React", "TypeScript", "CSS", "Design Responsivo", "Design de Interação", "Git"],
      reflection:
        "Trabalhar na tela e na caixa no mesmo verão deixou a sobreposição evidente: as duas são interfaces para alguém com as mãos ocupadas numa sala escura. No painel, a maior parte dos ganhos veio de tirar coisas: quatorze cinzas viraram três, um único estilo de botão, menos rótulos anunciando a IA. No invólucro a pressão foi no sentido contrário, encaixar tudo o que o software precisa numa única carcaça impressa com todos os conectores acessíveis por fora. Nos dois casos o trabalho foi o mesmo: decidir no que o operador nunca deveria precisar pensar.",
      experienceLink: "Leia sobre o estágio completo",
    },
  };

  const c = content[language];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <Link to="/#projects">
            <Button variant="ghost" className="mb-8 hover:bg-primary/10">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t("common.backToProjects")}
            </Button>
          </Link>

          <div className="max-w-4xl">
            <Badge variant="outline" className="mb-4">{c.badge}</Badge>
            <div className="flex items-center gap-4 mb-4">
              {/* Rust is one of the three colours the brand rules permit for the mark */}
              <AuditoriumMark className="h-10 md:h-14 w-auto flex-shrink-0 text-[#C53D23]" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary">{c.title}</h1>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-6">
              <p className="text-xl md:text-2xl font-semibold text-accent">{c.role}</p>
              <span className="text-muted-foreground">·</span>
              <p className="text-base text-muted-foreground">{c.period}</p>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">{c.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">

            {/* Overview */}
            <div className="max-w-4xl mx-auto mb-20">
              <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-accent" />
                {t("common.projectOverview")}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{c.overview}</p>
            </div>

            {/* ── Interface ─────────────────────────────────────────────── */}
            <div className="mb-24">
              <div className="max-w-4xl mx-auto">
                <SectionEyebrow index="01" label="UI" />
                <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
                  <MonitorSmartphone className="w-8 h-8 text-accent" />
                  {c.uiTitle}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-10">{c.uiIntro}</p>
              </div>

              <StatStrip stats={c.uiStats.map((s) => ({ value: s.value, label: s.label }))} />

              <figure className="mt-10 mb-16">
                <AppWindow>
                  <img src={uiControl} alt={c.uiMainCaption} className="w-full h-auto block" loading="lazy" />
                </AppWindow>
                <figcaption className="text-sm text-muted-foreground mt-3 max-w-4xl">{c.uiMainCaption}</figcaption>
              </figure>

              <h3 className="text-xl font-semibold text-primary mb-6">{c.decisionsTitle}</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
                {c.decisions.map((d, i) => (
                  <div key={d.title} className="p-5 rounded-lg bg-secondary/20 border border-border">
                    <p className="text-xs text-accent mb-2" style={MONO}>
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="font-medium text-foreground mb-2">{d.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{d.body}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-16">
                <figure>
                  <AppWindow>
                    <img src={uiVenues} alt={c.venuesCaption} className="w-full h-auto block" loading="lazy" />
                  </AppWindow>
                  <figcaption className="text-sm text-muted-foreground mt-3">{c.venuesCaption}</figcaption>
                </figure>
                <figure>
                  <AppWindow>
                    <img src={uiTutorial} alt={c.tutorialCaption} className="w-full h-auto block" loading="lazy" />
                  </AppWindow>
                  <figcaption className="text-sm text-muted-foreground mt-3">{c.tutorialCaption}</figcaption>
                </figure>
              </div>

              <div className="grid lg:grid-cols-5 gap-10 items-center">
                <div className="lg:col-span-2">
                  <h3 className="text-xl font-semibold text-primary mb-4">{c.phoneTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed">{c.phoneBody}</p>
                </div>
                <div className="lg:col-span-3 grid grid-cols-3 gap-3 sm:gap-5">
                  {[uiPhoneReasoning, uiPhoneControls, uiPhoneNav].map((src, i) => (
                    <figure key={src}>
                      <div className="rounded-[1.4rem] sm:rounded-[2rem] bg-black p-1 sm:p-1.5 shadow-xl ring-1 ring-border">
                        <img
                          src={src}
                          alt={c.phoneCaptions[i]}
                          className="w-full h-auto block rounded-[1.1rem] sm:rounded-[1.6rem]"
                          loading="lazy"
                        />
                      </div>
                      <figcaption className="text-xs text-muted-foreground mt-3 text-center">
                        {c.phoneCaptions[i]}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Enclosure ─────────────────────────────────────────────── */}
            <div className="mb-24">
              <div className="max-w-4xl mx-auto">
                <SectionEyebrow index="02" label="CAD" />
                <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
                  <Box className="w-8 h-8 text-accent" />
                  {c.cadTitle}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-10">{c.cadIntro}</p>
              </div>

              <figure className="mb-6">
                <div className="rounded-xl overflow-hidden border border-border" style={{ backgroundColor: PAPER }}>
                  <img src={edgeEnclosure} alt={c.heroCaption} className="w-full h-auto object-contain" loading="lazy" />
                </div>
                <figcaption className="text-sm text-muted-foreground mt-3">{c.heroCaption}</figcaption>
              </figure>

              <StatStrip
                stats={c.cadStats.map((s) => ({ value: s.value, unit: s.unit, label: s.label }))}
                className="my-12"
              />

              {/* Exploded view beside its parts list, on one paper sheet */}
              <div className="rounded-xl border border-border overflow-hidden mb-6" style={{ backgroundColor: PAPER, color: INK }}>
                <div className="h-1.5 w-full" style={{ backgroundColor: RUST }} />
                <div className="grid lg:grid-cols-5">
                  <div className="lg:col-span-3 p-4 md:p-6 flex items-center justify-center">
                    <img src={cadExploded} alt={c.explodedCaption} className="w-full max-w-xl h-auto" loading="lazy" />
                  </div>
                  <div className="lg:col-span-2 p-6 md:p-8 lg:border-l" style={{ borderColor: "rgba(10, 11, 13, 0.12)" }}>
                    <p className="text-xs uppercase tracking-widest mb-5" style={{ ...MONO, color: INK_SOFT }}>
                      {c.explodedTitle}
                    </p>
                    <table className="w-full text-sm">
                      <thead>
                        <tr style={{ color: INK_SOFT }}>
                          {c.partsHeader.map((h) => (
                            <th key={h} className="text-left font-medium text-xs uppercase tracking-wider pb-3 pr-3" style={MONO}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {c.parts.map((p, i) => (
                          <tr key={p.name} style={{ borderTop: "1px solid rgba(10, 11, 13, 0.12)" }}>
                            <td className="py-2.5 pr-3 align-top">
                              <span
                                className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold"
                                style={{ ...MONO, border: `1.4px solid ${INK}` }}
                              >
                                {i + 1}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 align-top font-medium">{p.name}</td>
                            <td className="py-2.5 align-top" style={{ color: INK_SOFT }}>{p.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-16">{c.explodedCaption}</p>

              <figure>
                <div className="rounded-xl overflow-hidden border border-border" style={{ backgroundColor: PAPER }}>
                  <img src={cadDrawing} alt={c.drawingCaption} className="w-full h-auto block" loading="lazy" />
                </div>
                <figcaption className="text-sm text-muted-foreground mt-3">
                  <span className="font-medium text-foreground">{c.drawingTitle}.</span> {c.drawingCaption}
                </figcaption>
              </figure>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Key Contributions */}
              <div className="mb-16">
                <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
                  <Rocket className="w-8 h-8 text-accent" />
                  {t("common.keyContributions")}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {c.contributions.map((item) => (
                    <div key={item} className="flex items-start gap-3 p-4 rounded-lg bg-secondary/30 border border-border">
                      <span className="text-accent font-bold">▸</span>
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-16">
                <h3 className="text-xl font-semibold text-primary mb-4">{t("common.technologiesTools")}</h3>
                <div className="flex flex-wrap gap-2">
                  {c.tools.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-sm px-4 py-2">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Reflection */}
              <div className="p-8 rounded-xl bg-primary/5 border border-primary/20 mb-10">
                <h3 className="text-xl font-semibold text-primary mb-4">{t("common.reflection")}</h3>
                <p className="text-muted-foreground leading-relaxed">{c.reflection}</p>
              </div>

              <Link
                to="/projects/auditorium-ai"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                {c.experienceLink}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

/** Small numbered kicker above each half of the page: "01 — UI", "02 — CAD". */
const SectionEyebrow = ({ index, label }: { index: string; label: string }) => (
  <p className="text-xs uppercase tracking-[0.25em] text-accent mb-3" style={MONO}>
    {index} — {label}
  </p>
);

// gap-px over a border-coloured ground draws the dividers, so they stay correct
// however the grid wraps.
const StatStrip = ({
  stats,
  className = "",
}: {
  stats: { value: string; unit?: string; label: string }[];
  className?: string;
}) => (
  <div
    className={`grid gap-px bg-border rounded-xl border border-border overflow-hidden ${
      stats.length === 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1 sm:grid-cols-3"
    } ${className}`}
  >
    {stats.map((s) => (
      <div key={s.label} className="p-5 bg-background">
        <p className="text-2xl md:text-3xl font-semibold text-primary tabular-nums" style={MONO}>
          {s.value}
          {s.unit ? <span className="text-base text-muted-foreground ml-1">{s.unit}</span> : null}
        </p>
        <p className="text-xs text-muted-foreground mt-1 leading-snug">{s.label}</p>
      </div>
    ))}
  </div>
);

/** Minimal window chrome so dashboard screenshots read as an app, not a photo. */
const AppWindow = ({ children }: { children: ReactNode }) => (
  <div className="rounded-xl overflow-hidden border border-border shadow-2xl bg-[#0b0c10]">
    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10">
      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
    </div>
    {children}
  </div>
);

export default AuditoriumDesignProject;
