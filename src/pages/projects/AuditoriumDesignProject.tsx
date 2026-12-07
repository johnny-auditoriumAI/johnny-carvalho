import { ArrowLeft, ArrowRight, Box, Lightbulb, MonitorSmartphone, Rocket } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import AuditoriumMark from "@/components/AuditoriumMark";
import uiControlDark from "@/assets/projects/auditorium-ui-control-dark.webp";
import uiControlLight from "@/assets/projects/auditorium-ui-control-light.webp";
import uiHome from "@/assets/projects/auditorium-ui-home.webp";
import uiIcons from "@/assets/projects/auditorium-ui-icons.webp";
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
        "Auditorium AI listens to a venue's music and drives its DMX lighting rig automatically. An operator still needs to see what the system is doing and step in when the room calls for it, and the hardware has to be set up by people who are not lighting technicians. During my summer as Lead Design Engineer I worked on both ends of that: the operator dashboard and the brand it wears, and the CAD for the box it runs on.",
      uiTitle: "The Operator Console",
      uiIntro:
        "I worked on the dashboard's frontend in two passes, 71 commits in all, pairing with an AI coding assistant for implementation. From June 2 to 13 I made the existing screen legible under pressure. Then I designed the V2 “Quiet Revision” brand and its icon set, and between June 26 and July 5 rolled them out across every surface of the app. Everything below is the current build, shown with demo data.",
      uiStats: [
        { value: "71", label: "frontend commits, June–July 2026" },
        { value: "59", label: "icons I designed, no generic ones left" },
        { value: "2", label: "themes, light and dark" },
        { value: "1", label: "accent colour: rust" },
      ],
      shotLabel: "Control Manager",
      themeLabel: "Dashboard theme",
      themeNames: ["Dark", "Light"] as [string, string],
      uiMainCaption:
        "Control Manager in the current build, shown with demo data: the live rig in the centre, the system's reasoning and operator instructions beneath it, overrides and presets in the right rail. Switch the theme to see both.",
      groundwork: {
        label: "June 2–13",
        title: "Groundwork",
        body: "The first pass made the existing screen readable for someone glancing at it in a dark room, mid-set.",
        items: [
          "About fourteen near-duplicate dark greys collapsed into three surface tokens",
          "One shared button system with consistent hover, focus and disabled states",
          "The stage viewer redrawn by fixture role, with pan and zoom",
          "Panels renamed to plain Reasoning and Instructions, and the “AI Hub” label dropped",
        ],
      },
      rollout: {
        label: "June 26 – July 5",
        title: "The V2 brand",
        body: "I designed the V2 brand, then shipped it from a single tab to the whole app.",
      },
      decisions: [
        {
          title: "One brand on every surface",
          body: "I launched the brand on the Home tab first, then rolled it across the app: sidebar and top bar, Control Manager, Venue Manager, boot screens, billing and settings, and the rig canvas, all on one token set. The old purple gradients were purged.",
        },
        {
          title: "Two typefaces, one job each",
          body: "Inter for everything read, JetBrains Mono for numbers and technical labels: BPM, DMX channels, intensity. Both are self-hosted, because the venue PC may be offline.",
        },
        {
          title: "Light and dark, the operator's choice",
          body: "A theme toggle in the sidebar footer. In light, the stage turns to paper, but fixture colours stay untouched because they are live DMX data, and near-white fixtures get a contour so they don't disappear.",
        },
        {
          title: "Rust carries the emphasis",
          body: "Gradient action buttons were flattened to solid fills. The audio visualiser became 24 flat rust bars, one per band of the planned spectrum payload, with amplitude read through height and opacity.",
        },
        {
          title: "An icon set of my own",
          body: "I drew 59 icons in Figma on one contract (24 px grid, 2 px stroke, squared terminals, circles only where the subject is round), then mirrored them into code and wired them through every screen. The only inline SVGs left are the logo and the rig's fixture shapes, which are data, not chrome.",
        },
        {
          title: "Shape carries meaning",
          body: "Static status tags use a square marker. The round, pulsing dot is reserved for LIVE, so a red status tag can't be mistaken for the live indicator.",
        },
      ],
      iconsCaption: "The icon set I designed, as it ships: 59 icons rendered from the dashboard's source. The live indicator carries the set's only rust accent.",
      homeTitle: "The box on the home screen",
      homeBody:
        "The dashboard opens on the edge box itself. The Home tab renders the enclosure in 3D in the browser: it leans toward the cursor, sits on a contact shadow, and its status LED blinks while a show is live. It is the same model as the CAD in the next section, so the first thing an operator sees is the hardware sitting in their booth.",
      homeCaption: "Home tab in the current build, dark theme, with demo data.",
      venuesCaption: "Venue Manager in the light theme: the fixture patch, with DMX start channel and footprint in tabular mono, and square status markers.",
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
        "71 frontend commits on the operator dashboard",
        "V2 brand design and app-wide rollout, light and dark",
        "59-icon set designed in Figma, replacing every generic icon",
        "3D edge-box Home tab with a live status LED",
        "Three-level surface ramp replacing ~14 greys",
        "Stage viewer redesign with pan and zoom",
        "Phone navigation and swipeable control bar",
        "Enclosure design in Fusion 360",
        "Component packaging and panel layout",
        "3D-printed body and lid",
      ],
      tools: ["Figma", "Fusion 360", "3D Printing", "React", "TypeScript", "CSS", "p5.js (WebGL)", "Responsive Design", "Interaction Design", "Git"],
      reflection:
        "Working on the screen and the box in the same summer made the overlap obvious: both are interfaces for someone with their hands full in a dark room. On the dashboard, most of the gains came from taking things away: fourteen greys down to three, gradients flattened to one rust accent, generic icons replaced by a set I drew for the brand. On the enclosure the pressure ran the other way, fitting everything the software needs into one printed shell with every connector reachable from outside. The two met on the Home tab, where the box is the first thing the operator sees. In both cases the job was the same: decide what the operator should never have to think about.",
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
        "A Auditorium AI ouve a música de um local e controla automaticamente seu rig de iluminação DMX. Mesmo assim, o operador precisa ver o que o sistema está fazendo e intervir quando o público pede, e o hardware precisa ser instalado por pessoas que não são técnicos de iluminação. Durante meu verão como Engenheiro de Design Líder trabalhei nas duas pontas: o painel do operador e a marca que ele veste, e o CAD da caixa em que ele roda.",
      uiTitle: "O Console do Operador",
      uiIntro:
        "Trabalhei no frontend do painel em duas etapas, 71 commits no total, com um assistente de programação com IA na implementação. De 2 a 13 de junho tornei a tela existente legível sob pressão. Depois projetei a marca V2 “Quiet Revision” e seu conjunto de ícones, e entre 26 de junho e 5 de julho levei os dois para todas as superfícies do app. Tudo o que aparece abaixo é a versão atual, com dados de demonstração.",
      uiStats: [
        { value: "71", label: "commits no frontend, junho e julho de 2026" },
        { value: "59", label: "ícones que projetei, nenhum genérico restante" },
        { value: "2", label: "temas, claro e escuro" },
        { value: "1", label: "cor de destaque: rust" },
      ],
      shotLabel: "Control Manager",
      themeLabel: "Tema do painel",
      themeNames: ["Escuro", "Claro"] as [string, string],
      uiMainCaption:
        "Control Manager na versão atual, com dados de demonstração: o rig ao vivo no centro, o raciocínio do sistema e as instruções do operador abaixo, controles e presets na coluna da direita. Alterne o tema para ver os dois.",
      groundwork: {
        label: "2–13 de junho",
        title: "A base",
        body: "A primeira etapa tornou a tela existente legível para quem olha de relance numa sala escura, no meio do set.",
        items: [
          "Cerca de quatorze cinzas escuros quase idênticos viraram três tokens de superfície",
          "Um sistema de botões compartilhado, com estados consistentes de hover, foco e desabilitado",
          "O visualizador do palco redesenhado pela função de cada refletor, com pan e zoom",
          "Painéis com nomes simples, Reasoning e Instructions, e o rótulo “AI Hub” removido",
        ],
      },
      rollout: {
        label: "26 de junho – 5 de julho",
        title: "A marca V2",
        body: "Projetei a marca V2 e depois a levei de uma única aba para o app inteiro.",
      },
      decisions: [
        {
          title: "Uma marca em todas as superfícies",
          body: "Lancei a marca primeiro na aba Home e depois no app inteiro: barras lateral e superior, Control Manager, Venue Manager, telas de inicialização, cobrança e configurações, e o canvas do rig, tudo sobre um único conjunto de tokens. Os antigos gradientes roxos saíram.",
        },
        {
          title: "Duas fontes, cada uma com uma função",
          body: "Inter para todo o texto de leitura, JetBrains Mono para números e rótulos técnicos: BPM, canais DMX, intensidade. As duas ficam hospedadas localmente, porque o PC do local pode estar offline.",
        },
        {
          title: "Claro e escuro, à escolha do operador",
          body: "Um seletor de tema no rodapé da barra lateral. No tema claro o palco vira papel, mas as cores dos refletores não mudam, porque são dados DMX ao vivo, e refletores quase brancos ganham um contorno para não sumirem.",
        },
        {
          title: "O rust carrega a ênfase",
          body: "Os botões de ação com gradiente viraram cores sólidas. O visualizador de áudio virou 24 barras rust retas, uma por banda do espectro planejado, com a amplitude lida pela altura e pela opacidade.",
        },
        {
          title: "Ícones próprios",
          body: "Desenhei 59 ícones no Figma sobre um mesmo contrato (grade de 24 px, traço de 2 px, terminais retos, círculos só quando o objeto é redondo), depois os espelhei no código e apliquei em todas as telas. Os únicos SVGs inline que restaram são o logo e as formas dos refletores no rig, que são dados, não interface.",
        },
        {
          title: "A forma carrega significado",
          body: "Tags de status estáticas usam um marcador quadrado. O ponto redondo pulsante fica reservado para LIVE, para que uma tag vermelha não seja confundida com o indicador ao vivo.",
        },
      ],
      iconsCaption: "O conjunto de ícones que projetei, como é entregue: 59 ícones renderizados a partir do código do painel. O indicador ao vivo tem o único detalhe rust do conjunto.",
      homeTitle: "A caixa na tela inicial",
      homeBody:
        "O painel abre na própria edge box. A aba Home renderiza o invólucro em 3D no navegador: ele se inclina na direção do cursor, apoia-se numa sombra de contato, e o LED de status pisca enquanto um show está ao vivo. É o mesmo modelo do CAD na próxima seção, então a primeira coisa que o operador vê é o hardware que está na cabine dele.",
      homeCaption: "Aba Home na versão atual, tema escuro, com dados de demonstração.",
      venuesCaption: "Venue Manager no tema claro: o patch de refletores, com canal DMX inicial e número de canais em fonte mono tabular, e marcadores de status quadrados.",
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
        "71 commits no frontend do painel do operador",
        "Design da marca V2 e implantação no app inteiro, clara e escura",
        "Conjunto de 59 ícones desenhado no Figma, substituindo todos os genéricos",
        "Aba Home com a edge box em 3D e LED de status ao vivo",
        "Escala de três superfícies substituindo ~14 cinzas",
        "Redesign do visualizador do palco com pan e zoom",
        "Navegação no celular e barra de controles com deslize",
        "Projeto do invólucro no Fusion 360",
        "Acomodação dos componentes e layout dos painéis",
        "Corpo e tampa impressos em 3D",
      ],
      tools: ["Figma", "Fusion 360", "Impressão 3D", "React", "TypeScript", "CSS", "p5.js (WebGL)", "Design Responsivo", "Design de Interação", "Git"],
      reflection:
        "Trabalhar na tela e na caixa no mesmo verão deixou a sobreposição evidente: as duas são interfaces para alguém com as mãos ocupadas numa sala escura. No painel, a maior parte dos ganhos veio de tirar coisas: quatorze cinzas viraram três, gradientes viraram um único destaque rust, ícones genéricos viraram um conjunto que desenhei para a marca. No invólucro a pressão foi no sentido contrário, encaixar tudo o que o software precisa numa única carcaça impressa com todos os conectores acessíveis por fora. Os dois se encontraram na aba Home, onde a caixa é a primeira coisa que o operador vê. Nos dois casos o trabalho foi o mesmo: decidir no que o operador nunca deveria precisar pensar.",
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

              <figure className="mt-10 mb-20">
                <ThemedShot
                  dark={uiControlDark}
                  light={uiControlLight}
                  alt={c.uiMainCaption}
                  label={c.shotLabel}
                  groupLabel={c.themeLabel}
                  names={c.themeNames}
                />
                <figcaption className="text-sm text-muted-foreground mt-3 max-w-4xl">{c.uiMainCaption}</figcaption>
              </figure>

              {/* Pass 1: the June groundwork the rebrand was built on */}
              <div className="grid lg:grid-cols-3 gap-6 lg:gap-10 mb-16">
                <PassHeading label={c.groundwork.label} title={c.groundwork.title} body={c.groundwork.body} />
                <ul className="lg:col-span-2 grid sm:grid-cols-2 gap-3">
                  {c.groundwork.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 p-4 rounded-lg border border-border text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 flex-shrink-0 bg-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pass 2: the V2 brand rollout */}
              <div className="max-w-2xl mb-6">
                <PassHeading label={c.rollout.label} title={c.rollout.title} body={c.rollout.body} />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {c.decisions.map((d, i) => (
                  <div key={d.title} className="p-5 rounded-lg bg-secondary/20 border border-border">
                    <p className="text-xs text-primary/70 dark:text-accent mb-2" style={MONO}>
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="font-medium text-foreground mb-2">{d.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{d.body}</p>
                  </div>
                ))}
              </div>

              <figure className="mb-20">
                <div className="rounded-xl overflow-hidden border border-border p-4 md:p-6" style={{ backgroundColor: PAPER }}>
                  <img src={uiIcons} alt={c.iconsCaption} className="w-full h-auto block" loading="lazy" />
                </div>
                <figcaption className="text-sm text-muted-foreground mt-3">{c.iconsCaption}</figcaption>
              </figure>

              {/* Home tab: where the UI and the CAD meet */}
              <div className="grid lg:grid-cols-5 gap-8 lg:gap-10 items-center mb-20">
                <div className="lg:col-span-2">
                  <h3 className="text-xl font-semibold text-primary mb-4">{c.homeTitle}</h3>
                  <p className="text-muted-foreground leading-relaxed">{c.homeBody}</p>
                </div>
                <figure className="lg:col-span-3">
                  <AppWindow>
                    <img src={uiHome} alt={c.homeCaption} className="w-full h-auto block" loading="lazy" />
                  </AppWindow>
                  <figcaption className="text-sm text-muted-foreground mt-3">{c.homeCaption}</figcaption>
                </figure>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-16">
                <figure>
                  <AppWindow light>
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
  <p className="text-xs uppercase tracking-[0.25em] text-primary/70 dark:text-accent mb-3" style={MONO}>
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

/** Mono date kicker + title + one line, heading each of the two UI passes. */
const PassHeading = ({ label, title, body }: { label: string; title: string; body: string }) => (
  <div>
    <p className="text-xs uppercase tracking-[0.2em] text-primary/70 dark:text-accent mb-2" style={MONO}>
      {label}
    </p>
    <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{body}</p>
  </div>
);

/** Minimal window chrome so dashboard screenshots read as an app, not a photo.
 *  `light` matches the chrome to a light-theme screenshot. */
const AppWindow = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <div
    className={`rounded-xl overflow-hidden border border-border shadow-2xl transition-colors duration-300 ${
      light ? "bg-[#F4F1EC]" : "bg-[#0b0b0c]"
    }`}
  >
    <div className={`flex items-center gap-1.5 px-3 py-2 border-b ${light ? "border-black/10" : "border-white/10"}`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={`w-2.5 h-2.5 rounded-full ${light ? "bg-black/15" : "bg-white/20"}`} />
      ))}
    </div>
    {children}
  </div>
);

