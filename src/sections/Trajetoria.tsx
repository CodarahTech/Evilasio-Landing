import { useRef } from 'react';
import { useRevealContent } from '../hooks/useRevealContent';

export function Trajetoria() {
  const section = useRef<HTMLElement>(null);
  useRevealContent(section, 'timeline');

  return (
    <section className="trajetoria section" id="trajetoria" ref={section} aria-labelledby="trajetoria-title" tabIndex={-1}>
      <div className="wrap trajetoria__layout">
        <header className="trajetoria__head">
          <h2 className="h2" id="trajetoria-title" data-split="">Do Seringal Boa&nbsp;Fé ao <em>Direito</em></h2>
        </header>

        <figure className="trajetoria__figure" data-lens="">
          <img className="trajetoria__foto" src="/img/foto-sentado.webp" width="1000" height="1500" loading="lazy" decoding="async"
               alt="Raimundo Evilásio Lima dos Santos sentado numa poltrona, de terno escuro e gravata." />
          <div className="trajetoria__gravura" data-journey-engraving="" aria-hidden="true">
            <img src="/img/gravura-sentado.webp" width="1000" height="1500" loading="lazy" decoding="async" alt="" />
          </div>
          <div className="lens" aria-hidden="true" data-lens-layer="">
            <img src="/img/gravura-sentado.webp" width="1000" height="1500" loading="lazy" decoding="async" alt="" />
          </div>
          <span className="lens-ring" aria-hidden="true" data-lens-ring=""></span>
        </figure>

        <div className="trajetoria__story">
          <svg className="trajetoria__river" viewBox="0 0 10 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M5 0C5 48 7 63 6 104S3 166 4 204 7 264 6 306 3 369 4 408 7 465 6 510 4 564 5 600" />
          </svg>
          <p className="trajetoria__text" data-reveal="">Nascido no Seringal Boa Fé, em Ipixuna (AM), mudou-se com a família para Cruzeiro do Sul em 1982. Segundo mais velho de sete irmãos, construiu uma trajetória na educação, no serviço público e na advocacia, com atuação na defesa de direitos individuais e difusos.</p>
          <ol className="timeline__list">
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">1976</span><p>Nasce em 5 de março, no Seringal Boa Fé, em Ipixuna (AM).</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">1982</span><p>A família migra para Cruzeiro do Sul. Desde então, vive no Acre.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano tl-item__ano--texto">Escolas públicas</span><p>Estudou as séries iniciais em escolas públicas: Rodrigues Alves e Craveiro Costa.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">1990</span><p>Inicia nove anos de seminário. Nos Seminários Menor e Maior Diocesanos, estuda da 7ª série à Filosofia.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">1998</span><p>Começa a lecionar; atua como professor até 2006.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">2000</span><p>Cursa Letras/Vernáculo na UFAC, entre 2000 e 2004.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">2003</span><p>É eleito para a primeira turma do Conselho Tutelar de Cruzeiro do Sul e atua até 2004.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">2006</span><p>Passa a atuar como Gestor de Políticas Públicas do Governo do Acre. Trabalha no Instituto Dom Moacyr e na Defensoria Pública; hoje, na Secretaria da Fazenda.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano">2015</span><p>Recebe o título de cidadão cruzeirense.</p></li>
            <li className="tl-item" data-reveal=""><span className="tl-item__ano"><em>Hoje</em></span><p>Advogado inscrito na OAB/AC sob o nº 7374. Atua em Direito Civil, Família e Sucessões, Consumidor e Previdenciário.</p></li>
          </ol>
          <div className="formacao" data-reveal="">
            <h3 className="formacao__title">Formação</h3>
            <ul className="formacao__list">
              <li>Direito — UFAC</li>
              <li>Letras/Vernáculo — UFAC</li>
              <li>Pós-graduação em Estudos Linguísticos e Literários — UFAC</li>
              <li>Pós-graduação em PROEJA — IFAM</li>
              <li>Pós-graduação em Gestão em Educação Profissional — IFPR</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap trajetoria__signoff">
        <div className="trajetoria__sprig" aria-hidden="true">
          {/* ORN:raminho */}
          <svg className="orn orn--raminho" viewBox="0 0 300 110" aria-hidden="true" focusable="false">
            <path className="orn-stem" d="M10 60C23.3 58.7 63.3 52.3 90 52C116.7 51.7 143.3 58.3 170 58C196.7 57.7 236.7 51.3 250 50" pathLength="1" />
            <path className="orn-stem orn-twig" d="M68.1 53.2L75.3 46.1" pathLength="1" />
            <path className="orn-leaf" d="M75.3 46.1Q89.7 32.9 104.2 19.7M104.2 19.7C113.2 21.1 129.5 5 132.6 -11.6C116.4 -6.9 102 10.9 104.2 19.7M105.6 18.2Q118.8 4.4 129.8 -8.4M104.2 19.7C111.3 14.6 110.6 -5.3 100.5 -16.9C92.9 -3.6 96.2 16.1 104.2 19.7M104 17.9Q102.9 1.4 100.9 -13.2M104.2 19.7C107.2 28 126.7 33.1 140.8 26.8C130.1 15.7 110 13.1 104.2 19.7M106 20.1Q122.4 23.7 137.2 26.1" pathLength="1" />
            <path className="orn-stem orn-twig" d="M126.7 54.6L133 59.8" pathLength="1" />
            <path className="orn-leaf" d="M133 59.8Q144.1 68 151.7 79.6M151.7 79.6C150.2 87.2 163.2 101.3 177 104.5C173.6 90.7 159.2 78 151.7 79.6M152.9 80.8Q164 92.3 174.5 102M151.7 79.6C156.3 85.2 172.1 83.2 180.5 74C169.3 68.6 153.9 72.6 151.7 79.6M153.1 79.3Q166.1 77.2 177.6 74.5M151.7 79.6C144.6 81.5 139.4 97.1 144.1 109C153.9 100.9 156.9 84.7 151.7 79.6M151.3 81.1Q147.5 94.2 144.9 106.1" pathLength="1" />
            <path className="orn-stem orn-twig" d="M180.5 57.6L188.2 52.3" pathLength="1" />
            <path className="orn-leaf" d="M188.2 52.3Q196.9 38 212.5 31.8M212.5 31.8C221.3 33.4 237.7 18.3 241.2 2.3C225.3 6.3 210.6 23.1 212.5 31.8M213.9 30.3Q227.2 17.4 238.4 5.2M212.5 31.8C219.9 27.5 221 8.2 212.3 -3.9C203.7 8.3 205.1 27.6 212.5 31.8M212.5 30Q212.9 14 212.3 -0.3M212.5 31.8C215.4 39.8 233.7 44.3 246.9 37.9C236.7 27.3 217.9 25.2 212.5 31.8M214.2 32.1Q229.6 35.3 243.5 37.3" pathLength="1" />
            <path className="orn-leaf" d="M248.2 50.2Q256.5 35.8 269.1 25.2M269.1 25.2C276.6 26.1 289.6 12.5 291.8 -1.3C278.5 2.9 267.1 17.9 269.1 25.2M270.3 23.8Q280.8 12.2 289.5 1.3M269.1 25.2C274.4 20.4 271.8 5.2 262.4 -2.5C257.6 8.6 262.2 23.3 269.1 25.2M268.8 23.8Q266.2 11.2 263.1 0.2M269.1 25.2C272.2 31.6 287.5 33.6 297.6 26.9C288.4 19 272.9 19.1 269.1 25.2M270.5 25.2Q283.3 26.4 294.8 26.7" pathLength="1" />
            <path className="orn-leaf" d="M248.2 50.2Q263.2 46.9 278.4 48.4M278.4 48.4C283.5 54.3 302.9 53.1 314.2 44.2C301.2 38.1 282 41.4 278.4 48.4M280.2 48.1Q296.4 46.7 310.6 44.6M278.4 48.4C285.8 48.6 294.5 35.6 292.9 23.3C281.4 28 274.5 42.1 278.4 48.4M279.2 47.1Q286 36 291.4 25.8M278.4 48.4C275.4 55.1 284.1 68.6 296.2 72.1C296.2 59.5 285.8 47.3 278.4 48.4M279.3 49.5Q287 60.5 294.5 69.7" pathLength="1" />
            <path className="orn-leaf" d="M248.2 50.2Q262.4 55.3 273.3 65.9M273.3 65.9C273.7 73.1 288.8 83.3 302.3 83C296 71.1 279.9 62.7 273.3 65.9M274.8 66.7Q287.6 74.8 299.4 81.3M273.3 65.9C278.6 70.5 294.3 66.6 301.8 56.8C290 53.2 274.9 59 273.3 65.9M274.7 65.4Q287.7 61.7 299 57.7M273.3 65.9C267.9 70.3 269.2 86.2 277.7 95C283.2 84.1 279.8 68.5 273.3 65.9M273.5 67.3Q275.1 80.5 277.3 92.1" pathLength="1" />
          </svg>
          {/* /ORN */}
        </div>
        <p className="trajetoria__final" data-reveal="">Casado, pai de dois filhos, morador de Cruzeiro do Sul.</p>
      </div>
    </section>
  );
}
