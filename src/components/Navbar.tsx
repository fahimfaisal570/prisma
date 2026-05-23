import { useState } from 'react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-black/90 backdrop-blur-md border-b border-x border-white/5 rounded-b-2xl md:rounded-b-3xl px-4 py-3 md:px-8 flex items-center gap-4 sm:gap-6 md:gap-12 lg:gap-14 shadow-lg shadow-black/50">
        {navItems.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <a
              key={item.name}
              href={item.href}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="text-[10px] sm:text-xs md:text-sm font-medium tracking-wider uppercase transition-colors duration-300 relative py-1"
              style={{
                color: isHovered ? '#E1E0CC' : 'rgba(225, 224, 204, 0.65)',
              }}
            >
              {item.name}
              {isHovered && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary/70 animate-pulse" />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
