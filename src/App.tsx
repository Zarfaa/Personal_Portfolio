import { Routes, Route } from "react-router-dom";

import { Header } from "./components/header";
import { Footer } from "./components/footer";

import { Home } from "./pages/home";
import { About } from "./pages/about/about";
import { Services } from "./pages/services";
import { Project } from "./pages/project";

import "./App.css";
import { Contact } from "./pages/contact";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-100 text-slate-900 transition-colors duration-300">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Project />} />
           <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;