import { publicAsset } from '../lib/assets';
import { socialProfessionPresets } from './socialProfessions';

export type TemplateId = 'editorial' | 'clinical' | 'impact' | 'minimal';
export type ContactMode = 'complete' | 'social';

export type Service = {
  id: string;
  title: string;
  description: string;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
};

export type Highlight = {
  id: string;
  title: string;
  description: string;
};

export type SeoSettings = {
  title: string;
  description: string;
  siteUrl: string;
};

export type SiteProject = {
  version: 3;
  id: string;
  name: string;
  templateId: TemplateId;
  createdAt: string;
  updatedAt: string;
  contactMode: ContactMode;
  profile: {
    doctorName: string;
    role: string;
    clinicName: string;
    specialty: string;
    photo: string;
    photoAlt: string;
  };
  content: {
    tagline: string;
    heroTitle: string;
    heroDescription: string;
    primaryCta: string;
    aboutTitle: string;
    aboutText: string;
    services: Service[];
    faqs: Faq[];
    highlights: Highlight[];
  };
  contact: {
    phone: string;
    whatsapp: string;
    whatsappMessage: string;
    email: string;
    city: string;
    address: string;
    instagram: string;
  };
  theme: {
    accent: string;
    deep: string;
    soft: string;
  };
  seo: SeoSettings;
  sections: {
    services: boolean;
    about: boolean;
    faq: boolean;
    contact: boolean;
    highlights: boolean;
    floatingContact: boolean;
  };
};

export type SiteTemplate = {
  id: TemplateId;
  name: string;
  description: string;
  bestFor: string;
  photo: string;
  accent: string;
  deep: string;
  soft: string;
};

export type SpecialtyPreset = {
  id: string;
  name: string;
  role: string;
  clinicName: string;
  doctorName: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  aboutText: string;
  photo: string;
  photoAlt: string;
  theme: SiteProject['theme'];
  services: Omit<Service, 'id'>[];
};

export type ProjectPreset = SpecialtyPreset & {
  contactMode?: ContactMode;
  faqs?: Omit<Faq, 'id'>[];
};

export const templates: SiteTemplate[] = [
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Fotografia em destaque, tipografia autoral e narrativa acolhedora.',
    bestFor: 'Especialistas e clínicas que querem autoridade com proximidade.',
    photo: publicAsset('/images/photos/cardiologist.jpg'),
    accent: '#a94f4f',
    deep: '#703232',
    soft: '#f4e7e4',
  },
  {
    id: 'clinical',
    name: 'Clínica',
    description: 'Estrutura objetiva, serviços claros e confiança desde o primeiro olhar.',
    bestFor: 'Clínicas multidisciplinares e serviços de diagnóstico.',
    photo: publicAsset('/images/photos/ultrasound.jpg'),
    accent: '#39756f',
    deep: '#23514d',
    soft: '#e3efec',
  },
  {
    id: 'impact',
    name: 'Impacto',
    description: 'Hero escuro, contraste forte e presença digital marcante.',
    bestFor: 'Profissionais com posicionamento moderno e ousado.',
    photo: publicAsset('/images/photos/neurology.jpg'),
    accent: '#c8a76a',
    deep: '#8c6834',
    soft: '#eee2cc',
  },
  {
    id: 'minimal',
    name: 'Essencial',
    description: 'Leve, direto e elegante, com foco total no profissional e no contato.',
    bestFor: 'Consultórios individuais e presenças profissionais enxutas.',
    photo: publicAsset('/images/photos/consultation.jpg'),
    accent: '#526a83',
    deep: '#30455c',
    soft: '#e7edf3',
  },
];

