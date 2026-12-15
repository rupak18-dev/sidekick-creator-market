import { Link } from "@tanstack/react-router";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type SiteHeaderProps = {
  variant?: "landing" | "simple";
};

type ColorMode = "light" | "dark";

export function SiteHeader({ variant = "landing" }: SiteHeaderProps) {
  const [mode, setMode] = useState<ColorMode>("light");

  useEffect(() => {
    const savedMode = localStorage.getItem("side-kicks-theme");
    const initialMode: ColorMode =
      savedMode === "dark" || savedMode === "light"
        ? savedMode
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    setMode(initialMode);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(initialMode);
  }, []);

  const toggleMode = () => {
    const nextMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    localStorage.setItem("side-kicks-theme", nextMode);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(nextMode);
  };

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link to="/" className="brand-wordmark" aria-label="Side-Kicks home">
          side-kicks<span aria-hidden="true">.</span>
        </Link>

        {variant === "landing" ? (
          <nav className="header-nav hidden md:flex" aria-label="Main navigation">
            <a href="#features">The good stuff</a>
            <a href="#for-creators">Made for you</a>
          </nav>
        ) : (
          <Link to="/" className="header-back-link">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to home</span>
          </Link>
        )}

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
          >
            {mode === "light" ? (
              <Moon className="size-4" aria-hidden="true" />
            ) : (
              <Sun className="size-4" aria-hidden="true" />
            )}
          </button>
          {variant === "landing" && (
            <>
              <Link to="/login" className="header-login px-1.5 py-2">Log in</Link>
              <Link to="/signup" className="header-cta">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}