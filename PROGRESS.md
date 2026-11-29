# Vistanology Medical Studio — Progresso

Última atualização: 29/11/2026.

## Estado atual

O Vistanology Medical Studio está completo e validado localmente como uma ferramenta reutilizável para criar sites de profissionais e clínicas da área da saúde. Não é a página institucional da Vistanology nem um portfólio fixo de demonstrações: é uma biblioteca de bases editáveis com prévia ao vivo, recursos de conversão e exportação.

Além dos sites médicos completos, o Studio possui um modo de contato social para profissionais autônomos que atendem somente por WhatsApp e Instagram. Nesse modo, telefone fixo, e-mail e endereço ficam ocultos no editor e no site gerado, sem apagar dados previamente preenchidos.

O workspace também inclui o **Vistanology Agenda & Contratos**, um MVP comercial local com clientes, agenda de reuniões, propostas, modelos de contrato, agendamento público e aceite digital demonstrativo. Todos os dados são fictícios e permanecem no navegador; não há backend, autenticação, notificações, integração com calendário ou assinatura eletrônica certificada.

O projeto está publicado em https://vistanology.github.io/vistanology-medical-studio/ pelo GitHub Pages, com o build estático no branch `gh-pages`. O código-fonte está em https://github.com/Vistanology/vistanology-medical-studio na branch `main`. Nenhum domínio personalizado ou DNS foi configurado.

## Produto implementado

- Biblioteca com quatro modelos de landing page: Editorial, Clínica, Impacto e Essencial.
- Doze presets médicos: Cardiologia, Dermatologia, Ginecologia, Ortopedia, Neurologia, Oftalmologia, Pediatria, Psiquiatria, Nutrição, Clínica médica, Odontologia e Medicina do trabalho.
- Oito presets sociais: Personal trainer, Nutrição, Psicologia, Fisioterapia, Estética, Massoterapia, Quiropraxia e Enfermagem.
- Campo de profissão ou especialidade com sugestões e adaptação por texto livre.
- Modo de contato completo ou social, com seletor no editor e preservação dos campos ocultos.
- CTA e contato flutuante com prioridade para WhatsApp e fallback para Instagram no modo social.
- Exemplos sociais com nomes e identidades fictícios, sem perfis ou contatos reais vinculados.
- Os presets substituem textos, serviços, perguntas, foto, cargo e paleta, mas preservam o nome do profissional e da clínica.
- Editor visual dividido em Conteúdo, Aparência, Seções e SEO.
- Edição e reordenação de serviços, diferenciais e perguntas frequentes.
- Upload e otimização local de retrato, cores, identidade rápida e seções visíveis.
- WhatsApp com número normalizado e mensagem inicial personalizada.
- Contato flutuante de WhatsApp ou telefone no site gerado.
- SEO configurável com title, description, canonical, Open Graph, Twitter Card, favicon e JSON-LD `MedicalBusiness`.
- Cartão social PNG 1200 × 630 gerado localmente com as cores e a identidade do projeto.
- Checklist de publicação no painel de SEO.
- Prévia ao vivo responsiva em desktop, tablet e mobile.
- Salvamento automático no navegador.
- Biblioteca de projetos salvos com duplicação, exclusão e importação JSON validada.
- Exportação de site em HTML independente, com CSS e fotografia incorporados.
- Exportação do projeto editável em JSON e rota limpa para visualização do site gerado.
- Fotografias profissionais locais do Unsplash e Pexels, tipografia auto-hospedada e créditos acessíveis.
- Identidade visual navy, off-white e dourado discreto, com hairlines, grids generosos e movimento contido.

### Agenda & Contratos

- Painel premium com visão geral, indicadores, próximos encontros e pipeline comercial.
- Agenda semanal com criação, edição, confirmação, conclusão, cancelamento e exclusão de reuniões.
- Central de clientes com estágio, contatos, observações e histórico de reuniões e contratos.
- Contratos e propostas com busca, filtros, edição, envio, link público e exportação JSON do workspace.
- Três modelos jurídicos operacionais com variáveis, advertência de revisão profissional e renderização consistente.
- Agendamento público em três etapas, com bloqueio de conflitos de horário e criação automática de lead.
- Página pública de revisão e aceite com validação do e-mail cadastrado e registro de concordância.
- Dados fictícios, salvamento local validado e restauração da demonstração.

