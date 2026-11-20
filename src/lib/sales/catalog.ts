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
            'Conte o que deveria acontecer, o que acontece hoje e quem é afetado. Diga em qual plataforma o app foi criado, se souber. Na primeira conversa, alinhamos o escopo e o valor do diagnóstico.',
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
          question: 'O diagnóstico já inclui a correção?',
          answer:
            'O diagnóstico é um trabalho pago com escopo próprio. Depois de receber o relatório, você decide quais correções quer contratar.',
        },
        {
          question: 'Posso aproveitar o valor na correção?',
          answer:
            'O valor pago vira crédito na primeira fatura se a correção começar em até 60 dias da entrega do relatório. O crédito fica limitado ao valor da fatura e não é reembolso.',
        },
      ],
      offerFacts: [
        {
          label: 'A partir de',
          value: 'R$ 5.900, com o valor exato fechado na primeira conversa, antes de qualquer acesso.',
        },
        {
          label: 'Prazo típico',
          value: 'Em geral 5 dias úteis após o pagamento e o acesso de leitura, para um app com um repositório.',
        },
        {
          label: 'Crédito na correção',
          value:
            '100% do valor pago vira crédito na primeira fatura de correção se o trabalho começar em até 60 dias da entrega do relatório.',
        },
      ],
      workflow: [
        {
          title: 'Primeira conversa',
          text: 'Uma conversa curta para eu entender o app e dizer se o diagnóstico cabe.',
          icon: 'lucide:message-circle',
          points: ['30 minutos, sem custo.', 'Eu digo se cabe, o porte e o valor.', 'Escopo e prazo por escrito.'],
          summary: 'Você sabe o que entra antes de pagar.',
        },
        {
          title: 'Proposta e aceite',
          text: 'Você recebe a proposta e só depois do aceite o trabalho começa.',
          icon: 'lucide:file-text',
          points: [
            'Proposta com prazo e entregáveis.',
            'Pagamento integral do diagnóstico antes do acesso.',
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
            'Crédito do diagnóstico, se a correção começar em até 60 dias',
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
        'Crédito do diagnóstico na correção, em até 60 dias.',
      ],
      potential: [
        {
          icon: 'lucide:message-circle',
          title: 'Conversa sem custo',
          text: 'Em 30 minutos eu digo se o diagnóstico cabe no seu app.',
        },
        {
          icon: 'lucide:receipt-text',
          title: 'Preço e prazo antes do acesso',
          text: 'Valor e prazo vêm por escrito antes de qualquer acesso ao código.',
        },
        {
          icon: 'lucide:badge-check',
          title: 'Crédito na correção',
          text: 'O valor do diagnóstico abate a correção, se ela começar em até 60 dias.',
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
          text: "Valor e prazo entram na proposta."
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
          question: "Quanto custa?",
          answer: "O desenho tem valor fechado depois da primeira conversa. O valor da construção entra na proposta depois do desenho."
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
          text: "Definimos o recorte e o valor da primeira rotina."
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
          question: "Quanto custa?",
          answer: "O mapeamento tem valor fechado depois da primeira conversa. O valor da primeira rotina vem depois do mapeamento."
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
          question: "Quanto custa?",
          answer: "O valor fechado da imersão vem depois da primeira conversa."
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
          title: "Prazo e valor",
          text: "A proposta registra prazo e valor do projeto."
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
          summary: "A proposta registra o valor e o prazo do que entra no projeto."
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
        "sudadhara"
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
          question: "Quanto custa e quanto tempo leva?",
          answer: "A proposta registra o valor fechado e o prazo depois da primeira conversa."
        },
        {
          question: "Posso usar meu domínio?",
          answer: "Sim. A publicação é feita no seu domínio."
        }
      ],
      testimonial: "atelie-eh-pique"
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
