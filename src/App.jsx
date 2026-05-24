import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Music2, Volume2, VolumeX } from 'lucide-react';

const ANIMALS = [
  { id: 'monkey', emoji: '🐒', name: 'Milo the Monkey', message: "Gud mrnggg princess... woke up already...? 🥺🌿", align: 'left', delay: 0.2 },
  { id: 'elephant', emoji: '🐘', name: 'Peanut the Elephant', message: "A jungle full of happiness for my baby today... 💚", align: 'right', delay: 0.3 },
  { id: 'lion', emoji: '🦁', name: 'Simba the Cub', message: "Roaring good morning to the cutest girl everrr... 🦁✨", align: 'left', delay: 0.2 },
  { id: 'parrot', emoji: '🦜', name: 'Rio the Parrot', message: "Wake uppp sunshineee... your jungle misses youuu 💕", align: 'right', delay: 0.4 },
  { id: 'panda', emoji: '🐼', name: 'Bao the Panda', message: "Rolling over just to say good morning beautiful! 🐼🎋", align: 'left', delay: 0.3 },
  { id: 'tiger', emoji: '🐯', name: 'Raja the Tiger', message: "Purring a sweet good morning to my favorite person... 🐯💖", align: 'right', delay: 0.2 },
  { id: 'giraffe', emoji: '🦒', name: 'Melman the Giraffe', message: "Reaching the highest trees to get you the best morning kiss! 🦒🍃", align: 'left', delay: 0.5 },
  { id: 'rabbit', emoji: '🐰', name: 'Thumper the Rabbit', message: "Hopping into your day to bring you lots of smiles! 🐰🌺", align: 'right', delay: 0.2 },
  { id: 'deer', emoji: '🦌', name: 'Bambi the Deer', message: "A gentle good morning to my lovely doe... 🦌☀️", align: 'left', delay: 0.4 },
  { id: 'toucan', emoji: '🪶', name: 'Tico the Toucan', message: "Bright colors and bright mornings for you, my love! 🌴🌈", align: 'right', delay: 0.3 },
  { id: 'sloth', emoji: '🦥', name: 'Flash the Sloth', message: "Taking... my... sweet... time... to say good morning baby... 🦥💤", align: 'left', delay: 0.6 },
  { id: 'bear', emoji: '🐻', name: 'Baloo the Bear', message: "Sending you the biggest, warmest morning bear hug! 🐻🍯", align: 'right', delay: 0.2 }
];

const Fireflies = () => {
  const fireflies = Array.from({ length: 30 });
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {fireflies.map((_, i) => (
        <motion.div
          key={i}
          className="firefly"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * -100 - 50, 0],
            x: [0, Math.random() * 50 - 25, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

const Petals = () => {
  const petals = Array.from({ length: 20 });
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-pink-300 rounded-full opacity-60"
          style={{
            top: `-5%`,
            left: `${Math.random() * 100}%`,
            borderRadius: '50% 0 50% 50%'
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.random() * 100 - 50],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)]
          }}
          transition={{
            duration: 15 + Math.random() * 15,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 20
          }}
        />
      ))}
    </div>
  );
}

