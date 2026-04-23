import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Fingerprint, Mail, ShieldCheck } from "lucide-react";
import { UI } from "../uiTheme";

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [timeLeft, setTimeLeft] = useState(114);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationId = 0;

    const COLORS = ["#4d8dff", "#2563ff", "#93c5fd", "#bfdbfe", "#dbeafe"];

    const mouse = { x: -9999, y: -9999, radius: 170, active: false };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x = 0;
      y = 0;
      size = 0;
      color = "";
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
        this.size = Math.random() * 2.2 + 0.5;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.angle = Math.random() * Math.PI * 2;
        this.radius =
          Math.random() * Math.max(canvas.width, canvas.height) * 0.5 + 100;
        this.orbitSpeed =
          (Math.random() * 0.0018 + 0.0003) * (Math.random() > 0.5 ? 1 : -1);
        this.opacity = Math.random() * 0.6 + 0.2;
        this.opacityDirection = Math.random() > 0.5 ? 1 : -1;
        this.opacitySpeed = Math.random() * 0.008 + 0.003;
        this.glow = Math.random() * 12 + 8;
      }

      update() {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        this.angle += this.orbitSpeed;
        const orbitX = centerX + Math.cos(this.angle) * this.radius;
        const orbitY = centerY + Math.sin(this.angle) * this.radius;

        this.vx += (orbitX - this.x) * 0.004;
        this.vy += (orbitY - this.y) * 0.004;

        if (mouse.active) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            this.vx += Math.cos(angle) * force * 2.5;
            this.vy += Math.sin(angle) * force * 2.5;
          }
        }

        this.vx *= 0.93;
        this.vy *= 0.93;
        this.x += this.vx;
        this.y += this.vy;

        this.opacity += this.opacitySpeed * this.opacityDirection;
        if (this.opacity >= 0.85) this.opacityDirection = -1;
        if (this.opacity <= 0.15) this.opacityDirection = 1;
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
      const count = Math.max(
        380,
        Math.floor((canvas.width * canvas.height) / 3500),
      );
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

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      className={`${UI.pageBg} relative min-h-screen overflow-hidden w-full`}
    >
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Logo */}
      <div className="absolute top-10 left-10 z-20 flex items-center gap-4">
        <div className={UI.logoWrap}>
          <span className="text-4xl text-slate-900 font-semibold">E</span>
        </div>
        <h1 className="text-4xl text-slate-900 font-semibold tracking-tight">
          Elevate
        </h1>
      </div>
      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-xl"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-4">
            Secure Access
          </h2>
          <p className="text-slate-600 text-lg">
            Scan the unique code with the Elevate mobile app to sign in
            instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="mt-10 w-full max-w-md"
        >
          <div
            className={`${UI.panel} rounded-[28px] p-8 flex flex-col items-center`}
          >
            {/* QR Code Container */}
            <div className="relative p-4 bg-white/[0.08] rounded-[22px] border border-white/20 overflow-hidden mb-6">
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#4d8dff]" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#4d8dff]" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#4d8dff]" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#4d8dff]" />

              <motion.div
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4d8dff] to-transparent z-20"
              />

              <div
                className="relative bg-white p-3 rounded-xl shadow-inner"
              >
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=elevate-secure-login"
                  alt="QR Code"
                  className="w-56 h-56"
                />
              </div>
            </div>

            <div className="text-center space-y-4 w-full">
              <div className="flex items-center justify-center gap-2 text-[#2563ff] font-medium text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4d8dff] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4d8dff]"></span>
                </span>
                {timeLeft > 0 ? `Code expires in ${formatTime(timeLeft)}` : "Code expired"}
              </div>

              <button
                type="button"
                onClick={() => {
                  setTimeLeft(114);
                  onLogin();
                }}
                className={`w-full ${UI.buttonPrimary} flex items-center justify-center gap-2`}
              >
                Refresh QR Code
              </button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
