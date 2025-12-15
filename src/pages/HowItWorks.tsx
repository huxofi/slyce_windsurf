import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, PieChart, Wallet, ArrowRightLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const steps = [
  {
    id: 1,
    title: 'The Hunt',
    subtitle: 'We scout the globe. You scroll.',
    description:
      'We vet top-tier properties in high-yield zones like Dubai and London. Only 1% make the cut.',
    icon: Globe,
    visual: 'globe',
  },
  {
    id: 2,
    title: 'The Slyce',
    subtitle: 'Go Fractional or Go Full.',
    description:
      "Buy a fraction of the LLC that owns the home. Invest €1k or €100k. It's legally yours.",
    icon: PieChart,
    visual: 'pie',
  },
  {
    id: 3,
    title: 'The Income',
    subtitle: 'Passive Income Mode: ON.',
    description:
      'Tenants pay rent. We handle the headaches. You get the cash flow deposited quarterly.',
    icon: Wallet,
    visual: 'notification',
  },
  {
    id: 4,
    title: 'The Exit',
    subtitle: 'Liquidity is Key.',
    description:
      'Sell your shares on our marketplace anytime after 12 months. Or hold for long-term appreciation.',
    icon: ArrowRightLeft,
    visual: 'sell',
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-2 bg-electric-lime/10 border border-electric-lime/30 text-electric-lime text-sm uppercase tracking-wider mb-6"
          >
            How It Works
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            From Scroll to <span className="text-electric-lime">Owner</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-grey-400 max-w-2xl mx-auto"
          >
            Four simple steps to owning a piece of luxury real estate. 
            No mortgage. No stress. Just smart investing.
          </motion.p>
        </div>
      </section>

      {/* Roadmap */}
      <section ref={containerRef} className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-electric-lime origin-top"
            />
          </div>

          {/* Steps */}
          <div className="space-y-32">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                className={`flex flex-col md:flex-row items-center gap-12 ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-full bg-electric-lime text-canvas flex items-center justify-center font-bold">
                      {step.id}
                    </span>
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                  </div>
                  <p className="text-xl text-electric-lime mb-4">{step.subtitle}</p>
                  <p className="text-grey-400">{step.description}</p>
                </div>

                {/* Center Node (Desktop) */}
                <div className="hidden md:flex w-16 h-16 rounded-full bg-surface border-4 border-electric-lime items-center justify-center z-10">
                  <step.icon className="w-6 h-6 text-electric-lime" />
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <div className="bg-surface border border-white/10 p-8 rounded-lg">
                    {step.visual === 'globe' && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-cyber-violet to-electric-lime opacity-80"
                        style={{
                          background: `conic-gradient(from 0deg, #8A2BE2, #CCFF00, #8A2BE2)`,
                        }}
                      />
                    )}
                    {step.visual === 'pie' && (
                      <div className="w-32 h-32 mx-auto relative">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="#121212"
                            strokeWidth="10"
                          />
                          <motion.circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="#CCFF00"
                            strokeWidth="10"
                            strokeDasharray="283"
                            initial={{ strokeDashoffset: 283 }}
                            whileInView={{ strokeDashoffset: 200 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            transform="rotate(-90 50 50)"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-electric-lime font-bold">Your Slyce</span>
                        </div>
                      </div>
                    )}
                    {step.visual === 'notification' && (
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-canvas border border-electric-lime/30 p-4 rounded-lg max-w-xs mx-auto"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-electric-lime/20 flex items-center justify-center">
                            <Wallet className="w-5 h-5 text-electric-lime" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">Rent Received</p>
                            <p className="text-electric-lime font-bold">+€150.00</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    {step.visual === 'sell' && (
                      <div className="flex items-center justify-center gap-4">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="px-6 py-3 bg-electric-lime text-canvas font-bold rounded cursor-pointer"
                        >
                          SELL
                        </motion.div>
                        <motion.div
                          initial={{ x: -20, opacity: 0 }}
                          whileInView={{ x: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 }}
                          className="text-2xl"
                        >
                          →
                        </motion.div>
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 }}
                          className="text-3xl"
                        >
                          💰
                        </motion.div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-surface/50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Get Your First <span className="text-electric-lime">Slyce</span>?
          </h2>
          <p className="text-grey-400 text-lg mb-8">
            Join thousands of investors already building wealth through fractional ownership.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/properties">
              <Button size="lg">Browse Properties</Button>
            </Link>
            <Link to="/join">
              <Button variant="secondary" size="lg">
                Join Waitlist
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
