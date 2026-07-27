import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import SkillCard from './SkillCard.jsx';

const SEAM = 24;

export default function SkillCarousel({ skills }) {
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const speedRef = useRef(0.35);
  const widthRef = useRef(0);

  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      widthRef.current = el.scrollWidth / 2;
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [skills]);

  useAnimationFrame((_, delta) => {
    if (paused || isDragging || widthRef.current === 0) return;
    let next = x.get() - speedRef.current * (delta / 16);
    if (Math.abs(next) >= widthRef.current) {
      next = 0;
    }
    x.set(next);
  });

  const step = (dir) => {
    const target = x.get() + dir * 320;
    const wrapped =
      target <= -widthRef.current ? target + widthRef.current : target;
    const final = wrapped > 0 ? wrapped - widthRef.current : wrapped;
    x.set(final);
  };

  const onDragStart = () => setIsDragging(true);
  const onDragEnd = () => {
    setIsDragging(false);
    let cur = x.get();
    if (cur <= -widthRef.current) cur += widthRef.current;
    if (cur > 0) cur -= widthRef.current;
    x.set(cur);
  };

  return (
    <div
      className="skill-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setIsDragging(false);
      }}
    >
      <motion.div
        ref={trackRef}
        className="skill-carousel__track"
        style={{ x }}
        drag="x"
        dragConstraints={{ left: -Infinity, right: Infinity }}
        dragElastic={0.18}
        dragMomentum={false}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        {[...skills, ...skills].map((skill, i) => (
          <SkillCard
            key={`${skill.id}-${i}`}
            skill={skill}
            index={i >= SEAM ? i - SEAM : i}
            isDragging={isDragging}
          />
        ))}
      </motion.div>

      <div className="skill-carousel__nav">
        <button
          className="skill-carousel__btn"
          onClick={() => step(1)}
          aria-label="Previous skills"
        >
          <FaArrowLeft />
        </button>
        <span className="skill-carousel__hint">
          Drag · Swipe · Hover to pause
        </span>
        <button
          className="skill-carousel__btn"
          onClick={() => step(-1)}
          aria-label="Next skills"
        >
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}
