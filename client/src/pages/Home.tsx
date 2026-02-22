import { Header } from "@/components/Header";
import { ComplaintForm } from "@/components/ComplaintForm";
import { motion } from "framer-motion";
import { CheckCircle2, Users, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-hindi">
      <Header />
      
      <main className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Hero Content */}
          <div className="space-y-8 lg:sticky lg:top-24">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold text-sm mb-6">
                जल ही जीवन है (Water is Life)
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6 font-display">
                जल समस्या <br/>
                <span className="text-primary">समाधान पोर्टल</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
                क्या आपके क्षेत्र में पानी की समस्या है? हमें बताएं। हम आपकी समस्या का समाधान करने के लिए प्रतिबद्ध हैं।
                <br/>
                <span className="text-sm mt-2 block text-slate-500 italic">
                  (Are you facing water issues? Let us know. We are committed to solving your problems.)
                </span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FeatureCard 
                  icon={CheckCircle2} 
                  title="त्वरित कार्रवाई" 
                  desc="Fast Action"
                  color="text-green-600"
                  bg="bg-green-50"
                />
                <FeatureCard 
                  icon={Users} 
                  title="जन सहयोग" 
                  desc="Public Support"
                  color="text-blue-600"
                  bg="bg-blue-50"
                />
                <FeatureCard 
                  icon={Clock} 
                  title="24x7 सेवा" 
                  desc="24x7 Service"
                  color="text-purple-600"
                  bg="bg-purple-50"
                />
              </div>

              {/* Decorative image/illustration placeholder */}
              <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-200 hidden lg:block relative group">
                {/* Unsplash image of clean water flowing */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1538300342682-cf57afb97285?q=80&w=2568&auto=format&fit=crop" 
                  alt="Clean Water"
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-6 left-6 z-20 text-white">
                  <p className="font-bold text-lg">स्वच्छ जल, स्वस्थ कल</p>
                  <p className="text-sm opacity-90">Clean water for a healthy tomorrow</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <div className="w-full max-w-xl mx-auto lg:mx-0">
            <ComplaintForm />
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-sm">
          <p>© 2024 जल विभाग (Water Department). सर्वाधिकार सुरक्षित।</p>
          <p className="mt-2">Made for Public Service</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, color, bg }: any) {
  return (
    <div className={`p-4 rounded-xl border border-transparent hover:border-slate-200 transition-all hover:shadow-lg ${bg}`}>
      <Icon className={`w-8 h-8 ${color} mb-3`} />
      <h3 className="font-bold text-slate-800">{title}</h3>
      <p className="text-xs text-slate-600 font-medium">{desc}</p>
    </div>
  );
}
