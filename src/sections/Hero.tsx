import { useRef } from 'react';
import { useLens } from '../hooks/useLens';
import { useHeroIntro } from '../hooks/useRevealIntro';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroIntro(sectionRef);
  useLens();

  return (
    <section ref={sectionRef} className="hero" aria-labelledby="hero-title">
      <div className="hero__grid wrap">
        <div className="hero__text">
          <p className="hero__eyebrow" data-hero-fade="">
            Advogado · OAB/AC 7374
          </p>
          <h1 className="hero__title" id="hero-title" aria-label="Raimundo Evilásio Lima dos Santos">
            <span className="hero__name-line">
              <span className="mask">
                <span className="mask__in">Raimundo</span>
              </span>
              <span className="mask">
                <span className="mask__in">
                  <em>Evilásio</em>
                </span>
              </span>
            </span>
            <span className="hero__name-line">
              <span className="mask">
                <span className="mask__in">Lima dos</span>
              </span>
              <span className="mask">
                <span className="mask__in">
                  <em>Santos</em>
                </span>
              </span>
            </span>
          </h1>
          <p className="hero__lead" data-hero-fade="">
            Atendimento presencial, mediante agendamento, e online em Direito de Família e
            Sucessões, Direito Previdenciário e Direito do Consumidor.
          </p>
          <div className="hero__ctas" data-hero-fade="">
            <a
              className="btn btn--solid"
              href="https://wa.me/5568999587701"
              target="_blank"
              rel="noopener"
              data-roll=""
              data-magnetic=""
            >
              Conversar pelo WhatsApp
            </a>
            <a
              className="btn btn--line"
              href="mailto:evilasiosantos.adv@gmail.com"
              data-roll=""
              data-magnetic=""
            >
              Enviar e-mail
            </a>
          </div>
        </div>

        <figure className="hero__media">
          <div className="arch">
            <div className="arch__plx" data-parallax="5">
              <img
                className="arch__foto"
                src="/img/foto-escritorio.webp"
                width={1000}
                height={1500}
                fetchPriority="high"
                alt="Raimundo Evilásio Lima dos Santos, de terno escuro e gravata vermelha, em pé ao lado de uma mesa de escritório."
              />
              <div className="arch__gravura">
                <img src="/img/gravura-escritorio.webp" width={1000} height={1500} alt="" />
              </div>
            </div>
          </div>
        </figure>
      </div>

      <a className="scroll-cue" href="#areas" data-hero-fade="">
        <span className="scroll-cue__line" aria-hidden="true" />
        <span className="scroll-cue__arrow" aria-hidden="true">
          ↓
        </span>
        <span className="sr-only">Ir para Áreas de atuação</span>
      </a>
    </section>
  );
}