export const specialtyPresets: SpecialtyPreset[] = [
  {
    id: 'cardiologia',
    name: 'Cardiologia',
    role: 'Cardiologista',
    clinicName: 'Navarro Cardio',
    doctorName: 'Dr. André Navarro',
    tagline: 'Cuidado que escuta. Ciência que orienta.',
    heroTitle: 'Seu coração, entendido com clareza.',
    heroDescription: 'Uma presença digital pensada para transformar conhecimento cardiológico em conversas seguras, próximas e fáceis de compreender.',
    aboutText: 'A cardiologia combina tecnologia, prevenção e escuta. Cada atendimento começa pela história do paciente e termina com orientações claras para o próximo passo.',
    photo: publicAsset('/images/photos/cardiologist.jpg'),
    photoAlt: 'Médico cardiologista em retrato profissional',
    theme: { accent: '#a94f4f', deep: '#703232', soft: '#f4e7e4' },
    services: [
      { title: 'Consulta cardiológica', description: 'Avaliação completa da história, dos hábitos e dos sintomas.' },
      { title: 'Prevenção cardiovascular', description: 'Orientação individual para reduzir riscos e construir escolhas conscientes.' },
      { title: 'Check-up preventivo', description: 'Exames selecionados conforme contexto e necessidade clínica.' },
    ],
  },
  {
    id: 'dermatologia',
    name: 'Dermatologia',
    role: 'Dermatologista',
    clinicName: 'Pele & Essência',
    doctorName: 'Dra. Camila Reis',
    tagline: 'Saúde da pele. Cuidado de verdade.',
    heroTitle: 'Sua pele, cuidada em cada detalhe.',
    heroDescription: 'Conhecimento dermatológico e atendimento acolhedor para cuidar da saúde, da aparência e da autoestima com responsabilidade.',
    aboutText: 'A pele conta parte da nossa história. O acompanhamento dermatológico une diagnóstico, prevenção e tratamentos personalizados para cada fase da vida.',
    photo: publicAsset('/images/photos/consultation.jpg'),
    photoAlt: 'Profissional de saúde em consulta',
    theme: { accent: '#9a6b62', deep: '#68463f', soft: '#f2e6e2' },
    services: [
      { title: 'Consulta dermatológica', description: 'Avaliação individual de pele, cabelos e unhas.' },
      { title: 'Prevenção do câncer de pele', description: 'Orientação e acompanhamento dos sinais de atenção.' },
      { title: 'Tratamentos personalizados', description: 'Planos de cuidado conforme quadro, rotina e objetivos.' },
    ],
  },
  {
    id: 'ginecologia',
    name: 'Ginecologia',
    role: 'Ginecologista',
    clinicName: 'Flora Saúde da Mulher',
    doctorName: 'Dra. Lívia Prado',
    tagline: 'Cuidado que respeita cada fase da vida.',
    heroTitle: 'A saúde da mulher em primeiro lugar.',
    heroDescription: 'Um espaço seguro para esclarecer dúvidas, acompanhar a saúde e tomar decisões com informação, acolhimento e autonomia.',
    aboutText: 'Cada fase da vida da mulher pede um olhar diferente. O acompanhamento ginecológico deve ser preventivo, individual e construído em uma relação de confiança.',
    photo: publicAsset('/images/photos/consultation.jpg'),
    photoAlt: 'Médica conversando com uma paciente',
    theme: { accent: '#9a5f78', deep: '#683e50', soft: '#f2e4eb' },
    services: [
      { title: 'Consulta ginecológica', description: 'Avaliação preventiva e acompanhamento da saúde íntima.' },
      { title: 'Pré-natal', description: 'Cuidado próximo durante toda a gestação.' },
      { title: 'Climatério e menopausa', description: 'Orientações individualizadas para cada fase.' },
    ],
  },
  {
    id: 'ortopedia',
    name: 'Ortopedia',
    role: 'Ortopedista',
    clinicName: 'Duarte Movimento',
    doctorName: 'Dra. Marina Duarte',
    tagline: 'Movimento é qualidade de vida.',
    heroTitle: 'Voltar ao movimento é voltar a viver.',
    heroDescription: 'Avaliação especializada e um plano claro para recuperar mobilidade, aliviar dores e retomar o que realmente importa.',
    aboutText: 'O tratamento ortopédico começa entendendo como a dor ou limitação afeta a rotina. O objetivo é recuperar função com segurança e expectativas realistas.',
    photo: publicAsset('/images/photos/physiotherapy.jpg'),
    photoAlt: 'Profissional acompanhando a mobilidade de um paciente',
    theme: { accent: '#805c2f', deep: '#58401f', soft: '#f2eadc' },
    services: [
      { title: 'Consulta ortopédica', description: 'Avaliação de dores, lesões e limitações articulares.' },
      { title: 'Medicina do esporte', description: 'Prevenção e tratamento para uma rotina de atividade segura.' },
      { title: 'Reabilitação', description: 'Acompanhamento do retorno gradual ao movimento.' },
    ],
  },
  {
    id: 'neurologia',
    name: 'Neurologia',
    role: 'Neurologista',
    clinicName: 'Rocha Neurociência',
    doctorName: 'Dra. Helena Rocha',
    tagline: 'Complexidade compreendida. Cuidado humanizado.',
    heroTitle: 'Entender o cérebro é começar pelo olhar.',
    heroDescription: 'Uma experiência editorial que aproxima neurologia e pessoas, traduzindo informações complexas sem perder rigor ou acolhimento.',
    aboutText: 'Sintomas neurológicos merecem escuta e investigação cuidadosa. O acompanhamento combina avaliação clínica, exames quando necessários e explicações acessíveis.',
    photo: publicAsset('/images/photos/neurology.jpg'),
    photoAlt: 'Médica neurologista em ambiente clínico',
    theme: { accent: '#526a83', deep: '#30455c', soft: '#e7edf3' },
    services: [
      { title: 'Consulta neurológica', description: 'Avaliação de sintomas e histórico com tempo para escuta.' },
      { title: 'Diagnóstico e acompanhamento', description: 'Investigação clínica e seguimento individualizado.' },
      { title: 'Orientação para familiares', description: 'Explicações claras para cuidar com mais segurança.' },
    ],
  },
  {
    id: 'oftalmologia',
    name: 'Oftalmologia',
    role: 'Oftalmologista',
    clinicName: 'Íris Oftalmologia',
    doctorName: 'Dr. Rafael Lima',
    tagline: 'Um novo olhar para a sua visão.',
    heroTitle: 'Enxergar bem muda a forma de viver.',
    heroDescription: 'Cuidado oftalmológico completo, da prevenção ao acompanhamento, com clareza em cada etapa do atendimento.',
    aboutText: 'A saúde ocular acompanha todas as fases da vida. Consultas regulares e orientação adequada ajudam a identificar alterações precocemente.',
    photo: publicAsset('/images/photos/ultrasound.jpg'),
    photoAlt: 'Equipamento de diagnóstico em ambiente clínico',
    theme: { accent: '#4f7485', deep: '#304e5c', soft: '#e4edf1' },
    services: [
      { title: 'Consulta oftalmológica', description: 'Avaliação completa da visão e da saúde dos olhos.' },
      { title: 'Exames de imagem ocular', description: 'Tecnologia para complementar o diagnóstico.' },
      { title: 'Acompanhamento preventivo', description: 'Cuidado contínuo conforme idade e necessidade.' },
    ],
  },
  {
    id: 'pediatria',
    name: 'Pediatria',
    role: 'Pediatra',
    clinicName: 'Crescer Pediatria',
    doctorName: 'Dra. Beatriz Costa',
    tagline: 'Crescer com saúde, acolhimento e confiança.',
    heroTitle: 'Cuidado pequeno. Importância gigante.',
    heroDescription: 'Um atendimento próximo para acompanhar o desenvolvimento das crianças e orientar famílias em cada nova fase.',
    aboutText: 'Pediatria é prevenção, desenvolvimento e vínculo. Cada consulta considera a criança, a família e o contexto em que elas estão inseridas.',
    photo: publicAsset('/images/photos/consultation.jpg'),
    photoAlt: 'Consulta médica em ambiente acolhedor',
    theme: { accent: '#5d8064', deep: '#3c5842', soft: '#e6efe7' },
    services: [
      { title: 'Consulta pediátrica', description: 'Avaliação de crescimento, desenvolvimento e sintomas.' },
      { title: 'Puericultura', description: 'Acompanhamento preventivo em todas as idades.' },
      { title: 'Orientação aos pais', description: 'Respostas claras para a rotina e os cuidados diários.' },
    ],
  },
  {
    id: 'psiquiatria',
    name: 'Psiquiatria',
    role: 'Psiquiatra',
    clinicName: 'Equilíbrio Mente',
    doctorName: 'Dr. Eduardo Alves',
    tagline: 'Escuta qualificada. Cuidado sem julgamentos.',
    heroTitle: 'Sua saúde mental merece espaço.',
    heroDescription: 'Um ambiente seguro para compreender o que você sente e construir um plano de cuidado individualizado e humano.',
    aboutText: 'Saúde mental envolve escuta, contexto e tratamento. O acompanhamento psiquiátrico é construído em parceria, com respeito à história e às necessidades de cada pessoa.',
    photo: publicAsset('/images/photos/clinic-corridor.jpg'),
    photoAlt: 'Ambiente clínico tranquilo e acolhedor',
    theme: { accent: '#65708c', deep: '#414a61', soft: '#e8eaf0' },
    services: [
      { title: 'Consulta psiquiátrica', description: 'Avaliação individual com escuta e tempo adequado.' },
      { title: 'Acompanhamento contínuo', description: 'Seguimento do tratamento e ajustes necessários.' },
      { title: 'Orientação e psicoeducação', description: 'Informação clara para paciente e familiares.' },
    ],
  },
  {
    id: 'nutricao',
    name: 'Nutrição',
    role: 'Nutricionista',
    clinicName: 'Nutrir com Ciência',
    doctorName: 'Dra. Paula Mendes',
    tagline: 'Comer bem pode caber na sua vida.',
    heroTitle: 'Uma relação mais leve com a alimentação.',
    heroDescription: 'Planos realistas, baseados em ciência e na sua rotina, para construir saúde sem restrições impossíveis.',
    aboutText: 'Nutrição é comportamento, cultura e saúde. O acompanhamento considera preferências, rotina e objetivos para criar mudanças que possam permanecer.',
    photo: publicAsset('/images/photos/consultation.jpg'),
    photoAlt: 'Profissional conversando durante uma consulta',
    theme: { accent: '#708346', deep: '#4d5b2e', soft: '#edf0e2' },
    services: [
      { title: 'Consulta nutricional', description: 'Avaliação da rotina, preferências e necessidades.' },
      { title: 'Plano alimentar individual', description: 'Estratégias práticas para os seus objetivos.' },
      { title: 'Acompanhamento', description: 'Ajustes e suporte ao longo do processo.' },
    ],
  },
  {
    id: 'clinica-geral',
    name: 'Clínica médica',
    role: 'Clínico geral',
    clinicName: 'Vida Clínica',
    doctorName: 'Dr. Marcos Oliveira',
    tagline: 'O primeiro passo para cuidar de você.',
    heroTitle: 'Saúde começa com um olhar completo.',
    heroDescription: 'Atendimento integral para entender sintomas, prevenir doenças e organizar os próximos passos do seu cuidado.',
    aboutText: 'A clínica médica conecta diferentes aspectos da saúde. O bom acompanhamento começa com uma avaliação completa e uma conversa sem pressa.',
    photo: publicAsset('/images/photos/cardiologist.jpg'),
    photoAlt: 'Médico clínico em retrato profissional',
    theme: { accent: '#39756f', deep: '#23514d', soft: '#e3efec' },
    services: [
      { title: 'Consulta clínica', description: 'Avaliação integral de queixas e histórico.' },
      { title: 'Check-up preventivo', description: 'Exames e orientações conforme risco e perfil.' },
      { title: 'Continuidade do cuidado', description: 'Acompanhamento e encaminhamentos quando necessários.' },
    ],
  },
  {
    id: 'odontologia',
    name: 'Odontologia',
    role: 'Dentista',
    clinicName: 'Sorriso Natural',
    doctorName: 'Dra. Sofia Martins',
    tagline: 'Sorrisos saudáveis. Cuidado de verdade.',
    heroTitle: 'Seu sorriso merece cuidado completo.',
    heroDescription: 'Odontologia humanizada para cuidar da saúde bucal, da estética e do conforto em todas as etapas do tratamento.',
    aboutText: 'A saúde bucal faz parte do bem-estar geral. Cada tratamento é planejado para combinar segurança, função e naturalidade.',
    photo: publicAsset('/images/photos/consultation.jpg'),
    photoAlt: 'Profissional de saúde em atendimento',
    theme: { accent: '#4f7f86', deep: '#31565c', soft: '#e3eff0' },
    services: [
      { title: 'Consulta odontológica', description: 'Avaliação completa e plano de cuidado individual.' },
      { title: 'Odontologia estética', description: 'Tratamentos planejados para valorizar o sorriso.' },
      { title: 'Prevenção bucal', description: 'Orientações e acompanhamento para manter a saúde.' },
    ],
  },
  {
    id: 'medicina-do-trabalho',
    name: 'Medicina do trabalho',
    role: 'Médico do trabalho',
    clinicName: 'Proteger Saúde Ocupacional',
    doctorName: 'Dr. Ricardo Nunes',
    tagline: 'Empresas saudáveis. Pessoas protegidas.',
    heroTitle: 'Cuidar de quem faz sua empresa acontecer.',
    heroDescription: 'Saúde ocupacional com responsabilidade, organização e conformidade para proteger pessoas e negócios.',
    aboutText: 'A medicina do trabalho conecta saúde, segurança e conformidade. O acompanhamento é adaptado aos riscos e à realidade de cada empresa.',
    photo: publicAsset('/images/photos/clinic-corridor.jpg'),
    photoAlt: 'Ambiente profissional de saúde',
    theme: { accent: '#8a6834', deep: '#5c4625', soft: '#efe7d8' },
    services: [
      { title: 'Exames ocupacionais', description: 'Avaliações conforme riscos e exigências legais.' },
      { title: 'Programas de saúde', description: 'Estratégias de prevenção e acompanhamento.' },
      { title: 'Consultoria para empresas', description: 'Organização de processos e conformidade.' },
    ],
  },
];

