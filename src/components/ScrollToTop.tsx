import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * React Router's BrowserRouter keeps the previous window scroll position on
 * client-side navigation. Scroll to the top on new navigations, and restore
 * the saved offset when going back/forward.
 */
const ScrollToTop = () => {
  const { key, pathname, search } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const savedPositions = positions.current;
    const target =
      navigationType === "POP" ? (savedPositions.get(key) ?? 0) : 0;
    window.scrollTo(0, target);

    return () => {
      savedPositions.set(key, window.scrollY);
    };
  }, [key, navigationType, pathname, search]);

  return null;
};

export default ScrollToTop;
