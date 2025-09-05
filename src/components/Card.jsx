import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes for the card.
 * @param {number} [props.delay=0] - Delay for the animation.
 */
function Card({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: delay }}
      className={`bg-white rounded-lg shadow-md p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default Card;