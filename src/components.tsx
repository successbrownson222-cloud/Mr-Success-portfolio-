// src/components.tsx - ALL HTML & CSS IS HERE
import { useState } from "react";

// --- NAV DATA WITH UNIQUE DESCRIPTIONS ---
const NAV_ITEMS = [
  { id: "about", icon: "👨‍💻", title: "About", shortDesc: "Who I am & what I do", longDesc: "Fullstack Developer with 5+ years building responsive web apps. I build scalable products that solve real problems.", buttonText: "View About Me" },
  { id: "skills", icon: "⚡", title: "Skills", shortDesc: "My tech stack & expertise", longDesc: "React, JavaScript, TypeScript, Node.js, Python, Php, Java Spring Boot, PostgreSQL, MongoDB, Docker & Git.", buttonText: "Explore Skills" },
  { id: "projects", icon: "🚀", title: "Projects", shortDesc: "Featured & real products", longDesc: "3 Live Projects: Enterprise Hospital OS, Success Fits Shop E-Commerce & Lagos Weather App. Click to open live demos.", buttonText: "View Projects" },
  { id: "pricing", icon: "💰", title: "Pricing", shortDesc: "Transparent packages", longDesc: "Starter ₦250k, Business ₦550k, E-commerce ₦1.2M. 50% deposit to start. No hidden charges.", buttonText: "See Pricing" },
  { id: "testimonials", icon: "⭐", title: "Testimonials", shortDesc: "What people say", longDesc: "UNN Final Year Project scored 92%, Local Business Website, and this Portfolio indexed on Google in 24 hours.", buttonText: "Read Reviews" },
  { id: "cases", icon: "📚", title: "Cases", shortDesc: "Case studies & results", longDesc: "Aba Fashion Brand: ₦1.2M in 30 days. Corporate Redesign: 300% increase in leads.", buttonText: "View Cases" },
  { id: "faq", icon: "❓", title: "Faq", shortDesc: "Common questions", longDesc: "How long? Hosting & domain? Payment structure? After-launch support? Find answers here.", buttonText: "Open FAQ" },
  { id: "blog", icon: "📝", title: "Blog", shortDesc: "Tutorials & insights", longDesc: "Debugging a Vercel Build Failure - How a single typo caused a failed deployment.", buttonText: "Read Blog" },
  { id: "contact", icon: "📩", title: "Contact", shortDesc: "Let's build together", longDesc: "Pay 50% deposit to get started. Paystack NGN or Flutterwave USD. Reply within 2 hours.", buttonText: "Contact Me" },
];

