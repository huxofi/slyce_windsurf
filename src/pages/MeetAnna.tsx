import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

type SceneId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

type StoryBlock = {
  id: string;
  scene: SceneId;
  eyebrow?: string;
  title?: string;
  text: string;
};

const blocks: StoryBlock[] = [
  {
    id: 's1-1',
    scene: 1,
    title: 'The Rent Trap',
    text: "Meet Anna. She’s a 24-year-old UX Designer living in London.",
  },
  {
    id: 's1-2',
    scene: 1,
    text: "She makes good money. But 45% of it disappears every month into her landlord's pocket.",
  },
  {
    id: 's1-3',
    scene: 1,
    text: "She wants to own her own place. But the average deposit is £50k. At her current savings rate, she’ll be ready to buy in 2038.",
  },
  {
    id: 's2-1',
    scene: 2,
    title: 'The Doom Scroll',
    text: 'Traditional saving feels like running on a treadmill. Inflation eats her cash faster than she can save it.',
  },
  {
    id: 's2-2',
    scene: 2,
    text: "She doesn't want to gamble on meme coins. She wants something real. Something she can touch.",
  },
  {
    id: 's3-1',
    scene: 3,
    title: 'The Glitch in the Matrix',
    text: 'Then she found Slyce.',
  },
  {
    id: 's3-2',
    scene: 3,
    text: "She realized the old rules were broken. You don't need to buy the whole bakery to enjoy the cake.",
  },
  {
    id: 's3-3',
    scene: 3,
    text: 'You just need a Slyce.',
  },
  {
    id: 's4-1',
    scene: 4,
    title: 'The Squad',
    text: "Anna didn't want to do it alone. She started a 'Squad' on Slyce.",
  },
  {
    id: 's4-2',
    scene: 4,
    text: 'Together with 3 friends, they pooled their capital. No banks. No 30-year mortgages. Just shared ownership.',
  },
  {
    id: 's5-1',
    scene: 5,
    title: 'The Execution',
    text: 'She bought 1.5% of a Boutique Hotel Room in Barcelona.',
  },
  {
    id: 's5-2',
    scene: 5,
    text: 'It took her 3 minutes. Less time than ordering a pizza.',
  },
  {
    id: 's6-1',
    scene: 6,
    title: 'The Passive Income',
    text: 'Now, the hotel works for her. Every guest that stays there contributes to her next holiday.',
  },
  {
    id: 's6-2',
    scene: 6,
    text: "Quarterly payouts, deposited straight to her wallet. That’s what we call 'Sleep Money'.",
  },
  {
    id: 's7-1',
    scene: 7,
    title: 'The Lifestyle',
    text: 'But the best part? As an owner, she stays for free 2 weeks a year.',
  },
  {
    id: 's7-2',
    scene: 7,
    text: "Anna isn't just a renter anymore. She owns the city. And she’s ready to invest in the next property with her friends.",
  },
  {
    id: 's7-3',
    scene: 7,
    text: "Don't just watch Anna.",
  },
  {
    id: 's8-1',
    scene: 8,
    title: 'Your Turn',
    text: 'Start your story.\nInvest in your first property today.',
  },
];

