import { useState, useEffect } from 'react';
import { AppUI } from './components';

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [theme, setTheme] = useState('dark');
  const [filter, setFilter] = useState('All');
  const [sent, setSent] = useState(false);
  const [animateSkills, setAnimateSkills] = useState(false);
  const [clientEmail, setClientEmail] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [paymentType, setPaymentType] = useState('NGN');

  useEffect(() => {
    if (activeTab === 'skills') {
      setAnimateSkills(false);
      const timer = setTimeout(() => setAnimateSkills(true), 100);
      return () => clearTimeout(timer);
    } else {
      setAnimateSkills(false);
    }
  }, [activeTab]);

  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => setSent(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [sent]);

  const payWithPaystack = async (email: string) => {
    if (!email) { alert('Please enter your email first'); return; }
    setLoadingPayment(true);
    try {
      const response = await fetch('https://portfolio-paystack-api.onrender.com/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, amount: 10000 * 100, reference: 'deposit_' + Date.now() }),
      });
      const result = await response.json();
      if (result.status === true && result.data?.authorization_url) {
        window.location.href = result.data.authorization_url;
      } else { alert('Payment initiation failed: ' + (result.message || 'Unknown error')); }
    } catch (error) { console.error('Error:', error); alert('Network error. Please try again.'); }
    finally { setLoadingPayment(false); }
  };

  const payWithFlutterwave = async (email: string, name: string, phone: string) => {
    if (!email || !name || !phone) { alert('Please fill email, name and phone for Flutterwave'); return; }
    setLoadingPayment(true);
    try {
      const response = await fetch('https://portfolio-paystack-api.onrender.com/pay/flutterwave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, amount: 150, name: name, phone: phone, reference: 'FLW_deposit_' + Date.now() }),
      });
      const result = await response.json();
      if (result.status === 'success' && result.data?.link) {
        window.location.href = result.data.link;
      } else { alert('Payment initiation failed: ' + (result.message || 'Unknown error')); }
    } catch (error) { console.error('Error:', error); alert('Network error. Please try again.'); }
    finally { setLoadingPayment(false); }
  };

  const data = {
    name: 'SUCCESS BROWNSON TECH', role: 'Fullstack Developer', location: 'Abia, Nigeria',
    email: 'successbrownson222@gmail.com', phone: '+234 912 596 9210',
    whatsapp: 'https://wa.me/2349125969210?text=Hi%20Success%20I%20saw%20your%20portfolio%20and%20I%20need%20a%20website',
    calendar: 'https://calendly.com/successbrownson222/new-meeting-1',
    github: 'https://github.com/successbrownson222-cloud',
    linkedin: 'https://www.linkedin.com/in/success-brownson-tech-290292418?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    resume: 'https://drive.google.com/file/d/1IwSg3fYrlcwhFqMtDga3a_WzEifLDG4_/view?usp=drivesdk',
    photo: 'https://files.catbox.moe/b84keh.jpg',
    about: 'Fullstack Developer with 6+ years building responsive web apps with React, JavaScript, Typescript, Node.js, Python, Php, Java Spring Boot. I build scalable products that solve real problems for businesses in Nigeria and globally.',
    skills: [
      { name: 'React.js', level: 80, category: 'Frontend' }, { name: 'Javascript', level: 85, category: 'Frontend' },
      { name: 'TypeScript', level: 80, category: 'Frontend' }, { name: 'Node.js', level: 90, category: 'Backend' },
      { name: 'Express.js', level: 80, category: 'Backend' }, { name: 'Python', level: 85, category: 'Backend' },
      { name: 'Php', level: 75, category: 'Backend' }, { name: 'Java Spring Boot', level: 69, category: 'Backend' },
      { name: 'PostgreSQL', level: 80, category: 'Database' }, { name: 'MongoDB', level: 85, category: 'Database' },
      { name: 'Docker', level: 75, category: 'DevOps' }, { name: 'Git', level: 92, category: 'DevOps' },
    ],
    projects: [
  // 1. HOSPITAL - ENTERPRISE
  { name: 'Enterprise Hospital OS', tech: 'React, Node.js, 3 Backends', category: 'Fullstack', desc: 'Enterprise hospital management system with patients, doctors, appointments, billing & lab. Fully functional - Live now.', link: 'https://enterprise-hospital-os-ne52.vercel.app/', featured: true },
  // 2. E-COMMERCE - FULLY FUNCTIONAL
  { name: 'Success Fits Shop - E-Commerce', tech: 'React, Node.js, Paystack', category: 'Fullstack', desc: 'Fully functional e-commerce store with cart, checkout, Paystack payment, admin dashboard & order tracking. Live now.', link: 'https://success-fits-shop.vercel.app/', featured: true },
  // 3. WEATHER APP - FULLY FUNCTIONAL
  { name: 'Lagos Weather App - Fullstack', tech: 'Python, FastAPI, JavaScript', category: 'Fullstack', desc: 'Fullstack weather app with CLI, FastAPI backend & clean frontend. Built without API keys using wttr.in. Live now.', link: 'https://lagos-weather-app.vercel.app/', featured: true },
  // YOUR OLD PROJECTS - KEEP THEM BELOW
  { name: 'Python Expense Tracker', tech: 'Python, CLI', category: 'Backend', desc: 'CLI expense tracker built with Python after Codeliber course. Tracks income/expenses, calculates N9300 balance with history log. Live on GitHub.', link: 'https://github.com/successbrownson222-cloud/expense-tracker', featured: false },
  { name: 'Spring Boot Banking API', tech: 'Java, Spring Boot, PostgreSQL', category: 'Backend', desc: 'Secure REST APIs for mobile banking app with JWT auth and transaction logs.', link: '#', featured: false },
  { name: 'Portfolio Dashboard', tech: 'React.js, Python, FastAPI', category: 'Fullstack', desc: 'Admin dashboard to manage content and view analytics with charts.', link: '#', featured: false },
],
    pricing: [
      { name: 'Starter Website', price: '₦450,000 / $350', features: ['5 Pages Responsive', 'Contact Form + WhatsApp', 'Basic SEO Setup', '1 Month Support', 'Delivery: 7 Days'], popular: false },
      { name: 'Business Website', price: '₦650,000 / $550', features: ['10 Pages Responsive', 'Blog + CMS', 'Paystack + Flutterwave Integration', 'Admin Dashboard', 'Advanced SEO + 3 Months Support'], popular: true },
      { name: 'E-commerce + Web App', price: '₦2,000,000 / $1,500', features: ['Unlimited Products', 'Payment + Inventory', 'Admin + Analytics', 'Custom Features', '6 Months Support'], popular: false },
    ],
    testimonials: [
      { name: "UNN Final Year Project", review: "Delivered a full-stack student portal with authentication. Project scored 92% and was used as a reference.", role: "Academic Project", rating: 5 },
      { name: "Local Business Website", review: "Built a responsive site for a family business. Now customers can view products and reach us on WhatsApp directly.", role: "Small Business", rating: 5 },
      { name: "This Portfolio", review: "Designed, built, and got indexed on Google in 24 hours. Clean, fast, and converts visitors to clients.", role: "Personal Project", rating: 5 }
    ],
    caseStudies: [
      { title: "E-commerce Store for Aba Fashion Brand", problem: "No online store. Losing customers to competitors.", solution: "Built full e-commerce site with Paystack and admin dashboard.", result: "₦1.2M in sales within 30 days of launch." },
      { title: "Corporate Website Redesign", problem: "Old website was slow and not mobile friendly.", solution: "Redesigned with modern UI, SEO optimized, and 3x faster load speed.", result: "300% increase in leads from Google search." }
    ],
    faq: [
      { q: "How long does it take to build a website?", a: "Landing pages: 3 days. Business websites: 7 days. E-commerce: 14 days." },
      { q: "Do you provide hosting and domain?", a: "Yes. I can set up everything for you or work with your existing provider." },
      { q: "What is your payment structure?", a: "50% upfront to start, 50% on delivery. Payment plans available for projects above ₦300k." },
      { q: "Do you offer after-launch support?", a: "Yes. All packages include 30 days of free support and bug fixes." }
    ]
  };

  const colors = {
    dark: { bg: '#000', card: '#111', text: '#fff', subtext: '#9ca3af', accent: '#22c55e', border: '#374151' },
    light: { bg: '#f9fafb', card: '#fff', text: '#111', subtext: '#4b5563', accent: '#16a34a', border: '#e5e7eb' },
  } as const;

  return (
    <AppUI
      data={data}
      colors={colors}
      theme={theme}
      setTheme={setTheme}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      filter={filter}
      setFilter={setFilter}
      sent={sent}
      setSent={setSent}
      animateSkills={animateSkills}
      clientEmail={clientEmail}
      setClientEmail={setClientEmail}
      clientName={clientName}
      setClientName={setClientName}
      clientPhone={clientPhone}
      setClientPhone={setClientPhone}
      loadingPayment={loadingPayment}
      paymentType={paymentType}
      setPaymentType={setPaymentType}
      payWithPaystack={payWithPaystack}
      payWithFlutterwave={payWithFlutterwave}
    />
  );
} 