export const projectPresets: ProjectPreset[] = [...specialtyPresets, ...socialProfessionPresets];

const makeId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

export function createDefaultHighlights(): Highlight[] {
  return [
    { id: makeId(), title: 'Atendimento humano', description: 'Escuta e acolhimento em cada consulta.' },
    { id: makeId(), title: 'Informação clara', description: 'Orientações compreensíveis para decidir com segurança.' },
    { id: makeId(), title: 'Cuidado individual', description: 'Condutas adaptadas à história e à rotina.' },
    { id: makeId(), title: 'Escuta qualificada', description: 'Tempo e atenção para compreender suas necessidades.' },
  ];
}

function createDefaultFaqs(): Omit<Faq, 'id'>[] {
  return [
    { question: 'Como funciona o primeiro atendimento?', answer: 'O primeiro encontro é dedicado a entender sua história, suas necessidades e o que você espera do acompanhamento.' },
    { question: 'Preciso levar exames anteriores?', answer: 'Se você já tiver exames recentes, levá-los pode ajudar a construir um histórico mais completo.' },
    { question: 'Como posso entrar em contato?', answer: 'Use o telefone, WhatsApp ou e-mail informado na seção de contato para falar com a equipe.' },
  ];
}

export function createProject(templateId: TemplateId = 'editorial', presetId = 'cardiologia'): SiteProject {
  const template = templates.find((item) => item.id === templateId) ?? templates[0];
  const preset: ProjectPreset = projectPresets.find((item) => item.id === presetId) ?? specialtyPresets[0];
  const social = preset.contactMode === 'social';
  const now = new Date().toISOString();
  const faqs = preset.faqs ?? createDefaultFaqs();

  return {
    version: 3,
    id: makeId(),
    name: `${social ? 'Novo site social' : 'Novo site'} — ${preset.name}`,
    templateId: template.id,
    createdAt: now,
    updatedAt: now,
    contactMode: social ? 'social' : 'complete',
    profile: {
      doctorName: preset.doctorName,
      role: preset.role,
      clinicName: preset.clinicName,
      specialty: preset.name,
      photo: preset.photo,
      photoAlt: preset.photoAlt,
    },
    content: {
      tagline: preset.tagline,
      heroTitle: preset.heroTitle,
      heroDescription: preset.heroDescription,
      primaryCta: social ? 'Falar no WhatsApp' : 'Agendar uma conversa',
      aboutTitle: 'Cuidado que começa pela escuta.',
      aboutText: preset.aboutText,
      services: preset.services.map((service) => ({ ...service, id: makeId() })),
      faqs: faqs.map((faq) => ({ ...faq, id: makeId() })),
      highlights: createDefaultHighlights(),
    },
    contact: {
      phone: '',
      whatsapp: '',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de saber mais sobre os atendimentos e horários disponíveis.',
      email: '',
      city: social ? '' : 'São Paulo, SP',
      address: '',
      instagram: '',
    },
    theme: { ...preset.theme },
    seo: {
      title: `${preset.doctorName} — ${preset.name} | ${preset.clinicName}`,
      description: preset.heroDescription,
      siteUrl: '',
    },
    sections: { services: true, about: true, faq: true, contact: true, highlights: true, floatingContact: true },
  };
}