export function MeetAnna() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [activeScene, setActiveScene] = useState<SceneId>(1);
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const sceneLabel = useMemo(() => {
    const map: Record<SceneId, string> = {
      1: 'The Rent Trap',
      2: 'The Doom Scroll',
      3: 'The Glitch',
      4: 'The Squad',
      5: 'The Execution',
      6: 'Passive Income',
      7: 'The Lifestyle',
      8: 'Your Turn',
    };
    return map[activeScene];
  }, [activeScene]);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/10">
        <motion.div
          style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
          className="h-full bg-electric-lime"
        />
      </div>

      <div className="pointer-events-none sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 bg-canvas" />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <SceneCanvas scene={activeScene} />
          </motion.div>
        </AnimatePresence>

        <div className="absolute top-20 left-0 right-0 z-20 px-6">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-electric-lime text-canvas font-bold flex items-center justify-center">
                S
              </div>
              <div className="leading-tight">
                <div className="text-xs uppercase tracking-wider text-grey-400">Meet Anna</div>
                <div className="text-sm font-semibold text-white">{sceneLabel}</div>
              </div>
            </div>
            <div className="text-xs uppercase tracking-wider text-grey-400">Scroll</div>
          </div>
        </div>
      </div>

      <div className="relative z-30">
        <div className="mx-auto max-w-3xl px-6">
          <div className="pt-[30vh] pb-[20vh]">
            {blocks.map((block) => (
              <StoryParagraph
                key={block.id}
                block={block}
                onEnter={() => setActiveScene(block.scene)}
              />
            ))}

            <div className="min-h-[70vh] flex items-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 0.8 }}
                onViewportEnter={() => setActiveScene(8)}
                className="w-full"
              >
                <div className="max-w-xl">
                  <Link to="/join">
                    <Button size="lg">Join the Waitlist</Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StoryParagraph({
  block,
  onEnter,
}: {
  block: StoryBlock;
  onEnter: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const color = useTransform(scrollYProgress, [0, 1], ['#9CA3AF', '#FFFFFF']);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <div ref={ref} className="min-h-[70vh] flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: '-20%' }}
        transition={{ duration: 0.8 }}
        onViewportEnter={onEnter}
        className="w-full"
      >
        <div className="max-w-xl">
          {block.eyebrow && (
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-white/10 text-xs uppercase tracking-wider text-grey-400">
                {block.eyebrow}
              </span>
            </div>
          )}
          {block.title && (
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-electric-lime">{block.title}</span>
            </h2>
          )}
          <motion.p
            style={{ color, opacity }}
            className="text-xl md:text-2xl leading-relaxed whitespace-pre-line"
          >
            {block.text}
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}

function SceneCanvas({ scene }: { scene: SceneId }) {
  if (scene === 1) return <SceneRentTrap />;
  if (scene === 2) return <SceneDoomScroll />;
  if (scene === 3) return <SceneDiscovery />;
  if (scene === 4) return <SceneSquad />;
  if (scene === 5) return <SceneExecution />;
  if (scene === 6) return <SceneIncome />;
  if (scene === 7) return <SceneLifestyle />;
  return <SceneCTA />;
}

function SceneRentTrap() {
  return (
    <div className="absolute inset-0">
      <motion.div
        initial={{ scale: 1.06, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1800')",
            filter: 'grayscale(1) contrast(1.05)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-canvas/70 to-canvas" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.08),transparent_55%)]" />
      </motion.div>

      <div className="absolute left-6 right-6 bottom-10">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-3 bg-surface/60 border border-white/10 backdrop-blur-xl px-4 py-3">
            <div className="text-sm text-grey-400">Rent</div>
            <div className="text-white font-semibold">£2,000/mo</div>
            <div className="h-4 w-px bg-white/10" />
            <div className="text-sm text-grey-400">Deposit</div>
            <div className="text-white font-semibold">£50,000</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SceneDoomScroll() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-[#07071b] via-canvas to-canvas" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(138,43,226,0.22),transparent_60%)]" />

      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-[440px] w-[250px] rounded-[32px] bg-surface/80 border border-white/10 backdrop-blur-xl overflow-hidden">
          <div className="h-12 bg-white/5 border-b border-white/10" />
          <div className="p-4 space-y-3">
            {[
              'Crypto crashed',
              'Inflation up 5%',
              'Banks lower interest rates',
              'Rent up again',
            ].map((t, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.12 }}
                className="bg-canvas/60 border border-white/10 px-3 py-2 text-sm text-grey-400"
              >
                {t}
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          animate={{ opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="absolute inset-0 -z-10 blur-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.32),transparent_70%)]"
        />
      </motion.div>
    </div>
  );
}

function SceneDiscovery() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-canvas to-canvas" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(204,255,0,0.24),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_75%,rgba(138,43,226,0.18),transparent_55%)]" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative">
          <div className="h-[380px] w-[560px] max-w-[90vw] rounded-2xl bg-surface/60 border border-electric-lime/30 backdrop-blur-xl overflow-hidden">
            <div className="h-12 border-b border-white/10 bg-white/5 flex items-center px-4">
              <div className="text-xs uppercase tracking-wider text-grey-400">Slyce Discovery</div>
            </div>
            <div className="p-6 grid grid-cols-12 gap-6">
              <div className="col-span-7">
                <div className="text-2xl font-bold text-white mb-2">Bali Villa</div>
                <div className="text-grey-400">Entry from €1,000</div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="bg-canvas/60 border border-white/10 p-3">
                    <div className="text-xs uppercase tracking-wider text-grey-400">APY</div>
                    <div className="text-lg font-semibold text-electric-lime">12.8%</div>
                  </div>
                  <div className="bg-canvas/60 border border-white/10 p-3">
                    <div className="text-xs uppercase tracking-wider text-grey-400">Funded</div>
                    <div className="text-lg font-semibold text-white">68%</div>
                  </div>
                </div>
              </div>
              <div className="col-span-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(204,255,0,0.35),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(138,43,226,0.25),transparent_60%)] border border-white/10"
                />
              </div>
            </div>
          </div>
          <motion.div
            animate={{ opacity: [0.26, 0.55, 0.26] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="absolute -inset-10 -z-10 blur-3xl bg-[radial-gradient(circle_at_50%_50%,rgba(204,255,0,0.3),transparent_70%)]"
          />
        </div>
      </motion.div>
    </div>
  );
}

function SceneSquad() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-violet/20 via-canvas to-canvas" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(204,255,0,0.16),transparent_62%)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[920px] max-w-[94vw]">
          <div className="grid grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="col-span-12 md:col-span-6 bg-surface/60 border border-white/10 backdrop-blur-xl p-5"
            >
              <div className="text-xs uppercase tracking-wider text-grey-400 mb-3">Group chat</div>
              <div className="space-y-3">
                <ChatBubble who="Maya" text="Wait, we can own a hotel room?" delay={0.15} />
                <ChatBubble who="Leo" text="I’m in for €1k." delay={0.25} accent />
                <ChatBubble who="Nina" text="Asset-backed. Vibe-checked." delay={0.35} />
                <ChatBubble who="Anna" text="Okay. Let’s do it together." delay={0.45} accent />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="col-span-12 md:col-span-6 bg-surface/60 border border-white/10 backdrop-blur-xl p-5"
            >
              <div className="text-xs uppercase tracking-wider text-grey-400 mb-4">Squad investment</div>
              <div className="relative h-[280px] flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.55 }}
                  className="h-20 w-20 rounded-full bg-electric-lime text-canvas font-bold flex items-center justify-center"
                >
                  🏨
                </motion.div>
                {['A', 'M', 'L', 'N'].map((c, i) => (
                  <motion.div
                    key={c}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 160 }}
                    className="absolute h-12 w-12 rounded-full bg-gradient-to-br from-cyber-violet to-electric-lime border border-white/10 flex items-center justify-center text-canvas font-bold"
                    style={{
                      top: `${Math.sin((i * Math.PI) / 2) * 90 + 90}px`,
                      left: `${Math.cos((i * Math.PI) / 2) * 120 + 190}px`,
                    }}
                  >
                    {c}
                  </motion.div>
                ))}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(204,255,0,0.12),transparent_65%)]" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({
  who,
  text,
  delay,
  accent,
}: {
  who: string;
  text: string;
  delay: number;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`p-3 border ${
        accent ? 'border-electric-lime/30 bg-electric-lime/10' : 'border-white/10 bg-canvas/40'
      }`}
    >
      <div className="text-xs uppercase tracking-wider text-grey-400">{who}</div>
      <div className="text-white">{text}</div>
    </motion.div>
  );
}

