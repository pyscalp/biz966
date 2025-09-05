import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import { SERVICES_DATA } from '../utils/constants';
import { Heart, MessageCircle, User, Check } from 'lucide-react';

/**
 * Services page component.
 */
function Services() {
  const IconMap = {
    Heart: Heart,
    MessageCircle: MessageCircle,
    User: User,
    Check: Check,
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
            Layanan Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-text-light text-center max-w-3xl mx-auto mb-12"
          >
            Kami menawarkan berbagai layanan yang dirancang untuk membantu Anda menemukan koneksi yang tulus dan bermakna, sambil menjaga privasi Anda.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service, index) => {
              const IconComponent = IconMap[service.icon];
              return (
                <Card key={service.id} delay={index * 0.2} className="flex flex-col">
                  <div className="flex flex-col items-center text-center mb-6">
                    {IconComponent && <IconComponent className="w-14 h-14 text-primary mb-4" />}
                    <h3 className="text-2xl font-bold text-text mb-2">{service.name}</h3>
                    <p className="text-primary text-3xl font-bold mb-4">{service.price}</p>
                    <p className="text-text-light text-sm">{service.description}</p>
                  </div>
                  <div className="border-t border-border-light pt-6 mt-auto">
                    <h4 className="text-lg font-semibold mb-4">Fitur Unggulan:</h4>
                    <ul className="space-y-2 text-text-light text-sm">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8 text-center">
                    <Button variant="primary" size="md">
                      Pilih Layanan Ini
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;