import { Plus } from 'lucide-react';

type AccordionItem = {
  question: string;
  answer: string;
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="accordion">
      {items.map((item) => (
        <details key={item.question} className="accordion__item">
          <summary>
            <span>{item.question}</span>
            <Plus size={19} aria-hidden="true" />
          </summary>
          <div className="accordion__answer"><p>{item.answer}</p></div>
        </details>
      ))}
    </div>
  );
}
