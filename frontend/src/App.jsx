import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/public/Home";
import Services from "./pages/public/Services";
import ServiceDetails from "./pages/public/ServiceDetails";
import AboutUs from "./pages/public/AboutUs";
import Contact from "./pages/public/Contact";
import WhatsAppButton from "./components/layout/WhatsAppButton";
import NotFound from "./pages/public/NotFound";

// function ComingSoon({ title }) {
//   return (
//     <main className="container section">
//       <span className="section-label">ARTHA VENTURES</span>
//       <h1 className="section-title">{title}</h1>
//       <p className="section-description">
//         We're preparing this page. Please check back soon.</p>
//     </main>
//   );
// }
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs/>} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/tracking" element={<Contact/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
      <WhatsAppButton />
      <Footer />
    </BrowserRouter>
  );
}

export default App;