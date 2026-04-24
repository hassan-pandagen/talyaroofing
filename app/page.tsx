import Image from "next/image";
import { ArrowUpRight, Shield, Hammer, CloudLightning, Phone, ChevronRight, CheckCircle2, Building } from "lucide-react";

export default function TalyaRoofing() {
  return (
    <div className="min-h-screen bg-[#E8ECEF] text-[#0F1115] font-sans selection:bg-[#FF5A00] selection:text-white">

      {/* --- FLOATING ARCHITECTURAL HEADER --- */}
      <header className="fixed top-0 w-full z-50 mix-blend-difference px-6 md:px-12 py-6 flex justify-between items-center pointer-events-none">
        <div className="text-2xl md:text-3xl font-black uppercase tracking-tighter pointer-events-auto cursor-pointer text-[#E8ECEF]">
          TALYA <span className="text-[#FF5A00]">ROOFING.</span>
        </div>
        <nav className="hidden lg:flex gap-12 text-sm font-bold uppercase tracking-widest pointer-events-auto text-[#E8ECEF]">
          <a href="#residential" className="hover:text-[#FF5A00] transition-colors">Residential</a>
          <a href="#commercial" className="hover:text-[#FF5A00] transition-colors">Commercial</a>
          <a href="#storm" className="hover:text-[#FF5A00] transition-colors">Storm Damage</a>
        </nav>
        <button className="pointer-events-auto bg-[#FF5A00] text-white px-8 py-4 rounded-none text-xs font-black uppercase tracking-widest hover:bg-white hover:text-[#0F1115] transition-colors flex items-center gap-2">
          <Phone size={16} /> Get An Estimate
        </button>
      </header>

      {/* --- HERO SECTION: THE SHIELD --- */}
      <section className="relative h-[100dvh] w-full bg-[#0F1115] flex flex-col justify-end overflow-hidden p-6 md:p-12">
        <div className="absolute inset-0 w-full h-full z-0">
          <Image src="/images/roof-hero.jpg" alt="Luxury Roof" fill className="object-cover opacity-60 scale-105 animate-[pulse_15s_ease-in-out_infinite_alternate]" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115] via-[#0F1115]/40 to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto border-l-4 border-[#FF5A00] pl-6 md:pl-10 mb-10">
          <h1 className="text-[4rem] md:text-[8rem] lg:text-[10rem] leading-[0.85] font-black text-[#E8ECEF] tracking-tighter uppercase mb-8">
            We Build <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px #E8ECEF' }}>Shields.</span>
          </h1>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <p className="text-[#E8ECEF]/70 text-xl md:text-2xl font-medium leading-relaxed max-w-2xl">
              Uncompromising craftsmanship. Unbreakable materials. Talya Roofing delivers premium residential and commercial roofing systems designed to outlast the elements.
            </p>
            <button className="bg-[#E8ECEF] text-[#0F1115] px-10 py-5 rounded-none font-black uppercase tracking-widest hover:bg-[#FF5A00] hover:text-white transition-colors flex items-center gap-3 w-fit">
              Inspect My Roof <ArrowUpRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* --- INDUSTRIAL MARQUEE --- */}
      <div className="w-full overflow-hidden bg-[#0F1115] text-[#E8ECEF] py-4 border-y border-white/10">
        <div className="flex whitespace-nowrap font-black uppercase text-xl md:text-2xl tracking-widest gap-12 animate-[marquee_20s_linear_infinite]">
          <span>// LIFETIME WARRANTIES // FULLY LICENSED & INSURED // GAF MASTER ELITE // FREE INSPECTIONS //</span>
          <span>// LIFETIME WARRANTIES // FULLY LICENSED & INSURED // GAF MASTER ELITE // FREE INSPECTIONS //</span>
        </div>
      </div>

      {/* --- THE BENTO GRID (Architectural Sharp Edges) --- */}
      <section className="py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row gap-8 mb-20 items-end justify-between border-b-2 border-[#0F1115] pb-12">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none max-w-3xl">
            Engineered <br /> To Protect.
          </h2>
          <p className="text-xl font-bold max-w-md text-balance text-[#0F1115]/70">
            From luxury architectural shingles to massive commercial flat roofs, we execute every project with military precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">

          {/* Card 1: Residential (Large Left) */}
          <div className="md:col-span-7 relative group overflow-hidden bg-[#0F1115] h-[500px] md:h-full border-2 border-[#0F1115]">
            <Image src="/images/roof-shingles.jpg" alt="Residential Roofing" fill className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
            <div className="absolute inset-0 p-10 md:p-16 flex flex-col justify-between text-[#E8ECEF]">
              <div className="w-16 h-16 bg-[#FF5A00] text-white flex items-center justify-center">
                <Hammer size={32} />
              </div>
              <div className="relative z-10">
                <h3 className="text-5xl md:text-6xl font-black uppercase tracking-tight mb-6">Residential <br/>Roofing</h3>
                <p className="text-[#E8ECEF]/70 font-medium text-lg max-w-md mb-8 leading-relaxed">Tear-offs, replacements, and repairs using the industry's highest-rated materials. Built to enhance your home's curb appeal and defend it from the top down.</p>
                <button className="bg-white text-[#0F1115] px-8 py-4 font-bold uppercase tracking-widest text-sm flex items-center gap-2 group-hover:bg-[#FF5A00] group-hover:text-white transition-colors">
                  Explore Options <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="md:col-span-5 grid grid-rows-2 gap-6 h-[800px] md:h-full">

            {/* Card 2: Commercial */}
            <div className="relative group overflow-hidden bg-[#0F1115] border-2 border-[#0F1115]">
              <Image src="/images/roof-commercial.jpg" alt="Commercial Roofing" fill className="object-cover opacity-40 group-hover:opacity-20 transition-opacity duration-700" />
              <div className="absolute inset-0 p-10 flex flex-col justify-between text-[#E8ECEF]">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-white text-[#0F1115] flex items-center justify-center">
                    <Building size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tight mb-4">Commercial TPO & Flat Roofs</h3>
                  <span className="text-[#FF5A00] font-bold uppercase tracking-widest text-xs flex items-center gap-2">View Portfolio <ArrowUpRight size={14}/></span>
                </div>
              </div>
            </div>

            {/* Card 3: Storm Damage */}
            <div className="relative group overflow-hidden bg-[#0F1115] border-2 border-[#0F1115]">
              <Image src="/images/roof-storm.jpg" alt="Storm Damage" fill className="object-cover opacity-40 group-hover:opacity-20 transition-opacity duration-700" />
              <div className="absolute inset-0 p-10 flex flex-col justify-between text-[#E8ECEF]">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-[#FF5A00] text-white flex items-center justify-center">
                    <CloudLightning size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tight mb-4">Storm & Hail Recovery</h3>
                  <span className="text-[#FF5A00] font-bold uppercase tracking-widest text-xs flex items-center gap-2">Emergency Response <ArrowUpRight size={14}/></span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- THE "PROOF" / PROCESS SECTION --- */}
      <section className="py-32 bg-[#0F1115] text-[#E8ECEF] px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Text */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-12 text-balance">
              The Talya <br/> <span className="text-[#FF5A00]">Standard.</span>
            </h2>
            <p className="text-[#E8ECEF]/70 text-xl font-light leading-relaxed mb-16 max-w-xl">
              We don't cut corners. We don't use builder-grade materials. Every nail driven and every shingle laid is backed by our obsessive commitment to quality and manufacturer-certified warranties.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6 border-t border-white/10 pt-8">
                <CheckCircle2 size={32} className="text-[#FF5A00] flex-shrink-0" />
                <div>
                  <h4 className="font-black text-2xl uppercase tracking-tight mb-2">Tear-Down to the Deck</h4>
                  <p className="text-[#E8ECEF]/60 font-medium">We strip the old roof entirely to inspect the wood decking underneath, ensuring a flawless foundation.</p>
                </div>
              </div>
              <div className="flex items-start gap-6 border-t border-white/10 pt-8">
                <CheckCircle2 size={32} className="text-[#FF5A00] flex-shrink-0" />
                <div>
                  <h4 className="font-black text-2xl uppercase tracking-tight mb-2">Premium Underlayments</h4>
                  <p className="text-[#E8ECEF]/60 font-medium">Heavy-duty synthetic underlayments and ice-and-water shields placed in all critical valleys and eaves.</p>
                </div>
              </div>
              <div className="flex items-start gap-6 border-t border-white/10 pt-8">
                <CheckCircle2 size={32} className="text-[#FF5A00] flex-shrink-0" />
                <div>
                  <h4 className="font-black text-2xl uppercase tracking-tight mb-2">Immaculate Cleanup</h4>
                  <p className="text-[#E8ECEF]/60 font-medium">Magnetic sweeps and meticulous debris removal. We leave your property cleaner than we found it.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Brutalist Image Container */}
          <div className="relative h-[700px] w-full order-1 lg:order-2 border-[12px] border-[#1A1D24] p-4 bg-[#0F1115]">
            <div className="relative w-full h-full grayscale hover:grayscale-0 transition-all duration-1000">
              <Image src="/images/roof-worker.jpg" alt="Roofer working" fill className="object-cover" />
            </div>
            {/* Stat Overlay */}
            <div className="absolute -bottom-8 -left-8 bg-[#FF5A00] text-white p-8 shadow-2xl">
              <p className="text-[4rem] leading-none font-black tracking-tighter mb-2">LIFETIME</p>
              <p className="font-bold uppercase tracking-widest text-sm">Workmanship Warranty</p>
            </div>
          </div>

        </div>
      </section>

      {/* --- MASSIVE FOOTER / CTA --- */}
      <footer className="bg-[#FF5A00] text-[#0F1115] pt-32 pb-12 px-6 md:px-12 border-t-[16px] border-[#0F1115]">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
            <div>
              <h2 className="text-6xl md:text-[8rem] lg:text-[10rem] font-black uppercase tracking-tighter leading-[0.8] mb-6">
                Protect <br/> Your Asset.
              </h2>
              <p className="text-2xl font-bold max-w-xl text-balance">Schedule your free, no-obligation roof inspection today.</p>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-4 w-full lg:w-auto">
              <button className="bg-[#0F1115] text-white px-12 py-6 text-xl font-black uppercase tracking-widest hover:bg-white hover:text-[#0F1115] transition-colors w-full lg:w-auto flex justify-center items-center gap-3">
                <Phone size={24} /> Call Now
              </button>
              <button className="border-4 border-[#0F1115] text-[#0F1115] px-12 py-6 text-xl font-black uppercase tracking-widest hover:bg-[#0F1115] hover:text-white transition-colors w-full lg:w-auto">
                Request Estimate
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-12 border-t-4 border-[#0F1115]/20 font-black uppercase tracking-wider text-sm">
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:translate-x-2 transition-transform">Residential</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Commercial</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Storm Damage</a>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:translate-x-2 transition-transform">About Us</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Financing</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Contact</a>
            </div>
            <div className="md:col-span-2 md:text-right text-[#0F1115]/60 text-xs font-bold leading-relaxed">
              <p>&copy; {new Date().getFullYear()} TALYA ROOFING. ALL RIGHTS RESERVED.</p>
              <p className="mt-2">FULLY LICENSED & INSURED ROOFING CONTRACTORS.</p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
