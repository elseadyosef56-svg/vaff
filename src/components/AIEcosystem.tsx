import { motion } from 'motion/react';
import { ExternalLink, Bot, Sparkles, BrainCircuit, Globe, Zap, MessageSquare, Search } from 'lucide-react';

const aiTools = [
  {
    name: 'ChatGPT',
    url: 'https://chat.openai.com',
    icon: MessageSquare,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'hover:border-emerald-500/50',
  },
  {
    name: 'Gemini',
    url: 'https://gemini.google.com',
    icon: Sparkles,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'hover:border-blue-500/50',
  },
  {
    name: 'Copilot',
    url: 'https://copilot.microsoft.com',
    icon: Bot,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'hover:border-cyan-500/50',
  },
  {
    name: 'Perplexity',
    url: 'https://www.perplexity.ai',
    icon: Search,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'hover:border-indigo-500/50',
  },
  {
    name: 'Claude',
    url: 'https://claude.ai',
    icon: BrainCircuit,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'hover:border-orange-500/50',
  },
  {
    name: 'Grok',
    url: 'https://x.ai',
    icon: Zap,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'hover:border-yellow-500/50',
  },
  {
    name: 'Comet Browser',
    url: 'https://www.cometbrowser.com/',
    icon: Globe,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'hover:border-purple-500/50',
  },
  {
    name: 'Arc Browser',
    url: 'https://arc.net',
    icon: Globe,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
    border: 'hover:border-pink-500/50',
  },
];

export default function AIEcosystem() {
  return (
    <section id="ai" className="py-24 relative overflow-hidden bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            منظومة <span className="text-gradient">الذكاء الاصطناعي</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            أدوات ومنصات الذكاء الاصطناعي التي أعتمد عليها في تطوير حلول مبتكرة
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {aiTools.map((tool, index) => (
            <motion.a
              key={tool.name}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-4 group transition-all duration-300 ${tool.border}`}
            >
              <div className={`w-16 h-16 rounded-full ${tool.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <tool.icon className={`w-8 h-8 ${tool.color}`} />
              </div>
              
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">
                  {tool.name}
                </span>
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-electric-400 opacity-0 group-hover:opacity-100 transition-all" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
