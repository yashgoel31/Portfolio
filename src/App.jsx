import React from "react";
import Navbar from "./Components/Navbar";
import Routing from "./Router/Routing";
import { BrowserRouter } from "react-router-dom";

const WavyBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#060606]">
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
    >
      <rect width="1200" height="700" fill="#060606" />
      <defs>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#2a2a2a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#060606" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#centerGlow)" />
      {[
        "M-100,200 C200,100 400,300 700,200 C900,150 1100,250 1300,180",
        "M-100,250 C200,150 400,350 700,250 C900,200 1100,300 1300,230",
        "M-100,300 C200,200 400,400 700,300 C900,250 1100,350 1300,280",
        "M-100,350 C200,250 400,450 700,350 C900,300 1100,400 1300,330",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      ))}
    </svg>
  </div>
);

const ResumeButton = () => (
  <a
    href="/resume.pdf"
    download="Yash_Goel_Resume.pdf"
    title="Download Resume"
    className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[9999] flex h-10 w-auto px-3 md:h-14 md:px-5 items-center justify-center rounded-full border border-white/10 bg-[#0a192f]/80 backdrop-blur-md text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:border-[#64ffda] hover:text-[#64ffda]"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
    <span className="ml-1.5 md:ml-2 font-semibold tracking-wide text-xs md:text-sm">Resume</span>
  </a>
);

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen text-white">
        <WavyBackground />
        <Navbar />
        {/* pt-16 on mobile (hamburger bar), pt-32 on desktop */}
        <div className="pt-16 md:pt-32 px-0">
          <Routing />
        </div>
        <ResumeButton />
      </div>
    </BrowserRouter>
  );
}

export default App;
