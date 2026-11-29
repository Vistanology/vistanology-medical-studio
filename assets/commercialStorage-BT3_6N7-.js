import{o as e}from"./index-DIeGqyZd.js";var t={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};t.node;var n=e(t),r=[{id:`diagnostico`,name:`Diagnóstico inicial`,duration:30,description:`Uma conversa para entender o momento e mapear próximos passos.`},{id:`comercial`,name:`Reunião comercial`,duration:45,description:`Apresentação de escopo, investimento e condições de trabalho.`},{id:`consultoria`,name:`Sessão de consultoria`,duration:60,description:`Encontro aprofundado para analisar desafios e oportunidades.`}],i=[{id:`servicos`,name:`Prestação de serviços`,category:`Operação`,description:`Estrutura para projetos com escopo, entregas, marcos e investimento definidos.`,includes:[`Escopo e entregas`,`Marcos do projeto`,`Condições de pagamento`,`Confidencialidade`],content:`CONTRATO DE PRESTAÇÃO DE SERVIÇOS

1. PARTES
O presente contrato é celebrado entre Vistanology, doravante CONTRATADA, e {{cliente}}, {{empresa}}, doravante CONTRATANTE.

2. OBJETO
A CONTRATADA prestará os serviços de {{servico}}, conforme escopo, entregas e cronograma acordados entre as partes.

3. INVESTIMENTO
O valor total acordado é de {{valor}}, com pagamento e vencimentos definidos em proposta comercial aprovada.

4. PRAZO
O projeto terá início após a confirmação do aceite e o pagamento da primeira parcela, quando aplicável. O cronograma poderá ser ajustado mediante acordo escrito.

5. RESPONSABILIDADES
A CONTRATANTE fornecerá materiais, acessos e informações necessários dentro dos prazos combinados. A CONTRATADA executará os serviços com diligência e informará eventuais impedimentos.

6. CONFIDENCIALIDADE
As partes manterão sigilo sobre informações não públicas acessadas durante a execução do projeto.

7. ACEITE
O aceite digital registrado neste documento confirma a concordância com os termos apresentados.`},{id:`consultoria`,name:`Consultoria estratégica`,category:`Estratégia`,description:`Modelo enxuto para ciclos de consultoria, diagnóstico e acompanhamento.`,includes:[`Objetivo da consultoria`,`Encontros previstos`,`Entregáveis`,`Sigilo profissional`],content:`CONTRATO DE CONSULTORIA ESTRATÉGICA

1. PARTES
Este contrato estabelece a relação entre Vistanology, CONTRATADA, e {{cliente}}, {{empresa}}, CONTRATANTE.

2. OBJETO
A consultoria terá como foco {{servico}}, com encontros de diagnóstico, análises e recomendações práticas.

3. ENTREGÁVEIS
Ao final do ciclo, a CONTRATADA entregará um relatório com prioridades, recomendações e um plano de ação sugerido.

4. INVESTIMENTO E CONDIÇÕES
O investimento total é de {{valor}}. Datas, formas de pagamento e eventuais despesas serão confirmadas por escrito antes do início.

5. LIMITES DO SERVIÇO
A consultoria oferece recomendações estratégicas e não substitui assessoria jurídica, contábil, tributária ou regulatória específica.

6. CONFIDENCIALIDADE
As informações compartilhadas durante a consultoria serão tratadas como confidenciais pelas partes.

7. ACEITE
O aceite digital registrado neste documento confirma a concordância com os termos apresentados.`},{id:`parceria`,name:`Parceria comercial`,category:`Relacionamento`,description:`Base para alianças, indicações e colaborações entre empresas.`,includes:[`Papéis das partes`,`Modelo de colaboração`,`Uso da marca`,`Encerramento`],content:`CONTRATO DE PARCERIA COMERCIAL

1. PARTES
O presente instrumento formaliza a parceria entre Vistanology e {{cliente}}, {{empresa}}.

2. OBJETO
As partes colaborarão em {{servico}}, respeitando suas responsabilidades e autonomia operacional.

3. PARTICIPAÇÃO
Cada parte será responsável pelas atividades acordadas, pelo atendimento aos seus clientes e pela qualidade das respectivas entregas.

4. CONDIÇÕES COMERCIAIS
O investimento ou modelo de remuneração associado à parceria é de {{valor}}, conforme condições comerciais complementares.

5. USO DE MARCA
Nenhuma parte poderá usar o nome ou a identidade visual da outra em divulgação pública sem autorização prévia.

6. VIGÊNCIA E ENCERRAMENTO
A parceria poderá ser encerrada mediante comunicação formal, respeitados os compromissos já assumidos.

7. ACEITE
O aceite digital registrado neste documento confirma a concordância com os termos apresentados.`}],a={lead:`Lead`,active:`Ativo`,inactive:`Inativo`},o={pending:`Aguardando`,confirmed:`Confirmada`,completed:`Concluída`,cancelled:`Cancelada`},s={draft:`Rascunho`,sent:`Enviado`,accepted:`Aceito`,declined:`Recusado`};function c(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function l(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function u(e,t){let n=new Date(e);return n.setDate(n.getDate()+t),n}function d(e,t){return new Intl.DateTimeFormat(`pt-BR`,t??{day:`2-digit`,month:`short`,year:`numeric`}).format(l(e))}function f(e){return new Intl.NumberFormat(`pt-BR`,{style:`currency`,currency:`BRL`}).format(e)}function p(e,t){return e.replace(/\{\{(\w+)\}\}/g,(e,n)=>t[n]||`—`)}function m(e,t,n,r=new Date){let i=r.toISOString();return{id:globalThis.crypto?.randomUUID?.()??`contract-${Date.now()}-${Math.random().toString(36).slice(2)}`,number:`VST-${r.getFullYear()}-${String(n+1).padStart(3,`0`)}`,clientId:null,clientName:t.clientName,clientEmail:``,title:t.title,templateId:e.id,value:t.value,status:`draft`,validUntil:t.validUntil,content:p(e.content,{cliente:t.clientName,empresa:t.company||`sua empresa`,servico:t.title,valor:f(t.value)}),createdAt:i,updatedAt:i}}function h(e=new Date){let t=e.toISOString(),n=[{id:`demo-client-marina`,name:`Marina Costa`,company:`Ateliê Essenza`,email:`marina@exemplo.com`,phone:``,status:`active`,notes:`Projeto de identidade e presença digital.`,createdAt:t},{id:`demo-client-ricardo`,name:`Ricardo Alves`,company:`Norte Consultoria`,email:`ricardo@exemplo.com`,phone:``,status:`active`,notes:`Interessado em um ciclo de consultoria.`,createdAt:t},{id:`demo-client-camila`,name:`Camila Rocha`,company:`Vértice Studio`,email:`camila@exemplo.com`,phone:``,status:`lead`,notes:`Primeiro contato realizado pelo site.`,createdAt:t},{id:`demo-client-bruno`,name:`Bruno Martins`,company:`Orbe Arquitetura`,email:`bruno@exemplo.com`,phone:``,status:`active`,notes:`Parceria em andamento.`,createdAt:t}];return{clients:n,meetings:[{id:`demo-meeting-1`,clientId:n[0].id,title:`Apresentação de proposta`,clientName:n[0].name,email:n[0].email,phone:``,date:c(e),time:`14:00`,duration:45,modality:`online`,status:`confirmed`,notes:`Alinhar escopo e próximos passos.`,createdAt:t},{id:`demo-meeting-2`,clientId:n[1].id,title:`Diagnóstico inicial`,clientName:n[1].name,email:n[1].email,phone:``,date:c(u(e,1)),time:`10:00`,duration:30,modality:`online`,status:`pending`,notes:``,createdAt:t},{id:`demo-meeting-3`,clientId:n[2].id,title:`Reunião comercial`,clientName:n[2].name,email:n[2].email,phone:``,date:c(u(e,2)),time:`16:00`,duration:45,modality:`presential`,status:`confirmed`,notes:`Levar apresentação institucional.`,createdAt:t},{id:`demo-meeting-4`,clientId:n[3].id,title:`Sessão de consultoria`,clientName:n[3].name,email:n[3].email,phone:``,date:c(u(e,3)),time:`09:30`,duration:60,modality:`online`,status:`confirmed`,notes:``,createdAt:t}],contracts:[{...m(i[0],{clientName:n[0].name,company:n[0].company,title:`Desenvolvimento de presença digital`,value:4800,validUntil:c(u(e,10))},0,e),id:`demo-contract-1`,clientId:n[0].id,clientEmail:n[0].email,status:`sent`,sentAt:t},{...m(i[1],{clientName:n[1].name,company:n[1].company,title:`Consultoria estratégica trimestral`,value:3200,validUntil:c(u(e,7))},1,e),id:`demo-contract-2`,clientId:n[1].id,clientEmail:n[1].email,status:`accepted`,acceptedAt:t,acceptedBy:n[1].name,acceptanceEmail:n[1].email},{...m(i[0],{clientName:n[2].name,company:n[2].company,title:`Criação de site institucional`,value:7800,validUntil:c(u(e,15))},2,e),id:`demo-contract-3`,clientId:n[2].id,clientEmail:n[2].email},{...m(i[2],{clientName:n[3].name,company:n[3].company,title:`Parceria de indicações`,value:2500,validUntil:c(u(e,20))},3,e),id:`demo-contract-4`,clientId:n[3].id,clientEmail:n[3].email,status:`accepted`,acceptedAt:t,acceptedBy:n[3].name,acceptanceEmail:n[3].email}]}}var g=`vistanology-commercial-v1`;function _(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function v(e,t){if(!_(e))return;let n={};for(let r of t){if(typeof e[r]!=`string`)return;n[r]=e[r]}return n}function y(e){let t=v(e,[`id`,`name`,`company`,`email`,`phone`,`status`,`notes`,`createdAt`]);if(t&&[`lead`,`active`,`inactive`].includes(t.status))return{...t,status:t.status}}function b(e){let t=v(e,[`id`,`title`,`clientName`,`email`,`phone`,`date`,`time`,`modality`,`status`,`notes`,`createdAt`]);if(t&&[`online`,`presential`].includes(t.modality)&&[`pending`,`confirmed`,`completed`,`cancelled`].includes(t.status)&&_(e)&&typeof e.duration==`number`&&Number.isFinite(e.duration)&&(e.clientId===null||typeof e.clientId==`string`))return{id:t.id,title:t.title,clientId:e.clientId,clientName:t.clientName,email:t.email,phone:t.phone,date:t.date,time:t.time,duration:e.duration,modality:t.modality,status:t.status,notes:t.notes,createdAt:t.createdAt}}function x(e){let t=v(e,[`id`,`number`,`clientName`,`clientEmail`,`title`,`templateId`,`validUntil`,`content`,`createdAt`,`updatedAt`,`status`]);if(t&&[`draft`,`sent`,`accepted`,`declined`].includes(t.status)&&_(e)&&typeof e.value==`number`&&Number.isFinite(e.value)&&(e.clientId===null||typeof e.clientId==`string`)){for(let t of[`sentAt`,`acceptedAt`,`acceptedBy`,`acceptanceEmail`])if(e[t]!==void 0&&typeof e[t]!=`string`)return;return{id:t.id,number:t.number,clientId:e.clientId,clientName:t.clientName,clientEmail:t.clientEmail,title:t.title,templateId:t.templateId,value:e.value,status:t.status,validUntil:t.validUntil,content:t.content,createdAt:t.createdAt,updatedAt:t.updatedAt,...e.sentAt?{sentAt:e.sentAt}:{},...e.acceptedAt?{acceptedAt:e.acceptedAt}:{},...e.acceptedBy?{acceptedBy:e.acceptedBy}:{},...e.acceptanceEmail?{acceptanceEmail:e.acceptanceEmail}:{}}}}function S(e){if(!_(e)||!Array.isArray(e.clients)||!Array.isArray(e.meetings)||!Array.isArray(e.contracts))return;let t=e.clients.map(y),n=e.meetings.map(b),r=e.contracts.map(x);if(!(t.some(e=>!e)||n.some(e=>!e)||r.some(e=>!e)))return{clients:t,meetings:n,contracts:r}}function C(){if(typeof window>`u`)return h();try{let e=window.localStorage.getItem(g);return e?S(JSON.parse(e))??h():h()}catch{return h()}}function w(e){if(typeof window>`u`)return!1;try{return window.localStorage.setItem(g,JSON.stringify(e)),!0}catch{return!1}}function T(){let e=h();return w(e),e}export{a,m as c,l as d,r as f,n as g,c as h,u as i,d as l,p as m,T as n,s as o,o as p,w as r,i as s,C as t,f as u};