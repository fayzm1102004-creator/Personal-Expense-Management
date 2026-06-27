import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Wallet,
  PieChart,
  TrendingUp,
  Bell,
  ShieldCheck,
  Smartphone,
  Target,
  Zap,
  Menu,
  X,
  ArrowLeft,
  Send,
  ChevronUp,
  CheckCircle2,
  Star,
} from 'lucide-react';

/* ═══════════════════════════════════
   ANIMATED WRAPPER
   ═══════════════════════════════════ */
function FadeIn({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const dirs = { up: { y: 50 }, down: { y: -50 }, left: { x: 60 }, right: { x: -60 } };
  const initial = { opacity: 0, ...dirs[direction] };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : initial}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════
   NAVBAR
   ═══════════════════════════════════ */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'المميزات', href: '#features' },
    { label: 'لماذا نحن', href: '#benefits' },
    { label: 'تواصل معنا', href: '#contact' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 100,
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        background: scrolled
          ? 'rgba(255,255,255,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(1.8)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.04)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.04)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 76 }}>
          {/* Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: 'linear-gradient(135deg, #059669, #0d9488)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(5,150,105,0.3)',
              }}
            >
              <Wallet style={{ color: '#fff', width: 22, height: 22 }} />
            </div>
            <span style={{ fontWeight: 800, fontSize: 24, color: '#0f172a', fontFamily: 'Cairo' }}>
              محفظتي
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: 36 }}>
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  textDecoration: 'none',
                  color: '#475569',
                  fontWeight: 600,
                  fontSize: 15,
                  transition: 'color 0.3s',
                  fontFamily: 'Cairo',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#059669')}
                onMouseLeave={(e) => (e.target.style.color = '#475569')}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              style={{
                textDecoration: 'none',
                background: 'linear-gradient(135deg, #059669, #0d9488)',
                color: '#fff',
                padding: '10px 28px',
                borderRadius: 50,
                fontWeight: 700,
                fontSize: 14,
                fontFamily: 'Cairo',
                boxShadow: '0 4px 20px rgba(5,150,105,0.35)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 30px rgba(5,150,105,0.45)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 20px rgba(5,150,105,0.35)';
              }}
            >
              ابدأ مجاناً
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#334155', padding: 4 }}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden"
            style={{
              background: 'rgba(255,255,255,0.98)',
              backdropFilter: 'blur(20px)',
              borderTop: '1px solid #f1f5f9',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '12px 20px 20px' }}>
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: 'block',
                    padding: '14px 16px',
                    color: '#334155',
                    fontWeight: 600,
                    fontSize: 15,
                    textDecoration: 'none',
                    borderRadius: 12,
                    transition: 'background 0.2s',
                    fontFamily: 'Cairo',
                  }}
                  onMouseEnter={(e) => (e.target.style.background = '#f0fdf4')}
                  onMouseLeave={(e) => (e.target.style.background = 'transparent')}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  marginTop: 8,
                  background: 'linear-gradient(135deg, #059669, #0d9488)',
                  color: '#fff',
                  padding: '14px',
                  borderRadius: 14,
                  fontWeight: 700,
                  textDecoration: 'none',
                  fontFamily: 'Cairo',
                }}
              >
                ابدأ مجاناً
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ═══════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════ */
function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        paddingTop: 140,
        paddingBottom: 100,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #f0fdf4 0%, #fafbfc 60%)',
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position: 'absolute', top: -200, right: -150, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -100, left: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,148,136,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 60, alignItems: 'center' }} className="lg:!grid-cols-2">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 20px',
                borderRadius: 50,
                background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                border: '1px solid #a7f3d0',
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#10b981',
                  boxShadow: '0 0 0 4px rgba(16,185,129,0.2)',
                }}
              />
              <span style={{ color: '#047857', fontWeight: 700, fontSize: 13, fontFamily: 'Cairo' }}>
                ✨ مجاني بالكامل — ابدأ الآن
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                fontWeight: 900,
                color: '#0f172a',
                lineHeight: 1.2,
                marginBottom: 24,
                fontFamily: 'Cairo',
              }}
            >
              تحكم في مصروفاتك
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #059669, #0d9488, #14b8a6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                بسهولة وذكاء
              </span>
            </h1>

            <p
              style={{
                fontSize: 18,
                color: '#64748b',
                lineHeight: 1.8,
                marginBottom: 40,
                maxWidth: 540,
                fontFamily: 'Cairo',
              }}
            >
              تطبيق يساعدك على تتبع الدخل والمصروفات، إدارة الميزانية، والحصول على تقارير مالية مبسطة تساعدك على اتخاذ قرارات أفضل.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
              <a
                href="#contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'linear-gradient(135deg, #059669, #0d9488)',
                  color: '#fff',
                  padding: '16px 36px',
                  borderRadius: 18,
                  fontWeight: 700,
                  fontSize: 17,
                  textDecoration: 'none',
                  fontFamily: 'Cairo',
                  boxShadow: '0 8px 30px rgba(5,150,105,0.3), 0 2px 4px rgba(5,150,105,0.2)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 14px 40px rgba(5,150,105,0.4), 0 4px 8px rgba(5,150,105,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(5,150,105,0.3), 0 2px 4px rgba(5,150,105,0.2)';
                }}
              >
                جرب التطبيق الآن
                <ArrowLeft size={18} />
              </a>
              <a
                href="#features"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  background: '#fff',
                  color: '#334155',
                  padding: '16px 36px',
                  borderRadius: 18,
                  fontWeight: 700,
                  fontSize: 17,
                  textDecoration: 'none',
                  fontFamily: 'Cairo',
                  border: '2px solid #e2e8f0',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#059669';
                  e.currentTarget.style.color = '#059669';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.color = '#334155';
                }}
              >
                اكتشف المميزات
              </a>
            </div>

            {/* Social Proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ display: 'flex' }}>
                {[12, 15, 22, 33, 45].map((id, idx) => (
                  <img
                    key={id}
                    src={`https://i.pravatar.cc/80?img=${id}`}
                    alt=""
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      border: '3px solid #fff',
                      marginRight: idx > 0 ? -10 : 0,
                      objectFit: 'cover',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    }}
                  />
                ))}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 2, marginBottom: 2 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <span style={{ color: '#64748b', fontSize: 13, fontWeight: 600, fontFamily: 'Cairo' }}>
                  أكثر من <strong style={{ color: '#059669' }}>10,000</strong> مستخدم سعيد
                </span>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative' }}
            className="hidden lg:block"
          >
            <div
              style={{
                background: '#fff',
                borderRadius: 28,
                padding: 32,
                boxShadow: '0 25px 60px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)',
                border: '1px solid #f1f5f9',
                position: 'relative',
              }}
            >
              {/* Header Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                <div>
                  <p style={{ fontSize: 13, color: '#94a3b8', fontWeight: 600, marginBottom: 4, fontFamily: 'Cairo' }}>إجمالي الرصيد</p>
                  <h3 style={{ fontSize: 32, fontWeight: 900, color: '#0f172a', fontFamily: 'Cairo' }} dir="ltr">
                    12,450 <span style={{ fontSize: 16, color: '#94a3b8' }}>SAR</span>
                  </h3>
                </div>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Wallet style={{ color: '#059669', width: 24, height: 24 }} />
                </div>
              </div>

              {/* Stats Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 28 }}>
                <div
                  style={{
                    background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                    borderRadius: 20,
                    padding: '18px 20px',
                    border: '1px solid #a7f3d0',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <TrendingUp size={15} style={{ color: '#059669' }} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#059669', fontFamily: 'Cairo' }}>الدخل</span>
                  </div>
                  <p style={{ fontSize: 20, fontWeight: 800, color: '#065f46', fontFamily: 'Cairo' }} dir="ltr">15,000 SAR</p>
                </div>
                <div
                  style={{
                    background: 'linear-gradient(135deg, #fef2f2, #fecaca)',
                    borderRadius: 20,
                    padding: '18px 20px',
                    border: '1px solid #fca5a5',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <TrendingUp size={15} style={{ color: '#dc2626', transform: 'rotate(180deg)' }} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#dc2626', fontFamily: 'Cairo' }}>المصروفات</span>
                  </div>
                  <p style={{ fontSize: 20, fontWeight: 800, color: '#991b1b', fontFamily: 'Cairo' }} dir="ltr">2,550 SAR</p>
                </div>
              </div>

              {/* Transactions */}
              <p style={{ fontSize: 13, fontWeight: 800, color: '#334155', marginBottom: 14, fontFamily: 'Cairo' }}>أحدث المعاملات</p>
              {[
                { name: 'سوبر ماركت', amount: '- 450 SAR', icon: '🛒', bg: '#fff7ed', positive: false },
                { name: 'الراتب الشهري', amount: '+ 15,000 SAR', icon: '💰', bg: '#ecfdf5', positive: true },
                { name: 'فاتورة الكهرباء', amount: '- 200 SAR', icon: '⚡', bg: '#eff6ff', positive: false },
              ].map((tx, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: 16,
                    marginBottom: 6,
                    transition: 'background 0.2s',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 14,
                        background: tx.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                      }}
                    >
                      {tx.icon}
                    </div>
                    <span style={{ fontWeight: 700, color: '#334155', fontSize: 14, fontFamily: 'Cairo' }}>{tx.name}</span>
                  </div>
                  <span
                    dir="ltr"
                    style={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: tx.positive ? '#059669' : '#475569',
                      fontFamily: 'Cairo',
                    }}
                  >
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>

            {/* Floating badge — Goal */}
            <div
              className="animate-float"
              style={{
                position: 'absolute',
                top: -24,
                left: -30,
                background: '#fff',
                padding: '14px 18px',
                borderRadius: 20,
                boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
                border: '1px solid #f1f5f9',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #059669, #10b981)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Target size={18} color="#fff" />
              </div>
              <div>
                <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, fontFamily: 'Cairo' }}>هدف الادخار</p>
                <p style={{ fontSize: 13, fontWeight: 800, color: '#0f172a', fontFamily: 'Cairo' }}>تم تحقيق 80% 🎉</p>
              </div>
            </div>

            {/* Floating badge — Alert */}
            <div
              className="animate-float-delayed"
              style={{
                position: 'absolute',
                bottom: 40,
                right: -24,
                background: '#fff',
                padding: '12px 20px',
                borderRadius: 18,
                boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
                border: '1px solid #f1f5f9',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: '#fffbeb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bell size={16} color="#f59e0b" />
              </div>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#334155', fontFamily: 'Cairo' }}>تنبيه: اقتربت من حد الميزانية</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════
   FEATURES SECTION
   ═══════════════════════════════════ */
function Features() {
  const features = [
    {
      icon: <Wallet size={26} />,
      title: 'تسجيل المصروفات اليومية',
      desc: 'أضف مصروفاتك بسهولة مع تصنيفات ذكية تساعدك على معرفة أين تذهب أموالك.',
      gradient: 'linear-gradient(135deg, #059669, #10b981)',
      shadow: 'rgba(5,150,105,0.3)',
    },
    {
      icon: <TrendingUp size={26} />,
      title: 'متابعة الدخل الشهري',
      desc: 'تتبع جميع مصادر دخلك في مكان واحد وراقب نمو ثروتك بمرور الوقت.',
      gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)',
      shadow: 'rgba(59,130,246,0.3)',
    },
    {
      icon: <PieChart size={26} />,
      title: 'تقارير ورسوم بيانية',
      desc: 'رسوم بيانية تفاعلية وتقارير مفصلة تلخص وضعك المالي في لمحة واحدة.',
      gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
      shadow: 'rgba(139,92,246,0.3)',
    },
    {
      icon: <Bell size={26} />,
      title: 'تنبيهات للميزانية',
      desc: 'إشعارات ذكية عند اقترابك من حد الميزانية لتبقى دائماً في المسار الصحيح.',
      gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
      shadow: 'rgba(245,158,11,0.3)',
    },
  ];

  return (
    <section
      id="features"
      style={{
        padding: '100px 0',
        background: '#fff',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <FadeIn>
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 60px' }}>
            <span
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                color: '#047857',
                fontWeight: 700,
                fontSize: 13,
                padding: '8px 22px',
                borderRadius: 50,
                border: '1px solid #a7f3d0',
                marginBottom: 18,
                fontFamily: 'Cairo',
              }}
            >
              المميزات الرئيسية
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, color: '#0f172a', marginBottom: 16, fontFamily: 'Cairo', lineHeight: 1.3 }}>
              كل ما تحتاجه لإدارة أموالك
            </h2>
            <p style={{ fontSize: 17, color: '#64748b', lineHeight: 1.8, fontFamily: 'Cairo' }}>
              أدوات بسيطة وقوية صممت لتمنحك رؤية واضحة لحياتك المالية
            </p>
          </div>
        </FadeIn>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}
        >
          {features.map((f, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div
                style={{
                  background: '#fff',
                  borderRadius: 24,
                  padding: 36,
                  border: '1px solid #f1f5f9',
                  transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  cursor: 'default',
                  height: '100%',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = `0 20px 50px ${f.shadow}20, 0 8px 20px rgba(0,0,0,0.04)`;
                  e.currentTarget.style.borderColor = 'transparent';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = '#f1f5f9';
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 18,
                    background: f.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    marginBottom: 24,
                    boxShadow: `0 8px 24px ${f.shadow}`,
                  }}
                >
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#0f172a', marginBottom: 12, fontFamily: 'Cairo' }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.8, fontFamily: 'Cairo' }}>
                  {f.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════
   BENEFITS SECTION
   ═══════════════════════════════════ */
function Benefits() {
  const benefits = [
    { icon: <Smartphone size={22} />, title: 'واجهة سهلة الاستخدام', desc: 'تصميم بسيط وواضح يجعل إدارة أموالك تجربة ممتعة بدون أي تعقيد.' },
    { icon: <ShieldCheck size={22} />, title: 'تنظيم أفضل للأموال', desc: 'صنّف نفقاتك تلقائياً واحصل على صورة واضحة لعاداتك المالية اليومية.' },
    { icon: <Target size={22} />, title: 'متابعة الأهداف المالية', desc: 'حدد أهدافك للادخار وتابع تقدمك نحو تحقيقها خطوة بخطوة.' },
    { icon: <Zap size={22} />, title: 'تقارير فورية', desc: 'ملخص مالي لحظي لأدائك المالي في أي وقت وأي مكان تريده.' },
  ];

  return (
    <section
      id="benefits"
      style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, #fafbfc 0%, #f0fdf4 50%, #fafbfc 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 60, alignItems: 'center' }} className="lg:!grid-cols-2">
          {/* Text */}
          <FadeIn direction="right">
            <span
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                color: '#047857',
                fontWeight: 700,
                fontSize: 13,
                padding: '8px 22px',
                borderRadius: 50,
                border: '1px solid #a7f3d0',
                marginBottom: 18,
                fontFamily: 'Cairo',
              }}
            >
              لماذا محفظتي؟
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, color: '#0f172a', lineHeight: 1.3, marginBottom: 20, fontFamily: 'Cairo' }}>
              نساعدك في طريقك
              <br />
              <span style={{ color: '#059669' }}>نحو الحرية المالية</span>
            </h2>
            <p style={{ fontSize: 17, color: '#64748b', lineHeight: 1.8, marginBottom: 40, fontFamily: 'Cairo' }}>
              صممنا تطبيقنا ليكون بسيطاً وقوياً حتى تتمكن من التركيز على تحقيق أهدافك.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {benefits.map((b, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 16,
                      padding: '18px 20px',
                      borderRadius: 20,
                      transition: 'all 0.3s ease',
                      cursor: 'default',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#fff';
                      e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.06)';
                      e.currentTarget.querySelector('.benefit-icon').style.background = 'linear-gradient(135deg, #059669, #10b981)';
                      e.currentTarget.querySelector('.benefit-icon').style.color = '#fff';
                      e.currentTarget.querySelector('.benefit-icon').style.boxShadow = '0 6px 20px rgba(5,150,105,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.querySelector('.benefit-icon').style.background = '#ecfdf5';
                      e.currentTarget.querySelector('.benefit-icon').style.color = '#059669';
                      e.currentTarget.querySelector('.benefit-icon').style.boxShadow = 'none';
                    }}
                  >
                    <div
                      className="benefit-icon"
                      style={{
                        flexShrink: 0,
                        width: 50,
                        height: 50,
                        borderRadius: 16,
                        background: '#ecfdf5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#059669',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {b.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', marginBottom: 4, fontFamily: 'Cairo' }}>
                        {b.title}
                      </h4>
                      <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, fontFamily: 'Cairo' }}>{b.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>

          {/* Visual Card */}
          <FadeIn direction="left" delay={0.2} className="hidden lg:block">
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  aspectRatio: '4/4.5',
                  borderRadius: 40,
                  background: 'linear-gradient(160deg, #ecfdf5, #d1fae5, #f0fdf4)',
                  border: '1px solid #a7f3d0',
                  padding: 40,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 24,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Decorative circles */}
                <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(5,150,105,0.08)' }} />
                <div style={{ position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(13,148,136,0.06)' }} />

                {/* Card 1 */}
                <div
                  className="animate-float"
                  style={{
                    background: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(12px)',
                    padding: '24px 28px',
                    borderRadius: 24,
                    boxShadow: '0 16px 48px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(255,255,255,0.8)',
                    width: '100%',
                    maxWidth: 300,
                    transform: 'rotate(-2deg)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <span style={{ background: '#ecfdf5', color: '#059669', fontWeight: 700, fontSize: 12, padding: '5px 14px', borderRadius: 50, fontFamily: 'Cairo' }}>
                      هدف الادخار
                    </span>
                    <Target size={18} style={{ color: '#059669' }} />
                  </div>
                  <h5 style={{ fontWeight: 800, color: '#0f172a', fontSize: 16, marginBottom: 12, fontFamily: 'Cairo' }}>
                    شراء سيارة جديدة
                  </h5>
                  <div style={{ width: '100%', height: 8, background: '#e2e8f0', borderRadius: 50, overflow: 'hidden' }}>
                    <div style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg, #059669, #10b981)', borderRadius: 50 }} />
                  </div>
                  <p style={{ color: '#94a3b8', fontSize: 12, marginTop: 8, fontWeight: 600, fontFamily: 'Cairo' }}>65% مكتمل</p>
                </div>

                {/* Card 2 */}
                <div
                  className="animate-float-delayed"
                  style={{
                    background: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(12px)',
                    padding: '18px 22px',
                    borderRadius: 22,
                    boxShadow: '0 16px 48px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(255,255,255,0.8)',
                    width: '100%',
                    maxWidth: 280,
                    transform: 'rotate(2deg)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: 14, background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                      ☕
                    </div>
                    <div style={{ flex: 1 }}>
                      <h5 style={{ fontWeight: 700, color: '#0f172a', fontSize: 14, fontFamily: 'Cairo' }}>قهوة الصباح</h5>
                      <p style={{ color: '#94a3b8', fontSize: 12, fontFamily: 'Cairo' }}>اليوم 8:30 ص</p>
                    </div>
                    <span style={{ fontWeight: 800, color: '#475569', fontSize: 14, fontFamily: 'Cairo' }} dir="ltr">-25 SAR</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════
   CONTACT SECTION
   ═══════════════════════════════════ */
function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: '16px 20px',
    background: '#f8fafc',
    border: '2px solid #e2e8f0',
    borderRadius: 16,
    fontSize: 15,
    fontWeight: 500,
    color: '#1e293b',
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'Cairo',
  };

  const handleFocus = (e) => {
    e.target.style.borderColor = '#059669';
    e.target.style.background = '#fff';
    e.target.style.boxShadow = '0 0 0 4px rgba(5,150,105,0.1)';
  };
  const handleBlur = (e) => {
    e.target.style.borderColor = '#e2e8f0';
    e.target.style.background = '#f8fafc';
    e.target.style.boxShadow = 'none';
  };

  return (
    <section id="contact" style={{ padding: '100px 0', background: '#fff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <FadeIn>
          <div
            style={{
              background: 'linear-gradient(160deg, #fafbfc, #f0fdf4)',
              borderRadius: 32,
              padding: 'clamp(32px, 5vw, 64px)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.04)',
              border: '1px solid #e2e8f0',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 60 }} className="lg:!grid-cols-2">
              {/* Right — Info */}
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                    color: '#047857',
                    fontWeight: 700,
                    fontSize: 13,
                    padding: '8px 22px',
                    borderRadius: 50,
                    border: '1px solid #a7f3d0',
                    marginBottom: 18,
                    fontFamily: 'Cairo',
                  }}
                >
                  تواصل معنا
                </span>
                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 900, color: '#0f172a', lineHeight: 1.3, marginBottom: 16, fontFamily: 'Cairo' }}>
                  هل لديك سؤال؟
                  <br />
                  <span style={{ color: '#059669' }}>يسعدنا مساعدتك</span>
                </h2>
                <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.8, marginBottom: 36, fontFamily: 'Cairo' }}>
                  فريقنا متاح دائماً للإجابة على أسئلتك ومساعدتك في تحقيق أقصى استفادة.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {[
                    { icon: '✉️', text: 'fayez@gmail.com' },
                    { icon: '📱', text: '01117636138' },
                    { icon: '📍', text: 'Egypt / Qena' },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div
                        style={{
                          width: 46,
                          height: 46,
                          borderRadius: 14,
                          background: '#ecfdf5',
                          border: '1px solid #a7f3d0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 18,
                        }}
                      >
                        {item.icon}
                      </div>
                      <span style={{ fontWeight: 600, color: '#475569', fontSize: 15, fontFamily: 'Cairo' }} dir="ltr">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Left — Form */}
              <div>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#334155', marginBottom: 8, fontFamily: 'Cairo' }}>
                      الاسم
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="أدخل اسمك الكامل"
                      style={inputStyle}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#334155', marginBottom: 8, fontFamily: 'Cairo' }}>
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="example@email.com"
                      style={inputStyle}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#334155', marginBottom: 8, fontFamily: 'Cairo' }}>
                      الرسالة
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="اكتب رسالتك هنا..."
                      style={{ ...inputStyle, resize: 'none' }}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 10,
                      background: submitted
                        ? 'linear-gradient(135deg, #10b981, #34d399)'
                        : 'linear-gradient(135deg, #059669, #0d9488)',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 17,
                      padding: '16px',
                      borderRadius: 16,
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'Cairo',
                      boxShadow: '0 8px 24px rgba(5,150,105,0.3)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      if (!submitted) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 12px 32px rgba(5,150,105,0.4)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(5,150,105,0.3)';
                    }}
                  >
                    {submitted ? (
                      <>
                        <CheckCircle2 size={20} />
                        تم الإرسال بنجاح!
                      </>
                    ) : (
                      <>
                        إرسال الرسالة
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════
   FOOTER
   ═══════════════════════════════════ */
function Footer() {
  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #0f172a, #0b1120)',
        color: '#94a3b8',
        padding: '60px 0 30px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #059669, #10b981)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Wallet size={20} color="#fff" />
              </div>
              <span style={{ fontWeight: 800, fontSize: 20, color: '#fff', fontFamily: 'Cairo' }}>محفظتي</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: '#64748b', maxWidth: 260, fontFamily: 'Cairo' }}>
              تطبيقك الذكي لإدارة المصروفات الشخصية وتحقيق أهدافك المالية.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 15, marginBottom: 16, fontFamily: 'Cairo' }}>روابط سريعة</h4>
            {['الرئيسية', 'المميزات', 'الفوائد', 'تواصل معنا'].map((item) => (
              <a
                key={item}
                href={`#${item === 'الرئيسية' ? 'home' : item === 'المميزات' ? 'features' : item === 'الفوائد' ? 'benefits' : 'contact'}`}
                style={{
                  display: 'block',
                  color: '#64748b',
                  textDecoration: 'none',
                  fontSize: 14,
                  fontWeight: 500,
                  marginBottom: 10,
                  transition: 'color 0.3s',
                  fontFamily: 'Cairo',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#34d399')}
                onMouseLeave={(e) => (e.target.style.color = '#64748b')}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Support */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 15, marginBottom: 16, fontFamily: 'Cairo' }}>الدعم</h4>
            {['الأسئلة الشائعة', 'سياسة الخصوصية', 'شروط الاستخدام', 'مركز المساعدة'].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  display: 'block',
                  color: '#64748b',
                  textDecoration: 'none',
                  fontSize: 14,
                  fontWeight: 500,
                  marginBottom: 10,
                  transition: 'color 0.3s',
                  fontFamily: 'Cairo',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#34d399')}
                onMouseLeave={(e) => (e.target.style.color = '#64748b')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #1e293b',
            paddingTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <p style={{ fontSize: 13, color: '#475569', fontFamily: 'Cairo' }}>
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} محفظتي
          </p>
          <a
            href="#home"
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: '#1e293b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#64748b',
              textDecoration: 'none',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#059669';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#1e293b';
              e.currentTarget.style.color = '#64748b';
            }}
          >
            <ChevronUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════
   MAIN APP
   ═══════════════════════════════════ */
export default function ExpenseManagementLanding() {
  return (
    <div dir="rtl" style={{ minHeight: '100vh', fontFamily: 'Cairo, sans-serif' }}>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Benefits />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
