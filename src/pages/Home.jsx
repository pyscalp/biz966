import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import AnimatedHeadline from '../components/AnimatedHeadline';
import Card from '../components/Card';
import { SERVICES_DATA, TESTIMONIALS_DATA } from '../utils/constants';
import { Heart, MessageCircle, User, Star } from 'lucide-react';

/**
 * Home page component.
 */
function Home() {
  const IconMap = {
    Heart: Heart,
    MessageCircle: MessageCircle,
    User: User,
    Star: Star,
  };

  return (
    <div className="pt-16"> {/* Offset for fixed Navbar */}
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage: `url('/images/hero-bg.svg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90"></div>
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <AnimatedHeadline text="Temukan Cinta Sejati Anda Dalam Diam" className="mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-lg sm:text-xl text-white mb-8"
          >
            Platform terpercaya untuk koneksi yang tulus dan bermakna, menjaga privasi Anda sebagai prioritas utama.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/services">Mulai Sekarang</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-center mb-12"
          >
            Layanan Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.slice(0, 3).map((service, index) => {
              const IconComponent = IconMap[service.icon];
              return (
                <Card key={service.id} delay={index * 0.2}>
                  <div className="flex flex-col items-center text-center">
                    {IconComponent && <IconComponent className="w-12 h-12 text-primary mb-4" />}
                    <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                    <p className="text-text-light mb-4">{service.description}</p>
                    <Button variant="outline" size="sm">
                      <Link to="/services">Pelajari Lebih Lanjut</Link>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button variant="primary" size="md">
              <Link to="/services">Lihat Semua Layanan</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-center mb-12"
          >
            Apa Kata Mereka
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((testimonial, index) => (
              <Card key={testimonial.id} delay={index * 0.2}>
                <div className="flex items-center mb-4">
                  <Star className="w-5 h-5 text-yellow-500 mr-1" fill="currentColor" />
                  <Star className="w-5 h-5 text-yellow-500 mr-1" fill="currentColor" />
                  <Star className="w-5 h-5 text-yellow-500 mr-1" fill="currentColor" />
                  <Star className="w-5 h-5 text-yellow-500 mr-1" fill="currentColor" />
                  <Star className="w-5 h-5 text-yellow-500" fill="currentColor" />
                </div>
                <p className="italic text-text-light mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-text">{testimonial.author}</p>
                <p className="text-sm text-text-light">{testimonial.title}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold mb-6"
          >
            Siap Menemukan Koneksi Anda?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg mb-8"
          >
            Bergabunglah dengan komunitas kami yang menghargai privasi dan koneksi tulus.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/contact">Hubungi Kami</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;