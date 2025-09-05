import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.text - The text to animate.
 * @param {string} [props.className=''] - Additional CSS classes for the headline.
 * @param {number} [props.delay=0] - Initial delay for the animation.
 */
function AnimatedHeadline({ text, className = '', delay = 0 }) {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center leading-tight ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block mr-2" // Add margin for spacing between words
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export default AnimatedHeadline;