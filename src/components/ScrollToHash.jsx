import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// <Link to="#about"> only changes the address bar; the browser doesn't scroll for it.
// This scrolls to the matching section after every navigation (smooth, thanks to the
// scroll-behavior rule in index.css, and instant when the visitor prefers reduced motion).
export default function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }, [location]);

  return null;
}
