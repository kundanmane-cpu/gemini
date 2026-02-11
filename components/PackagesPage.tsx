
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowLeft, Zap, Star, ShieldCheck } from 'lucide-react';
import { PRICING_PLANS } from '../constants';

interface PackagesPageProps {
  onBack: () => void;
  onPlanSelect: (plan: string) => void;
}

const PackagesPage: React.FC<PackagesPageProps> = ({ onBack, onPlanSelect }) => {
  return (
    <div className="min-h-screen bg-slate-950 py-24 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-purple-600/5 blur-[120px] rounded-full"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.button 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors mb-12 group"
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-all">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-bold text-sm tracking-widest uppercase">Exit to Home</span>
        </motion.button>

        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold font-heading mb-6"
          >
            Select Your <span className="text-purple-500">Tier</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Choose the growth architecture that aligns with your current scaling objectives. All plans include direct strategist access.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 + 0.2 }}
              className={`relative p-10 rounded-[40px] border flex flex-col transition-all duration-500 ${
                plan.recommended 
                ? 'border-purple-500 bg-purple-600/10 shadow-[0_0_50px_rgba(147,51,234,0.15)]' 
                : 'border-white/10 bg-slate-900/40 hover:border-white/20'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-purple-600 text-white text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl flex items-center space-x-2">
                  <Star className="w-3 h-3 fill-current" />
                  <span>Most Selected</span>
                </div>
              )}
              
              <div className="mb-10 text-center">
                <h3 className="text-2xl font-bold mb-4 font-heading text-white">{plan.name}</h3>
                <div className="flex items-baseline justify-center space-x-1">
                  <span className="text-5xl font-bold text-white tracking-tighter">{plan.price}</span>
                  {plan.price !== 'Custom' && (
                    <span className="text-slate-500 text-sm">/mo</span>
                  )}
                </div>
              </div>

              <div className="flex-grow space-y-5 mb-12">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-4 text-sm text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                      <CheckCircle2 className="w-3 h-3 text-purple-400" />
                    </div>
                    <span className="leading-tight">{feature}</span>
                  </div>
                ))}
              </div>

              <motion.button
                onClick={() => onPlanSelect(plan.name)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all relative overflow-hidden ${
                  plan.recommended 
                  ? 'bg-purple-600 text-white shadow-[0_20px_40px_-10px_rgba(147,51,234,0.3)] hover:bg-purple-500' 
                  : 'bg-white text-slate-950 hover:bg-slate-200'
                }`}
              >
                Select & Inquire
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Confidence Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 border-t border-white/5 pt-12"
        >
          <div className="flex items-center space-x-3 text-slate-500">
            <Zap className="w-5 h-5 text-purple-500" />
            <span className="text-xs font-bold uppercase tracking-widest">Rapid Onboarding</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-500">
            <ShieldCheck className="w-5 h-5 text-blue-500" />
            <span className="text-xs font-bold uppercase tracking-widest">No Long-Term Contracts</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-500">
            <Star className="w-5 h-5 text-pink-500" />
            <span className="text-xs font-bold uppercase tracking-widest">100% Organic Growth</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PackagesPage;
