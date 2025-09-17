import { Routes, Route } from 'react-router-dom';
import Header from './components/layouts/Header';
import Hero from './components/sections/Hero';
import Who from './components/sections/Who';
import Counters from './components/sections/Counters';
import What from './components/sections/What';
import Choose from './components/sections/Choose';
import Suppoters from './components/sections/Suppoters';
import Services from './components/sections/Services';
import Request from './components/sections/Request';
import Gallery from './components/sections/Gallery';
import FAQS from './components/sections/FAQS';
import Testimonials from './components/sections/Testimonials';
import Blogs from './components/sections/Blogs';
import Brands from './components/sections/Brands';
import Footer from './components/layouts/Footer';



function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Who />
      <Counters />
      <What />
      <Choose />
      <Suppoters />
      <Services />
      <Request />
      <Gallery />
      <Testimonials />
      <FAQS />
      <Blogs />
      <Brands />
      <Footer />
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </div>
  );
}

export default App;