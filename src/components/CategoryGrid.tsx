
'use client';

import { 
  Briefcase, 
  FileCheck, 
  CreditCard, 
  Key, 
  BookOpen, 
  GraduationCap 
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const categories = [
  { id: 'jobs', hindi: 'सरकारी नौकरियां', english: 'Govt Jobs', count: '12k', icon: Briefcase, color: 'bg-blue-100 text-blue-600' },
  { id: 'results', hindi: 'परीक्षा परिणाम', english: 'Results', count: '450', icon: FileCheck, color: 'bg-emerald-100 text-emerald-600' },
  { id: 'admit-cards', hindi: 'प्रवेश पत्र', english: 'Admit Cards', count: '280', icon: CreditCard, color: 'bg-purple-100 text-purple-600' },
  { id: 'answer-keys', hindi: 'उत्तर कुंजी', english: 'Answer Keys', count: '120', icon: Key, color: 'bg-orange-100 text-orange-600' },
  { id: 'syllabus', hindi: 'पाठ्यक्रम', english: 'Syllabus', count: '800', icon: BookOpen, color: 'bg-amber-100 text-amber-600' },
  { id: 'scholarships', hindi: 'छात्रवृत्ति', english: 'Scholarships', count: '65', icon: GraduationCap, color: 'bg-indigo-100 text-indigo-600' },
];

export function CategoryGrid() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-gray-900 mb-4">
            श्रेणी के अनुसार खोजें
          </h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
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
              <Link href={`/${cat.id}`}>
                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group h-full">
                  <div className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1 leading-tight">{cat.hindi}</h3>
                  <p className="text-xs text-gray-500 font-medium mb-3">{cat.english}</p>
                  <span className="mt-auto bg-gray-100 text-gray-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {cat.count} Available
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
