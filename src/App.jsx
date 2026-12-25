// App.jsx - Fatty Bird Complete Website
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CONTRACT_ADDRESS = "FATTYxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

// ─────────────────────────────────────────
// LAUNCHING SCREEN
// ─────────────────────────────────────────
function LaunchScreen({ onStart }) {
  return (
    <motion.div
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 cursor-pointer"
      onClick={onStart}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotate: [0, -3, 3, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-8xl mb-8"
      >
        <img src="/bird.png" alt="Fatty Bird" className="w-64 h-64 object-cover rounded-3xl" />
      </motion.div>
      <motion.h1
        className="text-4xl md:text-6xl font-black text-white tracking-wider"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        FATTY BIRD
      </motion.h1>
      <motion.p
        className="text-red-500 text-xl mt-4 font-bold"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        HE'S BIG. HE'S MAD. HE'S COMING.
      </motion.p>
      <motion.p
        className="text-gray-500 text-sm mt-12"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        [CLICK TO LAUNCH]
      </motion.p>
    </motion.div>
  );
}

// ─────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────
function Navbar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = ['home', 'lore', 'tokenomics', 'roadmap', 'community'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5 }}
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🐦‍⬛</span>
          <span className="text-white font-black text-xl tracking-wider">
            FATTY<span className="text-red-500">BIRD</span>
          </span>
        </div>

        <div className="hidden md:flex gap-8">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => {
                setActiveSection(section);
                document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${
                activeSection === section
                  ? 'text-red-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {section}
            </button>
          ))}
        </div>

        <button
          onClick={() => window.open(`https://jup.ag/swap/SOL-${CONTRACT_ADDRESS}`, '_blank')}
          className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-2 rounded-full text-sm tracking-wider transition-all hover:scale-105"
        >
          🚀 BUY $FATTY
        </button>
      </div>
    </motion.nav>
  );
}

