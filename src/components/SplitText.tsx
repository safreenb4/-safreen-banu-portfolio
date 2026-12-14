import { motion } from 'motion/react';

interface SplitTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'mount' | 'inView';
}

export function SplitText({
  text,
  as = 'h2',
  className = '',
  charClassName = '',
  delay = 0,
  stagger = 0.028,
  trigger = 'inView',
}: SplitTextProps) {
  const words = text.split(' ');
  let charIndex = 0;

  const content = (
    <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em]">
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-flex overflow-hidden py-[0.04em]">
          {word.split('').map((char, cIdx) => {
            const idx = charIndex++;
            const animationProps =
              trigger === 'mount'
                ? {
                    initial: { y: '105%', opacity: 0 },
                    animate: { y: '0%', opacity: 1 },
                  }
                : {
                    initial: { y: '95%', opacity: 0 },
                    whileInView: { y: '0%', opacity: 1 },
                    viewport: { once: true, amount: 0.6 },
                  };

            return (
              <motion.span
                key={`${wIdx}-${cIdx}`}
                {...animationProps}
                transition={{
                  duration: 0.58,
                  delay: delay + idx * stagger,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block will-change-transform ${charClassName}`}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );

  const Tag = as;
  return (
    <Tag aria-label={text} className={className}>
      {content}
    </Tag>
  );
}
