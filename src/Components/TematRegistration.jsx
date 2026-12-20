import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { OpenTematRegistration } from "../lib/tematRegistrationContext";

const TematEnrollmentForm = lazy(() => import("./TematEnrollmentForm"));
const sessionKey = "te-mat-registration-shown";

export default function TematRegistration({ children }) {
  const { pathname } = useLocation();
  const isPublicPage = !/^\/admin(?:\/|$|-login\/?$)/.test(pathname);
  const [isOpen, setIsOpen] = useState(false);
  const shown = useRef(false);

  function openRegistration() {
    shown.current = true;
    try {
      sessionStorage.setItem(sessionKey, "1");
    } catch {
      // The ref still tracks this visit when storage is unavailable.
    }
    setIsOpen(true);
  }

  useEffect(() => {
    if (!isPublicPage || shown.current) return;

    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // The form can still open when storage is unavailable.
    }

    const timer = window.setTimeout(() => {
      if (!shown.current) openRegistration();
    }, 800);
    return () => window.clearTimeout(timer);
  }, [isPublicPage]);

  return (
    <OpenTematRegistration.Provider value={openRegistration}>
      {children}
      {isPublicPage && isOpen && (
        <Suspense fallback={null}>
          <TematEnrollmentForm onClose={() => setIsOpen(false)} />
        </Suspense>
      )}
    </OpenTematRegistration.Provider>
  );
}
