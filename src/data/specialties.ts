import {
  Activity,
  BrainCircuit,
  Bone,
  CalendarCheck,
  ClipboardList,
  HeartPulse,
  Images,
  MessageCircleMore,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Specialty = {
  slug: string;
  name: string;
  navLabel: string;
  brand: string;
  professional: string;
  initials: string;
  role: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  accent: string;
  accentDeep: string;
  accentSoft: string;
  photo: string;
  photoAlt: string;
  photoCredit: string;
  photoPosition?: string;
  services: Service[];
  steps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  model: {
    id: string;
    name: string;
    author: string;
    url: string;
    poster: string;
    alt: string;
    description: string;
  };
  secondaryPhoto: string;
  secondaryPhotoAlt: string;
  secondaryPhotoCredit: string;
};

export const specialties: Specialty[] = [
  {
    slug: 'cardiologia',
    name: 'Cardiologia',
    navLabel: 'Cardiologia',
    brand: 'Navarro Cardio',
    professional: 'Dr. André Navarro',
    initials: 'AN',
    role: 'Cardiologista',
    tagline: 'Cuidado que escuta. Ciência que orienta.',
    heroTitle: 'Seu coração, entendido com clareza.',
    heroDescription:
      'Uma presença digital pensada para transformar conhecimento cardiológico em conversas seguras, próximas e fáceis de compreender.',
    accent: '#a94f4f',
    accentDeep: '#703232',
    accentSoft: '#f4e7e4',
    photo: '/images/photos/cardiologist.jpg',
    photoAlt: 'Médico com jaleco e estetoscópio em retrato profissional',
    photoCredit: 'Usman Yousaf / Unsplash',
    photoPosition: '50% 32%',
    services: [
      {
        title: 'Consulta cardiológica',
        description: 'Um primeiro encontro dedicado à sua história, seus hábitos e suas perguntas.',
        icon: Stethoscope,
      },
      {
        title: 'Prevenção cardiovascular',
        description: 'Orientação individual para entender riscos e construir escolhas mais conscientes.',
        icon: HeartPulse,
      },
      {
        title: 'Check-up preventivo',
        description: 'Avaliação integrada com exames selecionados conforme contexto e necessidade clínica.',
        icon: ClipboardList,
      },
      {
        title: 'Acompanhamento contínuo',
        description: 'Seguimento próximo para dar sentido aos resultados e manter o cuidado no tempo.',
        icon: CalendarCheck,
      },
    ],
    steps: [
      { title: 'Conte sua história', description: 'Você compartilha o que sente, seus hábitos e o que espera da consulta.' },
      { title: 'Entenda o contexto', description: 'O profissional conecta queixa, histórico e exames em uma visão completa.' },
      { title: 'Construa o próximo passo', description: 'As orientações ficam claras, com prioridades e acompanhamento definidos.' },
    ],
    faqs: [
      {
        question: 'Quando procurar uma consulta cardiológica?',
        answer:
          'A consulta pode fazer parte do cuidado preventivo ou ser indicada diante de sintomas, alterações em exames e histórico familiar. Este site é demonstrativo e não substitui avaliação médica.',
      },
      {
        question: 'Preciso chegar com exames anteriores?',
        answer:
          'Se você já tiver exames recentes, levá-los pode ajudar a construir um histórico mais completo. Os exames necessários devem ser definidos pelo profissional.',
      },
      {
        question: 'Como funciona o agendamento?',
        answer:
          'Nesta demonstração, o fluxo de agendamento ilustra a experiência de contato. Em um projeto real, canal, horários e confirmações seriam integrados à rotina da clínica.',
      },
    ],
    model: {
      id: '3f8072336ce94d18b3d0d055a1ece089',
      name: 'Realistic Human Heart',
      author: 'neshallads',
      url: 'https://sketchfab.com/3d-models/realistic-human-heart-3f8072336ce94d18b3d0d055a1ece089',
      poster: '/images/anatomy/heart.jpg',
      alt: 'Modelo anatômico realista de um coração humano',
      description: 'Explore volume, vasos e estrutura cardíaca em uma experiência 3D educativa.',
    },
    secondaryPhoto: '/images/photos/consultation.jpg',
    secondaryPhotoAlt: 'Médica conversando com paciente durante uma consulta',
    secondaryPhotoCredit: 'Vitaly Gariev / Unsplash',
  },
  {
    slug: 'neurologia',
    name: 'Neurologia',
    navLabel: 'Neurologia',
    brand: 'Rocha Neurociência',
    professional: 'Dra. Helena Rocha',
    initials: 'HR',
    role: 'Neurologista',
    tagline: 'Complexidade compreendida. Cuidado humanizado.',
    heroTitle: 'Entender o cérebro é começar pelo olhar.',
    heroDescription:
      'Uma experiência editorial que aproxima neurologia e pessoas, traduzindo informações complexas sem perder rigor ou acolhimento.',
    accent: '#526a83',
    accentDeep: '#30455c',
    accentSoft: '#e7edf3',
    photo: '/images/photos/neurology.jpg',
    photoAlt: 'Médica apresentando imagens neurológicas a um paciente em um tablet',
    photoCredit: 'Vitaly Gariev / Unsplash',
    photoPosition: '50% 48%',
    services: [
      {
        title: 'Avaliação neurológica',
        description: 'Investigação cuidadosa de sintomas, histórico e exame clínico em uma consulta completa.',
        icon: BrainCircuit,
      },
      {
        title: 'Cefaleia e enxaqueca',
        description: 'Compreensão dos padrões de dor para construir estratégias individuais de cuidado.',
        icon: Activity,
      },
      {
        title: 'Memória e cognição',
        description: 'Avaliação de queixas cognitivas com escuta, contexto e exames quando indicados.',
        icon: Sparkles,
      },
      {
        title: 'Educação em saúde',
        description: 'Conteúdo claro para pacientes e famílias participarem das decisões com mais segurança.',
        icon: MessageCircleMore,
      },
    ],
    steps: [
      { title: 'Escuta detalhada', description: 'Sintomas, impacto na rotina e história pessoal são compreendidos sem pressa.' },
      { title: 'Avaliação integrada', description: 'Exame clínico e investigação complementar são conectados caso a caso.' },
      { title: 'Plano compreensível', description: 'O paciente recebe explicações claras sobre possibilidades e próximos passos.' },
    ],
    faqs: [
      {
        question: 'O que levar para a primeira consulta?',
        answer:
          'Uma lista dos sintomas, sua frequência, medicamentos em uso e exames anteriores pode ajudar. A demonstração não oferece diagnóstico ou orientação individual.',
      },
      {
        question: 'O modelo 3D substitui uma imagem médica?',
        answer:
          'Não. O modelo é uma representação educativa e artística, sem finalidade diagnóstica. Imagens e interpretações clínicas exigem avaliação profissional.',
      },
      {
        question: 'Este site coleta dados de pacientes?',
        answer:
          'Não. Esta é uma vitrine demonstrativa. O formulário comercial não coleta prontuários e não deve ser usado para enviar informações de saúde.',
      },
    ],
    model: {
      id: '0aa0e33c5c854d1bab7bac9e1c7acaec',
      name: 'Human brain, Cerebrum & Brainstem',
      author: 'FrankJohansson',
      url: 'https://sketchfab.com/3d-models/human-brain-cerebrum-brainstem-0aa0e33c5c854d1bab7bac9e1c7acaec',
      poster: '/images/anatomy/brain.jpg',
      alt: 'Modelo anatômico de cérebro humano com tronco encefálico',
      description: 'Observe sulcos, hemisférios e tronco encefálico em um estudo visual interativo.',
    },
    secondaryPhoto: '/images/photos/consultation.jpg',
    secondaryPhotoAlt: 'Consulta médica em um consultório contemporâneo',
    secondaryPhotoCredit: 'Vitaly Gariev / Unsplash',
  },
  {
    slug: 'diagnostico-por-imagem',
    name: 'Diagnóstico por imagem',
    navLabel: 'Diagnóstico por imagem',
    brand: 'Íris Diagnósticos',
    professional: 'Dra. Lívia Prado',
    initials: 'LP',
    role: 'Radiologista',
    tagline: 'Tecnologia a serviço de respostas.',
    heroTitle: 'Cada exame merece uma experiência tranquila.',
    heroDescription:
      'Uma identidade visual limpa e tecnológica que organiza o percurso do paciente, do preparo ao entendimento dos próximos passos.',
    accent: '#427f7a',
    accentDeep: '#24524f',
    accentSoft: '#e2f0ee',
    photo: '/images/photos/ultrasound.jpg',
    photoAlt: 'Equipamento de ultrassonografia em ambiente clínico',
    photoCredit: 'Elen Sher / Unsplash',
    photoPosition: '50% 50%',
    services: [
      {
        title: 'Ultrassonografia',
        description: 'Informações de preparo, modalidades e orientações em uma navegação objetiva.',
        icon: ScanLine,
      },
      {
        title: 'Diagnóstico por imagem',
        description: 'Apresentação clara dos exames disponíveis e do que esperar em cada etapa.',
        icon: Images,
      },
      {
        title: 'Preparo dos exames',
        description: 'Checklists visuais para reduzir dúvidas antes do atendimento.',
        icon: ClipboardList,
      },
      {
        title: 'Resultados e acesso',
        description: 'Um fluxo demonstrativo de acesso a resultados com privacidade e clareza.',
        icon: ShieldCheck,
      },
    ],
    steps: [
      { title: 'Encontre o exame', description: 'Modalidades e orientações aparecem em linguagem direta e acessível.' },
      { title: 'Prepare-se com calma', description: 'Um checklist objetivo organiza jejum, documentos e horários.' },
      { title: 'Acompanhe o resultado', description: 'O percurso de entrega e acesso é explicado antes mesmo do exame.' },
    ],
    faqs: [
      {
        question: 'Todos os exames precisam de jejum?',
        answer:
          'Não. O preparo varia conforme o exame e a orientação clínica. Nesta demonstração, os conteúdos são ilustrativos e não substituem as instruções da unidade.',
      },
      {
        question: 'Posso enviar exames pelo site?',
        answer:
          'Esta demonstração não possui upload ou armazenamento de dados clínicos. Um projeto real precisaria de uma solução segura e compatível com a legislação aplicável.',
      },
      {
        question: 'O equipamento 3D é um produto real?',
        answer:
          'Não. É um modelo artístico open source usado para demonstrar recursos de visualização, sem vínculo com fabricantes ou indicação técnica.',
      },
    ],
    model: {
      id: '0d4593f431f94de9a94815ec2c7715e9',
      name: 'Ultrasound Machine',
      author: 'Liuuzaki',
      url: 'https://sketchfab.com/3d-models/ultrasound-machine-0d4593f431f94de9a94815ec2c7715e9',
      poster: '/images/anatomy/ultrasound.jpg',
      alt: 'Modelo 3D de equipamento de ultrassom',
      description: 'Conheça uma representação 3D de equipamento médico em uma experiência sob demanda.',
    },
    secondaryPhoto: '/images/photos/clinic-corridor.jpg',
    secondaryPhotoAlt: 'Corredor de clínica com recepção e cadeiras',
    secondaryPhotoCredit: 'Tasha Kostyuk / Unsplash',
  },
  {
    slug: 'ortopedia',
    name: 'Ortopedia',
    navLabel: 'Ortopedia',
    brand: 'Duarte Movimento',
    professional: 'Dra. Marina Duarte',
    initials: 'MD',
    role: 'Ortopedia e medicina do esporte',
    tagline: 'Movimento é uma forma de viver.',
    heroTitle: 'Voltar ao movimento começa com escuta.',
    heroDescription:
      'Uma experiência que combina precisão ortopédica, reabilitação e uma linguagem visual ativa, sem perder o cuidado individual.',
    accent: '#805c2f',
    accentDeep: '#684c25',
    accentSoft: '#f2eadc',
    photo: '/images/photos/physiotherapy.jpg',
    photoAlt: 'Fisioterapeuta avaliando a amplitude de movimento da perna de uma paciente',
    photoCredit: 'Navy Medicine / Unsplash',
    photoPosition: '50% 48%',
    services: [
      {
        title: 'Ortopedia do esporte',
        description: 'Avaliação de lesões e demandas esportivas com foco no retorno ao movimento.',
        icon: Activity,
      },
      {
        title: 'Joelho e quadril',
        description: 'Cuidado especializado para dor, limitações e planejamento terapêutico.',
        icon: Bone,
      },
      {
        title: 'Reabilitação',
        description: 'Um percurso progressivo que respeita tempo, rotina e objetivos pessoais.',
        icon: HeartPulse,
      },
      {
        title: 'Prevenção de lesões',
        description: 'Estratégias práticas para preparar o corpo para as exigências do dia a dia.',
        icon: ShieldCheck,
      },
    ],
    steps: [
      { title: 'Entenda o movimento', description: 'A consulta considera sintomas, rotina, esporte e objetivos individuais.' },
      { title: 'Planeje a recuperação', description: 'Exames e condutas são definidos conforme a avaliação profissional.' },
      { title: 'Evolua com acompanhamento', description: 'Marcos claros ajudam a perceber progresso e ajustar o plano quando necessário.' },
    ],
    faqs: [
      {
        question: 'A fisioterapia faz parte do tratamento?',
        answer:
          'Pode fazer parte de diferentes planos de cuidado, conforme avaliação e necessidade. Esta página é uma demonstração de comunicação, não uma prescrição.',
      },
      {
        question: 'Preciso de um exame antes da consulta?',
        answer:
          'Nem sempre. O profissional avalia se exames existentes são suficientes ou se uma investigação adicional é necessária.',
      },
      {
        question: 'O modelo 3D serve para planejar cirurgia?',
        answer:
          'Não. O modelo aberto é apenas ilustrativo. Planejamento cirúrgico exige imagens e sistemas validados para uso clínico.',
      },
    ],
    model: {
      id: '6e27dde82d9c4af5b0b3fd03ce01ae58',
      name: 'Medical Examination Bed - Game Ready Asset',
      author: 'INGSOC1984',
      url: 'https://sketchfab.com/3d-models/medical-examination-bed-game-ready-asset-6e27dde82d9c4af5b0b3fd03ce01ae58',
      poster: '/images/anatomy/examination-bed.jpg',
      alt: 'Modelo 3D de maca de exame médico',
      description: 'Explore o ambiente clínico em 3D e observe como cenários podem apoiar a apresentação de um serviço.',
    },
    secondaryPhoto: '/images/photos/consultation.jpg',
    secondaryPhotoAlt: 'Médica conversando com paciente em consultório',
    secondaryPhotoCredit: 'Vitaly Gariev / Unsplash',
  },
];

export const getSpecialty = (slug?: string) => specialties.find((specialty) => specialty.slug === slug);

export const specialtyNames = specialties.map((specialty) => specialty.name);
