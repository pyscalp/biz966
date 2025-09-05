import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { TEAM_MEMBERS } from '../utils/constants';
import { Building, Globe, Users, Heart } from 'lucide-react';

/**
 * About page component.
 */
function About() {
  const values = [
    { name: 'Privasi', description: 'Menjaga kerahasiaan dan keamanan data Anda adalah inti dari layanan kami.', icon: 'Building' },
    { name: 'Koneksi Tulus', description: 'Kami percaya pada hubungan yang dibangun di atas kejujuran dan pengertian, bukan sekadar penampilan.', icon: 'Heart' },
    { name: 'Dukungan', description: 'Tim kami siap membimbing Anda di setiap langkah, memastikan pengalaman yang nyaman dan positif.', icon: 'Users' },
    { name: 'Inovasi', description: 'Terus mengembangkan metode pencocokan yang cerdas dan efektif untuk hasil terbaik.', icon: 'Globe' },
  ];

  const IconMap = {
    Building: Building,
    Heart: Heart,
    Users: Users,
    Globe: Globe,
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
            Tentang Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-text-light text-center max-w-3xl mx-auto mb-12"
          >
            Mencari Cinta Dalam Diam didirikan dengan satu misi: membantu individu menemukan koneksi sejati dalam lingkungan yang aman, privat, dan penuh pengertian.
          </motion.p>

          {/* Company Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-lg shadow-md p-8 mb-16"
          >
            <h2 className="text-3xl font-bold mb-6 text-primary">Kisah Kami</h2>
            <p className="text-text-light leading-relaxed mb-4">
              Di dunia yang serba cepat dan terbuka, menemukan cinta yang tulus seringkali terasa menantang. Banyak dari kita mendambakan koneksi yang mendalam, namun enggan untuk terlalu terekspos. Dari sinilah ide "Mencari Cinta Dalam Diam" lahir. Kami memahami kebutuhan akan privasi dan keinginan untuk membangun hubungan yang otentik tanpa tekanan.
            </p>
            <p className="text-text-light leading-relaxed">
              Didirikan oleh sekelompok profesional dengan latar belakang psikologi dan teknologi, kami menciptakan platform yang menggabungkan algoritma pencocokan cerdas dengan sentuhan personal. Kami percaya bahwa cinta sejati tidak perlu diumbar, melainkan ditemukan dalam keheningan dan pengertian bersama. Sejak awal, kami berkomitmen untuk menjadi jembatan bagi mereka yang mencari pasangan hidup dengan cara yang lebih tenang dan bermakna.
            </p>
          </motion.div>

          {/* Our Values */}
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Nilai-nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {values.map((value, index) => {
              const IconComponent = IconMap[value.icon];
              return (
                <Card key={value.name} delay={index * 0.2}>
                  <div className="flex flex-col items-center text-center">
                    {IconComponent && <IconComponent className="w-10 h-10 text-primary mb-4" />}
                    <h3 className="text-xl font-semibold mb-2">{value.name}</h3>
                    <p className="text-text-light text-sm">{value.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Our Team */}
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, index) => (
              <Card key={member.id} delay={index * 0.2}>
                <div className="flex flex-col items-center text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-primary"
                    loading="lazy"
                  />
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-primary text-sm">{member.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;