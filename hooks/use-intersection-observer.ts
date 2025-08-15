import { useCallback, useEffect, useRef, useState } from "react";

export interface UseIntersectionObserverProps extends IntersectionObserverInit {
  rootMargin?: string;
}

const useIntersectionObserver = ({
  threshold = 0.6,
  root = null,
  rootMargin = "0px",
}: UseIntersectionObserverProps = {}) => {
  const [intersecting, setIntersecting] = useState<boolean>(false);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  const isSupported =
    typeof window !== "undefined" && "IntersectionObserver" in window;

  const targetRef: React.RefCallback<HTMLElement | null> = useCallback(
    (node) => {
      setTarget(node);
    },
    []
  );

  useEffect(() => {
    if (!isSupported) {
      setIntersecting(false);
      return;
    }

    if (!target) {
      setIntersecting(false);
      return;
    }

    let cancelled = false;
    observer.current = new IntersectionObserver(
      ([entry]) => {
        if (!cancelled) setIntersecting(entry.isIntersecting);
      },
      { root, rootMargin, threshold }
    );
    

    try {
      if (
        typeof window !== "undefined" &&
        target.getBoundingClientRect().top < window.innerHeight
      ) {
        if (!cancelled) setIntersecting(true);
      }
    } catch {}

    observer.current.observe(target);

    return () => {
      cancelled = true;
      observer.current?.disconnect();
      observer.current = null;
    };
  }, [target, root, rootMargin, threshold, isSupported]);

  return { intersecting, targetRef };
};

export default useIntersectionObserver;
