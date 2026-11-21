import { z } from 'zod';
import { CAREER_START_YEAR } from '../format/career-years';
import type { Locale } from '../i18n/locale';
import { SALES_SERVICES_EN } from './catalog-en';
import { serviceSchema, type SalesService, type ServiceDetail } from './catalog-schema';
export { serviceSchema } from './catalog-schema';
export type { SalesService, ServiceDetail } from './catalog-schema';

/** Hub order. Parsed at load, so a malformed entry fails the build, not a visit. */
export const SALES_SERVICES: readonly SalesService[] = z.array(serviceSchema).parse([
  {
    slug: 'auditoria-apps-ia',
    service: 'ai-app-audit',
    icon: 'lucide:shield-check',
    title: 'Auditoria e correção de apps feitas com IA',
    summary:
      'Seu app nasceu numa ferramenta de IA e ficou frágil? Eu reviso o código e aponto o que pode quebrar ou vazar dados. Você decide se quer contratar a correção.',
    audience: 'Quem lançou um app com ajuda de IA e precisa confiar nele antes de mostrar a clientes.',
    receives: [
      'Relatório claro dos riscos encontrados',
      'Prioridades pelo impacto no negócio',
      'Apresentação do diagnóstico',
      'Proposta separada de correção',
    ],
    href: '/servicos/auditoria-apps-ia',
    detail: {
      labels: {
        included: 'O que eu verifico no diagnóstico',
        excluded: 'O que o diagnóstico não inclui',
        potentialLead: 'O diagnóstico existe para você decidir com informação, antes de contratar qualquer correção.',
      },
      readiness: {
        title: 'Funcionar é diferente de estar pronto para produção',
        lead: 'Um protótipo prova a ideia. Um app em produção precisa aguentar usuários, dados reais e mudanças.',
        prototype: {
          title: 'Protótipo feito com IA',
          items: [
            'Funciona no caminho principal',
            'O login confere a tela, não o servidor',
            'Chaves e senhas dentro do código',
            'Nenhum teste nos fluxos que importam',
            'Publicação manual, sem volta',
            'Erros que ninguém vê',
          ],
        },
        production: {
          title: 'App pronto para produção',
          items: [
            'Funciona também quando algo dá errado',
            'Permissões conferidas no servidor e no banco',
            'Segredos fora do código, com acesso restrito',
            'Testes nos fluxos que geram receita',
            'Publicação repetível, com volta à versão anterior',
            'Registros de erro e alertas',
          ],
        },
      },
      risks: {
        title: 'Alguns problemas só aparecem quando o app tem usuários de verdade',
        lead: 'É isso que eu procuro no diagnóstico, área por área. A gravidade é a que costumo encontrar em apps feitos com IA.',
        items: [
          { icon: 'lucide:shield-alert', title: 'Segurança', text: 'Login que não protege o servidor e dados de uma conta visíveis para outra.', severity: 'critical' },
          { icon: 'lucide:key-round', title: 'Chaves e segredos', text: 'Chaves de API e senhas no código ou expostas no navegador.', severity: 'critical' },
          { icon: 'lucide:database', title: 'Dados', text: 'Banco sem regras de acesso, sem cópia de segurança ou sem forma de recuperar.', severity: 'critical' },
          { icon: 'lucide:credit-card', title: 'Pagamentos', text: 'Cobranças que não batem com o pedido e confirmações que se perdem.', severity: 'high' },
          { icon: 'lucide:rocket', title: 'Publicação', text: 'Só uma pessoa sabe publicar, e ninguém testou voltar uma versão.', severity: 'high' },
          { icon: 'lucide:flask-conical', title: 'Testes', text: 'Fluxos essenciais sem teste, e cada ajuste quebra outra tela.', severity: 'medium' },
          { icon: 'lucide:server', title: 'Infraestrutura', text: 'Hospedagem e configuração montadas às pressas, com custos que crescem sem aviso.', severity: 'medium' },
          { icon: 'lucide:activity', title: 'Monitoramento', text: 'Os erros acontecem e ninguém fica sabendo até o cliente reclamar.', severity: 'medium' },
        ],
      },
      triggers: {
        title: 'Se uma dessas frases soa familiar, é hora de um diagnóstico',
        items: [
          'O app funciona, mas tenho medo de mexer.',
          'Cada ajuste que peço para a IA quebra outra coisa.',
          'Não sei se um cliente consegue ver os dados de outro.',
          'As chaves da API estão no código e não sei se isso é um problema.',
          'Só eu sei publicar, e nunca testei voltar uma versão.',
          'Vou mostrar para clientes e preciso ter certeza de que aguenta.',
        ],
      },
      builtWith: { label: 'Para apps feitos em', tools: ['lovable', 'bolt', 'v0', 'replit', 'cursor', 'claude-code'] },
      journey: {
        title: 'A jornada completa, do diagnóstico ao app acompanhado',
        lead: 'Três fases. No fim de cada uma, você decide se segue para a próxima.',
      },
      process: {
        title: 'Como começa',
        lead: 'Você sabe o que será analisado antes de liberar qualquer acesso.',
      },
      hero: {
        title: 'O app funciona. Isso ainda não diz se ele está seguro.',
        lead: 'Eu reviso login, dados, chaves, pagamentos e publicação. Você recebe um diagnóstico escrito, uma conversa de apresentação e uma proposta de correção, se quiser seguir.',
        cta: 'Pedir o diagnóstico do meu app',
      },
      anatomy: [
        {
          title: 'Investigo a causa',
          text: 'Começo pelo fluxo que falha e por quem depende dele. Reviso código, configuração e registros de erro com os acessos autorizados.',
          note: 'Pesquisa do RPI · causas e evidências',
        },
        {
          title: 'Defino o plano com você',
          text: 'Explico o que precisa de atenção, o que pode esperar e como vamos conferir se a correção funcionou.',
          note: 'Planejamento do RPI · escopo e critérios de aceite',
        },
        {
          title: 'Corrijo com testes',
          text: 'Quando a falha pode ser reproduzida em teste, registro o erro antes de editar o código. Depois verifico a correção e os fluxos que ela pode afetar.',
          note: 'Implementação do RPI · testes e revisão do código',
        },
        {
          title: 'Verifico antes de publicar',
          text: 'Valido em um ambiente de teste, combino a publicação com você e preparo a volta à versão anterior. Depois confiro os fluxos afetados no ar.',
          note: 'Entrega · evidências e instruções de operação',
        },
      ],
      fit: [
        {
          title: 'Corrigir uma tela quebra outra',
          text: 'Você já refez o mesmo ajuste mais de uma vez e ficou difícil prever o que vai parar de funcionar.',
        },
        {
          title: 'O erro já afeta o negócio',
          text: 'O cliente não consegue entrar, o pagamento não aparece ou a equipe volta para a planilha quando o sistema falha.',
        },
        {
          title: 'Há dados reais no sistema',
          text: 'Você precisa saber se cada pessoa vê apenas o que tem permissão para acessar.',
        },
        {
          title: 'Publicar virou um risco',
          text: 'Só uma pessoa sabe colocar mudanças no ar e ninguém tem certeza de como voltar se algo der errado.',
        },
      ],
      included: [
        {
          title: 'Segurança e dados',
          text: 'Reviso login, permissões no servidor e no banco e o armazenamento de chaves e outros dados sensíveis.',
        },
        {
          title: 'Infraestrutura',
          text: 'Reviso hospedagem, configuração e registros de erro. Avalio backups e como recuperar o serviço se uma mudança falhar.',
        },
        {
          title: 'Testes e qualidade do código',
          text: 'Identifico os fluxos essenciais sem cobertura e os pontos do código que tornam mudanças caras ou imprevisíveis.',
        },
        {
          title: 'Relatório e proposta',
          text: 'Você recebe os achados com evidências, prioridades pelo impacto no negócio e uma proposta separada para as correções.',
        },
      ],
      addons: [
        {
          title: 'Correções prioritárias',
          text: 'Implemento as mudanças aprovadas e mostro os testes e verificações de cada entrega.',
        },
        {
          title: 'Publicação e recuperação',
          text: 'Posso preparar ambiente de teste, publicação automatizada e procedimentos de volta e recuperação.',
        },
        {
          title: 'Acompanhamento',
          text: 'Posso assumir melhorias após a entrega e acompanhar os sinais de falha que importam para o negócio.',
        },
      ],
      underTheHood: [
        `Sou desenvolvedor sênior e conduzo o trabalho diretamente, da primeira conversa à revisão da entrega. Desenvolvo software profissionalmente desde ${CAREER_START_YEAR}. Uso o RPI para dividir o trabalho em pesquisa, planejamento e implementação, com revisão e evidências em cada entrega.`,
        'Meus agentes ajudam a ler o código, organizar achados e revisar mudanças. Eu valido as conclusões, reviso o código e respondo pelas decisões técnicas. Acessos e tratamento de dados são combinados antes do trabalho.',
      ],
      faq: [
        {
          question: 'Preciso saber explicar o problema tecnicamente?',
          answer:
            'Conte o que deveria acontecer, o que acontece hoje e quem é afetado. Diga em qual plataforma o app foi criado, se souber. Na primeira conversa, alinhamos o escopo do diagnóstico.',
        },
        {
          question: 'Meu app precisa ser refeito?',
          answer:
            'A decisão vem da investigação. Preservo os fluxos que funcionam e proponho reescrita apenas se os achados justificarem o custo e o risco da mudança.',
        },
        {
          question: 'Como compartilho acesso ao app?',
          answer:
            'Pelo formulário, envie apenas uma descrição do problema. Depois combinamos acesso somente de leitura, por convite ou canal seguro. Revogamos o acesso no fim.',
        },
        {
          question: 'O que acontece depois do diagnóstico?',
          answer:
            'Você recebe o relatório e decide quais correções quer seguir. O diagnóstico não altera o código do app.',
        },
      ],
      workflow: [
        {
          title: 'Primeira conversa',
          text: 'Uma conversa curta para eu entender o app e dizer se o diagnóstico cabe.',
          icon: 'lucide:message-circle',
          points: ['30 minutos, sem custo.', 'Eu digo se o diagnóstico cabe.', 'Escopo e prazo por escrito.'],
          summary: 'Você sabe o que entra antes de pagar.',
        },
        {
          title: 'Proposta e aceite',
          text: 'Você recebe a proposta e só depois do aceite o trabalho começa.',
          icon: 'lucide:file-text',
          points: [
            'Proposta com prazo e entregáveis.',
            'O trabalho começa depois do aceite da proposta.',
            'Acordo de confidencialidade, se você pedir.',
          ],
          summary: 'Nada começa antes do seu aceite.',
        },
        {
          title: 'Acesso e revisão',
          text: 'Reviso o app com acesso limitado ao que o diagnóstico precisa.',
          icon: 'lucide:scan-search',
          points: [
            'Acesso somente de leitura.',
            'Login, dados, chaves, pagamentos e publicação.',
            'Apps feitos em Lovable, Replit, Cursor, Bolt, v0 ou Claude Code.',
          ],
          summary: 'Eu só leio. Não altero nada no seu app.',
        },
        {
          title: 'Relatório e apresentação',
          text: 'Entrego o relatório e apresento as prioridades numa conversa dedicada.',
          icon: 'lucide:clipboard-check',
          points: [
            'Relatório escrito, com evidências e prioridades.',
            'Conversa de 45 a 60 minutos.',
            'Acesso revogado ao final.',
          ],
          summary: 'O relatório é seu, mesmo que outra pessoa faça a correção.',
        },
      ],
      // Draft reasons, pending Lex review (A-08).
      excluded: [
        {
          icon: 'lucide:shield-off',
          title: 'Teste de invasão',
          text: 'Eu leio o código e a configuração, sem simular ataques. Para isso, contrate uma equipe de segurança.',
        },
        {
          icon: 'lucide:receipt',
          title: 'Revisão completa de custos de nuvem',
          text: 'Eu não analiso a fatura inteira da nuvem. Para isso, faça uma revisão dedicada de custos.',
        },
        {
          icon: 'lucide:wrench',
          title: 'Correção do código',
          text: 'O diagnóstico entrega o relatório, não as correções. A correção é contratada à parte, e o relatório é seu mesmo que outra pessoa corrija.',
        },
      ],
      stages: [
        {
          title: 'Diagnóstico',
          text: 'Antes de corrigir, eu entendo o que foi construído.',
          icon: 'lucide:scan-search',
          deliverables: [
            'Relatório escrito com evidências',
            'Riscos classificados por gravidade',
            'Prioridades pelo impacto no negócio',
            'Apresentação do diagnóstico',
            'Proposta separada de correção',
            'Relatório que você pode levar a outra pessoa',
          ],
        },
        {
          title: 'Correção',
          text: 'Só entra o que você aprovar.',
          icon: 'lucide:wrench',
          deliverables: [
            'Correção só dos itens aprovados',
            'Testes que cobrem cada correção',
            'Publicação combinada com você',
            'Volta à versão anterior preparada',
            'Evidências do que mudou',
          ],
        },
        {
          title: 'Acompanhamento',
          text: 'Depois que o app está no ar, alguém precisa olhar por ele.',
          icon: 'lucide:activity',
          deliverables: [
            'Correção de incidentes',
            'Atualização de dependências',
            'Pequenas evoluções',
            'Relato do que foi feito no período',
            'Oferecido só depois de uma correção',
          ],
        },
      ],
      deliverables: [
        'Relatório escrito, em linguagem clara.',
        'Achados com evidência: arquivo, trecho e passo para reproduzir.',
        'Gravidade e prioridade pelo impacto no negócio.',
        'Lista do que pode esperar.',
        'Conversa de apresentação de 45 a 60 minutos.',
        'Proposta separada de correção.',
        'Relatório que é seu, para levar a quem você quiser.',
      ],
      potential: [
        {
          icon: 'lucide:message-circle',
          title: 'Conversa sem custo',
          text: 'Em 30 minutos eu digo se o diagnóstico cabe no seu app.',
        },
        {
          icon: 'lucide:receipt-text',
          title: 'Escopo antes do acesso',
          text: 'O que será analisado fica combinado antes de qualquer acesso ao código.',
        },
        {
          icon: 'lucide:file-text',
          title: 'Relatório para decidir',
          text: 'Você recebe evidências e prioridades para escolher os próximos passos.',
        },
      ],
    },
  },
  {
    slug: 'sistemas-web',
    service: 'web-product',
    icon: 'lucide:layout-dashboard',
    title: 'Sistemas web',
    summary:
      'Um sistema com login, cadastro e dados guardados com segurança, construído como produto de verdade e não como protótipo.',
    audience: 'Empreendedores e equipes com uma plataforma ou serviço digital para tirar do papel.',
    receives: [
      'Área logada com login',
      'Painel administrativo',
      'Testes automatizados desde o início',
      'Código documentado e seu',
    ],
    caseSlug: 'operations-console',
    href: '/servicos/sistemas-web',
    // Draft copy, pending Lex review (D-01)
    detail: {
      readiness: {
        "title": "Um protótipo não é um sistema",
        "lead": "O que impressiona na demonstração precisa aguentar o dia a dia, com várias pessoas e dados de verdade.",
        "prototype": {
          "title": "Demonstração ou planilha",
          "items": [
            "Uma pessoa usa por vez",
            "Todo mundo vê tudo",
            "Dados soltos em planilhas e arquivos",
            "Mudanças feitas direto em produção",
            "Ninguém sabe o que quebrou nem quando"
          ]
        },
        "production": {
          "title": "Sistema feito para durar",
          "items": [
            "Várias pessoas ao mesmo tempo, cada uma com seu acesso",
            "Permissões por perfil, conferidas no servidor",
            "Banco de dados com regras e cópias de segurança",
            "Ambiente de teste antes de publicar",
            "Registros de erro e histórico do que mudou"
          ]
        }
      },
      risks: {
        "title": "O que costuma travar um sistema que cresceu sem desenho",
        "lead": "É isso que eu resolvo no desenho, antes de escrever a primeira tela.",
        "items": [
          {
            "icon": "lucide:users",
            "title": "Acesso e permissões",
            "text": "Cada pessoa precisa ver só o que pode acessar, e isso tem que valer no servidor.",
            "severity": "critical"
          },
          {
            "icon": "lucide:database",
            "title": "Modelo de dados",
            "text": "Tabelas improvisadas que duplicam informação e travam relatórios.",
            "severity": "critical"
          },
          {
            "icon": "lucide:lock-keyhole",
            "title": "Login e contas",
            "text": "Cadastro, recuperação de senha e convites que precisam funcionar sempre.",
            "severity": "high"
          },
          {
            "icon": "lucide:plug",
            "title": "Integrações",
            "text": "Pagamentos, e-mail e outras ferramentas que precisam conversar sem perder dados.",
            "severity": "high"
          },
          {
            "icon": "lucide:flask-conical",
            "title": "Testes",
            "text": "Sem testes, cada nova tela arrisca quebrar as que já existem.",
            "severity": "medium"
          },
          {
            "icon": "lucide:file-text",
            "title": "Documentação",
            "text": "Quem chegar depois precisa entender o sistema sem depender de mim.",
            "severity": "medium"
          }
        ]
      },
      journey: {
        "title": "Do desenho ao sistema no ar",
        "lead": "Três fases. Você aprova o desenho antes de qualquer linha de código."
      },
      process: {
        "title": "Como começa",
        "lead": "Você sabe o que vai ser construído, e em quais partes, antes de aprovar a construção."
      },
      triggers: {
        "title": "Se uma dessas frases soa familiar, é hora de desenhar o sistema",
        "items": [
          "A planilha virou o sistema da empresa e ninguém pode errar uma fórmula.",
          "O protótipo convenceu o cliente, agora precisa aguentar o uso de verdade.",
          "Cada pessoa precisa ver só os próprios dados.",
          "Ninguém quer mexer no código porque não sabe o que vai quebrar.",
          "Quero o código e as contas no meu nome, não presos a um fornecedor."
        ]
      },
      architecture: {
        "title": "Como o sistema é montado",
        "lead": "Quatro camadas, cada uma com uma responsabilidade. São as ferramentas que uso; a escolha final depende do projeto.",
        "layers": [
          {
            "title": "Interface",
            "text": "As telas que sua equipe e seus clientes usam, rápidas no celular e no computador.",
            "tools": [
              "nextjs",
              "astro",
              "react",
              "tailwind"
            ]
          },
          {
            "title": "API e regras de negócio",
            "text": "Onde moram as regras: quem pode fazer o quê e como os dados mudam.",
            "tools": [
              "hono",
              "node",
              "typescript",
              "fastapi"
            ]
          },
          {
            "title": "Dados e permissões",
            "text": "O banco de dados, com regras de acesso e cópias de segurança.",
            "tools": [
              "postgres",
              "supabase",
              "firebase"
            ]
          },
          {
            "title": "Publicação e operação",
            "text": "Ambiente de teste, publicação automatizada e registros de erro.",
            "tools": [
              "gcp",
              "docker",
              "github-actions"
            ]
          }
        ]
      },
      hero: {
        title: "Um sistema com login e dados, feito para durar.",
        lead: "Começo pelo desenho do que precisa existir na primeira versão. Depois construo em partes, com testes, e entrego o código e as contas no seu nome.",
        cta: "Quero conversar sobre meu sistema"
      },
      labels: {
        included: "O que entra no desenho",
        excluded: "O que o projeto não inclui",
        potentialLead: "O desenho existe para você saber o que vai construir antes de investir na construção."
      },
      fit: [
        {
          title: "A planilha virou o sistema",
          text: "O trabalho depende de dados espalhados em planilhas."
        },
        {
          title: "O protótipo precisa de clientes reais",
          text: "O que funcionava na demonstração precisa aguentar o uso diário."
        },
        {
          title: "Acesso por pessoa",
          text: "Cada pessoa precisa ver apenas os dados que pode acessar."
        },
        {
          title: "Código difícil de manter",
          text: "A equipe tem dificuldade para alterar o sistema atual."
        }
      ],
      included: [
        {
          title: "Telas e regras",
          text: "Descrevo as telas e as regras de negócio."
        },
        {
          title: "Dados e permissões",
          text: "Defino os dados e quem pode acessá-los."
        },
        {
          title: "Primeira versão",
          text: "Combinamos o que precisa estar pronto primeiro."
        },
        {
          title: "Proposta de construção",
          text: "A proposta descreve o que será construído e como será entregue."
        }
      ],
      workflow: [
        {
          title: "Primeira conversa",
          text: "Você me conta o que o sistema precisa fazer.",
          icon: "lucide:messages-square",
          points: [
            "30 minutos, sem custo."
          ],
          summary: "Você sai da conversa sabendo qual é o próximo passo."
        },
        {
          title: "Desenho e escopo",
          text: "Definimos a primeira versão.",
          icon: "lucide:clipboard-list",
          points: [
            "Telas e regras",
            "Dados e permissões"
          ],
          summary: "Definimos o trabalho antes da construção."
        },
        {
          title: "Construção em partes",
          text: "Você acompanha o trabalho no ambiente de teste.",
          icon: "lucide:hammer",
          points: [
            "Ambiente de teste",
            "Testes automatizados"
          ],
          summary: "Construo e verifico as entregas em partes."
        },
        {
          title: "Publicação e entrega",
          text: "Entrego código, contas e instruções.",
          icon: "lucide:check-circle",
          points: [
            "Código documentado",
            "Instruções de operação"
          ],
          summary: "Você recebe as instruções para operar o sistema."
        }
      ],
      stages: [
        {
          title: "Desenho",
          text: "Definimos o trabalho antes da construção.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Telas e regras",
            "Dados e permissões"
          ]
        },
        {
          title: "Construção",
          text: "Construo e verifico as entregas em partes.",
          icon: "lucide:hammer",
          deliverables: [
            "Ambiente de teste",
            "Testes automatizados"
          ]
        },
        {
          title: "Acompanhamento",
          text: "Você recebe as instruções para operar o sistema.",
          icon: "lucide:check-circle",
          deliverables: [
            "Código documentado",
            "Instruções de operação"
          ]
        }
      ],
      deliverables: [
        "Área logada",
        "Painel administrativo",
        "Testes automatizados desde o início",
        "Código documentado",
        "Ambiente de teste",
        "Publicação combinada",
        "Instruções de operação",
        "Código e contas no seu nome"
      ],
      potential: [
        {
          title: "Conversa sem custo",
          text: "Conte o que precisa resolver.",
          icon: "lucide:messages-square"
        },
        {
          title: "Escopo antes do código",
          text: "A primeira versão tem limites definidos.",
          icon: "lucide:list-checks"
        },
        {
          title: "Código no seu nome",
          text: "A entrega inclui as contas do sistema.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Aplicativo nativo",
          text: "Apps para lojas de aplicativos ficam fora do escopo.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Produção de conteúdo",
          text: "Você fornece os textos e as imagens do produto.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Operação diária",
          text: "Sua equipe opera o sistema depois da entrega.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "operations-console",
        "seu-atelie-aqui"
      ],
      underTheHood: [
        "Eu conduzo a conversa e construo o sistema. Uso testes e revisão de código para verificar cada entrega."
      ],
      faq: [
        {
          question: "Preciso ter tudo definido?",
          answer: "Você pode trazer o problema. O desenho define o recorte da primeira versão."
        },
        {
          question: "O código fica comigo?",
          answer: "Sim. O código e as contas ficam no seu nome."
        },
        {
          question: "O que definimos no desenho?",
          answer: "Definimos o recorte da primeira versão, as telas, as regras e os dados do sistema."
        },
        {
          question: "Dá para começar pequeno?",
          answer: "Sim. Podemos começar pelo fluxo que mais precisa sair da planilha."
        }
      ]
    },
  },
  {
    slug: 'ia-dados-automacao',
    service: 'automation',
    icon: 'lucide:bot',
    title: 'IA, dados e automação',
    summary:
      'Pipelines de dados e automações que tiram do caminho o trabalho repetitivo: planilhas que se preenchem, dados que se normalizam e rotinas que rodam sozinhas.',
    audience: 'Negócios e times que perdem horas com planilhas, arquivos soltos e tarefas manuais.',
    receives: [
      'Integração entre as ferramentas que você usa',
      'Tratamento e normalização dos dados',
      'Relatórios automáticos',
      'Menos erros manuais',
    ],
    caseSlug: 'financial-normalization',
    href: '/servicos/ia-dados-automacao',
    // Draft copy, pending Lex review (D-01)
    detail: {
      readiness: {
        "title": "Rotina manual não escala",
        "lead": "Enquanto alguém copia e confere à mão, o erro e o atraso entram junto.",
        "prototype": {
          "title": "Rotina manual",
          "items": [
            "Alguém copia os dados de uma ferramenta para outra",
            "Cada arquivo chega num formato",
            "A conferência depende de quem está de plantão",
            "O relatório sai quando dá",
            "Um erro só aparece quando alguém reclama"
          ]
        },
        "production": {
          "title": "Rotina automatizada",
          "items": [
            "As ferramentas trocam dados sozinhas",
            "A entrada é padronizada antes de seguir",
            "Regras de validação barram o dado errado",
            "O relatório sai no horário combinado",
            "Um aviso chega quando a rotina falha"
          ]
        }
      },
      risks: {
        "title": "Onde uma automação costuma dar errado",
        "lead": "É isso que eu verifico antes de colocar a rotina para rodar sozinha.",
        "items": [
          {
            "icon": "lucide:file-warning",
            "title": "Dados de entrada",
            "text": "Arquivos com colunas trocadas, acentos quebrados e datas em formatos diferentes.",
            "severity": "critical"
          },
          {
            "icon": "lucide:shield-alert",
            "title": "Validação",
            "text": "Sem regras de conferência, a automação espalha o erro mais rápido.",
            "severity": "critical"
          },
          {
            "icon": "lucide:copy",
            "title": "Duplicidade",
            "text": "A mesma linha processada duas vezes vira cobrança ou estoque errado.",
            "severity": "high"
          },
          {
            "icon": "lucide:bell-off",
            "title": "Falhas silenciosas",
            "text": "A rotina para e ninguém percebe até o relatório não chegar.",
            "severity": "high"
          },
          {
            "icon": "lucide:key-round",
            "title": "Acessos às ferramentas",
            "text": "Senhas e chaves das integrações guardadas sem cuidado.",
            "severity": "medium"
          },
          {
            "icon": "lucide:flask-conical",
            "title": "Testes de regressão",
            "text": "Uma mudança no formato de entrada quebra o que funcionava.",
            "severity": "medium"
          }
        ]
      },
      journey: {
        "title": "Do mapeamento à rotina que roda sozinha",
        "lead": "Três fases. A primeira rotina entra em produção antes de qualquer expansão."
      },
      process: {
        "title": "Como começa",
        "lead": "Você sabe qual rotina vai ser automatizada, e como ela será conferida, antes de aprovar."
      },
      triggers: {
        "title": "Se uma dessas frases soa familiar, é hora de automatizar",
        "items": [
          "Passo a manhã copiando dados de uma planilha para outra.",
          "Cada cliente manda o arquivo num formato diferente.",
          "O relatório de segunda só fica pronto na quarta.",
          "Já pagamos caro por um erro de digitação.",
          "Só uma pessoa sabe fazer esse processo."
        ]
      },
      builtWith: {
        "label": "Ferramentas que uso",
        "tools": [
          "python",
          "polars",
          "pandas",
          "fastapi",
          "postgres",
          "gcp"
        ]
      },
      pipeline: {
        "title": "Do trabalho manual à rotina automática",
        "lead": "A mesma tarefa, antes e depois. Cada etapa automatizada tem uma conferência própria.",
        "before": {
          "title": "Hoje, à mão",
          "steps": [
            "Baixar os arquivos",
            "Copiar para a planilha",
            "Corrigir formatos",
            "Conferir linha a linha",
            "Montar o relatório"
          ]
        },
        "after": {
          "title": "Depois, automático",
          "steps": [
            "Receber os arquivos",
            "Padronizar os dados",
            "Validar as regras",
            "Gravar no destino",
            "Enviar o relatório"
          ]
        }
      },
      hero: {
        title: "Menos trabalho manual. Mais rotina que roda sozinha.",
        lead: "Mapeio o trabalho repetitivo de hoje, escolho com você a primeira rotina que vale automatizar e entrego funcionando com dados reais, testes e instruções.",
        cta: "Quero conversar sobre automação"
      },
      labels: {
        included: "O que entra no mapeamento",
        excluded: "O que a automação não inclui",
        potentialLead: "O mapeamento ajuda a escolher a primeira rotina que vale automatizar."
      },
      fit: [
        {
          title: "Cópia entre ferramentas",
          text: "A equipe passa horas transferindo os mesmos dados."
        },
        {
          title: "Arquivos em formatos diferentes",
          text: "Cada fonte exige um ajuste manual."
        },
        {
          title: "Relatórios atrasados",
          text: "A preparação dos dados atrasa a entrega."
        },
        {
          title: "Erros manuais",
          text: "Um erro de digitação ou cópia custa tempo e dinheiro."
        }
      ],
      included: [
        {
          title: "Fluxo atual",
          text: "Registro como o trabalho acontece hoje."
        },
        {
          title: "Integrações",
          text: "Identifico quais ferramentas precisam trocar dados."
        },
        {
          title: "Riscos dos dados",
          text: "Identifico onde validar o que entra e o que sai."
        },
        {
          title: "Primeira automação",
          text: "Definimos o recorte e o resultado esperado da primeira rotina."
        }
      ],
      workflow: [
        {
          title: "Primeira conversa",
          text: "Você me mostra a rotina que toma mais tempo.",
          icon: "lucide:messages-square",
          points: [
            "30 minutos, sem custo."
          ],
          summary: "Você sai da conversa sabendo qual é o próximo passo."
        },
        {
          title: "Mapeamento",
          text: "Revisamos o fluxo e suas fontes.",
          icon: "lucide:clipboard-list",
          points: [
            "Fluxo atual",
            "Recorte da primeira rotina"
          ],
          summary: "Registramos as entradas, saídas e verificações."
        },
        {
          title: "Primeira rotina",
          text: "Validamos o resultado em uma amostra controlada de dados reais.",
          icon: "lucide:hammer",
          points: [
            "Integrações",
            "Testes da rotina"
          ],
          summary: "Integro as ferramentas e verifico os dados."
        },
        {
          title: "Entrega e acompanhamento",
          text: "Entrego a rotina com instruções e aviso de falhas.",
          icon: "lucide:check-circle",
          points: [
            "Instruções de operação",
            "Avisos quando a rotina falha"
          ],
          summary: "Você recebe as instruções e sabe quando agir."
        }
      ],
      stages: [
        {
          title: "Mapeamento",
          text: "Registramos as entradas, saídas e verificações.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Fluxo atual",
            "Recorte da primeira rotina"
          ]
        },
        {
          title: "Primeira rotina",
          text: "Integro as ferramentas e verifico os dados.",
          icon: "lucide:hammer",
          deliverables: [
            "Integrações",
            "Testes da rotina"
          ]
        },
        {
          title: "Acompanhamento",
          text: "Você recebe as instruções e sabe quando agir.",
          icon: "lucide:check-circle",
          deliverables: [
            "Instruções de operação",
            "Avisos quando a rotina falha"
          ]
        }
      ],
      deliverables: [
        "Integração entre ferramentas",
        "Tratamento e normalização de dados",
        "Relatórios automáticos",
        "Menos erros manuais",
        "Testes da rotina",
        "Instruções para as partes automáticas e manuais",
        "Avisos quando a rotina falha"
      ],
      potential: [
        {
          title: "Conversa sem custo",
          text: "Mostre onde o trabalho trava.",
          icon: "lucide:messages-square"
        },
        {
          title: "Automatização por rotina",
          text: "O mapeamento ajuda a escolher por onde começar.",
          icon: "lucide:list-checks"
        },
        {
          title: "Verificação de dados",
          text: "Testes ajudam a encontrar falhas na rotina.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Histórico completo",
          text: "A limpeza de todo o histórico de uma vez fica fora do escopo.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Licenças",
          text: "As licenças das ferramentas ficam com você.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Decisões sem revisão",
          text: "Decisões tomadas por IA exigem revisão humana.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "financial-normalization",
        "data-insights-platform",
        "job-radar"
      ],
      underTheHood: [
        "Eu acompanho o fluxo desde as fontes de dados até as instruções de operação. Verifico as entradas e saídas com testes."
      ],
      faq: [
        {
          question: "Preciso trocar minhas ferramentas?",
          answer: "Mapeio primeiro as ferramentas que você já usa."
        },
        {
          question: "Dá para começar por uma rotina?",
          answer: "Sim. O mapeamento ajuda a definir esse recorte."
        },
        {
          question: "O que definimos no mapeamento?",
          answer: "Mapeamos os dados, as ferramentas envolvidas e a primeira rotina que será automatizada."
        },
        {
          question: "Como fico sabendo de falhas?",
          answer: "A entrega inclui aviso quando a rotina falha e instruções para agir."
        }
      ]
    },
  },
  {
    slug: 'governanca-ia',
    service: 'ai-governance',
    icon: 'lucide:scale',
    title: 'Governança de IA',
    summary:
      'Regras, método e verificação para usar agentes de código com segurança: o que a IA pode fazer sozinha, o que exige revisão e como provar que funciona.',
    audience: 'Times que já usam IA para programar e querem controle sobre qualidade e risco.',
    receives: [
      'Fluxo de trabalho com especificação e testes',
      'Regras e limites para os agentes',
      'Memória e contexto compartilhados',
      'Revisão independente antes de entregar',
    ],
    caseSlug: 'ai-dev-framework',
    href: '/servicos/governanca-ia',
    // Draft copy, pending Lex review (D-01)
    detail: {
      readiness: {
        "title": "Usar IA é diferente de ter um processo com IA",
        "lead": "Sem regras combinadas, cada pessoa usa o agente de um jeito e ninguém consegue provar o que foi entregue.",
        "prototype": {
          "title": "IA sem regras",
          "items": [
            "Cada pessoa configura o agente de um jeito",
            "O agente muda o teste até ele passar",
            "Mudanças grandes entram sem revisão",
            "Ninguém sabe o que o agente leu ou alterou",
            "Segredos e dados sensíveis vão parar no prompt"
          ]
        },
        "production": {
          "title": "IA com governança",
          "items": [
            "Regras do repositório valem para todos os agentes",
            "Teste existente não se afrouxa",
            "Revisão obrigatória nos pontos combinados",
            "Cada entrega traz evidência do que foi feito",
            "Segredos fora do alcance dos agentes"
          ]
        }
      },
      risks: {
        "title": "O que costuma dar errado quando o time programa com agentes",
        "lead": "É isso que as regras e as verificações precisam barrar.",
        "items": [
          {
            "icon": "lucide:shield-alert",
            "title": "Segredos expostos",
            "text": "Chaves e dados de clientes copiados para o contexto do agente.",
            "severity": "critical"
          },
          {
            "icon": "lucide:flask-conical",
            "title": "Testes afrouxados",
            "text": "O agente apaga ou relaxa um teste para a entrega passar.",
            "severity": "critical"
          },
          {
            "icon": "lucide:git-pull-request",
            "title": "Mudança sem revisão",
            "text": "Alterações grandes entram direto, sem ninguém ler.",
            "severity": "high"
          },
          {
            "icon": "lucide:package",
            "title": "Dependências sem auditoria",
            "text": "O agente instala bibliotecas que ninguém avaliou.",
            "severity": "high"
          },
          {
            "icon": "lucide:users",
            "title": "Uso desigual",
            "text": "Cada pessoa tem um jeito, e o resultado muda conforme quem pediu.",
            "severity": "medium"
          },
          {
            "icon": "lucide:file-text",
            "title": "Sem evidência",
            "text": "O time não consegue mostrar o que foi verificado em cada entrega.",
            "severity": "medium"
          }
        ]
      },
      journey: {
        "title": "Da imersão às regras no repositório",
        "lead": "Três fases. As regras nascem com o time, não prontas de fora."
      },
      process: {
        "title": "Como começa",
        "lead": "Você sabe o que será avaliado no fluxo do time antes de aprovar a imersão."
      },
      triggers: {
        "title": "Se uma dessas frases soa familiar, é hora de combinar as regras",
        "items": [
          "Cada dev usa o agente de um jeito.",
          "O agente fez o teste passar, mas o bug continuou.",
          "Ninguém revisou aquele pull request gigante.",
          "Não sei o que o agente leu do nosso código.",
          "Precisamos mostrar ao cliente como garantimos a qualidade."
        ]
      },
      builtWith: {
        "label": "Funciona com os agentes que seu time já usa",
        "tools": [
          "claude-code",
          "codex",
          "cursor",
          "copilot",
          "grok",
          "agy"
        ]
      },
      autonomy: {
        "title": "O que o agente faz sozinho, o que exige revisão e o que fica bloqueado",
        "lead": "Um exemplo de como as regras ficam. Na imersão, o time define os próprios limites.",
        "columns": [
          {
            "tone": "auto",
            "title": "Faz sozinho",
            "items": [
              "Ler o código e propor um plano",
              "Escrever testes novos",
              "Corrigir lint e formatação",
              "Rodar a suíte de testes"
            ]
          },
          {
            "tone": "review",
            "title": "Exige revisão",
            "items": [
              "Mudar regras de negócio",
              "Alterar o schema do banco",
              "Adicionar dependências",
              "Mexer em autenticação e permissões"
            ]
          },
          {
            "tone": "blocked",
            "title": "Bloqueado",
            "items": [
              "Apagar ou afrouxar teste existente",
              "Ler segredos e variáveis de ambiente",
              "Publicar em produção",
              "Reescrever o histórico do git"
            ]
          }
        ]
      },
      hero: {
        title: "Seu time já programa com IA. Falta provar que o código está certo.",
        lead: "Defino com o seu time o que o agente faz sozinho, o que exige revisão e quais verificações barram uma entrega errada, com especificação e testes.",
        cta: "Quero conversar sobre governança de IA"
      },
      labels: {
        included: "O que entra na imersão",
        excluded: "O que a governança não inclui",
        potentialLead: "A imersão ajuda o time a combinar como revisar e verificar o trabalho dos agentes."
      },
      fit: [
        {
          title: "Código sem revisão",
          text: "O agente entrega mudanças que ninguém revisou."
        },
        {
          title: "Testes afrouxados",
          text: "O agente muda o teste até ele passar."
        },
        {
          title: "Uso diferente em cada pessoa",
          text: "Cada pessoa configura a IA de um jeito."
        },
        {
          title: "Entregas sem evidência",
          text: "O time tem dificuldade para mostrar o que o agente fez."
        }
      ],
      included: [
        {
          title: "Fluxo atual",
          text: "Reviso como a equipe usa IA hoje."
        },
        {
          title: "Regras propostas",
          text: "Definimos os limites da autonomia e os pontos de revisão."
        },
        {
          title: "Testes e evidências",
          text: "Esboço como verificar e registrar as entregas."
        },
        {
          title: "Oficina com o time",
          text: "O time pratica o método em conjunto."
        }
      ],
      workflow: [
        {
          title: "Primeira conversa",
          text: "Você conta como a equipe usa IA hoje.",
          icon: "lucide:messages-square",
          points: [
            "30 minutos, sem custo."
          ],
          summary: "Você sai da conversa sabendo qual é o próximo passo."
        },
        {
          title: "Imersão",
          text: "Revisamos o fluxo e os pontos de controle.",
          icon: "lucide:clipboard-list",
          points: [
            "Mapa do fluxo atual",
            "Regras propostas"
          ],
          summary: "Entendemos o fluxo e definimos as regras com o time."
        },
        {
          title: "Oficina",
          text: "O time pratica o método.",
          icon: "lucide:hammer",
          points: [
            "Prática com as regras propostas",
            "Exemplos de testes e evidências"
          ],
          summary: "A equipe usa a oficina para ajustar as regras."
        },
        {
          title: "Entrega",
          text: "Entrego o método e, se contratada, faço a implantação no repositório.",
          icon: "lucide:check-circle",
          points: [
            "Documento de regras",
            "Checklist de revisão",
            "Implantação no repositório se contratada"
          ],
          summary: "A equipe recebe instruções para aplicar o método."
        }
      ],
      stages: [
        {
          title: "Imersão",
          text: "Entendemos o fluxo e definimos as regras com o time.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Mapa do fluxo atual",
            "Regras propostas"
          ]
        },
        {
          title: "Implantação no repositório",
          text: "Quando contratada, levo as regras e verificações ao repositório.",
          icon: "lucide:hammer",
          deliverables: [
            "Regras para agentes",
            "Verificações de entrega"
          ]
        },
        {
          title: "Acompanhamento",
          text: "O time recebe instruções para aplicar o método.",
          icon: "lucide:check-circle",
          deliverables: [
            "Documento de regras",
            "Checklist de revisão"
          ]
        }
      ],
      deliverables: [
        "Fluxo com especificação e testes",
        "Regras e limites para os agentes",
        "Memória e contexto compartilhados",
        "Revisão independente antes da entrega",
        "Documento de regras e checklist",
        "Instruções para provar cada entrega"
      ],
      potential: [
        {
          title: "Conversa sem custo",
          text: "Mostre onde a revisão falha hoje.",
          icon: "lucide:messages-square"
        },
        {
          title: "Regras compartilhadas",
          text: "A equipe combina o que o agente pode fazer.",
          icon: "lucide:list-checks"
        },
        {
          title: "Evidência por entrega",
          text: "O time registra o que verificou antes de entregar.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Licenças de ferramentas",
          text: "As licenças de IA ficam com sua equipe.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Treinamento de modelos",
          text: "O trabalho cobre como a equipe usa seus agentes.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Auditoria de segurança",
          text: "A auditoria de segurança do produto é um serviço separado.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "ai-dev-framework",
        "forja"
      ],
      underTheHood: [
        "Eu conduzo a imersão e a oficina. Trabalho com especificações, testes e revisão independente para registrar como cada entrega foi verificada."
      ],
      faq: [
        {
          question: "Precisamos trocar de ferramenta?",
          answer: "Começamos pelas ferramentas e pelo fluxo que o time já usa."
        },
        {
          question: "A implantação está incluída?",
          answer: "Ela pode ser contratada depois da imersão."
        },
        {
          question: "O que acontece na imersão?",
          answer: "Alinhamos os riscos, as regras de revisão e as verificações que o time vai usar."
        },
        {
          question: "O time participa da configuração?",
          answer: "Sim. A oficina ajuda a equipe a praticar e ajustar as regras."
        }
      ]
    },
  },
  {
    slug: 'sites-lojas-virtuais',
    service: 'website',
    icon: 'lucide:app-window',
    title: 'Sites, blogs e lojas virtuais',
    summary:
      'Seu site institucional, landing page, blog ou loja virtual, rápido no celular, feito para ser encontrado no Google ou por agentes de IA e com contato direto.',
    audience: 'Empresas, clínicas e profissionais que precisam de uma presença online profissional e confiável.',
    receives: [
      'Design sob medida',
      'Feito para ser encontrado no Google',
      'Rápido no celular',
      'Botão de contato direto',
    ],
    caseSlug: 'encantos-brincantes',
    href: '/servicos/sites-lojas-virtuais',
    // Draft copy, pending Lex review (D-01)
    detail: {
      readiness: {
        "title": "Ter um site é diferente de ter um site que traz cliente",
        "lead": "Um site bonito que ninguém encontra, ou que não abre no celular, não leva ninguém até você.",
        "prototype": {
          "title": "Site que só existe",
          "items": [
            "Lento para abrir no celular",
            "Não aparece no Google",
            "O cliente não entende o que você faz",
            "Contato escondido no rodapé",
            "Ninguém sabe atualizar o conteúdo"
          ]
        },
        "production": {
          "title": "Site que trabalha por você",
          "items": [
            "Abre rápido no celular",
            "Feito para ser encontrado no Google e por agentes de IA",
            "Explica o seu trabalho logo na primeira tela",
            "Contato direto, por WhatsApp ou formulário",
            "Instruções para você atualizar sozinho"
          ]
        }
      },
      risks: {
        "title": "O que costuma fazer um site perder clientes",
        "lead": "É isso que eu cuido no projeto, do design à publicação.",
        "items": [
          {
            "icon": "lucide:gauge",
            "title": "Velocidade no celular",
            "text": "A maioria abre pelo celular, e uma página lenta é fechada antes de carregar.",
            "severity": "critical"
          },
          {
            "icon": "lucide:search",
            "title": "Busca no Google",
            "text": "Sem título, descrição e estrutura certos, o site não aparece para quem procura.",
            "severity": "critical"
          },
          {
            "icon": "lucide:message-circle",
            "title": "Contato difícil",
            "text": "Se o cliente precisa procurar como falar com você, ele desiste.",
            "severity": "high"
          },
          {
            "icon": "lucide:layout-template",
            "title": "Mensagem confusa",
            "text": "A primeira tela não diz o que você faz nem para quem.",
            "severity": "high"
          },
          {
            "icon": "lucide:shield-check",
            "title": "Domínio e segurança",
            "text": "Domínio em nome de terceiros e site sem certificado assustam o cliente.",
            "severity": "medium"
          },
          {
            "icon": "lucide:pencil",
            "title": "Atualização",
            "text": "Conteúdo parado há anos passa a impressão de negócio fechado.",
            "severity": "medium"
          }
        ]
      },
      journey: {
        "title": "Do design ao site no seu domínio",
        "lead": "Três fases. Você aprova o design antes de eu escrever o código."
      },
      process: {
        "title": "Como começa",
        "lead": "Você sabe quais páginas entram e como o site vai ficar antes de aprovar."
      },
      triggers: {
        "title": "Se uma dessas frases soa familiar, é hora de um site novo",
        "items": [
          "Explico a mesma coisa para cada cliente no WhatsApp.",
          "Meu trabalho só aparece no Instagram.",
          "Meu site demora para abrir no celular.",
          "Quem fez meu site sumiu, e o domínio está no nome dele.",
          "Quero vender pela internet sem depender de mensagem."
        ]
      },
      builtWith: {
        "label": "Feito com",
        "tools": [
          "astro",
          "nextjs",
          "tailwind",
          "cloudflare",
          "search-console"
        ]
      },
      pageAnatomy: {
        "title": "Anatomia de uma página que traz cliente",
        "lead": "Quatro partes, cada uma com um trabalho a fazer pelo seu negócio.",
        "callouts": [
          {
            "title": "Primeira tela",
            "text": "Diz o que você faz e para quem, com um botão de contato visível."
          },
          {
            "title": "Serviços ou produtos",
            "text": "Mostra o que você oferece, com foto, descrição e preço quando fizer sentido."
          },
          {
            "title": "Prova",
            "text": "Depoimentos, trabalhos e clientes que dão confiança para quem ainda não te conhece."
          },
          {
            "title": "Contato direto",
            "text": "WhatsApp, formulário e endereço, sem o cliente precisar procurar."
          }
        ]
      },
      hero: {
        title: "Um site que explica o seu trabalho e leva o cliente até você.",
        lead: "Design aprovado antes do código, rápido no celular, feito para ser encontrado no Google e por agentes de IA, com contato direto.",
        cta: "Quero conversar sobre meu site"
      },
      labels: {
        included: "O que entra na proposta",
        excluded: "O que o site não inclui",
        potentialLead: "A proposta ajuda você a decidir o que o site precisa fazer antes de aprovar o design."
      },
      fit: [
        {
          title: "Perguntas pelo WhatsApp",
          text: "O cliente precisa perguntar por mensagem o que poderia encontrar no site."
        },
        {
          title: "Dependência de redes sociais",
          text: "Seu trabalho só aparece para quem encontra o perfil."
        },
        {
          title: "Vendas por mensagem",
          text: "Você recebe pedidos e explica os produtos um a um."
        },
        {
          title: "Site lento no celular",
          text: "O cliente tem dificuldade para abrir e navegar no site atual."
        }
      ],
      included: [
        {
          title: "Objetivo e páginas",
          text: "Definimos o que o site precisa explicar e quais páginas entram."
        },
        {
          title: "Limites do projeto",
          text: "Combinamos o que fica fora da entrega."
        },
        {
          title: "Conteúdo e acessos",
          text: "Listamos o material e as contas necessários."
        },
        {
          title: "Escopo e etapas",
          text: "A proposta registra o escopo e as etapas do projeto."
        }
      ],
      workflow: [
        {
          title: "Primeira conversa",
          text: "Você conta o que o cliente precisa encontrar e fazer no site.",
          icon: "lucide:messages-square",
          points: [
            "30 minutos, sem custo."
          ],
          summary: "Você sai da conversa sabendo qual é o próximo passo."
        },
        {
          title: "Proposta de escopo",
          text: "Você recebe a proposta como parte do projeto.",
          icon: "lucide:clipboard-list",
          points: [
            "Páginas e limites do projeto",
            "Conteúdo e acessos necessários"
          ],
          summary: "A proposta registra o escopo e as etapas do projeto."
        },
        {
          title: "Design para aprovação",
          text: "Você aprova o design antes que eu escreva o código.",
          icon: "lucide:hammer",
          points: [
            "Revisão das páginas",
            "Aprovação antes do código"
          ],
          summary: "Você valida o design antes da construção."
        },
        {
          title: "Construção e publicação",
          text: "Publico no seu domínio e entrego instruções.",
          icon: "lucide:check-circle",
          points: [
            "Construção em ambiente de teste",
            "Publicação no seu domínio",
            "Instruções de atualização"
          ],
          summary: "Você recebe o site no seu domínio e sabe como atualizar o conteúdo."
        }
      ],
      stages: [
        {
          title: "Escopo e design",
          text: "Definimos as páginas e você aprova o design.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Proposta de escopo",
            "Design para aprovação"
          ]
        },
        {
          title: "Construção e publicação",
          text: "Construo o site e publico no seu domínio.",
          icon: "lucide:hammer",
          deliverables: [
            "Site para celular",
            "Publicação no seu domínio"
          ]
        },
        {
          title: "Acompanhamento",
          text: "Você recebe instruções para cuidar do conteúdo.",
          icon: "lucide:check-circle",
          deliverables: [
            "Instruções de atualização",
            "Orientação para usar os acessos"
          ]
        }
      ],
      deliverables: [
        "Design sob medida",
        "Site preparado para ser encontrado no Google",
        "Navegação rápida no celular",
        "Botão de contato direto",
        "Publicação no seu domínio",
        "Instruções para atualizar o conteúdo"
      ],
      potential: [
        {
          title: "Conversa sem custo",
          text: "Conte como os clientes chegam até você hoje.",
          icon: "lucide:messages-square"
        },
        {
          title: "Design antes do código",
          text: "Você aprova o design antes da construção.",
          icon: "lucide:list-checks"
        },
        {
          title: "Seu domínio",
          text: "Você recebe o site publicado no seu domínio.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Textos e fotos",
          text: "Você fornece os textos e as fotos.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Gestão de redes sociais",
          text: "A rotina das redes fica com você.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Anúncios pagos",
          text: "A gestão de campanhas fica fora do projeto.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "encantos-brincantes",
        "atelie-eh-pique",
        "camilla-saboia"
      ],
      underTheHood: [
        "Eu converso com você, desenho o site e construo as páginas. Verifico a navegação no celular antes de publicar."
      ],
      faq: [
        {
          question: "Você faz lojas virtuais?",
          answer: "Sim. A proposta define o que entra na loja e os acessos necessários."
        },
        {
          question: "Quem aprova o design?",
          answer: "Você aprova o design antes de eu começar o código."
        },
        {
          question: "Como começa o projeto?",
          answer: "A primeira conversa define o escopo e os próximos passos do site ou da loja."
        },
        {
          question: "Posso usar meu domínio?",
          answer: "Sim. A publicação é feita no seu domínio."
        }
      ],
    },
  },
]);

export const serviceAnchor = (slug: string): string => `servico-${slug}`;

export const servicesFor = (locale: Locale = 'pt-BR'): readonly SalesService[] =>
  locale === 'en' ? SALES_SERVICES_EN : SALES_SERVICES;

/** Services whose detail sub-page is published, as `<slug>` under the services base. */
export const detailSlugs = (locale: Locale = 'pt-BR'): string[] =>
  servicesFor(locale)
    .filter(service => service.href)
    .map(service => service.slug);

/** Detail cards are not linked from the legacy landing; the hub links `href` instead. */
export const SHOW_DETAIL_LINKS = false;

export const detailFor = (
  slug: string,
  locale: Locale = 'pt-BR',
): (SalesService & { detail: ServiceDetail }) | undefined => {
  const found = servicesFor(locale).find(service => service.slug === slug);
  return found?.detail ? (found as SalesService & { detail: ServiceDetail }) : undefined;
};
