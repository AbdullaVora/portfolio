import React, { Suspense, lazy } from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Tech = lazy(() => import("./components/Tech"));
const Works = lazy(() => import("./components/Works"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <header className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Navbar />
          <Hero />
        </header>
        <main>
          <Suspense fallback={null}>
            <About />
          </Suspense>
          <Suspense fallback={null}>
            <Experience />
          </Suspense>
          <Suspense fallback={null}>
            <Tech />
          </Suspense>
          <Suspense fallback={null}>
            <Works />
          </Suspense>
        </main>
        <footer className="relative z-0">
          <Suspense fallback={null}>
            <Contact />
          </Suspense>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
