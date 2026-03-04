import { useEffect, useRef, ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  animation?: 'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'zoom' | 'rotate';
  delay?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  animation = 'fade',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              element.classList.add('reveal-active');
            }, delay);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [delay]);

  const animationClasses = {
    fade: 'opacity-0 reveal-fade',
    'slide-up': 'opacity-0 translate-y-20 reveal-slide-up',
    'slide-left': 'opacity-0 translate-x-20 reveal-slide-left',
    'slide-right': 'opacity-0 -translate-x-20 reveal-slide-right',
    zoom: 'opacity-0 scale-75 reveal-zoom',
    rotate: 'opacity-0 rotate-12 reveal-rotate',
  };

  return (
    <div ref={elementRef} className={`${animationClasses[animation]} ${className}`}>
      {children}
    </div>
  );
}
