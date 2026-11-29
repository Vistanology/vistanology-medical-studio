import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import { useId, type ReactNode } from 'react';

type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  multiline?: boolean;
  help?: string;
  list?: string;
  maxLength?: number;
};

export function TextField({ label, value, onChange, type = 'text', placeholder, multiline = false, help, list, maxLength }: TextFieldProps) {
  const id = useId();
  const descriptionId = help ? `${id}-help` : undefined;
  return (
    <div className="editor-field">
      <label htmlFor={id}>{label}</label>
      {multiline
        ? <textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} aria-describedby={descriptionId} rows={4} maxLength={maxLength} />
        : <input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} list={list} aria-describedby={descriptionId} maxLength={maxLength} />}
      {help && <small id={descriptionId}>{help}</small>}
    </div>
  );
}

export function EditorGroup({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="editor-group">
      <div className="editor-group__heading"><h3>{title}</h3>{description && <p>{description}</p>}</div>
      <div className="editor-group__fields">{children}</div>
    </section>
  );
}

export function EditorRepeatable({
  title,
  index,
  total,
  onRemove,
  onMove,
  children,
}: {
  title: string;
  index: number;
  total: number;
  onRemove: () => void;
  onMove: (direction: -1 | 1) => void;
  children: ReactNode;
}) {
  return (
    <div className="editor-repeatable">
      <div className="editor-repeatable__heading">
        <strong>{title} {index + 1}</strong>
        <div className="editor-repeatable__actions">
          <button className="icon-button" type="button" aria-label={`Mover ${title.toLowerCase()} ${index + 1} para cima`} onClick={() => onMove(-1)} disabled={index === 0}><ArrowUp size={14} aria-hidden="true" /></button>
          <button className="icon-button" type="button" aria-label={`Mover ${title.toLowerCase()} ${index + 1} para baixo`} onClick={() => onMove(1)} disabled={index === total - 1}><ArrowDown size={14} aria-hidden="true" /></button>
          <button className="icon-button icon-button--danger" type="button" aria-label={`Remover ${title.toLowerCase()} ${index + 1}`} onClick={onRemove}><Trash2 size={15} aria-hidden="true" /></button>
        </div>
      </div>
      {children}
    </div>
  );
}

export function moveItem<T>(items: T[], from: number, to: number) {
  if (to < 0 || to >= items.length || from === to) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}