function SceneExecution() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-canvas to-canvas" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(204,255,0,0.14),transparent_62%)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-[960px] max-w-[94vw] bg-surface/60 border border-white/10 backdrop-blur-xl overflow-hidden"
        >
          <div className="h-12 bg-white/5 border-b border-white/10 flex items-center px-4 justify-between">
            <div className="text-xs uppercase tracking-wider text-grey-400">Slyce App</div>
            <div className="text-xs uppercase tracking-wider text-grey-400">Barcelona • Boutique Hotel</div>
          </div>
          <div className="p-6 grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-7">
              <div className="rounded-xl overflow-hidden border border-white/10">
                <div
                  className="aspect-video bg-center bg-cover"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600')",
                  }}
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="bg-canvas/60 border border-white/10 p-3">
                  <div className="text-xs uppercase tracking-wider text-grey-400">Slyce</div>
                  <div className="text-white font-semibold">1.5%</div>
                </div>
                <div className="bg-canvas/60 border border-white/10 p-3">
                  <div className="text-xs uppercase tracking-wider text-grey-400">Entry</div>
                  <div className="text-white font-semibold">€5,500</div>
                </div>
                <div className="bg-canvas/60 border border-white/10 p-3">
                  <div className="text-xs uppercase tracking-wider text-grey-400">ETA</div>
                  <div className="text-white font-semibold">3 min</div>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-5 flex flex-col justify-between">
              <div className="bg-canvas/60 border border-white/10 p-4">
                <div className="text-xs uppercase tracking-wider text-grey-400">Invest</div>
                <div className="mt-2 text-3xl font-bold text-white">€5,500</div>
                <motion.div
                  initial={{ scale: 0.98, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="mt-4 inline-flex items-center justify-center px-4 py-3 bg-electric-lime text-canvas font-bold"
                >
                  Confirm
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="mt-6 bg-electric-lime/10 border border-electric-lime/30 p-4"
              >
                <div className="text-xs uppercase tracking-wider text-grey-400">Status</div>
                <div className="text-electric-lime font-semibold">Success</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function SceneIncome() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-canvas to-canvas" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_35%,rgba(204,255,0,0.18),transparent_65%)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[920px] max-w-[94vw] grid grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="col-span-12 md:col-span-7 bg-surface/60 border border-white/10 backdrop-blur-xl p-6"
          >
            <div className="text-xs uppercase tracking-wider text-grey-400">Sleep Money</div>
            <div className="mt-4 h-[220px] flex items-end gap-2">
              {[18, 26, 20, 34, 28, 45, 40, 52, 49, 60].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.6 }}
                  className="flex-1 bg-gradient-to-t from-electric-lime/40 to-electric-lime rounded-t"
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="col-span-12 md:col-span-5 bg-surface/60 border border-white/10 backdrop-blur-xl p-6"
          >
            <div className="text-xs uppercase tracking-wider text-grey-400">Notification</div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-6 bg-canvas/70 border border-electric-lime/30 p-4"
            >
              <div className="text-sm text-grey-400">Slyce Payout</div>
              <div className="text-3xl font-bold text-electric-lime">€320</div>
              <div className="text-xs uppercase tracking-wider text-grey-400 mt-2">Received</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function SceneLifestyle() {
  return (
    <div className="absolute inset-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1800')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/20 via-canvas/50 to-canvas" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(204,255,0,0.15),transparent_60%)]" />
      </motion.div>

      <div className="absolute left-6 right-6 bottom-10">
        <div className="max-w-6xl mx-auto flex items-end justify-between gap-6">
          <div className="bg-surface/60 border border-white/10 backdrop-blur-xl px-4 py-3">
            <div className="text-xs uppercase tracking-wider text-grey-400">Anna</div>
            <div className="text-white font-semibold">Luxury Hotel Owner</div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="bg-electric-lime/10 border border-electric-lime/30 backdrop-blur-xl px-4 py-3"
          >
            <div className="text-xs uppercase tracking-wider text-grey-400">Perk</div>
            <div className="text-electric-lime font-semibold">2 weeks free stays / year</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function SceneCTA() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-canvas to-canvas" />
      <motion.div
        animate={{ opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(204,255,0,0.25),transparent_65%)]"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="text-5xl font-bold text-white tracking-tight">SLYCE</div>
          <div className="mt-3 text-grey-400 uppercase tracking-wider text-sm">Start your story</div>
        </motion.div>
      </div>
    </div>
  );
}
