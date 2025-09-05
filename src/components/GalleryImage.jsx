import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.src - Source URL of the image.
 * @param {string} props.alt - Alt text for the image.
 * @param {function} props.onClick - Function to call when image is clicked (e.g., for lightbox).
 * @param {number} [props.delay=0] - Delay for the animation.
 */
function GalleryImage({ src, alt, onClick, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ scale: 1.05, boxShadow: '0px 10px 20px rgba(0,0,0,0.1)' }}
      className="relative overflow-hidden rounded-lg shadow-md cursor-pointer group"
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-primary bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
        <span className="text-white text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">View</span>
      </div>
    </motion.div>
  );
}

export default GalleryImage;