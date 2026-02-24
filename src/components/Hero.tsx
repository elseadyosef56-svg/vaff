import { motion } from 'motion/react';
import { ArrowLeft, Code, Cpu, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-electric-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gold-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-indigo-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Logo Placeholder / Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative w-24 h-24 rounded-2xl glass-card flex items-center justify-center animate-float shadow-[0_0_30px_rgba(14,165,233,0.3)]">
              <Cpu className="w-12 h-12 text-electric-400" />
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter">
            Yosef <span className="text-gradient">YST</span>
          </h1>
          
          <p className="mt-6 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-medium leading-relaxed">
            مبرمج ومطور تطبيقات ويب وخبير ذكاء اصطناعي وطالب أمن سيبراني
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#skills"
              className="px-8 py-4 bg-electric-500 hover:bg-electric-400 text-white rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(14,165,233,0.4)] flex items-center gap-2"
            >
              استعرض أعمالي
              <ArrowLeft className="w-5 h-5" />
            </motion.a>
          </div>

          {/* Quick Stats / Badges */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Code, text: "تطوير ويب متقدم" },
              { icon: Cpu, text: "حلول الذكاء الاصطناعي" },
              { icon: Shield, text: "أمن سيبراني" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="glass-card rounded-2xl p-4 flex items-center justify-center gap-3 text-gray-300"
              >
                <item.icon className="w-6 h-6 text-electric-400" />
                <span className="font-semibold">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
