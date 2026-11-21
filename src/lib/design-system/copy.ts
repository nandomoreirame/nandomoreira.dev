import type { Locale } from '../i18n/locale';

/**
 * Every visible string of /design-system and /en/design-system. The two
 * languages share one shape, held by tests/design-system-page/copy.test.ts;
 * the English page is also scanned for Portuguese leftovers.
 */

export type SpecimenName =
  | 'Button'
  | 'Card'
  | 'TerminalWindow'
  | 'CodeBlock'
  | 'CopyButton'
  | 'TechBadge'
  | 'StatusDot'
  | 'StatItem'
  | 'Alert'
  | 'EmptyState'
  | 'ListRow'
  | 'SectionHeader'
  | 'SectionRule'
  | 'UpdatedAt'
  | 'Prose';

interface Specimen {
  description: string;
  notes: string[];
}

export interface DesignSystemCopy {
  page: { title: string; description: string; heading: string; lead: string };
  toc: {
    colors: string;
    spacing: string;
    radius: string;
    elevation: string;
    motion: string;
    layout: string;
    families: string;
    scale: string;
  };
  tokens: {
    intro: string;
    colors: {
      title: string;
      intro: string;
      roles: Record<string, string>;
      /** Joins the two ratios and the token they are measured on. */
      on: string;
      footnote: string;
    };
    spacing: { title: string; intro: string; uses: Record<string, string> };
    radius: { title: string; intro: string; uses: Record<string, string> };
    elevation: {
      title: string;
      intro: string;
      level: string;
      layers: { name: string; rule: string }[];
      uses: Record<string, string>;
    };
    motion: { title: string; intro: string; uses: Record<string, string>; easing: string };
    layout: { title: string; intro: string; uses: Record<string, string> };
  };
  components: {
    intro: string;
    specimens: Record<SpecimenName, Specimen>;
    demo: {
      button: { primary: string; secondary: string; ghost: string; arrow: string; disabled: string };
      card: { plainTitle: string; plainText: string; interactiveTitle: string; interactiveText: string };
      terminalReply: string;
      copyLabel: string;
      stat: { value: string; label: string; context: string };
      alert: { title: string; body: string };
      empty: { title: string; description: string };
      listRow: { title: string; summary: string };
      sectionHeader: { plain: string; plainDescription: string; accent: string; numbered: string };
      prose: {
        heading: string;
        before: string;
        after: string;
        linkLead: string;
        linkText: string;
        items: string[];
        quote: string;
      };
    };
  };
  icons: {
    intro: string;
    sets: Record<'lucide' | 'simple-icons', { title: string; description: string }>;
  };
  typography: {
    intro: string;
    families: {
      title: string;
      weights: string;
      items: Record<'serif' | 'sans' | 'mono', { weights: string; job: string }>;
    };
    scale: { title: string; intro: string };
    specimens: Record<string, { use: string; sample: string }>;
    codeInline: { before: string; after: string };
  };
}

