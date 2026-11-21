import type { Locale } from '../i18n/locale';
import { SALES_COPY_EN } from './copy-en';
import { PAYMENT_ANSWER } from './payment';

/** One step of the work, with an optional text label for the approval steps. */
export interface SalesStep {
  title: string;
  text: string;
  youDo: string;
  highlight?: string;
}

const STEPS: readonly SalesStep[] = [
  {
    title: 'Entrevista',
    text: 'Uma conversa para entender o seu negócio, o seu cliente e o seu objetivo.',
    youDo: 'Você me conta como o seu negócio funciona hoje.',
  },
  {
    title: 'Pesquisa',
    text: 'Estudo o seu mercado, os concorrentes e o que o seu cliente procura.',
    youDo: 'Você tira as dúvidas que eu tiver sobre o seu público.',
  },
  {
    title: 'Design',
    text: 'Desenho as telas antes de escrever qualquer código, para você ver como vai ficar.',
    youDo: 'Você vê o visual e dá as primeiras impressões.',
    highlight: 'Você aprova antes',
  },
  {
    title: 'Aprovação',
    text: 'Você revisa, pede ajustes e só seguimos quando estiver do seu jeito.',
    youDo: 'Você dá o sinal verde para a construção.',
    highlight: 'Sem surpresas',
  },
  {
    title: 'Desenvolvimento',
    text: 'Construo o site ou sistema de verdade, com atualizações para você acompanhar.',
    youDo: 'Você acompanha pelos links de teste.',
  },
  {
    title: 'Testes',
    text: 'Testo em celular, computador e diferentes navegadores, e verifico velocidade e segurança.',
    youDo: 'Você navega e experimenta a versão final.',
  },
  {
    title: 'Entrega',
    text: 'Publico no ar com o seu domínio, explico como usar e fico por perto nos primeiros dias.',
    youDo: 'Você recebe os acessos e começa a divulgar.',
  },
];

