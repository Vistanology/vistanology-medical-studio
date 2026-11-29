import { CheckCircle2, FileText } from 'lucide-react';
import { formatCommercialDate, formatCurrency, type CommercialContract } from '../../data/commercial';

export function ContractDocument({ contract }: { contract: CommercialContract }) {
  return (
    <article className="contract-document">
      <header className="contract-document__header">
        <div className="contract-document__brand"><span>V</span><div><strong>VISTANOLOGY</strong><small>AGENDA & CONTRATOS</small></div></div>
        <div className="contract-document__number"><FileText size={16} aria-hidden="true" /> {contract.number}</div>
      </header>
      <div className="contract-document__title">
        <p>Documento contratual</p>
        <h2>{contract.title}</h2>
        <span>Emitido em {formatCommercialDate(contract.createdAt.slice(0, 10))}</span>
      </div>
      <dl className="contract-document__summary">
        <div><dt>Contratante</dt><dd>{contract.clientName}</dd></div>
        <div><dt>Investimento</dt><dd>{formatCurrency(contract.value)}</dd></div>
        <div><dt>Validade</dt><dd>{formatCommercialDate(contract.validUntil)}</dd></div>
        <div><dt>Status</dt><dd className={`status-badge status-badge--${contract.status}`}>{contract.status === 'draft' ? 'Rascunho' : contract.status === 'sent' ? 'Aguardando aceite' : contract.status === 'accepted' ? 'Aceito digitalmente' : 'Recusado'}</dd></div>
      </dl>
      <div className="contract-document__body">
        {contract.content.split('\n').filter((line) => line.trim()).map((line, index) => line.length < 80 && /^\d+\./.test(line)
          ? <h3 key={`${index}-${line}`}>{line}</h3>
          : <p key={`${index}-${line}`}>{line}</p>)}
      </div>
      {contract.acceptedAt && (
        <footer className="contract-document__acceptance">
          <CheckCircle2 size={22} aria-hidden="true" />
          <div><strong>Aceite registrado</strong><span>{contract.acceptedBy} · {contract.acceptanceEmail} · {new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(contract.acceptedAt))}</span></div>
        </footer>
      )}
    </article>
  );
}
