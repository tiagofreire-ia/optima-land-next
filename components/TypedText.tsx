'use client';

import { useEffect, useRef } from 'react';

interface TypedTextProps {
  texts: string[];
  className?: string;
  speed?: number;
  backSpeed?: number;
  backDelay?: number;
  typeDelay?: number;
  loop?: boolean;
}

export const TypedText = ({
  texts,
  className = '',
  speed = 100,
  backSpeed = 50,
  backDelay = 1500,
  typeDelay = 500,
  loop = true,
}: TypedTextProps) => {
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeTimeout: NodeJS.Timeout;

    const type = () => {
      const currentText = texts[textIndex];
      const element = elementRef.current;

      if (!element) return;

      if (isDeleting) {
        charIndex--;
        element.textContent = currentText.substring(0, charIndex);
      } else {
        charIndex++;
        element.textContent = currentText.substring(0, charIndex);
      }

      if (!isDeleting && charIndex === currentText.length) {
        // Finalizado digitação, vai deletar
        typeTimeout = setTimeout(() => {
          isDeleting = true;
          type();
        }, backDelay);
      } else if (isDeleting && charIndex === 0) {
        // Finalizado deleção, próximo texto
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;

        if (textIndex === 0 && !loop) {
          return;
        }

        typeTimeout = setTimeout(type, typeDelay);
      } else {
        typeTimeout = setTimeout(type, isDeleting ? backSpeed : speed);
      }
    };

    type();

    return () => clearTimeout(typeTimeout);
  }, [texts, speed, backSpeed, backDelay, typeDelay, loop]);

  return <span ref={elementRef} className={className} />;
};
