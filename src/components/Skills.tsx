import { motion } from 'motion/react';
import { Code2, MonitorSmartphone, AppWindow, Palette, CreditCard } from 'lucide-react';

const skills = [
  {
    title: 'تصميم وإنشاء مواقع ويب احترافية',
    description: 'بناء مواقع سريعة، متجاوبة، ومحسنة لمحركات البحث باستخدام أحدث التقنيات.',
    icon: Code2,
    color: 'text-electric-400',
    bg: 'bg-electric-500/10',
  },
  {
    title: 'تطوير تطبيقات ويب ومنظومات رقمية',
    description: 'برمجة أنظمة متكاملة وتطبيقات ويب معقدة تلبي احتياجات الأعمال.',
    icon: MonitorSmartphone,
    color: 'text-gold-400',
    bg: 'bg-gold-500/10',
  },
  {
    title: 'تصميم وإنشاء برامج',
    description: 'تطوير برمجيات مخصصة وحلول تقنية مبتكرة لتحسين كفاءة العمل.',
    icon: AppWindow,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    title: 'تصميم شعارات وهوية بصرية',
    description: 'ابتكار هويات بصرية تعكس رؤية العلامة التجارية وتترك انطباعاً لا ينسى.',
    icon: Palette,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
  {
    title: 'تصميم كروت ولافتات احترافية',
    description: 'تصاميم إبداعية للمطبوعات واللافتات الإعلانية بجودة عالية.',
    icon: CreditCard,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            مهاراتي <span className="text-gradient">الاحترافية</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            مجموعة متكاملة من الخدمات التقنية والإبداعية المصممة للارتقاء بأعمالك
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-3xl p-8 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
              
              <div className={`w-16 h-16 rounded-2xl ${skill.bg} flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                <skill.icon className={`w-8 h-8 ${skill.color}`} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                {skill.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
