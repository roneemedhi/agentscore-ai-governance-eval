import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import RubricBuilder from './components/RubricBuilder';
import GoldenSetTable from './components/GoldenSetTable';
import Metrics from './components/Metrics';
import Models from './components/Models';
import Footer from './components/Footer';
import { Divider } from './components/Divider';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <RubricBuilder />
        <Divider />
        <GoldenSetTable />
        <Divider flip />
        <Metrics />
        <Models />
      </main>
      <Footer />
    </div>
  );
}

export default App;
