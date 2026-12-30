import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { KandyanArchOverlay, LiyawelaDivider } from '../kandyan/KandyanArtwork';

export const CategorySelection: React.FC = () => {
  const { content } = useSiteContent();
  const categories = content.siteText.mainCategories;
  return (
    <section
      id="category-selection"
      className="relative bg-[#FAF8F3] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        {/* Editorial Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div className="max-w-xl">
            <p className="label-editorial text-[#852E2A] mb-3">Begin Your Journey</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#25211F] leading-[1.1]">
              Three Worlds of{' '}
              <span className="italic text-[#4B211A]">Craft & Living</span>
            </h2>
          </div>
          <p className="text-sm text-[#75472F] max-w-md leading-relaxed">
            Whether furnishing an entire Sri Lankan residence, selecting a restorative mattress, or equipping a fine woodworking workshop — begin directly where your project leads.
          </p>
        </div>

        {/* Asymmetrical Kandyan Arch Category Composition */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-start">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={index === 1 ? 'md:mt-12' : index === 2 ? 'md:mt-6' : ''}
            >
              <Link to={cat.link} className="group block">
                {/* Kandyan Arch Image Mask */}
                <div className="relative aspect-[3/4] overflow-hidden kandyan-arch bg-[#F2EADF] shadow-[0_18px_45px_rgba(75,33,26,0.08)]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#25211F]/55 via-transparent to-transparent opacity-80 group-hover:opacity-65 transition-opacity duration-500" />

                  {/* Fine Ornamental Arch Frame Overlay */}
                  <KandyanArchOverlay
                    color="#FAF8F3"
                    className="absolute inset-0 w-full h-full opacity-50 group-hover:opacity-85 transition-opacity duration-500"
                  />

                  {/* Bottom Arch Overlay Label */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#FAF8F3]">
                    <div>
                      <p className="font-sinhala text-xs text-[#F2EADF]/90 mb-1">
                        {cat.sinhala}
                      </p>
                      <h3 className="font-serif text-3xl tracking-[0.04em] font-light">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="w-10 h-10 rounded-full border border-[#FAF8F3]/45 flex items-center justify-center group-hover:bg-[#FAF8F3] group-hover:text-[#4B211A] transition-all duration-400">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>

                {/* Below-arch Editorial Description */}
                <div className="mt-5 px-2">
                  <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.22em] text-[#852E2A] mb-2">
                    <span>0{index + 1}</span>
                    <span>{cat.count}</span>
                  </div>
                  <p className="text-xs sm:text-[0.84rem] text-[#25211F]/75 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <LiyawelaDivider className="mt-20 sm:mt-24" />
      </div>
    </section>
  );
};
