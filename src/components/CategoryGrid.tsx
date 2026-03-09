
'use client';

import { 
  Building,
  Train,
  Landmark,
  Shield,
  UserCheck, 
  MapPin
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Badge } from './ui/badge';

const categories = [
  { id: 'ssc', hindi: 'एसएससी', english: 'SSC', icon: Building, color: 'bg-blue-100 text-blue-600', jobCount: 125 },
  { id: 'railway', hindi: 'रेलवे', english: 'Railway', icon: Train, color: 'bg-emerald-100 text-emerald-600', jobCount: 88 },
  { id: 'banking', hindi: 'बैंकिंग', english: 'Banking', icon: Landmark, color: 'bg-purple-100 text-purple-600', jobCount: 210 },
  { id: 'defence', hindi: 'रक्षा', english: 'Defence', icon: Shield, color: 'bg-red-100 text-red-600', jobCount: 300 },
  { id: 'police', hindi: 'पुलिस', english: 'Police', icon: UserCheck, color: 'bg-orange-100 text-orange-600', jobCount: 450 },
  { id: 'state-govt', hindi: 'राज्य सरकार', english: 'State Govt', icon: MapPin, color: 'bg-indigo-100 text-indigo-600', jobCount: 1000 },
];

export function CategoryGrid() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900 mb-4">
            श्रेणी के अनुसार खोजें
          </h2>
          <p className="text-gray-500 font-medium text-lg">Browse by Category</p>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/category/${cat.id}`} className="block h-full">
                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group h-full">
                  <div className="relative w-full">
                     <div className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                        <cat.icon className="w-8 h-8" />
                     </div>
                     <Badge className="absolute -top-2 -right-2 bg-accent text-white border-2 border-white">{cat.jobCount}</Badge>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1 leading-tight">{cat.hindi}</h3>
                  <p className="text-sm text-gray-500 font-medium mb-3">{cat.english}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
