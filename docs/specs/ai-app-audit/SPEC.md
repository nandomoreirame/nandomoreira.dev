# Auditoria e correção de apps feitas com IA

## Pesquisa

O serviço atende fundadores e empresas sem equipe técnica que já têm usuários ou dados reais em um sistema web. A página de vendas existente concentra a oferta em criar sites e lojas. A [AVEX](https://avexlab.com.br/solucoes/vibe-to-production) descreve revisão e sustentação. A [JP Systems](https://www.jp-systems.pt/auditoria-apps-feitas-com-ia) descreve sintomas em sistemas com usuários. A nova oferta explica como Fernando investiga, planeja e corrige o sistema com o processo RPI.

## Requisitos

- **REQ-001** QUANDO o visitante abrir a página do serviço ENTÃO o site DEVE apresentar a oferta no idioma da rota.
- **REQ-002** QUANDO o visitante consultar a oferta ENTÃO a página DEVE explicar o diagnóstico pago, as correções separadas e as verificações antes de publicar.
- **REQ-003** QUANDO o visitante acessar a página inicial ou o catálogo de vendas ENTÃO o site DEVE oferecer um link para a página do serviço no idioma atual.
- **REQ-004** QUANDO o visitante abrir o formulário da oferta ENTÃO o site DEVE selecionar o serviço de auditoria e usar a rota localizada no retorno do formulário.

## Plano de implementação

1. Registrar um teste de rota que falhe com 404.
2. Registrar a oferta bilíngue no catálogo e na validação existente do formulário.
3. Reutilizar as seções de venda e adequar a mensagem ao diagnóstico de sistemas existentes.
4. Verificar as rotas, os links de entrada, o formulário e os portões do projeto.

## Verificação

O teste da rota retornou 404 antes da implementação. A suíte verificou as duas versões da oferta e o retorno do formulário com dados inválidos. O build local confirmou os links de entrada, a navegação por teclado e a largura das páginas a 390 e 1280 pixels.
