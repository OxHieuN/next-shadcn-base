import { useEffect, useRef, useCallback, RefObject } from "react";

/**
 * Custom hook to handle intersection observer logic
 * @param elementRef - React ref for the element to observe
 * @param options - IntersectionObserver options
 * @param callback - Function to call when element is intersecting
 */
export const useIntersectionObserver = (
  elementRef: RefObject<HTMLElement | null>,
  options: IntersectionObserverInit = {},
  callback: (entries: IntersectionObserverEntry[]) => void
) => {
  const observer = useRef<IntersectionObserver | null>(null);

  // Memoize the callback to prevent unnecessary observer recreation
  const memoizedCallback = useCallback(callback, [callback]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Clean up previous observer
    if (observer.current) {
      observer.current.disconnect();
    }

    // Create new observer with the callback and options
    observer.current = new IntersectionObserver(memoizedCallback, options);

    // Start observing the element
    observer.current.observe(element);

    // Clean up on unmount
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [elementRef, options, memoizedCallback]);
};
