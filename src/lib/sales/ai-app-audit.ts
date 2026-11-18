import { CAREER_START_YEAR } from '../format/career-years';
import type { SalesService } from './catalog-schema';

export const AI_APP_AUDIT_SERVICE = 'ai-app-audit';

const shared = { service: AI_APP_AUDIT_SERVICE, icon: 'lucide:shield-check' } as const;

export const AI_APP_AUDIT_PT = {
  ...shared,
  slug: 'auditoria-apps-ia',
  title: 'Auditoria e correção de apps feitas com IA',
  summary: 'Investigo e corrijo falhas em aplicativos que já têm usuários, vendas ou dados reais.',
  audience: 'Fundadores e empresas sem equipe técnica que dependem de um app criado com IA.',
  receives: ['Diagnóstico em linguagem clara', 'Prioridades por impacto no negócio', 'Proposta de correção com escopo definido'],
  detail: {
    hero: {
      title: 'Auditoria e correção de apps feitas com IA',
      lead: 'Seu app feito com Lovable, Replit ou Cursor já tem usuários, mas cada mudança ameaça quebrar outra coisa? Eu investigo a causa, explico o impacto no seu negócio e corrijo o que foi aprovado com testes e uma publicação que dá para reverter.',
      cta: 'Conversar sobre meu app',
    },
    anatomy: [
      { title: 'Investigo a causa', text: 'Começo pelo fluxo que falha e por quem depende dele. Reviso código, configuração e registros de erro com os acessos autorizados.', note: 'Pesquisa do RPI · causas e evidências' },
      { title: 'Defino o plano com você', text: 'Explico o que precisa de atenção, o que pode esperar e como vamos conferir se a correção funcionou.', note: 'Planejamento do RPI · escopo e critérios de aceite' },
      { title: 'Corrijo com testes', text: 'Quando a falha pode ser reproduzida em teste, registro o erro antes de editar o código. Depois verifico a correção e os fluxos que ela pode afetar.', note: 'Implementação do RPI · testes e revisão do código' },
      { title: 'Verifico antes de publicar', text: 'Valido em um ambiente de teste, combino a publicação com você e preparo a volta à versão anterior. Depois confiro os fluxos afetados no ar.', note: 'Entrega · evidências e instruções de operação' },
    ],
    fit: [
      { title: 'Corrigir uma tela quebra outra', text: 'Você já refez o mesmo ajuste mais de uma vez e ficou difícil prever o que vai parar de funcionar.' },
      { title: 'O erro já afeta o negócio', text: 'O cliente não consegue entrar, o pagamento não aparece ou a equipe volta para a planilha quando o sistema falha.' },
      { title: 'Há dados reais no sistema', text: 'Você precisa saber se cada pessoa vê apenas o que tem permissão para acessar.' },
      { title: 'Publicar virou um risco', text: 'Só uma pessoa sabe colocar mudanças no ar e ninguém tem certeza de como voltar se algo der errado.' },
    ],
    included: [
      { title: 'Segurança e dados', text: 'Reviso login, permissões no servidor e no banco e o armazenamento de chaves e outros dados sensíveis.' },
      { title: 'Infraestrutura', text: 'Reviso hospedagem, configuração e registros de erro. Avalio backups e como recuperar o serviço se uma mudança falhar.' },
      { title: 'Testes e qualidade do código', text: 'Identifico os fluxos essenciais sem cobertura e os pontos do código que tornam mudanças caras ou imprevisíveis.' },
      { title: 'Relatório e proposta', text: 'Você recebe os achados com evidências, prioridades pelo impacto no negócio e uma proposta separada para as correções.' },
    ],
    addons: [
      { title: 'Correções prioritárias', text: 'Implemento as mudanças aprovadas e mostro os testes e verificações de cada entrega.' },
      { title: 'Publicação e recuperação', text: 'Posso preparar ambiente de teste, publicação automatizada e procedimentos de volta e recuperação.' },
      { title: 'Acompanhamento', text: 'Posso assumir melhorias após a entrega e acompanhar os sinais de falha que importam para o negócio.' },
    ],
    underTheHood: [
      `Sou desenvolvedor sênior e conduzo o trabalho diretamente, da primeira conversa à revisão da entrega. Desenvolvo software profissionalmente desde ${CAREER_START_YEAR}. Uso o RPI para dividir o trabalho em pesquisa, planejamento e implementação, com revisão e evidências em cada entrega.`,
      'Meus agentes ajudam a ler o código, organizar achados e revisar mudanças. Eu valido as conclusões, reviso o código e respondo pelas decisões técnicas. Acessos e tratamento de dados são combinados antes do trabalho.',
    ],
    comparison: {
      caption: 'O que você recebe em cada etapa',
      columns: ['Diagnóstico', 'Correção', 'Acompanhamento'],
      rows: [
        { criterion: 'Entrega', values: ['Evidências e prioridades', 'Mudanças testadas e documentadas', 'Melhorias e verificação contínua'] },
        { criterion: 'Contratação', values: ['Escopo fechado após a conversa inicial', 'Proposta baseada nos achados', 'Escopo combinado após a entrega'] },
      ],
    },
    faq: [
      { question: 'Preciso saber explicar o problema tecnicamente?', answer: 'Conte o que deveria acontecer, o que acontece hoje e quem é afetado. Diga em qual plataforma o app foi criado, se souber. Na primeira conversa, alinhamos o escopo e o valor do diagnóstico.' },
      { question: 'Meu app precisa ser refeito?', answer: 'A decisão vem da investigação. Preservo os fluxos que funcionam e proponho reescrita apenas se os achados justificarem o custo e o risco da mudança.' },
      { question: 'Como compartilho acesso ao app?', answer: 'Pelo formulário, envie apenas uma descrição do problema. Depois combinamos acessos limitados à etapa, por convite ou canal seguro.' },
      { question: 'O diagnóstico já inclui a correção?', answer: 'O diagnóstico é um trabalho pago com escopo próprio. Depois de receber o relatório, você decide quais correções quer contratar.' },
    ],
  },
} satisfies SalesService;

