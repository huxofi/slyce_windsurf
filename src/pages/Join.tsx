import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Users, Gift, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Card } from '../components/ui/Card';

const locations = [
  { value: '', label: 'Select your dream location' },
  { value: 'dubai', label: 'Dubai' },
  { value: 'london', label: 'London' },
  { value: 'bali', label: 'Bali' },
  { value: 'alps', label: 'The Alps' },
  { value: 'barcelona', label: 'Barcelona' },
  { value: 'tokyo', label: 'Tokyo' },
];

export function Join() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dreamLocation: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const referralLink = `https://slyce.app/join?ref=${formData.name.toLowerCase().replace(/\s/g, '') || 'yourname'}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Member Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-violet/30 to-electric-lime/30 blur-3xl" />
            <motion.div
              animate={{ rotateY: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="relative"
              style={{ perspective: 1000 }}
            >
              <Card className="p-8 bg-gradient-to-br from-surface to-canvas border-2 border-electric-lime/30">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-electric-lime flex items-center justify-center">
                        <span className="text-canvas font-bold">S</span>
                      </div>
                      <span className="font-bold">SLYCE</span>
                    </div>
                    <p className="text-xs text-grey-400 uppercase tracking-wider">
                      Member Card
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-electric-lime text-canvas text-xs font-bold uppercase">
                      OG Member
                    </span>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyber-violet to-electric-lime mb-4" />
                  <h3 className="text-2xl font-bold">
                    {formData.name || 'Your Name'}
                  </h3>
                  <p className="text-grey-400">Early Adopter</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <p className="text-xs text-grey-400 uppercase">Status</p>
                    <p className="text-electric-lime font-semibold">Active</p>
                  </div>
                  <div>
                    <p className="text-xs text-grey-400 uppercase">Joined</p>
                    <p className="font-semibold">
                      {new Date().toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {['🏨', '🏠', '🌴'].map((emoji, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="w-10 h-10 bg-white/10 rounded flex items-center justify-center"
                    >
                      {emoji}
                    </motion.div>
                  ))}
                  <div className="w-10 h-10 bg-white/5 border border-dashed border-white/20 rounded flex items-center justify-center text-grey-400">
                    +
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 bg-cyber-violet px-4 py-2 text-sm font-bold"
            >
              0% Fees
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-electric-lime text-canvas px-4 py-2 text-sm font-bold"
            >
              Early Bird
            </motion.div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {!isSubmitted ? (
              <>
                <span className="inline-block px-4 py-2 bg-electric-lime/10 border border-electric-lime/30 text-electric-lime text-sm uppercase tracking-wider mb-6">
                  Join the Waitlist
                </span>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Become an <span className="text-electric-lime">OG</span>
                </h1>
                <p className="text-grey-400 text-lg mb-8">
                  Join the waitlist to unlock "Early Bird" status — 0% fees on your first investment.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input
                    label="Name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="you@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                  <Select
                    label="Dream Location"
                    options={locations}
                    value={formData.dreamLocation}
                    onChange={(e) =>
                      setFormData({ ...formData, dreamLocation: e.target.value })
                    }
                  />
                  <Button type="submit" size="lg" className="w-full">
                    Join Waitlist
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-3 text-grey-400">
                    <Sparkles size={20} className="text-electric-lime" />
                    <span className="text-sm">
                      2,847 people joined this week
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-electric-lime rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Check size={40} className="text-canvas" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-2">You're In!</h2>
                  <p className="text-grey-400">
                    Welcome to the Slyce community, {formData.name.split(' ')[0]}!
                  </p>
                </div>

                {/* Squad Invite */}
                <Card className="p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="text-electric-lime" />
                    <h3 className="font-bold">Invite Your Squad</h3>
                  </div>
                  <p className="text-grey-400 text-sm mb-4">
                    Don't invest alone. Send this link to your group chat. 
                    If 3 friends join, you all get €50 credit.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={referralLink}
                      readOnly
                      className="flex-1 bg-canvas border border-white/20 px-4 py-2 text-sm text-grey-400"
                    />
                    <Button onClick={copyLink} variant="secondary">
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </Button>
                  </div>
                </Card>

                {/* Benefits */}
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4" hover={false}>
                    <Gift className="text-electric-lime mb-2" size={24} />
                    <p className="font-semibold text-sm">0% Fees</p>
                    <p className="text-xs text-grey-400">On first investment</p>
                  </Card>
                  <Card className="p-4" hover={false}>
                    <Sparkles className="text-cyber-violet mb-2" size={24} />
                    <p className="font-semibold text-sm">Early Access</p>
                    <p className="text-xs text-grey-400">To new properties</p>
                  </Card>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
