export function HeroBanner({ label, title, highlight, desc }: { label: string; title: string; highlight: string; desc: string }) {
  return (
    <section className="bg-gradient-to-r from-[#005DA8] via-[#003F72] to-[#005DA8] py-16 sm:py-20 text-white text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50c25-20 50 20 100 0' stroke='white' fill='none' stroke-width='2'/%3E%3C/svg%3E\")", backgroundSize: "100px" }} />
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-3">{label}</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">{title} <span className="text-[#E8F4FD]">{highlight}</span></h1>
        <p className="text-base text-white/60 max-w-xl mx-auto">{desc}</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-12" style={{ background: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 50'%3E%3Cpath fill='%23ffffff' d='M0,25C360,50,720,0,1080,25c180,13,270,8,360,0V50H0Z'/%3E%3C/svg%3E\") no-repeat bottom/100% 50px" }} />
    </section>
  );
}
