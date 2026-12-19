import { useEffect, useState } from "react";

// True while `element` is visible. With keepTrue it latches on the first intersection and stops
// observing. Without IntersectionObserver (very old browsers) content is simply treated as visible.
function useIsIntersectingByObserver(element, options, { keepTrue = false } = {}) {
  const [isIntersecting, setIsIntersecting] = useState(
    () => typeof IntersectionObserver === "undefined"
  );
  const optionsKey = JSON.stringify(options); // callers pass fresh object literals

  useEffect(() => {
    if (!element || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (keepTrue) observer.disconnect();
      } else if (!keepTrue) {
        setIsIntersecting(false);
      }
    }, JSON.parse(optionsKey));
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, optionsKey, keepTrue]);

  return isIntersecting;
}

export default useIsIntersectingByObserver;
