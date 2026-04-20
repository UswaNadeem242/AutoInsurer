import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './page/home';
import Header from './component/header';
import Footer from './component/footer';
import ContactPage from './page/contact';
import ThankYouPage from './page/thankyou';
import PrivacyPolice from './page/privacypolice';
import QuotePage from './page/quote';
import AboutPage from './page/about';
import TermandCondition from './page/termcondition';

function App() {

  return (
    <div>

      <Header />
      <Routes>

        <Route  >
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/thank" element={<ThankYouPage />} />
          <Route path="/privacy" element={<PrivacyPolice />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/terms-and-conditions" element={<TermandCondition />} />

        </Route>
      </Routes>
      <Footer />

    </div>
  );
}

export default App;