### Acabamento revisado

- Hierarquia visual, espaçamento, contraste e estados de interação refinados no painel, na agenda, nos cartões, nos formulários e nas páginas públicas.
- Pipeline da visão geral conectado aos filtros de contratos por URL, com atualização consistente ao restaurar a demonstração.
- Contratos recentes apresentados em tabela no desktop e em cartões compactos abaixo de 1180 px, sem rolagem horizontal.
- Agenda com indicação acessível do dia atual, capitulação correta das datas em português e ação “Hoje” alinhada à data computada.
- Tipografia do documento contratual ampliada para leitura confortável e contraste do número do contrato corrigido.
- Agendamento com ícones distintos por serviço, campos e mensagens de erro reutilizáveis, horários indisponíveis mais claros e link de reinício compatível com subdiretório.
- Aceite protegido contra estado desatualizado do contrato, campos mobile com 16 px para evitar zoom e movimento reduzido respeitado em todos os componentes refinados.

## Arquitetura

- React 19, TypeScript estrito, Vite 8, React Router 7, Vitest, Testing Library e Playwright.
- Modelo de dados centralizado e versionado em `src/data/studio.ts`.
- Schema `SiteProject` versão 3 com migração automática de projetos versões 1 e 2; projetos antigos usam o modo de contato completo.
- Presets médicos e sociais unificados em `src/data/studio.ts`, com conteúdo social separado em `src/data/socialProfessions.ts`.
- Persistência local e validação de importação em `src/lib/projects.ts`.
- Normalização de WhatsApp brasileiro e internacional em `src/lib/contact.ts`.
- Cálculo de contraste e foreground acessível em `src/lib/color.ts`.
- Renderização do site do cliente em `src/components/GeneratedSite.tsx`, com suporte a prévia imersiva sem `<main>` aninhado.
- Estilos isolados do site gerado em `src/lib/generatedSiteStyles.ts`.
- Exportação HTML, SEO, JSON-LD e download de arquivos em `src/lib/exportSite.tsx`.
- Geração do cartão social em `src/lib/shareCard.ts`.
- Otimização local de imagens em `src/lib/image.ts`.
- Editor em `src/pages/EditorPage.tsx`, com painéis reutilizáveis em `src/components/editor/`.
- Biblioteca em `src/pages/HomePage.tsx`.
- CSS do produto em `src/studio.css`; estilos compartilhados em `src/styles.css`.
- Domínio comercial, dados fictícios e modelos em `src/data/commercial.ts`.
- Persistência validada do workspace em `src/lib/commercialStorage.ts`, na chave `vistanology-commercial-v1`.
- Painel comercial em `src/pages/CommercialPage.tsx` e estilos isolados em `src/commercial.css`.
- Documento reutilizável em `src/components/commercial/ContractDocument.tsx`.
- Agendamento público em `src/pages/BookingPage.tsx` e aceite em `src/pages/ContractAcceptancePage.tsx`.
- Rotas de editor, prévia, sistemas, agendamento e contrato usam layout imersivo, sem cabeçalho e rodapé da biblioteca.
- Assets públicos usam `import.meta.env.BASE_URL`, permitindo raiz de domínio ou subdiretório.
- Imagens enviadas são redimensionadas e convertidas para WebP no próprio navegador.
- Links de contato são normalizados e metadados exportados são escapados.
- Imagens incorporadas permanecem como data URLs no HTML independente.

## Rotas públicas e fluxos

- `/` — biblioteca do Studio, modelos, especialidades, extras, projetos salvos e importação.
- `/editor/novo` — criação de projeto e abertura do editor; aceita `template`, `especialidade`, `profissao` e `modo=social`.
- `/editor/:projectId` — edição de projeto salvo.
- `/preview/:projectId` — visualização limpa do site gerado.
- `/creditos` — atribuições de fotografias, ícones e fontes.
- `/privacidade` — funcionamento do armazenamento local, das exportações e das demonstrações comerciais.
- `/sistemas/agenda-contratos` e `/sistemas/agenda-contratos/:view` — painel comercial local.
- `/agendar` — solicitação pública de reunião com dados fictícios.
- `/contrato/:id` — revisão e aceite digital demonstrativo de contrato salvo no navegador.
- Rotas legadas de `/demos`, `/demos/:specialty`, `/sobre`, `/metodologia`, `/recursos`, `/planos`, `/contato` e `/studio` redirecionam para os fluxos atuais.
- Rota desconhecida — página 404 acessível com `noindex` e recuperação segura da rota original.

