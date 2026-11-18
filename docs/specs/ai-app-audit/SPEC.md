# Auditoria e correção de apps feitas com IA

## Pesquisa

O serviço atende fundadores e empresas sem equipe técnica que já têm usuários ou dados reais em um sistema web. A página de vendas existente concentra a oferta em criar sites e lojas. A [AVEX](https://avexlab.com.br/solucoes/vibe-to-production) descreve revisão e sustentação. A [JP Systems](https://www.jp-systems.pt/auditoria-apps-feitas-com-ia) descreve sintomas em sistemas com usuários. A nova oferta explica como Fernando investiga, planeja e corrige o sistema com o processo RPI.

## Requisitos

- **REQ-001** QUANDO o visitante abrir a página do serviço ENTÃO o site DEVE apresentar a oferta no idioma da rota.
- **REQ-002** QUANDO o visitante consultar a oferta ENTÃO a página DEVE explicar o diagnóstico pago, as correções separadas e as verificações antes de publicar.
- **REQ-003** QUANDO o visitante acessar a página inicial ENTÃO o site DEVE oferecer um link para a página do serviço no site principal e no idioma atual.
- **REQ-004** QUANDO o visitante seguir o link de contato da oferta ENTÃO o site DEVE selecionar o serviço de auditoria e usar a rota localizada no retorno do formulário.

## Plano de implementação

1. Confirmar que a rota do site principal responde com o conteúdo da oferta.
2. Registrar a oferta bilíngue no site principal.
3. Usar o leiaute e o formulário de contato do site principal.
4. Verificar as rotas, os links de entrada, o formulário e os portões do projeto.

## Verificação

Os testes confirmaram HTTP 200 e a URL canônica do site principal nos dois idiomas. A rota do catálogo de vendas retornou 404. A validação do formulário preservou o assunto da auditoria e o idioma. O navegador confirmou a navegação por teclado e a largura da página a 390 e 1280 pixels.
