import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GalleryImage from '../components/GalleryImage';
import Modal from '../components/Modal';
import { GALLERY_IMAGES } from '../utils/constants';

/**
 * Gallery page component.
 */
function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="pt-16 bg-background"> {/* Offset for fixed Navbar */}
      <section className="py-16">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-8"
          >
            Galeri Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-text-light text-center max-w-3xl mx-auto mb-12"
          >
            Jelajahi visual yang merepresentasikan nilai-nilai dan filosofi kami dalam menemukan koneksi sejati.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {GALLERY_IMAGES.map((image, index) => (
              <GalleryImage
                key={image.id}
                src={image.src}
                alt={image.alt}
                onClick={() => openModal(image)}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      <Modal isOpen={!!selectedImage} onClose={closeModal}>
        {selectedImage && (
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[70vh] object-contain mx-auto"
          />
        )}
        <h3 className="text-center text-xl font-semibold mt-4">{selectedImage?.alt}</h3>
      </Modal>
    </div>
  );
}

export default Gallery;