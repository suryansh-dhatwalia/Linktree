// Keep your library imports, but we have removed the image imports.
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ArrowUpRight, Globe, Linkedin, MessageCircle, FolderGit2 } from 'lucide-react';
import { useEffect, useRef, ReactNode, useState } from 'react';
import gsap from 'gsap';

interface LinkCardProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  href: string;
  index: number;
  image: string; 
}

const MetallicB = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 140" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="chrome-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="30%" stopColor="#E4E4E7" /> 
        <stop offset="50%" stopColor="#52525B" />
        <stop offset="70%" stopColor="#A1A1AA" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
    </defs>
    <path 
      d="M30 10 H70 C95 10 105 30 105 45 C105 60 95 70 80 72 C100 75 110 90 110 105 C110 125 95 130 70 130 H30 V10 Z" 
      fill="url(#chrome-gradient)"
    />
    <path d="M55 30 H70 C80 30 82 38 82 45 C82 52 80 60 70 60 H55 V30 Z" fill="#050505"/>
    <path d="M55 82 H70 C85 82 87 92 87 102 C87 112 85 118 70 118 H55 V82 Z" fill="#050505"/>
  </svg>
);

const LinkCard = ({ title, subtitle, icon, href, index, image }: LinkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex items-center justify-between w-full bg-zinc-900/40 border-l-2 border-white/10 hover:border-white transition-all duration-500 backdrop-blur-sm overflow-hidden min-h-[85px] md:min-h-[100px]"
    >
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: isHovered ? '100%' : '0%' }}
        className="absolute inset-0 z-0 w-full bg-cover bg-center"
        // Reference the path directly as a string
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />
      </motion.div>

      <div className="relative z-10 flex items-center justify-between w-full p-6 md:p-8">
        <div className="flex items-center gap-5">
          <div className="p-3 rounded-lg bg-white/5 text-white/70 group-hover:text-white transition-colors backdrop-blur-md">
            {icon}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 group-hover:text-white/80 transition-colors mix-blend-difference">
              {subtitle}
            </span>
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight mix-blend-difference">
              {title}
            </span>
          </div>
        </div>
        <ArrowUpRight className="w-5 h-5 md:w-6 h-6 text-white opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all" />
      </div>
    </motion.a>
  );
};

export default function App() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 250]);
  const springY = useSpring(yParallax, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
      gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.4 });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  // Update these strings to match the names of your files in the /public folder
  const links = [
    { 
      title: "Official Website", 
      subtitle: "Portfolio & Works", 
      icon: <Globe />, 
      href: "https://builditservice.com/", 
      image: "/portfolio.png" // Path relative to the public folder
    },
    { 
      title: "LinkedIn Profile", 
      subtitle: "Connect Professionally", 
      icon: <Linkedin />, 
      href: "https://www.linkedin.com/company/builditagency/posts/?feedView=all", 
      image: "/linkedIn.png" 
    },
    { 
      title: "WhatsApp", 
      subtitle: "Direct Contact", 
      icon: <MessageCircle />, 
      href: "https://wa.me/7814029288", 
      image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=2670&auto=format&fit=crop"
    },
    { 
      title: "Featured Project", 
      subtitle: "Latest Case Study", 
      icon: <FolderGit2 />, 
      href: "https://uphoria.co.in/", 
      image: "/project.png" 
    }
  ];

  return (
    <div className="min-h-screen w-full bg-[#050505] text-[#f4f4f5] overflow-x-hidden relative selection:bg-white selection:text-black">
      <div ref={cursorRef} className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[60] mix-blend-difference hidden lg:block" />
      <div ref={followerRef} className="fixed top-0 left-0 w-12 h-12 border border-white/20 rounded-full pointer-events-none z-[60] mix-blend-difference hidden lg:block" />

      <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none px-6">
        <motion.div style={{ y: springY }} className="w-full max-w-[70vw] lg:max-w-[45vw] aspect-square opacity-[0.07] lg:opacity-20">
          <MetallicB className="w-full h-full" />
        </motion.div>
      </div>

      <div className="fixed inset-0 z-[1] opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <main className="relative z-10 w-full flex flex-col lg:flex-row min-h-screen">
        <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center lg:justify-between h-auto lg:h-screen lg:sticky lg:top-0">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="lg:hidden mb-8"><MetallicB className="w-14 h-14" /></div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none text-white">
              BuildIt.
            </h1>
            <div className="mt-4 flex items-center gap-4">
              <div className="h-[1px] w-8 bg-white/30" />
              <p className="text-[10px] tracking-[0.3em] text-white/50 uppercase">The Link Collection</p>
            </div>
          </motion.div>

          <div className="hidden lg:block mt-12">
            <p className="text-[10px] text-white/30 font-mono tracking-widest leading-loose uppercase">
              Designed for Impact.<br/>Engineered for Speed.<br/>© 2026
            </p>
          </div>
        </div>

        <div className="w-full lg:w-1/2 p-4 md:p-12 lg:p-24 flex flex-col justify-center gap-4 md:gap-6 pb-20 lg:pb-24">
          {links.map((link, index) => (
            <LinkCard key={index} index={index} {...link} />
          ))}
          
          <div className="lg:hidden mt-12 text-center opacity-30">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em]">© 2026 BuildIt Studio</p>
          </div>
        </div>
      </main>
    </div>
  );
}