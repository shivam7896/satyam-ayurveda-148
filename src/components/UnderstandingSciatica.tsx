import React from 'react';
import { motion } from 'framer-motion';
import { MEDIA } from '../data/siteContent';

const SYMPTOM_NOTES = [
  { label: '01', title: 'Radiating Pain', desc: 'Discomfort travelling from the lower back across one hip or buttock.' },
  { label: '02', title: 'Tingling', desc: 'A subtle pins-and-needles sensation along the back of the thigh or calf.' },
  { label: '03', title: 'Numbness', desc: 'Areas of reduced or altered sensation along the path of the nerve.' },
  { label: '04', title: 'Weakness', desc: 'Occasional heaviness or reduced ease when walking, standing, or bending.' },
];

export const UnderstandingSciatica: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#F6F2E9] py-28 md:py-40 lg:py-48 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pr-8"
          >
            <p className="eyebrow text-[#85847B] mb-6">
              Understanding Sciatica
            </p>

            <h2 className="font-serif-editorial text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.08] tracking-[-0.015em] text-[#292A25]">
              When Pain Travels{' '}
              <em className="italic font-light text-[#123D2D]">Beyond</em> the
              Back.
            </h2>

            <div className="mt-10 space-y-6 max-w-lg text-[15px] md:text-[16px] leading-[1.85] font-light text-[#292A25]/80">
              <p>
                The sciatic nerve is the longest single nerve pathway in the
                human body. Originating from several nerve roots in the lower
                lumbar spine and sacrum, it gathers beneath the deep muscles of
                the pelvis and travels through the buttock, down the back of
                each thigh, and toward the lower leg.
              </p>
              <p>
                “Sciatica” is not a standalone diagnosis—it describes a pattern
                of symptoms that arise when a nearby spinal nerve root becomes
                irritated or compressed. Because the pathway spans from lower
                spine to ankle, sensations are often felt far from where they
                begin.
              </p>
            </div>

            {/* Minimal Editorial Index — No heavy boxed cards */}
            <div className="mt-14 pt-10 border-t border-[#292A25]/12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 max-w-xl">
              {SYMPTOM_NOTES.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="font-serif-editorial italic text-sm text-[#85847B] block mb-1.5">
                    {item.label}
                  </span>
                  <h3 className="font-serif-editorial text-xl font-normal text-[#123D2D] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[1.7] font-light text-[#292A25]/70">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Art-Directed Anatomical Plate */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6 lg:pt-8"
          >
            <figure className="relative">
              <div className="relative aspect-[3/4] w-full max-w-[540px] lg:ml-auto overflow-hidden bg-[#EFE9DC]">
                <img
                  src={MEDIA.sciaticaPlate}
                  alt="Editorial anatomical illustration illustrating the lumbar spine, pelvis, and sciatic nerve pathway extending into the posterior thigh"
                  className="w-full h-full object-cover object-center mix-blend-multiply opacity-95"
                  loading="lazy"
                />
                {/* Subtle Editorial Overlay Annotations */}
                <div className="hidden sm:flex items-center gap-2.5 absolute top-[19%] right-6 bg-[#F6F2E9]/88 backdrop-blur-sm px-3 py-1.5 border border-[#292A25]/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#123D2D]" />
                  <span className="text-[10px] tracking-[0.16em] uppercase text-[#292A25]/80">
                    Lumbar Origin · L4–S1
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-2.5 absolute top-[46%] left-6 bg-[#F6F2E9]/88 backdrop-blur-sm px-3 py-1.5 border border-[#292A25]/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C97D42]" />
                  <span className="text-[10px] tracking-[0.16em] uppercase text-[#292A25]/80">
                    Pelvic Outlet
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-2.5 absolute bottom-[22%] right-6 bg-[#F6F2E9]/88 backdrop-blur-sm px-3 py-1.5 border border-[#292A25]/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C97D42]" />
                  <span className="text-[10px] tracking-[0.16em] uppercase text-[#292A25]/80">
                    Posterior Thigh Path
                  </span>
                </div>
              </div>

              <figcaption className="mt-5 max-w-[540px] lg:ml-auto flex items-baseline justify-between gap-4 border-t border-[#292A25]/12 pt-4">
                <span className="eyebrow text-[10px] text-[#85847B]">
                  Fig. 01 — Anatomical Overview
                </span>
                <span className="font-serif-editorial italic text-[14px] text-[#85847B]">
                  Continue below for interactive 3D exploration
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
