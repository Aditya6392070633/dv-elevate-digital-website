import Page from "./components/Page";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main id="main" tabIndex="-1" className="flex-1">
        <Routes>
          <Route path="/" element={<Page name="Home" />} />
          <Route path="/about" element={<Page name="About" />} />
          <Route path="/services" element={<Page name="ServicesOverview" />} />
          <Route
            path="/services/:categorySlug"
            element={<Page name="ServiceCategory" />}
          />
          <Route
            path="/services/:categorySlug/:serviceSlug"
            element={<Page name="ServiceDetail" />}
          />
          <Route path="/portfolio" element={<Page name="Portfolio" />} />
          <Route path="/blog" element={<Page name="Blog" />} />
          <Route path="/blog/:slug" element={<Page name="BlogDetail" />} />
          <Route path="/contact" element={<Page name="Contact" />} />
          <Route
            path="/process"
            element={<Page name="StudioInfo" page="process" />}
          />
          <Route
            path="/privacy-policy"
            element={<Page name="StudioInfo" page="privacy" />}
          />
          <Route
            path="/terms"
            element={<Page name="StudioInfo" page="terms" />}
          />
          <Route path="*" element={<Page name="NotFound" />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
