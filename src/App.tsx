import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Menu />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
