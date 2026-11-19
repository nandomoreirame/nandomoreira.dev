---
slug: pay-to-win-na-bolha-de-ia
title: "Pay-to-win na bolha da IA: entrar é de graça, continuar relevante não é"
summary: "Em 2016 quem começava com web estudava e trabalhava quase de graça. Em 2026 o plano free existe, mas o mercado cobra o plano pro pra você continuar relevante."
date: "2026-11-19"
publishedAt: "2026-11-19T15:31:15-03:00"
markers:
  - ia
  - agentes
  - carreira
art: calendar
extras:
  - "Plano de US$ 200 = 75% do salário mínimo (R$ 1.621)"
  - "Claude · ChatGPT · Cursor · Copilot · Ollama"
keyPoints:
  - "O plano free existe e é a porta de entrada. O que ele não dá é o modelo de ponta nem limite pra trabalhar o dia todo."
  - "Em 2016 o topo opcional de ferramentas custava de 16% a 35% do salário mínimo. Hoje o plano de US$ 200 custa 75%."
  - "Se o subsídio acabar, fica na frente quem tem condições ou uma empresa que pague a IA pro dev trabalhar e estudar. O resto fica pra trás."
snapshot:
  items:
    - label: "Dólar em 19/11/2026"
      value: "R$ 5,888 + IOF de 3,5%"
    - label: "Dólar médio de 2016"
      value: "R$ 3,4833 + IOF de 6,38%"
    - label: "Salário mínimo"
      value: "R$ 880 (2016), R$ 1.621 (2026)"
    - label: "Topo opcional 2016"
      value: "16% a 35% do mínimo"
    - label: "Plano de US$ 200"
      value: "75% do mínimo"
    - label: "Minha conta de IA"
      value: "~R$ 509 + US$ 25 (créditos)"
---

