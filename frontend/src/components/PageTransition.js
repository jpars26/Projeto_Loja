import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PageTransition = ({ children }) => {
  const location = useLocation();
  const containerRef = useRef(null);
  // Na primeira carga o conteúdo já veio pronto no HTML; animar aqui só o faria piscar.
  const initialPathRef = useRef(location.pathname);

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element || initialPathRef.current === location.pathname) return undefined;
    initialPathRef.current = null;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.out" });
    });

    return () => mm.revert();
  }, [location.pathname]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return (
    <div ref={containerRef} key={location.pathname}>
      {children}
    </div>
  );
};

export default PageTransition;
