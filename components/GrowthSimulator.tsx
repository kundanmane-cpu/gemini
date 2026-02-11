
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Activity, BarChart } from 'lucide-react';

const GrowthSimulator: React.FC = () => {
  const [postsPerWeek, setPostsPerWeek] = useState(3);
  const [qualityScore, setQualityScore] = useState(70);

  const estimatedReach = useMemo(() => {
    const base = postsPerWeek * 1000;
    const qualityMultiplier = Math.pow(qualityScore / 50, 2);
    return Math.round(base * qualityMultiplier * 4); // Monthly estimate
  }, [postsPerWeek, qualityScore]);

  return (
    <div className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto glass p-8 md:p-12 rounded-[40px] border border-white/10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-white">
                Visualize Your <span className="text-purple-500">Trajectory</span>
              </h2>
              <p className="text-slate-400 mb-8">
                Adjust the variables to see how our proprietary <span className="text-white">High-Retention System</span> impacts your monthly reach.
              </p>

              <div className="space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold uppercase tracking-widest text-slate-300">Posts Per Week</label>
                    <span className="text-purple-400 font-bold">{postsPerWeek}</span>
                  </div>
                  <input 
                    type="range" min="1" max="14" value={postsPerWeek} 
                    onChange={(e) => setPostsPerWeek(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-bold uppercase tracking-widest text-slate-300">Production Quality</label>
                    <span className="text-pink-400 font-bold">{qualityScore}%</span>
                  </div>
                  <input 
                    type="range" min="10" max="100" value={qualityScore} 
                    onChange={(e) => setQualityScore(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-950/50 p-8 rounded-[32px] border border-white/5 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Activity className="w-8 h-8 text-purple-500 animate-pulse" />
              </div>

              <div className="space-y-8 relative z-10">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Projected Monthly Reach</p>
                  <motion.div 
                    key={estimatedReach}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-5xl md:text-6xl font-bold font-heading text-white tracking-tighter"
                  >
                    {estimatedReach.toLocaleString()}<span className="text-purple-500">+</span>
                  </motion.div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <Users className="w-4 h-4 text-blue-400 mb-2" />
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Estimated Followers</p>
                    <p className="text-xl font-bold text-white">~{Math.round(estimatedReach * 0.02).toLocaleString()}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <BarChart className="w-4 h-4 text-pink-400 mb-2" />
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Profile Visits</p>
                    <p className="text-xl font-bold text-white">~{Math.round(estimatedReach * 0.15).toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Decorative Glow */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-600/20 blur-[80px] rounded-full pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrowthSimulator;
