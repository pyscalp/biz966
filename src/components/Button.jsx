import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - The button variant.
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - The button size.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {React.MouseEventHandler<HTMLButtonElement>} [props.onClick] - Click handler.
 * @param {'submit' | 'button' | 'reset'} [props.type='button'] - Button type.
 */
function Button({ variant = 'primary', size = 'md', className = '', children, disabled = false, onClick, type = 'button' }) {
  const baseClasses = 'font-medium rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-secondary focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-primary focus:ring-secondary',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </motion.button>
  );
}

export default Button;