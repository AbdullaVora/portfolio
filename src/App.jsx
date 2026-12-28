import React, { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { About, Contact, Experience, Feedbacks, Navbar, StarsCanvas } from "./components";

const Hero = React.lazy(() => import("./components/Hero"));
const Tech = React.lazy(() => import("./components/Tech"));
const Works = React.lazy(() => import("./components/Works"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BrowserRouter>
        <div className="relative z-0 bg-primary">
          <header className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
            <Navbar />
            <Hero />
          </header>
          <main>
            {/* <StarsCanvas /> */}
            <About />
            <Experience />
            <Tech />
            <Works />
            {/* <Feedbacks /> */}
          </main>
          <footer className="relative z-0">
            <Contact />
          </footer>
        </div>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
