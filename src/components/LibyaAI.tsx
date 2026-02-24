import { motion } from 'motion/react';
import { Brain, Sparkles, Cpu } from 'lucide-react';

export default function LibyaAI() {
  return (
    <section id="libya-ai" className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 bg-navy-950">
      {/* Futuristic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-500/10 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full mix-blend-screen filter blur-[80px] animate-pulse animation-delay-2000"></div>
        
        {/* Particle effect placeholder (CSS based) */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoNTYsMTg5LDI0OCwwLjEpIi8+PC9zdmc+')] [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)] opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-12"
        >
          {/* Glowing Top Text */}
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-card border border-gold-500/30 bg-gold-500/10 animate-glow">
            <Sparkles className="w-5 h-5 text-gold-400" />
            <span className="text-gold-400 font-bold tracking-widest uppercase text-sm md:text-base">
              لأول مرة في ليبيا
            </span>
          </div>

          {/* Main Headline */}
          <div className="relative">
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 drop-shadow-[0_0_40px_rgba(255,255,255,0.2)]">
              قريباً أول ذكاء
              <br />
              <span className="text-gradient">اصطناعي ليبي</span>
            </h2>
          </div>

          {/* Subtext */}
          <p className="mt-8 text-xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-medium leading-relaxed">
            نموذج وتطبيق ذكاء اصطناعي وطني يتم تطويره برؤية مستقبلية متقدمة.
          </p>

          {/* Premium AI Illustration Placeholder */}
          <div className="mt-16 flex justify-center relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 border border-electric-500/20 rounded-full border-dashed"
            ></motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-80 h-80 border border-gold-500/20 rounded-full border-dashed"
            ></motion.div>
            
            <div className="relative w-48 h-48 rounded-full glass-card flex items-center justify-center shadow-[0_0_60px_rgba(14,165,233,0.3)] border border-electric-500/30 z-10 bg-navy-950/80 backdrop-blur-xl">
              <Brain className="w-24 h-24 text-electric-400 animate-pulse" />
              <Cpu className="absolute bottom-4 right-4 w-8 h-8 text-gold-400" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
