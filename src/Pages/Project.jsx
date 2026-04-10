import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import project1Img from "../assets/project1.png";
import project2Img from "../assets/project2.png";
import project3Img from "../assets/project3.png";
import project4Img from "../assets/project4.png";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    tag: "Full Stack · AI",
    title: "AI Mock Interview",
    subtitle: "AI-Powered Web Application",
    desc: "A full-stack intelligent web application built with React and Node.js using NextJS framework. Features real-time AI responses, user authentication, clean dashboard UI. Built to solve real-world problems using modern GenAI technologies.",
    image: project1Img,
    tech: ["React", "Node.js", "Javascript", "NextJS", "Tailwind", "PostgreSQL"],
    github: "https://github.com/yashgoel31/AI-Mock-Interview",
    live: "https://ai-mock-interview-eight-murex.vercel.app",
    year: "2024",
    status: "Live",
    progress: 100,
  },
  {
    id: 2,
    tag: "Backend Project",
    title: "Form-Builder-SaaS",
    subtitle: "type-safe robust backend for a form builder web application",
    desc: "A powerful, type-safe robust backend for a form builder web application. This project is structured as a modern Monorepo using Turborepo and relies heavily on TypeScript and tRPC for seamless end-to-end type safety.",
    image: project2Img,
    tech: ["Node.js & Express", "tRPC", "Zod", "TurboRepo", "MongoDB & Mongoose", "Scalar"],
    github: "https://github.com/yashgoel31/Form-Builder-Saas",
    live: "https://github.com/yashgoel31/Form-Builder-Saas",
    year: "2026",
    status: "Live",
    progress: 100,
  },
    {
    id: 3,
    tag: "Backend",
    title: "RepoStats",
    subtitle: "RepoStats analyzes any public GitHub repository",
    desc: "RepoStats is a full-stack GitHub repository analytics platform designed to provide structured insights into repository activity, community engagement, and development trends.",
    image: project3Img,
    tech: ["React", "Node.js", "Typescript", "NodeCache", "Recharts", "Axios"],
    github: "https://github.com/yashgoel31/RepoStats",
    live: "https://github.com/yashgoel31/RepoStats",
    year: "2025",
    status: "Live",
    progress: 100,
  },
    {
    id: 4,
    tag: "Frontend",
    title: "AlgoPlayground",
    subtitle: "",
    desc: "A comprehensive, interactive, and beautifully designed web application for visualizing and learning data structures and algorithms. Built with React, TypeScript, Zustand, and Tailwind CSS.",
    image: project4Img,
    tech: ["React", "Typescript", "Tailwind", "Zustand", "Framer Motion", "CodeMirror"],
    github: "https://github.com/yashgoel31/AlgoPlayground",
    live: "https://algo-playground-beta.vercel.app/",
    year: "2025",
    status: "Live",
    progress: 100,
  },
];

const ORBIT_ICONS = ["⚛️", "🐍", "☁️", "🐳", "🎨", "🗄️"];

