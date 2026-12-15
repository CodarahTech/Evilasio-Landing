import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { Footer } from '../components/Footer';
import { Hero } from '../sections/Hero';
import { Faixa } from '../sections/Faixa';
import { Areas } from '../sections/Areas';
import { Destaque } from '../sections/Destaque';
import { Atendimento } from '../sections/Atendimento';
import { Trajetoria } from '../sections/Trajetoria';
import { Contato } from '../sections/Contato';
import { useLenis } from '../hooks/useLenis';
import { useRevealShared } from '../hooks/useRevealIntro';

export function App() {
  useLenis();
  useRevealShared();

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <MobileMenu />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Faixa />
        <Areas />
        <Destaque />
        <Atendimento />
        <Trajetoria />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
