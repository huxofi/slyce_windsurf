import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, TrendingUp, Users, Award } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { mockProperties } from '../data/properties';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

const headlines = [
  "Solving the housing ownership crisis.",
  "Democratizing home ownership.",
  "Your landlord makes money while he sleeps. Now you do too.",
];

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-violet/20 to-transparent" />
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-canvas/60" />
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-30"
            poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-block px-4 py-2 bg-electric-lime/10 border border-electric-lime/30 text-electric-lime text-sm uppercase tracking-wider">
              Gatekeeping is over
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            {headlines[0]}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-grey-400 mb-8 max-w-2xl mx-auto"
          >
            Invest as little as <span className="text-electric-lime font-semibold">€1000</span>. 
            Own a share of a hotel in Dubai or a villa in Bali. 
            Passive income + VIP stays.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/properties">
              <Button size="lg">Start Investing</Button>
            </Link>
            <Button variant="secondary" size="lg">
              <Play size={18} className="mr-2" />
              Watch Video
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap justify-center gap-8 text-grey-400"
          >
            <div className="flex items-center gap-2">
              <span className="text-electric-lime font-bold text-2xl">€50M+</span>
              <span className="text-sm">Assets Under Management</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-electric-lime font-bold text-2xl">12.5%</span>
              <span className="text-sm">Avg. Annual Return</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-electric-lime font-bold text-2xl">5,000+</span>
              <span className="text-sm">Investors</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Value Props - Bento Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Gen Z Chooses <span className="text-electric-lime">Slyce</span>
            </h2>
            <p className="text-grey-400 max-w-2xl mx-auto">
              Asset-backed. Vibe-checked. Inflation-proof your savings.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* The Flex */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-8 h-full">
                <Award className="w-12 h-12 text-electric-lime mb-6" />
                <h3 className="text-xl font-bold mb-3">The Flex</h3>
                <p className="text-grey-400 mb-6">
                  Add "Luxury Hotel Owner" to your title.
                </p>
                <div className="bg-canvas p-4 rounded-lg border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyber-violet to-electric-lime" />
                    <div>
                      <p className="font-semibold text-sm">@yourname</p>
                      <p className="text-xs text-grey-400">Luxury Hotel Owner 🏨</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* The Yield */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-8 h-full">
                <TrendingUp className="w-12 h-12 text-electric-lime mb-6" />
                <h3 className="text-xl font-bold mb-3">The Yield</h3>
                <p className="text-grey-400 mb-6">
                  Invest in the next Marriott hotel.
                </p>
                <div className="h-24 flex items-end gap-1">
                  {[40, 55, 45, 60, 50, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-electric-lime/50 to-electric-lime rounded-t"
                    />
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* The Squad */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-8 h-full">
                <Users className="w-12 h-12 text-electric-lime mb-6" />
                <h3 className="text-xl font-bold mb-3">The Squad</h3>
                <p className="text-grey-400 mb-6">
                  Invest alone or with your group of friends.
                </p>
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-electric-lime flex items-center justify-center">
                      <span className="text-canvas font-bold">🏠</span>
                    </div>
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="absolute w-10 h-10 rounded-full bg-gradient-to-br from-cyber-violet to-electric-lime border-2 border-surface"
                        style={{
                          top: `${Math.sin((i * Math.PI) / 2) * 50 - 5}px`,
                          left: `${Math.cos((i * Math.PI) / 2) * 50 + 20}px`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Properties Carousel */}
      <section className="py-24 px-6 bg-surface/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Trending <span className="text-electric-lime">Slyces</span>
              </h2>
              <p className="text-grey-400">
                The hottest properties our investors are eyeing.
              </p>
            </div>
            <Link to="/properties">
              <Button variant="secondary">View All</Button>
            </Link>
          </motion.div>

          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
            {mockProperties.slice(0, 4).map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="min-w-[320px] md:min-w-[380px]"
              >
                <Card className="overflow-hidden group">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {property.sellingFast && (
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="absolute top-4 left-4 px-3 py-1 bg-cyber-violet text-white text-xs font-semibold uppercase"
                      >
                        Selling Fast
                      </motion.span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-lg">{property.title}</h3>
                        <p className="text-grey-400 text-sm">{property.location}</p>
                      </div>
                      <span className="px-2 py-1 bg-white/10 text-xs uppercase">
                        {property.type}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-grey-400 text-xs uppercase">Entry</p>
                        <p className="text-electric-lime font-bold">
                          €{property.pricePerShare.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-grey-400 text-xs uppercase">APY</p>
                        <p className="font-bold">{property.apy}%</p>
                      </div>
                      <div>
                        <p className="text-grey-400 text-xs uppercase">Occupancy</p>
                        <p className="font-bold">{property.occupancy}%</p>
                      </div>
                    </div>
                    <div className="relative h-2 bg-canvas rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${property.fundedPercentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="absolute inset-y-0 left-0 bg-electric-lime"
                      />
                    </div>
                    <p className="text-xs text-grey-400 mt-2">
                      {property.fundedPercentage}% Funded
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Own Your First <span className="text-electric-lime">Slyce</span>?
          </h2>
          <p className="text-grey-400 text-lg mb-8 max-w-2xl mx-auto">
            Join 5,000+ investors who are already building wealth through fractional real estate. 
            Start with just €1,000.
          </p>
          <Link to="/join">
            <Button size="lg">Join the Waitlist</Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
