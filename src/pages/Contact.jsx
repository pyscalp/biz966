import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import InputField from '../components/InputField';
import TextAreaField from '../components/TextAreaField';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

/**
 * Contact page component.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form after submission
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
            Hubungi Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-text-light text-center max-w-3xl mx-auto mb-12"
          >
            Kami siap membantu Anda menemukan koneksi yang Anda cari. Jangan ragu untuk menghubungi kami melalui formulir di bawah ini atau informasi kontak kami.
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-lg shadow-md p-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-primary">Kirim Pesan</h2>
              <form onSubmit={handleSubmit(onSubmit)}>
                <InputField
                  label="Nama Lengkap"
                  id="fullName"
                  type="text"
                  placeholder="Nama Anda"
                  register={register}
                  error={errors.fullName}
                  validationRules={{ required: 'Nama lengkap wajib diisi' }}
                />
                <InputField
                  label="Email"
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  register={register}
                  error={errors.email}
                  validationRules={{
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Format email tidak valid',
                    },
                  }}
                />
                <InputField
                  label="Subjek"
                  id="subject"
                  type="text"
                  placeholder="Subjek pesan Anda"
                  register={register}
                  error={errors.subject}
                  validationRules={{ required: 'Subjek wajib diisi' }}
                />
                <TextAreaField
                  label="Pesan Anda"
                  id="message"
                  placeholder="Tulis pesan Anda di sini..."
                  rows={6}
                  register={register}
                  error={errors.message}
                  validationRules={{ required: 'Pesan wajib diisi' }}
                />
                <Button type="submit" variant="primary" size="md" className="w-full">
                  Kirim Pesan
                </Button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-primary">Informasi Kontak</h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-center text-text-light">
                  <Mail className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold">Email Kami</p>
                    <p>info@mencaricintadalamdiam.com</p>
                  </div>
                </div>
                <div className="flex items-center text-text-light">
                  <Phone className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold">Telepon Kami</p>
                    <p>+62 812 3456 7890</p>
                  </div>
                </div>
                <div className="flex items-center text-text-light">
                  <MapPin className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold">Alamat Kami</p>
                    <p>Jl. Rahasia No. 123, Jakarta, Indonesia</p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-primary">Temukan Kami di Peta</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-text-light">
                {/* Placeholder for a map or a static map image */}
                <img src="/images/placeholder.svg" alt="Map Placeholder" className="w-24 h-24 text-gray-500" />
                <p className="ml-4">Peta Lokasi (Placeholder)</p>
              </div>

              <h3 className="text-2xl font-bold mt-8 mb-4 text-primary">Ikuti Kami</h3>
              <div className="flex space-x-6">
                <a href="#" className="text-text-light hover:text-primary transition-colors duration-200">
                  <Globe className="w-8 h-8" /> {/* Placeholder for social icon */}
                </a>
                <a href="#" className="text-text-light hover:text-primary transition-colors duration-200">
                  <Globe className="w-8 h-8" /> {/* Placeholder for social icon */}
                </a>
                <a href="#" className="text-text-light hover:text-primary transition-colors duration-200">
                  <Globe className="w-8 h-8" /> {/* Placeholder for social icon */}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;