## GitHub Pages e domínio próprio

A publicação atual usa o branch `gh-pages` como fonte do GitHub Pages. Essa opção dispensa o escopo `workflow` do token e mantém o site estático com HTTPS. O workflow de Actions foi preservado localmente em `.research/deploy-pages.yml`, mas não faz parte da branch publicada.

### Repositório publicado

- Código-fonte: https://github.com/Vistanology/vistanology-medical-studio
- Site: https://vistanology.github.io/vistanology-medical-studio/
- Branch principal: `main`.
- Branch de publicação: `gh-pages`, com `.nojekyll` e o conteúdo de `dist/`.
- Links profundos usam a página 404 personalizada e a recuperação client-side da rota original.

### Atualizar a publicação

```bash
export PATH="/c/Users/illib/Documents/medicos/.tools/node-v24.22.1-win-x64:$PATH"
MSYS_NO_PATHCONV=1 VITE_BASE_PATH=/vistanology-medical-studio/ npm run build
MSYS_NO_PATHCONV=1 VITE_BASE_PATH=/vistanology-medical-studio/ npm run prerender
```

Copiar o conteúdo final de `dist/` para o branch `gh-pages`, commitar e enviar esse branch. No Git Bash do Windows, `MSYS_NO_PATHCONV=1` evita a conversão indevida de caminhos.

### Domínio próprio

- O domínio real ainda não foi fornecido ou registrado.
- Quando existir, configurar o hostname em Settings → Pages e adicionar o arquivo `CNAME` ao branch `gh-pages`.
- Para subdomínio, criar um CNAME apontando para o endereço GitHub Pages do repositório.
- Para domínio raiz, usar os registros A indicados pelo GitHub Pages.
- Aguardar a verificação e ativar HTTPS antes de divulgar o endereço.

## Validação realizada

| Verificação | Resultado |
| --- | --- |
| `npm test` | 92 testes aprovados em 13 arquivos |
| `npm run test:e2e` | 103 aprovados, 3 ignorados intencionalmente no desktop, 0 falhas |
| Auditorias WCAG 2.2 AA | 16 auditorias em desktop e mobile, incluindo editor social, painel, agendamento e contrato, 0 violações |
| Rotas em desktop e mobile | 11 estados verificados, sem erros de runtime ou overflow horizontal |
| Overflow adicional | 7 rotas comerciais e públicas em 6 larguras, de 320 a 1440 px, sem overflow |
| Redirecionamentos legados | 7 redirecionamentos verificados em desktop e mobile |
| Fluxo dinâmico | Criação, edição, salvamento, recarga e prévia sem erros |
| Fluxo comercial | Cliente e reunião persistidos; contrato enviado; lead criado pelo agendamento; aceite registrado |
| Pipeline e filtros | Visão geral abre o filtro correspondente na central de contratos em desktop e mobile |
| Apresentação responsiva | Cartões compactos de contratos verificados no mobile; tabela preservada no desktop |
| Conflitos de agenda | Horários sobrepostos são bloqueados no agendamento público |
| SEO e cartão social | Metadados, canonical, JSON-LD e download PNG verificados no navegador |
| Profissões e especialidades | Sugestões preservam a identidade profissional; Nutrição é resolvida pelo modo de contato |
| Modo social | Criação, campos ocultos, WhatsApp, fallback de Instagram, persistência e exportação em desktop e mobile |
| Upload local | Retrato convertido para WebP e refletido na prévia |
| Exportações | HTML e JSON baixados; JSON importado novamente com sucesso |
| `npm run build` | TypeScript e Vite aprovados na raiz, em `/repo/` e na base da URL publicada |
| `npm run prerender` | 3 páginas públicas e a 404 geradas em `dist/` nas três bases |
| Build de produção | 16 combinações de rota e dispositivo em `/repo/`, sem erros de runtime, respostas com falha ou overflow |
| Site publicado | 20 combinações de rota e dispositivo na URL real, sem erros de runtime, assets ausentes ou overflow |
| Links profundos | Fallback 404 do GitHub Pages recupera painel, agenda, clientes, contratos, modelos, agendamento, contrato e rotas legadas |
| Inspeção social | Home, oito profissões, editor, site gerado e contato em desktop e mobile |
| Sitemap | URL base válida aceita; credenciais, query e fragmento rejeitados |
| `npm audit` | 0 vulnerabilidades |
| Inspeção visual | Home, editor, site gerado, painel, agenda, clientes, contratos, modelos, agendamento e aceite em desktop e mobile |

