import { useEffect, useRef } from "react";

export function useIntersectionObserver(options = {}) {
  const elementsRef = useRef([]);
  const observerRef = useRef(null);

  // Use extremely safe defaults to ensure tall sections on small viewports trigger the animation
  const threshold = options.threshold ?? 0.02;
  const rootMargin = options.rootMargin ?? "0px";

  useEffect(() => {
    // Create the IntersectionObserver instance
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          // Stop observing once animated into view to save browser resources
          observerRef.current?.unobserve(entry.target);
        }
      });
    }, { threshold, rootMargin });

    // Observe any elements that have already mounted
    elementsRef.current.forEach((el) => {
      if (el) observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [threshold, rootMargin]);

  const addToRef = (el) => {
    if (el) {
      if (!elementsRef.current.includes(el)) {
        elementsRef.current.push(el);
        // If observer is initialized, start observing immediately
        if (observerRef.current) {
          observerRef.current.observe(el);
        }
      }
    }
  };

  return addToRef;
}
