import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [activeAnimation, setActiveAnimation] = useState(null);
  const [animationKey, setAnimationKey] = useState(0);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  // Clear any existing animation
  const clearAnimation = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    particlesRef.current = [];
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  // Confetti Animation
  const runConfettiAnimation = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#00b894'];
    particlesRef.current = [];
    
    // Create confetti particles
    for (let i = 0; i < 150; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 10 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 4 - 2
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let activeParticles = 0;
      
      particlesRef.current.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        
        if (p.y < canvas.height) {
          activeParticles++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });
      
      if (activeParticles > 0) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setActiveAnimation(null);
      }
    };
    
    animate();
  }, []);

  // Party Popper Animation
  const runPartyPopperAnimation = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#00b894'];
    particlesRef.current = [];
    
    // Create multiple burst origins
    const origins = [
      { x: canvas.width * 0.2, y: canvas.height * 0.3 },
      { x: canvas.width * 0.8, y: canvas.height * 0.3 },
      { x: canvas.width * 0.5, y: canvas.height * 0.2 }
    ];
    
    origins.forEach((origin) => {
      for (let i = 0; i < 50; i++) {
        const angle = (Math.PI * 2 * i) / 50;
        const velocity = Math.random() * 8 + 4;
        particlesRef.current.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity,
          size: Math.random() * 6 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: 0.015
        });
      }
    });
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let activeParticles = 0;
      
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15; // gravity
        p.alpha -= p.decay;
        
        if (p.alpha > 0) {
          activeParticles++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      
      if (activeParticles > 0) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setActiveAnimation(null);
      }
    };
    
    animate();
  }, []);

  // Glowing Burst Animation
  const runGlowingBurstAnimation = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'];
    particlesRef.current = [];
    
    // Create glowing orbs from center
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 4 + 2;
      particlesRef.current.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        radius: Math.random() * 30 + 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        pulse: Math.random() * Math.PI
      });
    }
    
    let frameCount = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frameCount++;
      let activeParticles = 0;
      
      particlesRef.current.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.008;
        p.pulse += 0.1;
        
        if (p.alpha > 0) {
          activeParticles++;
          const pulseFactor = 1 + Math.sin(p.pulse) * 0.3;
          const currentRadius = p.radius * pulseFactor * p.alpha;
          
          ctx.save();
          ctx.globalAlpha = p.alpha;
          
          // Create glow effect
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, currentRadius);
          gradient.addColorStop(0, p.color);
          gradient.addColorStop(0.5, p.color + '80');
          gradient.addColorStop(1, 'transparent');
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
      
      if (activeParticles > 0 && frameCount < 300) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setActiveAnimation(null);
      }
    };
    
    animate();
  }, []);

  // Handle button click
  const handleGreet = () => {
    if (name.trim()) {
      // Clear any existing animation first
      clearAnimation();
      
      // Set greeting
      setGreeting(`Hello ${name.trim()}`);
      
      // Randomly select animation (0: confetti, 1: party popper, 2: glowing burst)
      const animations = ['confetti', 'partyPopper', 'glowingBurst'];
      const randomIndex = Math.floor(Math.random() * 3);
      const selectedAnimation = animations[randomIndex];
      
      setAnimationKey(prev => prev + 1);
      setActiveAnimation(selectedAnimation);
    }
  };

  // Run animation when activeAnimation changes
  useEffect(() => {
    if (activeAnimation === 'confetti') {
      runConfettiAnimation();
    } else if (activeAnimation === 'partyPopper') {
      runPartyPopperAnimation();
    } else if (activeAnimation === 'glowingBurst') {
      runGlowingBurstAnimation();
    }
  }, [activeAnimation, runConfettiAnimation, runPartyPopperAnimation, runGlowingBurstAnimation]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearAnimation();
    };
  }, [clearAnimation]);

  return (
    <div className="app-container">
      <canvas ref={canvasRef} className="animation-canvas" />
      <div className="content">
        <div className="card">
          <h1 className="title">Welcome!</h1>
          <label htmlFor="nameInput" className="label">
            Enter Your Name
          </label>
          <input
            id="nameInput"
            type="text"
            className="input"
            placeholder="Type your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
          />
          <button className="greet-button" onClick={handleGreet}>
            Greet
          </button>
          {greeting && (
            <div className="greeting-message" key={animationKey}>
              {greeting}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
