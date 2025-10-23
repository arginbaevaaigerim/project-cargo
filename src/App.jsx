import React,{useRef} from 'react';
import Header from './components/Header';
import About from './components/About';
import Services from './components/Services';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import GlavniiOtdel from './components/GlavniiOtdel';

function App() {
  const topRef = useRef(null);

  const scrollToTop = () => {
    topRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
     <div ref={topRef}>
     <GlavniiOtdel/>
     </div>
      <Header />
      <About />
      <Services />
      <FAQSection />
      <div ref={topRef}>
     <Footer onScrollTop={scrollToTop} />
     </div>
      
      
    </>
  );
}

export default App;
