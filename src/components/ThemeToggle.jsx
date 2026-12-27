import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [light, setLight] = useState(() => localStorage.getItem("theme") === "light");
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  return (
    <button
      className="switch"
      aria-label={light ? "Use dark theme" : "Use light theme"}
      onClick={() => setLight(!light)}
    >
      {light ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
