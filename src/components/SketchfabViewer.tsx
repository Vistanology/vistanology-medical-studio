import { useState } from 'react';
import { Box, ExternalLink, LoaderCircle, RotateCcw } from 'lucide-react';
import type { Specialty } from '../data/specialties';

type SketchfabViewerProps = {
  model: Specialty['model'];
};

export function SketchfabViewer({ model }: SketchfabViewerProps) {
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);

  const embedUrl = `https://sketchfab.com/models/${model.id}/embed?autostart=0&preload=1&ui_theme=dark`;

  return (
    <div className="model-viewer">
      <div className="model-viewer__stage">
        {!loaded ? (
          <>
            <img src={model.poster} alt={model.alt} width={1024} height={768} loading="lazy" />
            <div className="model-viewer__overlay">
              <span className="model-viewer__icon"><Box size={24} aria-hidden="true" /></span>
              <p className="eyebrow">Experiência 3D · sob demanda</p>
              <h3>{model.name}</h3>
              <button className="button button--light" type="button" onClick={() => setLoaded(true)}>
                Carregar modelo 3D
              </button>
              <small>Ao carregar, o Sketchfab poderá receber dados técnicos da sua conexão.</small>
            </div>
          </>
        ) : (
          <>
            {!ready && (
              <div className="model-viewer__loading" role="status">
                <LoaderCircle size={24} className="spin" aria-hidden="true" />
                <span>Preparando o modelo…</span>
              </div>
            )}
            <iframe
              src={embedUrl}
              title={`Modelo 3D interativo: ${model.name}`}
              allow="autoplay; fullscreen; xr-spatial-tracking"
              onLoad={() => setReady(true)}
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <button className="model-viewer__reset icon-button" type="button" onClick={() => setLoaded(false)}>
              <RotateCcw size={16} aria-hidden="true" /> Voltar ao pôster
            </button>
          </>
        )}
      </div>
      <div className="model-viewer__caption">
        <div>
          <strong>{model.name}</strong>
          <span>Por {model.author} · CC BY 4.0 · via Sketchfab</span>
        </div>
        <a href={model.url} target="_blank" rel="noreferrer" className="text-link text-link--light">
          Ver fonte <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
      <p className="model-viewer__note">Representação artística e educativa. Não utilizar para diagnóstico ou planejamento clínico.</p>
    </div>
  );
}