/** Fixed text of the sales landing (sales-landing, Anexos A e B). Visible copy, so pt-BR. */
export const SALES_COPY = {
  hero: {
    eyebrow: 'Sites, lojas e sistemas para o seu negócio',
    title: 'Seu site ou sua loja no ar em 5 a 30 dias úteis, sem precisar entender de tecnologia.',
    lead: 'Você me conta o que precisa, mesmo sem saber o nome disso, e fala direto comigo do começo ao fim. Você aprova o design antes de eu escrever qualquer código.',
    primary: 'Quero meu orçamento',
    secondary: 'Ver como funciona',
    proofs: [
      '{anos} construindo sites',
      'Proposta com a data de cada etapa',
      'O site fica no seu nome',
      'Acompanhamento depois da entrega',
    ],
  },
  situationsHeader: {
    eyebrow: 'Ponto de partida',
    title: 'Não sabe por onde começar? Comece pela sua situação.',
    lead: 'Escolha a frase que mais parece com o seu momento.',
  },
  situations: [
    { label: 'Presença', quote: 'Quero que me encontrem no Google', service: 'sites-lojas-virtuais' },
    {
      label: 'Divulgação',
      quote: 'Preciso de uma página para divulgar uma oferta ou um evento',
      service: 'sites-lojas-virtuais',
    },
    { label: 'Vendas', quote: 'Quero vender pela internet sem depender do WhatsApp', service: 'sites-lojas-virtuais' },
    { label: 'Autoridade', quote: 'Quero escrever e atrair clientes com conteúdo', service: 'sites-lojas-virtuais' },
    { label: 'Aplicativo', quote: 'Tenho uma ideia de aplicativo ou sistema', service: 'sistemas-web' },
    { label: 'Tempo', quote: 'Perco horas com tarefas repetitivas e planilhas', service: 'ia-dados-automacao' },
  ],
  servicesHeader: {
    eyebrow: 'O que eu faço',
    title: 'Escolha pelo que você quer resolver',
    lead: 'Cada serviço diz o que é, para quem serve e o que você recebe.',
  },
  stepsHeader: {
    eyebrow: 'Passo a passo',
    title: 'Como eu trabalho',
    lead: 'Sete etapas, e em duas delas nada anda sem a sua aprovação. Você sempre sabe em que pé está o projeto e o que precisa fazer.',
  },
  steps: STEPS,
  stepsNote: 'As etapas 03 e 04 garantem que nada é construído sem a sua aprovação.',
  toolsHeader: {
    eyebrow: 'Infraestrutura explicada',
    title: 'O que a tecnologia faz pelo seu negócio',
    lead: 'Você não precisa saber o nome de nenhuma ferramenta. Isto é o que elas garantem para você e para o seu cliente.',
  },
  /** What the tools below do for the client, said without their names; each comes from a tool's own text. */
  toolBenefits: [
    {
      title: 'Rápido em qualquer lugar',
      text: 'O site abre rápido no celular e no computador, aqui ou do outro lado do mundo.',
    },
    {
      title: 'Seguro desde o primeiro dia',
      text: 'Cadeado de segurança incluso, e login com e-mail ou conta Google para cada pessoa ver só o que é dela.',
    },
    {
      title: 'Custo que acompanha o negócio',
      text: 'Para um site institucional, uma landing page ou um blog, manter no ar costuma custar perto de zero, e o custo só sobe quando o movimento sobe.',
    },
    {
      title: 'Pagamento com Pix, cartão e boleto',
      text: 'O seu cliente paga com segurança e o sistema fica sabendo assim que o pagamento cai.',
    },
    {
      title: 'Avisos e tarefas no automático',
      text: 'Confirmação de pedido, aviso de cadastro e relatórios saem sozinhos, sem ninguém precisar lembrar.',
    },
    {
      title: 'Inteligência artificial quando fizer sentido',
      text: 'Resumos, textos e automações dentro do seu produto, quando ajudam o seu cliente de verdade.',
    },
  ],
  toolsDetails: 'Ver as ferramentas por trás',
  toolsDetailsLead:
    'Para quem quer saber os nomes: eu uso o Firebase, a plataforma do Google, e alguns serviços parceiros. Pense numa loja física, em que cada peça faz um papel conhecido.',
  tools: [
    {
      name: 'Firebase Hosting',
      analogy: 'O endereço e a vitrine',
      text: 'Hospeda sites que não mudam a cada visita, como o institucional, a landing page e o blog. Rápido no mundo todo, com cadeado de segurança incluso e custo que costuma ficar perto de zero.',
    },
    {
      name: 'Firebase App Hosting',
      analogy: 'A loja com atendente',
      text: 'Para sites que montam cada página na hora, com conteúdo que muda, área de cliente e integrações.',
    },
    {
      name: 'Firestore',
      analogy: 'O arquivo e o estoque',
      text: 'Banco de dados que guarda produtos, pedidos e cadastros, e atualiza tudo em tempo real.',
    },
    {
      name: 'Authentication',
      analogy: 'O porteiro',
      text: 'Login com e-mail ou conta Google, para cada pessoa ver só o que é dela.',
    },
    {
      name: 'Cloud Functions',
      analogy: 'O funcionário dos bastidores',
      text: 'Tarefas automáticas no servidor, como enviar o e-mail de confirmação, processar um pagamento ou gerar um relatório.',
    },
    {
      name: 'Cloud Storage',
      analogy: 'O depósito',
      text: 'Fotos, PDFs e arquivos enviados por você ou pelos seus clientes.',
    },
    {
      name: 'Gemini',
      analogy: 'O assistente',
      text: 'A inteligência artificial do Google, para resumos, textos e automações dentro do seu produto.',
    },
    {
      name: 'Mercado Pago ou Stripe',
      analogy: 'O caixa',
      text: 'Recebe Pix, cartão e boleto com segurança e avisa o seu sistema assim que o pagamento cai.',
    },
    {
      name: 'Resend',
      analogy: 'O carteiro',
      text: 'Entrega os e-mails do seu site: confirmação de pedido, aviso de cadastro e as mensagens do formulário.',
    },
  ],
  toolsNote:
    'Infraestrutura do Google, a mesma usada por grandes empresas, com custo que cresce junto com o seu negócio.',
  projectsHeader: {
    eyebrow: 'Casos concretos',
    title: 'Projetos reais',
    lead: 'Alguns trabalhos feitos do zero e que estão no ar.',
  },
  projects: [
    {
      slug: 'encantos-brincantes',
      kind: 'Vitrine online',
      text: 'Levou para a web a venda de recursos lúdicos para educação infantil, que antes dependia de mensagem direta.',
      alt: 'Página inicial da vitrine Encantos Brincantes, com produtos lúdicos para educação infantil',
    },
    {
      slug: 'portfoliosnap',
      kind: 'Produto web com IA',
      text: 'Professores registram atividades em segundos e a inteligência artificial gera o relatório pedagógico do mês.',
      alt: 'Tela do PortfolioSnap com o registro de atividades de uma turma',
    },
    {
      slug: 'mousai',
      kind: 'Produto web',
      text: 'Mural de referências visuais para artistas, compartilhado por um código curto.',
      alt: 'Galeria de referências visuais no Mousai',
    },
  ],
  about: {
    name: 'Fernando Moreira',
    role: 'Desenvolvedor de software sênior em São Paulo, atendendo todo o Brasil de forma remota.',
    photoAlt: 'Foto de Fernando Moreira, de óculos e barba, sorrindo',
    points: [
      {
        title: '{anos} construindo software',
        text: 'com passagem por empresas como Itaú Unibanco, Pipefy e Skyone.',
      },
      {
        title: 'Você fala direto com quem constrói',
        text: 'do primeiro papo à entrega, sem passar por atendente nem gerente de projeto.',
      },
      {
        title: 'O acompanhamento continua depois da entrega',
        text: 'fico por perto com suporte, ajustes e evolução conforme o seu negócio cresce.',
      },
    ],
  },
  faqHeader: {
    eyebrow: 'Respostas sem rodeios',
    title: 'Dúvidas frequentes',
    lead: 'As perguntas mais comuns de quem está dando o primeiro passo.',
  },
  faq: [
    {
      question: 'Preciso entender de tecnologia?',
      answer:
        'Não. Você conta como funciona o seu negócio e o que espera do site; a parte técnica é comigo, e explico cada escolha em português claro.',
    },
    {
      question: 'Quanto custa?',
      answer:
        'Depende do que entra agora e do que fica para depois. Depois da primeira conversa, montamos o escopo juntos e eu envio uma proposta com o valor e a data de cada etapa.',
    },
    {
      question: 'Como funciona o pagamento?',
      answer: PAYMENT_ANSWER,
    },
    {
      question: 'Quanto tempo leva?',
      answer:
        'Em geral, de 5 a 30 dias úteis de trabalho, conforme o tamanho do projeto. O prazo exato vem na proposta, com a data de cada etapa, e você acompanha o andamento pelo link de teste.',
    },
    {
      question: 'Quanto custa manter o site no ar?',
      answer:
        'Para um site institucional, uma landing page ou um blog, costuma ficar perto de zero. O custo só sobe quando o movimento sobe, e a proposta já diz o que esperar no seu caso.',
    },
    {
      question: 'E se eu não gostar do design?',
      answer:
        'Você vê as telas antes de qualquer código e pede ajustes até ficar do seu jeito. A construção só começa depois da sua aprovação.',
    },
    {
      question: 'Vou conseguir atualizar sozinho?',
      answer:
        'Pequenas trocas de texto e foto ficam por minha conta no acompanhamento. Se preferir editar sozinho, o site pode ganhar um painel de edição simples, como opcional.',
    },
    {
      question: 'O site fica no meu nome?',
      answer: 'Sim. O domínio, as contas e o projeto ficam no seu nome, e você nunca fica preso a mim.',
    },
    {
      question: 'E depois da entrega, você continua ajudando?',
      answer: 'Sim. Continuo acompanhando o projeto, com suporte, ajustes e evolução conforme o seu negócio cresce.',
    },
  ],
  /** Quote calls between the landing sections, in page order; the form closes the page. */
  ctas: [
    {
      title: 'Já sabe o que precisa?',
      text: 'Me conta como funciona seu negócio, o que você quer resolver e o que já tem em andamento. Com esse contexto, eu consigo indicar por onde começar e o que faz sentido incluir no orçamento.',
    },
    {
      title: 'Não precisa entender de tecnologia',
      text: 'Essa parte fica comigo. Você me conta o que quer e eu cuido do resto, explicando cada passo.',
    },
    {
      title: 'Quer ser o próximo projeto no ar?',
      text: 'Conte o que você tem hoje e onde quer chegar. Eu digo o que dá para fazer e o que não dá.',
    },
  ],
  ctaButton: 'Pedir orçamento',
  /** The form that closes the landing and each detail page (restored 2026-10-21, asked by Fernando). */
  contact: {
    eyebrow: 'Orçamento sem compromisso',
    title: 'Vamos conversar sobre o seu projeto?',
    lead: 'Quem atende é quem constrói, sem intermediário. Você conta o que precisa e eu te digo o caminho mais simples.',
    note: 'Respondo pessoalmente, pelo canal que você escolher.',
    submit: 'Quero meu orçamento',
    whatsapp: 'Prefiro conversar pelo WhatsApp',
  },
  /** Services hub on /servicos (services-hub): the seven sections, in order. */
  detail: {
    otherServices: 'Outros serviços',
    proofs: 'Cases',
    sample: {
      title: 'Relatório ilustrativo',
      context: 'Exemplo fictício de um diagnóstico de aplicativo de pedidos.',
      entries: [
        {
          title: 'Achado',
          text: 'As permissões do servidor não conferem se o pedido pertence à conta que o consulta.',
        },
        { title: 'Impacto', text: 'Uma conta pode visualizar dados de outra. A correção tem prioridade alta.' },
        {
          title: 'Próximo passo',
          text: 'Revisar as permissões no servidor e cobrir com testes o isolamento entre contas.',
        },
      ],
    },
    fit: 'Quando buscar ajuda',
    included: 'O que entra na primeira fase',
    workflow: 'Como vai funcionar',
    stages: 'Etapas do trabalho',
    receives: 'O que você recebe',
    potential: {
      title: 'Veja o potencial antes de investir',
      lead: 'Veja o que a primeira fase ajuda você a decidir.',
    },
    stageLabel: 'Etapa',
    excluded: 'O que não está incluído',
    excludedTag: 'Fora do escopo',
    about: 'Quem faz o trabalho',
    faq: 'Dúvidas frequentes',
    rpiLink: 'Leia sobre meu processo com RPI',
    rpiHref: '/meu-harness-de-ia-com-rpi',
    structured: {
      severity: { critical: 'Crítico', high: 'Alto', medium: 'Médio' },
      journey: {
        legend: 'Fases do trabalho',
        deliverables: 'O que entra nesta fase',
      },
      report: { title: 'Relatório de diagnóstico', areas: 'Prontidão por área', findings: 'Achados' },
      tools: 'Agentes do meu fluxo',
    },
  },
  hub: {
    title: 'Serviços de engenharia de software e IA',
    description:
      'Auditoria de apps feitas com IA, produtos web, dados e automação, governança de IA, sites e lojas virtuais. Quem atende é quem constrói.',
    hero: {
      title: 'App, site ou automação? Veja o que eu posso fazer por você.',
      lead: 'Se o sistema já existe e não está funcionando como deveria, começo pelo diagnóstico. Se ainda precisa ir ao ar, começo pelo escopo. Em todo caso, quem conversa com você é quem escreve o código.',
      primary: 'Pedir orçamento',
      secondary: 'Ver os serviços',
    },
    services: {
      title: 'Serviços',
      lead: 'Escolha pelo problema que você quer resolver. Os cases ficam na seção abaixo.',
    },
    method: {
      title: 'Como começa',
      lead: 'Você sabe o que será entregue e quanto vai pagar antes de liberar acesso.',
      stageLabel: 'Etapa',
      steps: [
        {
          title: 'Conversa',
          icon: 'lucide:message-circle',
          points: [
            '30 minutos, sem custo, pelo canal que você escolher.',
            'Você conta o que o sistema faz e o que preocupa.',
            'Eu digo se o trabalho cabe e qual caminho faz sentido.',
          ],
          summary: 'Você entende o caminho antes de decidir.',
        },
        {
          title: 'Proposta',
          icon: 'lucide:file-text',
          points: [
            'Escopo, prazo e entregáveis por escrito.',
            'Valor fechado antes de qualquer acesso.',
            'Acordo de confidencialidade, se você pedir.',
          ],
          summary: 'Nada começa sem você saber o que vai receber e quanto vai pagar.',
        },
        {
          title: 'Acesso',
          icon: 'lucide:key-round',
          points: [
            'Só os acessos necessários, depois do aceite.',
            'Leitura primeiro, sempre que o trabalho permitir.',
            'Acessos serão revogados ao final.',
          ],
          summary: 'Você controla o que eu vejo e por quanto tempo.',
        },
        {
          title: 'Entrega',
          icon: 'lucide:package-check',
          points: [
            'O que foi combinado, com testes e documentação.',
            'Código, domínio e contas no seu nome.',
            'Documentação com instruções para quem vier depois.',
          ],
          summary: 'Você continua sozinho, comigo ou com outra pessoa.',
        },
      ],
      link: 'Leia sobre o meu processo com RPI',
    },
    proofs: {
      title: 'Cases',
      lead: 'Casos reais, com decisões e resultados escritos. Quando houver depoimento, ele aparece aqui.',
      viewCase: 'Ver case',
      confidentialLabel: 'Confidencial',
      cases: [
        {
          slug: 'operations-console',
          tag: 'Produto web',
          text: 'Painel interno que virou a fonte da verdade da operação de bases de clientes.',
        },
        {
          slug: 'financial-normalization',
          tag: 'IA, dados e automação',
          text: 'Serviço que prepara bases financeiras de vários clientes, com testes protegendo cada mudança.',
        },
        {
          slug: 'ai-dev-framework',
          tag: 'Governança de IA',
          text: 'Fluxo de desenvolvimento com IA, com teste antes do código e portões de qualidade.',
        },
        {
          slug: 'encantos-brincantes',
          tag: 'Sites e lojas',
          text: 'Vitrine online que levou para a web a venda de recursos lúdicos para educação infantil.',
        },
      ],
    },
    faq: [
      {
        question: 'Preciso entender de tecnologia para contratar?',
        answer:
          'Não. Você me conta o problema com as suas palavras, e eu explico cada passo sem jargão e sem esconder o que não funciona.',
      },
      {
        question: 'Quem faz o trabalho?',
        answer:
          'Eu, Fernando Moreira. Uso agentes de IA como ferramenta, mas cada código entregue passa por testes rígidos e por revisão minha.',
      },
      {
        question: 'Como funciona o pagamento?',
        answer: PAYMENT_ANSWER,
      },
      {
        question: 'O código e as contas ficam comigo?',
        answer:
          'Sim. O código, o domínio e as contas dos serviços ficam no seu nome, e eu deixo a documentação para quem vier depois.',
      },
    ],
  },
} as const;

/** Widen source literals while retaining the complete nested copy structure. */
type CopyShape<T> = T extends string
  ? string
  : T extends readonly (infer V)[]
    ? readonly CopyShape<V>[]
    : { [K in keyof T]: CopyShape<T[K]> };
export type SalesCopy = CopyShape<typeof SALES_COPY>;
export const salesCopy = (locale: Locale = 'pt-BR'): SalesCopy => (locale === 'en' ? SALES_COPY_EN : SALES_COPY);