export function applySpecialtyPreset(project: SiteProject, presetId: string): SiteProject {
  const preset = projectPresets.find((item) => item.id === presetId);
  if (!preset) return project;

  const metadataPreset = projectPresets.find((item) => project.seo.title.includes(item.name) && project.seo.description === item.heroDescription);
  const social = preset.contactMode === 'social';
  const updateSeoTitle = !project.seo.title.trim() || Boolean(metadataPreset);
  const updateSeoDescription = !project.seo.description.trim() || Boolean(metadataPreset);
  const faqs = preset.faqs ?? (social || project.contactMode === 'social' ? createDefaultFaqs() : undefined);

  return {
    ...project,
    name: project.name.includes('Novo site') ? `${social ? 'Novo site social' : 'Novo site'} — ${preset.name}` : project.name,
    contactMode: social ? 'social' : 'complete',
    profile: { ...project.profile, specialty: preset.name, role: preset.role, photo: preset.photo, photoAlt: preset.photoAlt },
    content: {
      ...project.content,
      tagline: preset.tagline,
      heroTitle: preset.heroTitle,
      heroDescription: preset.heroDescription,
      primaryCta: project.content.primaryCta === 'Agendar uma conversa' || project.content.primaryCta === 'Falar no WhatsApp'
        ? social ? 'Falar no WhatsApp' : 'Agendar uma conversa'
        : project.content.primaryCta,
      aboutText: preset.aboutText,
      services: preset.services.map((service) => ({ ...service, id: makeId() })),
      ...(faqs ? { faqs: faqs.map((faq) => ({ ...faq, id: makeId() })) } : {}),
    },
    theme: { ...preset.theme },
    seo: {
      ...project.seo,
      ...(updateSeoTitle ? { title: `${project.profile.doctorName} — ${preset.name} | ${project.profile.clinicName}` } : {}),
      ...(updateSeoDescription ? { description: preset.heroDescription } : {}),
    },
    updatedAt: new Date().toISOString(),
  };
}

export function getTemplate(templateId: string) {
  return templates.find((template) => template.id === templateId) ?? templates[0];
}

export function getSpecialtyPreset(specialty: string, contactMode?: ContactMode) {
  const normalized = specialty.trim().toLocaleLowerCase('pt-BR');
  const matches = projectPresets.filter((preset) => preset.name.toLocaleLowerCase('pt-BR') === normalized || preset.id === normalized);
  if (!contactMode) return matches[0];
  return matches.find((preset) => ('contactMode' in preset ? preset.contactMode : 'complete') === contactMode) ?? matches[0];
}