const PT: DesignSystemCopy = {
  page: {
    title: 'Design system',
    description:
      'Terminal Noir, o design system deste site: tokens de cor, espaçamento, raio, elevação e movimento, os componentes, os ícones e a tipografia.',
    heading: 'Terminal Noir, peça por peça',
    lead: 'Superfícies frias em degraus de luminância, um único acento âmbar, títulos em serifa editorial e uma voz monoespaçada para a máquina. Tudo aqui sai do código que serve o site.',
  },
  toc: {
    colors: 'Cores',
    spacing: 'Espaçamento',
    radius: 'Raios e bordas',
    elevation: 'Elevação e sombras',
    motion: 'Movimento',
    layout: 'Larguras e quebras',
    families: 'Famílias',
    scale: 'Escala',
  },
  tokens: {
    intro:
      'Os valores abaixo são lidos do src/styles/global.css no build: o que aparece aqui é o que o navegador pinta. Nenhum componente usa cor ou medida fora desta escala.',
    colors: {
      title: 'Cores',
      intro:
        'Terminal Noir: superfícies frias separadas por degraus de luminância e um único acento âmbar. Noir é o padrão; Paper entra pelo sistema ou pelo botão de tema. A razão de contraste é medida contra o token indicado, nos dois temas.',
      roles: {
        background: 'Fundo da página.',
        surface: 'Cards e painéis (camada 1).',
        'surface-elevated': 'Popovers, diálogos e elementos flutuantes (camada 2).',
        border: 'Fio decorativo. Nunca o único limite de um alvo interativo.',
        'border-strong': 'Contorno de campo, de alvo interativo e de hover.',
        selection: 'Fundo da seleção de texto.',
        foreground: 'Texto primário.',
        'muted-foreground': 'Texto secundário e metadados. Nada mais escuro que ele vira texto.',
        primary: 'Acento: CTA, link, comando e anel de foco. Nunca decoração.',
        'primary-foreground': 'Texto sobre o acento.',
        success: 'Disponível, build passando.',
        whatsapp: 'Só o botão flutuante do WhatsApp.',
        'whatsapp-foreground': 'Ícone sobre o botão do WhatsApp.',
        warning: 'Aviso, projeto arquivado.',
        destructive: 'Erro de formulário, estado de falha.',
      },
      on: 'sobre',
      footnote:
        'Texto passa de 4,5:1 sobre background, surface e surface-elevated nos dois temas. O border reprova de propósito: é separador, e contorno que precisa ser percebido usa border-strong ou primary. Nenhuma informação depende só da cor.',
    },
    spacing: {
      title: 'Espaçamento',
      intro:
        'Grupos apertados, separação generosa. Valor fora da escala é a causa mais comum de um site parecer inacabado.',
      uses: {
        xs: 'Entre ícone e rótulo.',
        sm: 'Interno de badge e de botão.',
        md: 'Padding padrão de componente.',
        paragraph: 'Entre parágrafos do Prose.',
        lg: 'Padding de card, entre blocos próximos.',
        xl: 'Entre blocos dentro de uma seção.',
        '2xl': 'Entre seções no celular.',
        '3xl': 'Entre seções no desktop.',
        'hero-top': 'Respiro acima do texto do hero no desktop.',
        'hero-bottom': 'Respiro abaixo do texto do hero no desktop.',
      },
    },
    radius: {
      title: 'Raios e bordas',
      intro: 'Borda de 1px em tudo; 2px só no anel de foco. Nada de botão em pílula.',
      uses: {
        sm: 'Badge, tag de tecnologia, chip e kbd.',
        md: 'Botão, campo, card.',
        lg: 'Painel, bloco de código, janela de terminal.',
        full: 'Avatar e ponto de status. Nunca botão.',
      },
    },
    elevation: {
      title: 'Elevação e sombras',
      intro:
        'Profundidade vem de degraus de luminância e do fio, nunca de sombra sobre a página. Modal é o nível 2 com um fundo escurecido por trás.',
      level: 'Nível',
      layers: [
        { name: 'Página', rule: 'background, sem borda' },
        { name: 'Card, painel', rule: 'surface + fio border' },
        { name: 'Popover, paleta', rule: 'surface-elevated + border-strong' },
      ],
      uses: {
        glow: 'Halo âmbar no hover do botão primário. O único brilho do sistema.',
        window: 'Só sob as janelas empilhadas do hero de vendas. A única sombra projetada.',
      },
    },
    motion: {
      title: 'Movimento',
      intro:
        'Três durações e uma curva. Só transform, opacity e cor animam. Com prefers-reduced-motion, o movimento para e a mudança de estado fica.',
      uses: {
        fast: 'Hover e troca de cor.',
        base: 'Entrada de elemento e revelação.',
        slow: 'Transição de página, entrada dos blocos e sublinhado do menu.',
      },
      easing: 'Saída exponencial para toda transição.',
    },
    layout: {
      title: 'Larguras e pontos de quebra',
      intro:
        'Mobile-first, sem rolagem horizontal a partir de 320px. Quebras em 640, 1024 e 1280px; a trava horizontal é overflow-x: clip, para o cabeçalho fixo continuar funcionando.',
      uses: {
        page: 'Coluna da página, alinhada à moldura.',
        frame: 'Cabeçalho e rodapé.',
        list: 'Coluna central das listas: blog, arquivo, listas da home.',
        measure: 'Medida de leitura das páginas de venda.',
        narrow: 'Coluna estreita das páginas de venda.',
        sheet: 'Folha do currículo.',
      },
    },
  },
  components: {
    intro:
      'Componentes próprios em Astro, sem biblioteca de UI e sem ilha de cliente. Cada um abaixo é renderizado de verdade, com as mesmas props que as páginas usam.',
    specimens: {
      Button: {
        description: 'Ação. Vira link com href e botão sem ele. Alvo mínimo de 44px e anel de foco âmbar.',
        notes: [
          'primary: um por dobra; no hover acende o halo glow, o único brilho do sistema.',
          'secondary: surface com border-strong; o contorno vira âmbar no hover.',
          'ghost: só texto; ganha surface-elevated e texto âmbar no hover.',
          'arrow põe uma seta que avança no hover; disabled baixa a opacidade para 60%.',
        ],
      },
      Card: {
        description:
          'Camada 1: surface delimitada pelo fio. O interativo sobe o fio para border-strong no hover, sem sombra.',
        notes: [
          'window acrescenta a sombra das janelas empilhadas, só no hero de vendas.',
          'Card dentro de card não existe.',
        ],
      },
      TerminalWindow: {
        description:
          'Camada 2: uma janela rebaixada no fundo, com barra de título e slot de ações. Carrega o brief para agentes em /contato.',
        notes: [],
      },
      CodeBlock: {
        description:
          'Endpoint ou payload de exemplo, com o rótulo da linguagem. Os blocos dos posts vêm do Shiki com o tema Terminal Noir.',
        notes: [],
      },
      CopyButton: {
        description:
          'Copia o texto de um elemento pelo id. Funciona pelo script do SiteControls; sem JavaScript, o texto continua selecionável.',
        notes: [
          'iconOnly: quadrado de 44px com o rótulo só para leitor de tela.',
          'compact: 32px de altura, para barras de ferramenta.',
        ],
      },
      TechBadge: {
        description: 'Tecnologia de um case. Ícone da marca quando existe, sempre com o nome escrito.',
        notes: [],
      },
      StatusDot: {
        description:
          'Ponto de disponibilidade, na marca do cabeçalho e nas pills. A cor segue o status e só pulsa enquanto está aberto; o texto ao lado diz o status.',
        notes: [],
      },
      StatItem: {
        description: 'Um número da trajetória. Lança erro sem rótulo e contexto: número solto engana.',
        notes: [],
      },
      Alert: {
        description:
          'Confirmação depois de uma ação, como o envio do formulário. O título diz o que aconteceu; a cor nunca carrega isso sozinha.',
        notes: [],
      },
      EmptyState: {
        description:
          'Lista sem itens ou resultado de uma ação sem conteúdo para mostrar. Ícone, título e o próximo passo.',
        notes: [],
      },
      ListRow: {
        description: 'Linha de lista da home: a linha inteira é o link, com data, até três marcadores e uma seta.',
        notes: [],
      },
      SectionHeader: {
        description:
          'Título de seção. Padrão em mono com fio embaixo; accent para a home; step numera quando a ordem importa.',
        notes: [],
      },
      SectionRule: {
        description: 'Fio de ponta a ponta entre as seções da home. Decorativo: cada seção já tem o próprio título.',
        notes: [],
      },
      UpdatedAt: {
        description: 'Faixa de data das páginas que mudam com o tempo: Setup, Agora e Privacidade.',
        notes: [],
      },
      Prose: {
        description: 'Corpo de texto longo: Inter 18px/1.7, medida de 68ch e títulos em Newsreader.',
        notes: [],
      },
    },
    demo: {
      button: {
        primary: 'Primário',
        secondary: 'Secundário',
        ghost: 'Ghost',
        arrow: 'Com seta',
        disabled: 'Desabilitado',
      },
      card: {
        plainTitle: 'Padrão',
        plainText: 'Superfície estática para agrupar conteúdo.',
        interactiveTitle: 'Interativo',
        interactiveText: 'Passe o ponteiro: o fio sobe para border-strong.',
      },
      terminalReply: '"Briefing recebido."',
      copyLabel: 'Copiar a URL do MCP',
      stat: {
        value: '30 min',
        label: 'para preparar uma base de dados',
        context: 'Eram cerca de cinco dias, na esteira de financiamento imobiliário que sustentei na Liquid AI.',
      },
      alert: { title: 'Mensagem enviada.', body: 'Respondo pelo e-mail que você informou.' },
      empty: {
        title: 'Confira seu e-mail',
        description: 'Enviei um link de confirmação. A inscrição só vale depois do clique.',
      },
      listRow: { title: 'Portfólio', summary: 'Cases com problema, decisão técnica e resultado.' },
      sectionHeader: {
        plain: 'Padrão',
        plainDescription: 'Mono, caixa alta, com o fio decorativo embaixo.',
        accent: 'Accent',
        numbered: 'Numerado',
      },
      prose: {
        heading: 'Por que uma camada única',
        before: 'Só a camada de acesso chama',
        after: '. Sem essa regra, a primeira página com pressa lê direto e as superfícies divergem.',
        linkLead: 'Veja a',
        linkText: 'página Sobre',
        items: [
          'Um teste varre src/ e reprova a chamada fora do lugar.',
          'O agente responde com o mesmo dado que a página mostra.',
        ],
        quote: 'Um portão que nunca falhou não é portão.',
      },
    },
  },
  icons: {
    intro:
      'Todo ícone que o site renderiza, servido pelo astro-icon a partir dos pacotes Iconify instalados. Um teste reprova ícone usado e ausente desta lista, ou listado e sem uso. Ícone decorativo leva aria-hidden; controle só com ícone leva aria-label.',
    sets: {
      lucide: {
        title: 'Interface',
        description:
          'Lucide, traço de contorno, 16 a 20px, herdando a cor do texto por currentColor. Os ícones de serviço ficam em 20px numa caixa de 32px.',
      },
      'simple-icons': {
        title: 'Marcas e tecnologias',
        description:
          'Simple Icons, só para marcas: redes no rodapé e nos contatos, e as tecnologias do TechBadge. Sempre ao lado do nome, nunca sozinhos.',
      },
    },
  },
  typography: {
    intro:
      'Três famílias, uma por trabalho, servidas do próprio site em WOFF2 com font-display: swap e subset latino. Nenhuma requisição a host de fonte externo.',
    families: {
      title: 'Famílias',
      weights: 'Pesos',
      items: {
        serif: {
          weights: '400 a 500, variável, tamanho óptico de 24 a 72',
          job: 'Títulos. Dá peso editorial ao h1 e às seções do texto longo.',
        },
        sans: { weights: '400 a 600, variável', job: 'Corpo e interface. Carrega o texto longo e todo o chrome.' },
        mono: { weights: '400 e 500', job: 'Voz da máquina: navegação, datas, tecnologias, contadores e código.' },
      },
    },
    scale: {
      title: 'Escala',
      intro:
        'Cada tamanho como o site o usa. Título em Newsreader fica em 400 ou 500; o texto corrido fica entre 65 e 75 caracteres por linha; o tracking nunca passa de -0.04em, e só o sobrescrito abre para 0.2em.',
    },
    specimens: {
      hero: { use: 'Título do hero da home e das páginas de venda.', sample: 'Software que chega à produção' },
      display: { use: 'h1 das páginas internas a partir de 640px.', sample: 'Decisões técnicas explicadas' },
      h1: {
        use: 'h1 no celular, título de post e de case, valor do StatItem.',
        sample: 'Um portfólio que agentes leem',
      },
      h2: { use: 'Seção de texto longo (Prose).', sample: 'Por que Astro em modo servidor' },
      h3: { use: 'Subseção, título de card, lead do PageHeader.', sample: 'Fonte única de verdade' },
      lead: {
        use: 'Parágrafo de abertura sob um título de hero.',
        sample: 'Construo o produto, a esteira de dados e o padrão de engenharia que fazem a IA entregar resultado.',
      },
      prose: {
        use: 'Corpo de post e de case, sempre dentro do Prose, com medida de 68ch.',
        sample:
          'O corpo de texto longo é sem serifa, 18px com entrelinha 1,7: no fundo escuro, leu melhor que a serifada.',
      },
      body: {
        use: 'Texto de interface, resumos e rótulos de botão.',
        sample: 'Todo case precisa de ao menos um link verificável.',
      },
      small: { use: 'Metadado e legenda.', sample: 'Atualizado com o último build de produção.' },
      caption: { use: 'Rótulo compacto no celular: a pill do hero, o TechBadge.', sample: 'Disponível para projetos' },
      mono: { use: 'Navegação, data, endpoint e código em bloco.', sample: 'POST /api/hire  200 OK' },
      micro: {
        use: 'Marcadores de linha e rótulos de tabela, sempre em caixa alta.',
        sample: 'Astro · Firebase · MCP',
      },
      'code-inline': {
        use: 'Código em linha: 0.875em, segue o tamanho do texto em volta.',
        sample: 'Só a camada de acesso chama getCollection.',
      },
    },
    codeInline: { before: 'Só a camada de acesso chama', after: '.' },
  },
};