export const AI_APP_AUDIT_EN = {
  ...shared,
  slug: 'ai-app-audit',
  title: 'Audit and repair for AI-built apps',
  summary: 'I investigate and fix failures in apps with active users, sales or live data.',
  audience: 'Founders and businesses without an engineering team who rely on an AI-built app.',
  receives: ['Plain-language assessment', 'Priorities ranked by business impact', 'A repair proposal with a defined scope'],
  detail: {
    hero: {
      title: 'Audit and repair for AI-built apps',
      lead: 'Does your Lovable, Replit or Cursor app have real users, but every change risks breaking something else? I find the cause, explain the business impact and fix the issues you approve, with tests and a release you can roll back.',
      cta: 'Talk about my app',
    },
    anatomy: [
      { title: 'Find the cause', text: 'I start with the failing workflow and who relies on it. I review code, configuration and logs using agreed access.', note: 'RPI research · causes and evidence' },
      { title: 'Agree on a plan', text: 'I explain what needs attention, what can wait and how we will know the fix worked.', note: 'RPI planning · scope and acceptance criteria' },
      { title: 'Fix with tests', text: 'If a test can reproduce the failure, I capture it before changing the code. Then I verify the fix and the workflows it might affect.', note: 'RPI implementation · tests and code review' },
      { title: 'Verify before release', text: 'I verify in a test environment, agree on the release and prepare a rollback. Then I check affected workflows in production.', note: 'Delivery · evidence and operating instructions' },
    ],
    fit: [
      { title: 'One fix breaks another screen', text: 'You have fixed the same thing more than once and can no longer predict what will break.' },
      { title: 'Failures affect the business', text: 'Customers cannot sign in, payments are missing or your team goes back to spreadsheets when the app fails.' },
      { title: 'The app holds real data', text: 'You need to know whether each person can see only the data they are allowed to access.' },
      { title: 'Releases feel risky', text: 'Only one person knows how to release a change and nobody is sure how to roll it back.' },
    ],
    included: [
      { title: 'Security and data', text: 'I review sign-in, server and database permissions, and how credentials and other sensitive data are stored.' },
      { title: 'Infrastructure', text: 'I review hosting, configuration and logs. I assess backups and how to recover the service after a failed release.' },
      { title: 'Tests and code quality', text: 'I identify untested critical workflows and parts of the code that make changes expensive or unpredictable.' },
      { title: 'Report and proposal', text: 'You get evidence, priorities ranked by business impact and a separate proposal for repairs.' },
    ],
    addons: [
      { title: 'Priority fixes', text: 'I implement approved changes and show the tests and checks behind each delivery.' },
      { title: 'Release and recovery', text: 'I can set up a test environment, automated releases and rollback and recovery procedures.' },
      { title: 'Ongoing support', text: 'I can continue improving the app and monitor the failures that matter to your business.' },
    ],
    underTheHood: [
      `I lead the engagement as a senior software developer, from the first conversation through delivery review. I have built software professionally since ${CAREER_START_YEAR}. My RPI workflow splits the work into research, planning and implementation, with review and evidence at delivery.`,
      'My coding agents help read code, organize findings and review changes. I verify their conclusions, review the code and own the technical decisions. We agree on access and data handling before work starts.',
    ],
    comparison: {
      caption: 'What you get at each stage',
      columns: ['Assessment', 'Repair', 'Ongoing support'],
      rows: [
        { criterion: 'Deliverable', values: ['Evidence and priorities', 'Tested and documented changes', 'Improvements and ongoing checks'] },
        { criterion: 'Engagement', values: ['Fixed scope after the initial call', 'Proposal based on findings', 'Scope agreed after delivery'] },
      ],
    },
    faq: [
      { question: 'What should I say about the issue?', answer: 'Tell me what should happen, what happens today and who is affected. Include the platform if you know it. On the initial call we agree on the assessment scope and fee.' },
      { question: 'Will my app need a rewrite?', answer: 'The findings guide that decision. I preserve working flows and propose rewriting only if the findings justify the cost and risk.' },
      { question: 'How can I share access?', answer: 'Send a description of the problem through the form. We can then arrange limited access by invitation or through a secure channel.' },
      { question: 'Are repairs included in the assessment?', answer: 'The assessment is a paid engagement with its own scope. Once you have the report, you decide which fixes to commission.' },
    ],
  },
} satisfies SalesService;
