'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Card, CardContent } from './ui';

interface Milestone {
  year: string;
  event: string;
}

interface AboutTimelineProps {
  milestones: Milestone[];
}

export const AboutTimeline: React.FC<AboutTimelineProps> = ({ milestones }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Our Journey
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            A chronicle of growth, innovation, and trust
          </motion.p>
        </div>

        {/* Desktop View (md and above) */}
        <div className="hidden md:block relative w-full h-[700px] max-w-6xl mx-auto">
          <svg
            viewBox="0 0 1000 700"
            fill="none"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="10%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            
            {/* Background Path (gray) - Refined Diagonal Flow */}
            <path
              d="M 50 650 C 150 650, 250 500, 400 550 S 600 300, 800 400 S 900 100, 950 50"
              stroke="#F3F4F6"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Animated Path */}
            <motion.path
              d="M 50 650 C 150 650, 250 500, 400 550 S 600 300, 800 400 S 900 100, 950 50"
              stroke="url(#lineGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength }}
              filter="url(#glow)"
            />
          </svg>

          {milestones.map((item, idx) => {
            // Perfectly synchronized points with the SVG path (percentages)
            const pts = [
              { x: 5,   y: 92.8,  side: 'right' }, // 2008 (50, 650)
              { x: 22.5, y: 82.1, side: 'left' },  // 2012 (~225, 575)
              { x: 40,  y: 78.5,  side: 'right' }, // 2015 (400, 550)
              { x: 60,  y: 61.4,  side: 'left' },  // 2018 (~600, 430)
              { x: 80,  y: 57.1,  side: 'right' }, // 2020 (800, 400)
              { x: 95,  y: 7.1,   side: 'left' }   // 2023 (950, 50)
            ];
            
            const point = pts[idx] || pts[0];
            const isLeft = point.side === 'left';

            return (
              <div
                key={idx}
                className="absolute"
                style={{ left: `${point.x}%`, top: `${point.y}%` }}
              >
                {/* Node */}
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative -translate-x-1/2 -translate-y-1/2 group z-30"
                >
                  <div className="w-8 h-8 bg-[#1E3A8A] rounded-full border-4 border-white shadow-xl group-hover:scale-125 transition-all duration-300">
                    <div className="absolute inset-0 bg-[#3B82F6] rounded-full animate-ping opacity-20 group-hover:opacity-40" />
                  </div>
                </motion.div>

                {/* Card Container */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 + 0.2 }}
                  className="absolute"
                  style={{ 
                    left: isLeft ? '-280px' : '40px', 
                    top: '-60px', 
                    width: '240px' 
                  }}
                >
                  <div className="bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] transition-all duration-300 transform hover:-translate-y-1 group border border-blue-50">
                    <span className="block text-2xl font-bold text-[#1E3A8A] mb-1 group-hover:text-[#3B82F6] transition-colors italic">
                      {item.year}
                    </span>
                    <p className="text-gray-700 text-sm leading-relaxed font-semibold">
                      {item.event}
                    </p>
                    <div className="mt-3 h-1 w-8 bg-gradient-to-r from-[#1E3A8A] to-[#10B981] rounded-full group-hover:w-full transition-all duration-500" />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Mobile View (Below md) */}
        <div className="md:hidden relative py-10 px-6">
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-[#1E3A8A] to-[#10B981]" 
              style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
            />
          </div>

          <div className="space-y-12">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative pl-12">
                {/* Node */}
                <div className="absolute left-[-2px] top-6 w-5 h-5 bg-[#1E3A8A] rounded-full border-4 border-white shadow-md z-10" />
                
                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-white p-5 rounded-2xl shadow-lg border border-gray-50"
                >
                  <span className="block text-xl font-bold text-[#1E3A8A] mb-1 italic">
                    {item.year}
                  </span>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.event}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
