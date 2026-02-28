
'use client';

import { motion } from 'framer-motion';

const stats = [
  { label: 'Active Jobs', value: '50K+', sub: 'Daily Updates' },
  { label: 'Users Helped', value: '1M+', sub: 'Across India' },
  { label: 'Free Service', value: '100%', sub: 'Always Free' },
];

export function StatsBar() {
  return (
    <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-30">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center px-6 first:pt-0 pt-8 md:pt-0">
              <span className="text-3xl md:text-5xl font-extrabold text-blue-600 mb-2">
                {stat.value}
              </span>
              <span className="text-lg font-bold text-gray-900 mb-1">
                {stat.label}
              </span>
              <span className="text-sm text-gray-500 font-medium italic">
                {stat.sub}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
