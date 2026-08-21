import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LiveProjectButton from './LiveProjectButton';
import type { ProjectData } from '../data/content';

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
}

export default function ProjectCard({ project, index, totalCards }: ProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="relative h-[85vh]" style={{ top: `${index * 28}px` }}>
      <div className="sticky top-24 md:top-32">
        <motion.div
          style={{ scale }}
          className="rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        >
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-end gap-4 md:gap-8">
              <span
                className="hero-heading font-black leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 120px)' }}
              >
                {project.num}
              </span>
              <div>
                <p className="text-sm uppercase tracking-widest text-[#D7E2EA] opacity-60">
                  {project.category}
                </p>
                <h3
                  className="font-medium uppercase text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1.2rem, 3vw, 2.5rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>
            <LiveProjectButton href={project.liveUrl} />
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:gap-4">
            <div className="flex w-full flex-col gap-3 md:w-[40%]">
              <img
                src={project.col1Img1}
                alt=""
                loading="lazy"
                className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.col1Img2}
                alt=""
                loading="lazy"
                className="w-full flex-1 rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>
            <div className="w-full md:w-[60%]">
              <img
                src={project.col2Img}
                alt=""
                loading="lazy"
                className="h-full min-h-[280px] w-full rounded-[40px] object-cover sm:rounded-[50px] md:min-h-[480px] md:rounded-[60px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
