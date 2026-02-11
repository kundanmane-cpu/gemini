
import React from 'react';
import { 
  Instagram, 
  Video, 
  Calendar, 
  Users, 
  Zap, 
  TrendingUp, 
  BarChart3, 
  Target,
  ShieldCheck,
  Globe,
  Award,
  MousePointer2
} from 'lucide-react';
import { ServiceCardProps, PricingPlan, FAQItem } from './types';

export const SERVICES: ServiceCardProps[] = [
  {
    icon: <Instagram className="w-8 h-8 text-pink-500" />,
    title: "Account Management",
    description: "End-to-end handling of your profile. From bio-optimization to daily engagement and community nurturing.",
    tags: ["Full Service", "Branding", "Direct Support"]
  },
  {
    icon: <Video className="w-8 h-8 text-blue-500" />,
    title: "Viral Reels Production",
    description: "Cinematic, high-retention editing engineered for the current Instagram algorithm. We focus on watch-time metrics.",
    tags: ["4K Editing", "Hook Design", "Sound FX"]
  },
  {
    icon: <Users className="w-8 h-8 text-cyan-500" />,
    title: "Influencer Synergy",
    description: "We bridge the gap between creators and brands. Strategy for paid collaborations and organic brand deals.",
    tags: ["Partnerships", "Negotiation", "ROI"]
  },
  {
    icon: <Target className="w-8 h-8 text-purple-500" />,
    title: "Performance Ads",
    description: "Scaling your best organic content through targeted Meta Ads to drive sales and high-intent followers.",
    tags: ["Meta Ads", "Retargeting", "Scaling"]
  },
  {
    icon: <Globe className="w-8 h-8 text-emerald-500" />,
    title: "Organic SEO Systems",
    description: "Optimizing your content for Instagram search. We ensure your profile appears for high-volume keywords in your niche.",
    tags: ["Keywords", "Search Visibility", "Growth"]
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-yellow-500" />,
    title: "Analytics & Reporting",
    description: "Deep-dive data analysis. We provide monthly strategy pivots based on what the numbers actually show.",
    tags: ["Data Driven", "Strategy Pivots", "Insights"]
  }
];

export const PILLARS = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Algorithmic Precision",
    desc: "We stay ahead of weekly API and algorithm changes to keep your reach consistent."
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Premium Aesthetics",
    desc: "Every post is a piece of high-end branding designed to elevate your authority."
  },
  {
    icon: <MousePointer2 className="w-6 h-6" />,
    title: "Conversion Focused",
    desc: "We don't just chase likes; we build funnels that turn views into business assets."
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Growth Starter",
    price: "$499",
    features: [
      "10 Pro-Edited Reels",
      "Basic Hook Strategy",
      "Profile Audit & SEO",
      "Weekly Performance Report",
      "Email Support"
    ],
    cta: "Start Scaling"
  },
  {
    name: "Agency Pro",
    price: "$1499",
    recommended: true,
    features: [
      "20 Pro-Edited Reels",
      "Full Account Management",
      "Community & DM Management",
      "2 Influencer Outreach/Month",
      "Bi-Weekly Strategy Calls",
      "Premium Ad Management"
    ],
    cta: "Go Professional"
  },
  {
    name: "Elite Enterprise",
    price: "Custom",
    features: [
      "Unlimited Content Pipeline",
      "Dedicated Creative Director",
      "Brand Identity Design",
      "Full Influencer Campaign",
      "Omnichannel Distribution",
      "Priority 24/7 Access"
    ],
    cta: "Inquire for Enterprise"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you handle cross-platform growth?",
    answer: "While we specialize in Instagram, our content systems are designed for cross-platform success on TikTok and YouTube Shorts."
  },
  {
    question: "What makes ThriveX different from a freelancer?",
    answer: "ThriveX is a dedicated system. Freelancers focus on tasks; we focus on ROI, brand positioning, and long-term algorithmic dominance."
  },
  {
    question: "Is there a minimum contract length?",
    answer: "We offer month-to-month services, but we recommend a 90-day window to see the full compounding effects of our organic growth engine."
  }
];

export const TRUST_INDICATORS = [
  "500M+ Aggregate Views",
  "12-Niche Expertise",
  "24hr Support Response",
  "High-Intent Audience Focus"
];

export const PROCESS_STEPS = [
  {
    title: "Deep Dive Audit",
    desc: "We dissect your current performance and competitor landscape to find growth gaps."
  },
  {
    title: "Identity Branding",
    desc: "We refine your visual style and messaging to ensure you stand out in the feed."
  },
  {
    title: "Content Foundry",
    desc: "Our editors and strategists produce high-retention content at scale."
  },
  {
    title: "Algorithm Scaling",
    desc: "We deploy and iterate based on real-time data to maximize reach and conversion."
  }
];
