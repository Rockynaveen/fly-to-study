import { useEffect, useState, useRef } from 'react';

interface CountUpProps {
  end: number;
  start?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  autoStart?: boolean;
}

export function CountUp({
  end,
  start = 0,
  suffix = '',
  prefix = '',
  duration = 2000,
  autoStart = true,
}: CountUpProps) {
  const [count, setCount] = useState(start);
  const hasAnimated = useRef(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let animationFrameId: number;

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      let startTime: number | null = null;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        // Smooth ease-out quad curve
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        const currentVal = Math.floor(start + easeProgress * (end - start));
        setCount(currentVal);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      animationFrameId = requestAnimationFrame(animate);
    };

    if (autoStart) {
      // Small timeout ensures execution on mount / refresh
      const timer = setTimeout(startAnimation, 100);
      return () => {
        clearTimeout(timer);
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          startAnimation();
        }
      },
      { threshold: 0.05 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [end, start, duration, autoStart]);

  return (
    <span ref={elementRef} className="tabular-nums inline-block">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
