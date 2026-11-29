import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { emptyBriefing, validateBriefing, formatBriefing, briefingMailto, type BriefingFields, type BriefingErrors } from '../lib/briefing';
import { specialties } from '../data/specialties';

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
}

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const [fields, setFields] = useState<BriefingFields>(() => {
    const requestedSpecialty = searchParams.get('especialidade') ?? '';
    const requestedFormat = searchParams.get('formato') ?? '';
    return {
      ...emptyBriefing,
      specialty: specialties.some((specialty) => specialty.name === requestedSpecialty) ? requestedSpecialty : '',
      format: ['Presença profissional', 'Experiência 3D', 'Clínica completa', 'Ainda não sei'].includes(requestedFormat)
        ? requestedFormat
        : emptyBriefing.format,
    };
  });
  const [errors, setErrors] = useState<BriefingErrors>({});
  const [briefing, setBriefing] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const update = <K extends keyof BriefingFields>(key: K, value: BriefingFields[K]) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setBriefing('');
    setCopied(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateBriefing(fields);
    setErrors(nextErrors);
    const firstInvalidField = (['name', 'email', 'phone', 'specialty', 'message', 'consent'] as const)
      .find((key) => nextErrors[key]);
    if (firstInvalidField) {
      const field = event.currentTarget.elements.namedItem(firstInvalidField);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    setBriefing(formatBriefing(fields));
  };

  const copy = async () => {
    try {
      await copyText(briefing);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div className="contact-form-wrap">
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">Seu nome <span aria-hidden="true">*</span></label>
            <input id="name" name="name" autoComplete="name" value={fields.name} onChange={(event) => update('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} required />
            {errors.name && <span className="field__error" id="name-error">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="email">E-mail profissional <span aria-hidden="true">*</span></label>
            <input id="email" name="email" type="email" autoComplete="email" value={fields.email} onChange={(event) => update('email', event.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} required />
            {errors.email && <span className="field__error" id="email-error">{errors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="phone">Telefone / WhatsApp</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(11) 99999-9999" value={fields.phone} onChange={(event) => update('phone', event.target.value)} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
            {errors.phone && <span className="field__error" id="phone-error">{errors.phone}</span>}
          </div>
          <div className="field">
            <label htmlFor="specialty">Especialidade <span aria-hidden="true">*</span></label>
            <select id="specialty" name="specialty" value={fields.specialty} onChange={(event) => update('specialty', event.target.value)} aria-invalid={Boolean(errors.specialty)} aria-describedby={errors.specialty ? 'specialty-error' : undefined} required>
              <option value="">Selecione</option>
              {specialties.map((specialty) => <option key={specialty.slug} value={specialty.name}>{specialty.name}</option>)}
              <option value="Outra especialidade">Outra especialidade</option>
            </select>
            {errors.specialty && <span className="field__error" id="specialty-error">{errors.specialty}</span>}
          </div>
          <div className="field field--full">
            <label htmlFor="format">Formato desejado <span aria-hidden="true">*</span></label>
            <select id="format" name="format" value={fields.format} onChange={(event) => update('format', event.target.value)} required>
              <option>Presença profissional</option>
              <option>Experiência 3D</option>
              <option>Clínica completa</option>
              <option>Ainda não sei</option>
            </select>
          </div>
          <div className="field field--full">
            <label htmlFor="message">Conte sobre o projeto <span aria-hidden="true">*</span></label>
            <textarea id="message" name="message" rows={5} value={fields.message} onChange={(event) => update('message', event.target.value)} placeholder="Objetivo, público, serviços e o que você imagina para a nova presença digital." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} required />
            {errors.message && <span className="field__error" id="message-error">{errors.message}</span>}
          </div>
        </div>
        <label className="checkbox-field">
          <input type="checkbox" checked={fields.consent} onChange={(event) => update('consent', event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} required />
          <span>Confirmo que este briefing não contém dados de pacientes, prontuários ou informações clínicas sensíveis.</span>
        </label>
        {errors.consent && <span className="field__error" id="consent-error">{errors.consent}</span>}
        <button className="button button--primary" type="submit">
          Preparar briefing <Send size={17} aria-hidden="true" />
        </button>
        <p className="form-note">Nenhum dado é enviado ou armazenado por este site. Você revisa o texto antes de abrir seu aplicativo de e-mail.</p>
      </form>

      {briefing && (
        <section className="briefing-preview" aria-labelledby="briefing-title" aria-live="polite">
          <div className="briefing-preview__heading">
            <span className="briefing-preview__check"><Check size={18} aria-hidden="true" /></span>
            <div>
              <p className="eyebrow">Briefing pronto</p>
              <h2 id="briefing-title">Revise e envie do seu jeito.</h2>
            </div>
          </div>
          <pre>{briefing}</pre>
          <div className="briefing-preview__actions">
            <button className="button button--secondary" type="button" onClick={copy}>
              {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              {copied ? 'Briefing copiado' : 'Copiar briefing'}
            </button>
            <a className="button button--primary" href={briefingMailto(fields)}>
              Abrir no meu e-mail <Mail size={17} aria-hidden="true" />
            </a>
          </div>
          {copyError && <p className="field__error" role="alert">Não foi possível copiar automaticamente. Selecione o texto acima para copiar.</p>}
        </section>
      )}
    </div>
  );
}
