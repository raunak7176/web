
'use client';

import { ShieldCheck, Zap, Phone, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Zap,
    title: '⚡ Instant Alerts',
    desc: 'Get real-time alerts via WhatsApp & Email so you never miss a deadline.',
    color: 'text-yellow-600 bg-yellow-50',
  },
  {
    icon: ShieldCheck,
    title: '🔒 100% Genuine Links',
    desc: 'Every link is verified from official government sources to protect you from fraud.',
    color: 'text-blue-600 bg-blue-50',
  },
  {
    icon: Phone,
    title: '📱 Mobile Optimized',
    desc: 'Our platform is designed to work perfectly on any device, even with slow internet.',
    color: 'text-purple-600 bg-purple-50',
  },
  {
    icon: CheckCircle,
    title: '🆓 Completely Free',
    desc: 'All our services, from job alerts to study materials, are 100% free for all students.',
    color: 'text-emerald-600 bg-emerald-50',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-gray-900 mb-6">
            Why Choose True Jobs India?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg">
            We are dedicated to one thing: your success in government exams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 transition-all hover:shadow-xl group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
