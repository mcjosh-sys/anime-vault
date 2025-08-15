import { useEffect, useRef, useState } from "react";

export interface UseIntersectionObserverProps extends IntersectionObserverInit {
  rootMargin?: `${number}${"px" | "em" | "rem" | "%"}`;
}

const useIntersectionObserver = ({
  threshold = 0.6,
  root = null,
  rootMargin = "0px",
}: UseIntersectionObserverProps = {}) => {
  const [intersecting, setIntersecting] = useState<boolean>(false);
  const observer = useRef<IntersectionObserver | null>(null);
  const lastNode = useRef<HTMLElement | null>(null);

  const refCallback: React.RefCallback<HTMLElement> = (node) => {
    if (lastNode.current === node) return;

    observer.current?.disconnect();
    lastNode.current = node;

    if (node) {
      observer.current = new IntersectionObserver(
        ([entry]) => {
          setIntersecting(entry.isIntersecting);
        },
        { root, rootMargin, threshold }
      );
      if (node.getBoundingClientRect().top < window.innerHeight) {
        setIntersecting(true);
      }
      observer.current.observe(node);
    }
  };

  useEffect(() => {
    // console.log(intersecting);
    return () => {
      observer.current?.disconnect();
    };
  }, [intersecting]);

  return {
    intersecting,
    entry: intersecting,
    targetRef: refCallback,
  };
};

export default useIntersectionObserver;
