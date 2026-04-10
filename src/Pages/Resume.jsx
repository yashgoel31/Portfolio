import React from 'react';
import { motion } from 'framer-motion';

function Resume() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .resume-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 8rem 2rem 4rem;
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
        }

        .resume-header {
          width: 100%;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 2rem;
          gap: 1.5rem;
        }

        @media (max-width: 640px) {
          .resume-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .resume-tag {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #8892b0;
          display: block;
          margin-bottom: 8px;
        }

        .resume-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          font-weight: 800;
          color: #ccd6f6;
          line-height: 1;
          letter-spacing: -1.5px;
          margin: 0;
        }
        .resume-title em {
          font-style: italic;
          color: #64ffda;
        }

        .resume-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: #64ffda;
          color: #0a192f;
          font-weight: 600;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .resume-btn:hover {
          background: #52e0b5;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(100,255,218,0.2);
        }
        .resume-btn svg {
          width: 20px;
          height: 20px;
        }
        
        @media (max-width: 640px) {
          .resume-btn {
            width: 100%;
            justify-content: center;
          }
        }

        .resume-container {
          width: 100%;
          position: relative;
          height: 75vh;
          min-height: 600px;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.1);
          box-shadow: 0 25px 60px rgba(0,0,0,0.5);
          background: rgba(10,25,47,0.6);
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
        }

        .resume-toolbar {
          display: flex;
          height: 48px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          align-items: center;
          padding: 0 16px;
          background: rgba(0,0,0,0.2);
          gap: 8px;
        }

        .mac-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }
        .mac-dot.red { background: rgba(239,68,68,0.8); }
        .mac-dot.yellow { background: rgba(234,179,8,0.8); }
        .mac-dot.green { background: rgba(34,197,94,0.8); }

        .toolbar-text {
          margin-left: 16px;
          font-size: 12px;
          font-family: monospace;
          color: #9ca3af;
          user-select: none;
        }

        .resume-embed {
          width: 100%;
          height: 100%;
          flex: 1;
          border: none;
        }

        .fallback-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          padding: 2rem;
          color: #9ca3af;
        }
        .fallback-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }
        .fallback-link {
          color: #64ffda;
          font-weight: 600;
          text-decoration: underline;
        }
        .fallback-link:hover {
          color: #fff;
        }
      `}</style>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="resume-page"
      >
        <div className="resume-header">
          <div>
            <span className="resume-tag">// My Background</span>
            <h1 className="resume-title">
              My <em>Resume.</em>
            </h1>
          </div>
          
          <a
            href="/resume.pdf"
            download="Yash_Goel_Resume.pdf"
            className="resume-btn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download PDF
          </a>
        </div>
        
        <div className="resume-container">
          <div className="resume-toolbar">
            <div style={{ display: 'flex', gap: '8px' }}>
              <div className="mac-dot red"></div>
              <div className="mac-dot yellow"></div>
              <div className="mac-dot green"></div>
            </div>
            <p className="toolbar-text">yash-goel-resume.pdf</p>
          </div>

          <object
            data="/resume.pdf"
            type="application/pdf"
            className="resume-embed"
          >
            <div className="fallback-text">
              <span className="fallback-icon">📄</span>
              <p style={{ marginBottom: "1rem", fontSize: "1.125rem" }}>Your browser doesn't have a native PDF plugin.</p>
              <p>
                No worries! You can <a href="/resume.pdf" download="Yash_Goel_Resume.pdf" className="fallback-link">download the PDF file</a> to view it instead.
              </p>
            </div>
          </object>
        </div>
      </motion.div>
    </>
  );
}

export default Resume;
