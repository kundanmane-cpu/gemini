
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Instagram, ShieldAlert } from 'lucide-react';
import AuditForm from './AuditForm';

interface AuditPageProps {
  onBack: () => void;
}

const AuditPage: React.FC<AuditPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12 px-6 relative flex flex-col items-center">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl w-full">
        <motion.button 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-12 group"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-all">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-bold text-sm tracking-widest uppercase">Go Back</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center mb-8 shadow-2xl shadow-purple-500/20">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold font-heading mb-6 tracking-tight leading-[1.1]">
                Claim Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Free Account Sync</span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed">
                Provide your details, and our audit team will perform a comprehensive scan of your profile mechanics, hooks, and retention metrics.
              </p>
            </motion.div>

            <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
              <div className="flex items-start space-x-4">
                <Instagram className="w-6 h-6 text-pink-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Algorithmic Check</h4>
                  <p className="text-xs text-slate-400">We verify if your content is being flagged or suppressed by current shadow-protocols.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <ShieldAlert className="w-6 h-6 text-yellow-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Growth Leaks</h4>
                  <p className="text-xs text-slate-400">Identify why your reels are stopping at the 200-view jail or failing to convert followers.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <AuditForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditPage;
