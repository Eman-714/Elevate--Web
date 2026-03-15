import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Fingerprint, Mail, ShieldCheck } from 'lucide-react';
import { UI } from '../uiTheme';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationId = 0;

    const COLORS = [
      '#ffffff',
      '#f8fafc',
      '#dbeafe',
      '#bfdbfe',
      '#93c5fd',
      '#c7d2fe',
    ];

    const mouse = {
      x: -9999,
      y: -9999,
      radius: 170,
      active: false,
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x = 0;
      y = 0;
      size = 0;
      color = '';
      angle = 0;
      radius = 0;
      orbitSpeed = 0;
      vx = 0;
      vy = 0;
      opacity = 0;
      opacityDirection = 1;
      opacitySpeed = 0;
      glow = 0;

      constructor() {
        this.init();
      }

      init() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.2 + 0.4;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.angle = Math.random() * Math.PI * 2;
        this.radius = Math.random() * Math.max(canvas.width, canvas.height) * 0.55 + 80;
        this.orbitSpeed =
          (Math.random() * 0.0015 + 0.00025) * (Math.random() > 0.5 ? 1 : -1);
        this.opacity = Math.random() * 0.7 + 0.15;
        this.opacityDirection = Math.random() > 0.5 ? 1 : -1;
        this.opacitySpeed = Math.random() * 0.008 + 0.002;
        this.glow = Math.random() * 10 + 6;
      }

      update() {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        this.angle += this.orbitSpeed;

        const orbitX = centerX + Math.cos(this.angle) * this.radius;
        const orbitY = centerY + Math.sin(this.angle) * this.radius;

        const orbitDX = orbitX - this.x;
        const orbitDY = orbitY - this.y;

        this.vx += orbitDX * 0.0045;
        this.vy += orbitDY * 0.0045;

        if (mouse.active) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const angle = Math.atan2(dy, dx);

            this.vx += Math.cos(angle) * force * 2.2;
            this.vy += Math.sin(angle) * force * 2.2;
          }
        }

        this.vx *= 0.94;
        this.vy *= 0.94;

        this.x += this.vx;
        this.y += this.vy;

        this.opacity += this.opacitySpeed * this.opacityDirection;

        if (this.opacity >= 0.95) {
          this.opacity = 0.95;
          this.opacityDirection = -1;
        } else if (this.opacity <= 0.12) {
          this.opacity = 0.12;
          this.opacityDirection = 1;
        }
      }

      draw() {
        ctx.save();

        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = this.glow;
        ctx.shadowColor = this.color;
        ctx.fill();

        ctx.restore();
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.max(450, Math.floor((canvas.width * canvas.height) / 3000));
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <div className="absolute top-10 left-10 z-10 flex items-center gap-4">
        <div className={UI.logoWrap}>
          <span className="text-white text-[28px] font-bold leading-none">E</span>
        </div>
        <h1 className={UI.brandText}>Elevate</h1>
      </div>

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-xl"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Secure Access
          </h2>
          <p className="text-slate-300 text-lg">
            Scan the unique code with the Elevate mobile app to sign in instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-10 w-full max-w-md"
        >
          <div className={`${UI.panel} rounded-[28px] p-8 flex flex-col items-center`}>
            <div className="relative p-4 bg-white/[0.04] rounded-[22px] border border-white/10 overflow-hidden mb-6">
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#4d8dff]" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#4d8dff]" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#4d8dff]" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#4d8dff]" />

              <motion.div
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#6fa1ff] to-transparent z-20"
              />

              <div
                className="relative bg-white p-2 rounded-md shadow-inner cursor-pointer"
                onClick={onLogin}
              >
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=elevate-secure-login"
                  alt="QR Code"
                  className="w-56 h-56 mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="text-center space-y-4 w-full">
              <div className="flex items-center justify-center gap-2 text-[#75a3ff] font-medium text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4d8dff] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4d8dff]"></span>
                </span>
                Code expires in 01:54
              </div>

              <button
                onClick={onLogin}
                className={`w-full ${UI.buttonGhost} flex items-center justify-center gap-2`}
              >
                Refresh QR Code
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-4 w-full max-w-xs">
            <div className="h-px bg-white/10 flex-1"></div>
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-[0.18em]">
              Or login with
            </span>
            <div className="h-px bg-white/10 flex-1"></div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onLogin}
              className={`${UI.buttonGhost} flex items-center gap-3 px-6`}
            >
              <Fingerprint className="text-[#75a3ff] w-5 h-5" />
              <span className="text-sm font-medium">SSO</span>
            </button>

            <button
              onClick={onLogin}
              className={`${UI.buttonGhost} flex items-center gap-3 px-6`}
            >
              <Mail className="text-[#75a3ff] w-5 h-5" />
              <span className="text-sm font-medium">Email</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 absolute bottom-0 left-0 right-0 p-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs border-t border-white/5 bg-black/10 backdrop-blur-sm">
        <div className="flex gap-6">
          <a className="hover:text-slate-200 transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-slate-200 transition-colors" href="#">
            Terms of Service
          </a>
          <a className="hover:text-slate-200 transition-colors" href="#">
            Security
          </a>
        </div>

        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          <span>End-to-end encrypted connection</span>
        </div>

        <p>© 2026 Elevate Inc.</p>
      </footer>
    </div>
  );
}