// --- NAV CARD - SEPARATE COMPONENT SO HOOKS WORK ---
function NavCard({ item, activeTab, setActiveTab, c, theme }: any) {
  const [open, setOpen] = useState(false);
  const isActive = activeTab === item.id;
  return (
    <div onClick={() => { setOpen(!open); setActiveTab(item.id); }} style={{ border: `1px solid ${isActive ? c.accent : c.border}`, backgroundColor: c.card, borderRadius: '16px', padding: '14px', cursor: 'pointer', transition: 'all 0.3s', transform: open ? 'translateY(-2px)' : 'none', boxShadow: open ? `0 0 20px ${c.accent}33` : 'none' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: c.bg, border: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>{item.icon}</div>
        <div style={{ flex: 1 }}><div style={{ color: c.text, fontWeight: 'bold', fontSize: '15px', textTransform: 'capitalize' }}>{item.title}</div><div style={{ color: c.subtext, fontSize: '12px' }}>{item.shortDesc}</div></div>
        <span style={{ color: isActive ? c.accent : c.subtext, fontSize: '11px', transform: open ? 'rotate(180deg)' : 'none', transition: '0.3s' }}>▼</span>
      </div>
      <div style={{ maxHeight: open ? '300px' : '0', opacity: open ? 1 : 0, overflow: 'hidden', transition: 'all 0.35s ease' }}>
        <p style={{ margin: '14px 0 0', paddingTop: '14px', borderTop: `1px solid ${c.border}`, color: c.subtext, fontSize: '13px', lineHeight: '1.6' }}>{item.longDesc}</p>
        <div style={{ width: '100%', marginTop: '12px', padding: '11px', backgroundColor: c.accent, color: theme === 'dark' ? 'black' : 'white', borderRadius: '12px', fontWeight: 'bold', textAlign: 'center' }}>{item.buttonText} →</div>
      </div>
    </div>
  );
}

export function AppUI(props: any) {
  const { data, colors, theme, setTheme, activeTab, setActiveTab, filter, setFilter, sent, setSent, animateSkills, clientEmail, setClientEmail, clientName, setClientName, clientPhone, setClientPhone, loadingPayment, paymentType, setPaymentType, payWithPaystack, payWithFlutterwave } = props;
  const c = colors[theme as keyof typeof colors];
  const categories = ['All', ...new Set(data.projects.map((p: any) => p.category))];
  const filteredProjects = filter === 'All' ? data.projects : data.projects.filter((p: any) => p.category === filter);

  const StarRating = ({ rating = 5 }: any) => (
    <div style={{ color: '#fbbf24', fontSize: '20px', marginBottom: '8px' }}>
      {[...Array(5)].map((_, i) => <span key={i}>{i < rating ? '★' : '☆'}</span>)}
    </div>
  );

  return (
    <div style={{ backgroundColor: c.bg, color: c.text, minHeight: '100vh', fontFamily: 'system-ui, sans-serif', transition: 'all 0.3s' }}>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} style={{ position: 'fixed', top: '20px', right: '20px', backgroundColor: c.accent, color: theme === 'dark' ? 'black' : 'white', border: 'none', padding: '10px 16px', borderRadius: '50px', cursor: 'pointer', fontWeight: 'bold', zIndex: 100 }}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
        <header style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '40px' }}>
          <img src={data.photo} alt={data.name} style={{ width: '160px', height: '160px', borderRadius: '50%', border: `4px solid ${c.accent}`, objectFit: 'cover', marginBottom: '20px' }} />
          <h1 style={{ color: c.accent, fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 'bold', margin: 0, lineHeight: '1.2' }}>{data.name}</h1>
          <p style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', color: c.subtext, marginTop: '10px' }}>{data.role}</p>
          <p style={{ color: c.subtext, marginBottom: '24px' }}>{data.location}</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', maxWidth: '600px', margin: '0 auto' }}>
            <a href={data.github} target="_blank" rel="noopener noreferrer" style={{ padding: '12px 24px', backgroundColor: c.card, color: c.text, border: `1px solid ${c.border}`, borderRadius: '12px', textDecoration: 'none', fontWeight: '600' }}>💻 GitHub</a>
            <a href={data.linkedin} target="_blank" rel="noopener noreferrer" style={{ padding: '12px 24px', backgroundColor: c.card, color: c.text, border: `1px solid ${c.border}`, borderRadius: '12px', textDecoration: 'none', fontWeight: '600' }}>💼 LinkedIn</a>
            <a href={`mailto:${data.email}`} style={{ padding: '12px 24px', backgroundColor: c.card, color: c.text, border: `1px solid ${c.border}`, borderRadius: '12px', textDecoration: 'none', fontWeight: '600' }}>📧 Email</a>
            <a href={data.resume} target="_blank" rel="noopener noreferrer" style={{ padding: '12px 24px', backgroundColor: c.accent, color: theme === 'dark' ? 'black' : 'white', border: `1px solid ${c.accent}`, borderRadius: '12px', textDecoration: 'none', fontWeight: 'bold' }}>📄 Resume</a>
          </div>
        </header>

        {/* NEW PROFESSIONAL CONTAINER NAV - INSTEAD OF STACKED BUTTONS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginBottom: '40px' }}>
          {NAV_ITEMS.map((item) => (
            <NavCard key={item.id} item={item} activeTab={activeTab} setActiveTab={setActiveTab} c={c} theme={theme} />
          ))}
        </div>

        <main style={{ minHeight: '400px' }}>
          {activeTab === 'about' && <section><h2 style={{ color: c.accent, fontSize: '28px' }}>About Me</h2><p style={{ color: c.subtext, lineHeight: '1.8' }}>{data.about}</p></section>}
          {activeTab === 'skills' && <section><h2 style={{ color: c.accent, fontSize: '28px' }}>My Skills</h2>{['Frontend', 'Backend', 'Database', 'DevOps'].map((cat: any) => (<div key={cat} style={{ marginTop: '24px' }}><h3>{cat}</h3>{data.skills.filter((s: any) => s.category === cat).map((skill: any) => (<div key={skill.name} style={{ marginTop: '12px' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{skill.name}</span><span>{skill.level}%</span></div><div style={{ backgroundColor: c.border, borderRadius: '10px', height: '8px', overflow: 'hidden' }}><div style={{ width: `${animateSkills ? skill.level : 0}%`, backgroundColor: c.accent, height: '8px', borderRadius: '10px', transition: 'width 1.4s' }}></div></div></div>))}</div>))}</section>}

          {/* ===== PROJECTS - NOW FULLY LINKED ===== */}
          {activeTab === 'projects' && <section><h2 style={{ color: c.accent, fontSize: '28px' }}>Projects</h2><div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>{categories.map((cat: any) => (<button key={cat} onClick={() => setFilter(cat)} style={{ padding: '6px 14px', backgroundColor: filter === cat ? c.accent : c.card, color: filter === cat ? theme === 'dark' ? 'black' : 'white' : c.text, border: `1px solid ${c.border}`, borderRadius: '6px', cursor: 'pointer' }}>{cat}</button>))}</div>{filteredProjects.map((project: any) => (
            <a key={project.name} href={project.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block', marginTop: '20px', padding: '20px', border: `1px solid ${c.border}`, borderRadius: '12px', backgroundColor: c.card }}>
              {project.featured && (<span style={{ backgroundColor: c.accent, color: theme === 'dark' ? 'black' : 'white', padding: '4px 10px', borderRadius: '4px', fontSize: '12px' }}>Featured • Live</span>)}
              <h3 style={{ fontWeight: 'bold', fontSize: '20px', marginTop: '8px', color: c.text }}>{project.name}</h3>
              <p style={{ fontSize: '14px', color: c.accent }}>{project.tech}</p>
              <p style={{ color: c.subtext }}>{project.desc}</p>
              <div style={{ color: c.accent, display: 'inline-block', marginTop: '10px', fontWeight: 'bold' }}>View Live Project →</div>
            </a>
          ))}</section>}

          {activeTab === 'pricing' && <section><h2 style={{ color: c.accent, fontSize: '28px', textAlign: 'center' }}>My Pricing</h2><div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>{data.pricing.map((plan: any) => (<div key={plan.name} style={{ padding: '24px', border: `2px solid ${plan.popular ? c.accent : c.border}`, borderRadius: '16px', backgroundColor: c.card, position: 'relative' }}>{plan.popular && <span style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: c.accent, color: theme === 'dark' ? 'black' : 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>MOST POPULAR</span>}<h3 style={{ fontSize: '22px', fontWeight: 'bold', textAlign: 'center' }}>{plan.name}</h3><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', fontSize: '36px', fontWeight: 'bold', color: c.accent, textAlign: 'center', margin: '16px 0' }}><span>{plan.price.split(' / ')[0]}</span><span style={{ fontSize: '24px', opacity: 0.8 }}>/ {plan.price.split(' / ')[1]}</span></div><ul style={{ listStyle: 'none', padding: 0, margin: '20px 0' }}>{plan.features.map((f: any) => <li key={f} style={{ padding: '8px 0', color: c.subtext }}>✓ {f}</li>)}</ul><button onClick={() => setActiveTab('contact')} style={{ width: '100%', padding: '14px', backgroundColor: c.accent, color: theme === 'dark' ? 'black' : 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Get Started</button></div>))}</div></section>}
          {activeTab === 'testimonials' && <section><h2 style={{ color: c.accent, fontSize: '28px', textAlign: 'center' }}>What People Say</h2><div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', marginTop: '24px' }}>{data.testimonials.map((t: any) => (<div key={t.name} style={{ padding: '20px', backgroundColor: c.card, borderRadius: '12px', border: `1px solid ${c.border}` }}><StarRating rating={t.rating} /><p style={{ fontStyle: 'italic', color: c.subtext, margin: '12px 0' }}>"{t.review}"</p><h4 style={{ fontWeight: 'bold' }}>{t.name}</h4><p style={{ fontSize: '14px', color: c.subtext }}>{t.role}</p></div>))}</div></section>}
          {activeTab === 'cases' && <section><h2 style={{ color: c.accent, fontSize: '28px', textAlign: 'center' }}>Case Studies</h2><div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '24px' }}>{data.caseStudies.map((cs: any) => (<div key={cs.title} style={{ padding: '20px', backgroundColor: c.card, borderRadius: '12px', border: `1px solid ${c.border}` }}><h3 style={{ fontWeight: 'bold', fontSize: '20px' }}>{cs.title}</h3><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginTop: '12px' }}><div><p style={{ color: '#ef4444', fontWeight: 'bold' }}>Problem</p><p style={{ color: c.subtext }}>{cs.problem}</p></div><div><p style={{ color: '#3b82f6', fontWeight: 'bold' }}>Solution</p><p style={{ color: c.subtext }}>{cs.solution}</p></div><div><p style={{ color: '#22c55e', fontWeight: 'bold' }}>Result</p><p style={{ color: c.subtext }}>{cs.result}</p></div></div></div>))}</div></section>}
          {activeTab === 'faq' && <section><h2 style={{ color: c.accent, fontSize: '28px', textAlign: 'center' }}>Frequently Asked Questions</h2><div style={{ marginTop: '24px' }}>{data.faq.map((item: any) => (<details key={item.q} style={{ backgroundColor: c.card, marginBottom: '12px', padding: '16px', borderRadius: '12px', border: `1px solid ${c.border}` }}><summary style={{ fontWeight: 'bold', cursor: 'pointer' }}>{item.q}</summary><p style={{ marginTop: '8px', color: c.subtext }}>{item.a}</p></details>))}</div></section>}
          {activeTab === 'blog' && <section><h2 style={{ color: c.accent, fontSize: '28px' }}>Blog</h2><div style={{ marginTop: '20px', padding: '20px', border: `1px solid ${c.border}`, borderRadius: '12px', backgroundColor: c.card }}><p style={{ color: c.subtext, fontSize: '14px' }}>Aug 19, 2025</p><h3 style={{ fontWeight: 'bold', fontSize: '20px', marginTop: '8px', color: c.text }}>Debugging a Vercel Build Failure</h3><p style={{ color: c.subtext, marginTop: '8px' }}>How a single typo caused a failed Vercel deployment.</p></div></section>}
          {activeTab === 'contact' && <section><h2 style={{ color: c.accent, fontSize: '28px' }}>Contact Me</h2><p style={{ color: c.subtext }}>Pay 50% deposit to get started.</p><form action="https://api.web3forms.com/submit" method="POST" onSubmit={() => setSent(true)} style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}><input type="hidden" name="access_key" value="76d94847-2692-48b6-ad92-4819b1f2b838" /><input type="text" name="name" placeholder="Your Name" required onChange={(e) => setClientName(e.target.value)} style={{ padding: '12px', backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: '8px', color: c.text }} /><input type="email" name="email" placeholder="Your Email" required onChange={(e) => setClientEmail(e.target.value)} style={{ padding: '12px', backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: '8px', color: c.text }} /><textarea name="message" placeholder="Your Message" rows={4} required style={{ padding: '12px', backgroundColor: c.card, border: `1px solid ${c.border}`, borderRadius: '8px', color: c.text }} /><button type="submit" disabled={sent} style={{ backgroundColor: sent ? '#555' : c.accent, color: theme === 'dark' ? 'black' : 'white', padding: '14px', border: 'none', borderRadius: '8px', fontWeight: 'bold' }}>{sent ? 'Message Sent! ✓' : 'Send Message'}</button></form><div style={{ marginTop: '20px', padding: '16px', border: `1px dashed ${c.border}`, borderRadius: '12px', backgroundColor: c.card }}><h3>Ready to start?</h3><div style={{ display: 'flex', gap: '8px', margin: '12px 0' }}><button type="button" onClick={() => setPaymentType('NGN')} style={{ padding: '8px 16px', backgroundColor: paymentType === 'NGN' ? c.accent : c.border, color: 'black', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', width: '50%' }}>₦ NGN</button><button type="button" onClick={() => setPaymentType('USD')} style={{ padding: '8px 16px', backgroundColor: paymentType === 'USD' ? c.accent : c.border, color: 'black', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', width: '50%' }}>$ USD</button></div><input type="email" placeholder="Email for receipt" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} required style={{ width: '100%', padding: '12px', backgroundColor: c.bg, border: `1px solid ${c.border}`, borderRadius: '8px', color: c.text, marginBottom: '8px' }} />{paymentType === 'USD' && (<><input type="text" placeholder="Full Name" value={clientName} onChange={(e) => setClientName(e.target.value)} required style={{ width: '100%', padding: '12px', backgroundColor: c.bg, border: `1px solid ${c.border}`, borderRadius: '8px', color: c.text, marginBottom: '8px' }} /><input type="tel" placeholder="Phone Number" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} required style={{ width: '100%', padding: '12px', backgroundColor: c.bg, border: `1px solid ${c.border}`, borderRadius: '8px', color: c.text, marginBottom: '8px' }} /></>)}{paymentType === 'NGN' ? (<button type="button" disabled={loadingPayment || !clientEmail} onClick={() => payWithPaystack(clientEmail)} style={{ backgroundColor: loadingPayment ? '#555' : '#00C853', color: 'white', padding: '14px', border: 'none', borderRadius: '8px', width: '100%', fontWeight: 'bold', opacity: !clientEmail ? 0.5 : 1 }}>{loadingPayment ? 'Processing...' : 'Pay ₦50,000 Deposit'}</button>) : (<button type="button" disabled={loadingPayment || !clientEmail || !clientName || !clientPhone} onClick={() => payWithFlutterwave(clientEmail, clientName, clientPhone)} style={{ backgroundColor: loadingPayment ? '#555' : '#FBAA19', color: 'black', padding: '14px', border: 'none', borderRadius: '8px', width: '100%', fontWeight: 'bold', opacity: !clientEmail || !clientName || !clientPhone ? 0.5 : 1 }}>{loadingPayment ? 'Processing...' : 'Pay $10 Deposit'}</button>)}</div></section>}
        </main>
      </div>

      <footer style={{ backgroundColor: c.card, borderTop: `1px solid ${c.border}`, marginTop: '60px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ marginTop: '30px', paddingTop: '20px', borderTop: `1px solid ${c.border}`, color: c.subtext, fontSize: '14px' }}>© 2026 {data.name}. Built by Success</p>
        </div>
      </footer>

      <div style={{ position: 'fixed', bottom: '39px', right: '13px', display: 'flex', flexDirection: 'column', gap: '7px', zIndex: 9999 }}>
        <a href={data.calendar} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: '#2563eb', color: 'white', padding: '10px 15px', borderRadius: '50px', textDecoration: 'none', fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>📅 Book Call</a>
        <a href={data.whatsapp} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: '#22c55e', color: 'white', padding: '10px 15px', borderRadius: '50px', textDecoration: 'none', fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>💬 Chat</a>
      </div>
    </div>
  );
}