import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-navy-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            تواصل <span className="text-gradient">معي</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            مستعد لمناقشة مشروعك القادم أو أي استفسارات تقنية
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass-card rounded-3xl p-8 space-y-8">
              <h3 className="text-2xl font-bold text-white mb-6">معلومات التواصل</h3>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-electric-500/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-electric-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">رقم الهاتف</p>
                  <p className="text-lg font-semibold text-white" dir="ltr">0915166502</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">البريد الإلكتروني</p>
                  <p className="text-lg font-semibold text-white">elseadyosef@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">الموقع</p>
                  <p className="text-lg font-semibold text-white">Tripoli, Libya</p>
                </div>
              </div>

              <div className="pt-8 border-t border-white/10">
                <a
                  href="https://wa.me/218915166502"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-6 h-6" />
                  تواصل عبر واتساب
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form className="glass-card rounded-3xl p-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <h3 className="text-2xl font-bold text-white mb-6">أرسل رسالة</h3>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">الاسم</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-navy-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-500 transition-colors"
                    placeholder="اسمك الكريم"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-navy-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-500 transition-colors"
                    placeholder="example@domain.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">الرسالة</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full bg-navy-950/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-electric-500 transition-colors resize-none"
                    placeholder="كيف يمكنني مساعدتك؟"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-electric-500 hover:bg-electric-400 text-white rounded-xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] flex items-center justify-center gap-2"
              >
                إرسال الرسالة
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
