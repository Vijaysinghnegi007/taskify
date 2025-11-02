import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { CheckSquare, Moon, Sun } from "lucide-react";
import { Toaster } from "sonner";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const isLanding = location.pathname === createPageUrl("Landing");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };
  
  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <style>{`
        :root {
          --bg-color: #f1f3f6;
          --text-color: #2f2f2f;
          --text-light-color: #555;
          --neumorph-bg-color: #f1f3f6;
          --neumorph-inset-bg-color: #e3e6ea;
          --shadow-light-color: #ffffff; 
          --shadow-dark-color: #c9d1d9;
          --neumorph-border-color: rgba(0, 0, 0, 0.06);
          --primary-color: #3a7afe;
          --primary-hover: #6da2ff;
        }

        .dark {
          --bg-color: #1e1e1e;
          --text-color: #e6e6e6;
          --text-light-color: #b3b3b3;
          --neumorph-bg-color: #1e1e1e;
          --neumorph-inset-bg-color: #161616;
          --shadow-light-color: #2b2b2b;
          --shadow-dark-color: #121212;
          --neumorph-border-color: rgba(255, 255, 255, 0.07);
          --primary-color: #4e8aff;
          --primary-hover: #76a7ff;
        }

        .neomorph {
          background-color: var(--neumorph-bg-color);
          box-shadow:
            6px 6px 12px var(--shadow-dark-color),
            -6px -6px 12px var(--shadow-light-color);
          border-radius: 12px;
        }

        .neomorph-inset {
          background-color: var(--neumorph-inset-bg-color);
          box-shadow:
            inset 6px 6px 12px var(--shadow-dark-color),
            inset -6px -6px 12px var(--shadow-light-color);
          border-radius: 12px;
        }

        .neomorph-hover:hover {
          box-shadow:
            4px 4px 10px var(--shadow-dark-color),
            -4px -4px 10px var(--shadow-light-color);
          transform: translateY(-2px);
          border: 1px solid var(--neumorph-border-color);
        }

        .neomorph-pressed {
          background-color: var(--neumorph-bg-color);
          box-shadow: inset 6px 6px 12px var(--shadow-dark-color), inset -6px -6px 12px var(--shadow-light-color);
        }

        .featured-plan {
          border: 2px solid var(--primary-color);
          transform: scale(1.05);
        }

        .btn-primary {
          background: var(--primary-color);
          color: #fff;
          padding: 10px 18px;
          border-radius: 10px;
          font-weight: 600;
          box-shadow:
            4px 4px 10px var(--shadow-dark-color),
            -4px -4px 10px var(--shadow-light-color);
          transition: all 0.2s ease;
          border: none;
        }
        .btn-primary:hover {
          background: var(--primary-hover);
        }
      `}</style>
      <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-color)' }}>
        <nav className="sticky top-0 z-50 neomorph">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link to={createPageUrl("Landing")} className="flex items-center gap-3 group">
                <div className="neomorph rounded-xl p-2 group-hover:scale-105 transition-transform">
                  <CheckSquare className="w-6 h-6" style={{ color: "var(--primary-color)" }} />
                </div>
                <span className="text-2xl font-bold" style={{ color: 'var(--text-color)' }}>
                  Taskify
                </span>
              </Link>
              
              <div className="flex items-center gap-4">
                <Link 
                  to={createPageUrl("Landing")}
                  className={`px-6 py-2 rounded-xl neomorph-hover transition-all ${
                    isLanding ? 'neomorph-pressed' : 'neomorph'
                  }`}
                >
                  <span style={{ color: 'var(--text-color)' }} className="font-medium">Home</span>
                </Link>
                
                <Link 
                  to={createPageUrl("Dashboard")}
                  className={`px-6 py-2 rounded-xl neomorph-hover transition-all ${
                    !isLanding ? 'neomorph-pressed' : 'neomorph'
                  }`}
                >
                  <span style={{ color: "var(--primary-color)" }} className="font-medium">Dashboard</span>
                </Link>

                <button onClick={toggleDarkMode} className="neomorph neomorph-hover p-2 rounded-lg">
                  {isDarkMode ? <Sun style={{color: 'var(--text-color)'}} /> : <Moon style={{color: 'var(--text-color)'}} />}
                </button>
              </div>
            </div>
          </div>
        </nav>
        <main>
          {children}
        </main>
        <Toaster richColors position="top-right" />
      </div>
    </div>
  );
}