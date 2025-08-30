import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Interests from "./pages/Interests";
import Resume from "./pages/Resume";
// If you created a Resume page, uncomment the next line
// import Resume from "./pages/Resume";

export default function App() {
  return (
    <BrowserRouter>
      {/* global toasts */}
      <Toaster position="top-right" />

      {/* full-height app shell */}
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-slate-900 dark:text-slate-100">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/interests" element={<Interests />} />
             <Route path="/resume" element={<Resume />} />
            {/* <Route path="/resume" element={<Resume />} /> */}
            <Route path="*" element={<div className="p-10 text-center">Page not found</div>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
