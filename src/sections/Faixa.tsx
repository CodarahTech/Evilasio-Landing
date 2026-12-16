import { useRef } from 'react';
import { useMarquee } from '../hooks/useMarquee';

export function Faixa() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  useMarquee(wrapRef, trackRef);

  return (
    <div ref={wrapRef} className="faixa" data-marquee="">
      <div ref={trackRef} className="faixa__track" data-marquee-track="">
        <p className="faixa__group">
          <span className="faixa__item">
            Direito de Família e Sucessões{' '}
            <span className="faixa__star" aria-hidden="true">
              ✦
            </span>
          </span>{' '}
          <span className="faixa__item">
            Direito Previdenciário{' '}
            <span className="faixa__star" aria-hidden="true">
              ✦
            </span>
          </span>{' '}
          <span className="faixa__item">
            Direito do Consumidor{' '}
            <span className="faixa__star" aria-hidden="true">
              ✦
            </span>
          </span>{' '}
          <span className="faixa__item faixa__item--modalidade">
            Atendimento presencial e online{' '}
            <span className="faixa__star" aria-hidden="true">
              ✦
            </span>
          </span>
        </p>
      </div>
    </div>
  );
}