Em 2016, quem começava com web, PHP e JavaScript trabalhava e estudava quase de graça. O [VS Code](https://code.visualstudio.com/blogs/2016/04/14/vscode-1.0) tinha acabado de chegar na versão 1.0, em abril daquele ano, e o [Visual Studio Community](https://www.informationweek.com/it-leadership/microsoft-streamlines-visual-studio-pricing-structure) era grátis pra projetos open source, ensino e pequenas equipes. Repositório público no GitHub nunca custou nada.

Pra colocar o projeto no ar, o [Heroku](https://www.heroku.com/blog/dynos-pricing-ga/) tinha o plano Free, e uma VPS na [DigitalOcean](https://web.archive.org/web/20160208230818/www.digitalocean.com/?refcode=42241824138c) saía por US$ 5 por mês, perto de R$ 18,50 numa época em que o salário mínimo era [R$ 880](http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/decreto/d8618.htm). Nenhuma assinatura fazia o iniciante sair na frente do outro.

Eu mesmo, em 2016, quase não pagava nada: nem host, nem IDE, nenhuma assinatura pra trabalhar. Comecei a carreira usando Eclipse, NetBeans, Notepad++ e Sublime Text 2. Teve um tempo em que paguei uma hospedagem da Hostinger de uns R$ 49 e outro em que testei a DigitalOcean pra estudar, mas eram opcionais, ninguém precisava delas pra trabalhar num projeto ou entrar numa vaga.

Hoje o plano free existe, e dá pra entrar sem pagar. O que custa é o que vem depois da porta de entrada: continuar competitivo, e quem decide que você precisa disso.

## O plano free te deixa entrar

Dá pra começar hoje sem pagar nada. O [GitHub Copilot](https://github.com/features/copilot/plans) tem plano Free, o [Gemini CLI](https://geminicli.com/docs/resources/quota-and-pricing/) libera 1.000 requisições por dia com uma conta Google (segundo a doc, atualizada em 18/06/2026) e o [Ollama](https://ollama.com/pricing) cobra US$ 0 no pay-as-you-go, além dos modelos que rodam local. O plano grátis da Anthropic, por outro lado, [não inclui o Claude Code](https://claude.com/pricing).

Ninguém é proibido de começar. A diferença aparece em quem fica no free: limite baixo, e sem o modelo de ponta.

## O degrau de cima custa dólar e vem racionado

Os fornecedores vendem degraus de US$ 20 e US$ 100, e a maioria tem um de US$ 200; a OpenAI ainda tem um de US$ 500. Estes são os preços de 19/11/2026, sem imposto:

| Fornecedor | Degrau de US$ 100 | Degrau de US$ 200 ou mais |
|---|---|---|
| [Anthropic](https://claude.com/pricing) | Max | Ultra (US$ 200) |
| [OpenAI](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) | Pro 100 | Pro 200 e Pro 500 |
| [Cursor](https://cursor.com/docs/models-and-pricing) | Super | Ultra (US$ 200) |
| [GitHub Copilot](https://github.com/features/copilot/plans) | Max | não tem |
| [Ollama](https://ollama.com/pricing) | Max (para quem roda vários agentes) | não tem |

O detalhe que pesa é o racionamento. Na Anthropic, o modelo que o site descreve como o top (o Fable) entra só até metade do limite semanal no Max e no Ultra, então nem os US$ 200 dão o melhor modelo em tempo integral. Na OpenAI, o modo Ultrafast só existe no Pro 500. O Cursor cobra os modelos de terceiros (Claude, GPT, Gemini) à parte, a preço de lista de API. E em 29/09 a OpenAI anunciou uma redução na franquia do Pro 200 e depois cancelou, o que mostra que o limite pode mudar sem você ter feito nada.

## Quem obriga é o mercado, não o fornecedor

A adoção de IA é quase universal. No [Stack Overflow Developer Survey 2026](https://survey.stackoverflow.co/2026/ai/data/ai-code-agent), 65,5% dos respondentes usaram o Claude Code e 58,7% o Copilot no último ano (12.255 respostas). Entre os devs brasileiros da pesquisa do Código Fonte TV, [98,47% usam IA no trabalho](https://vivendodeti.com.br/salario-dev-brasil-2026-pesquisa-codigo-fonte/). Se todo mundo usa, usar não diferencia ninguém. O que diferencia é a intensidade do acesso.

Quem formulou isso melhor foi o Mustafa Orhun Kose, num [post no LinkedIn](https://www.linkedin.com/posts/cengineer13_software-development-has-become-a-pay-to-win-activity-7518917855778672640-ZmtG) que abre com "Software development has become a pay-to-win game". Ele separa pagar por uma IDE melhor de pagar pelo que parece ser capacidade de engenharia adicional: um dev pode rodar vários agentes e iterar o dia todo, o outro administra tokens ou espera o limite resetar.

O post, como ele publicou:

![Print do post de Mustafa Orhun Kose no LinkedIn, intitulado "Software development has become a pay-to-win game", em inglês, que contrasta pagar por uma IDE melhor com pagar por capacidade extra de engenharia e termina dizendo que dois devs de habilidade parecida podem ter tetos de produtividade bem diferentes, só pelo que podem pagar.](../../assets/posts/2026/pay-to-win-linkedin-mustafa.webp)

*Post de [Mustafa Orhun Kose, no LinkedIn](https://www.linkedin.com/posts/cengineer13_software-development-has-become-a-pay-to-win-activity-7518917855778672640-ZmtG).*

Pra quem está começando, isso tem uma consequência prática. Pra mostrar e manter experiência, você precisa saber usar os modelos de ponta e os fluxos com agentes que as empresas cobram, e esses modelos e limites só vêm nos planos pagos. Falo isso vivendo o mercado como programador sênior: pelo que eu vejo nas vagas que acompanho, a grande maioria exige isso pra você sair na frente dos outros candidatos, e quem concorre com você já está pagando. **Ninguém te obriga a pagar pra entrar. O mercado te obriga a pagar pra continuar relevante.**

Um usuário do Hacker News conta que tem colegas talentosos [só com o Copilot grátis](https://news.ycombinator.com/item?id=47666817), que "provavelmente serão filtrados em favor de colegas ricos com assinaturas de US$ 200/mês". Na mesma discussão, quem respondeu lembrou que estudante costuma ter acesso pela universidade, e que US$ 2.000 por mês ainda é mais barato que uma faculdade.

## O subsídio não muda a conta

A assinatura é subsidiada, segundo vários relatos. O Simon Willison conta que gasta o equivalente a [uns US$ 1.000 por mês em tokens](https://simonwillison.net/2026/jun/3/uber-caps-usage/) com cada um de dois fornecedores, pagando US$ 100 por fornecedor. O LeadDev fez a conta dele: [US$ 2.180 a preço por token contra US$ 200 pagos](https://leaddev.com/ai/cheap-ai-tokens-are-running-out). E o Fabio Akita, que usa isso todo dia, escreveu em [24/05/2026](https://www.akitaonrails.com/2026/05/24/dicas-e-toolkit-de-ia-do-akita-ai-jail-ai-memory-ai-usagebar/): "Pagar token direto é caro. Pagar plano mensal subsidiado sai muito mais barato."

O que acontece nas empresas mostra que o teto de gasto varia muito. Segundo o [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/whats-the-roi-of-software-engineers), um fundo quantitativo chegou a uma média de US$ 1.600 por dev por mês, com limite de US$ 25.000 por funcionário, enquanto uma empresa de capital aberto com 1.500 engenheiros limita em US$ 150. O mesmo artigo diz que tamanho da empresa e gasto em IA não têm relação.

Sobre o preço lá na frente, a Karol Attekita, no vídeo [A conta da IA chegou. E quem paga é o dev do futuro](https://www.youtube.com/watch?v=SW93RhgeFHo&t=572s), de 19/11/2026, explica que, pra conta fechar pra cadeia inteira (a ferramenta, o modelo e a infraestrutura), a IA deveria custar muito mais pra quem consome na ponta, e que isso não está acontecendo. Pra chegar na margem, segundo ela, as empresas "vão ter que aumentar o preço e a conta vai pesar não só pras empresas de tecnologia, mas pro desenvolvedor também". Ela lembra ainda que quem ficou dependente da ferramenta estaria disposto a pagar qualquer preço pra continuar usando.

Se o subsídio acabar, a conta sobe pra todo mundo. Mas a tese vale mesmo com o subsídio: com o preço abaixo do custo, quem consegue pagar já estuda e pratica com ferramentas que quem não paga nem testa.

## Em 2016 também tinha coisa paga

Em 2016 já existiam a [conta de desenvolvedor da Apple](https://techcrunch.com/2015/06/08/apples-new-developer-program-offers-ios-os-x-and-watchos-tools-for-99/) (US$ 99 por ano), o [GitHub privado](https://github.blog/news-insights/product-news/introducing-unlimited-private-repositories/) (US$ 7 por mês, ilimitado desde 11/05/2016), o [IntelliJ IDEA Ultimate](https://www.infoq.com/news/2015/11/intellij-idea-15/) (US$ 149 no primeiro ano) e o Visual Studio Professional com MSDN, a US$ 1.199 na licença nova e US$ 799 na renovação. Quase tudo isso tinha alternativa grátis: VS Code, Visual Studio Community, GitHub público, Heroku Free. Quem pagava por uma IDE melhor ou por um servidor pra hospedar projeto de estudo fazia isso por opção e por luxo, não pra sair na frente dos outros desenvolvedores no mercado de trabalho.

Dá pra medir o quanto custava o topo opcional. A conta usa o dólar médio de 2016 (R$ 3,4833, segundo o [Captário](https://captario.com.br/cotacao/dolar/2016)) e o [IOF de 6,38%](https://www1.folha.uol.com.br/mercado/2025/05/de-fhc-a-lula-iof-de-cartao-internacional-mudou-seis-vezes-nos-ultimos-20-anos-veja-grafico.shtml) do cartão no exterior, e o de hoje (R$ 5,888 em 19/11/2026, pelo [InfoMoney](https://www.infomoney.com.br/mercados/dolar-hoje-abertura-fechamento-comercial-turismo-19112026/), com IOF de 3,5%). Em 2016:

- VPS de US$ 10, GitHub, IntelliJ Ultimate (US$ 149 divididos por 12) e a conta da Apple (US$ 99 por 12) somam uns US$ 38 por mês, perto de R$ 140, ou 16% do salário mínimo.
- Pela trilha Microsoft (VPS, GitHub e o Visual Studio Professional na renovação), dá US$ 84 por mês, uns R$ 310, ou 35% do mínimo.

Em 2026, o plano de US$ 200 sai por uns R$ 1.219, 75% do salário mínimo de R$ 1.621. Com uma VPS junto, vai a 79%.

O dólar não explica isso: ele subiu 69% de 2016 pra hoje, e o salário mínimo subiu 84%. O que pesa é o preço em dólar do topo, que foi de US$ 38 a US$ 84 por mês pra US$ 200 a US$ 500. E a natureza mudou. Uma IDE de US$ 149 não escrevia código por você; o token é capacidade de trabalho, recorrente e proporcional ao que você entrega.

Essas contas são estimativas minhas a partir dos preços de cada fonte, sem a margem do banco, e comparam coisas diferentes (ferramenta contra capacidade). Valem como ordem de grandeza.

## No Brasil, a conta vem em dólar

A OpenAI e a Anthropic [não têm preço em reais](https://exame.com/tecnologia/examelab/quanto-do-seu-salario-vai-embora-com-uma-assinatura-de-ia-veja-a-conta/); a cobrança é em dólar, muda mês a mês e o IOF entra por cima. A Exame calculou em setembro, com o dólar a R$ 5,40, que o plano de US$ 200 era 69% do mínimo. De lá pra cá o dólar subiu mais ou menos 9%. O Google é a exceção: cobra em reais, R$ 96,99 no AI Pro.

Contra a remuneração média declarada na [pesquisa salarial do Código Fonte TV](https://pesquisa.codigofonte.com.br/2026) (17.046 respondentes, amostra por conveniência e com viés de audiência), os US$ 200 ficam em 24% do salário de um júnior (R$ 5.060,34), 14,4% de um pleno (R$ 8.466,52) e 8,3% de um sênior (R$ 14.607,85). É por isso que "US$ 200 é pouco" funciona pra quem já está lá em cima e não funciona pra base.

## Onde a tese perde força

Modelo aberto fecha boa parte da distância. No Code Arena WebDev de 04/10/2026, o melhor aberto (Kimi K3) estava em 4º, com 1.674 pontos, contra 1.765 do primeiro, que é fechado ([Danube Labs](https://danubelabs.net/en/blog/best-open-weight-coding-models)). Planos de US$ 6 a US$ 10 dão acesso a vários desses modelos ([KDnuggets](https://www.kdnuggets.com/7-best-ai-coding-plans-for-10-or-less-in-2026)). Quem paga US$ 6 consegue produzir. Por isso o pay-to-win aqui é "pagar pra ficar um pouco na frente", e não "pagar pra existir". Essa é a formulação que eu assino.

Paralelismo tem teto humano, e é o contra-argumento mais forte contra a parte de rodar vários agentes. O Simon Willison diz, em tradução livre, que consegue subir quatro agentes em paralelo e às 11h da manhã já está esgotado. A frase está no texto do [Addy Osmani](https://addyosmani.com/blog/cognitive-parallel-agents/), que fala em 3 a 4 threads como teto pessoal. O [Peter Fulop](https://peterfulop.tech/p/parallel-agents-hit-a-human-limit-faster-than-a-system-limit/) acha dois confortável e três possível se as tarefas forem bem separadas. Se o teto são 3 ou 4 agentes, isso cabe num plano de US$ 100 ou menos, o que enfraquece o "só quem paga mais vai na frente" (é interpretação, ninguém mediu).

A produtividade também é incerta. O [estudo da METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) com 16 devs experientes e 246 tarefas, no começo de 2025, achou os devs 19% mais lentos com IA, mesmo eles achando que tinham ficado 20% mais rápidos. A própria página avisa que o resultado está desatualizado. A [atualização de 2026](https://metr.org/blog/2026-02-24-uplift-update/) trouxe ganhos de 18% e 4%, ambos estatisticamente inconclusivos, e a METR diz que o dado é pouco confiável, em parte porque devs que não aceitavam trabalhar sem IA saíram do estudo. Também não achei estudo controlado de vários agentes contra um agente só. O que existe são relatos de empresas, como a Ix Technologies, que segundo o Pragmatic Engineer gasta US$ 3.000 por dev por mês e diz que a dupla faz o trabalho de 5 a 7 pessoas, ao lado de empresas em que, nas palavras de um engenheiro, a velocidade "não aumentou muito".

## O Akita paga, usa e discorda de parte disso

O [Fabio Akita](https://www.akitaonrails.com) é um dev brasileiro que usa isso pesado e escreve o que paga. Ele paga do próprio bolso (em [14/05/2026](https://www.akitaonrails.com/2026/05/14/terminando-maratona-ia-sucesso-ou-fracasso/) ele escreveu: "Eu estou aposentado, não preciso cobrar nada"). Em fevereiro de 2026 ele disse que usava o plano Max 5x, "que acho que custa uns USD 100, ou seja, cerca de USD 6 por dia" ([post de 01/02/2026](https://www.akitaonrails.com/2026/02/01/vibe-code-fiz-um-editor-de-markdown-do-zero-com-claude-code-frankmd-parte-2/)). Em abril, no Max 20x, o limite semanal bateu 100% e ele teve gasto extra acima de R$ 300: "Pra quem acha que IA generativa vira grátis depois que você assinou o plano, os boletos discordam" ([09/04/2026](https://www.akitaonrails.com/2026/04/09/como-a-elevenlabs-nao-foi-morta-pelo-qwen3-tts/)).

A conta do subsídio ele confirma. Na tabela do [post de 05/04/2026](https://www.akitaonrails.com/2026/04/05/testando-llms-open-source-e-comerciais-quem-consegue-bater-o-claude-opus/), pra quem usa pesado, "o Max 20x a $200/mês sai mais barato que pagar Opus por token no OpenRouter (~$450/mês)". E ele alterna entre o Claude Code e o Codex "porque os planos têm limites e eu trabalho muitas horas seguidas" ([24/05/2026](https://www.akitaonrails.com/2026/05/24/dicas-e-toolkit-de-ia-do-akita-ai-jail-ai-memory-ai-usagebar/)). Na mesma tabela, o degrau de entrada é o do meu argumento: um modelo grátis mas com limite de uso, e, no degrau pago, o "Pro a $20/mês cobre uso leve".

Ao vivo, ele fala disso também. Na [palestra de 28/05/2026, "Minha Experiência com Agile Vibe Coding"](https://www.youtube.com/watch?v=U3bZavG8qQY&t=2358s), ele conta o uso intenso de IA e batiza o método: "agora eu chamo isso de agile vibe coding", feito de teste, checagem, monitoramento, revisão e de jogar fora o código que não funciona. Nela ele volta ao subsídio ("Gaste todos os tokens aproveitando agora que ele tá hiper subsidiado e tá hiper barato"), aos US$ 2.000 que diz serem baratos, somando o Claude Max 20x e o ElevenLabs num projeto de tradução, e ao mercado que já tinha estourado com os layoffs de 2022.

Ele discorda de parte da tese, e três dos pontos dele eu precisei aceitar:

- Sobre agentes em paralelo, em [25/04/2026](https://www.akitaonrails.com/2026/04/25/llm-benchmarks-vale-a-pena-misturar-2-modelos/): "gastar fim de semana montando orquestração de cinco agentes em paralelo pra economizar $30/mês de token, antes de você ter validado se o produto que você tá construindo presta" é teatro.
- Sobre habilidade, em 14/05/2026: "IA não substitui um bom programador. IA reflete e acelera quem você é." Isso é compatível com a tese (dinheiro sem habilidade dá volume, não vantagem), mas tira o peso do "pague e ganhe".
- Sobre modelo aberto, no ranking de [30/07/2026](https://www.akitaonrails.com/2026/07/30/novo-llm-benchmark-refiz-todos-os-testes/): o Kimi K3, no plano Moderato, empatou com o Claude Opus 5 (95 pontos cada) e ficou a 1 ponto do primeiro.

No argumento de 2016 contra 2026, ele também mexe. Pro iniciante, [escreveu em 16/10/2026](https://www.akitaonrails.com/2026/10/16/estamos-no-futuro-carros-voam-e-nao-temos-mais-que-fazer-html-css/) que "O mercado vai premiar quem fizer esse esforço extra" e que "Adaptar-se inclui aceitar que a entrada ficou mais competitiva". Isso apoia a ideia de que é o mercado quem cobra. Mas ele não diz que a barreira é a assinatura: diz que é projeto real, ler o código, estudar. E atribui o endurecimento do mercado à bolha que estourou com os layoffs do fim de 2022, "ANTES do advento das LLMs pra programação" ([08/02/2026](https://www.akitaonrails.com/2026/02/08/rant-ia-acabou-com-programadores/)).

O custo é o ponto em que eu concordo com ele. Em [25/04/2026](https://www.akitaonrails.com/2026/04/25/llm-benchmarks-vale-a-pena-misturar-2-modelos/) ele escreveu: "Assinaturas de $20-200/mês são triviais comparadas com qualquer outro custo de aprendizado profissional. Gasta-se mais com cursos online ruins ou fim de semana de balada." Ele fala como dev sênior, aposentado e em dólar, sem citar câmbio, IOF nem salário, e por isso a conta em reais lá de cima importa pra base. Mas a frase dele reforça o meu ponto. Se US$ 20 a 200 por mês é trivial, pagar uma recorrência mensal virou obrigação do programador pra trabalhar e estudar o hype da IA. Quem não paga fica pra trás, e o mercado, pelo que eu vejo nas vagas que acompanho, exige isso na maioria delas pra você ficar no nível de quem paga.

## O que eu pago hoje

Este mês a minha conta de IA fechou em cerca de R$ 509 mais US$ 25 em créditos do JEVI (TypeSafe.ai), que contratei agora e uso por créditos. O Claude Pro sai R$ 110,00. O X Premium, que inclui Grok, Cursor e Grok Bot, está em R$ 77,45 com desconto até 4/12/2026. O OpenCode Go Plus custou US$ 40, que viraram R$ 224,53 no recibo (dólar a R$ 5,6131). O Google AI Pro Family sai R$ 96,99: a conta família é compartilhada com a minha esposa, mas a fatura inteira é minha, todo mês. Fora da conta recorrente, em outubro comprei R$ 90,00 de uso extra pré-pago do Claude.

Em cada projeto, os agentes que ficaram ativos este mês foram o Claude Code, o Grok, o Codex, o Agy (a CLI do Antigravity) e o OpenCode. Rodo mais de um, sim. O Claude Code e o Grok são os fixos de todo mês. Cancelei o OpenCode e estou reavaliando o Codex, o Antigravity (que vem pelo Google AI Pro) e o JEVI, pra ver se ele fica no mês que vem.

Em dezembro a conta recorrente cai pra R$ 361,89: o Claude Pro (R$ 110,00), o X Premium a R$ 154,90 e o Google AI Pro Family (R$ 96,99), já sem o OpenCode. Os créditos do JEVI ficam fora dessa conta, porque ainda não sei se continuo com ele.

## Quando o limite acaba, eu fico parado

Quando bato o limite de 5 horas ou o semanal dos meus agentes, eu fico ocioso. Saio da frente do terminal e vou ler um pouco, assistir a um vídeo, escutar um podcast ou fazer coisas que humanos fazem: comer ou cuidar dos meus hobbies. É o racionamento do degrau de cima aparecendo na minha rotina.

Se o subsídio acabasse, eu não sei o que faria. Não bolei uma estratégia pra isso, e esse é o meu ponto: quando ficar ainda mais caro, só vai ficar na frente quem tem condições de pagar ou o privilégio de trabalhar numa empresa que paga a IA pro dev trabalhar e estudar. O resto fica pra trás.

`429 Too Many Requests`
