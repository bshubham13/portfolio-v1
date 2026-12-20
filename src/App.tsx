import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { motion, useScroll, useTransform } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

// --- 3D ---
function Particles({ count = 1200 }){
  const ref = useRef<THREE.Points>(null!)
  const positions = new Float32Array(count*3)
  for(let i=0;i<count*3;i++) positions[i] = (Math.random()-0.5)*12
  useFrame(({mouse})=>{
    if(ref.current) ref.current.rotation.y = gsap.utils.interpolate(ref.current.rotation.y, mouse.x*0.3, 0.05)
  })
  return <Points ref={ref} positions={positions} stride={3}><PointMaterial transparent size={0.02} sizeAttenuation depthWrite={false} color="#f0d48e" opacity={0.7} /></Points>
}
function GoldenKnot(){
  const mesh = useRef<THREE.Mesh>(null!)
  useFrame((state)=>{
    mesh.current.rotation.y += 0.003
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime*0.2)*0.2
  })
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1.1,0.32,256,64]} />
        <MeshDistortMaterial color="#d7b56d" roughness={0.25} metalness={0.85} distort={0.25} speed={1.5} emissive="#6b4d1a" emissiveIntensity={0.15} />
      </mesh>
    </Float>
  )
}

// --- Main App ---
export default function App(){
  const lenisRef = useRef<Lenis|null>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0,0.2], [0,-150])
  const opacityHero = useTransform(scrollYProgress, [0,0.25], [1,0])

  useEffect(()=>{
    const lenis = new Lenis({ lerp:0.08, smoothWheel:true })
    lenisRef.current = lenis
    const raf = (t:number)=>{ lenis.raf(t); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)

    // gold progress line
    gsap.to(progressRef.current, { scaleY:1, transformOrigin:"top", scrollTrigger:{ scrub:0.5, start:"top top", end:"bottom bottom" }})

    // cinematic reveals
    const ctx = gsap.context(()=>{
      gsap.fromTo(".reveal-word", { y:120, opacity:0 }, { y:0, opacity:1, stagger:0.06, duration:1.2, ease:"power4.out", delay:0.8 })
      gsap.fromTo(".hero-glass", { y:80, opacity:0 }, { y:0, opacity:1, duration:1.4, ease:"power4.out", delay:1.2 })

      gsap.utils.toArray<HTMLElement>(".pin-section").forEach((sec)=>{
        ScrollTrigger.create({
          trigger: sec, start:"top 60%", onEnter:()=> sec.classList.add("is-in")
        })
        gsap.from(sec.querySelectorAll(".stagger"), { y:40, opacity:0, stagger:0.08, duration:0.9, ease:"power3.out", scrollTrigger:{ trigger: sec, start:"top 75%" } })
      })
    })
    return ()=>{ ctx.revert(); lenis.destroy() }
  },[])

  return (
    <div className="relative bg-[#06080d] text-paper font-sans selection:bg-gold">
      {/* progress gold line */}
      <div ref={progressRef} className="fixed left-0 top-0 w-[2px] h-screen bg-gradient-to-b from-gold to-gold2 origin-top scale-y-0 z-[100]"/>

      {/* NAV */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-5 py-2.5 flex items-center gap-6 text-[11px] tracking-[0.2em] uppercase">
        <span className="font-display font-bold text-gold">SB</span>
        <a href="#work" className="hover:text-gold transition">Work</a>
        <a href="#skills" className="hover:text-gold transition">Stack</a>
        <a href="#contact" className="hover:text-gold transition">Contact</a>
      </nav>

      {/* HERO 3D BG */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position:[0,0,4], fov:50 }} dpr={[1,1.8]} gl={{ antialias:true, alpha:true }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[4,5,2]} intensity={1.2} color="#f0d48e" />
          <GoldenKnot />
          <Particles />
        </Canvas>
        <div className="absolute inset-0 bg-gradient-to-b from-[#06080d]/0 via-[#06080d]/40 to-[#06080d]" />
        {/* living aurora */}
        <div className="absolute inset-0 opacity-40 mix-blend-soft-light" style={{ background:`radial-gradient(60% 60% at 20% 20%, #d7b56d22, transparent), radial-gradient(50% 50% at 80% 30%, #6b4d1a33, transparent)` }} />
      </div>

      {/* HERO CONTENT */}
      <motion.div ref={heroRef} style={{ y:y1, opacity:opacityHero }} className="relative z-10 min-h-[100svh] flex flex-col justify-center px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="mt-24">
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] tracking-widest uppercase mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> Open to product-based backend roles
          </div>
          <h1 className="font-display text-[13vw] md:text-[9vw] leading-[0.85] tracking-[-0.04em] font-[300]">
            <span className="reveal-word inline-block overflow-hidden"><span className="inline-block">Shubham</span></span><br/>
            <span className="reveal-word inline-block overflow-hidden font-[700] text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold2 to-[#8a6a2e]"><span className="inline-block">Bhosale</span></span>
          </h1>
          <p className="reveal-word mt-6 max-w-xl text-[18px] md:text-[20px] leading-[1.4] font-light text-white/70">
            Java Backend Engineer • Pune, India<br/>
            <span className="text-paper/90">I build secure backend systems — from legacy Spring applications to modern Spring Boot products.</span>
          </p>

          <div className="hero-glass mt-10 glass rounded-[24px] p-6 md:p-7 max-w-[520px] group cursor-pointer hover:gold-glow transition-all duration-700">
            <div className="flex gap-3">
              <a href="#work" className="px-6 py-3 rounded-full bg-gold text-ink font-medium text-sm tracking-wide hover:bg-gold2 transition">View My Work</a>
              <a href="/resume.pdf" className="px-6 py-3 rounded-full glass text-sm hover:bg-white/10 transition">Download Resume</a>
            </div>
            <div className="mt-4 flex gap-4 text-[12px] text-white/50">
              <span>github.com/bshubham13</span><span>linkedin.com/in/shubham-bhosale-java</span>
            </div>
          </div>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] uppercase text-white/30" animate={{ y:[0,6,0] }} transition={{ repeat:Infinity, duration:2 }}>Scroll</motion.div>
      </motion.div>

      {/* ABOUT */}
      <section className="relative z-10 pin-section relative max-w-[1400px] mx-auto px-6 md:px-12 py-28">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12">
          <div>
            <p className="stagger text-gold text-[11px] tracking-[0.3em] uppercase mb-4">About</p>
            <h2 className="stagger font-display text-[40px] md:text-[64px] leading-[0.95] tracking-tight">Production-grade<br/>backend, not slides.</h2>
          </div>
          <div className="stagger glass rounded-[28px] p-8 md:p-10 leading-[1.8] text-white/70">
            I work on real production backend systems in the retirement domain — large codebases that started as legacy Spring/XML and are moving to modern Spring Boot. My focus is security remediation epics, SCA/dependency hardening, authentication design, and untangling business logic that actually moves money and data. I like systems that are boring in production and exciting in craft.
            <div className="mt-6 flex flex-wrap gap-2">
              {["Legacy → Modern","Security First","Clean APIs","Long-term Maintainability"].map(t=> <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px]">{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section id="work" className="relative z-10 pin-section max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="glass rounded-[32px] overflow-hidden grid md:grid-cols-2">
          <div className="p-8 md:p-12">
            <div className="stagger inline-flex px-3 py-1 rounded-full bg-gold/15 text-gold text-[10px] tracking-widest uppercase">Featured Product</div>
            <h3 className="stagger font-display text-[42px] leading-[0.9] mt-4">PaisaSync</h3>
            <p className="stagger mt-4 text-white/60">Personal finance OS. Java 21, Spring Boot 3.4.5, MySQL 8, Flyway. Money stored as integer paise — no float errors. React 19 + TS web + native Android Java.</p>

            <div className="stagger mt-8 grid grid-cols-3 gap-3">
              {[{k:"132",v:"Android Tests"},{k:"100%",v:"Duplicate Protection"},{k:"Paise",v:"Integer Money"}].map(s=>
                <div key={s.k} className="glass rounded-2xl p-4"><div className="font-display text-2xl text-gold">{s.k}</div><div className="text-[10px] uppercase tracking-wide text-white/50">{s.v}</div></div>
              )}
            </div>

            <ul className="stagger mt-8 space-y-2 text-sm text-white/70 list-disc pl-5">
              <li>Expense / Income / Transfer / Loan classification</li>
              <li>Budgets, analytics, CSV/JSON export, backup restore</li>
              <li>Bank CSV import with smart duplicate protection</li>
            </ul>
          </div>
          <div className="relative bg-gradient-to-br from-[#1a1610] to-[#0a0d12] p-8 flex items-center">
            {/* code window */}
            <div className="w-full glass rounded-[20px] overflow-hidden">
              <div className="h-9 flex items-center gap-1.5 px-4 border-b border-white/10"><span className="w-3 h-3 rounded-full bg-red-400/70"/><span className="w-3 h-3 rounded-full bg-yellow-400/70"/><span className="w-3 h-3 rounded-full bg-green-400/70"/></div>
              <pre className="p-5 text-[12px] leading-6 text-white/70 overflow-auto">{`@Entity
public class LedgerEntry {
  @Column(nullable=false)
  private Long amountPaise; // integer

  @Enumerated
  private EntryType type; // EXPENSE, INCOME, TRANSFER, LOAN

  public Money toMoney() {
    return Money.ofPaise(amountPaise);
  }
}
// Flyway V12__add_duplicate_hash.sql
// 132 Android instrumentation tests passing`}</pre>
            </div>
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-gold/20 blur-[80px] rounded-full" />
          </div>
        </div>
      </section>

      {/* SKILLS MARQUEE + CHIPS */}
      <section id="skills" className="relative z-10 pin-section py-20">
        <div className="overflow-hidden border-y border-white/5 py-4">
          <motion.div animate={{ x:["0%","-50%"] }} transition={{ duration:22, repeat:Infinity, ease:"linear" }} className="flex gap-8 whitespace-nowrap text-[13px] tracking-[0.2em] uppercase text-white/30">
            {Array(2).fill(["Java 21","Spring Boot 3.4.5","MySQL 8","Flyway","REST APIs","React 19","TypeScript","Docker","Maven","SCA Remediation","Auth Design","Git / GitHub"]).flat().map((t,i)=><span key={i}>{t} •</span>)}
          </motion.div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 mt-14 grid md:grid-cols-4 gap-4">
          {[
            {title:"Languages", items:["Java","TypeScript","SQL"]},
            {title:"Backend", items:["Spring Boot","Spring (Legacy)","REST APIs","Flyway"]},
            {title:"Data & Frontend", items:["MySQL 8","React 19","Android Java"]},
            {title:"Security", items:["SCA / Dep Remediation","Auth Design","Input Validation","Secure Coding"]},
          ].map(g=>
            <div key={g.title} className="stagger glass rounded-[20px] p-5 hover:translate-y-[-4px] transition-transform duration-500">
              <div className="text-[10px] tracking-widest uppercase text-gold mb-3">{g.title}</div>
              <div className="flex flex-wrap gap-2">{g.items.map(i=><span key={i} className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[13px]">{i}</span>)}</div>
            </div>
          )}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="relative z-10 pin-section max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="glass rounded-[28px] p-8 md:p-12 flex flex-col md:flex-row gap-8 md:items-center justify-between">
          <div>
            <div className="stagger text-gold text-[11px] tracking-[0.3em] uppercase">Experience</div>
            <h4 className="stagger font-display text-[28px] mt-2">Software Engineer — Java Backend</h4>
            <p className="stagger mt-3 max-w-xl text-white/60 text-sm leading-6">Backend services, business logic, code enhancement on large retirement-domain production systems. Leading security remediation epics across services — dependency upgrades, auth hardening, input validation, safe migrations.</p>
          </div>
          <div className="stagger text-[12px] text-white/40">Pune, India • Production Systems • No client names shared</div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-10 pin-section max-w-[1400px] mx-auto px-6 md:px-12 py-28">
        <div className="glass rounded-[36px] p-8 md:p-14 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative grid md:grid-cols-2 gap-10">
            <div>
              <h5 className="stagger font-display text-[42px] leading-[0.9]">Let's build<br/>something<br/>secure.</h5>
              <p className="stagger mt-4 text-white/60">Open to product-based backend roles. Best reach: LinkedIn or GitHub. I reply fast.</p>
              <div className="stagger mt-6 flex gap-3">
                <a href="https://github.com/bshubham13" target="_blank" className="glass px-5 py-2.5 rounded-full text-sm hover:bg-white/10 transition">GitHub ↗</a>
                <a href="https://linkedin.com/in/shubham-bhosale-java" target="_blank" className="px-5 py-2.5 rounded-full bg-paper text-ink text-sm font-medium">LinkedIn ↗</a>
              </div>
            </div>
            <form onSubmit={e=>e.preventDefault()} className="stagger glass rounded-[20px] p-5 space-y-3 bg-black/20">
              <input placeholder="Your email" className="w-full bg-white/[0.06] border border-white/10 rounded-full px-4 py-3 text-sm outline-none focus:border-gold/50" />
              <textarea placeholder="Quick note" rows={4} className="w-full bg-white/[0.06] border border-white/10 rounded-[16px] px-4 py-3 text-sm outline-none focus:border-gold/50" />
              <button className="w-full py-3 rounded-full bg-gold text-ink font-medium text-sm">Send — UI only (wire to your backend later)</button>
              <div className="text-[10px] text-white/30 text-center">No fake data • Semantic HTML • OG ready</div>
            </form>
          </div>
        </div>
        <div className="mt-8 text-center text-[11px] tracking-[0.2em] uppercase text-white/20">© 2026 SB — Built with React • Three.js • GSAP • Lenis • Framer Motion</div>
      </section>
    </div>
  )
}