// ─────────────────────────────────────────
// HERO SECTION
// ─────────────────────────────────────────
function HeroSection() {
  const [ca, setCa] = useState(false);

  const copyCA = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCa(true);
    setTimeout(() => setCa(false), 2000);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-red-500/20 rounded-full"
            initial={{
              x: Math.random() * 1920,
              y: Math.random() * 1080,
            }}
            animate={{
              y: [null, -100],
              opacity: [0.3, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-9xl md:text-[12rem] mb-6 select-none"
        >
          <img src="/bird.png" alt="Fatty Bird" className="w-64 h-64 object-cover rounded-3xl" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-6xl md:text-8xl font-black text-white tracking-wider leading-none"
        >
          FATTY <span className="text-red-500">BIRD</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-xl md:text-2xl text-gray-300 mt-6 font-light italic"
        >
          "He's not fat. He's a <span className="text-red-500 font-bold not-italic">BLOB LAUNCHER</span>."
        </motion.p>

        {/* Contract Address */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          onClick={copyCA}
          className="mt-8 bg-gray-900 border border-gray-700 hover:border-red-500 
                     text-gray-300 px-6 py-3 rounded-lg text-sm font-mono 
                     transition-all hover:text-white flex items-center gap-3 
                     mx-auto group"
        >
          <span className="truncate max-w-[300px]">{CONTRACT_ADDRESS}</span>
          <span className={`text-xs font-bold ${ca ? 'text-green-400' : 'text-red-500'}`}>
            {ca ? '✅ COPIED' : '📋 COPY'}
          </span>
        </motion.button>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="flex flex-wrap justify-center gap-6 mt-10"
        >
          {[
            { label: 'Supply', value: '1B' },
            { label: 'Tax', value: '0%' },
            { label: 'LP', value: '🔥 Burned' },
            { label: 'Mood', value: '😡 Angry' },
          ].map((stat, i) => (
            <div key={i} className="bg-gray-900/80 border border-gray-800 rounded-xl px-6 py-4">
              <p className="text-gray-500 text-xs uppercase tracking-wider">{stat.label}</p>
              <p className="text-white font-bold text-lg mt-1">{stat.value}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3 }}
          className="flex flex-wrap justify-center gap-4 mt-10"
        >
          <a
            href={`https://jup.ag/swap/SOL-${CONTRACT_ADDRESS}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 
                       rounded-full text-lg tracking-wider transition-all hover:scale-105 
                       shadow-lg shadow-red-500/25"
          >
            🚀 BUY NOW
          </a>
          <a
            href={`https://dexscreener.com/solana/${CONTRACT_ADDRESS}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border-2 border-gray-600 hover:border-red-500 
                       text-white font-bold px-8 py-4 rounded-full text-lg 
                       tracking-wider transition-all hover:scale-105"
          >
            📊 CHART
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-2xl"
          >
            ⬇️
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// LORE SECTION
// ─────────────────────────────────────────
function LoreSection() {
  const [activeChapter, setActiveChapter] = useState(0);

  const chapters = [
    {
      number: '01',
      title: 'The Thin Bird',
      content: 'He was small. He was thin. He had a dream as big as the sky. But the sky doesn\'t care about dreams. And neither do the pigs.',
      mood: 'optimistic',
      emoji: '<img src="/bird.png" alt="Fatty Bird" className="w-64 h-64 object-cover rounded-3xl" />',
    },
    {
      number: '02',
      title: 'The Seeds',
      content: 'Three pigs ate every single seed in the field. "Every. Single. One." The thin bird watched. His eye twitched.',
      mood: 'betrayal',
      emoji: '🌾',
    },
    {
      number: '03',
      title: 'The Laughter',
      content: 'They posted. They mocked. They made him a meme. But memes don\'t die. They evolve. He kept eating. He kept growing. He kept getting ANGRIER.',
      mood: 'rage',
      emoji: '😤',
    },
    {
      number: '04',
      title: 'The Launch',
      content: '200lbs of pure rage launched across the sky like a missile. The pigs scattered. The seeds exploded. Nothing could stop him.',
      mood: 'power',
      emoji: '🚀',
    },
    {
      number: '05',
      title: '$FATTY',
      content: 'They said he was too fat to fly. He proved he was too angry to stop. $FATTY is not a coin. It\'s a movement. He\'s coming for your wallet.',
      mood: 'legend',
      emoji: '👑',
    },
  ];

  const moodColors = {
    optimistic: 'from-green-500 to-emerald-600',
    betrayal: 'from-yellow-500 to-orange-600',
    rage: 'from-red-500 to-red-700',
    power: 'from-purple-500 to-indigo-600',
    legend: 'from-amber-400 to-orange-500',
  };

  return (
    <section id="lore" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black text-white">
            THE <span className="text-red-500">LORE</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Every great meme has a story. This one has rage.
          </p>
        </motion.div>

        {/* Chapter selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {chapters.map((ch, i) => (
            <button
              key={i}
              onClick={() => setActiveChapter(i)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                activeChapter === i
                  ? 'bg-red-600 text-white scale-105'
                  : 'bg-gray-900 text-gray-500 hover:text-white hover:bg-gray-800'
              }`}
            >
              CH.{ch.number}
            </button>
          ))}
        </div>

        {/* Chapter display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChapter}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className={`bg-gradient-to-br ${moodColors[chapters[activeChapter].mood]} 
                        rounded-2xl p-10 md:p-16 relative overflow-hidden`}
          >
            <div className="absolute top-6 right-8 text-6xl opacity-30">
              {chapters[activeChapter].emoji}
            </div>

            <p className="text-white/60 text-sm font-bold tracking-widest mb-2">
              CHAPTER {chapters[activeChapter].number}
            </p>

            <h3 className="text-4xl md:text-5xl font-black text-white mb-8">
              {chapters[activeChapter].title}
            </h3>

            <p className="text-white/90 text-xl md:text-2xl leading-relaxed max-w-3xl">
              {chapters[activeChapter].content}
            </p>

            <div className="mt-10 flex gap-3">
              {chapters.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 rounded-full transition-all ${
                    i === activeChapter ? 'w-16 bg-white' : 'w-8 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// TOKENOMICS SECTION
// ─────────────────────────────────────────
function TokenomicsSection() {
  const distributions = [
    { name: 'Liquidity Pool', percentage: 40, color: 'bg-red-500', note: 'Burned 🔥' },
    { name: 'Community', percentage: 20, color: 'bg-orange-500', note: 'Airdrops & Rewards' },
    { name: 'Marketing', percentage: 20, color: 'bg-amber-500', note: 'CEX & Influence' },
    { name: 'CEX Listings', percentage: 10, color: 'bg-yellow-500', note: 'Exchange listings' },
    { name: 'Development', percentage: 8, color: 'bg-lime-500', note: 'Website & Tools' },
    { name: 'Team', percentage: 2, color: 'bg-green-500', note: 'Vested 6 months' },
  ];

  const stats = [
    { label: 'Total Supply', value: '1,000,000,000', icon: '🪙' },
    { label: 'Buy Tax', value: '0%', icon: '💰' },
    { label: 'Sell Tax', value: '0%', icon: '💰' },
    { label: 'LP Status', value: 'Burned', icon: '🔥' },
    { label: 'Contract', value: 'Renounced', icon: '✅' },
    { label: 'Team Wallet', value: 'Vested', icon: '🔒' },
  ];

  return (
    <section id="tokenomics" className="py-24 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black text-white">
            TOKEN<span className="text-red-500">OMICS</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Simple. Transparent. No hidden wallets. Like Fatty Bird himself.
          </p>
        </motion.div>

        {/* Distribution bars */}
        <div className="space-y-5 mb-16">
          {distributions.map((dist, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-36 md:w-44 text-right">
                <p className="text-white font-bold text-sm">{dist.name}</p>
                <p className="text-gray-500 text-xs">{dist.note}</p>
              </div>
              <div className="flex-1 h-8 bg-gray-900 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${dist.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  className={`h-full ${dist.color} rounded-full`}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 
                               text-white font-bold text-sm">
                  {dist.percentage}%
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center 
                         hover:border-red-500 transition-all hover:scale-105"
            >
              <p className="text-3xl mb-2">{stat.icon}</p>
              <p className="text-gray-500 text-xs uppercase tracking-wider">{stat.label}</p>
              <p className="text-white font-bold text-lg mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// ROADMAP SECTION
// ─────────────────────────────────────────
function RoadmapSection() {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Hatching',
      timeline: 'Week 1',
      status: 'active',
      items: [
        '🚀 Token Launch on Solana',
        '🐦‍⬛ Social Media Blitz',
        '📝 Lore Drop: Chapters 1-3',
        '🎨 Meme Content Bank (20+)',
        '💰 First Community Airdrop',
        '📊 DexScreener & CoinGecko',
      ],
    },
    {
      phase: 'Phase 2',
      title: 'Growing',
      timeline: 'Week 2-4',
      status: 'upcoming',
      items: [
        '🏦 First CEX Listing (MEXC/Bitget)',
        '🤝 Meme Influencer Partnerships',
        '🏆 FAT FRIDAYS Meme Contests',
        '📝 Lore Drop: Chapters 4-5',
        '🎨 Fan Art & Community Creations',
        '📈 DEX Trading Pairs',
      ],
    },
    {
      phase: 'Phase 3',
      title: 'Launching',
      timeline: 'Month 2-3',
      status: 'upcoming',
      items: [
        '🏦 Major CEX (Kucoin/Bybit)',
        '🖼️ Fatty Bird NFT Collection',
        '🎬 Animated Lore Short (YouTube)',
        '🌐 Cross-chain Bridge Consideration',
        '🎨 Merch Store Launch',
        '🐦‍⬛ 10K+ Holders',
      ],
    },
    {
      phase: 'Phase 4',
      title: 'Dominating',
      timeline: 'Month 4+',
      status: 'upcoming',
      items: [
        '🏆 Top 100 Meme Coin by MC',
        '🌟 Celebrity Endorsement',
        '🎮 Fatty Bird Mini-Game',
        '🌍 Global Community Events',
        '📖 Book: "The Legend of Fatty Bird"',
        '👑 $FATTY becomes a CULTURE',
      ],
    },
  ];

  const statusColors = {
    active: 'border-red-500 bg-red-500/10',
    upcoming: 'border-gray-700 bg-gray-900',
  };

  return (
    <section id="roadmap" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black text-white">
            ROAD<span className="text-red-500">MAP</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            The journey from thin bird to legend.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {phases.map((phase, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`border-2 rounded-2xl p-8 transition-all ${statusColors[phase.status]}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className={`text-xs font-bold tracking-widest ${
                    phase.status === 'active' ? 'text-red-500' : 'text-gray-500'
                  }`}>
                    {phase.phase}
                  </p>
                  <h3 className="text-2xl font-black text-white">{phase.title}</h3>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                  phase.status === 'active'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-800 text-gray-400'
                }`}>
                  {phase.timeline}
                </span>
              </div>

              <ul className="space-y-2">
                {phase.items.map((item, j) => (
                  <li key={j} className="text-gray-300 text-sm flex items-start gap-2">
                    <span className="mt-0.5 text-xs">{item.split(' ')[0]}</span>
                    <span>{item.split(' ').slice(1).join(' ')}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// MEME GALLERY SECTION
// ─────────────────────────────────────────
function MemeGallerySection() {
  const memes = [
    {
      title: 'Blob Launcher',
      caption: "He's not fat. He's a BLOB LAUNCHER.",
      bg: 'from-red-600 to-orange-700',
    },
    {
      title: 'Tier List',
      caption: 'S-Tier: $FATTY (the only one that matters)',
      bg: 'from-purple-600 to-indigo-700',
    },
    {
      title: 'The Laughter',
      caption: 'They laughed. He launched.',
      bg: 'from-amber-600 to-red-700',
    },
    {
      title: 'Angry Hour',
      caption: 'Angry Bird × Gigachad = $FATTY',
      bg: 'from-green-700 to-teal-800',
    },
    {
      title: 'The Seeds',
      caption: 'They ate every single seed. NEVER FORGET.',
      bg: 'from-yellow-600 to-orange-700',
    },
    {
      title: 'Launch Sequence',
      caption: 'Fatty Bird doesn\'t fly. He LAUNCHES.',
      bg: 'from-red-700 to-purple-800',
    },
  ];

  return (
    <section className="py-24 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black text-white">
            THE <span className="text-red-500">MEMES</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Memes are the fuel. Fatty Bird is the fire.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memes.map((meme, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className={`bg-gradient-to-br ${meme.bg} rounded-2xl p-8 aspect-square 
                         flex flex-col justify-between cursor-pointer shadow-2xl`}
            >
              <div className="text-6xl">🐦‍⬛</div>
              <div>
                <p className="text-white font-black text-xl">{meme.title}</p>
                <p className="text-white/80 text-sm mt-2">{meme.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm">
            Want to create memes? Join the community and earn $FATTY for the best ones.
          </p>
          <button
            onClick={() => window.open('https://twitter.com/FattyBirdSol', '_blank')}
            className="mt-4 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-3 
                       rounded-full transition-all hover:scale-105"
          >
            🎨 SUBMIT YOUR MEME
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// COMMUNITY SECTION
// ─────────────────────────────────────────
function CommunitySection() {
  const links = [
    {
      name: 'Twitter / X',
      icon: '🐦',
      url: 'https://twitter.com/FattyBirdSol',
      followers: '12.5K',
    },
    {
      name: 'Telegram',
      icon: '💬',
      url: 'https://t.me/FattyBirdSol',
      members: '8.2K',
    },
    {
      name: 'Discord',
      icon: '🎮',
      url: 'https://discord.gg/fattybird',
      members: '5.1K',
    },
    {
      name: 'DexScreener',
      icon: '📊',
      url: `https://dexscreener.com/solana/${CONTRACT_ADDRESS}`,
      followers: 'Live',
    },
  ];

  return (
    <section id="community" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black text-white">
            THE <span className="text-red-500">FLOCK</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Join the fattest community in crypto. No skinny birds allowed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {links.map((link, i) => (
            <motion.a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center 
                         hover:border-red-500 transition-all group"
            >
              <p className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {link.icon}
              </p>
              <h3 className="text-white font-bold text-lg">{link.name}</h3>
              <p className="text-gray-500 text-sm mt-2">{link.followers}</p>
              <p className="text-red-500 text-sm mt-4 font-bold">JOIN →</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="text-5xl mb-4">🐦‍⬛</div>
        <p className="text-white font-black text-2xl tracking-wider">
          FATTY<span className="text-red-500">BIRD</span>
        </p>
        <p className="text-gray-500 mt-2 italic text-sm">
          "He's not fat. He's a BLOB LAUNCHER."
        </p>

        <div className="flex justify-center gap-6 mt-8">
          <a href="https://twitter.com/FattyBirdSol" target="_blank" rel="noopener noreferrer"
             className="text-gray-500 hover:text-white transition-colors text-xl">🐦</a>
          <a href="https://t.me/FattyBirdSol" target="_blank" rel="noopener noreferrer"
             className="text-gray-500 hover:text-white transition-colors text-xl">💬</a>
          <a href="https://discord.gg/fattybird" target="_blank" rel="noopener noreferrer"
             className="text-gray-500 hover:text-white transition-colors text-xl">🎮</a>
        </div>

        <p className="text-gray-700 text-xs mt-8">
          © 2024 Fatty Bird. All rights reserved. Not financial advice.
          <br />
          $FATTY is a meme token with no intrinsic value. Do your own research.
        </p>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────
export default function App() {
  const [launched, setLaunched] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="bg-black min-h-screen">
      <AnimatePresence>
        {!launched && <LaunchScreen onStart={() => setLaunched(true)} />}
      </AnimatePresence>

      {launched && (
        <>
          <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
          <HeroSection />
          <LoreSection />
          <TokenomicsSection />
          <RoadmapSection />
          <MemeGallerySection />
          <CommunitySection />
          <Footer />
        </>
      )}
    </div>
  );
}git add. 
git commit -m "added bird logo"
git push 
