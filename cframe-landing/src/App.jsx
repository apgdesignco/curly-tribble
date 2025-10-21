import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ProblemVision from './components/ProblemVision';
import Ecosystem from './components/Ecosystem';
import CommonFrame from './components/CommonFrame';
import CIFModel from './components/CIFModel';
import Impact from './components/Impact';
import Roadmap from './components/Roadmap';
import Team from './components/Team';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <ProblemVision />
        <Ecosystem />
        <CommonFrame />
        <CIFModel />
        <Impact />
        <Roadmap />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
