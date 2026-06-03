import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to detect when an element is in the viewport using Intersection Observer.
 * @param {Object} options - IntersectionObserver options (threshold, rootMargin)
 * @param {boolean} once - If true, trigger only once and stop observing
 * @returns {[Object, boolean]} - Ref to bind and boolean status of intersection
 */
export function useScrollAnimation(options = { threshold: 0.1, rootMargin: '0px' }, once = true) {
  const [isInView, setIsInView] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (once) {
          observer.unobserve(currentElement);
        }
      } else {
        if (!once) {
          setIsInView(false);
        }
      }
    }, options);

    observer.observe(currentElement);

    return () => {
      if (currentElement && !once) {
        observer.unobserve(currentElement);
      }
    };
  }, [options, once]);

  return [elementRef, isInView];
}
