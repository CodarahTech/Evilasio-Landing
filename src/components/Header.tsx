import { useHeaderScroll } from '../hooks/useHeaderScroll';
import { useInteractive } from '../hooks/useInteractive';

export function Header() {
  useHeaderScroll();
  useInteractive();

  return (
    <header className="site-header" data-header="">
      <a className="wordmark" href="#topo">
        <span className="brand-symbol wordmark__symbol" aria-hidden="true" />
        <span className="wordmark__text">
          <span className="wordmark__name">Evilásio <em>Santos</em></span>
          <span className="wordmark__sub">Advocacia · OAB/AC 7374</span>
        </span>
        <span className="sr-only">, voltar ao início</span>
      </a>

      <nav className="site-nav" aria-label="Principal">
        <ul>
          <li>
            <a href="#areas" data-roll="">
              Áreas
            </a>
          </li>
          <li>
            <a href="#atendimento" data-roll="">
              Atendimento
            </a>
          </li>
          <li>
            <a href="#trajetoria" data-roll="">
              Trajetória
            </a>
          </li>
          <li>
            <a href="#contato" data-roll="">
              Contato
            </a>
          </li>
        </ul>
      </nav>

      <div className="site-header__actions">
        <a
          className="btn btn--solid btn--sm"
          href="https://wa.me/5568999587701"
          target="_blank"
          rel="noopener"
          data-roll=""
          data-magnetic=""
        >
          WhatsApp
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="menu"
          data-menu-toggle=""
        >
          <span className="menu-toggle__label" data-menu-label="">
            Menu
          </span>
          <span className="menu-toggle__icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>
    </header>
  );
}