function Project() {
  const [hovered, setHovered] = useState(null);

  const containerRef = useRef(null);
  const headerRef    = useRef(null);
  const tagRef       = useRef(null);
  const titleRef     = useRef(null);
  const subtitleRef  = useRef(null);
  const countRef     = useRef(null);
  const moreSoonRef  = useRef(null);

  const handleMouseMove = (e, cardEl) => {
    if (!cardEl) return;
    const rect = cardEl.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    gsap.to(cardEl, { rotateY: x * 0.4, rotateX: -y * 0.4, duration: 0.4, ease: "power1.out" });
  };
  const handleMouseLeave = (cardEl) => {
    if (!cardEl) return;
    gsap.to(cardEl, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(tagRef.current,      { opacity: 0, y: -30, duration: 0.6, ease: "power3.out" })
        .from(titleRef.current,    { opacity: 0, x: -80, duration: 0.9, ease: "power3.out" }, "-=0.3")
        .from(subtitleRef.current, { opacity: 0, x: -60, duration: 0.7, ease: "power2.out" }, "-=0.5")
        .from(countRef.current,    { opacity: 0, scale: 0.7, duration: 0.5, ease: "back.out(2)" }, "-=0.3");

      gsap.utils.toArray(".proj-card").forEach((card) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
          opacity: 0, y: 80, rotateX: 10, scale: 0.95, duration: 1.1, ease: "power3.out",
        });
      });

      gsap.utils.toArray(".card-image").forEach((img) => {
        gsap.from(img, {
          scrollTrigger: { trigger: img, start: "top 85%", toggleActions: "play none none reverse" },
          clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power4.inOut", delay: 0.1,
        });
      });

      gsap.utils.toArray(".card-body").forEach((body) => {
        gsap.from(body, {
          scrollTrigger: { trigger: body, start: "top 90%", toggleActions: "play none none reverse" },
          opacity: 0, x: 20, duration: 0.85, ease: "power2.out",
        });
      });

      gsap.utils.toArray(".tech-chip").forEach((chip) => {
        gsap.from(chip, {
          scrollTrigger: { trigger: chip, start: "top 95%", toggleActions: "play none none reverse" },
          opacity: 0, scale: 0, rotation: 10, duration: 0.45, ease: "back.out(2)",
        });
      });

      const circumference = 2 * Math.PI * 40;
      gsap.utils.toArray(".ring-fill").forEach((svgCircle) => {
        const progress = parseFloat(svgCircle.dataset.progress) || 100;
        gsap.set(svgCircle, { strokeDasharray: circumference, strokeDashoffset: circumference });
        gsap.to(svgCircle, {
          scrollTrigger: { trigger: svgCircle, start: "top 90%", toggleActions: "play none none reverse" },
          strokeDashoffset: circumference * (1 - progress / 100),
          duration: 2, ease: "power2.out",
        });
      });

      gsap.utils.toArray(".orbit-track").forEach((orbitTrack) => {
        gsap.from(orbitTrack, {
          scrollTrigger: { trigger: orbitTrack, start: "top 90%", toggleActions: "play none none reverse" },
          opacity: 0, scale: 0, duration: 0.6, ease: "back.out(2)",
        });
        gsap.to(orbitTrack, { rotation: 360, duration: 15, ease: "none", repeat: -1 });
      });

      gsap.utils.toArray(".orbit-icon").forEach((el) => {
        gsap.to(el, { rotation: -360, duration: 15, ease: "none", repeat: -1 });
      });

      gsap.utils.toArray(".spin-ring-outer").forEach((el) => {
        gsap.to(el, { rotation: -360, duration: 25, ease: "none", repeat: -1, transformOrigin: "center center" });
      });
      gsap.utils.toArray(".spin-ring-inner").forEach((el) => {
        gsap.to(el, { rotation: 360, duration: 18, ease: "none", repeat: -1, transformOrigin: "center center" });
      });

      if (moreSoonRef.current) {
        gsap.from(moreSoonRef.current, {
          scrollTrigger: { trigger: moreSoonRef.current, start: "top 92%", toggleActions: "play none none reverse" },
          opacity: 0, y: 30, scale: 0.95, duration: 0.6, ease: "back.out(1.5)",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes shimmer { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
        @keyframes blink   { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
        @keyframes pulse-ring {
          0%  {box-shadow:0 0 0 0 rgba(255,255,255,0.15);}
          70% {box-shadow:0 0 0 10px rgba(255,255,255,0);}
          100%{box-shadow:0 0 0 0 rgba(255,255,255,0);}
        }

        .projects-page {
          font-family:'DM Sans',sans-serif;
          min-height:100vh;
          padding:4rem 5rem 6rem;
          color:#fff;
          overflow-x:hidden;
          perspective:1200px;
        }
        .projects-inner { max-width:1400px; margin:0 auto; }

        .proj-tag { font-size:12px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#8892b0;display:block;margin-bottom:10px; }
        .proj-title {
          font-family:'Syne',sans-serif;
          font-size:clamp(2.5rem,5vw,4.5rem);
          font-weight:800;line-height:0.95;letter-spacing:-1.5px;margin:0 0 16px;color:#ccd6f6;
        }
        .proj-title em { font-style:italic; color:#64ffda; }
        .proj-subtitle { font-size:16px;color:#a8b2d1;max-width:500px;line-height:1.6;margin-bottom:2rem; }
        .proj-count {
          display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:#8892b0;
          border:1px solid rgba(100,255,218,0.15);border-radius:99px;padding:6px 16px;margin-bottom:3.5rem;
          background:rgba(100,255,218,0.05);
        }
        .count-dot { width:8px;height:8px;border-radius:50%;background:#64ffda;box-shadow:0 0 10px rgba(100,255,218,0.4); }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2.5rem;
        }

        .proj-card {
          border:1px solid rgba(255,255,255,0.06);border-radius:20px;overflow:hidden;
          background:rgba(10,25,47,0.6);backdrop-filter:blur(10px);
          transition:border-color 0.4s,box-shadow 0.4s,transform 0.4s;
          transform-style:preserve-3d;will-change:transform;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .proj-card:hover {
          border-color:rgba(100,255,218,0.3);
          box-shadow:0 25px 60px rgba(0,0,0,0.5),0 0 20px rgba(100,255,218,0.1);
        }
        .card-shimmer-line {
          height:1px;
          background:linear-gradient(90deg,transparent,rgba(100,255,218,0.4),transparent);
          background-size:200%;animation:shimmer 3s linear infinite;
        }

        .card-image { position:relative;height:260px;background:#0d1424;overflow:hidden;border-bottom:1px solid rgba(255,255,255,0.04); }
        .card-image img { width:100%;height:100%;object-fit:cover;transition:transform 0.8s ease;will-change:transform; }
        .proj-card:hover .card-image img { transform:scale(1.08); }
        .card-status {
          position:absolute;top:16px;left:16px;display:inline-flex;align-items:center;gap:6px;
          padding:6px 14px;border-radius:99px;border:1px solid rgba(100,255,218,0.3);
          background:rgba(2,12,27,0.7);backdrop-filter:blur(8px);color:#64ffda;font-size:12px;font-weight:600;
        }
        .status-dot { width:6px;height:6px;border-radius:50%;background:#64ffda;animation:blink 2s ease-in-out infinite; }
        .card-year {
          position:absolute;top:16px;right:16px;font-size:12px;font-weight:600;color:#a8b2d1;
          background:rgba(2,12,27,0.7);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.08);
          border-radius:8px;padding:6px 12px;
        }

        .card-body {
          padding:28px 30px;display:flex;flex-direction:column;flex:1;
        }
        .card-project-tag { font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#64ffda;margin-bottom:12px; }
        .card-title { font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;color:#e6f1ff;letter-spacing:-0.5px;line-height:1.2;margin:0 0 6px; }
        .card-subtitle { font-size:14px;color:#a8b2d1;margin-bottom:16px;font-style:italic; }
        .card-desc { font-size:14.5px;line-height:1.7;color:#8892b0;margin-bottom:24px;flex:1; }
        .card-desc strong { color:#ccd6f6;font-weight:600; }
        .tech-chips { display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px; }
        .tech-chip {
          padding:6px 12px;border-radius:4px;font-size:12px;font-weight:500;
          border:1px solid rgba(100,255,218,0.1);background:rgba(100,255,218,0.03);color:#64ffda;
          transition:all 0.2s;cursor:default;
        }
        .tech-chip:hover { border-color:rgba(100,255,218,0.4);color:#64ffda;background:rgba(100,255,218,0.1);transform:translateY(-2px); }

        .card-actions { display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap; }
        .btn { display:flex;align-items:center;justify-content:center;gap:8px;padding:12px 20px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;transition:all 0.3s;cursor:pointer;border:none;flex:1;text-align:center;white-space:nowrap; }
        .btn-primary { background:#64ffda;color:#0a192f; }
        .btn-primary:hover { background:#52e0b5;transform:translateY(-2px);box-shadow:0 8px 24px rgba(100,255,218,0.2); }
        .btn-ghost { background:transparent;color:#e6f1ff;border:1px solid rgba(255,255,255,0.15); }
        .btn-ghost:hover { border-color:#64ffda;color:#64ffda;transform:translateY(-2px);background:rgba(100,255,218,0.05); }

        .circle-widget { 
          display:flex;align-items:center;justify-content:space-between;
          padding-top:24px;border-top:1px dashed rgba(255,255,255,0.06);margin-top:auto;
        }

        .progress-ring-wrap { position:relative;width:80px;height:80px;display:flex;align-items:center;justify-content:center; }
        .progress-ring-wrap svg { position:absolute;top:0;left:0;transform:rotate(-90deg); }
        .ring-bg   { fill:none;stroke:rgba(255,255,255,0.04);stroke-width:4; }
        .ring-fill { fill:none;stroke:#64ffda;stroke-width:4;stroke-linecap:round;filter:drop-shadow(0 0 6px rgba(100,255,218,0.3)); }
        .ring-center { text-align:center;z-index:1;position:relative; }
        .ring-pct { font-family:'Syne',sans-serif;font-size:1.1rem;font-weight:800;color:#e6f1ff;line-height:1; }
        .ring-lbl { font-size:9px;color:#8892b0;font-weight:600;letter-spacing:0.05em;margin-top:2px; }

        .orbit-wrap { position:relative;width:90px;height:90px;display:flex;align-items:center;justify-content:center; }
        .spin-ring-outer { position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(255,255,255,0.08); }
        .spin-ring-inner { position:absolute;inset:12px;border-radius:50%;border:1px dashed rgba(255,255,255,0.05); }
        .orbit-track { position:absolute;inset:0; }
        .orbit-icon {
          position:absolute;width:24px;height:24px;border-radius:50%;
          background:rgba(10,25,47,0.8);border:1px solid rgba(255,255,255,0.1);
          display:flex;align-items:center;justify-content:center;font-size:11px;
          top:50%;left:50%;transform-origin:0 0;
        }
        .orbit-center-dot {
          width:8px;height:8px;border-radius:50%;background:#64ffda;
          box-shadow:0 0 12px rgba(100,255,218,0.5);
          animation:pulse-ring 2s ease-in-out infinite;z-index:2;
        }

        .more-soon { margin-top:3.5rem;border:1px dashed rgba(100,255,218,0.2);border-radius:16px;padding:40px;text-align:center;background:rgba(100,255,218,0.02); }
        .more-title { font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:#e6f1ff;margin-bottom:8px;letter-spacing:-0.5px; }
        .more-sub { font-size:14px;color:#8892b0; }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .projects-page { padding: 3rem 2.5rem 4rem; }
          .projects-grid { grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); }
        }

        @media (max-width: 640px) {
          .projects-page { padding: 2rem 1.25rem 3rem; }
          .projects-grid { grid-template-columns: 1fr; }
          .card-image { height: 210px; }
          .card-body { padding: 24px; }
          .circle-widget { padding-top:20px; }
        }
      `}</style>

      <div className="projects-page" ref={containerRef}>
        <div className="projects-inner">

          <div ref={headerRef} style={{ marginBottom: "1rem" }}>
            <span className="proj-tag" ref={tagRef}>// What I've built</span>
            <h1 className="proj-title" ref={titleRef}>My <em>Projects.</em></h1>
            <p className="proj-subtitle" ref={subtitleRef}>
              Real-world applications built with modern technologies — from concept to deployment.
            </p>
          </div>

          <div className="proj-count" ref={countRef}>
            <span className="count-dot" />
            {projects.length} Project{projects.length !== 1 ? "s" : ""} · More coming soon
          </div>

          <div className="projects-grid">
            {projects.map((p) => (
              <div
                key={p.id} className="proj-card"
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                onMouseEnter={() => setHovered(p.id)}
              >
                <div className="card-shimmer-line" />

                <div className="card-image">
                  {p.image ? (
                    <img src={p.image} alt={p.title} />
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 12, color: "#8892b0" }}>
                      <span style={{ fontSize: "3rem", opacity: 0.3 }}>🖼️</span>
                      <span style={{ fontSize: "13px" }}>Image preview missing</span>
                    </div>
                  )}
                  <div className="card-status"><span className="status-dot" />{p.status}</div>
                  <div className="card-year">{p.year}</div>
                </div>

                <div className="card-body">
                  <div className="card-project-tag">{p.tag}</div>
                  <h2 className="card-title">{p.title}</h2>
                  <p className="card-subtitle">{p.subtitle}</p>
                  <p className="card-desc">{p.desc}</p>
                  
                  <div className="tech-chips">
                    {p.tech.map((t) => (
                      <span key={t} className="tech-chip">{t}</span>
                    ))}
                  </div>
                  
                  <div className="card-actions">
                    <a href={p.live} className="btn btn-primary">↗ Live Demo</a>
                    <a href={p.github} className="btn btn-ghost">⌥ GitHub</a>
                  </div>

                  <div className="circle-widget">
                    <div className="progress-ring-wrap">
                      <svg width="100" height="100" viewBox="0 0 100 100">
                        <circle className="ring-bg"   cx="50" cy="50" r="40" />
                        <circle className="ring-fill" cx="50" cy="50" r="40" data-progress={p.progress} />
                      </svg>
                      <div className="ring-center">
                        <div className="ring-pct">{p.progress}%</div>
                        <div className="ring-lbl">COMPLETE</div>
                      </div>
                    </div>

                    <div className="orbit-wrap">
                      <div className="spin-ring-outer" />
                      <div className="spin-ring-inner" />
                      <div className="orbit-track">
                        {ORBIT_ICONS.map((icon, i) => {
                          const angle = (i / ORBIT_ICONS.length) * 360;
                          const rad   = (angle * Math.PI) / 180;
                          const r     = 36;
                          const x     = Math.cos(rad) * r - 12;
                          const y     = Math.sin(rad) * r - 12;
                          return (
                            <div key={i} className="orbit-icon" style={{ transform: `translate(${x}px, ${y}px)` }}>
                              {icon}
                            </div>
                          );
                        })}
                      </div>
                      <div className="orbit-center-dot" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="more-soon" ref={moreSoonRef}>
            <p className="more-title">// More projects incoming</p>
            <p className="more-sub">Currently building something new — stay tuned for updates.</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Project;