/** One screenshot per dashboard theme, stacked in a single grid cell and
 *  cross-faded, so switching never shifts the layout. */
const ThemedShot = ({
  dark,
  light,
  alt,
  label,
  groupLabel,
  names,
}: {
  dark: string;
  light: string;
  alt: string;
  label: string;
  groupLabel: string;
  names: [string, string];
}) => {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const shots = [
    { key: "dark" as const, src: dark },
    { key: "light" as const, src: light },
  ];
  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-3">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground" style={MONO}>
          {label}
        </p>
        <div role="group" aria-label={groupLabel} className="inline-flex rounded-full border border-border p-0.5">
          {shots.map((s, i) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={theme === s.key}
              onClick={() => setTheme(s.key)}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                theme === s.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              style={MONO}
            >
              {names[i]}
            </button>
          ))}
        </div>
      </div>
      <AppWindow light={theme === "light"}>
        <div className="grid">
          {shots.map((s) => (
            <img
              key={s.key}
              src={s.src}
              alt={theme === s.key ? alt : ""}
              aria-hidden={theme !== s.key}
              className={`[grid-area:1/1] w-full h-auto block transition-opacity duration-300 ${
                theme === s.key ? "opacity-100" : "opacity-0"
              }`}
              loading="lazy"
            />
          ))}
        </div>
      </AppWindow>
    </div>
  );
};

export default AuditoriumDesignProject;
