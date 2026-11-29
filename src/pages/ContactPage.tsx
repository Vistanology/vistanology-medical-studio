import { Check, Clock3, FileText, LockKeyhole, MessageSquareText } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { PageIntro } from '../components/PageIntro';
import { SectionHeading } from '../components/SectionHeading';
import { Seo } from '../components/Seo';

export function ContactPage() {
  return (
    <>
      <Seo title="Iniciar um projeto" description="Prepare um briefing para conversar sobre um projeto no Vistanology Medical Studio. Nenhum dado é enviado ou armazenado pelo site." path="/contato" />
      <PageIntro
        eyebrow="Contato comercial"
        title="Conte o que você imagina. A gente organiza o próximo passo."
        description="Este briefing ajuda a estruturar uma primeira conversa sobre objetivos, especialidade, formato e necessidades do projeto."
        aside="Não envie dados de pacientes ou informações clínicas."
      />

      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-main">
            <SectionHeading eyebrow="Briefing assistido" title="Algumas informações para começar." description="Preencha, revise e escolha como enviar. O site não transmite nem guarda o conteúdo." />
            <ContactForm />
          </div>
          <aside className="contact-aside" aria-label="Orientações para o briefing">
            <div className="contact-aside__card">
              <MessageSquareText size={25} aria-hidden="true" />
              <h2>Uma boa conversa começa com contexto.</h2>
              <p>Você não precisa ter todas as respostas. Conte o que já sabe e onde está a principal dúvida.</p>
              <ul>
                <li><Check size={16} aria-hidden="true" /> Objetivo da nova presença digital</li>
                <li><Check size={16} aria-hidden="true" /> Público e serviços prioritários</li>
                <li><Check size={16} aria-hidden="true" /> Materiais que já existem</li>
                <li><Check size={16} aria-hidden="true" /> Integrações desejadas</li>
                <li><Check size={16} aria-hidden="true" /> Expectativa de lançamento</li>
              </ul>
            </div>
            <div className="contact-aside__details">
              <div><Clock3 size={18} aria-hidden="true" /><span><strong>Próximo passo</strong>O retorno é combinado após o envio do briefing.</span></div>
              <div><FileText size={18} aria-hidden="true" /><span><strong>Sem formulário mágico</strong>O texto é preparado localmente para você revisar.</span></div>
              <div><LockKeyhole size={18} aria-hidden="true" /><span><strong>Privacidade</strong>Nenhum dado é armazenado neste site.</span></div>
            </div>
          </aside>
        </div>
      </section>

      <section className="contact-transparency">
        <div className="container">
          <p><strong>Importante:</strong> esta V1 não possui um canal de atendimento direto configurado. O briefing abre seu aplicativo de e-mail sem destinatário para que você escolha como enviá-lo. Nenhuma mensagem é recebida automaticamente.</p>
        </div>
      </section>
    </>
  );
}
