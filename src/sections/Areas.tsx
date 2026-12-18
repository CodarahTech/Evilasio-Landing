import { useRef } from 'react';
import { useAccordion } from '../hooks/useAccordion';
import { useRevealContent } from '../hooks/useRevealContent';

export function Areas() {
  const section = useRef<HTMLElement>(null);
  useAccordion(section);
  useRevealContent(section, 'reveals');

  return (
    <section className="areas section" id="areas" ref={section} aria-labelledby="areas-title" tabIndex={-1}>
      <div className="areas__corner" aria-hidden="true" data-parallax="-8">
        {/* ORN:canto */}
        <svg className="orn orn--canto" viewBox="0 0 340 340" aria-hidden="true" focusable="false">
          <path className="orn-stem" d="M-4 330C3.3 321.7 27.7 300 40 280C52.3 260 56.7 231.7 70 210C83.3 188.3 98.3 166.7 120 150C141.7 133.3 176.7 125 200 110C223.3 95 250 68.3 260 60" pathLength="1" />
          <path className="orn-stem orn-twig" d="M44.3 272.1L60.8 263.6" pathLength="1" />
          <path className="orn-leaf" d="M60.8 263.6Q74.1 243.6 84.2 221.9M84.2 221.9C98.5 222.1 120.1 193.7 121.2 167.4C97.2 178.2 78.8 208.7 84.2 221.9M86.1 219.2Q103.4 195.1 117.5 172.9M84.2 221.9C92.4 211.1 82.2 183.6 62 172.5C56.9 195 70.7 220.9 84.2 221.9M83.1 219.5Q73.8 196.9 64.2 177.5M84.2 221.9C92.6 232.8 123.8 230.9 141.6 214.7C120.3 203.4 89.6 209.3 84.2 221.9M87.1 221.6Q113 219.1 135.8 215.4" pathLength="1" />
          <path className="orn-leaf" d="M60.8 263.6Q84.1 265.2 107.3 268.2M107.3 268.2C113.9 279.4 146.3 283 167.4 271.4C147.6 257.7 115.1 257.7 107.3 268.2M110.3 268.4Q137.3 270.5 161.4 271.1M107.3 268.2C119.7 269.6 138.3 247.9 138.9 226C118 232.7 102.4 256.6 107.3 268.2M108.8 266.1Q123.7 247.5 135.7 230.2M107.3 268.2C100.2 278.6 110.8 304.9 130 315.6C133.7 294 119.8 269.2 107.3 268.2M108.4 270.6Q118 292.2 127.7 310.8" pathLength="1" />
          <path className="orn-stem orn-twig" d="M87.9 183.3L89.1 171.2" pathLength="1" />
          <path className="orn-leaf" d="M89.1 171.2Q74.3 149.4 72.9 123.1M72.9 123.1C80.4 112.2 69.9 80.9 50.3 66.3C46.1 90.3 60 120.4 72.9 123.1M71.8 120.3Q62.3 94.4 52.6 72M72.9 123.1C69.3 111.2 43.5 104 24.5 113.3C38.4 129.2 64.9 132.7 72.9 123.1M70.5 122.6Q48.8 117.5 29.3 114.3M72.9 123.1C85.5 125.5 106.1 104.8 108.6 82.5C86.8 87.8 68.9 111 72.9 123.1M74.7 121.1Q91.3 103.3 105.1 86.5" pathLength="1" />
          <path className="orn-leaf" d="M89.1 171.2Q103.2 140.1 124.8 113.6M124.8 113.6C138.3 114.2 159.7 88.2 161.6 63.3C138.5 72.7 120.1 101 124.8 113.6M126.6 111.1Q143.8 88.9 157.9 68.3M124.8 113.6C133.3 103.8 125.6 75.4 107.2 62.2C100.8 83.9 112.1 111.1 124.8 113.6M123.9 111.1Q116.7 87.7 109 67.3M124.8 113.6C132.9 123.9 162.7 121.8 179.7 106.3C159.3 95.8 129.9 101.6 124.8 113.6M127.5 113.3Q152.3 110.7 174.2 107" pathLength="1" />
          <path className="orn-fruit" d="M89.1 171.2L78 190.4M83.9 198.5L83.8 199.8L83.2 201.1L82.4 202.2L81.5 203.2L80.4 203.9L79.4 204.5L78.4 205L77.4 205.5L76.5 206.1L75.6 206.7L74.5 207.3L73.4 207.8L72.1 208.2L70.7 208.3L69.4 208.2L68.1 207.6L67 206.8L66.2 205.7L65.6 204.5L65.3 203.2L65.2 201.9L65.2 200.7L65.2 199.6L65.2 198.5L65.2 197.4L65.2 196.3L65.2 195.1L65.3 193.8L65.6 192.5L66.2 191.3L67 190.2L68.1 189.3L69.4 188.8L70.7 188.6L72.1 188.7L73.4 189.1L74.5 189.7L75.6 190.3L76.5 190.9L77.4 191.4L78.4 192L79.4 192.5L80.4 193.1L81.5 193.8L82.4 194.7L83.2 195.8L83.8 197.1L83.9 198.5M73.4 198.5L65.3 198.5M73.4 198.5L77.4 191.5M73.4 198.5L77.4 205.4" pathLength="1" />
          <path className="orn-stem orn-twig" d="M163 127.9L180.3 131.7" pathLength="1" />
          <path className="orn-leaf" d="M180.3 131.7Q205.1 126.7 229.4 119.3M229.4 119.3C237.4 126.9 264.8 122.3 279.4 107.9C260 101.2 233.3 108.9 229.4 119.3M231.9 118.7Q254.5 114.2 274.4 109M229.4 119.3C239.7 117.6 248.2 97 242.4 80.3C227.7 90.1 222.2 111.7 229.4 119.3M230 117.4Q236.5 100 241.1 84.2M229.4 119.3C227 129.8 244.1 147.9 262.8 150.7C258.8 132.2 239.7 116.3 229.4 119.3M231 120.9Q245.7 135.4 259.5 147.6" pathLength="1" />
          <path className="orn-leaf" d="M180.3 131.7Q205.2 146.3 224.7 167.6M224.7 167.6C224.2 178.7 245.9 196.5 266.5 198.1C258.7 179 235.3 163.7 224.7 167.6M226.8 169.1Q245.2 183.4 262.3 195.1M224.7 167.6C233.1 174.5 257.3 167.8 268.7 152.3C250.2 147.2 227 156.9 224.7 167.6M226.9 166.8Q246.9 160.5 264.3 153.8M224.7 167.6C214.9 171.4 210.7 193.4 219.8 208.7C232.2 196 233.4 173.6 224.7 167.6M224.5 169.6Q221.6 188.1 220.2 204.6" pathLength="1" />
          <path className="orn-leaf" d="M258.7 61.1Q257.5 35.7 262.1 10.7M262.1 10.7C271.5 4.1 272.5 -24.6 261 -42.5C250.2 -24.2 252.3 4.5 262.1 10.7M262 8.1Q262.1 -15.9 261.1 -37.2M262.1 10.7C264.9 0 248.2 -18.9 229.1 -22.1C232.4 -3 251.3 13.6 262.1 10.7M260.4 9.1Q246 -6.1 232.4 -18.8M262.1 10.7C272.2 15.1 292.7 1.5 298.2 -16.7C279.1 -16.3 260.6 -0.2 262.1 10.7M263.9 9.4Q280.5 -2.5 294.6 -14" pathLength="1" />
          <path className="orn-leaf" d="M258.7 61.1Q273.3 37.7 297.5 24.5M297.5 24.5C309 26.6 330.5 6.8 335.2 -14.4C314.2 -9.1 295.1 13 297.5 24.5M299.4 22.5Q316.8 5.5 331.4 -10.5M297.5 24.5C305.8 16.9 301.9 -7.7 287.3 -20.5C279.7 -2.7 286.8 21.2 297.5 24.5M297 22.2Q293.1 1.8 288.3 -16M297.5 24.5C300.3 35.4 324.7 44.2 343.6 37.8C331.1 22.4 305.8 16.7 297.5 24.5M299.8 25.2Q320.4 31.8 338.9 36.5" pathLength="1" />
          <path className="orn-leaf" d="M258.7 61.1Q281.2 71.4 305.7 67.6M305.7 67.6C311.6 77.6 340.5 80.8 359.3 70.5C341.7 58.2 312.7 58.3 305.7 67.6M308.4 67.7Q332.5 69.7 354 70.2M305.7 67.6C316.4 70.3 334.1 53.9 336.3 35.2C317.7 38.4 302.3 57.1 305.7 67.6M307.2 66Q321.5 51.8 333.2 38.4M305.7 67.6C299.7 76.9 309.8 99.6 327 108.1C329.8 89.1 316.8 67.9 305.7 67.6M306.8 69.6Q315.8 88.2 324.9 104.1" pathLength="1" />
        </svg>
        {/* /ORN */}
      </div>
      <div className="wrap areas__layout">
        <header className="areas__head">
          <h2 className="h2" id="areas-title" data-split="">Áreas de <em>atuação</em></h2>
          <p className="section-head__lead" data-reveal="">Orientação jurídica e acompanhamento de processos, na via judicial e extrajudicial.</p>
        </header>

        <div className="areas__grid">
          <figure className="areas__figure">
            <div className="plate">
              <img data-parallax="4" src="/img/gravura-retrato-refinada.webp" width="1000" height="1500" loading="lazy" decoding="async"
                   alt="Retrato em gravura de linhas de Raimundo Evilásio Lima dos Santos, de terno e gravata." />
            </div>
          </figure>

          <ul className="areas__list">
            <li className="area">
              <span className="area__rule" aria-hidden="true"></span>
              <h3 className="area__head">
                <button className="area__btn" type="button" aria-expanded="true" aria-controls="area-1" id="area-1-btn" data-accordion="">
                  <span className="area__num" aria-hidden="true">01</span>
                  <span className="area__title">Direito de Família e Sucessões</span>
                  <span className="area__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
                </button>
              </h3>
              <p className="area__desc">Questões da família, do fim de uma relação e da divisão de bens após um falecimento.</p>
              <div className="area__panel" id="area-1" role="region" aria-labelledby="area-1-btn">
                <ul className="area__topics">
                  <li>Divórcio e dissolução de união estável</li>
                  <li>Pensão alimentícia, guarda e convivência</li>
                  <li>Inventário e partilha de bens</li>
                  <li>Testamento e planejamento sucessório</li>
                </ul>
              </div>
            </li>
            <li className="area">
              <span className="area__rule" aria-hidden="true"></span>
              <h3 className="area__head">
                <button className="area__btn" type="button" aria-expanded="true" aria-controls="area-2" id="area-2-btn" data-accordion="">
                  <span className="area__num" aria-hidden="true">02</span>
                  <span className="area__title">Direito Previdenciário</span>
                  <span className="area__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
                </button>
              </h3>
              <p className="area__desc">Pedidos e revisões de benefícios junto ao INSS, na via administrativa ou judicial.</p>
              <div className="area__panel" id="area-2" role="region" aria-labelledby="area-2-btn">
                <ul className="area__topics">
                  <li>Aposentadorias, inclusive rural</li>
                  <li>Auxílio por incapacidade e BPC/LOAS</li>
                  <li>Pensão por morte</li>
                  <li>Revisão e recurso de benefício negado</li>
                </ul>
              </div>
            </li>
            <li className="area">
              <span className="area__rule" aria-hidden="true"></span>
              <h3 className="area__head">
                <button className="area__btn" type="button" aria-expanded="true" aria-controls="area-3" id="area-3-btn" data-accordion="">
                  <span className="area__num" aria-hidden="true">03</span>
                  <span className="area__title">Direito do Consumidor</span>
                  <span className="area__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>
                </button>
              </h3>
              <p className="area__desc">Problemas na relação com empresas, bancos e prestadores de serviço.</p>
              <div className="area__panel" id="area-3" role="region" aria-labelledby="area-3-btn">
                <ul className="area__topics">
                  <li>Cobranças e descontos indevidos</li>
                  <li>Negativação indevida do nome</li>
                  <li>Produtos com defeito e serviços não prestados</li>
                  <li>Contratos bancários e empréstimos</li>
                </ul>
              </div>
              <span className="area__rule area__rule--end" aria-hidden="true"></span>
            </li>
          </ul>
        </div>
        <img
          className="areas__gravura"
          src="/img/gravura-balanca-justica.webp"
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          alt=""
        />
      </div>
    </section>
  );
}