const EN: DesignSystemCopy = {
  page: {
    title: 'Design system',
    description:
      'Terminal Noir, the design system of this site: colour, spacing, radius, elevation and motion tokens, the components, the icons and the type.',
    heading: 'Terminal Noir, piece by piece',
    lead: 'Cold surfaces stepped by luminance, one amber accent, editorial serif titles and a monospaced voice for the machine. Everything here comes from the code that serves the site.',
  },
  toc: {
    colors: 'Colours',
    spacing: 'Spacing',
    radius: 'Radii and borders',
    elevation: 'Elevation and shadows',
    motion: 'Motion',
    layout: 'Widths and breakpoints',
    families: 'Families',
    scale: 'Scale',
  },
  tokens: {
    intro:
      'The values below are read from src/styles/global.css at build time: what you see here is what the browser paints. No component uses a colour or a measure outside this scale.',
    colors: {
      title: 'Colours',
      intro:
        'Terminal Noir: cold surfaces separated by luminance steps and a single amber accent. Noir is the default; Paper comes from the system setting or the theme button. Each contrast ratio is measured against the named token, in both themes.',
      roles: {
        background: 'Page ground.',
        surface: 'Cards and panels (layer 1).',
        'surface-elevated': 'Popovers, dialogs and floating elements (layer 2).',
        border: 'Decorative hairline. Never the only edge of an interactive target.',
        'border-strong': 'Outline of fields, interactive targets and hover.',
        selection: 'Text selection background.',
        foreground: 'Primary text.',
        'muted-foreground': 'Secondary text and metadata. Nothing darker becomes text.',
        primary: 'Accent: CTA, link, command and focus ring. Never decoration.',
        'primary-foreground': 'Text on the accent.',
        success: 'Available, build passing.',
        whatsapp: 'Only the floating WhatsApp button.',
        'whatsapp-foreground': 'Icon on the WhatsApp button.',
        warning: 'Caution, archived project.',
        destructive: 'Form error, failure state.',
      },
      on: 'on',
      footnote:
        'Text clears 4.5:1 on background, surface and surface-elevated in both themes. The border fails on purpose: it is a separator, and an outline that must be seen takes border-strong or primary. No information relies on colour alone.',
    },
    spacing: {
      title: 'Spacing',
      intro:
        'Tight groups, generous separation. A value off the scale is the most common reason a site looks unfinished.',
      uses: {
        xs: 'Between an icon and its label.',
        sm: 'Inside badges and buttons.',
        md: 'Default component padding.',
        paragraph: 'Between Prose paragraphs.',
        lg: 'Card padding, between close blocks.',
        xl: 'Between blocks inside a section.',
        '2xl': 'Between sections on phones.',
        '3xl': 'Between sections on desktop.',
        'hero-top': 'Room above the hero text on desktop.',
        'hero-bottom': 'Room below the hero text on desktop.',
      },
    },
    radius: {
      title: 'Radii and borders',
      intro: 'A 1px border everywhere; 2px only on the focus ring. No pill buttons.',
      uses: {
        sm: 'Badge, technology tag, chip and kbd.',
        md: 'Button, field, card.',
        lg: 'Panel, code block, terminal window.',
        full: 'Avatar and status dot. Never a button.',
      },
    },
    elevation: {
      title: 'Elevation and shadows',
      intro:
        'Depth comes from luminance steps and the hairline, never from a shadow on the page. A modal is level 2 with a dimmed backdrop behind it.',
      level: 'Level',
      layers: [
        { name: 'Page', rule: 'background, no border' },
        { name: 'Card, panel', rule: 'surface + border hairline' },
        { name: 'Popover, palette', rule: 'surface-elevated + border-strong' },
      ],
      uses: {
        glow: 'Amber halo on the primary button hover. The only glow in the system.',
        window: 'Only under the stacked windows of the sales hero. The only drop shadow.',
      },
    },
    motion: {
      title: 'Motion',
      intro:
        'Three durations and one curve. Only transform, opacity and colour animate. With prefers-reduced-motion, movement stops and the state change stays.',
      uses: {
        fast: 'Hover and colour change.',
        base: 'Element entrance and reveal.',
        slow: 'Page transition, block entrance and the menu underline.',
      },
      easing: 'Exponential ease-out for every transition.',
    },
    layout: {
      title: 'Widths and breakpoints',
      intro:
        'Mobile-first, no horizontal scroll from 320px. Breakpoints at 640, 1024 and 1280px; the horizontal lock is overflow-x: clip, so the sticky header keeps working.',
      uses: {
        page: 'Page column, aligned to the frame.',
        frame: 'Header and footer.',
        list: 'Centred column for lists: blog, archive, home lists.',
        measure: 'Reading measure on the sales pages.',
        narrow: 'Narrow column on the sales pages.',
        sheet: 'The resume sheet.',
      },
    },
  },
  components: {
    intro:
      'Own components in Astro, with no UI library and no client island. Each one below is really rendered, with the same props the pages pass.',
    specimens: {
      Button: {
        description: 'An action. A link with href, a button without it. 44px minimum target and an amber focus ring.',
        notes: [
          'primary: one per fold; the glow halo lights up on hover, the only glow in the system.',
          'secondary: surface with border-strong; the outline turns amber on hover.',
          'ghost: text only; takes surface-elevated and amber text on hover.',
          'arrow adds an arrow that steps forward on hover; disabled lowers the opacity to 60%.',
        ],
      },
      Card: {
        description:
          'Layer 1: a surface bounded by the hairline. The interactive one lifts the hairline to border-strong on hover, with no shadow.',
        notes: [
          'window adds the stacked-window shadow, only in the sales hero.',
          'A card inside a card does not exist.',
        ],
      },
      TerminalWindow: {
        description:
          'Layer 2: a window recessed into the ground, with a title bar and an actions slot. It holds the agent brief on the contact page.',
        notes: [],
      },
      CodeBlock: {
        description:
          'An example endpoint or payload, labelled with its language. Post code blocks come from Shiki with the Terminal Noir theme.',
        notes: [],
      },
      CopyButton: {
        description:
          'Copies the text of an element by id. Runs on the SiteControls script; without JavaScript, the text stays selectable.',
        notes: [
          'iconOnly: a 44px square, with the label for screen readers only.',
          'compact: 32px high, for toolbars.',
        ],
      },
      TechBadge: {
        description: 'A technology of a case. The brand icon when one exists, always with the name written out.',
        notes: [],
      },
      StatusDot: {
        description:
          'The availability dot, in the header brand and the pills. Its colour follows the status and it pulses only while open; the text beside it states the status.',
        notes: [],
      },
      StatItem: {
        description: 'A career number. It throws without a label and a context: a bare number misleads.',
        notes: [],
      },
      Alert: {
        description:
          'Confirmation after an action, such as sending the form. The title says what happened; colour never carries it alone.',
        notes: [],
      },
      EmptyState: {
        description: 'A list with no items, or an action with nothing to show. Icon, title and the next step.',
        notes: [],
      },
      ListRow: {
        description: 'A home list row: the whole row is the link, with a date, up to three markers and an arrow.',
        notes: [],
      },
      SectionHeader: {
        description:
          'A section title. Mono with a hairline by default; accent for the home; step numbers it when order matters.',
        notes: [],
      },
      SectionRule: {
        description:
          'An edge-to-edge hairline between home sections. Decorative: each section already has its own title.',
        notes: [],
      },
      UpdatedAt: {
        description: 'The date strip on pages that change over time: Setup, Now and Privacy.',
        notes: [],
      },
      Prose: {
        description: 'Long-form body: Inter 18px/1.7, a 68ch measure and Newsreader headings.',
        notes: [],
      },
    },
    demo: {
      button: { primary: 'Primary', secondary: 'Secondary', ghost: 'Ghost', arrow: 'With arrow', disabled: 'Disabled' },
      card: {
        plainTitle: 'Default',
        plainText: 'A static surface that groups content.',
        interactiveTitle: 'Interactive',
        interactiveText: 'Hover it: the hairline lifts to border-strong.',
      },
      terminalReply: '"Brief received."',
      copyLabel: 'Copy the MCP URL',
      stat: {
        value: '30 min',
        label: 'to prepare a data batch',
        context: 'It took about five days, in the real estate financing pipeline I ran at Liquid AI.',
      },
      alert: { title: 'Message sent.', body: 'I will reply to the e-mail address you gave.' },
      empty: {
        title: 'Check your inbox',
        description: 'I sent a confirmation link. The subscription only counts after the click.',
      },
      listRow: { title: 'Portfolio', summary: 'Cases with the problem, the technical decision and the result.' },
      sectionHeader: {
        plain: 'Default',
        plainDescription: 'Mono, uppercase, with the decorative hairline below.',
        accent: 'Accent',
        numbered: 'Numbered',
      },
      prose: {
        heading: 'Why a single layer',
        before: 'Only the access layer calls',
        after: '. Without that rule, the first page in a hurry reads directly and the surfaces drift apart.',
        linkLead: 'See the',
        linkText: 'About page',
        items: [
          'A test scans src/ and fails a call in the wrong place.',
          'The agent answers with the same data the page shows.',
        ],
        quote: 'A gate that never failed is not a gate.',
      },
    },
  },
  icons: {
    intro:
      'Every icon the site renders, served by astro-icon from the installed Iconify packages. A test fails when an icon is used and missing from this list, or listed and unused. A decorative icon takes aria-hidden; an icon-only control takes aria-label.',
    sets: {
      lucide: {
        title: 'Interface',
        description:
          'Lucide, outline stroke, 16 to 20px, inheriting the text colour through currentColor. Service icons sit at 20px in a 32px box.',
      },
      'simple-icons': {
        title: 'Brands and technologies',
        description:
          'Simple Icons, for brands only: networks in the footer and contacts, and the TechBadge technologies. Always next to the name, never alone.',
      },
    },
  },
  typography: {
    intro:
      'Three families, one per job, self-hosted as WOFF2 with font-display: swap and a Latin subset. No request to an external font host.',
    families: {
      title: 'Families',
      weights: 'Weights',
      items: {
        serif: {
          weights: '400 to 500, variable, optical size from 24 to 72',
          job: 'Titles. Gives editorial weight to the h1 and the long-form sections.',
        },
        sans: {
          weights: '400 to 600, variable',
          job: 'Body and interface. Carries long-form text and all the chrome.',
        },
        mono: { weights: '400 and 500', job: 'The machine voice: navigation, dates, technologies, counters and code.' },
      },
    },
    scale: {
      title: 'Scale',
      intro:
        'Each size as the site uses it. Newsreader titles stay at 400 or 500; running text stays between 65 and 75 characters per line; tracking never goes past -0.04em, and only the eyebrow opens to 0.2em.',
    },
    specimens: {
      hero: { use: 'Hero title of the home and the sales pages.', sample: 'Software that reaches production' },
      display: { use: 'Inner page h1 from 640px.', sample: 'Technical decisions, explained' },
      h1: { use: 'h1 on phones, post and case titles, the StatItem value.', sample: 'A portfolio that agents read' },
      h2: { use: 'Long-form section (Prose).', sample: 'Why Astro in server mode' },
      h3: { use: 'Subsection, card title, PageHeader lead.', sample: 'One source of truth' },
      lead: {
        use: 'Opening paragraph under a hero title.',
        sample: 'I build the product, the data pipeline and the engineering standard that make AI deliver results.',
      },
      prose: {
        use: 'Post and case body, always inside Prose, with a 68ch measure.',
        sample:
          'Long-form body is sans, 18px with a 1.7 line height: on the dark ground, it read better than the serif.',
      },
      body: {
        use: 'Interface text, summaries and button labels.',
        sample: 'Every case needs at least one verifiable link.',
      },
      small: { use: 'Metadata and captions.', sample: 'Updated with the latest production build.' },
      caption: { use: 'Compact label on phones: the hero pill, the TechBadge.', sample: 'Available for projects' },
      mono: { use: 'Navigation, dates, endpoints and code blocks.', sample: 'POST /api/hire  200 OK' },
      micro: { use: 'Row markers and table labels, always uppercase.', sample: 'Astro · Firebase · MCP' },
      'code-inline': {
        use: 'Inline code: 0.875em, follows the size of the text around it.',
        sample: 'Only the access layer calls getCollection.',
      },
    },
    codeInline: { before: 'Only the access layer calls', after: '.' },
  },
};

export const designSystemCopy = (locale: Locale = 'pt-BR'): DesignSystemCopy => (locale === 'en' ? EN : PT);
