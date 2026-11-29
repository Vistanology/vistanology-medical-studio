import { ExternalLink } from 'lucide-react';
import { ClosingCta } from '../components/ClosingCta';
import { PageIntro } from '../components/PageIntro';
import { Seo } from '../components/Seo';
import { specialties } from '../data/specialties';

const photos = [
  { title: 'Retrato de cardiologista', author: 'Usman Yousaf', file: 'cardiologist.jpg', page: 'https://unsplash.com/photos/man-in-white-dress-shirt-wearing-black-framed-eyeglasses-pTrhfmj2jDA' },
  { title: 'Consulta com imagens neurológicas', author: 'Vitaly Gariev', file: 'neurology.jpg', page: 'https://unsplash.com/photos/doctor-shows-patient-brain-scans-on-tablet-X_tBkG0U9yM' },
  { title: 'Equipamento de ultrassonografia', author: 'Elen Sher', file: 'ultrasound.jpg', page: 'https://unsplash.com/photos/a-medical-machine-with-a-monitor-on-top-of-it-UjaXMJbDNM4' },
  { title: 'Avaliação de fisioterapia', author: 'Navy Medicine', file: 'physiotherapy.jpg', page: 'https://unsplash.com/photos/a-physical-therapist-measures-a-patients-leg-5mowRsGE6ec' },
  { title: 'Corredor de clínica', author: 'Tasha Kostyuk', file: 'clinic-corridor.jpg', page: 'https://unsplash.com/photos/empty-hospital-corridor-with-benches-and-doors-Pk-KuizxQv8' },
  { title: 'Consulta em consultório', author: 'Vitaly Gariev', file: 'consultation.jpg', page: 'https://unsplash.com/photos/doctor-consulting-with-a-patient-in-an-office-MJmsLpeHPfg' },
  { title: 'Personal trainer orientando um aluno', author: '', source: 'Pexels', file: 'personal-trainer.jpg', page: 'https://www.pexels.com/photo/personal-trainer-assisting-client-on-gym-machine-30428668/' },
  { title: 'Massagem terapêutica', author: '', source: 'Pexels', file: 'massotherapy.jpg', page: 'https://www.pexels.com/photo/a-masseuse-doing-a-massage-6188037/' },
  { title: 'Avaliação quiropráxica', author: 'Karolina Grabowska', source: 'Pexels', file: 'chiropractor.jpg', page: 'https://www.pexels.com/photo/crop-orthopedist-examining-back-of-anonymous-patient-in-clinic-4506113/' },
];

export function CreditsPage() {
  const models = specialties.map((specialty) => specialty.model).filter((model, index, list) => list.findIndex((item) => item.id === model.id) === index);

  return (
    <>
      <Seo title="Créditos e licenças" description="Atribuições, fontes e licenças das fotografias, modelos 3D e fontes utilizados no Vistanology Medical Studio." path="/creditos" />
      <PageIntro
        eyebrow="Transparência"
        title="Créditos, fontes e licenças em um só lugar."
        description="Os recursos abertos são parte da experiência e por isso recebem atribuição acessível, não apenas menção escondida no código."
        aside="Pesquisa e registro em 27/11/2026."
      />

      <section className="section credits-section">
        <div className="container">
          <div className="credits-block">
            <div className="credits-block__heading"><span>01</span><div><h2>Fotografia</h2><p>Imagens gratuitas do Unsplash e Pexels, baixadas e armazenadas localmente.</p></div></div>
            <div className="credits-table">
              {photos.map((photo) => (
                <article key={photo.file}>
                  <div><strong>{photo.title}</strong><span>{photo.author ? `${photo.author} · ` : ''}{photo.source ?? 'Unsplash'}</span></div>
                  <code>{photo.file}</code>
                  <a href={photo.page} target="_blank" rel="noreferrer">Fonte <ExternalLink size={13} aria-hidden="true" /></a>
                </article>
              ))}
            </div>
            <p className="credits-note">Licenças: <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a> e <a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer">Pexels License</a>. Adaptações: redimensionamento e recorte para composição responsiva. Imagens de pessoas têm caráter ilustrativo e não representam endosso.</p>
          </div>

          <div className="credits-block">
            <div className="credits-block__heading"><span>02</span><div><h2>Modelos 3D</h2><p>Integrados por embed público do Sketchfab, somente após ação do visitante.</p></div></div>
            <div className="credits-table">
              {models.map((model) => (
                <article key={model.id}>
                  <div><strong>{model.name}</strong><span>{model.author} · Sketchfab · CC BY 4.0</span></div>
                  <code>{model.id}</code>
                  <a href={model.url} target="_blank" rel="noreferrer">Fonte <ExternalLink size={13} aria-hidden="true" /></a>
                </article>
              ))}
            </div>
            <p className="credits-note">
              Licença: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">Creative Commons Attribution 4.0</a>. Os modelos são apresentados sem modificação pelo embed; os pôsteres locais são capturas das prévias públicas. Os arquivos GLB não foram baixados nem validados localmente nesta V1.
            </p>
          </div>

          <div className="credits-block">
            <div className="credits-block__heading"><span>03</span><div><h2>Tipografia</h2><p>Fontes self-hosted pelo Fontsource para evitar dependência de provedores externos.</p></div></div>
            <div className="credits-table">
              <article><div><strong>Manrope</strong><span>Mohamed Gaber · SIL Open Font License 1.1</span></div><code>@fontsource-variable/manrope</code><a href="https://github.com/sharanda/manrope" target="_blank" rel="noreferrer">Fonte <ExternalLink size={13} aria-hidden="true" /></a></article>
              <article><div><strong>Instrument Serif</strong><span>Instrument · SIL Open Font License 1.1</span></div><code>@fontsource/instrument-serif</code><a href="https://github.com/Instrument/instrument-serif" target="_blank" rel="noreferrer">Fonte <ExternalLink size={13} aria-hidden="true" /></a></article>
            </div>
          </div>

          <div className="credits-block credits-block--policy">
            <h2>Uso responsável</h2>
            <p>Fotografias de profissionais e pacientes não comprovam vínculo com as marcas fictícias. Modelos anatômicos não são referências diagnósticas. Nenhum resultado clínico, depoimento, prêmio ou métrica de atendimento foi inventado para esta vitrine.</p>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
