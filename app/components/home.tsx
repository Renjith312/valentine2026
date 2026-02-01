'use client';

import React, { useState, useEffect, useRef } from 'react';

// Custom SVG Icons
const Heart = ({ className = "", fill = false }: { className?: string; fill?: boolean }) => (
  <svg className={className} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const Volume2 = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
  </svg>
);

const VolumeX = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
    <line x1="23" y1="9" x2="17" y2="15"/>
    <line x1="17" y1="9" x2="23" y2="15"/>
  </svg>
);

const Sparkles = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0l1.545 5.455L19 7l-5.455 1.545L12 14l-1.545-5.455L5 7l5.455-1.545L12 0z"/>
    <path d="M6 10l.727 2.727L9.5 13.5l-2.773.773L6 17l-.727-2.727L2.5 13.5l2.773-.773L6 10z"/>
    <path d="M18 10l.727 2.727L21.5 13.5l-2.773.773L18 17l-.727-2.727L14.5 13.5l2.773-.773L18 10z"/>
  </svg>
);

interface Memory {
  url: string;
  caption: string;
}

interface HeartData {
  id: number;
  left: string;
  delay: string;
  size: string;
}

type Stage = 'intro' | 'slideshow' | 'question' | 'celebration';

const ProposalPage = () => {
  const [stage, setStage] = useState<Stage>('intro');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noAttempts, setNoAttempts] = useState(0);
  const [noRotation, setNoRotation] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Sample photos - replace with your actual photos
  const memories: Memory[] = [
    { url: "/bday.jpeg", caption: "Our first smile together ❤️" },
    { url: "/gym.png", caption: "Every moment with you ✨" },
    { url: "hand.jpeg", caption: "Making memories 💕" },
    { url: "phone.jpeg", caption: "You make me smile 🌹" },
    { url: "/goa.jpeg",caption:"happy smile"},
    { url: "/together.jpeg",caption:"happy together with u nju"},
    { url: "/cat.png",caption:"innocent smile.."},
    { url: "/goa2.jpg",caption:"cutieeee"},
    { url: "/hugs.jpg",caption:"mine..."},
    { url: "sun.jpg",caption:"beauty......."},
    { url: "/knee.png",caption:"flowers for my queen"},
    
  ];

  // Start music when slideshow begins (with fade-in)
  useEffect(() => {
    if (stage === 'slideshow' && audioRef.current && !isMuted) {
      const audio = audioRef.current;
      let vol = 0;
      audio.volume = 0;
      audio.play().catch(() => {});

      // Fade in audio
      const interval = setInterval(() => {
        vol += 0.05;
        if (audio) {
          audio.volume = Math.min(vol, 0.6);
        }
        if (vol >= 0.6) clearInterval(interval);
      }, 150);

      return () => clearInterval(interval);
    }
  }, [stage, isMuted]);

  // Fireworks animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      life: number;
      maxLife: number;
      gravity: number;

      constructor(x: number, y: number, isExplosion = false) {
        this.x = x;
        this.y = y;
        this.size = isExplosion ? Math.random() * 3 + 2 : Math.random() * 2 + 1;
        this.speedX = isExplosion ? (Math.random() - 0.5) * 8 : (Math.random() - 0.5) * 2;
        this.speedY = isExplosion ? (Math.random() - 0.5) * 8 : Math.random() * -3 - 2;
        this.color = `hsl(${Math.random() * 60 + 320}, 100%, ${Math.random() * 30 + 60}%)`;
        this.life = isExplosion ? 100 : 150;
        this.maxLife = this.life;
        this.gravity = isExplosion ? 0.1 : 0.05;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.life--;
      }

      draw() {
        if (!ctx) return;
        ctx.globalAlpha = this.life / this.maxLife;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const createFirework = (isExplosion = false) => {
      const x = isExplosion ? Math.random() * canvas.width : Math.random() * canvas.width;
      const y = isExplosion ? Math.random() * canvas.height : canvas.height;
      const count = isExplosion ? 50 : 1;
      
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, isExplosion));
      }
    };

    let animationId: number;
    const animate = () => {
      if (!ctx) return;
      
      ctx.fillStyle = 'rgba(10, 10, 30, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (showFireworks) {
        if (Math.random() < 0.3) createFirework(true);
      } else if (stage !== 'intro') {
        if (Math.random() < 0.02) createFirework(false);
      }

      particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        
        if (particle.life <= 0) {
          particles.splice(index, 1);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [showFireworks, stage]);

  // Slideshow
  useEffect(() => {
    if (stage === 'slideshow') {
      const interval = setInterval(() => {
        setCurrentImage(prev => {
          if (prev >= memories.length - 1) {
            clearInterval(interval);
            setTimeout(() => setStage('question'), 1000);
            return prev;
          }
          return prev + 1;
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [stage, memories.length]);

  // Floating hearts - hydration-safe
  const FloatingHearts = () => {
    const [hearts, setHearts] = useState<HeartData[]>([]);

    useEffect(() => {
      const generated = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 5}s`,
        size: `${Math.random() * 20 + 10}px`,
      }));
      setHearts(generated);
    }, []);

    // Prevent server render mismatch
    if (hearts.length === 0) return null;

    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {hearts.map(h => (
          <div
            key={h.id}
            className="absolute text-pink-300/20"
            style={{
              left: h.left,
              animationDelay: h.delay,
              animation: 'float 8s infinite ease-in-out',
              fontSize: h.size,
            }}
          >
            ❤️
          </div>
        ))}
      </div>
    );
  };

  const handleNoHover = () => {
    if (stage !== 'question') return;
    
    const button = noButtonRef.current;
    if (!button) return;

    const maxX = window.innerWidth - button.offsetWidth - 40;
    const maxY = window.innerHeight - button.offsetHeight - 40;

    setNoButtonPos({
      x: Math.random() * maxX + 20,
      y: Math.random() * maxY + 20
    });

    setNoRotation(Math.random() * 20 - 10);
    setNoAttempts(prev => prev + 1);
  };

  const handleYes = () => {
    setShowFireworks(true);
    setStage('celebration');
  };

  const handleStartJourney = () => {
    setStage('slideshow');
  };

  const toggleMute = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    
    if (audioRef.current) {
      if (newMutedState) {
        audioRef.current.pause();
      } else if (stage === 'slideshow') {
        audioRef.current.volume = 0.6;
        audioRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-rose-950 via-purple-950 to-indigo-950">
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/Perfect.mp3"
        loop
        preload="auto"
      />
      
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
      />
      
      <FloatingHearts />

      {/* Audio control - only show after intro */}
      {stage !== 'intro' && (
        <button
          onClick={toggleMute}
          className="absolute top-6 right-6 z-50 bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-white/20 transition-all duration-300"
        >
          {isMuted ? <VolumeX className="text-white w-6 h-6" /> : <Volume2 className="text-white w-6 h-6" />}
        </button>
      )}

      {/* Intro Stage */}
      {stage === 'intro' && (
        <div className="absolute inset-0 flex items-center justify-center animate-fadeIn">
          <div className="text-center space-y-8 px-8">
            <div className="text-6xl animate-pulse">💖</div>
            <h1 
              className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Hey ❤️
            </h1>
            <p className="text-2xl md:text-3xl text-rose-200 animate-slideUp" style={{ animationDelay: '0.5s', fontFamily: 'Cormorant Garamond, serif' }}>
              I have something important to ask you...
            </p>
            
            {/* Start Button */}
            <div className="pt-8 animate-fadeIn" style={{ animationDelay: '1s' }}>
              <button
                onClick={handleStartJourney}
                className="group relative bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white text-2xl md:text-3xl font-bold py-6 px-16 rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 hover:scale-110 active:scale-95"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                <span className="flex items-center gap-3">
                  <Heart className="w-8 h-8" fill={true} />
                  Yes
                  <Heart className="w-8 h-8" fill={true} />
                </span>
                <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slideshow Stage */}
      {stage === 'slideshow' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full max-w-3xl mx-auto px-8 ">
            <div className="relative aspect-[4/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              {memories.map((memory, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ${
                    index === currentImage ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                >
                  <img
                    src={memory.url}
                    alt={memory.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                    <p className="text-white text-2xl text-center" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                      {memory.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Question Stage */}
      {stage === 'question' && (
        <div className="absolute inset-0 flex items-center justify-center px-8">
          <div className="text-center space-y-12 max-w-4xl">
            <div className="space-y-6 animate-fadeIn">
              <Sparkles className="w-16 h-16 mx-auto text-yellow-300 animate-pulse" />
              <h2 
                className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-200 to-purple-200 leading-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                From the moment I met you,
                <br />
                every day felt a little brighter...
              </h2>
              <p className="text-3xl md:text-5xl text-rose-100 mt-8" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                So here's my question 👀💖
              </p>
            </div>

            <div className="relative py-12">
              <h3 
                className="text-5xl md:text-7xl font-bold text-white mb-12 animate-bounce"
                style={{ fontFamily: 'Playfair Display, serif', animationDuration: '2s' }}
              >
                Will you be my Valentine Anju ☠️?
              </h3>

              {noAttempts >= 5 && (
                <p className="text-2xl text-pink-300 mb-6 animate-pulse">
                  Okay okay... I know it's YES 😄❤️
                </p>
              )}

              <div className="flex gap-8 justify-center items-center flex-wrap">
                <button
                  onClick={handleYes}
                  className="group relative bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white text-3xl font-bold py-6 px-16 rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 hover:scale-110 active:scale-95"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  <span className="flex items-center gap-3">
                    <Heart className="w-8 h-8" fill={true} />
                    YES
                    <Heart className="w-8 h-8" fill={true} />
                  </span>
                  <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
                </button>

                <button
                  ref={noButtonRef}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  className="bg-gray-600 text-white text-2xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-gray-500/50 transition-all duration-200"
                  style={{
                    position: noAttempts > 0 ? 'fixed' : 'relative',
                    left: noAttempts > 0 ? `${noButtonPos.x}px` : 'auto',
                    top: noAttempts > 0 ? `${noButtonPos.y}px` : 'auto',
                    transform: noAttempts > 0 ? `rotate(${noRotation}deg)` : 'none',
                    transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                    fontFamily: 'Montserrat, sans-serif'
                  }}
                >
                  NO 🙄
                </button>
              </div>

              {noAttempts > 0 && noAttempts < 3 && (
                <p className="text-pink-300 mt-6 text-xl animate-fadeIn">
                  Nice try 😜
                </p>
              )}
              {noAttempts >= 3 && noAttempts < 5 && (
                <p className="text-pink-300 mt-6 text-xl animate-fadeIn">
                  You can't say no 😌
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Celebration Stage */}
      {stage === 'celebration' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-8 px-8 animate-fadeIn">
            <div className="text-8xl animate-bounce">💖</div>
            <h2 
              className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Hey! ABD
            </h2>
            <p className="text-3xl md:text-5xl text-rose-100" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              You just made me the happiest person , love u Anju🥰
            </p>
            <div className="pt-8">
              <p className="text-2xl text-pink-200 italic max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                "This website will disappear,
                <br />
                but my feelings for you never will ❤️
                <br />
                <span className="text-3xl font-bold">Happy Valentine's Day 🌹</span>"
              </p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Montserrat:wght@700&display=swap');

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default ProposalPage;