Capturas de revisão visual: `.research/visual/`; comparativos do acabamento em `.research/polish/`; validação adicional de produção e capturas do site publicado em `.research/commercial/`.

Bundle de produção atual aproximado: 274,15 KB JavaScript / 87,74 KB gzip no entrypoint; editor 241,15 KB / 74,35 KB gzip; painel comercial 42,79 KB / 10,31 KB gzip; agendamento 10,94 KB / 3,68 KB gzip; aceite 5,34 KB / 1,98 KB gzip; CSS 139,52 KB / 27,68 KB gzip. Rotas possuem carregamento separado.

## Segurança, privacidade e acessibilidade

- Projetos, contatos, fotos, clientes, reuniões e contratos ficam no navegador; não há transmissão para um servidor.
- O aceite demonstrativo não comprova identidade e não substitui assinatura eletrônica certificada.
- O JSON importado passa por validação de formato antes de entrar na biblioteca.
- O modo social não inclui telefone, e-mail ou endereço no site e no JSON-LD, mesmo quando existem valores antigos no projeto.
- Links de contato e URLs canônicas são normalizados para evitar valores inválidos.
- A exportação valida e decodifica a fotografia antes de incorporá-la ao HTML independente.
- A recuperação de deep links rejeita destinos externos, protocolos inválidos e caminhos fora da base.
- Formulários e ações possuem rótulos, foco visível, mensagens de erro associadas e estados acessíveis.
- O indicador de salvamento continua acessível a leitores de tela no editor mobile.
- Há suporte a `prefers-reduced-motion` e navegação por teclado.
- O site gerado não inclui cookies, pixels ou analytics.
- Dados de pacientes não devem ser inseridos no Studio.

## Limitações explícitas

- Não há backend, autenticação, CMS, sincronização entre dispositivos, notificações ou integração real com calendário.
- A agenda e o aceite são demonstrações locais; links públicos só encontram dados salvos no mesmo navegador.
- O modo social do Studio organiza a presença digital e os links de contato; o Agenda & Contratos é um módulo separado e ainda não está conectado a ele.
- Limpar os dados do navegador remove os projetos locais; exportar o JSON e o HTML é necessário para manter cópias.
- O HTML exportado é uma página estática e não possui formulário com envio automático.
- Conteúdo clínico, jurídico e regulatório precisa de revisão antes da publicação de cada site real.
- A URL pública está definida, mas o sitemap opcional ainda não foi gerado.
- Modelos 3D, briefing comercial e páginas da versão anterior não fazem mais parte do fluxo atual.

## Próximos passos externos

1. Gerar o sitemap com `VITE_SITE_URL=https://vistanology.github.io/vistanology-medical-studio/` e incluí-lo na publicação, se desejado.
2. Registrar o domínio desejado, configurar o `CNAME` e apontar o DNS.
3. Revisar textos, registros profissionais, consentos e requisitos do conselho competente para cada site publicado.
4. Definir um processo de backup dos arquivos JSON e HTML exportados.
5. Para vender o Agenda & Contratos, implementar backend, autenticação, permissões, notificações, calendário, trilha de auditoria e assinatura eletrônica certificada antes de aceitar dados reais.
6. Novos commits e pushes somente quando solicitados; a autorização atual se refere à publicação já realizada.

## Como retomar

Runtime portátil em `.tools/node-v24.22.1-win-x64/`.

```bash
export PATH="/c/Users/illib/Documents/medicos/.tools/node-v24.22.1-win-x64:$PATH"
npm run dev
npm test
npm run test:e2e
npm run build
npm run prerender
```