function App() {
  const [started, setStarted] = useState(false);
  const [audio] = useState(new Audio('https://assets.mixkit.co/music/preview/mixkit-romantic-acoustic-guitar-316.mp3')); // Romantic placeholder
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({ container: containerRef });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    audio.loop = true;
    audio.volume = 0.5;
    return () => {
      audio.pause();
    };
  }, [audio]);

  const handleStart = () => {
    setStarted(true);
    audio.play().then(() => setIsPlaying(true)).catch(e => console.log("Audio play blocked", e));
  };

  const toggleAudio = () => {
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-jungle-900 overflow-hidden relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative z-20 text-center flex flex-col items-center glass-panel p-12 rounded-3xl"
        >
          <h1 className="text-4xl md:text-6xl font-cursive text-sunset-300 mb-6 drop-shadow-[0_0_15px_rgba(255,208,133,0.8)]">
            A Magical Morning...
          </h1>
          <p className="text-white/80 mb-8 font-sans max-w-sm text-lg">
            Turn up your volume and step into the jungle for a special surprise.
          </p>
          <button 
            onClick={handleStart}
            className="group relative px-8 py-4 bg-gradient-to-r from-sunset-500 to-sunset-400 rounded-full text-white font-bold text-xl shadow-[0_0_20px_rgba(255,123,84,0.5)] hover:shadow-[0_0_30px_rgba(255,123,84,0.8)] transition-all duration-300 hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Enter Jungle <Heart className="w-5 h-5 fill-current animate-pulse" />
            </span>
            <div className="absolute inset-0 h-full w-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
          </button>
        </motion.div>
        
        {/* Background Hint */}
        <div className="absolute inset-0 z-0 opacity-40">
           <img src="/jungle-bg.png" alt="Jungle Background" className="w-full h-full object-cover blur-sm" />
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory bg-black scroll-smooth">
      {/* Cinematic Background */}
      <motion.div 
        style={{ scale }}
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 z-10" />
        <img 
          src="/jungle-bg.png" 
          alt="Jungle" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sunset-300/20 via-transparent to-transparent z-10 mix-blend-overlay" />
      </motion.div>

      <Fireflies />
      <Petals />

      {/* Audio Controls */}
      <button 
        onClick={toggleAudio}
        className="fixed top-6 right-6 z-50 p-3 glass-panel rounded-full text-white/80 hover:text-white transition-colors"
      >
        {isPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
      </button>

      {/* Intro Scene */}
      <section className="h-screen flex items-center justify-center relative z-20 snap-start">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-sunset-300 to-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] mb-6">
            Good Morning
          </h1>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-white/60 text-lg flex flex-col items-center gap-2"
          >
            <span>Scroll down slowly</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* Animal Scenes */}
      {ANIMALS.map((animal, idx) => (
        <section key={animal.id} className="min-h-screen flex items-center justify-center relative z-20 snap-start py-20">
          <div className={`max-w-5xl w-full px-6 flex flex-col ${animal.align === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16`}>
            
            {/* Animal Graphic */}
            <motion.div 
              initial={{ opacity: 0, x: animal.align === 'left' ? -100 : 100, rotate: animal.align === 'left' ? -10 : 10 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ type: "spring", bounce: 0.4, duration: 1.5, delay: animal.delay }}
              className={`text-9xl md:text-[12rem] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-20 animate-float`}
            >
              {animal.emoji}
            </motion.div>

            {/* Chat Bubble */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8, delay: animal.delay + 0.3 }}
              className={`chat-bubble flex-1 max-w-md ${animal.align === 'left' ? 'md:-ml-8' : 'md:-mr-8'} relative`}
            >
              <h3 className="font-cursive text-2xl text-sunset-300 mb-2">{animal.name}</h3>
              <p className="font-display text-xl md:text-2xl text-white/90 leading-relaxed">
                "{animal.message}"
              </p>
              <Sparkles className="absolute -top-3 -right-3 text-sunset-400 w-8 h-8 animate-pulse-glow" />
            </motion.div>

          </div>
        </section>
      ))}

      {/* Final Scene */}
      <section className="min-h-screen flex flex-col items-center justify-center relative z-20 snap-start overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-jungle-900 via-jungle-900/50 to-transparent z-0" />
        
        {/* Gathering of animals */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="flex flex-wrap justify-center gap-4 px-4 max-w-4xl z-10 mb-12"
        >
          {ANIMALS.map((a, i) => (
            <motion.div 
              key={`final-${a.id}`}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + (i * 0.1), type: "spring" }}
              className="text-4xl md:text-5xl drop-shadow-xl hover:scale-125 transition-transform cursor-pointer"
            >
              {a.emoji}
            </motion.div>
          ))}
        </motion.div>

        {/* Final Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2, duration: 1.5 }}
          className="text-center z-10 glass-panel p-10 md:p-16 rounded-[3rem] border border-white/20 mx-6 shadow-[0_0_50px_rgba(255,123,84,0.3)] relative"
        >
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 text-pink-500 text-6xl drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]"
          >
            <Heart className="w-20 h-20 fill-current" />
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-cursive text-sunset-300 mb-6 drop-shadow-md">
            Good Morning My Love... 🌸
          </h2>
          <p className="text-2xl md:text-4xl font-display text-white/90 drop-shadow-sm font-light">
            May your whole day be as beautiful <br className="hidden md:block"/> as your smile... 💖
          </p>
          <div className="mt-12 text-5xl md:text-7xl font-bold font-cursive text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-sunset-300 to-pink-400 animate-pulse-glow">
            I Love You!
          </div>
        </motion.div>

        {/* Floating hearts explosion at the end */}
        <HeartExplosion />
      </section>
    </div>
  );
}

const HeartExplosion = () => {
  const [show, setShow] = useState(false);
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        setTimeout(() => setShow(true), 2500);
      }}
      className="absolute inset-0 pointer-events-none overflow-hidden z-30"
    >
      {show && Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          initial={{ 
            opacity: 0, 
            scale: 0,
            x: "50vw",
            y: "70vh"
          }}
          animate={{ 
            opacity: [0, 1, 0],
            scale: [0, Math.random() * 1.5 + 0.5, 0],
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * -100}vh`,
            rotate: Math.random() * 360
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            ease: "easeOut",
            delay: Math.random() * 1.5
          }}
          className="absolute text-pink-500 text-4xl drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]"
        >
          <Heart className="fill-current" />
        </motion.div>
      ))}
    </motion.div>
  );
}

export default App;
